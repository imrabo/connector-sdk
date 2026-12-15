# npm publishing

## Package identity

- npm package: `@imrabo/connector-sdk`
- GitHub repository: `imrabo/connector-sdk`
- Tag pattern: `connector-sdk-vX.Y.Z`
- GitHub Actions workflow: `.github/workflows/publish.yml`
- GitHub environment: `npm-production`

## One-time npm setup

1. Create or verify the npm organization `@imrabo`.
2. Ensure this package name is available and assigned to the organization.
3. Publish the package publicly.
4. In the npm package's Trusted Publishers settings, select GitHub Actions.
5. Set owner/organization to `imrabo`.
6. Set repository to `connector-sdk`.
7. Set workflow filename to `publish.yml`.
8. Set environment to `npm-production`.
9. Complete the first trusted publication promptly after configuration; follow npm's current verification window.
10. Repeat the setup separately for the other SDK package/repository.

Trusted publishing uses GitHub Actions OIDC; do not add an npm token secret. The workflow requires `id-token: write`, npm CLI >=11.5.1 and Node.js >=22.14.0. Verify the exact requirements in npm's current Trusted Publishing documentation before first release.

## Release procedure

1. Merge reviewed changes to main after CI passes.
2. Update version and changelog in `packages/sdk/package.json`.
3. Run `pnpm check` and `pnpm package:inspect`.
4. Commit the version change.
5. Create and push the matching annotated tag.

```bash
git tag -a connector-sdk-v0.1.0 -m "Release Connector SDK v0.1.0"
git push origin connector-sdk-v0.1.0
```

6. GitHub Actions re-runs checks and publishes the package.
7. Verify npm version, tarball contents and provenance statement.

Never re-publish an already published version. Publish a new patch version for corrections. Publishing is tag-triggered and must not run on every push.
