# Digital Fulfillment Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The digital fulfillment domain defines how purchased digital products become
available to the buyer after payment. It covers file downloads, source bundles,
license keys, legally transferable access credentials, delivery grants,
redelivery, revocation, and fulfillment audit records.

The current MVP creates PostgreSQL fulfillment records after sandbox payment.
These records prove workflow behavior and customer access visibility, but they
are not production delivery or secret storage.

## Core Entities And Fields

A fulfillment record has an opaque identifier. The identifier links fulfillment
evidence to an order item.

A fulfillment record has an order item reference.

A fulfillment record has a customer reference.

A fulfillment record has a product reference and captured product type.

A fulfillment record has a fulfillment method as a controlled value. Initial
methods are file download, source bundle, license key, access credential,
external instruction, and manual fulfillment.

A fulfillment record has a fulfillment state as a controlled value. Initial
states are pending, ready, delivered, partially delivered, failed, manual review,
revoked, and expired.

A fulfillment record has an access scope. Access scope describes which customer,
order, item, asset, key, or credential the buyer may access.

A fulfillment record has an availability window as timestamps. The availability
window defines when access starts and when it expires, if expiration is used.

A fulfillment record has delivery attempts as countable records.

A digital asset has an opaque identifier, asset type, storage reference, file
name, file size, checksum, version label, and malware scan status if scanning is
introduced.

A download grant has an opaque identifier, customer reference, asset reference,
order item reference, expiration timestamp, remaining download count when
limited, revocation state, and last-used timestamp.

A license key has an opaque identifier, product reference, key value storage
reference, assignment state, assigned order item reference, assigned customer
reference, and rotation or replacement notes.

An access credential has an opaque identifier, product reference, credential
type, encrypted secret storage reference, transfer status, assigned order item
reference, assigned customer reference, and revocation state.

A fulfillment audit event has an opaque identifier, fulfillment reference,
actor reference, event type, event summary, timestamp, and source surface.

## Business Rules

A digital item must not be delivered before payment is trusted.

A digital item must not be delivered when the product policy status blocks sale
or requires manual review.

A fulfillment record must exist for every paid order item.

A customer may access only fulfillment records linked to their own order or
their authorized account.

A file download must use a non-public storage reference or an access-controlled
delivery grant.

A license key must not be assigned to more than one order item unless the key is
explicitly reusable.

A license key must remain hidden from public catalog pages and from unauthorized
admins.

An access credential must be encrypted at rest and must never be exposed through
public URLs.

An access credential must be sold only when legal transfer or resale is allowed.

Manual fulfillment must produce an audit event.

Revocation must preserve history. Revocation must not erase the original
fulfillment record.

Redelivery must use the original order entitlement unless an admin records a
replacement decision.

A fulfilled order item must show enough information for the customer to use the
product without exposing unrelated secrets.

## Not In Scope

Physical shipment, carrier tracking, delivery address validation, and return
labels are not in scope.

Automated installation into customer infrastructure is not in scope.

Escrow, source code build pipelines, code signing, and license server hosting
are not part of the initial fulfillment contract.

Automatic credential rotation with external providers is not in scope until
specific providers are selected.

Watermarking, digital rights management, and per-customer binary generation are
not in scope unless a later story selects them.

## Known Edge Cases

Payment may be paid while the assigned key pool is empty.

Object storage may be unavailable during fulfillment.

A download grant may expire before the customer uses it.

A customer may need redelivery after deleting an email or losing their receipt.

A license key may be discovered to be invalid after assignment.

An access credential may need emergency revocation after fraud or provider
notice.

A product may be suspended after some customers already received it.

A file may be replaced by a new version while older buyers still need the
version they purchased.

## Known Missing Information

The MVP stores a seven-day access window in PostgreSQL fulfillment records.
Production download expiration rules are not decided.

Maximum download count is not decided.

License key reuse rules are not decided.

Credential rotation and replacement rules are not decided.

Malware scanning requirements are not decided.

Watermarking or license-bound download behavior is not decided.
