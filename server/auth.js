import { randomBytes, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { getDb, now } from "./db.js";

const SESSION_MS = 12 * 60 * 60 * 1000;
const sha = (s) => createHash("sha256").update(s).digest("hex");
const derive = (password, salt) => scryptSync(password, salt, 64).toString("hex");

export async function createStaff(email, password) {
  const db = await getDb();
  const salt = randomBytes(16).toString("hex");
  await db.collection("staff").updateOne(
    { email: email.trim().toLowerCase() },
    { $set: { salt, hash: derive(password, salt) }, $setOnInsert: { created: now() } },
    { upsert: true },
  );
}

export async function login(email, password) {
  const db = await getDb();
  const row = await db.collection("staff").findOne({ email: String(email || "").trim().toLowerCase() });
  // Always run the hash so response time doesn't reveal whether the email exists.
  const got = Buffer.from(derive(String(password || ""), row?.salt || "0".repeat(32)), "hex");
  const want = Buffer.from(row?.hash || "0".repeat(128), "hex");
  if (!row || !timingSafeEqual(got, want)) return null;
  const token = randomBytes(32).toString("hex");
  await db.collection("sessions").insertOne({ token_hash: sha(token), email: row.email, expiresAt: new Date(Date.now() + SESSION_MS) });
  return { token, email: row.email };
}

export async function staffFromRequest(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || "");
  if (!m) return null;
  const db = await getDb();
  const s = await db.collection("sessions").findOne({ token_hash: sha(m[1]), expiresAt: { $gt: new Date() } });
  return s ? { email: s.email, tokenHash: s.token_hash } : null;
}

export async function logout(tokenHash) {
  const db = await getDb();
  await db.collection("sessions").deleteOne({ token_hash: tokenHash });
}
