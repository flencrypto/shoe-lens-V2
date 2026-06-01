# SOLELENS

SOLELENS is an AI-native listing intelligence app for resale sellers.

## Stack

- Next.js App Router + TypeScript (strict)
- Tailwind CSS
- Route handlers + in-memory data layer (connector-ready architecture)
- Zod contracts for AI response validation
- PWA manifest + service worker + offline fallback
- Vitest + Playwright smoke coverage

## Run

```bash
pnpm install --no-frozen-lockfile --ignore-scripts
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright test
```

## MVP flow

1. Sign in (`/signin`)
2. Capture product (`/products/new`)
3. Run AI analysis (`/products/:productId`)
4. Generate and edit listing (`/listings/:listingId/edit`)
5. Export CSV (`/api/listings/:listingId/export`)
