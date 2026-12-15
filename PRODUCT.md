# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + TypeScript + Tailwind CSS, hosted on Vercel; contact form via a Vercel serverless route sending through Resend. No database. Same stack as the owner's stores (Lumora, Juta Svet).

## Users

- Owners of small local businesses in Serbia (salons, clinics, repair services, apartments, shops), reading in Serbian (Latin script), mostly opening the link on a phone.
- Foreign clients and employers (Upwork, LinkedIn), reading in English.

## Product Purpose

A one-page personal portfolio for Željko Prović that, in about 30 seconds, shows who he is and what he does (AI assistants and websites for small businesses), proves he can do it, and makes contact effortless. Success = the visitor tries the live agent and/or sends a message.

## Positioning

The visitor can immediately try a real, live AI agent Željko built (Harvest Green Mattress sleep guide, Agent Games 2026), instead of reading claims. He also runs his own online store and spent years in sales (Sport Vision, Renault, Dacia), so he builds around what customers actually ask before buying.

## Capabilities and Constraints

- Serbian at `/`, English at `/en/`, language switch in header.
- Contact form: name, email or phone, message; honeypot + simple rate limit; `RESEND_API_KEY` only as env var.
- Services have no prices yet: "Cena po dogovoru, ponuda za 24 sata".
- Must stay fast: Lighthouse 90+ on mobile; fonts self-hosted.
- Clickable `tel:` and Viber/WhatsApp links.

## Brand Commitments

- Accent colour dark blue #1d4f91 (from his CV) stays. Body font Source Sans 3; display face free.
- Calm, serious, plenty of white space. Motion: striking but light, no heavy libraries.
- User explicitly rejects: gradients and glassmorphism, generic icon-in-square cards.

## Evidence on Hand

- Live agent: https://hfd7s9hdkjct.run.agentplace.io (concept agent, not affiliated with Harvest Green Mattress).
- Certificate of completion, Agent Games: Main Street Edition, ID AG-MS-055 (PDF).
- Recommendation letter from Uladzislau Yanchanka, CEO Agentplace (PDF) — the only quote allowed, verbatim.
- Projects: Juta Svet (jutasvet.com), Lumora (homedecorlumora.com, ~44 orders/month, one Meta campaign 28 purchases/30 days), Lumora Admin PWA, Petzy, FarmFlow.
- Absent: photo of Željko (placeholder initials ŽP), testimonials (none — never invent), prices.

## Product Principles

1. Prove, don't claim: the live agent and live sites are the argument.
2. Plain language a salon owner understands on a phone.
3. Never invent numbers, clients, or reviews.
4. One clear next step at every point: try the agent or get in touch.
