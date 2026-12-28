# Octopy · octopy.dev

The website of **Octopy**, a software studio in Indonesia: the home page, the
blog, the product pages and the open-source pages.

Built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).
The site is fully static. Logo and colors come from the brand kit in
`octopyid/brand` (Pads Via mark, Tinta & Kobalt palette).

Earlier designs are kept on `archive/*` branches.

## Develop

Node 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # static site in dist/
```

## Where things live

| Path | What |
| :--- | :--- |
| `src/pages/index.astro` | Home page |
| `src/content/blog/` | Blog posts, one Markdown file each |
| `src/content/products/` | Product pages (Tako, Poka, Fugu, Mobiq) |
| `src/content/work/` | Client project pages under `/work` |
| `src/data/repos.ts` | Repositories that get an open-source page |
| `src/data/clients.ts` | Clients on the home page |
| `src/data/site.ts` | Email and links |
| `src/i18n/` | Indonesian version: shared strings, home page and page templates |
| `src/views/` | Page templates shared by the English and Indonesian routes |
| `src/styles/global.css` | Theme colors, fonts and long-form text styles |
| `src/assets/` | Images that Astro resizes at build time |
| `public/` | Favicons, web manifest and the link preview image |

## Writing a blog post

Add a Markdown file to `src/content/blog/`. The file name becomes the address:
`src/content/blog/hello-world.md` is published at `/blog/hello-world`.

```md
---
title: "Hello world"
description: "One or two sentences for the list and for link previews."
date: 2027-01-15
tags: [laravel, servers]
draft: false
---

The post, in Markdown.
```

- `date` sets the order. `updated` is optional.
- `readTime` (minutes) is optional; without it the site works it out.
- `draft: true` keeps a post off the built site. It still shows in `npm run dev`.
- Code blocks are highlighted, in both themes.

Push to `main` and the site rebuilds. The post also appears in `/rss.xml` and
in "From the blog" on the home page.

## Open-source pages

Each entry in `src/data/repos.ts` gets a page at `/open-source/<slug>`. The
build downloads the repository's `README.md` from GitHub and renders it, with
star count, license and language from the GitHub API. List public
repositories only; the build reads them without a token.

While rendering a README the site:

- drops badge images (shields.io, CI and coverage badges, anything ending in
  `/badge.svg`), and the links and lines that held only badges;
- shows the light or dark version of `<picture>` and `#gh-light-mode-only` /
  `#gh-dark-mode-only` images to match the site's theme;
- turns GitHub alerts (`> [!WARNING]`) into callouts;
- points relative links and images at the repository on GitHub.

### Hiding part of a README on the website

Wrap Markdown in these comments. GitHub doesn't show comments, so the README
looks the same on GitHub:

```md
<!-- web:hide -->
Only on GitHub: install from source, contributing, sponsors...
<!-- /web:hide -->
```

For raw HTML, add the class `web-hide`. GitHub drops class attributes when it
renders a README, so the element still shows there:

```html
<p align="center" class="web-hide">
  <img src="art.png" alt="Banner" />
</p>
```

The list of classes is `readmeOptions.hideClasses` in `src/data/repos.ts`.
Add another class there to hide it too, for example `filament-hidden`.

If GitHub can't be reached during a build, the page says that the README could
not be loaded and links to GitHub, and the star counts fall back to the values
in `fallbackStars`. Set `GITHUB_TOKEN` in the environment for a local build if
you hit the API rate limit.

## Product pages

Each file in `src/content/products/` is one page at `/products/<file name>`.
The front matter holds the status, the facts table, the features and the
gallery; the Markdown body is a short note under "What it does".

Gallery entries:

```yaml
gallery:
  - image: ../../assets/products/tako/dashboard-light.webp
    dark: ../../assets/products/tako/dashboard-dark.webp   # optional
    alt: What the screenshot shows
    caption: Dashboard                                      # optional
    kind: desktop                                           # or phone
```

Leave `image` out to show an empty, labeled slot until the screenshot exists.
Images go in `src/assets/products/<product>/`; Astro resizes them at build time.

## Theme

The page follows the system's light or dark setting. The button in the header
switches it and remembers the choice; choosing the theme the system already
uses forgets it again, so the page follows the system from then on. Colors are
the brand kit's `paper` (light) and `ink` (dark) themes.

## Deploy

`main` deploys to octopy.dev on every push, through Cloudflare's build from
this repository (`npm run build`, output in `dist/`). The build needs internet
access for the READMEs; when GitHub can't be reached it falls back to the facts
in the product files instead of failing.

`wrangler.jsonc` tells `wrangler deploy` to upload `dist/` as static assets for
the `octopy` Worker, with `404.html` for unknown addresses. The old `/notes` and
`/workshop` addresses redirect through `redirects` in `astro.config.mjs`.

## Adding a client project

Add a Markdown file to `src/content/work/`. The file name becomes the address:
`src/content/work/siopen.md` is published at `/work/siopen`. Copy an existing
file for the fields; `order` sets the place in lists. To link it from the
client list on the home page, set `caseStudy` to the file name in
`src/data/clients.ts`.

## Adding screenshots

Galleries on product and work pages show a "Screenshot coming soon" frame for
every entry without an image. To replace one:

1. Get the client's permission first, and make sure the screenshot shows no
   personal data of citizens, customers or staff (names, numbers, addresses,
   faces). Use test data or blur it.
2. Save the image as PNG or WebP under `src/assets/work/<project>/`, for
   example `src/assets/work/siopen/marketplace.png`. Desktop screens look best
   at 16:10 (for example 1600×1000), phone screens at about 9:19.
3. Add `image:` to the entry in the project's file, relative to that file:

   ```yaml
   gallery:
     - image: ../../assets/work/siopen/marketplace.png
       dark: ../../assets/work/siopen/marketplace-dark.png # optional
       alt: The SIOPEN marketplace, as an agency sees it
       caption: Marketplace
   ```

`kind: phone` makes an entry a phone screen. Astro resizes the images at build
time, they load lazily, and a click opens a larger view. Product pages work the
same way, with images under `src/assets/products/<product>/`.

## Languages

English is the default at `/`; Indonesian lives under `/id/` for the home,
work and product pages. Blog posts and open-source pages are English only and
are marked as such in the Indonesian menu.

- Home page text: `src/i18n/home.ts`, one block per language.
- Work and product pages: the English fields at the top of each Markdown file,
  and an `id:` block with the Indonesian text. A field left out of `id:` falls
  back to English. Gallery captions in `id.gallery` match the English entries
  by position.
- Each page sets its `hreflang` alternates; the sitemap (`/sitemap.xml`) links
  the two versions of a page to each other.
