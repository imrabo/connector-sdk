# Testing strategy

CI runs formatting checks, ESLint, TypeScript type checking, Vitest coverage, JSON Schema compilation, package build and npm tarball inspection.

## Required test categories

- Valid and invalid manifest fixtures.
- Unsupported and malformed protocol values.
- Lifecycle and command/operation contract tests.
- Duplicate IDs and undeclared operations.
- JSON serializability expectations.
- TypeScript consumer compilation against package exports.
- Package tarball contains dist, README, LICENSE and schema files.
- No examples, tests, source maps or credentials are unintentionally published.

Coverage thresholds are enforced by Vitest. Add tests alongside every contract change.
