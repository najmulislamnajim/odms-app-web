import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

import pkg from "./package.json" with { type: "json" }

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")

  return {
    plugins: [react(), tailwindcss()],
    // App version from package.json, shown on the login page and profile.
    define: { __APP_VERSION__: JSON.stringify(pkg.version) },
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "./src") },
    },
    server: {
      // 5174 so it can run next to the admin panel (odms-frontend on 5173).
      port: 5174,
      // In dev the browser calls /api on the Vite server, and Vite forwards it to FastAPI.
      // Same origin for the browser, so the backend needs no CORS setup for local work.
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://127.0.0.1:8000",
          changeOrigin: true,
        },
      },
    },
  }
})
