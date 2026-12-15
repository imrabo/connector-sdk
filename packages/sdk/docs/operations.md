# Operations and capabilities

Each operation has a stable namespaced ID, description, input schema, optional output schema, permissions and optional destructive classification.

The connector manifest declares every operation ID. At initialization the host compares runtime registrations against the manifest and rejects undeclared or duplicate operations. The host validates inputs and outputs, enforces agent allowlists and user approval, applies rate limits/timeouts and records audit metadata.

## Requirements

- Use stable operation IDs across compatible releases.
- Keep input and output JSON serializable.
- Mark destructive operations explicitly.
- Support AbortSignal for cancellation.
- Return structured errors; do not expose access tokens or sensitive provider responses.
- Define pagination and rate-limit behaviour in operation documentation.
- Do not assume connector-declared permissions are trusted; the host enforces policy independently.
