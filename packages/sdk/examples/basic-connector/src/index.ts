import { defineConnector, defineOperation } from '@imrabo/connector-sdk';
import type { ConnectorContext } from '@imrabo/connector-sdk';
export const connector = defineConnector({
  manifest: {
    manifestVersion: 1,
    id: 'com.example.status',
    name: 'Example Status Connector',
    version: '1.0.0',
    description: 'Illustrative connector with no external credentials',
    provider: { id: 'example', name: 'Example' },
    authentication: { methods: ['api-key'] },
    capabilities: ['status.read'],
    operations: ['status.get'],
    permissions: ['network:https://example.com'],
  },
  lifecycle: {
    async initialize(_context: ConnectorContext) {},
    getOperations() {
      return [
        defineOperation({
          id: 'status.get',
          name: 'Get status',
          description: 'Return example status',
          inputSchema: { type: 'object', properties: {} },
          permissions: ['status.read'],
          async execute() {
            return { status: 'ok' };
          },
        }),
      ];
    },
  },
});
