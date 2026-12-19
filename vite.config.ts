import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// One bundle, no remote assets: the WebView loads only files shipped in the APK.
export default defineConfig({
  root: resolve(import.meta.dirname, "src"),
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@app/osdk": resolve(import.meta.dirname, "osdk/sdk/index.ts"),
      "@awai/ui/react": resolve(import.meta.dirname, "vendor/awai-ui/react/index.js"),
    },
    // osdk/ has its own install; the app and the runtime must share one client.
    dedupe: ["react", "react-dom", "@osdk/client", "@osdk/api", "@osdk/react", "@osdk/react-components"],
  },
  build: {
    outDir: resolve(import.meta.dirname, process.env.AWAI_DIST_DIR ?? "tauri/dist"),
    // tauri/dist also holds the sync / vault screen built by tauri/scripts.
    emptyOutDir: false,
    sourcemap: false,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 2000,
    rolldownOptions: {
      input: resolve(import.meta.dirname, "src/drive.html"),
      output: {
        codeSplitting: false,
        entryFileNames: "drive.js",
        assetFileNames: (info) => ((info.names?.[0] ?? info.name ?? "").endsWith(".css") ? "drive.css" : "assets/[name]-[hash][extname]"),
      },
    },
  },
});
