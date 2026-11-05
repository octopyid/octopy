---
title: "The Boring Tech I Bet My Business On"
description: "My business runs on Laravel, Postgres, Docker, and two VPSes. No Kubernetes, no microservices, no exotic databases — here's why boring wins for a tiny team."
date: "2026-10-10T07:00:00.000Z"
tags: [stack, philosophy, infrastructure]
readTime: 5
---

Every year, the industry finds something new to be excited about. Every year, I keep running my business on the same unfashionable stack: Laravel, Postgres, Docker, and a couple of VPSes.

This isn't nostalgia or fear of learning. It's a deliberate bet — and after a decade of building software, it's the bet I'd make again.

## The stack, plainly

- **Laravel** for backends and admin panels (FilamentPHP does the heavy lifting)
- **Go** for CLIs and services where it fits
- **Postgres** for data — including vectors, via pgvector
- **Docker + Dokploy** for deployments
- **Ubuntu VPSes** in Singapore for compute
- **Cloudflare** in front of everything
- **Flutter** for mobile

Nothing here will impress anyone at a conference. That's the point.

## Boring is a feature

Each of these choices was made for the same reason: **a tiny team has to run all of it.**

When something breaks at 2 AM, I need the fix to be Googleable. Laravel's queue worker stuck? Thousands of people have hit that. Postgres behaving oddly? Decades of answers exist. Boring technology means boring problems — and boring problems have documented solutions.

Boring also means handover-able. If I ever need someone else to run these systems, I'm handing them the most common stack in the PHP world, not a snowflake architecture only I understand.

## What I deliberately avoid

**Kubernetes.** I evaluated k3s seriously while building Tako, my self-hosted PaaS. It's impressive technology — and completely wrong for a two-person operation. The operational overhead would eat the team. Docker Compose on a VPS gives me 90% of the benefit at 10% of the complexity.

**Microservices.** My systems are monoliths with clear module boundaries. A monolith I can debug in one codebase beats five services I have to correlate logs across.

**Exotic databases.** Postgres does relational data, full-text search, JSON, and now vectors. Every additional database is another backup strategy, another monitoring target, another thing to learn at 2 AM. One database, learned deeply.

## Boring doesn't mean stagnant

This isn't a rule against anything new — it's a rule against novelty without a reason.

FrankenPHP replaced php-fpm for Poka because the worker model measurably improved response times. pgvector earned its place because it removed an entire vector database from the architecture. Dokploy replaced hand-rolled deploy scripts because it removed toil.

> **Boring by default. Novel only with a reason — and the reason has to survive contact with a 2 AM incident.**

## The payoff

Two VPSes. One database engine. One deployment tool. A team you can count on one hand.

Everything I run — client systems serving real citizens, a product on the Play Store, my own internal tools — fits in my head at once. That's not a limitation of the stack. That's the whole strategy.
