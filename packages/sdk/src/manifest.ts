import Ajv, { type ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';
import schema from '../schemas/connector.schema.json' with { type: 'json' };
import type { ConnectorManifest } from './types.js';
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile<ConnectorManifest>(schema);
export function validateConnectorManifest(input: unknown): { valid: boolean; errors: string[] } {
  const valid = validate(input);
  return {
    valid,
    errors: (validate.errors ?? []).map(
      (error: ErrorObject) => `${error.instancePath || '/'} ${error.message ?? 'is invalid'}`,
    ),
  };
}
