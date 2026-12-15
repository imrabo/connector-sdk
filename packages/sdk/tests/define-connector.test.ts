import { describe, expect, it } from 'vitest';
import { defineConnector, defineOperation } from '../src/index.js';
const manifest = {
  manifestVersion: 1 as const,
  id: 'com.example.test',
  name: 'Test',
  version: '1.0.0',
  description: 'A test connector',
  provider: { id: 'test', name: 'Test', website: 'https://example.com' },
  authentication: { methods: ['api-key'] as const },
  capabilities: ['test.read'],
  operations: ['test.read'],
  permissions: ['network:https://example.com'],
};
const operation = {
  id: 'test.read',
  name: 'Read',
  description: 'Read test data',
  inputSchema: { type: 'object', properties: {} },
  permissions: ['test.read'],
  async execute() {
    return { ok: true };
  },
};
describe('defineConnector', () => {
  it('accepts a valid connector with declared operations', () => {
    const lifecycle = { initialize: async () => {}, getOperations: () => [operation] };
    expect(defineConnector({ manifest, lifecycle })).toEqual({ manifest, lifecycle });
  });
  it('rejects a manifest that fails schema validation', () => {
    expect(() =>
      defineConnector({
        manifest: { ...manifest, authentication: { methods: ['password'] } } as never,
        lifecycle: { initialize: async () => {}, getOperations: () => [] },
      }),
    ).toThrow(/Invalid connector manifest/);
  });
  it('rejects an operation not declared in the manifest', () => {
    expect(() =>
      defineConnector({
        manifest,
        lifecycle: {
          initialize: async () => {},
          getOperations: () => [{ ...operation, id: 'test.write' }],
        },
      }),
    ).toThrow(/Undeclared/);
  });
});
describe('defineOperation', () => {
  it('returns a valid operation', () => expect(defineOperation(operation)).toEqual(operation));
  it('rejects a missing identifier', () =>
    expect(() => defineOperation({ ...operation, id: ' ' })).toThrow(/id is required/));
  it('rejects operations without permissions', () =>
    expect(() => defineOperation({ ...operation, permissions: [] })).toThrow(
      /permission must be declared/,
    ));
});
