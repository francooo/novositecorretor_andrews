import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const root = import.meta.dirname;

export default defineConfig({
  root: path.join(root, "client"),
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.join(root, "client/src") } },
  // scripts/build.ts troca para false na versão de produção.
  define: { __PREVIEW__: "true" },
  build: { outDir: path.join(root, "dist"), emptyOutDir: true },
  test: { root, include: ["tests/**/*.test.{ts,tsx}"], environment: "node" },
});
