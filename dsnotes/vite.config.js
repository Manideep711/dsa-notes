import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }
          if (id.includes("/notes/ds/")) {
            const match = id.match(/\/notes\/ds\/([^/]+)\//);
            if (match) return `notes-${match[1]}`;
          }
        },
      },
    },
  },
});
