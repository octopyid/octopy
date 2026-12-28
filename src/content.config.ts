import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Minutes; worked out from the text when left out. */
    readTime: z.number().optional(),
    /** Drafts build in `npm run dev` only. */
    draft: z.boolean().default(false),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      status: z.enum(["live", "beta", "experimental", "soon"]),
      statusLabel: z.string(),
      tagline: z.string(),
      summary: z.string(),
      website: z.url().optional(),
      /** Slug of the repository page under /open-source, if the code is public. */
      source: z.string().optional(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      features: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
      gallery: z
        .array(
          z.object({
            /** Leave out to show an empty, labeled slot until the screenshot exists. */
            image: image().optional(),
            /** Optional dark-theme version of the same screen. */
            dark: image().optional(),
            alt: z.string(),
            caption: z.string().optional(),
            kind: z.enum(["phone", "desktop"]).default("desktop"),
          }),
        )
        .default([]),
    }),
});

export const collections = { blog, products };
