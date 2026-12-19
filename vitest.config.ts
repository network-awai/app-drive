import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Screens format dates in the device time zone; tests pin the one Awai OS ships with.
process.env.TZ = "Asia/Tokyo";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@app/osdk": resolve(import.meta.dirname, "osdk/sdk/index.ts"),
      "@awai/ui/react": resolve(import.meta.dirname, "vendor/awai-ui/react/index.js"),
    },
    dedupe: ["react", "react-dom", "@osdk/client", "@osdk/api", "@osdk/react", "@osdk/react-components"],
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["test/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["test/unit/setup.ts"],
    testTimeout: 60000,
    server: { deps: { inline: ["@osdk/react-components", /^@blueprintjs\//] } },
  },
});
