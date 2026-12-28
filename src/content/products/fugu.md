---
name: Fugu
order: 3
status: experimental
statusLabel: Experimental
tagline: Friendly until threatened.
summary: An optional web application firewall for Tako. It stands between Traefik and your service, asks CrowdSec AppSec about each request, then lets it through or blocks it.
source: fugu
facts:
  - { label: Type, value: Web application firewall }
  - { label: Status, value: "In development, on Tako's nightly channel" }
  - { label: Written in, value: Rust }
  - { label: License, value: Apache 2.0 }
features:
  - title: Watches first
    body: A new service only logs what would have been blocked, until you switch it to block mode.
  - title: Keeps your service up
    body: When Fugu or CrowdSec is down, requests go through unchecked, or are refused if you choose.
  - title: Can't be slowed down to get in
    body: In block mode, a request that CrowdSec cannot judge in time is refused.
  - title: Lets you correct it
    body: Switch a single rule off for one path of one service.
  - title: Shuts out repeat attackers
    body: Bans for addresses that keep attacking, if you turn them on for a service.
  - title: Logs little
    body: Events name the address and the rule that matched, never a body, a cookie or an auth header.
gallery:
  - image: ../../assets/products/fugu/requests-light.webp
    dark: ../../assets/products/fugu/requests-dark.webp
    alt: The requests that Fugu caught, from all services, in the Tako console
    caption: Requests it caught
  - image: ../../assets/products/fugu/inspect-light.webp
    dark: ../../assets/products/fugu/inspect-dark.webp
    alt: One blocked request with its full address, the rules that matched and the sender
    caption: Inspect a request
  - image: ../../assets/products/fugu/service-light.webp
    dark: ../../assets/products/fugu/service-dark.webp
    alt: The settings of one service, with mode, rules, bans and addresses that are never checked
    caption: Settings for each service
  - image: ../../assets/products/fugu/skip-rule-light.webp
    dark: ../../assets/products/fugu/skip-rule-dark.webp
    alt: Switching one rule off for one path of a service
    caption: Skip a rule on one path
  - image: ../../assets/products/fugu/block-page-light.webp
    dark: ../../assets/products/fugu/block-page-dark.webp
    alt: The page a blocked visitor sees
    caption: What a blocked visitor sees
id:
  statusLabel: Eksperimental
  tagline: Jinak, sampai diganggu.
  summary: "Web application firewall opsional untuk Tako. Fugu berdiri di antara Traefik dan layanan Anda: setiap request dicek ke CrowdSec AppSec, lalu diteruskan atau diblokir."
  facts:
    - { label: Jenis, value: Web application firewall }
    - { label: Status, value: "Masih dikembangkan, di kanal nightly Tako" }
    - { label: Bahasa, value: Rust }
    - { label: Lisensi, value: Apache 2.0 }
  features:
    - title: Pantau dulu
      body: Layanan baru cuma mencatat request yang seharusnya diblokir, sampai Anda pindahkan ke mode blokir.
    - title: Layanan tetap jalan
      body: Kalau Fugu atau CrowdSec mati, request tetap diteruskan tanpa dicek, atau ditolak kalau Anda memilih begitu.
    - title: Tak bisa lolos dengan memperlambat
      body: Di mode blokir, request yang tidak sempat dinilai CrowdSec langsung ditolak.
    - title: Bisa dikecualikan
      body: Matikan satu aturan untuk satu path di satu layanan.
    - title: Blokir penyerang berulang
      body: Ban untuk alamat yang terus menyerang, kalau Anda aktifkan di sebuah layanan.
    - title: Log seperlunya
      body: Log hanya menyimpan alamat dan aturan yang cocok, tidak pernah isi request, cookie, atau header autentikasi.
  gallery:
    - alt: Request yang ditangkap Fugu dari semua layanan, di konsol Tako
      caption: Request yang tertangkap
    - alt: Detail satu request yang diblokir, dengan alamat lengkap, aturan yang cocok, dan pengirimnya
      caption: Detail request
    - alt: Pengaturan satu layanan, berisi mode, aturan, ban, dan alamat yang tidak pernah dicek
      caption: Pengaturan per layanan
    - alt: Mematikan satu aturan untuk satu path di sebuah layanan
      caption: Pengecualian di satu path
    - alt: Halaman yang dilihat pengunjung yang diblokir
      caption: Tampilan untuk pengunjung yang diblokir
  note: Fugu belum dirilis. Tako memasangnya sebagai eksperimen di kanal nightly, dan Fugu tetap mati sampai Anda nyalakan untuk sebuah layanan.
---

Fugu has no release yet. Tako installs it as an experiment on its nightly channel, and it stays off until you turn it on for a service.
