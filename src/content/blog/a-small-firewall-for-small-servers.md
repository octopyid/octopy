---
title: "A Small Firewall for Small Servers"
description: "The client servers I look after all face the open internet, and not every client can put Cloudflare or a network firewall in front. So I built Fugu, a small WAF that runs next to Tako."
date: "2026-12-28T13:30:00.000Z"
tags: [fugu, tako, security, waf, rust]
---

Once [Tako](/blog/why-i-built-my-own-deploy-platform) was handling deploys for the client servers I look after, the next worry was obvious. Every one of those servers faces the open internet, and anything on the open internet gets poked at. Open the access log of any public app and you'll see it: SQL injection attempts, requests for admin panels that don't exist, scanners trying old exploits.

The usual answer is to put something in front. A firewall at the network level, or Cloudflare. When you can do that, do it.

But not every client can. Some simply don't have access to a firewall on the network side; they have a VPS and that's it. Some can't put their site behind Cloudflare, for their own reasons. I also looked at self-hosted WAFs, and SafeLine is a capable one, but it needs a lot of resources. Many of these clients are on the same small servers that pushed me to build Tako in the first place, so that wasn't going to work either.

What I wanted was a small firewall that runs on the same server as the app, right next to Tako. That became Fugu. (A fugu is a pufferfish: friendly until threatened.)

![The requests that Fugu caught, from all services, in the Tako console](../../assets/products/fugu/requests-light.webp)
![The requests that Fugu caught, from all services, in the Tako console](../../assets/products/fugu/requests-dark.webp)
*What Fugu caught, across all services. From a test installation with sample attacks.*

## Keeping it small, and keeping it out of the way

I didn't try to write my own attack rules. That's a full-time job for a team. Fugu asks [CrowdSec AppSec](https://docs.crowdsec.net/docs/appsec/intro), which runs on the same server, whether a request looks like an attack, and then either lets it through or blocks it. Fugu itself is written in Rust, mostly to keep memory use low.

The thing I cared about most was not breaking the site. A firewall that blocks real customers is worse than no firewall. So a new service starts in Monitor mode, where Fugu only shows what it *would* have blocked, and you switch to Block once you trust it. If Fugu or CrowdSec goes down, traffic goes straight to the app, unchecked, rather than the site going dark. And when a rule is wrong for one app, you can switch off just that rule for just that path.

![Switching one rule off for one path of a service](../../assets/products/fugu/skip-rule-light.webp)
![Switching one rule off for one path of a service](../../assets/products/fugu/skip-rule-dark.webp)
*Switching one rule off for one path of one service.*

## Where it is now

Fugu is experimental. It works in my tests, but it has no release yet and it hasn't faced real visitors. It's in Tako's nightly channel and stays off until you turn it on for a service. The plan is to release it together with Tako.

It also won't make an unsafe app safe. It doesn't catch bugs in your own logic, it doesn't stop password guessing, and it can't stop a denial of service. I wrote those down in the [limitations](https://docs.gettako.dev/fugu/limitations) too.

For small servers that have nothing else in front of them, though, it's one more layer than they had before. The code is at [github.com/gettako/fugu](https://github.com/gettako/fugu).
