# Catalog Product Contract

Source: `docs/spec-intake-digital-products-storefront.md`

## Domain

The catalog domain defines the public and administrative product information
needed to sell digital goods. It covers product identity, categorization,
pricing, visibility, policy status, product assets, product versions, and
availability.

The current MVP stores catalog data in PostgreSQL through Prisma seed data and
serves published, approved products through the NestJS product API.

## Core Entities And Fields

A product has an opaque identifier. The identifier is stable and must not
change when the title, price, or description changes.

A product has a title as short text. A product cannot be created without a
title.

A product has a slug as URL-safe text. The slug must be unique among visible
products.

A product has a summary as short rich text. The summary is used in listing
views.

A product has a description as rich text. The description explains what the
buyer receives, how it is used, and any important limitations.

A product has a product type as a controlled value. Initial product types are
source package, template, plugin, license key, access product, documentation
bundle, and configuration pack.

A product has a price as money. Money includes an amount and a currency.

A product has a visibility status as a controlled value. Initial visibility
statuses are draft, review, published, hidden, archived, and removed.

A product has an availability status as a controlled value. Initial availability
statuses are available, sold out, coming soon, paused, and discontinued.

A product has a policy status as a controlled value. Initial policy statuses are
unreviewed, approved, needs changes, rejected, suspended, and takedown.

A product has one or more categories as controlled labels. Categories help
customers browse and filter products.

A product has zero or more tags as short text labels. Tags help search and
admin grouping, but tags do not replace categories.

A product has zero or more media items. A media item has an opaque identifier,
media type, alternative text, display order, and storage reference.

A product has zero or more product assets. A product asset represents a
deliverable file, key pool, credential record, or external access instruction.

A product version has a version label as short text. A version label may use a
semantic version, date version, or human-readable release name.

A product version has release notes as rich text. Release notes describe what
changed for buyers.

A product version has a published timestamp. The timestamp records when that
version became visible or deliverable.

A product has dependency requirements as rich text. Dependency requirements
describe runtime, framework, package, account, or platform requirements needed
to use the product.

A product has support terms as rich text. Support terms describe what help is
included after purchase.

## Business Rules

Every published product must have a title, slug, product type, price,
description, fulfillment method, and approved policy status.

Every published product must clearly state what the buyer receives.

Every source package, template, or plugin must identify its compatible platform
or runtime when compatibility matters.

Every access product must state the legal basis for transfer or resale before
publication.

A product cannot be sold while its policy status is rejected, suspended, or
takedown.

A product cannot be sold while its visibility status is draft, review, hidden,
archived, or removed.

A product marked sold out cannot create new paid orders.

A price change must not alter the amount already recorded on existing orders.

A product asset that is required for fulfillment must exist before the product
is published.

Product descriptions must not promise future support, future updates, or
provider access unless those promises are part of the support terms.

Archived products may remain visible in order history if customers previously
purchased them.

Removed products must not appear in public browsing or search.

## Not In Scope

Physical stock counts, shipping weight, dimensions, warehouse locations, and
carrier-specific fields are not in scope.

Dynamic pricing, auctions, bidding, subscriptions, rentals, and usage-based
billing are not in scope until a later story explicitly introduces them.

Customer reviews, star ratings, wishlists, affiliate links, and recommendation
algorithms are not part of the initial catalog contract.

Multi-seller storefront profiles are not in scope until the launch model is
decided.

## Known Edge Cases

A product may be published without enough media. The contract allows this, but
the product still needs enough description to set buyer expectations.

A product may need manual review after publication if new policy concerns are
reported.

A product may have multiple versions, and an earlier buyer may need access to
the version they purchased rather than the latest version.

A product may use a name that conflicts with a trademark or provider policy.

A product may require a dependency that becomes unavailable after the product is
sold.

A product may contain multiple deliverable assets with different access limits.

A slug collision may happen when two products have similar titles.

## Known Missing Information

The final product type list is not approved.

The category taxonomy is not defined.

The initial media requirements for each product type are not defined.

The compatibility metadata format is not defined.

The policy review workflow is defined in a separate trust and safety contract
but not yet sliced into stories.
