# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, all confirmed, all arriving mostly from WhatsApp, Instagram and Google on a phone:

- **Launch buyers:** people buying an apartment off-plan or under construction in the south of the Island (Campeche) to live in. They need plans, typologies, payment conditions and construction progress before they talk to anyone.
- **Investors:** buying for income or appreciation, often from outside Santa Catarina. They need someone local they can trust without visiting often.
- **Owners who want to sell:** arrive through "Vender meu imóvel" to request a free valuation.
- **Resale buyers:** browse the filtered catalog of ready properties.

The job across all four: decide whether Cleiton is the right person to trust with a large purchase or sale, then start a conversation (WhatsApp first, form as fallback).

## Product Purpose

Personal site and property catalog for Cleiton Molon, real estate broker (Corretor de Imóveis, CRECI SC 20362) in Florianópolis and Grande Florianópolis. It exists to convert visits into WhatsApp conversations, visit requests and leads. Success is a qualified contact that names the property or launch the visitor is interested in.

## Positioning

A single broker, not an agency, who:

- accompanies the client end to end, from the first conversation to the deed;
- knows the south of the Island (Campeche and surroundings) in depth;
- specializes in launches: price tables, plans, construction timelines, conditions;
- communicates clearly and quickly, mostly by WhatsApp.

The three real testimonials independently confirm clarity, regional knowledge and persistence.

## Operating Context

- Visitors usually land on a specific launch or property page from a shared link, then check who Cleiton is.
- Contact goes to WhatsApp ((48) 99911-3142) with a prefilled message carrying the property code; forms post to an n8n webhook and fall back to WhatsApp.
- Content is maintained by editing `src/data/*.ts` and deploying on Vercel; there is no admin panel.

## Capabilities and Constraints

- Next.js 16 App Router, TypeScript, Tailwind CSS v4, Motion. Pages: `/`, `/imoveis`, `/imoveis/[slug]`, `/lancamentos`, `/lancamentos/[slug]`, `/vender-seu-imovel`, `/sobre`, `/contato`, legal pages, 404.
- Catalog filters, gallery with lightbox, financing simulator, favorites, VIP list, lead forms (single `LeadForm` + server action with honeypot and rate limit).
- Analytics and conversion events load only with consent and a configured ID.
- Never publish the exact address (street and number); only neighborhood and city.
- Demo listings (`isDemo`) are examples and must be replaced before launch; they are excluded from SEO.
- Blog and neighborhood pages are phase 2.

## Brand Commitments

- Name "Cleiton Molon", title "Corretor de Imóveis", CRECI SC 20362, WhatsApp and e-mail in `src/config/site.ts`.
- **Binding (user, 2026-12-11):** keep the current visual world and palette: night blue `ink`, warm off-white `paper`, bronze accent, Newsreader display and Hanken Grotesk text. Design work refines this world; it does not replace it. The "CM" monogram and wordmark remain as they are; do not invent a logo.
- Voice: Portuguese (pt-BR), direct, no promises of appreciation ("sem prometer valorização").

## Evidence on Hand

- Launches with real material: Nautic (Campeche) in `public/lancamentos/nautic-campeche/` and La Mare Campeche in `public/lancamentos/la-mare-campeche/` (renders, aerials, plans).
- Hero photo: aerial of Ilha do Campeche, `public/hero.jpg`.
- Three real, authorized testimonials in `src/data/prova-social.ts`.
- **Absent, must not be fabricated:** photo of Cleiton, bio text (placeholder), real resale listings, numeric indicators (sales count, years, volume), social media links.

## Product Principles

1. Trust before inventory: a visitor must be able to judge Cleiton as a person within one screen of any page.
2. Every page ends one tap from WhatsApp, carrying context (property code or launch name).
3. Real or nothing: no invented numbers, testimonials, listings or claims.
4. Launch material is the strongest evidence; give plans, progress and conditions room to be read.
5. Phone first: most visits arrive from a shared link on a phone.

## Accessibility & Inclusion

WCAG AA contrast for text; motion respects `prefers-reduced-motion` (existing implementation does).
