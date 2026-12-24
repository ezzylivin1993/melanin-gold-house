import { randomInt } from "node:crypto";
import { ObjectId } from "mongodb";
import { getDb, now, ser } from "./db.js";
import { login, logout, staffFromRequest } from "./auth.js";
import { sendMail, esc } from "./mail.js";
// One source of truth for prices: the same catalog the storefront uses.
import { STATUS_STEPS, KARATS, DEFAULT_KARAT, karatPrice, productBySlug, promoDiscount } from "../src/data/shop.js";

const STATUSES = [...STATUS_STEPS.map((s) => s.id), "cancelled"];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v, n) => String(v ?? "").trim().slice(0, n);

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }

/* ---------- helpers ---------- */
const clientIp = (req) =>
  String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "?";

// Rate limit shared by every serverless instance, stored in MongoDB (expires by TTL index).
async function limit(req, bucket, max, windowMs) {
  const db = await getDb();
  const slot = Math.floor(Date.now() / windowMs);
  const r = await db.collection("ratelimits").findOneAndUpdate(
    { _id: `${bucket}:${clientIp(req)}:${slot}` },
    { $inc: { n: 1 }, $setOnInsert: { expiresAt: new Date((slot + 2) * windowMs) } },
    { upsert: true, returnDocument: "after" },
  );
  if (r.n > max) throw new HttpError(429, "Too many requests. Please wait a moment and try again.");
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) req.body = req.body.toString("utf8");
    if (typeof req.body === "string") { try { return req.body ? JSON.parse(req.body) : {}; } catch { throw new HttpError(400, "Invalid JSON."); } }
    return req.body;
  }
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > 65536) throw new HttpError(413, "Request too large."); chunks.push(c); }
  if (!chunks.length) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { throw new HttpError(400, "Invalid JSON."); }
}

const requireStaff = async (req) => { const s = await staffFromRequest(req); if (!s) throw new HttpError(401, "Please sign in."); return s; };
const oid = (id) => { if (!ObjectId.isValid(id)) throw new HttpError(404, "Not found."); return new ObjectId(id); };

async function findPromo(db, code) {
  const p = await db.collection("promos").findOne({ code: clip(code, 40).toUpperCase() });
  if (!p || !p.active || (p.max_uses != null && p.uses >= p.max_uses)) return null;
  return p;
}

