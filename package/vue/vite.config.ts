/// <reference types="vitest" />

import vue from "@vitejs/plugin-vue";
import path, { resolve } from "path";
import { defineConfig } from "vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

export default defineConfig({
  plugins: [vue(), cssInjectedByJsPlugin()],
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
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, "src/lib/index.ts"),
      name: "IonicExtraComponents",
      fileName: (format) => `ionic-extra-components.${format}.js`,
    },
    rollupOptions: {
      external: ["vue", "@ionic/vue"],
    },
  },
});
