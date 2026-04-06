import { defineConfig } from "vite";

export default defineConfig({
  test: {
    environment: "jsdom",   // needed for React DOM testing
    globals: true,           // allows using describe, it, expect without importing
    setupFiles: "./src/setupTests.js"
  }
});