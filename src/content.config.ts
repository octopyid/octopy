import { defineCollection, type SchemaContext } from "astro:content";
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

/** One screenshot in a gallery, shared by products and work. */
const shotSchema = (image: SchemaContext["image"]) =>
  z.object({
    /** Leave out to show an empty, labeled slot until the screenshot exists (products only). */
    image: image().optional(),
    /** Optional dark-theme version of the same screen. */
    dark: image().optional(),
    alt: z.string(),
    caption: z.string().optional(),
    kind: z.enum(["phone", "desktop"]).default("desktop"),
  });

/** Indonesian text for a gallery entry, matched to the English list by position. */
const shotText = z.object({ alt: z.string().optional(), caption: z.string().optional() });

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
      gallery: z.array(shotSchema(image)).default([]),
      /** Indonesian version of the text fields above, for /id/products. */
      id: z
        .object({
          statusLabel: z.string(),
          tagline: z.string(),
          summary: z.string(),
          facts: z.array(z.object({ label: z.string(), value: z.string() })),
          features: z.array(z.object({ title: z.string(), body: z.string() })),
          gallery: z.array(shotText),
          /** Replaces the Markdown body, which stays English. */
          note: z.string(),
        })
        .partial()
        .optional(),
    }),
});

// Client projects, one Markdown file each, shown at /work/<file name>.
const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Lower numbers come first in lists. */
      order: z.number(),
      /** Short label for the kind of work, such as "Procurement". */
      field: z.string(),
      years: z.string(),
      summary: z.string(),
      clients: z.array(z.object({ name: z.string(), url: z.url().optional(), note: z.string().optional() })).min(1),
      /** What the client needed, in one or two sentences. */
      needed: z.string(),
      built: z.array(z.string()).min(1),
      /** Who did what: Supian, Octopy, the client. */
      role: z.string(),
      /** Only tools that were really used. Leave out when unsure. */
      stack: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      /** Screenshots without personal data. Entries without an image are not shown. */
      gallery: z.array(shotSchema(image)).default([]),
      /** Indonesian version of the text fields above, for /id/work. */
      id: z
        .object({
          field: z.string(),
          years: z.string(),
          summary: z.string(),
          clients: z.array(z.object({ note: z.string().optional() })),
          needed: z.string(),
          built: z.array(z.string()),
          role: z.string(),
          stack: z.array(z.string()),
          gallery: z.array(shotText),
        })
        .partial()
        .optional(),
    }),
});

export const collections = { blog, products, work };
