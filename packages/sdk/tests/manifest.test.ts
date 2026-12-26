import { describe, expect, it } from 'vitest';
import { validateConnectorManifest } from '../src/index.js';
const valid = {
  manifestVersion: 1,
  id: 'com.example.github',
  name: 'GitHub',
  version: '1.0.0',
  description: 'GitHub connector',
  provider: { id: 'github', name: 'GitHub', website: 'https://github.com' },
  authentication: { methods: ['oauth2-pkce', 'personal-access-token'] },
  capabilities: ['repositories.read'],
  operations: ['repositories.list'],
  permissions: ['network:https://api.github.com'],
};
describe('validateConnectorManifest', () => {
  it('accepts a valid manifest', () => expect(validateConnectorManifest(valid).valid).toBe(true));
  it('accepts Git source and publication settings', () =>
    expect(
      validateConnectorManifest({
        ...valid,
        repository: {
          type: 'git',
          url: 'https://github.com/example/connector',
          defaultRef: 'v1.0.0',
        },
        publishing: { visibility: 'public', showPublisher: false },
        publisher: { name: 'Example' },
      }).valid,
    ).toBe(true));
  it('rejects unsupported publication visibility', () =>
    expect(
      validateConnectorManifest({ ...valid, publishing: { visibility: 'unlisted' } }).valid,
    ).toBe(false));
  it('rejects non-HTTPS repository URLs', () =>
    expect(
      validateConnectorManifest({
        ...valid,
        repository: { type: 'git', url: 'http://github.com/example/connector' },
      }).valid,
    ).toBe(false));
  it('rejects missing provider', () =>
    expect(validateConnectorManifest({ ...valid, provider: undefined }).valid).toBe(false));
  it('rejects unsupported authentication', () =>
    expect(
      validateConnectorManifest({ ...valid, authentication: { methods: ['password'] } }).valid,
    ).toBe(false));
  it('rejects duplicate operation IDs', () =>
    expect(validateConnectorManifest({ ...valid, operations: ['x', 'x'] }).valid).toBe(false));
  it('accepts valid prerelease and build metadata', () =>
    expect(validateConnectorManifest({ ...valid, version: '1.0.0-alpha.1+build.5' }).valid).toBe(
      true,
    ));
  it.each(['1.0.0garbage', '1.0.0.1', '01.0.0', '1.0', '1.0.0-01'])(
    'rejects malformed connector semantic version %s',
    (version) => {
      const result = validateConnectorManifest({ ...valid, version });
      expect(result.valid).toBe(false);
    },
  );
});
