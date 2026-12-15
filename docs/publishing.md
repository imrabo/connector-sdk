# npm publishing

## Package identity

- npm package: `@imrabo/connector-sdk`
- GitHub repository: `imrabo/connector-sdk`
- Current target release: `0.0.2`
- Release tag: `connector-sdk-v0.0.2`
- Tag pattern: `connector-sdk-vX.Y.Z`
- GitHub Actions workflow: `.github/workflows/publish.yml`
- GitHub environment: `npm-production`

## Trusted Publisher configuration

Configure the npm package's **Trusted Publishers** section with these exact GitHub Actions claims:

| Field | Value |
| --- | --- |
| Provider | GitHub Actions |
| Owner / organization | `imrabo` |
| Repository | `connector-sdk` |
| Workflow filename | `publish.yml` |
| Environment | `npm-production` |

The workflow requests `id-token: write`, uses the `npm-production` GitHub environment, installs a current npm CLI, and publishes with provenance. Do not add a long-lived npm token secret. Each npm package has its own Trusted Publisher configuration.

## Release procedure

1. Make and review the release changes on `main`.
2. Set `packages/sdk/package.json` to the intended release version.
3. Update this guide and package READMEs when release instructions or current version references change.
4. Run the complete checks from the repository root:

   ```bash
   pnpm install --frozen-lockfile
   pnpm check
   ```

5. Commit and push the release commit to `main`; confirm CI succeeds.
6. Confirm the matching version is not already published:

   ```bash
   npm view @imrabo/connector-sdk@0.0.2 version
   ```

   A version that is already present must not be published again. Use a new patch version instead.
7. Create and push the matching annotated tag from the release commit:

   ```bash
   git tag -a connector-sdk-v0.0.2 -m "Release Connector SDK v0.0.2"
   git push origin connector-sdk-v0.0.2
   ```

8. Monitor [the publish workflow](https://github.com/imrabo/connector-sdk/actions/workflows/publish.yml). It validates that the tag version matches `packages/sdk/package.json`, reruns the checks, and publishes the public package with provenance.
9. Verify the registry version and provenance:

   ```bash
   npm view @imrabo/connector-sdk@0.0.2 version dist.tarball
   npm audit signatures
   ```

Publishing is tag-triggered, not push-to-main triggered. Never force-move or reuse a published release tag.
