# Product Overview

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The product domain is a digital products storefront. The storefront helps
customers discover, purchase, and receive legitimate digital goods such as
source code packages, templates, plugins, license keys, and legally transferable
access products.

The first product contract assumes a web storefront, a customer account area,
and an admin operations area.

The current MVP selects a single-owner shop model with a Next.js browser
storefront, customer library, admin console, NestJS API, sandbox checkout, and
Docker PostgreSQL persistence. It does not process real payments or deliver
real secrets.

## Core Entities And Fields

The storefront identity has a display name as short text. The exact brand name
is not decided yet.

The storefront identity has a launch model as a controlled value. The possible
launch models are single-owner shop, multi-seller marketplace, or phased model.
The selected MVP launch model is single-owner shop. Marketplace behavior is a
future decision.

The storefront identity has supported currencies as a list of currency codes.
The exact currencies are not decided yet.

The storefront identity has supported countries or regions as a list of country
or region codes. The launch geography is not decided yet.

A visitor is an unauthenticated person browsing public product content. A
visitor has no stored account identifier until they sign up, sign in, or begin a
checkout that captures contact information.

A customer is an authenticated or checkout-identified buyer. A customer has an
opaque identifier, an email address, an account status, and a purchase history.

An admin is an internal operator. An admin has an opaque identifier, an email
address, one or more roles, and an account status.

A product offering is a sellable digital item. A product offering has an opaque
identifier, title, product type, price, visibility status, policy status, and
fulfillment method.

An order is a purchase record. An order has an opaque identifier, customer
reference, monetary total, payment state, fulfillment state, refund state, and
timestamps for creation and state changes.

A fulfillment record is proof that a paid order item became available to the
buyer. A fulfillment record has an opaque identifier, order item reference,
delivery method, delivery state, access scope, and audit timestamps.

## Business Rules

The storefront must sell only digital products.

Every product offered for sale must be legal for the storefront to sell or
transfer.

Every product that requires customer access after payment must have a defined
fulfillment method before it can be sold.

Every purchase must produce an order record.

Every paid order must either be fulfilled, marked for manual review, refunded,
or documented as failed.

Every admin action that changes a product, order, fulfillment record, refund,
or policy decision must be auditable.

The system must separate customer capabilities from admin capabilities.

Access-based products must pass an explicit policy gate before they can be made
visible for sale.

The product must not rely on a monolithic specification after product docs and
story packets exist. These product docs are the living product contract.

## Not In Scope

Physical goods, shipping labels, warehouse inventory, carrier tracking, and
physical returns are not in scope.

Unauthorized account resale, stolen credentials, cracked software, malware,
phishing kits, carding tools, spam tooling, and products that violate provider
terms or applicable law are not in scope.

Native mobile apps, desktop apps, and browser extensions are not in scope for
the initial product contract.

Seller payouts, marketplace commission accounting, and tax remittance are not
in scope until the launch model is decided.

Public developer APIs are not in scope until the core storefront, checkout, and
fulfillment workflows are stable.

## Known Edge Cases

A visitor may attempt to buy a product that becomes unavailable before payment
is confirmed.

A payment may succeed while fulfillment fails or requires manual review.

A product may become prohibited after it has already been purchased.

A customer may lose access to their email account and need support to recover
order access.

An admin may need to revoke a previously delivered item after fraud,
chargeback, policy violation, or legal notice.

Payment provider, object storage, or email provider downtime may interrupt the
normal order flow.

## Known Missing Information

The brand name is not decided.

The production marketplace phasing is not decided.

The first real payment provider is not decided. The MVP uses sandbox checkout.

The first supported currencies, countries, and languages are not decided.

The MVP uses checkout email capture without production authentication. Guest
checkout for production is not decided.

Refund policy for instant digital delivery is not decided.

The current MVP implementation stack is Next.js, NestJS, TypeScript,
PostgreSQL, Docker Compose, and Prisma.
