# @imrabo/connector-sdk

Public TypeScript contracts and utilities for building ImRabo connectors.

**Current release:** `0.0.2` · **License:** MIT

## Install

```bash
npm install @imrabo/connector-sdk
# or
pnpm add @imrabo/connector-sdk
```

## Scope

Provides connector manifests, authentication contracts, account references, capabilities, operations, result/error models and validation helpers.

The SDK does not store credentials, grant network access or execute external requests. The ImRabo host owns credentials, OAuth callbacks, account isolation, HTTP policy and execution.

## Documentation

- [Development guide](https://github.com/imrabo/connector-sdk/blob/main/docs/development.md)
- [Authentication contracts](https://github.com/imrabo/connector-sdk/blob/main/packages/sdk/docs/authentication.md)
- [Operations](https://github.com/imrabo/connector-sdk/blob/main/packages/sdk/docs/operations.md)
- [Connector manifest schema](./schemas/connector.schema.json)
- [Publishing guide](https://github.com/imrabo/connector-sdk/blob/main/docs/publishing.md)

[npm package](https://www.npmjs.com/package/@imrabo/connector-sdk) · [GitHub repository](https://github.com/imrabo/connector-sdk)

MIT License.
