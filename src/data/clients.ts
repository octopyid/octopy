// Every client that can be named publicly. Keep this list to real clients only.
export type Client = {
  name: string;
  sector: string;
  years: string;
  work: string;
  url?: string;
};

export const clients: Client[] = [
  { name: "UKPBJ Kab. Hulu Sungai Selatan", sector: "Government", years: "2021–now", work: "SIOPEN, procurement marketplace", url: "https://siopen.hulusungaiselatankab.go.id" },
  { name: "UKPBJ Kab. Balangan", sector: "Government", years: "2023–now", work: "SIOPEN, procurement marketplace", url: "https://siopen.balangankab.go.id" },
  { name: "PDAM Intan Banjar", sector: "Water utility", years: "2022–23", work: "Backend for the customer app, servers, mail", url: "https://www.intanbanjar.id/" },
  { name: "STAI Muhajirin", sector: "Higher education", years: "2026", work: "Campus site, PMB Online, SIAKAD", url: "https://staimuhajirin.ac.id/" },
  { name: "BAZNAS Kab. Tanah Laut", sector: "Zakat agency", years: "2026", work: "Official website", url: "https://baznastanahlaut.or.id" },
  { name: "RPM Banjarbaru", sector: "Workshop", years: "2025", work: "Workshop management system" },
  { name: "Geo Mine Energy", sector: "Mining", years: "2020", work: "Company website" },
];
