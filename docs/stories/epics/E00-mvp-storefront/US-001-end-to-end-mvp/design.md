# Design

## Domain Model

The MVP uses seeded digital products with product type, price, visibility,
availability, policy status, fulfillment method, version, dependency
requirements, and support terms.

Orders capture product title, product type, price, customer email, payment
state, fulfillment state, refund state, and audit timestamps.

Fulfillment records connect paid order items to local download or license-key
grants. The MVP uses sample fulfillment values and never stores real secrets.

Audit events record customer and admin actions in local browser state.

## Application Flow

The public storefront shows published and policy-approved products.

The product detail view explains what the buyer receives, compatibility,
support terms, risk status, and fulfillment method.

Checkout collects customer email, captures the selected product, and uses a
sandbox confirmation button to mark the payment as paid.

After sandbox payment, the application creates an order, creates fulfillment
access, writes audit events, and shows the customer order history.

The admin console displays catalog health, order state, fulfillment state,
support notes, and audit events.

## Interface Contract

The MVP is a client-rendered browser app. It does not define HTTP API routes.

Visible app surfaces:

- Storefront.
- Product detail.
- Checkout.
- Customer library.
- Admin console.

User-facing failure states:

- Product unavailable.
- Product under review.
- Checkout validation error.
- Sandbox payment failure simulation.
- Fulfillment pending or revoked.

## Data Model

The MVP stores sample products in source-controlled TypeScript fixtures.

The MVP stores orders, fulfillment records, support notes, and audit events in
browser local storage.

This is not a production persistence model and must be replaced before a real
launch.

## UI / Platform Impact

The MVP is a responsive web application.

The first screen is the usable storefront, not a marketing landing page.

The admin console is available inside the same browser app for MVP validation.

## Observability

The MVP records audit events in local browser state and displays them in the
admin console.

The MVP does not emit server logs because no server exists yet.

## Alternatives Considered

1. Server-backed implementation with real providers. Deferred until provider
   and deployment decisions are made.
2. Documentation-only continuation. Rejected because the human asked for
   end-to-end execution.
3. Static storefront only. Rejected because checkout and fulfillment behavior
   need proof.
