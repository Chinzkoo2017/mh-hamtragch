import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://eruul-amidral.com",
  server: { host: "127.0.0.1", port: 4322 },
  devToolbar: { enabled: false },
  trailingSlash: "always",
});
