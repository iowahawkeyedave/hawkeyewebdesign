// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://hawkeyewebdesign.dev",
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/about/") && !page.endsWith("/portfolio/"),
    }),
  ],
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
