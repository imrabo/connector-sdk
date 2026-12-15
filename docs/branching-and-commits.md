# Branching and commit conventions

Use short-lived branches from main. Suggested prefixes: `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, and `test/`.

Commit messages follow Conventional Commits:

- `feat: add plugin context types`
- `fix: reject invalid connector operation IDs`
- `docs: clarify OAuth callback ownership`
- `chore: update build tooling`

A breaking public API change must include a `BREAKING CHANGE:` footer and a major release plan. Husky runs lint-staged before commits, commitlint on commit messages and the full check suite before pushes. CI remains authoritative; hooks can be bypassed locally and are not a security boundary.
