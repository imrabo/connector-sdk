export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type ConnectorStatus = 'disconnected' | 'pending' | 'connected' | 'expired' | 'error';
export type AuthenticationMethod = 'oauth2-pkce' | 'personal-access-token' | 'api-key';
export interface ConnectorProvider {
  id: string;
  name: string;
  website?: string;
}
export interface ConnectorAccount {
  id: string;
  providerAccountId?: string;
  displayName: string;
  status: ConnectorStatus;
  scopes: string[];
}
export interface ConnectorPublisher {
  name: string;
  url?: string;
  email?: string;
}
export interface ConnectorRepository {
  type: 'git';
  url: string;
  defaultRef?: string;
}
export interface IntegrationPublishing {
  /** ImRabo listing visibility; this does not change Git repository access. */
  visibility?: 'public' | 'private';
  showPublisher?: boolean;
}
export interface ConnectorManifest {
  manifestVersion: 1;
  id: string;
  name: string;
  version: string;
  description: string;
  provider: ConnectorProvider;
  publisher?: ConnectorPublisher;
  repository?: ConnectorRepository;
  publishing?: IntegrationPublishing;
  authentication: { methods: AuthenticationMethod[] };
  capabilities: string[];
  operations: string[];
  permissions: string[];
}
export interface ConnectorAuthResult {
  accountId: string;
  status: 'connected';
  scopes: string[];
  credentialReference: string;
}
export interface ConnectorLogger {
  debug(message: string, context?: Record<string, JsonValue>): void;
  info(message: string, context?: Record<string, JsonValue>): void;
  warn(message: string, context?: Record<string, JsonValue>): void;
  error(message: string, context?: Record<string, JsonValue>): void;
}
export interface ConnectorOperationDefinition<TInput extends JsonValue = JsonValue> {
  id: string;
  name: string;
  description: string;
  inputSchema: Record<string, JsonValue>;
  outputSchema?: Record<string, JsonValue>;
  permissions: string[];
  destructive?: boolean;
  execute(input: TInput, context: ConnectorExecutionContext): Promise<JsonValue>;
}
export interface ConnectorExecutionContext {
  account: ConnectorAccount;
  signal?: AbortSignal;
  logger: ConnectorLogger;
  http: ConnectorHttpClient;
}
export interface ConnectorHttpRequest {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  headers?: Record<string, string>;
  body?: JsonValue;
  accountId?: string;
  signal?: AbortSignal;
}
export interface ConnectorHttpClient {
  request<T extends JsonValue>(request: ConnectorHttpRequest): Promise<T>;
}
export interface ConnectorAuthProvider {
  startOAuth(input: {
    providerId: string;
    scopes: string[];
    redirectUri?: string;
  }): Promise<ConnectorAuthResult>;
  requestCredential(input: {
    providerId: string;
    method: 'personal-access-token' | 'api-key';
    label: string;
    scopes?: string[];
  }): Promise<ConnectorAuthResult>;
}
export interface ConnectorContext {
  logger: ConnectorLogger;
  auth: ConnectorAuthProvider;
  http: ConnectorHttpClient;
}
export interface ConnectorLifecycle {
  initialize(context: ConnectorContext): Promise<void>;
  connect?(context: ConnectorContext): Promise<ConnectorAuthResult>;
  disconnect?(accountId: string, context: ConnectorContext): Promise<void>;
  getStatus?(accountId: string, context: ConnectorContext): Promise<ConnectorStatus>;
  getOperations(): ConnectorOperationDefinition[];
  dispose?(): Promise<void>;
}
export interface ConnectorError {
  code: string;
  message: string;
  retryable: boolean;
  statusCode?: number;
  details?: Record<string, JsonValue>;
}
export interface ConnectorResult<T extends JsonValue = JsonValue> {
  success: boolean;
  data?: T;
  error?: ConnectorError;
}
