# @imrabo/connector-sdk

Public TypeScript contracts and utilities for building ImRabo connectors.

## Install

```bash
pnpm add @imrabo/connector-sdk
```

## Scope

Provides connector manifests, authentication contracts, account references, capabilities, operations, result/error models and validation helpers. It does not store credentials, grant network access or execute external requests. The ImRabo host owns credentials, OAuth callbacks, account isolation, HTTP policy and execution.

See repository docs for [development](https://github.com/imrabo/connector-sdk/blob/main/docs/development.md), [authentication](https://github.com/imrabo/connector-sdk/blob/main/packages/sdk/docs/authentication.md), [operations](https://github.com/imrabo/connector-sdk/blob/main/packages/sdk/docs/operations.md), [manifest](./schemas/connector.schema.json) and [publishing](https://github.com/imrabo/connector-sdk/blob/main/docs/publishing.md).

MIT License.
