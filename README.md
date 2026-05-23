# AION Drops Events

**A map-first event discovery platform for live drops, pop-ups, creator signals, local offers, and time-sensitive city activity.**

AION Drops Events turns a city map into a live signal layer. Instead of searching through scattered posts, stories, chat groups, flyers, and last-minute messages, visitors can open a map and see what is happening around them now.

![AION Drops Events preview](public/screenshots/hero-map-preview.png)

---

## What it does

Creators, local businesses, promoters, and event hosts can publish location-based drops with a time window, category, description, media, and public detail page. Visitors discover activity visually through a fast map interface.

Typical use cases:

- Pop-up events
- Food trucks and flash offers
- Creator meetups
- Nightlife drops
- Brand activations
- Local campaigns
- Community alerts
- Limited-time city experiences

---

## Product direction

The core idea is simple: **nearby activity should feel visible, alive, and time-aware.**

AION Drops Events is built around three product layers:

| Layer | Purpose |
|---|---|
| Discovery map | Browse live pins by location, category, status, and time window |
| Creator flow | Publish drops with identity, media, timing, and location details |
| Moderation layer | Review reports, hide unsafe content, and protect the public map |

---

## Current showcase

This repository contains a polished preview interface and product documentation for the AION Drops Events concept.

Run it locally:

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

Build:

```bash
npm run build
```

---

## Technical stack

- Next.js App Router
- React
- TypeScript
- PostgreSQL
- Prisma
- Firebase Auth
- Firebase Admin
- MapLibre GL
- Zod
- Vercel deployment flow

---

## Architecture snapshot

```txt
Visitor / Creator Browser
        ↓
Next.js App Router Interface
        ↓
Public Map + Creator Dashboard
        ↓
Route Handlers
        ↓
Auth Verification + Validation
        ↓
Prisma ORM
        ↓
PostgreSQL
```

The public interface is focused on product presentation. Sensitive server internals, credentials, production configuration, and admin implementation details are intentionally excluded.

---

## Repository map

```txt
app/
  page.tsx              Showcase landing page
  layout.tsx            Metadata and root layout
  globals.css           Visual system

docs/
  PRODUCT_BRIEF.md      Product vision and use cases
  ARCHITECTURE.md       High-level system design
  SECURITY.md           Security boundary notes
  ROADMAP.md            Product and engineering direction

public/
  screenshots/          Sanitized product screenshots
  brand/                Public brand assets
```

---

## Screenshots to add

```txt
public/screenshots/hero-map-preview.png
public/screenshots/creator-dashboard-preview.png
public/screenshots/pin-detail-preview.png
public/screenshots/mobile-preview.png
public/screenshots/architecture-preview.png
```

Use images that show product flow, not secrets, admin credentials, database URLs, private keys, user emails, or internal dashboards with sensitive data.

---

## License

Published under a restrictive showcase license. The material is visible for review and portfolio purposes, not for cloning, resale, or commercial reuse.

See [`LICENSE`](LICENSE).
