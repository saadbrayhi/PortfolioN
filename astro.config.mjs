import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://saadbrayhi.me",
  outDir: "./out",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
  trailingSlash: "always",
  server: { port: 3000 },
});
