import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Screens format dates in the device time zone; tests pin the one Awai OS ships with.
process.env.TZ = "Asia/Tokyo";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@app/osdk": resolve(import.meta.dirname, "osdk/sdk/index.ts") },
    dedupe: ["@osdk/client", "@osdk/api"],
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["test/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["test/unit/setup.ts"],
    testTimeout: 20000,
  },
});
