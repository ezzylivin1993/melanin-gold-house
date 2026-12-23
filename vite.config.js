import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import iconPlugin from "./tools/icon-plugin.js";

// `npm run dev` serves the storefront on :5173 and forwards /api to the local API server (`npm run dev:api`) on :8080.
export default defineConfig({
  plugins: [iconPlugin(), react(), tailwind()],
  server: {
    proxy: {
      "/api": "http://localhost:8080",
    },
  },
});
