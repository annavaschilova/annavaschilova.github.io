// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Update this to your real domain once you deploy (used for canonical & OG URLs).
  site: "https://annavaschilova.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
