# Architecture

## System overview

```txt
Browser
  → Next.js App Router
  → Public discovery pages
  → Creator publishing flow
  → Server route handlers
  → Auth and validation boundary
  → Prisma
  → PostgreSQL
```

## Main components

| Component | Role |
|---|---|
| Next.js App Router | Product pages, routing, metadata, dashboard views |
| React | Interactive interface and creator workflows |
| MapLibre GL | Map experience and pin rendering |
| Firebase Auth | User identity and login flow |
| Firebase Admin | Server-side token verification |
| Prisma | Typed database access |
| PostgreSQL | Persistent pins, users, reports, and saved items |
| Zod | Request validation |
| Vercel | Deployment path |

## Main flows

### Public discovery

```txt
Visitor opens map
  → app loads active drops
  → map renders pins
  → visitor filters by category/status
  → visitor opens detail page
```

### Creator publishing

```txt
Creator signs in
  → creates a drop
  → payload is validated
  → server verifies identity
  → drop is saved
  → public map receives the new signal
```

### Moderation

```txt
Visitor reports unsafe drop
  → report is stored
  → admin reviews report
  → unsafe content can be hidden or removed
```

## Security boundary

Public browsing can expose approved map records. Protected actions require identity verification. Admin actions require server-side role checks. Secrets and service credentials stay outside the repository.
