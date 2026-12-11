// @ts-check
import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Property-site scaffold — edit `site` to the production origin of the new
// property (e.g. https://www.example.org). Keep the core stack versions in
// package.json aligned with the network targets (issue #217).
export default defineConfig({
  site: "https://www.example.org",
  integrations: [vue(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
