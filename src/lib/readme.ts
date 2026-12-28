import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema, type Options as SanitizeSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import { visit, SKIP } from "unist-util-visit";
import type { Element, ElementContent, Root, RootContent, Text } from "hast";
import { readmeOptions, type Repo } from "../data/repos";

/** A README turned into HTML, or the reason it could not be. */
export type Readme = { ok: true; html: string } | { ok: false; reason: string };

/** Live facts about a repository; fallback values when GitHub can't be reached. */
export type RepoMeta = {
  stars?: number;
  starsAsOf?: string;
  license?: string;
  language?: string;
  description?: string;
  live: boolean;
};

const HIDE_BLOCK = /<!--\s*web:hide\s*-->[\s\S]*?<!--\s*\/web:hide\s*-->/gi;

const BADGE_HOSTS = [
  "img.shields.io",
  "shields.io",
  "badge.fury.io",
  "badgen.net",
  "flat.badgen.net",
  "poser.pugx.org",
  "codecov.io",
  "coveralls.io",
  "goreportcard.com",
  "pkg.go.dev",
  "snyk.io",
  "sonarcloud.io",
  "api.codeclimate.com",
  "app.netlify.com",
  "travis-ci.org",
  "travis-ci.com",
  "circleci.com",
  "deepscan.io",
  "img.badgesize.io",
];

const readmeCache = new Map<string, Promise<Readme>>();
const metaCache = new Map<string, Promise<RepoMeta>>();

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/** Stars, license and language from the GitHub API, with fallbacks. */
export function getRepoMeta(repo: Repo): Promise<RepoMeta> {
  let pending = metaCache.get(repo.repo);
  if (!pending) {
    pending = fetchRepoMeta(repo);
    metaCache.set(repo.repo, pending);
  }
  return pending;
}

