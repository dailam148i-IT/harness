# 0005 Next.js NestJS PostgreSQL Platform

Date: 2026-05-09

## Status

Accepted

## Context

The first MVP proved the storefront workflow with React, Vite, browser-local
state, and sandbox checkout. The human now wants to replace the entire
technology stack with Next.js for the frontend, NestJS for the backend, and a
Docker-backed SQL database.

The product is a digital goods commerce system with catalog, account, checkout,
fulfillment, admin, trust and safety, notifications, API, audit, and future
payment provider concerns. This needs stronger boundaries than the local-only
MVP.

Official framework guidance supports this split:

- Next.js App Router supports server-first page rendering and direct data
  fetching in server components for storefront pages:
  https://nextjs.org/docs/app/getting-started/fetching-data
- NestJS provides validation pipes for backend API boundaries:
  https://docs.nestjs.com/pipes
- Prisma documents PostgreSQL connection URLs and Docker-based PostgreSQL
  development workflows:
  https://docs.prisma.io/docs/v6/orm/overview/databases/postgresql and
  https://www.prisma.io/docs/guides/deployment/docker

## Decision

Replace the Vite MVP with a monorepo platform:

- `apps/web`: Next.js App Router storefront and admin UI.
- `apps/api`: NestJS API.
- `apps/api/prisma`: Prisma schema, migrations, and seed.
- `docker-compose.yml`: local PostgreSQL.

Use PostgreSQL as the local SQL database and Prisma as the data access layer.

Implement demo-grade auth with hashed passwords, JWT access tokens, and customer
or admin roles. This establishes the boundary model but is not the final
production auth design.

Make the UI inspired by RitoKey-style digital commerce patterns: dense product
rails, category navigation, search, Vietnamese/VND commerce copy, deal cards,
wallet-like account affordances, and admin operations. Do not copy RitoKey
branding, logo, exact assets, text, or pixel layout.

## Alternatives Considered

1. Keep React/Vite and add a backend later. Rejected because the human asked to
   replace the stack.
2. Use Next.js API routes only. Rejected because the product needs a dedicated
   backend boundary for auth, payment webhooks, audit, and fulfillment.
3. Use TypeORM. Rejected for this stage because Prisma gives faster schema,
   migration, seed, and generated client workflows.
4. Use SQLite. Rejected because the human requested SQL via Docker and the
   product needs a PostgreSQL-like production path.

## Consequences

Positive:

- Frontend and backend boundaries become explicit.
- Product data moves out of local storage into PostgreSQL.
- API validation and role boundaries become testable.
- The UI moves closer to a real digital commerce storefront.

Tradeoffs:

- Local development now requires Docker for the database.
- Real payment, email, object storage, and provider webhooks remain future
   stories.
- Demo auth must be replaced or hardened before production launch.

## Follow-Up

- Replace demo auth with production-grade auth and session policy.
- Add payment provider sandbox integration and webhook idempotency.
- Add private object storage for source bundles and license delivery.
- Add deployment configuration after target hosting is selected.
