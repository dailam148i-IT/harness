# Harness Backlog

Use this file when an agent discovers a missing harness capability but should
not change the operating model immediately.

## Template

```md
## Missing Harness Capability

### Title

Short name.

### Discovered While

Task or story that exposed the gap.

### Current Pain

What was hard, repeated, ambiguous, or unsafe?

### Suggested Improvement

What should be added or changed?

### Risk

Tiny, normal, or high-risk.

### Status

proposed | accepted | implemented | rejected
```

## Items

## Missing Harness Capability

### Title

Prisma 7 seed configuration migration.

### Discovered While

`US-002 Next/Nest Platform` release validation.

### Current Pain

`npm run test:release` passes, but Prisma warns that `package.json#prisma`
seed configuration is deprecated and will be removed in Prisma 7.

### Suggested Improvement

Move Prisma seed configuration to `prisma.config.ts` in a maintenance story
before upgrading Prisma to version 7.

### Risk

normal

### Status

proposed

