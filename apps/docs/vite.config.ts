/// <reference types="vitest" />

import vue from "@vitejs/plugin-vue";
import path from "path";
import { defineConfig } from "vite";
import { fetchPackageVersions, writePackageVersions } from "./scripts/fetch-package-versions.mjs";

// https://vitejs.dev/config/
export default defineConfig(async ({ command }) => ({
  plugins: [
    vue(),
    {
      name: "package-versions",
      async buildStart() {
        const result = await fetchPackageVersions();
        writePackageVersions(result);
      },
      async configureServer() {
        const result = await fetchPackageVersions();
        writePackageVersions(result);
      },
    },
  ],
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
    include: ["tests/unit/**/*.spec.ts"],
    exclude: ["tests/e2e/**", "node_modules/**", "dist/**"],
  },
}));
