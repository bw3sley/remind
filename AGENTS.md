# Remind

This Expo Router project recreates five Rocketseat screens for a portfolio. Keep authentication simulated and use fictional data. Never store credentials or add delivery of medication reminders without a scope change.

## Conventions

- Use npm and preserve the lockfile. Direct dependencies must have been available on September 22, 2025.
- Write code in English and user-facing strings in Brazilian Portuguese.
- Use lowercase kebab-case filenames except for framework and documentation conventions. Use PascalCase components and named exports outside routes.
- Resolve cross-folder imports through `@/` (src). Keep screen orchestration in routes.
- Keep storage in [the prescription provider](src/hooks/use-prescriptions.tsx). Seed only a missing key. An empty array means the user deleted every entry.
- Follow [the visual guide](DESIGN.md) and [component rules](src/components/AGENTS.md). Update the relevant guide when a convention changes.

## Before finishing

Run `npm run typecheck` and `npm run lint`. Verify both bundles with `npx expo export --platform all` after changing native imports or Metro configuration. Use a compatible simulator or device for interaction checks.
