import type { ConnectorLifecycle, ConnectorManifest } from './types.js';
import { validateConnectorManifest } from './manifest.js';
export interface ConnectorDefinition {
  manifest: ConnectorManifest;
  lifecycle: ConnectorLifecycle;
}
export function defineConnector(definition: ConnectorDefinition): ConnectorDefinition {
  const result = validateConnectorManifest(definition.manifest);
  if (!result.valid) throw new Error(`Invalid connector manifest: ${result.errors.join('; ')}`);
  const declared = new Set(definition.manifest.operations);
  for (const operation of definition.lifecycle.getOperations()) {
    if (!declared.has(operation.id))
      throw new Error(`Undeclared connector operation: ${operation.id}`);
  }
  return definition;
}
