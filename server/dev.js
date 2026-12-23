// Local API server for development: `MONGODB_URI=... npm run dev:api` (the Vite dev server proxies /api here).
import { createServer } from "node:http";
import handler from "./handler.js";

const port = Number(process.env.PORT) || 8080;
createServer(handler).listen(port, () => console.log(`API on http://localhost:${port}`));
