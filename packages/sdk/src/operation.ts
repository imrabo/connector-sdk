import type { ConnectorOperationDefinition, JsonValue } from './types.js';
export function defineOperation<TInput extends JsonValue>(
  operation: ConnectorOperationDefinition<TInput>,
): ConnectorOperationDefinition<TInput> {
  if (!operation.id.trim()) throw new Error('Operation id is required');
  if (operation.permissions.length === 0)
    throw new Error('At least one permission must be declared');
  return operation;
}
