// Public GitHub repositories that get a page under /open-source/<slug>.
// The README is fetched at build time and rendered on that page.
// Only public repositories belong here: the build reads them without a token.

export type Repo = {
  slug: string;
  /** owner/name on GitHub. */
  repo: string;
  title: string;
  /** One line shown in lists. */
  summary: string;
  /** The same line in Indonesian, for the Indonesian home page. */
  summaryId: string;
  kind: "Laravel" | "Filament" | "Go" | "Product";
  /** Product page that this repository belongs to, if any. */
  product?: string;
  /**
   * Star count to show when the GitHub API can't be reached during the build,
   * with the month it was read. Leave it out rather than guess.
   */
  fallbackStars?: { count: number; asOf: string };
};

export const repos: Repo[] = [
  {
    slug: "laravel-impersonate",
    repo: "octopyid/laravel-impersonate",
    title: "laravel-impersonate",
    summary: "Log in as any user in a Laravel app.",
    summaryId: "Login sebagai user mana pun di aplikasi Laravel.",
    kind: "Laravel",
    fallbackStars: { count: 324, asOf: "December 2026" },
  },
  {
    slug: "poka-ce",
    repo: "getpoka/poka-ce",
    title: "poka-ce",
    summary: "Poka Community Edition, offline personal finance under Apache 2.0.",
    summaryId: "Poka Community Edition, aplikasi keuangan pribadi offline berlisensi Apache 2.0.",
    kind: "Product",
    product: "poka",
    fallbackStars: { count: 68, asOf: "December 2026" },
  },
  {
    slug: "filament-palette",
    repo: "octopyid/filament-palette",
    title: "filament-palette",
    summary: "Let users switch the color palette of a Filament panel.",
    summaryId: "Pengguna bisa ganti palet warna panel Filament sendiri.",
    kind: "Filament",
    fallbackStars: { count: 13, asOf: "December 2026" },
  },
  {
    slug: "tako",
    repo: "gettako/tako",
    title: "tako",
    summary: "Self-hosted deploy platform for your own servers.",
    summaryId: "Platform deploy self-hosted untuk server Anda sendiri.",
    kind: "Product",
    product: "tako",
    fallbackStars: { count: 10, asOf: "December 2026" },
  },
  {
    slug: "rune",
    repo: "octopyid/rune",
    title: "rune",
    summary: "A task runner where project tasks are CLI commands.",
    summaryId: "Task runner yang mengubah task proyek jadi perintah CLI.",
    kind: "Go",
  },
  {
    slug: "fugu",
    repo: "gettako/fugu",
    title: "fugu",
    summary: "Optional web application firewall for Tako.",
    summaryId: "Web application firewall opsional untuk Tako.",
    kind: "Product",
    product: "fugu",
  },
  {
    slug: "filament-tabify",
    repo: "octopyid/filament-tabify",
    title: "filament-tabify",
    summary: "Group Filament dashboard widgets into tabs.",
    summaryId: "Kelompokkan widget dashboard Filament ke dalam tab.",
    kind: "Filament",
    fallbackStars: { count: 1, asOf: "December 2026" },
  },
];

/** README rendering options, shared by every repository page. */
export const readmeOptions = {
  /**
   * Elements with any of these classes are left out of the page. GitHub drops
   * class attributes when it renders a README, so the element still shows
   * there. Use it on raw HTML in a README: <p class="web-hide">...</p>
   */
  hideClasses: ["web-hide"],
};
