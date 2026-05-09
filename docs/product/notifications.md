# Notifications Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The notifications domain defines transactional messages sent to customers and
admins. It covers order confirmations, payment status, fulfillment delivery,
refund updates, support updates, security events, and admin alerts.

## Core Entities And Fields

A notification has an opaque identifier, recipient reference, recipient email,
notification type, delivery channel, delivery state, subject text, body summary,
linked entity reference, and timestamps.

A notification template has an opaque identifier, template name, notification
type, channel, locale, subject template, body template, active state, and
version timestamp.

A recipient has an account reference when available, email address, recipient
type, notification preferences, and suppression state.

A delivery attempt has an opaque identifier, notification reference, provider
name, provider message reference when available, attempt state, failure reason
when known, and timestamp.

A notification preference has an account reference, preference type, channel,
enabled state, and last updated timestamp.

An admin alert has an opaque identifier, alert type, severity, target entity
reference, message summary, assigned admin role, state, and timestamps.

## Business Rules

A paid order must produce an order confirmation or receipt notification.

A fulfilled digital item must produce a delivery notification unless delivery
is shown only inside the customer account and a later story explicitly approves
that behavior.

A refund decision must notify the customer.

A security-sensitive account event must notify the affected account when doing
so does not create additional risk.

Transactional notifications must not expose raw secrets in subject lines.

Access credentials must not be sent by email unless a later security decision
explicitly allows it.

Notification templates must be versioned so past message content can be traced
when needed.

Delivery failure must be visible to admins when it blocks customer access to a
purchased product.

Customer marketing preferences must not block required transactional messages.

Admin alerts must not expose secrets to admins without the appropriate role.

## Not In Scope

Marketing newsletters, promotional campaigns, drip sequences, abandoned cart
campaigns, and customer segmentation are not in scope for the initial contract.

SMS, push notifications, and chat app notifications are not in scope unless a
later story selects them.

Multi-language localization is not in scope until launch languages are decided.

Customer-configurable notification templates are not in scope.

## Known Edge Cases

An order may be paid while email delivery is unavailable.

A fulfillment notification may be delivered before a webhook updates the order
history page.

A customer may mistype an email address during checkout if guest checkout is
allowed.

A notification may bounce after the order is paid.

An admin alert may be duplicated if the same provider event is retried.

A customer may opt out of marketing but still need order and security messages.

## Known Missing Information

The email provider is not selected.

The default sender identity is not decided.

The initial notification template list is not finalized.

Localization requirements are not decided.

The policy for emailing license keys or access credentials is not decided.
