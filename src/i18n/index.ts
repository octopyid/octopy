// English is the default language at /. Indonesian lives under /id/.
// Blog posts and open-source pages exist in English only.

export const langs = ["en", "id"] as const;
export type Lang = (typeof langs)[number];

/** Path of a page in a language: "/work" becomes "/id/work" in Indonesian. */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/id/" : `/id${path}`;
}

/** The pair of addresses for a page that exists in both languages. */
export function bothLangs(path: string): Alternates {
  return { en: localePath("en", path), id: localePath("id", path) };
}

export type Alternates = Partial<Record<Lang, string>>;

export const htmlLang: Record<Lang, string> = { en: "en", id: "id" };
export const ogLocale: Record<Lang, string> = { en: "en_US", id: "id_ID" };

const months = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
};

/** "December 2026" in English becomes "Desember 2026" in Indonesian. */
export function translateMonthYear(text: string, lang: Lang): string {
  if (lang === "en") return text;
  return months.en.reduce((out, month, index) => out.replace(month, months.id[index]), text);
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

/** Years such as "2026–present": "present" becomes "sekarang". */
export function translateYears(years: string, lang: Lang): string {
  return lang === "id" ? years.replace("present", "sekarang") : years;
}

/** Strings shared by the header, footer and page templates. */
export const ui = {
  en: {
    siteTitle: "Octopy · Software studio, Indonesia",
    siteDescription:
      "Octopy builds web systems in Laravel and Go, mobile apps in Flutter, and the Linux servers they run on, from the signed contract to the handover.",
    skip: "Skip to content",
    home: "Octopy, home",
    mainNav: "Main",
    menu: "Menu",
    meeting: "Send a project brief",
    englishOnly: "In English",
    switchTo: "Bahasa Indonesia",
    switchShort: "ID",
    themeTo: { dark: "Switch to dark theme", light: "Switch to light theme" },
    nav: { work: "Work", clients: "Clients", stack: "Stack", products: "Products", openSource: "Open source", blog: "Blog" },
    screenshots: "Screenshots",
    soon: "Screenshot coming soon",
    openLarger: "Open larger",
    close: "Close",
    star: "star",
    stars: "stars",
  },
  id: {
    siteTitle: "Octopy · Studio perangkat lunak, Indonesia",
    siteDescription:
      "Octopy membangun sistem web dengan Laravel dan Go, aplikasi mobile dengan Flutter, dan server Linux tempat semuanya berjalan, dari kontrak sampai serah terima.",
    skip: "Langsung ke konten",
    home: "Octopy, beranda",
    mainNav: "Utama",
    menu: "Menu",
    meeting: "Atur pertemuan",
    englishOnly: "Dalam bahasa Inggris",
    switchTo: "English",
    switchShort: "EN",
    themeTo: { dark: "Ganti ke tema gelap", light: "Ganti ke tema terang" },
    nav: { work: "Karya", clients: "Klien", stack: "Stack", products: "Produk", openSource: "Open source", blog: "Blog" },
    screenshots: "Screenshot",
    soon: "Screenshot segera hadir",
    openLarger: "Perbesar",
    close: "Tutup",
    star: "bintang",
    stars: "bintang",
  },
} as const;

export type UI = (typeof ui)[Lang];

/** Main menu. Pages that exist in English only are marked so in Indonesian. */
export function navFor(lang: Lang) {
  const t = ui[lang].nav;
  return [
    { label: t.work, href: localePath(lang, "/work") },
    { label: t.clients, href: localePath(lang, "/") + "#clients" },
    { label: t.stack, href: localePath(lang, "/") + "#stack" },
    { label: t.products, href: localePath(lang, "/products") },
    { label: t.openSource, href: "/open-source", englishOnly: lang !== "en" },
    { label: t.blog, href: "/blog", englishOnly: lang !== "en" },
  ];
}

/**
 * Overrides of a content entry for one language. Entries keep English at the
 * top level and may add an `id:` block with the same fields in Indonesian.
 * Arrays of objects (facts, features, gallery) are merged item by item.
 */
export function localize<T extends Record<string, any>>(data: T & { id?: Record<string, any> }, lang: Lang): T {
  if (lang === "en" || !data.id) return data;
  const out: Record<string, any> = { ...data };
  for (const [key, value] of Object.entries(data.id)) {
    const base = out[key];
    if (Array.isArray(value) && Array.isArray(base) && base.every((item) => item && typeof item === "object")) {
      out[key] = base.map((item, index) => ({ ...item, ...(value[index] ?? {}) }));
    } else if (value !== undefined) {
      out[key] = value;
    }
  }
  return out as T;
}
