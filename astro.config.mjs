import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://octopy.dev",
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // Pages that exist in both languages are linked to each other.
      i18n: { defaultLocale: "en", locales: { en: "en", id: "id" } },
      // Redirects from the old site and the error page stay out.
      filter: (page) => !/\/(404|notes|workshop)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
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
