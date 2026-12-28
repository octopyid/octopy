// Every client that can be named publicly. Keep this list to real clients only.
// The home page groups them by sector, in the order of `sectors`, and lists
// each group by the year the work started, newest first.

import type { Lang } from "../i18n";

export const sectors = ["Government", "Public services and education", "Private sector"] as const;

export const sectorLabels: Record<Lang, Record<(typeof sectors)[number], string>> = {
  en: { Government: "Government", "Public services and education": "Public services and education", "Private sector": "Private sector" },
  id: { Government: "Pemerintahan", "Public services and education": "Layanan publik & pendidikan", "Private sector": "Swasta" },
};

export type Client = {
  name: string;
  sector: (typeof sectors)[number];
  /** What the organization is, in a few words, for readers outside Indonesia. */
  about: string;
  /** Year the work started. */
  from: number;
  /** Year it ended. Leave it out for one-year work, or set `ongoing`. */
  to?: number;
  ongoing?: boolean;
  work: string;
  url?: string;
  /** File name in src/content/work, when the project has its own page. */
  caseStudy?: string;
  /** Indonesian text for `about` and `work`. */
  id: { about: string; work: string };
};

export const clients: Client[] = [
  {
    name: "UKPBJ Kab. Hulu Sungai Selatan",
    sector: "Government",
    about: "Procurement unit, Hulu Sungai Selatan Regency",
    from: 2026,
    ongoing: true,
    work: "SIOPEN procurement marketplace, also run for Balangan Regency",
    url: "https://siopen.hulusungaiselatankab.go.id",
    caseStudy: "siopen",
    id: { about: "Unit pengadaan, Kabupaten Hulu Sungai Selatan", work: "Marketplace pengadaan SIOPEN, juga kami kelola untuk Kabupaten Balangan" },
  },
  {
    name: "BAZNAS Kab. Tanah Laut",
    sector: "Government",
    about: "Zakat agency, Tanah Laut Regency",
    from: 2026,
    work: "Official website",
    url: "https://baznastanahlaut.or.id",
    caseStudy: "baznas-tanah-laut",
    id: { about: "Badan amil zakat, Kabupaten Tanah Laut", work: "Website resmi" },
  },
  {
    name: "PDAM Intan Banjar",
    sector: "Public services and education",
    about: "Regional water utility",
    from: 2022,
    to: 2023,
    work: "Customer app backend, servers and mail",
    url: "https://www.intanbanjar.id/",
    caseStudy: "pdam-intan-banjar",
    id: { about: "Perusahaan air minum daerah", work: "Backend aplikasi pelanggan, server, dan email" },
  },
  {
    name: "STAI Muhajirin",
    sector: "Public services and education",
    about: "Islamic college",
    from: 2026,
    work: "Campus website, online admissions and academic system",
    url: "https://staimuhajirin.ac.id/",
    caseStudy: "stai-muhajirin",
    id: { about: "Sekolah tinggi agama Islam", work: "Website kampus, PMB online, dan SIAKAD" },
  },
  {
    name: "RPM Banjarbaru",
    sector: "Private sector",
    about: "Workshop",
    from: 2025,
    work: "Workshop management system",
    id: { about: "Bengkel", work: "Sistem manajemen bengkel" },
  },
  {
    name: "Geo Mine Energy",
    sector: "Private sector",
    about: "Mining company",
    from: 2020,
    work: "Company website",
    id: { about: "Perusahaan tambang", work: "Website perusahaan" },
  },
];

/** "2021–present", "2022–2023" or "2026". */
export function yearsOf(client: Client, lang: Lang = "en"): string {
  if (client.ongoing) return `${client.from}–${lang === "id" ? "sekarang" : "present"}`;
  if (client.to && client.to !== client.from) return `${client.from}–${client.to}`;
  return String(client.from);
}

/** Clients of one sector, newest start first. */
export function clientsIn(sector: Client["sector"]): Client[] {
  return clients.filter((client) => client.sector === sector).sort((a, b) => b.from - a.from);
}

export function clientNamed(name: string): Client {
  const client = clients.find((entry) => entry.name === name);
  if (!client) throw new Error(`Unknown client: ${name}`);
  return client;
}
