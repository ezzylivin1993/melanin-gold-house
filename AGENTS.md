# Project notes

Minah’s Gold House (Philadelphia, PA): luxury fine-jewelry shop. Copy says "pieces"/"jewelry"; USD prices; no animal pendants or birthstones.

## Stack
Vite + React 19 + Tailwind v4 (tokens in `src/index.css` @theme; fonts Bodoni Moda + Jost). `icon:<lucide-name>` imports are resolved by `tools/icon-plugin.js`. API: Vercel serverless function `api/[...path].js` -> `server/handler.js`, MongoDB via `server/db.js` (needs `MONGODB_URI`). See README.md.

## Rules
- Routes live in `src/App.jsx`; router basename comes from `import.meta.env.BASE_URL`.
- Catalog and prices: `src/data/shop.js` only; the API imports it. Never duplicate prices.
- Orders are created only by `POST /api/orders` (server recomputes prices and promo). Customer lookup: `POST /api/track`. Staff API under `/api/admin/*` uses Bearer session tokens stored in the `sessions` collection.
- Serverless: no local disk, no in-memory state; await all work (emails) before responding; rate limits live in MongoDB.
- Payment is not taken on site; a payment link is emailed manually.
- Client state in localStorage: bag `mgh-bag-v1`, saved `mgh-saved-v1`, recent `mgh-recent-v1`; staff token in sessionStorage.
- Order numbers look like `MGH-XXXXXX`.
- Karat: every listed price is the 14k price. KARATS/karatPrice in src/data/shop.js set the multipliers (placeholders). The server recomputes price from the item's karat. 24k is yellow only. Brand name is Minah’s Gold House; order numbers look like MGH-XXXXXX.
