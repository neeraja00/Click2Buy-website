import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    globalSetup: ["./tests/globalSetup.mjs"],
    setupFiles: ["./tests/setup.mjs"],
    fileParallelism: false,
    testTimeout: 30000,
    hookTimeout: 120000,
  },
});