/* ---------- order emails ---------- */
function confirmationHtml(order, link) {
  const rows = order.items.map((i) =>
    `<tr><td style="padding:6px 0">${esc(i.name)}<br><span style="color:#666;font-size:13px">${esc(i.metal)} · ${esc(i.stone)}${i.length ? " · " + esc(i.length) : ""} · Qty ${i.qty}</span></td><td style="padding:6px 0;text-align:right">$${(i.price * i.qty).toLocaleString("en-US")}</td></tr>`).join("");
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:auto;color:#111">
    <h1 style="font-weight:400;letter-spacing:.04em">Minah’s Gold House</h1>
    <p>Dear ${esc(order.name)},</p>
    <p>Thank you — we have received your order <strong>${esc(order.order_number)}</strong>.</p>
    <p>Every piece is made to order in Philadelphia, cast, set and finished by hand, which takes approximately 3&ndash;4 weeks before insured dispatch. We will email you a secure payment link, and again when your piece ships.</p>
    <table style="width:100%;border-collapse:collapse;border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:16px 0">${rows}
    ${order.discount ? `<tr><td style="padding:6px 0">Promo ${esc(order.promoCode)}</td><td style="padding:6px 0;text-align:right">&minus;$${order.discount.toLocaleString("en-US")}</td></tr>` : ""}
    <tr><td style="padding:10px 0;border-top:1px solid #ddd"><strong>Total</strong></td><td style="padding:10px 0;border-top:1px solid #ddd;text-align:right"><strong>$${order.subtotal.toLocaleString("en-US")}</strong></td></tr></table>
    ${link ? `<p><a href="${esc(link)}" style="color:#111">Track your order</a></p>` : "<p>You can follow your order on our Order Tracking page with your order number and email address.</p>"}
    <p style="color:#666;font-size:13px">Lab-grown diamonds are real diamonds, grown in a laboratory.</p></div>`;
}

const shippedHtml = (o) => `<div style="font-family:Georgia,serif;max-width:560px;margin:auto;color:#111">
  <h1 style="font-weight:400">Minah’s Gold House</h1><p>Dear ${esc(o.name)},</p>
  <p>Your piece is finished and on its way, fully insured and signature required.</p>
  ${o.tracking_number ? `<p>Tracking number: <strong>${esc(o.tracking_number)}</strong></p>` : ""}
  ${String(o.tracking_url).startsWith("https://") ? `<p><a href="${esc(o.tracking_url)}" style="color:#111">Follow your parcel</a></p>` : ""}</div>`;

/* ---------- routes ---------- */
const routes = {
  "POST /api/orders": async (req) => {
    await limit(req, "order", 10, 600000);
    const db = await getDb();
    const body = await readBody(req);
    const a = body.address || {};
    const name = clip(body.name, 100), email = clip(body.email, 254);
    const address = { line1: clip(a.line1, 120), line2: clip(a.line2, 120), city: clip(a.city, 80), postcode: clip(a.postcode, 20), country: clip(a.country, 60) };
    if (!name || !EMAIL_RE.test(email) || !address.line1 || !address.city || !address.postcode || !address.country)
      throw new HttpError(400, "Please complete your name, email and delivery address.");
    const raw = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
    if (!raw.length) throw new HttpError(400, "Your bag is empty.");
    let subtotal = 0;
    const items = raw.map((it) => {
      const p = productBySlug(String(it?.slug || ""));
      if (!p) throw new HttpError(400, "One of the pieces in your bag is no longer available.");
      const qty = Math.max(1, Math.min(10, parseInt(it.qty, 10) || 1));
      const karat = KARATS.some((k) => k.id === it.karat) ? it.karat : DEFAULT_KARAT;
      const price = karatPrice(p.price, karat);
      subtotal += price * qty; // prices always come from the catalog, never the browser
      return { slug: p.slug, name: p.shortName || p.name, karat, metal: clip(it.metal, 40), stone: clip(it.stone, 90), length: clip(it.length, 40), qty, price };
    });

    // Reserve the promo atomically so a limited code can't be over-used by simultaneous orders.
    let discount = 0, promoCode = "";
    if (body.promo) {
      const code = clip(body.promo, 40).toUpperCase();
      const r = await db.collection("promos").findOneAndUpdate(
        { code, active: true, $or: [{ max_uses: null }, { $expr: { $lt: ["$uses", "$max_uses"] } }] },
        { $inc: { uses: 1 } }, { returnDocument: "after" });
      if (!r) throw new HttpError(400, "That promo code isn’t valid any more. Please remove it and try again.");
      discount = promoDiscount(subtotal, r); promoCode = r.code;
    }
    const total = subtotal - discount;

    let orderNumber = "";
    try {
      for (let i = 0; i < 6 && !orderNumber; i++) {
        const n = "MGH-" + Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[randomInt(32)]).join("");
        try {
          await db.collection("orders").insertOne({
            order_number: n, name, email, phone: clip(body.phone, 40), items, subtotal: total, address, note: clip(body.note, 1500),
            discount, promo_code: promoCode, status: "received", tracking_number: "", tracking_url: "", estimated_ship: "", created: now(), updated: now(),
          });
          orderNumber = n;
        } catch (e) { if (e.code !== 11000) throw e; }
      }
      if (!orderNumber) throw new HttpError(500, "We couldn't place your order just now. Please try again.");
    } catch (e) {
      if (promoCode) await db.collection("promos").updateOne({ code: promoCode }, { $inc: { uses: -1 } }).catch(() => {});
      throw e;
    }

    const host = req.headers.host, base = clip(body.trackBase, 300);
    const link = base.startsWith("https://" + host) || base.startsWith("http://" + host) ? `${base}?order=${encodeURIComponent(orderNumber)}` : "";
    await sendMail(email, `Your Minah’s Gold House order ${orderNumber}`,
      confirmationHtml({ name, order_number: orderNumber, items, subtotal: total, discount, promoCode }, link)).catch(() => {});
    return [200, { ok: true, order_number: orderNumber, subtotal: total, discount }];
  },

  "POST /api/track": async (req) => {
    await limit(req, "track", 20, 600000);
    const db = await getDb();
    const b = await readBody(req);
    const o = await db.collection("orders").findOne({ order_number: clip(b.order_number, 20).toUpperCase() });
    if (!o || o.email.toLowerCase() !== clip(b.email, 254).toLowerCase()) throw new HttpError(404, "We couldn't find an order with those details.");
    return [200, { ok: true, order_number: o.order_number, status: o.status, items: o.items, subtotal: o.subtotal,
      tracking_number: o.tracking_number, tracking_url: o.tracking_url, estimated_ship: o.estimated_ship, placed: o.created }];
  },

  "POST /api/subscribe": async (req) => {
    await limit(req, "sub", 10, 600000);
    const db = await getDb();
    const b = await readBody(req);
    const email = clip(b.email, 254).toLowerCase();
    if (!EMAIL_RE.test(email)) throw new HttpError(400, "Please enter a valid email address.");
    await db.collection("subscribers").updateOne({ email }, { $setOnInsert: { email, source: clip(b.source, 40) || "newsletter", created: now() } }, { upsert: true });
    return [200, { ok: true }];
  },

  "POST /api/enquiries": async (req) => {
    await limit(req, "enq", 5, 600000);
    const db = await getDb();
    const b = await readBody(req);
    const name = clip(b.name, 100), email = clip(b.email, 254), message = clip(b.message, 4000);
    if (!name || !EMAIL_RE.test(email) || !message) throw new HttpError(400, "Please add your name, a valid email and a message.");
    await db.collection("enquiries").insertOne({ name, email, phone: clip(b.phone, 40), topic: clip(b.topic, 80), message, handled: false, created: now() });
    return [200, { ok: true }];
  },

  "POST /api/promo": async (req) => {
    await limit(req, "promo", 20, 600000);
    const p = await findPromo(await getDb(), (await readBody(req)).code);
    if (!p) throw new HttpError(404, "That code isn’t valid.");
    return [200, { ok: true, code: p.code, kind: p.kind, value: p.value }];
  },

  "POST /api/admin/login": async (req) => {
    await limit(req, "login", 8, 600000);
    const b = await readBody(req);
    const s = await login(b.email, b.password);
    if (!s) throw new HttpError(401, "Those details didn’t work.");
    return [200, { ok: true, token: s.token, email: s.email }];
  },

  "POST /api/admin/logout": async (req) => { await logout((await requireStaff(req)).tokenHash); return [200, { ok: true }]; },

  "GET /api/admin/data": async (req) => {
    await requireStaff(req);
    const db = await getDb();
    const list = (c, sort, n = 0) => db.collection(c).find({}).sort(sort).limit(n).toArray().then((a) => a.map(ser));
    const [orders, enquiries, subscribers, promos, outbox] = await Promise.all([
      list("orders", { created: -1 }), list("enquiries", { created: -1 }), list("subscribers", { created: -1 }),
      list("promos", { created: -1 }), list("outbox", { created: -1 }, 50),
    ]);
    return [200, { orders, enquiries, subscribers, promos, outbox: outbox.map(({ html, ...m }) => m) }];
  },

  "POST /api/admin/promos": async (req) => {
    await requireStaff(req);
    const b = await readBody(req);
    const code = clip(b.code, 40).toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    const value = Number(b.value);
    if (!code || !["percent", "amount"].includes(b.kind) || !(value > 0) || (b.kind === "percent" && value > 100))
      throw new HttpError(400, "Enter a code, a type, and a valid value (percent must be 1–100).");
    const max = b.max_uses === "" || b.max_uses == null ? null : Math.max(1, parseInt(b.max_uses, 10) || 1);
    const doc = { code, kind: b.kind, value, max_uses: max, uses: 0, active: true, created: now() };
    try { await (await getDb()).collection("promos").insertOne(doc); }
    catch (e) { throw new HttpError(400, e.code === 11000 ? "That code already exists." : "Couldn’t create that code."); }
    return [200, ser(doc)];
  },
};

const patchOrder = async (req, id) => {
  await requireStaff(req);
  const db = await getDb();
  const b = await readBody(req);
  const _id = oid(id);
  const cur = await db.collection("orders").findOne({ _id });
  if (!cur) throw new HttpError(404, "Order not found.");
  const set = { updated: now() };
  if ("status" in b) { if (!STATUSES.includes(b.status)) throw new HttpError(400, "Unknown status."); set.status = b.status; }
  if ("tracking_number" in b) set.tracking_number = clip(b.tracking_number, 80);
  if ("tracking_url" in b) {
    const u = clip(b.tracking_url, 500);
    if (u && !u.startsWith("https://")) throw new HttpError(400, "Tracking link must start with https://");
    set.tracking_url = u;
  }
  if ("estimated_ship" in b) set.estimated_ship = clip(b.estimated_ship, 60);
  await db.collection("orders").updateOne({ _id }, { $set: set });
  const next = { ...cur, ...set };
  if (next.status === "shipped" && cur.status !== "shipped")
    await sendMail(cur.email, `Your Minah’s Gold House order ${cur.order_number} has shipped`, shippedHtml(next)).catch(() => {});
  return [200, ser(next)];
};

const patchEnquiry = async (req, id) => {
  await requireStaff(req);
  const b = await readBody(req);
  const q = await (await getDb()).collection("enquiries").findOneAndUpdate({ _id: oid(id) }, { $set: { handled: !!b.handled } }, { returnDocument: "after" });
  if (!q) throw new HttpError(404, "Not found.");
  return [200, ser(q)];
};

const patchPromo = async (req, code) => {
  await requireStaff(req);
  const b = await readBody(req);
  const p = await (await getDb()).collection("promos").findOneAndUpdate({ code }, { $set: { active: !!b.active } }, { returnDocument: "after" });
  if (!p) throw new HttpError(404, "Not found.");
  return [200, ser(p)];
};

/* ---------- entry point (Vercel function and local dev server) ---------- */
const send = (res, status, data) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.end(JSON.stringify(data));
};

export default async function handler(req, res) {
  try {
    const { pathname } = new URL(req.url, "http://x");
    const key = `${req.method} ${pathname.replace(/\/$/, "")}`;
    let m, out;
    if (routes[key]) out = await routes[key](req);
    else if (req.method === "PATCH" && (m = /^\/api\/admin\/orders\/([a-f0-9]{24})$/.exec(pathname))) out = await patchOrder(req, m[1]);
    else if (req.method === "PATCH" && (m = /^\/api\/admin\/enquiries\/([a-f0-9]{24})$/.exec(pathname))) out = await patchEnquiry(req, m[1]);
    else if (req.method === "PATCH" && (m = /^\/api\/admin\/promos\/([A-Z0-9_-]{1,40})$/.exec(pathname))) out = await patchPromo(req, m[1]);
    else throw new HttpError(404, "Not found.");
    send(res, out[0], out[1]);
  } catch (e) {
    if (e instanceof HttpError) return send(res, e.status, { ok: false, error: e.message });
    console.error(e);
    send(res, 500, { ok: false, error: "Something went wrong. Please try again." });
  }
}
