/// <reference types="vitest" />

import vue from "@vitejs/plugin-vue";
import path, { resolve } from "path";
import { defineConfig } from "vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [vue(), cssInjectedByJsPlugin(), dts({ tsconfigPath: "./tsconfig.json" })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "IonicExtraComponents",
      fileName: (format) => `ionic-extra-components.${format}.js`,
    },
    rollupOptions: {
      external: ["vue", "@ionic/vue"],
    },
  },
});
