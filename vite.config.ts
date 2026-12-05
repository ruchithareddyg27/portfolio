import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Builds the whole site into ONE self-contained dist/index.html
// (JavaScript, CSS, fonts and the resume PDF are all inlined).
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "./",
  build: { assetsInlineLimit: 100_000_000, cssCodeSplit: false },
});
