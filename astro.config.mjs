// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://portfoliogustavomfg.vercel.app",
  output: "static",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },
  prefetch: false,
  devToolbar: { enabled: false },
});
