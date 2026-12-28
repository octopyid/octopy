---
title: "Why I Built My Own Deploy Platform"
description: "Most of my clients hand me their servers to look after, and one client often means several servers. I needed one place to deploy and watch all of them, and it had to be light enough for the small ones. That's how Tako started."
date: "2026-12-28T13:00:00.000Z"
tags: [tako, self-hosted, golang, deployment]
---

A lot of my work doesn't end when the app is finished. Most of my clients hand their servers over to me and pay me to look after them. I deploy the updates, keep an eye on things, and I'm the one they call when something stops working.

With two or three servers, doing that by hand is fine. You SSH in, pull the latest code, rebuild, check the logs, log out. You remember which server runs what.

But it's rarely one server per client. A college might run its systems across several machines. A government procurement system can be spread over a whole set of servers on its own, big ones, but many of them. Add more clients, and the number of machines grows much faster than the client list. Each one has its own setup and its own little quirks, and a small fix means logging in to machine after machine and repeating the same steps. At some point I realised I was spending more time remembering *where* things were than actually working on them.

What I wanted was simple to say: push to GitHub and have it deploy on its own, and one place where I can see every server of every client at once.

## Trying the obvious tools first

I didn't want to build this. Tools like Dokploy already do it, and Dokploy is genuinely good. I used it.

The problem was the smaller clients. Not every client has big servers; many run on a small VPS, because that's what the budget allows. There, every bit of memory the platform takes is memory the client's app doesn't get. Dokploy needs a fair amount of resources to run, and on those machines it just felt too heavy. I wanted one tool that fits both: light enough for the small servers, and able to handle a client with many big ones from the same console.

So I started writing my own, and called it [Tako](https://gettako.dev). *Tako* is Japanese for octopus: one head, many arms. That's roughly the idea.

![Dashboard of the Tako console with the nodes, their load and the recent activity](../../assets/products/tako/dashboard-light.webp)
![Dashboard of the Tako console with the nodes, their load and the recent activity](../../assets/products/tako/dashboard-dark.webp)
*The Tako dashboard. Addresses, domains and some names are hidden.*

## What Tako ended up being

The goal from day one was to stay light. The master is a Go server with a Next.js console. Each server gets a small Go agent, and there's no PostgreSQL or Redis to run next to it; all of Tako's state lives in one SQLite file. The [benchmark in the docs](https://docs.gettako.dev/benchmark) puts Tako's idle footprint well below Dokploy's, though the two don't ship the same features.

One choice turned out to matter a lot for client servers. The agent on each server dials *out* to the master, instead of the master logging in over SSH. I don't keep SSH keys for every client's machine in one place, and a server doesn't need a management port open to the world.

Now a push to GitHub builds the app, checks that it's healthy, and only then sends traffic to it. If the check fails, it rolls back. And I have one console where every client's server shows up.

![Topology view, a master connected to its workers with the services on each node](../../assets/products/tako/topology-light.webp)
![Topology view, a master connected to its workers with the services on each node](../../assets/products/tako/topology-dark.webp)
*Every server and what runs on it, in one view.*

It's still pre-1.0, and I'd be lying if I said it was finished. It runs my own production services, but there's one master with no failover, it's Docker rather than Kubernetes, and an update can still break things. I take a snapshot before every update, and I wrote the [limitations](https://docs.gettako.dev/limitations) down so nobody has to find them the hard way.

If you look after servers for other people, big or small, maybe it helps you too. The code is open source at [github.com/gettako/tako](https://github.com/gettako/tako).
