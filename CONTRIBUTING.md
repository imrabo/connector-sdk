# Contributing

- Use Node.js 24 LTS and pnpm 10.
- Run `pnpm install --frozen-lockfile` after checkout.
- Run `pnpm check` before opening a pull request.
- Add tests for behaviour changes and a Changesets entry for public API changes.
- Keep exported APIs documented and backward-compatible within a major version.
- Do not commit secrets, credentials, .env files or generated artifacts.

Use focused branches and pull requests. Describe compatibility impact and include tests and docs.

## Changesets and releases

Create a changeset for every public API change:

```bash
pnpm changeset
```

Select the affected package and choose patch, minor or major according to the compatibility impact. To apply pending changesets and update package versions/changelogs:

```bash
pnpm version-packages
```

Commit the resulting package version and changelog updates. Push a matching package tag (plugin-sdk-vX.Y.Z or connector-sdk-vX.Y.Z) to trigger the npm publishing workflow. The npm Trusted Publisher must be configured before the first release.
