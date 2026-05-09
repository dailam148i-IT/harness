# Spec Intake

Date: 2026-05-09

## Source

Where did the spec come from?

- User prompt: Build a website for selling digital products such as software
  source code, software accounts, and similar digital goods.
- Attached file: None.
- External reference: None.

## Project Summary

Build a digital products commerce website for customers who need to browse,
purchase, and receive legitimate digital goods quickly and safely.

The initial product direction is a storefront for:

- Software source code packages, templates, scripts, plugins, and project kits.
- Digital licenses, activation keys, subscriptions, or access credentials only
  when the seller has the legal right to sell or transfer them.
- Downloadable assets, documentation bundles, configuration packs, and similar
  non-physical products.

The system must support a complete digital purchase flow: product discovery,
checkout, payment confirmation, secure delivery, account/order history,
customer support, refund handling, and administrative product management.

Because the catalog may include access-based products, the product must include
trust and safety rules from the beginning. The marketplace must not support
stolen credentials, cracked software, unauthorized account resale, malware,
phishing kits, carding tools, spam tooling, or products that violate provider
terms or applicable law.

## Candidate Product Docs

List the product contract files that should be created under `docs/product/`.

| File | Purpose | Source sections |
| --- | --- | --- |
| `docs/product/overview.md` | Define the product mission, target users, primary surfaces, non-goals, and launch scope. | Project Summary |
| `docs/product/catalog.md` | Define product types, product metadata, pricing fields, inventory states, search/filter behavior, and product visibility rules. | Project Summary, First Story Candidates |
| `docs/product/checkout-and-payments.md` | Define cart, checkout, payment states, order lifecycle, payment failure handling, refunds, and invoice/receipt expectations. | Project Summary, Architecture Questions, Validation Shape |
| `docs/product/digital-fulfillment.md` | Define secure delivery for downloads, license keys, access credentials, source bundles, expiration, redownloads, and delivery audit requirements. | Project Summary, Risk Classification |
| `docs/product/accounts-and-identity.md` | Define customer accounts, admin accounts, authentication expectations, order history access, and session/security requirements. | Architecture Questions, Open Decisions |
| `docs/product/admin-operations.md` | Define admin product management, order management, inventory updates, manual fulfillment, customer support actions, and operational review flows. | Candidate Epics, First Story Candidates |
| `docs/product/trust-and-safety.md` | Define allowed/prohibited product policies, seller proof requirements, moderation workflow, fraud prevention, takedowns, and evidence retention. | Project Summary, Open Decisions |
| `docs/product/notifications.md` | Define transactional email or in-app notification expectations for orders, delivery, refunds, support, and security events. | Validation Shape, First Story Candidates |
| `docs/product/api-conventions.md` | Define response envelopes, error codes, idempotency, pagination, auth boundaries, and webhook contract conventions after a stack is selected. | Architecture Questions |

## Candidate Epics

List only the epics that are clear enough to name. Do not create every story
packet yet.

| Epic | Description | Status |
| --- | --- | --- |
| E01 Catalog Foundation | Create product listing, product detail, categories, tags, pricing, stock/availability states, and product policy metadata. | unsliced |
| E02 Customer Identity and Orders | Support customer registration, login, profile basics, order history, and secure access to purchased items. | unsliced |
| E03 Checkout and Payment Lifecycle | Support cart or direct-buy checkout, payment intent/session creation, confirmation, failure recovery, receipts, and refund states. | unsliced |
| E04 Secure Digital Fulfillment | Deliver purchased files, source packages, license keys, and access credentials through secure, auditable, non-public channels. | unsliced |
| E05 Admin Product and Order Operations | Give admins tools to create products, manage inventory, review orders, handle fulfillment exceptions, and process support actions. | unsliced |
| E06 Trust, Safety, and Compliance | Enforce prohibited product rules, seller evidence, fraud signals, manual review, takedowns, and audit history for sensitive catalog items. | unsliced |
| E07 Support, Refunds, and Notifications | Support customer communication, refund requests, transactional notifications, and internal support notes. | unsliced |
| E08 Reporting and Operational Visibility | Provide basic sales, order, fulfillment, refund, and risk reporting for admins. | unsliced |

## Architecture Questions

