# LaunchCart Digital Storefront

This repository contains the Harness v0 operating docs plus a first React/Vite
MVP for a digital products storefront.

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

## Validation

```bash
npm run validate:quick
npm run test:e2e
npm run test:release
```

The MVP uses browser-local state, sandbox checkout, seeded product fixtures,
and local fulfillment grants. It does not process real payments, send email, or
store production secrets.
