# ImRabo Connector SDK

Public TypeScript SDK for defining and validating ImRabo service connectors.

## Package

- npm: [`@imrabo/connector-sdk`](https://www.npmjs.com/package/@imrabo/connector-sdk)
- Current release: `0.0.2`
- License: MIT
- Connector manifest schema: [`packages/sdk/schemas/connector.schema.json`](packages/sdk/schemas/connector.schema.json)

## Install

```bash
npm install @imrabo/connector-sdk
# or
pnpm add @imrabo/connector-sdk
```

## Development

```bash
corepack enable
corepack prepare pnpm@10.34.10 --activate
pnpm install --frozen-lockfile
pnpm check
```

## Repository layout

- `packages/sdk`: publishable npm package
- `packages/sdk/src`: public TypeScript API
- `packages/sdk/tests`: unit and contract tests
- `packages/sdk/schemas`: published JSON Schema
- `docs`: developer and maintainer documentation
- `.github/workflows`: CI and npm publishing automation

## Architecture boundary

The SDK defines connector manifests, authentication contracts, account references, capabilities, operations and result/error models. It does not store credentials, grant network access or execute external requests. The ImRabo host owns credentials, OAuth callbacks, account isolation, HTTP policy and execution.

### Current desktop host compatibility

The current desktop host supports PAT and API-key credentials and one active account per installed connector. OAuth PKCE and multi-account management are not implemented. Connector network permissions require Node.js 26 or newer in the current desktop host; Node.js 22.14 is sufficient only for extensions that do not request network access. The host imports a built, self-contained JavaScript package directory and does not yet install directly from GitHub URLs or compile repository source.

These are host limitations, not limitations of the TypeScript contract. Always check the target host's compatibility before publishing a connector.


## Documentation

See [documentation](docs/README.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md) and [npm publishing](docs/publishing.md).

## Releases

Releases are published to npm through GitHub Actions Trusted Publishing. See [the release procedure](docs/publishing.md).

[View on npm](https://www.npmjs.com/package/@imrabo/connector-sdk) · [GitHub repository](https://github.com/imrabo/connector-sdk)
