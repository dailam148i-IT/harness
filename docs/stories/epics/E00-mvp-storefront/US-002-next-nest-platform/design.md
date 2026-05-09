# Design

## Domain Model

The platform stores users, products, orders, order items, fulfillment records,
support notes, and audit events in PostgreSQL.

Products retain the contract concepts from the first MVP: product type,
visibility, availability, policy status, fulfillment method, price, version,
included items, and requirements.

Users have roles. Initial roles are customer and admin.

Orders capture product titles, product types, unit prices, payment state,
fulfillment state, and refund state at purchase time.

Fulfillment records are created after sandbox checkout and linked to order
items.

Audit events are persisted for login, checkout, fulfillment, and admin actions.

## Application Flow

The Next.js app fetches catalog data from the NestJS API.

Visitors can browse products, search, filter by category, and inspect detail
pages.

Customers can sign in with a seeded demo account, complete sandbox checkout,
and view order history.

Admins can sign in with a seeded admin account and inspect orders,
fulfillments, policy queue, and audit events.

## Interface Contract

The NestJS API exposes JSON REST endpoints under `/api`.

The API uses DTO validation at request boundaries.

Authenticated routes require Bearer tokens.

Admin routes require an admin role.

## Data Model

Use Prisma migrations for PostgreSQL schema.

The Docker database service is named `postgres` and exposes port `5432`.

The application uses a local `DATABASE_URL` for development.

## UI / Platform Impact

The Next.js UI uses App Router and favors server-rendered data where practical.

Interactive checkout, auth, account, and admin controls use client components.

The UI direction is inspired by modern Vietnamese digital product commerce:
category rails, wallet/account controls, dense product rails, sale pricing,
trust/status labels, and mobile-friendly product cards.

## Observability

The API returns request-scoped errors and records product-level audit events in
PostgreSQL.

Server log format will be formalized in a later production observability story.

## Alternatives Considered

1. Single Next.js app with route handlers only.
2. NestJS plus TypeORM.
3. SQLite for local development.
