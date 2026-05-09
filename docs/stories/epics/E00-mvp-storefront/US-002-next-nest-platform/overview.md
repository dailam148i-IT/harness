# Overview

## Status

implemented

## Current Behavior

The previous React/Vite MVP has been replaced. The product now runs as a
Next.js/NestJS/PostgreSQL MVP with sandbox checkout, database-backed
fulfillment, and persisted audit events.

## Target Behavior

The product runs as a monorepo with:

- Next.js web frontend.
- NestJS API backend.
- PostgreSQL database through Docker Compose.
- Prisma schema and seed data.
- Demo customer/admin authentication.
- API-backed catalog, checkout, fulfillment, order history, admin, and audit
  behavior.
- A RitoKey-inspired digital marketplace UI using original branding and assets.

## Affected Users

- Visitor.
- Customer.
- Admin operator.

## Affected Product Docs

- `docs/product/overview.md`
- `docs/product/catalog.md`
- `docs/product/checkout-and-payments.md`
- `docs/product/digital-fulfillment.md`
- `docs/product/accounts-and-identity.md`
- `docs/product/admin-operations.md`
- `docs/product/trust-and-safety.md`
- `docs/product/api-conventions.md`

## Non-Goals

- Do not process real payments.
- Do not copy RitoKey intellectual property.
- Do not ship production-grade auth.
- Do not deliver real access credentials.
