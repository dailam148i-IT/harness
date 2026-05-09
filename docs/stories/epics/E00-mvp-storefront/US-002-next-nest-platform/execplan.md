# Exec Plan

## Goal

Replace the local React/Vite MVP with a Next.js + NestJS + PostgreSQL platform
foundation and a RitoKey-inspired digital commerce UI.

## Scope

In scope:

- Next.js App Router web app.
- NestJS REST API.
- PostgreSQL local database through Docker Compose.
- Prisma schema, migration, seed, and generated client.
- Demo customer/admin auth with role-aware API access.
- Product catalog, product detail, checkout, order history, fulfillment, admin,
  and audit flows backed by the API.
- RitoKey-inspired UI direction with original branding, original assets, and
  improved product information density.
- Unit/API/E2E validation updates.

Out of scope:

- Real payment provider integration.
- Real email delivery.
- Real object storage or secret delivery.
- Production auth policy, MFA, password reset, and session hardening.
- Marketplace seller onboarding and payouts.
- Copying RitoKey assets, brand, exact text, or pixel-perfect design.

## Risk Classification

Risk flags:

- Auth.
- Authorization.
- Data model.
- Audit/security.
- External systems.
- Public contracts.
- Cross-platform.
- Existing behavior.
- Weak proof.
- Multi-domain.

Hard gates:

- Auth.
- Authorization.
- Data model migration.
- Audit/security.
- External provider boundary.

Lane: high-risk.

## Work Phases

1. Discovery and architecture decision.
2. Monorepo scaffold.
3. Database and API implementation.
4. Next.js UI implementation.
5. Validation and visual QA.
6. Harness update.
7. Commit, push, and merge stable changes.

## Stop Conditions

Pause for human confirmation if:

- Real payment credentials are required.
- Real customer data or production secrets are required.
- Docker cannot run locally and no fallback validation path exists.
- A destructive git operation would be required.
