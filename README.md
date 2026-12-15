# ImRabo Connector SDK

Public TypeScript SDK for developing ImRabo desktop extensions.

## Package

- npm: `@imrabo/connector-sdk`
- License: MIT
- Runtime contract: Node.js companion process, JSON-serializable host messages
- Manifest schema: `packages/sdk/schemas/connector.schema.json`

## Quick start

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

The SDK defines types, manifests, validation and developer-facing contracts. It does not grant OS access, store secrets, enforce permissions, install extensions or sandbox code. Those responsibilities remain in the private ImRabo desktop host.

See [documentation](docs/README.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md) and [publishing](docs/publishing.md).
