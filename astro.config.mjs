import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import UnoCSS from "@unocss/astro";

export default defineConfig({
  site: process.env.SITE_URL || "https://ruum.jsonlee12138.com",
  output: "static",
  session: false,
  adapter: cloudflare({
    imageService: "passthrough",
  }),
  integrations: [
    UnoCSS({
      injectReset: true,
    }),
    react(),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh", "ja", "ko"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
