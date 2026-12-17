import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

// GitHub Pages: copia index.html a 404.html para que BrowserRouter resuelva rutas profundas.
const spaFallback404 = () => {
  let outDir = path.resolve(__dirname, "dist");
  return {
    name: "spa-fallback-404",
    apply: "build" as const,
    configResolved(config: { root: string; build: { outDir: string } }) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = path.join(outDir, "index.html");
      if (fs.existsSync(index)) fs.copyFileSync(index, path.join(outDir, "404.html"));
    },
  };
};

// BASE_PATH: "/AirbnbWeb/" en usuario.github.io/AirbnbWeb, "/" con dominio propio.
export default defineConfig(() => ({
  base: process.env.BASE_PATH || "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), spaFallback404()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
