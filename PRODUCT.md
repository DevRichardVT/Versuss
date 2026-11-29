# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js, deployed on Vercel.

## Users

Owners and decision-makers of established businesses that already deliver good quality in person but look weaker online (inferred from the brief's copy; the reference case is an auto repair shop). They want to invest in communication but distrust generic agency proposals that "could serve any business," and want someone who understands how their company works and what is worth showing.

## Product Purpose

A landing page for **Versuss**, a Gestão de Presença Digital (digital presence management) company. Versuss thinks, produces and runs a company's digital presence so it shows the quality the company already delivers. Success: the visitor requests a diagnosis (`Solicitar diagnóstico`) via WhatsApp.

## Positioning

Versuss does not sell generic content packages. It starts from how the client's business actually works and where it wants to go, recommends what to communicate and why, and runs the whole cycle end to end, from strategy to publication: **Planejamos · Organizamos · Produzimos · Gerenciamos**. Its proof is showing, with professional audiovisual production, what customers already experience in person.

## Operating Context

- Customers check a company's profile, content and reviews before buying; a gap between online and real-world quality loses the sale before any contact.
- Monthly rhythm with each client: full content calendar delivered every month, a follow-up meeting to review results and set next topics, shoots scheduled in advance around the client's operating routine. Values: Organização | Previsibilidade | Qualidade.
- Entry point to the service is a diagnosis conversation: talk about the business, look at how it appears online, identify what communication could show better.

## Capabilities and Constraints

- Language: Brazilian Portuguese. Copy is fixed by the brief `[Versuss] LP NV2.pdf` (repo parent folder); do not rewrite factual copy without asking.
- Page structure per brief: hero → problem (quality must show online) → team that guides and runs communication (4 steps) → benefits (professional audiovisual, value products/services, build authority) → Autotec case (before/after + videos) → monthly process → closing diagnosis CTA.
- Header: VERSUSS wordmark, links "Ver case Autotec" and "Solicitar diagnóstico".
- **All CTAs, including a floating WhatsApp button visible across the whole page, open WhatsApp directly with a prefilled message.** Number: (54) 99157-1915 → `https://wa.me/5554991571915`. Prefilled message: "Olá! Vim pelo site da Versuss e gostaria de solicitar um diagnóstico da presença digital da minha empresa."
- Autotec case needs **interactive video switching** across **six** videos with captions — Formação de mecânicos, Conhecimento técnico, Tecnologia na oficina, Estrutura e conforto, História da Autotec, and `História 2` (placeholder title "História da Autotec (parte 2)", no caption, until the user provides one).
- Source videos are 68–176 MB each (~690 MB total): transcode with ffmpeg to web-weight files plus poster frames before shipping; never ship the originals.

## Brand Commitments

- Name: Versuss (wordmark set in capitals as "VERSUSS"). Tagline: **"Coerência constrói valor"**.
- Symbol: two overlapping circles. Wordmark lettering is custom-drawn for the brand (sans-serif, straight lines with soft curves); use the logo files, never retype it in a font.
- Logo and symbol assets in three colorways: branco, chumbo, linho — `../Capa/logo-versuss/logo-versuss/` (logo + símbolo PNGs), cover art `../Capa/capa-fundo-com-simbolo.png`.
- Brand palette (client-defined, binding): **Carbon Black** (solidez, autoridade, presença), **Linen** (clareza, equilíbrio, acolhimento), **Dusk Blue** (confiança, proximidade), **Rich Mahogany** (intensidade, expressão) — `docs/reference/paleta-marca.png`.
- Approved page layout reference (binding): `docs/reference/referencial-final.png` (from brief p.10, low-res 553×2048). Brand sheets: `docs/reference/tipografia-marca.png`, `docs/reference/assinatura-marca.png`.
- Autotec logo: `../Bloco_ case autotec/autotec-logo-bordo.png`.
- Voice (from the brief): plain, direct, second person ("sua empresa"), concrete about process, no hype.

## Evidence on Hand

- Case: **Autotec Centro Automotivo** — before: irregular, unprofessional posts; after: recurring content showing team, structure and the shop's work on Instagram.
- Case videos: `../Bloco_ case autotec/*.MP4` (all six are used).
- Real public comments (Instagram, Autotec posts): `../Bloco_ audiovisual/comentarios-publico.png` — five comments (pecasfiatejeep23, brunao_mtt, filipez22, elisianekuiava, fernandapatricia.s.b). Use as-is; do not add or edit comments.
- Audiovisual block imagery: `../Bloco_ audiovisual/Objetiva Tamron com dois filtros.png` (lens + filters), `../Bloco_ audiovisual/fundo-captacao-wilian.png` (linen background with a faded photo of a Versuss shoot at the shop).
- Image: `../Objetiva Tamron com dois filtros.png` (camera lens photo).
- **Absent, do not fabricate:** metrics or follower/engagement numbers, testimonials, other clients, pricing.

## Product Principles

1. Show, don't claim: real work from real clients carries the argument.
2. Specific over generic: every section should read as made for this kind of business, not any business.
3. One action: everything leads to requesting a diagnosis on WhatsApp.
4. Predictability is part of the offer: the process is shown as clearly as the result.