- Runtime stack:
  - Not selected yet.
  - The future stack must support authenticated commerce flows, payment
    provider webhooks, secure file/key delivery, admin operations, background
    jobs, and structured audit logs.
- Product surfaces:
  - Customer storefront on web.
  - Customer account/order portal on web.
  - Admin operations console on web.
  - Payment provider webhook endpoint.
  - Optional public API only after core workflows are stable.
- Storage:
  - Relational database is the default candidate for products, users, orders,
    payments, fulfillment records, refund records, and audit trails.
  - Object storage is likely needed for source bundles and downloadable files.
  - Secrets or license/access credentials must be encrypted at rest and never
    exposed through public URLs.
- External providers:
  - Payment provider for checkout, refunds, and webhooks.
  - Email provider for transactional messages.
  - Object storage/CDN for private digital delivery.
  - Optional fraud/risk tooling after initial checkout risk is understood.
- Deployment target:
  - Not selected yet.
  - The deployment target must support HTTPS, secure environment variables,
    background processing or queues, webhook delivery, private object storage,
    database backups, and log retention.
- Security model:
  - Customer, admin, and possibly seller roles must be separated.
  - Admin actions and fulfillment access require audit records.
  - Payment webhooks must be signature-verified and idempotent.
  - Digital delivery links must be scoped to the purchasing account, short-lived
    where appropriate, and revocable.
  - Account-based products require an explicit policy gate: only legal,
    transferable access products are allowed.

## Validation Shape

What proof will this project eventually need?

| Layer | Expected proof |
| --- | --- |
| Unit | Product pricing rules, order state transitions, fulfillment eligibility, refund state transitions, policy classification, idempotency helpers, and permission checks. |
| Integration | Payment provider webhook handling, database constraints, private file delivery, encrypted credential storage, email delivery contracts, and admin/customer authorization enforcement. |
| E2E | Browse catalog, view product, checkout, payment success, payment failure, receive digital item, view order history, request support/refund, and admin fulfills or revokes access. |
| Platform | HTTPS deployment smoke, environment configuration, background job execution, object storage access, webhook reachability, log collection, and backup/restore smoke checks. |
| Release | Full regression suite, seed data smoke, payment sandbox transaction, fulfillment audit check, security headers check, basic performance smoke for catalog and checkout, and log review. |

## Open Decisions

- Decide whether this is a single-owner shop, a multi-seller marketplace, or a
  phased model that starts single-owner and later adds sellers.
- Decide the first supported payment provider and required currencies.
- Decide whether checkout uses a cart, direct purchase, or both.
- Decide the exact policy for account/access products, including proof of
  transfer rights and prohibited categories.
- Decide whether source code products require malware scanning or manual review
  before publication.
- Decide whether users can purchase as guests or must create accounts before
  checkout.
- Decide refund rules for instantly delivered products and access credentials.
- Decide how admins rotate, revoke, or replace already-delivered credentials.
- Decide whether downloads are watermarkable, license-bound, limited by count,
  limited by time, or permanently available after purchase.
- Decide tax/VAT handling and invoice requirements for target markets.
- Decide launch geography and localization requirements.

## First Story Candidates

- Create product contract docs for overview, catalog, checkout/payments,
  fulfillment, identity, admin operations, and trust/safety.
- Define the launch catalog model for downloadable products, license keys, and
  legally transferable access products.
- Define the order lifecycle from draft checkout through paid, fulfilled,
  refunded, failed, and disputed.
- Define secure fulfillment rules for files, keys, credentials, redelivery, and
  revocation.
- Define customer account and order history behavior.
- Define admin product creation and order management behavior.
- Define trust and safety policy for allowed and prohibited digital goods.
- Select the initial architecture stack and record the decision.
- Select the initial payment provider and webhook strategy.
- Create the first normal or high-risk story packet for catalog browsing or
  checkout, depending on the human-selected first build slice.

## Harness Delta

- Created this filled spec intake as project input material.
- Kept the generic reusable template at `docs/templates/spec-intake.md`
  unchanged.
- Updated `docs/stories/backlog.md` with candidate epics derived from this
  intake.
- Did not create application source folders, package scripts, CI, tests, or a
  platform shell.
- Did not update `docs/TEST_MATRIX.md` yet because no story packet has been
  selected or implemented.
