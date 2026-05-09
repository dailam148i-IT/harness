# Overview

## Status

implemented

## Current Behavior

The repository contains Harness v0, product contracts, candidate epics, and a
spec intake for a digital products storefront. No application implementation
exists yet.

## Target Behavior

The repository contains a working React/Vite MVP that lets a user:

- Browse legitimate digital products.
- Open a product detail view.
- Start a direct checkout.
- Confirm a sandbox payment.
- Receive local fulfillment access.
- View purchased items in order history.
- Inspect admin product, order, fulfillment, support, and audit views.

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
- `docs/product/notifications.md`
- `docs/product/api-conventions.md`

## Non-Goals

- Do not process real money.
- Do not store or deliver real credentials.
- Do not send real emails.
- Do not implement production-grade auth.
- Do not claim payment, email, storage, or webhook integrations are complete.
