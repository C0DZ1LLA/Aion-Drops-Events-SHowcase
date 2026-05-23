# Architecture — Public Summary

This document describes the architecture at a safe level for a public GitHub showcase. It avoids private implementation details.

## High-level system

```txt
User browser
  -> Next.js App Router pages
  -> Public map and creator flows
  -> Server route handlers
  -> Auth verification boundary
  -> Prisma ORM
  -> PostgreSQL
```

## Production components

| Layer | Role |
|---|---|
| Next.js App Router | Public pages, dashboard pages, metadata, routing |
| React | Interactive UI and creator workflows |
| MapLibre GL | Interactive map experience |
| Firebase Auth | User login and identity |
| Firebase Admin | Server-side token verification |
| Prisma | Typed database access |
| PostgreSQL | Persistent user, pin, report, and saved-pin data |
| Zod | API payload validation |
| Vercel | Recommended deployment target |

## Public/private source split

The public showcase repository contains visual and documentation assets. The private production repository contains the real application code, protected APIs, database schema, migrations, Firebase Admin logic, and deployment configuration.

## Security boundaries

- Browser clients never receive database credentials.
- Protected actions require verified identity.
- Admin actions require server-side role checks.
- Public search/browse endpoints filter unsafe or hidden records.
- Environment variables are managed outside GitHub.
