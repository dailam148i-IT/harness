# API Conventions Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The API conventions domain defines product-level interface expectations for
future APIs and webhooks. This document does not define endpoints, request
schemas, response schemas, controllers, routes, or implementation code.

The purpose is to keep future interface work consistent once a stack and first
implementation slice are selected.

## Core Interface Entities And Fields

A request identity has a request identifier as opaque text. The request
identifier connects logs, errors, provider events, and support investigation.

An authenticated actor has an actor identifier, actor type, role summary, and
session reference when a session exists.

A response envelope has a success indicator, data summary when the operation
succeeds, error summary when the operation fails, request identifier, and
timestamp.

An error has a machine-readable code, human-readable message, category,
recoverability indicator, and optional field-level details.

A paginated collection has items, page cursor or page number, page size, next
page indicator, and total count when total count is safe and practical.

An idempotency record has an idempotency key, actor reference, operation
summary, first-seen timestamp, final result summary, and expiration timestamp.

A webhook event has a provider name, provider event identifier, event type,
received timestamp, signature verification result, processing state, linked
business entity when known, and retry summary.

An audit context has request identifier, actor reference, source surface, target
entity reference, action, result, and timestamp.

## Business Rules

Unknown input must be parsed and validated at the boundary before it affects
product state.

Future APIs must not expose internal database identifiers if those identifiers
are not intended for customers or external clients.

Future APIs must return stable error categories for common customer and admin
failures.

Future APIs must distinguish authorization failures from missing resources only
when doing so does not leak private information.

Payment webhook handling must be idempotent.

Any future operation that can create an order, payment, refund, fulfillment, or
admin state change must have an idempotency strategy.

Future paginated list behavior must have deterministic ordering.

Future API responses must not expose credential secrets, payment secrets,
provider secrets, or internal risk evidence.

Every request that changes business state must be traceable through logs or
audit records.

## Not In Scope

Endpoint paths are not defined in this document.

Request and response schemas are not defined in this document.

Authentication implementation details are not defined in this document.

Public developer APIs are not part of the initial scope.

GraphQL, REST, RPC, and webhook framework choices are not selected here.

## Known Edge Cases

A provider may retry the same webhook many times.

A client may retry checkout creation after a timeout.

A customer may lose network connectivity after a state-changing request
succeeds.

An admin may submit the same refund action twice.

An error may need to be useful to support staff without leaking private details
to customers.

Pagination may change while products are being published or hidden.

## Known Missing Information

The API style is not selected.

The authentication strategy is not selected.

The first set of endpoints is not selected.

The error code catalog is not written.

Rate limiting rules are not defined.

Webhook provider details are not selected.
