# LaunchCart Digital Storefront

This repository contains the Harness v0 operating docs plus a Next.js/NestJS
MVP for a digital products storefront.

## Local Development

```bash
npm install
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev
```

Open `http://127.0.0.1:3000`. The NestJS API runs at
`http://127.0.0.1:3001/api`.

## Validation

```bash
npm run validate:quick
npm run test:e2e
npm run test:release
```

The MVP uses Docker PostgreSQL, Prisma seed data, demo JWT auth, sandbox
checkout, and database-backed fulfillment records. It does not process real
payments, send email, or store production secrets.
