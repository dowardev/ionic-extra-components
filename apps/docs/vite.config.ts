/// <reference types="vitest" />

import legacy from "@vitejs/plugin-legacy";
import vue from "@vitejs/plugin-vue";
import path from "path";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [vue()],
  optimizeDeps: {
    exclude: ["prettier/standalone"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@dowar/ionic-extra-vue":
        command === "serve"
          ? path.resolve(__dirname, "../../packages/vue/src/index.ts")
          : "@dowar/ionic-extra-vue",
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
  },
}));
