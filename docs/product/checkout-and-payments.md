# Checkout And Payments Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The checkout and payments domain defines how a customer creates a purchase,
pays for it, receives a receipt, and enters refund or dispute handling. It
covers checkout sessions, orders, order items, payments, refunds, receipts, and
payment provider events.

The current MVP uses sandbox checkout only. A button calls the NestJS API,
creates a PostgreSQL order, marks payment as paid, creates fulfillment records,
and writes audit events. No real payment provider, card handling, or webhook is
called.

## Core Entities And Fields

A checkout session has an opaque identifier. The identifier connects a buyer's
checkout attempt to selected products and payment state.

A checkout session has a buyer reference. The buyer reference may point to a
customer account or to checkout contact information if guest checkout is later
allowed.

A checkout session has selected items as a list of product references,
quantities, captured product names, captured prices, and selected fulfillment
options.

A checkout session has a subtotal as money.

A checkout session has discounts as money or percentage values if discounts are
introduced later.

A checkout session has taxes as money if tax collection is required.

A checkout session has a total as money. The total is the amount the customer is
asked to pay.

A checkout session has a state as a controlled value. Initial checkout states
are draft, ready, payment pending, payment completed, expired, abandoned, and
cancelled.

An order has an opaque identifier. The order identifier is stable and appears in
customer history, admin operations, receipts, and fulfillment records.

An order has a customer reference.

An order has one or more order items.

An order has captured buyer contact information as text fields. The captured
contact information must preserve the email address used for receipt and
delivery.

An order has a payment state as a controlled value. Initial payment states are
unpaid, pending, paid, failed, refunded, partially refunded, disputed, and
chargeback.

An order has a fulfillment state as a controlled value. Initial fulfillment
states are not started, pending, fulfilled, partially fulfilled, manual review,
revoked, and failed.

An order has a refund state as a controlled value. Initial refund states are not
requested, requested, approved, rejected, processing, refunded, and partially
refunded.

An order item has an opaque identifier, product reference, captured product
title, product type, quantity, captured unit price, fulfillment state, and
policy snapshot.

A payment has an opaque identifier, provider name, provider payment reference,
amount, currency, state, failure reason when known, and timestamps.

A payment provider event has an opaque identifier, provider name, provider event
reference, signature verification result, event type, received timestamp,
processing state, and linked order when known.

A refund has an opaque identifier, order reference, payment reference, amount,
currency, reason, decision state, provider refund reference, and timestamps.

A receipt has an opaque identifier, order reference, customer email, monetary
summary, issued timestamp, and delivery state.

## Business Rules

A customer cannot pay for an empty checkout session.

The order must capture product titles, product types, and prices at the time of
purchase.

A later product price change must not change an existing order total.

A payment must be confirmed by trusted provider evidence before an order becomes
paid.

Payment provider webhooks must be signature-verified before they change order,
payment, refund, or fulfillment state.

Payment provider events must be processed idempotently.

The same provider event must not create duplicate orders, duplicate payments,
duplicate refunds, or duplicate fulfillment.

A paid order must trigger fulfillment or manual review.

An order with a failed payment must not expose paid digital goods.

A refund decision must preserve the original order history.

A refunded order may require fulfillment revocation depending on product type,
refund reason, and policy decision.

Every payment failure shown to the customer must avoid exposing sensitive
provider details.

Every receipt must identify what was purchased, how much was paid, and which
order it belongs to.

## Not In Scope

Cryptocurrency payments are not in scope.

Buy now pay later, subscriptions, usage billing, invoices with payment terms,
and manual bank transfer are not in scope unless a later story selects them.

Discounts, coupons, gift cards, and affiliate commissions are not in scope for
the initial contract.

Tax calculation and remittance are not defined until the target launch geography
is selected.

Multi-currency conversion is not in scope until supported currencies are
decided.

## Known Edge Cases

A customer may close the browser after payment succeeds but before the success
page loads.

A webhook may arrive before the customer returns from hosted checkout.

A webhook may be delayed, duplicated, or delivered out of order.

A payment may succeed for a product that becomes suspended before fulfillment.

A payment may be captured but fulfillment may fail because a license key pool is
empty or storage is unavailable.

A customer may retry payment after a failed checkout and accidentally create
multiple checkout sessions.

A chargeback may arrive after fulfillment has already occurred.

A partial refund may apply to one item in a multi-item order.

## Known Missing Information

The real payment provider is not selected. The MVP uses sandbox checkout.

Guest checkout is not decided.

The MVP uses direct purchase. Cart behavior is not decided for production.

Supported currencies are not decided.

Tax and invoice requirements are not decided.

Refund rules for instantly delivered products are not decided.
