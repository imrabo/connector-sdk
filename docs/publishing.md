# npm publishing

## Package identity

- npm package: `@imrabo/connector-sdk`
- GitHub repository: `imrabo/connector-sdk`
- Target release: `0.0.2`
- Release tag: `connector-sdk-v0.0.2`
- Tag pattern: `connector-sdk-vX.Y.Z`
- Workflow: `.github/workflows/publish.yml`
- GitHub environment: `npm-production`

## Trusted Publisher configuration

In the npm package's Trusted Publishers settings, configure:

- Provider: GitHub Actions
- Owner or organization: `imrabo`
- Repository: `connector-sdk`
- Workflow filename: `publish.yml`
- Environment: `npm-production`

The workflow requests `id-token: write`, uses the `npm-production` environment, installs a current npm CLI, and publishes with provenance. Do not add a long-lived npm token secret. Configure each npm package separately.

## Release procedure

1. Prepare and review the release changes on `main`.
2. Set `packages/sdk/package.json` to the intended release version.
3. Update this guide and the package READMEs when release instructions or version references change.
4. Run the checks from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm check
```

5. Commit and push the release changes to `main`. Confirm that CI succeeds.
6. Check whether the version is already published:

```bash
npm view @imrabo/connector-sdk@0.0.2 version
```

If the version already exists, do not publish it again. Select a new patch version.

7. Create and push the annotated release tag from the verified release commit:

```bash
git tag -a connector-sdk-v0.0.2 -m "Release Connector SDK v0.0.2"
git push origin connector-sdk-v0.0.2
```

8. Monitor the [publish workflow](https://github.com/imrabo/connector-sdk/actions/workflows/publish.yml). It checks that the tag version matches `packages/sdk/package.json`, reruns the quality checks, and publishes the public package with provenance.
9. Verify the registry version and provenance:

```bash
npm view @imrabo/connector-sdk@0.0.2 version dist.tarball
npm audit signatures
```

Publishing is triggered by a matching tag, not by a push to `main`. Never force-move or reuse a published release tag.
