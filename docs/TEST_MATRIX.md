# Test Matrix

This file maps product behavior to proof.

Do not mark a row implemented until tests or validation evidence exist.

## Status Values

| Status | Meaning |
| --- | --- |
| planned | Accepted as intended behavior, not implemented |
| in_progress | Actively being built |
| implemented | Implemented and proof exists |
| changed | Contract changed after earlier implementation |
| retired | No longer part of the product contract |

## Matrix

| Story | Contract | Unit | Integration | E2E | Platform | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `US-001 End-to-End MVP` | Catalog, product detail, sandbox checkout, local fulfillment, customer library, admin operations, and local audit visibility | yes | n/a | yes | yes | retired | Replaced by `US-002 Next/Nest Platform` |
| `US-002 Next/Nest Platform` | Next.js storefront, NestJS API, PostgreSQL catalog/orders/fulfillment/audit, demo auth roles, admin policy queue, RitoKey-inspired original UI | yes | yes | yes | yes | implemented | `npm run test:release` on 2026-05-10 |

## Evidence Rules

- Unit proof covers pure domain and application rules.
- Integration proof covers backend enforcement, data integrity, provider
  behavior, jobs, or service contracts.
- E2E proof covers user-visible browser flows.
- Platform proof covers only shell, deployment, mobile, desktop, or runtime
  behavior that cannot be proven in lower layers.
- A story can be implemented without every proof column if the story packet
  explains why.
