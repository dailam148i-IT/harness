# 0004 React Vite Local MVP

Date: 2026-05-09

## Status

Accepted

## Context

The product contracts define a future digital products storefront with catalog,
checkout, fulfillment, customer order history, admin operations, trust and
safety, notifications, and API conventions.

The human granted authority to move end to end from the existing harness into
an implementation and asked that stable work be pushed and merged.

The product still has unresolved provider decisions for payments, email,
storage, authentication, deployment, tax, and access-product policy. A live
payment or credential-delivery integration would be premature without those
decisions and real credentials.

## Decision

Build the first MVP as a React + Vite + TypeScript web application.

The MVP will use browser-local state to demonstrate the full product workflow:

- Public catalog.
- Product detail.
- Direct checkout.
- Sandbox payment confirmation.
- Secure-ish local fulfillment grants.
- Customer order history.
- Admin order, product, fulfillment, support, and audit visibility.

The MVP will not process real payments, send real email, store real secrets,
connect to cloud object storage, or implement production authentication.

The MVP will include validation scripts, unit tests, and E2E tests so the
harness can start tracking real proof.

## Alternatives Considered

1. Build a production backend first. Rejected because provider, deployment, and
   authentication decisions are not finalized.
2. Keep planning only. Rejected because the human explicitly authorized an
   end-to-end implementation pass.
3. Build static HTML only. Rejected because the product needs interactive
   purchase, fulfillment, account, and admin flows.

## Consequences

Positive:

- The team gets a working end-to-end product slice quickly.
- Product contracts can now connect to real validation commands.
- Provider-sensitive areas remain sandboxed until decisions are made.

Tradeoffs:

- Local browser state is not a production data model.
- Sandbox checkout does not prove real payment provider behavior.
- Local fulfillment does not prove cloud storage, secret management, or email.
- Production auth, authorization, and audit enforcement still require later
  high-risk stories.

## Follow-Up

- Select the production payment provider.
- Select the production authentication approach.
- Select persistence, storage, and deployment targets.
- Replace sandbox checkout and local fulfillment with provider-backed stories.
