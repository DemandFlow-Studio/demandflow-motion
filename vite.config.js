import { defineConfig } from "vite";
import { resolve } from "path";

// Builds the CDN file: dist/v1/motion.js (+ motion.css copied from public/).
// GSAP is not bundled: the script reuses the page's GSAP or loads it.
export default defineConfig({
  server: { port: 5173, cors: true },
  build: {
    outDir: "dist/v1",
    emptyOutDir: true,
    minify: "terser",
    lib: {
      entry: resolve(__dirname, "src/cdn.js"),
      name: "dfMotionBuild",
      formats: ["iife"],
      fileName: () => "motion.js",
    },
  },
});
