# AION Drops Events — Public Showcase

> Public-safe showcase repository for **AION Drops Events**, a futuristic location-based discovery platform for live events, creator drops, pop-ups, local offers, and city signals.

This repository is designed for GitHub visitors, employers, collaborators, clients, and investors. It explains the product and architecture without exposing the private production codebase.

---

## Repository status

| Area | Status |
|---|---|
| Repo type | Public showcase |
| Production source code | Not included |
| Secrets / env values | Not included |
| Private backend logic | Not included |
| Safe preview UI | Included |
| Product documentation | Included |
| Architecture summary | Included |

The real production repository should remain private under a name such as:

```txt
aion-drops-events-production
```

---

## Product vision

AION Drops Events turns a city map into a live signal layer. Creators, businesses, and event hosts can publish location-based drops with time windows, categories, images, and public detail pages. Visitors browse the world visually through an interactive map experience.

Potential use cases:

- Local events and pop-ups
- Creator meetups
- Food trucks and flash offers
- Nightlife drops
- Community alerts
- Brand activations
- Limited-time city campaigns

---

## Production system summary

The private production project is built around:

- Next.js App Router
- React UI
- PostgreSQL database
- Prisma ORM
- Firebase Auth
- Firebase Admin token verification
- MapLibre GL interactive map
- Zod validation
- Creator dashboard
- Public creator profiles
- Admin moderation APIs
- Pin reporting and safety controls
- SEO foundation with sitemap, robots, metadata, and JSON-LD

---

## Public showcase preview

This repo includes a safe visual preview shell under `app/`.

Run locally:

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

Build check:

```bash
npm run build
```

---

## What is intentionally excluded

This public repository does **not** include:

```txt
production API routes
admin source code
Prisma schema and migrations
Firebase Admin implementation
real auth logic
private business logic
rate-limit implementation
moderation internals
.env files
API keys
database URLs
service account credentials
real user data
```

---

## Repo map

```txt
app/
  page.tsx              Public-safe showcase landing page
  layout.tsx            Metadata and root layout
  globals.css           Futuristic visual system

docs/
  PRODUCT_BRIEF.md      Product story and value proposition
  ARCHITECTURE.md       Safe architecture summary
  SHOWCASE_GUIDE.md     How to use this public repo
  SECURITY.md           Public/private boundary rules
  ROADMAP.md            Future direction

public/
  screenshots/          Add sanitized screenshots here
  brand/                Add public-safe brand assets here
```

---

## Suggested GitHub settings

Recommended public repo name:

```txt
aion-drops-events-showcase
```

Recommended visibility:

```txt
PUBLIC
```

Recommended GitHub About section:

```txt
A futuristic map-based event discovery platform. Public showcase only; production source remains private.
```

Suggested topics:

```txt
nextjs react maplibre prisma postgres firebase event-discovery location-based-app portfolio-project
```

---

## License

This showcase repository is published under a restrictive public showcase license. See [`LICENSE`](LICENSE).

The code and documentation are visible for portfolio/review purposes only. They are not open-source product rights for cloning, resale, or commercial reuse.
