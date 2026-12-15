# Compatibility and versioning

Use Semantic Versioning for the npm package.

- PATCH: backward-compatible bug fix or documentation correction.
- MINOR: backward-compatible API addition.
- MAJOR: removal or incompatible change to exported types, manifest semantics or protocol contract.

Manifest schema version and runtime protocol version are separate from the npm package version. A plugin can be package version 2.x while still using manifest version 1 if its manifest remains compatible.

Do not claim support for a host version range until compatibility tests run against that range. Deprecate APIs before removal when feasible.
