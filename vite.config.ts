import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config for the Claude Code IDE viewer.
// `base: "./"` keeps it deployable to any subpath (Vercel, Netlify, GitHub Pages).
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 5173, host: true },
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 2000,
  },
});
