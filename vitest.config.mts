import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      // "server-only" just guards against browser use; it isn't needed in tests.
      "server-only": path.resolve(__dirname, "tests/empty.ts"),
    },
  },
  test: { include: ["tests/**/*.test.ts"] },
});
