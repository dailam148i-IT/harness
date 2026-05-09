# Validation

## Proof Strategy

The MVP is complete when build, unit tests, and E2E tests pass, and when the
browser-rendered workflow proves catalog, checkout, fulfillment, order history,
admin visibility, and audit behavior.

## Test Plan

| Layer | Cases |
| --- | --- |
| Unit | Product filtering, checkout validation, order creation, fulfillment creation, audit event creation. |
| Integration | Not applicable for MVP because no backend, database, provider, or service integration exists. |
| E2E | Browse catalog, open product detail, complete sandbox checkout, view library, inspect admin orders and audit log. |
| Platform | Local Vite dev server smoke and production build smoke. |
| Performance | Basic production build size check and browser responsiveness during E2E. |
| Logs/Audit | Local audit events are created for checkout, fulfillment, and admin actions. |

## Fixtures

- Customer: `buyer@example.com`
- Admin: local admin console persona
- Product: LaunchStack Pro source package
- Product: PluginForge UI kit
- Product: CloudOps License Pack
- Suspended product: Legacy Account Transfer, not sellable

## Commands

```text
npm run build
npm run test
npm run test:e2e
npm run validate:quick
```

## Acceptance Evidence

- `npm audit --audit-level=moderate`: passed with 0 vulnerabilities.
- `npm run build`: passed.
- `npm run test`: passed, 4 unit tests.
- `npm run test:e2e`: passed, 4 E2E tests across desktop Chromium and mobile
  viewport.
- `npm run test:release`: passed after final verification.
- `docs/reports/storefront-desktop.png`: desktop visual QA screenshot.
- `docs/reports/storefront-mobile.png`: mobile visual QA screenshot.
