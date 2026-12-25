# Connector manifest

The canonical schema is published at schemas/connector.schema.json.

Required properties:

- manifestVersion: current value 1.
- id: unique stable connector identifier.
- name, version and description.
- provider: upstream service identity.
- authentication.methods: supported methods from the schema enum.
- capabilities: provider-level capability identifiers.
- operations: every stable operation ID implemented by the runtime.
- permissions: declared host resource requirements.

The host validates the manifest before installation and activation, checks each registered operation against the declaration and independently enforces permissions and account access.

Optional publication metadata:

- publisher: developer or organization attribution (`name`, optional `url` and `email`).
- repository: HTTPS Git source (`type: git`, `url`, optional `defaultRef`). The installer must resolve and pin an immutable commit before installation.
- publishing.visibility: ImRabo listing visibility (`public` or `private`); defaults to `private` when omitted.
- publishing.showPublisher: whether the publisher name is displayed in ImRabo listings; defaults to `true` when omitted.

These publication fields do not grant Git access. A private Git repository still requires separately authorized provider credentials. Publisher identity must remain available to ImRabo for ownership, security review and audit even when display is disabled.
