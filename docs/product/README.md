# Product Docs

These product contracts were derived from
`docs/spec-intake-digital-products-storefront.md`.

They are natural-language contracts for the future digital products storefront.
They are not code, schemas, migrations, API routes, or implementation plans.

## Product Contract Index

| File | Description |
| --- | --- |
| `overview.md` | Defines the storefront domain, core actors, business scope, and launch-level unknowns. |
| `catalog.md` | Defines digital product listings, product metadata, product types, pricing, visibility, and catalog policy state. |
| `checkout-and-payments.md` | Defines checkout sessions, orders, payments, refunds, receipts, and payment-provider event behavior. |
| `digital-fulfillment.md` | Defines secure delivery for files, source packages, license keys, access credentials, redelivery, and revocation. |
| `accounts-and-identity.md` | Defines customer accounts, admin identities, sessions, roles, and account access rules. |
| `admin-operations.md` | Defines internal workflows for product management, order management, manual fulfillment, refunds, support notes, and reporting. |
| `trust-and-safety.md` | Defines allowed and prohibited digital goods, policy review, evidence requirements, fraud signals, and takedown behavior. |
| `notifications.md` | Defines transactional customer and admin notifications for orders, fulfillment, refunds, support, and security events. |
| `api-conventions.md` | Defines future interface conventions without creating endpoints, schemas, controllers, routes, or code. |

## Update Rule

When behavior changes:

1. Update the affected product doc.
2. Update or create the story packet.
3. Update `docs/TEST_MATRIX.md`.
4. Record a decision if the change affects architecture, scope, risk, or a
   previously settled product rule.
