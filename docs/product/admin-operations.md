# Admin Operations Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The admin operations domain defines the internal workflows used to manage
products, orders, fulfillment exceptions, refunds, support notes, policy review,
and operational visibility.

The current MVP exposes a demo admin console backed by NestJS admin endpoints.
It can inspect order history, fulfillment counts, policy queue items, revenue
summary, and persisted audit events.

## Core Entities And Fields

An admin user has an opaque identifier, email address, role assignments, account
status, and last activity timestamp.

An admin action has an opaque identifier, admin user reference, action type,
target entity reference, target entity type, before-and-after summary when
available, reason text when required, timestamp, and source surface.

A product management case has an opaque identifier, product reference, action
state, assigned admin reference, review notes, and timestamps.

An order management case has an opaque identifier, order reference, customer
reference, case type, case state, assigned admin reference, priority, notes, and
timestamps.

A manual fulfillment task has an opaque identifier, order item reference,
fulfillment method, task state, assigned admin reference, customer-visible
result summary, internal notes, and timestamps.

A refund review has an opaque identifier, order reference, requested amount,
currency, reason, evidence summary, decision state, deciding admin reference,
and timestamps.

A support note has an opaque identifier, customer reference, order reference
when relevant, author reference, visibility level, note text, and timestamp.

An operational report has a report name as short text, reporting period,
filters, generated timestamp, and metric summaries.

## Business Rules

An admin must have the appropriate role before changing a product, order,
fulfillment record, refund, policy decision, or account status.

Every admin action that affects business state must create an audit record.

An admin must provide a reason when suspending a product, revoking fulfillment,
approving a refund, rejecting a refund, or changing a policy decision.

Product publication must not bypass required policy checks.

Manual fulfillment must be linked to a paid order item or a documented support
decision.

Manual fulfillment must not expose secrets to admins who do not need them.

Refund approval must preserve the original order and payment history.

Support notes must distinguish internal-only information from customer-visible
communication.

Admin reporting must not expose credential secrets, payment secrets, or raw
provider secrets.

## Not In Scope

Full customer relationship management, live chat, call center tooling, and
external helpdesk synchronization are not in scope for the initial contract.

Advanced business intelligence dashboards and forecasting are not in scope.

Staff scheduling, payroll, and internal HR workflows are not in scope.

Multi-seller onboarding and seller payout operations are not in scope until the
launch model is decided.

## Known Edge Cases

Two admins may attempt to edit the same product at the same time.

An admin may attempt to fulfill an order whose payment is disputed.

An admin may need to replace a license key after the original was already shown
to the customer.

An admin may need to suspend a product after several orders are already paid.

An admin may accidentally enter sensitive information in a support note.

An admin may need to reverse a mistaken operational action while preserving the
audit trail.

## Known Missing Information

The exact admin role model is not finalized.

The approval requirements for risky products are not finalized.

The first support workflow is not selected.

The reporting metrics needed for launch are not finalized.

The retention period for admin audit records is not decided.
