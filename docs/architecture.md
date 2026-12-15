# Architecture

The SDK is a public contract package. It is not the desktop runtime.

## Trust boundary

1. Package manifest and package integrity are validated by the host.
2. The host resolves compatibility and requested permissions.
3. The user approves requested permissions.
4. The private host starts the extension in its isolated runtime.
5. The host exposes only the context APIs granted to the extension.
6. The host validates every IPC message and operation input/output.
7. The host enforces permissions regardless of what the SDK declares.

An interface or manifest permission is a declaration, not enforcement. The host must independently enforce filesystem, network, account, credential and process boundaries.

## Runtime contract

The first runtime target is Node.js in a companion process. The extension talks to the host using the versioned ImRabo plugin protocol. IPC payloads must be JSON serializable, bounded in size and validated at both ends. Do not pass functions, raw keyring objects, file descriptors or unrestricted host objects across the protocol.

## Compatibility

- Manifest version identifies the manifest schema.
- Runtime protocol identifies the host-extension IPC contract.
- Package version follows Semantic Versioning.
- Host compatibility is expressed as a semver range.
- Breaking changes to public TypeScript contracts require a major release.
