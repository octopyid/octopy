import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, slugOf } from "../lib/blog";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: "Octopy blog",
    description: "Notes from Octopy on Laravel, Go, servers and running our own products.",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${slugOf(post)}/`,
      categories: post.data.tags,
    })),
  });
}
