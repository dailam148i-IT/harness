# Accounts And Identity Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The accounts and identity domain defines customer identity, admin identity,
sessions, account status, roles, and access to purchased digital products. It
does not select a specific authentication framework.

The current MVP does not implement production authentication. It uses seeded
demo customer and admin accounts, hashed demo passwords, JWT access tokens, and
role checks to prove the customer/admin boundary.

## Core Entities And Fields

A user account has an opaque identifier. The identifier is stable and must not
be reused for another person.

A user account has an email address as text. The email address is the primary
contact and sign-in identifier unless a later decision adds other identifiers.

A user account has an email verification state as a controlled value. Initial
states are unverified, verification pending, verified, and verification failed.

A user account has an account status as a controlled value. Initial statuses are
active, locked, suspended, deleted, and pending review.

A user account has a display name as optional short text.

A user account has creation, last sign-in, and last security-change timestamps.

A customer profile has a user account reference, order history reference,
support contact information, and notification preference summary.

An admin identity has a user account reference, role assignments, admin status,
and audit visibility.

A role is a controlled value. Initial roles are customer, support admin,
catalog admin, fulfillment admin, policy admin, finance admin, and owner admin.

A session has an opaque identifier, user account reference, creation timestamp,
expiration timestamp, last activity timestamp, and revocation state.

A security event has an opaque identifier, user account reference, event type,
source surface, timestamp, and risk summary.

## Business Rules

A customer must be able to access their own order history after successful
authentication.

A customer must not access another customer's orders, fulfillment records,
license keys, credentials, or support history.

An admin must authenticate before using admin operations.

Admin capabilities must be granted by role.

Customer capabilities must not grant admin access.

Admin actions must create audit evidence when they affect products, orders,
fulfillment, refunds, policy decisions, or account status.

Locked or suspended accounts must not begin new purchases.

Deleted accounts must preserve order, payment, audit, and compliance records as
required by business and legal retention rules.

Security-sensitive account changes must produce security events.

The system must not expose password secrets, credential secrets, session tokens,
or provider secrets in product docs, logs, customer screens, or admin screens.

## Not In Scope

Social login, single sign-on, passkeys, multi-factor authentication, and
enterprise identity providers are not required until a later story selects them.

Seller identity and seller onboarding are not in scope until the launch model
supports third-party sellers.

Team accounts, organization accounts, and shared purchasing workspaces are not
in scope for the initial contract.

Age verification and identity document verification are not in scope unless
required by product policy or launch geography.

## Known Edge Cases

A customer may pay with one email address and later create an account with
another email address.

A customer may need access to old orders after losing email access.

An admin may also be a customer and must not receive admin privileges in the
customer storefront.

A suspended customer may have valid past purchases but must not create new
orders.

An admin account may need emergency lockout after compromise.

An order may need to remain available for audit after a customer requests
account deletion.

## Known Missing Information

The MVP uses `buyer@example.com` and `admin@launchcart.test` as seeded demo
accounts. Production guest checkout is not decided.

Email verification requirements are not decided.

Multi-factor authentication requirements for admins are not decided.

Account deletion and retention rules are not decided.

The exact role set may change after admin workflows are sliced into stories.