async function fetchRepoMeta(repo: Repo): Promise<RepoMeta> {
  const fallback: RepoMeta = {
    stars: repo.fallbackStars?.count,
    starsAsOf: repo.fallbackStars?.asOf,
    live: false,
  };
  try {
    const res = await fetch(`https://api.github.com/repos/${repo.repo}`, {
      headers: githubHeaders(),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.warn(`[readme] GitHub API ${res.status} for ${repo.repo}; using fallback facts.`);
      return fallback;
    }
    const data = (await res.json()) as {
      private?: boolean;
      stargazers_count?: number;
      license?: { spdx_id?: string } | null;
      language?: string | null;
      description?: string | null;
    };
    if (data.private) {
      console.warn(`[readme] ${repo.repo} is private; it should not be listed.`);
      return fallback;
    }
    const license = data.license?.spdx_id;
    return {
      stars: data.stargazers_count,
      starsAsOf: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      license: license && license !== "NOASSERTION" ? license : undefined,
      language: data.language ?? undefined,
      description: data.description ?? undefined,
      live: true,
    };
  } catch (error) {
    console.warn(`[readme] Could not reach GitHub for ${repo.repo}: ${String(error)}`);
    return fallback;
  }
}

/** Fetches README.md from the repository's default branch and renders it. */
export function getReadme(repo: Repo): Promise<Readme> {
  let pending = readmeCache.get(repo.repo);
  if (!pending) {
    pending = fetchReadme(repo);
    readmeCache.set(repo.repo, pending);
  }
  return pending;
}

async function fetchReadme(repo: Repo): Promise<Readme> {
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${repo.repo}/HEAD/README.md`, {
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.warn(`[readme] README for ${repo.repo} returned ${res.status}.`);
      return { ok: false, reason: `GitHub answered ${res.status} when this page was built.` };
    }
    const markdown = await res.text();
    return { ok: true, html: await renderReadme(markdown, repo.repo) };
  } catch (error) {
    console.warn(`[readme] Could not fetch README for ${repo.repo}: ${String(error)}`);
    return { ok: false, reason: "GitHub could not be reached when this page was built." };
  }
}

/** Renders README markdown the way the site shows it. Exported for testing. */
export async function renderReadme(markdown: string, repoName: string): Promise<string> {
  const source = markdown.replace(HIDE_BLOCK, "");

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeHideClasses, readmeOptions.hideClasses)
    .use(rehypeSanitize, sanitizeSchema)
    .use(rehypeGithubPictures)
    .use(rehypeStripBadges)
    .use(rehypeGithubAlerts)
    .use(rehypeRepoUrls, repoName)
    .use(rehypeShiftHeadings)
    .use(rehypeSlug)
    .use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
      fallbackLanguage: "text",
    })
    .use(rehypeStringify)
    .process(source);

  return String(file);
}

// --- Sanitizing -------------------------------------------------------------

const sanitizeSchema: SanitizeSchema = {
  ...defaultSchema,
  // rehype-slug adds heading ids after this step, so README anchor links keep
  // working without the user-content- prefix.
  clobberPrefix: "",
  tagNames: [...(defaultSchema.tagNames ?? []), "picture", "source"],
  attributes: {
    ...defaultSchema.attributes,
    source: ["media", "srcSet", "type"],
    img: [...(defaultSchema.attributes?.img ?? []), "align", "width", "height", "loading"],
    code: [...(defaultSchema.attributes?.code ?? []), ["className", /^language-./]],
  },
};

// --- Plugins ----------------------------------------------------------------

function classesOf(node: Element): string[] {
  const value: unknown = node.properties?.className;
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") return value.split(/\s+/);
  return [];
}

function removeWhere(tree: Root, test: (node: Element) => boolean) {
  visit(tree, "element", (node, index, parent) => {
    if (parent && index !== undefined && test(node)) {
      parent.children.splice(index, 1);
      return [SKIP, index];
    }
  });
}

/** Drops elements that carry one of the configured hide classes. */
function rehypeHideClasses(hideClasses: string[]) {
  return (tree: Root) => {
    if (!hideClasses.length) return;
    removeWhere(tree, (node) => classesOf(node).some((c) => hideClasses.includes(c)));
  };
}

function isBadge(src: string): boolean {
  let url: URL;
  try {
    url = new URL(src, "https://github.com/");
  } catch {
    return false;
  }
  if (BADGE_HOSTS.includes(url.hostname)) return true;
  // GitHub Actions and most CI badges end in /badge.svg.
  return /\/badge(\.svg)?$/i.test(url.pathname);
}

function isBlank(node: ElementContent | RootContent): boolean {
  if (node.type === "text") return !(node as Text).value.replace(/\u00a0/g, " ").trim();
  if (node.type === "comment") return true;
  if (node.type === "element") {
    if (node.tagName === "br") return true;
    if (node.tagName === "img" || node.tagName === "picture") return false;
    return node.children.every(isBlank);
  }
  return false;
}

/** Removes shields.io and CI badges, then anything they leave empty. */
function rehypeStripBadges() {
  return (tree: Root) => {
    removeWhere(
      tree,
      (node) => node.tagName === "img" && typeof node.properties?.src === "string" && isBadge(node.properties.src),
    );
    // Links and paragraphs that only held badges are now empty.
    for (let pass = 0; pass < 3; pass++) {
      removeWhere(tree, (node) => ["a", "p", "div", "span"].includes(node.tagName) && isBlank(node));
    }
  };
}

/**
 * GitHub picks light or dark images with <picture> and the #gh-*-mode-only
 * suffix. Both follow the system setting, but this site also has a theme
 * toggle, so each variant becomes an image that follows the site's theme.
 */
function rehypeGithubPictures() {
  return (tree: Root) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "img" && typeof node.properties?.src === "string") {
        const src = node.properties.src;
        if (src.endsWith("#gh-dark-mode-only")) {
          node.properties.src = src.slice(0, -"#gh-dark-mode-only".length);
          node.properties.className = [...classesOf(node), "only-dark"];
        } else if (src.endsWith("#gh-light-mode-only")) {
          node.properties.src = src.slice(0, -"#gh-light-mode-only".length);
          node.properties.className = [...classesOf(node), "only-light"];
        }
      }
      if (node.tagName !== "picture" || !parent || index === undefined) return;

      const img = node.children.find((c): c is Element => c.type === "element" && c.tagName === "img");
      if (!img) {
        parent.children.splice(index, 1);
        return [SKIP, index];
      }
      const dark = node.children.find(
        (c): c is Element =>
          c.type === "element" &&
          c.tagName === "source" &&
          /prefers-color-scheme:\s*dark/.test(String(c.properties?.media ?? "")),
      );
      const replacement: Element[] = [];
      if (dark?.properties?.srcSet) {
        const darkSrc = String(dark.properties.srcSet).split(",")[0].trim().split(/\s+/)[0];
        replacement.push({ ...img, properties: { ...img.properties, className: ["only-light"] } });
        replacement.push({
          ...img,
          properties: { ...img.properties, src: darkSrc, className: ["only-dark"] },
        });
      } else {
        replacement.push(img);
      }
      parent.children.splice(index, 1, ...replacement);
      return [SKIP, index + replacement.length];
    });
  };
}

const ALERTS: Record<string, string> = {
  NOTE: "Note",
  TIP: "Tip",
  IMPORTANT: "Important",
  WARNING: "Warning",
  CAUTION: "Caution",
};

/** Turns GitHub alerts (> [!WARNING]) into callouts. */
function rehypeGithubAlerts() {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "blockquote") return;
      const first = node.children.find((c): c is Element => c.type === "element");
      if (!first || first.tagName !== "p") return;
      const text = first.children[0];
      if (!text || text.type !== "text") return;
      const match = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/.exec(text.value);
      if (!match) return;
      const kind = match[1];
      text.value = text.value.slice(match[0].length);
      if (!text.value && first.children[1]?.type === "element" && first.children[1].tagName === "br") {
        first.children.splice(1, 1);
      }
      if (first.children.every(isBlank)) node.children.splice(node.children.indexOf(first), 1);
      node.tagName = "div";
      node.properties = { className: ["callout", `callout-${kind.toLowerCase()}`] };
      node.children.unshift({
        type: "element",
        tagName: "p",
        properties: { className: ["callout-title"] },
        children: [{ type: "text", value: ALERTS[kind] }],
      });
    });
  };
}

/** Points relative links and images at GitHub, the way GitHub resolves them. */
function rehypeRepoUrls(repoName: string) {
  const blob = `https://github.com/${repoName}/blob/HEAD/`;
  const raw = `https://raw.githubusercontent.com/${repoName}/HEAD/`;
  const resolve = (value: string, base: string) => {
    if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(value)) return value;
    return new URL(value.replace(/^\.?\//, ""), base).toString();
  };
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const props = node.properties ?? {};
      if (node.tagName === "a" && typeof props.href === "string") {
        props.href = resolve(props.href, blob);
        if (/^https?:/.test(props.href)) props.rel = ["noopener"];
      }
      if (node.tagName === "img" && typeof props.src === "string") {
        props.src = resolve(props.src, raw);
        props.loading = "lazy";
        // Screen readers skip an image with an empty alt instead of reading its address.
        if (typeof props.alt !== "string") props.alt = "";
      }
    });
  };
}

/**
 * The page already has the repository name as its one h1, so README headings
 * move down a level: # becomes h2, ## becomes h3, down to h6.
 */
function rehypeShiftHeadings() {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const level = /^h([1-6])$/.exec(node.tagName)?.[1];
      if (level) node.tagName = `h${Math.min(6, Number(level) + 1)}`;
    });
  };
}
