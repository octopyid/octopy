---
name: Tako
order: 2
status: beta
statusLabel: Public beta
tagline: Ship to every server you own.
summary: A self-hosted deploy platform. Connect a GitHub repository, and Tako builds the app, checks that it is healthy and serves it over HTTPS, on one Linux server or several, all from one console.
website: https://gettako.dev
source: tako
facts:
  - { label: Type, value: Self-hosted deploy platform }
  - { label: Status, value: Public beta, pre-1.0 }
  - { label: Runs on, value: "Linux, x86_64 or arm64" }
  - { label: Smallest master, value: "1 CPU, 1 GB RAM" }
features:
  - title: Deploys from GitHub
    body: Repositories, Dockerfiles, Compose stacks and pre-built images, on every push if you want.
  - title: Checks each release
    body: A release gets traffic only after its health check passes, and rolls back when it fails.
  - title: Domains and HTTPS
    body: Traefik and Let's Encrypt, with passwords and rate limits where you want them.
  - title: No SSH to your servers
    body: A small agent on each server connects out to the master over mutual TLS, so nodes can sit behind NAT.
  - title: Logs, metrics and alerts
    body: Build and runtime logs, a web terminal, and alerts to Discord, Slack and Telegram.
  - title: Nothing extra to run
    body: State is one SQLite database. There is no PostgreSQL or Redis to operate.
gallery:
  - image: ../../assets/products/tako/dashboard-light.webp
    dark: ../../assets/products/tako/dashboard-dark.webp
    alt: Dashboard of the Tako console with the nodes, their load and the recent activity
    caption: Dashboard
  - image: ../../assets/products/tako/topology-light.webp
    dark: ../../assets/products/tako/topology-dark.webp
    alt: Topology view, a master connected to its workers with the services on each node
    caption: Every node and what runs on it
  - image: ../../assets/products/tako/live-light.webp
    dark: ../../assets/products/tako/live-dark.webp
    alt: Live page, a world map of the nodes above the access log
    caption: Traffic as it arrives
  - image: ../../assets/products/tako/service-light.webp
    dark: ../../assets/products/tako/service-dark.webp
    alt: Service page with health per hour and per day, containers and resource use
    caption: Health of each service
  - image: ../../assets/products/tako/monitor-light.webp
    dark: ../../assets/products/tako/monitor-dark.webp
    alt: Monitor page with CPU, memory, network and storage charts
    caption: Load across the cluster
---

Tako runs Octopy's own production services. It uses Docker, not Kubernetes, and has a single master, so read the [limitations](https://docs.gettako.dev/limitations) before you choose it.
