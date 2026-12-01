import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// The same setup as academic.farhansadeek.com (notes), so the family's bar,
// left column and text sizes come from the same code
export default defineConfig({
  site: "https://research.farhansadeek.com",
  integrations: [tailwind({ applyBaseStyles: false })],
  outDir: "./dist",
  trailingSlash: "ignore",
  build: {
    inlineStylesheets: "always",
  },
  // OpenResearch/ is the OpenResearch app's workspace (git-ignored, large
  // clones such as TensorFlow): not the site, so the dev server leaves it be
  vite: {
    server: {
      watch: { ignored: ["**/OpenResearch/**"] },
    },
  },
});
