# Trust And Safety Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The trust and safety domain defines allowed products, prohibited products,
policy review, evidence requirements, risk signals, takedowns, fraud handling,
and audit evidence. This domain is mandatory because the catalog may include
software source code and access-based digital goods.

The current MVP blocks the suspended access-product fixture from sale and shows
it only in the admin policy queue.

## Core Entities And Fields

A product policy profile has an opaque identifier, product reference, product
type, risk category, policy status, evidence requirement state, reviewer
reference, decision reason, and timestamps.

A policy rule has an opaque identifier, rule name, rule category, severity,
allowed behavior summary, prohibited behavior summary, and enforcement action.

Seller evidence has an opaque identifier, product reference, evidence type,
evidence summary, storage reference when a file exists, submitted timestamp,
review state, and reviewer notes.

A risk signal has an opaque identifier, signal type, target entity reference,
target entity type, severity, source, summary, and timestamp.

A moderation decision has an opaque identifier, target product reference,
decision type, deciding admin reference, reason, effective timestamp, and appeal
state if appeals are later introduced.

A takedown record has an opaque identifier, product reference, source of
complaint, legal or provider reference when available, action state, reason,
admin reference, and timestamps.

A fraud review has an opaque identifier, order reference or customer reference,
risk level, evidence summary, decision state, reviewer reference, and
timestamps.

## Business Rules

The storefront must not knowingly sell stolen credentials.

The storefront must not sell cracked software, unauthorized license bypasses,
malware, phishing kits, carding tools, spam tooling, or products that violate
provider terms or applicable law.

An access product must provide evidence that the access can legally be sold or
transferred before publication.

A source code product may require review if it appears to enable abuse, fraud,
credential theft, unauthorized access, malware delivery, spam, or evasion.

A product with rejected, suspended, or takedown policy status must not be sold.

A takedown decision must preserve audit evidence.

A policy decision must state the reason for the decision.

A policy admin must be able to suspend a product without deleting historical
orders.

Fraud review may block fulfillment while payment status remains under review.

Trust and safety decisions must avoid exposing sensitive evidence to customers
unless disclosure is explicitly approved.

## Not In Scope

The storefront does not provide legal advice to sellers or customers.

Automated legal compliance for every jurisdiction is not in scope.

Automated malware analysis, sandbox execution, and code scanning are not
required until a later story selects them.

Appeals, arbitration, seller dispute workflows, and law enforcement portals are
not in scope for the initial contract.

Third-party seller onboarding is not in scope until the launch model is decided.

## Known Edge Cases

A product may look legitimate but later receive a provider complaint.

A customer may report that a delivered account or license is invalid.

A product may contain hidden malicious code that was not detected during manual
review.

A product may be allowed in one jurisdiction but restricted in another.

A chargeback may indicate fraud even when the product itself is legitimate.

A seller or admin may submit incomplete evidence for an access product.

A takedown may need to stop new sales while preserving access for past buyers,
depending on legal and policy decision.

## Known Missing Information

The allowed product policy is not fully written.

The prohibited product policy is not fully written.

Evidence requirements for access products are not finalized.

Malware scanning requirements are not decided.

Fraud thresholds and review triggers are not defined.

Appeal behavior is not decided.
