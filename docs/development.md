# Development setup

## Requirements

- Node.js 24 LTS. Declared minimum: 22.14.0.
- pnpm 10.34.10 (managed with Corepack).
- Git.

## Bootstrap

```bash
corepack enable
corepack prepare pnpm@10.34.10 --activate
pnpm install
```

Commit the generated `pnpm-lock.yaml`. Subsequent CI and clean installs use `pnpm install --frozen-lockfile`.

## Commands

```bash
pnpm format       # format supported files
pnpm format:check # check formatting without modifying files
pnpm lint         # ESLint
pnpm typecheck    # TypeScript strict check
pnpm test         # unit/contract tests
pnpm test:coverage
pnpm validate:schemas
pnpm build
pnpm package:inspect         # inspect npm tarball contents
pnpm check        # full local verification
```

## Repository conventions

- TypeScript strict mode and ESM output.
- Keep public imports under the package root export.
- Use type-only imports where possible.
- Keep runtime APIs small and JSON serializable.
- Add tests and documentation for each public API.
- Never store real provider credentials in examples or fixtures.
