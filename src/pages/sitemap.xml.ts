import type { APIRoute } from "astro";

// The sitemap integration writes sitemap-index.xml and sitemap-0.xml. This
// gives search engines and people the address they usually try first.
export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL("/sitemap-0.xml", site)}</loc></sitemap></sitemapindex>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
