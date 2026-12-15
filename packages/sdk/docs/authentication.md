# Authentication model

Authentication is declared by the connector but orchestrated by the host.

Supported method identifiers in manifest v1 are oauth2-pkce, personal-access-token and api-key. Desktop OAuth clients are public clients: do not embed confidential client secrets. The host generates cryptographically random state and PKCE verifier/challenge values, opens the system browser, validates the callback state and exchanges the authorization code.

Connectors request a connection through the host context. The host owns callback handling, encrypted credential storage, token refresh, revocation, account isolation and secret redaction. Connector code receives an opaque credential reference or uses host-mediated authenticated HTTP requests; it must never read the OS keyring or store raw tokens.

Request only the minimum scopes required. Account disconnect must not silently remove user data unrelated to the credential.
