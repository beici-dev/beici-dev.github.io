import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://beici-dev.github.io",
  output: "static",
  integrations: [sitemap()],
  markdown: {
    // High-contrast Shiki theme: the default theme's comment/string tokens
    // failed the WCAG-AA contrast check inside code blocks.
    shikiConfig: { theme: "github-dark-high-contrast" },
  },
});
