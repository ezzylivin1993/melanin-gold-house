import { getDb, now } from "./db.js";

// Every email is stored in the `outbox` collection. If EMAIL_WEBHOOK_URL is set it is also POSTed there as
// JSON {to, subject, html}, so any provider (Resend, Postmark, SES, Zapier...) can deliver it.
// Serverless functions stop when the response is sent, so callers must await this.
export async function sendMail(to, subject, html) {
  const db = await getDb();
  const { insertedId } = await db.collection("outbox").insertOne({ to_email: to, subject, html, created: now(), sent_at: null, error: "" });
  const url = process.env.EMAIL_WEBHOOK_URL;
  if (!url) return;
  try {
    const r = await fetch(url, {
      method: "POST",
      signal: AbortSignal.timeout(6000),
      headers: { "content-type": "application/json", ...(process.env.EMAIL_WEBHOOK_TOKEN ? { authorization: `Bearer ${process.env.EMAIL_WEBHOOK_TOKEN}` } : {}) },
      body: JSON.stringify({ to, subject, html }),
    });
    if (!r.ok) throw new Error(`webhook answered ${r.status}`);
    await db.collection("outbox").updateOne({ _id: insertedId }, { $set: { sent_at: now() } });
  } catch (err) {
    await db.collection("outbox").updateOne({ _id: insertedId }, { $set: { error: String(err.message || err).slice(0, 300) } }).catch(() => {});
  }
}

export const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
