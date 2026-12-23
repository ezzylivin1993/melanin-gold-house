import { MongoClient } from "mongodb";

export const now = () => new Date().toISOString();

// One connection per serverless instance, reused across requests.
export function getDb() {
  if (!globalThis.__mghDb) {
    const uri = process.env.MONGODB_URI;
    if (!uri) return Promise.reject(new Error("MONGODB_URI is not set"));
    globalThis.__mghDb = (async () => {
      const client = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 8000 });
      await client.connect();
      const db = client.db(process.env.MONGODB_DB || "mgh");
      await Promise.all([
        db.collection("orders").createIndex({ order_number: 1 }, { unique: true }),
        db.collection("orders").createIndex({ created: -1 }),
        db.collection("subscribers").createIndex({ email: 1 }, { unique: true }),
        db.collection("staff").createIndex({ email: 1 }, { unique: true }),
        db.collection("promos").createIndex({ code: 1 }, { unique: true }),
        db.collection("sessions").createIndex({ token_hash: 1 }, { unique: true }),
        db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
        db.collection("ratelimits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      ]);
      return db;
    })();
    globalThis.__mghDb.catch(() => { globalThis.__mghDb = null; });
  }
  return globalThis.__mghDb;
}

// Mongo documents -> plain JSON the storefront expects (`id` instead of `_id`).
export const ser = (d) => { if (!d) return d; const { _id, ...rest } = d; return { id: String(_id), ...rest }; };
