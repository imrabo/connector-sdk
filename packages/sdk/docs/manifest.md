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
