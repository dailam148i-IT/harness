# Validation

## Proof Strategy

The migration is complete when Docker PostgreSQL starts, Prisma migrations and
seed run, API tests pass, Next.js builds, the API builds, and E2E proves the
catalog, auth, checkout, order history, admin, fulfillment, and audit loop.

## Test Plan

| Layer | Cases |
| --- | --- |
| Unit | API service rules for product eligibility, checkout, fulfillment, and audit event creation. |
| Integration | Prisma-backed API routes against local PostgreSQL. |
| E2E | Next.js UI browse, login, checkout, order history, admin orders, and audit log. |
| Platform | Docker PostgreSQL, API server, web server, and production builds. |
| Performance | Basic build size and page responsiveness during E2E. |
| Logs/Audit | Persistent audit rows for login, checkout, fulfillment, and admin actions. |

## Fixtures

- Customer: `buyer@example.com` / `buyer123`
- Admin: `admin@launchcart.test` / `admin123`
- Products: LaunchStack Pro, PluginForge UI Kit, CloudOps License Pack.
- Suspended policy item: Legacy Account Transfer.

## Commands

```text
docker compose up -d postgres
npm run db:migrate
npm run db:seed
npm run build
npm run test
npm run test:e2e
npm run test:release
```

## Acceptance Evidence

Verified on 2026-05-10.

```text
npm run test:release
```

Result:

- Docker PostgreSQL started through `docker compose up -d postgres`.
- Prisma Client generated and migrations deployed with no pending migrations.
- Seed data loaded successfully.
- API build passed.
- Next.js production build passed.
- API unit test passed.
- Web unit test passed.
- Playwright E2E passed in Chromium desktop and Pixel 5 mobile projects.

Known warning:

- Prisma reports that `package.json#prisma` seed configuration is deprecated
  for Prisma 7. This does not block the current release proof and is tracked in
  `docs/HARNESS_BACKLOG.md`.
