import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    // ✅ Use dist for Vercel (default expected output folder)
    outDir: "dist",
    chunkSizeWarningLimit: 3000, // you can raise this to silence large bundle warnings
  },
  plugins: [
    tsconfigPaths(),
    react(),
    tagger(),
  ],
  server: {
    port: 4028,            // dev server port
    host: "0.0.0.0",       // allow external access
    strictPort: true,
    allowedHosts: [
      ".amazonaws.com",
      ".builtwithrocket.new"
    ],
  },
});
