/// <reference types="vitest" />

import vue from "@vitejs/plugin-vue";
import path, { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()], // Elimina legacy() de aquí
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/lib/index.ts"),
      name: "MiLibreriaIonicVue", // Nombre global de la librería (para UMD)
      fileName: (format) => `mi-libreria-ionic-vue.${format}.js`,
    },
  },
});
