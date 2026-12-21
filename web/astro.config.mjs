import { defineConfig } from "astro/config";
export default defineConfig({
  site: process.env.SITE_PREVIEW === "1" ? "https://preview.eruul-amidral.com" : "https://eruul-amidral.com",
  server: { host: "127.0.0.1", port: 4322 },
  devToolbar: { enabled: false },
  trailingSlash: "always",
});
