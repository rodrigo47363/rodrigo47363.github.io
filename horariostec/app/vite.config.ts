import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative paths work both under GitHub Pages (/horariostec/) and file://.
  base: "./",
  plugins: [
    react(),
    {
      name: "classic-entry-script",
      transformIndexHtml(html) {
        return html.replace(
          /<script type="module" crossorigin src="([^"]+)"><\/script>/,
          '<script defer src="$1"></script>',
        );
      },
    },
  ],
  server: {
    host: "0.0.0.0",
  },
  build: {
    // Classic script bundle so index.html also opens directly from disk.
    rollupOptions: {
      output: {
        format: "iife",
        inlineDynamicImports: true,
        entryFileNames: "assets/index-[hash].js",
      },
    },
  },
});
