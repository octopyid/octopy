import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://octopy.dev",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  // Old addresses from the previous site keep working.
  redirects: {
    "/notes": "/blog",
    "/notes/[...slug]": "/blog/[...slug]",
    "/workshop": "/products",
  },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
