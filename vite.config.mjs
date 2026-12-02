import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from https://chrischang5.github.io/portfolio/
  base: "/portfolio/",
  build: {
    // Keep CRA's output dir so the gh-pages deploy script is unchanged
    outDir: "build",
  },
  server: {
    port: 3000,
    open: true,
  },
});
