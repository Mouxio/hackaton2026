import { describe, expect, it } from 'vitest';
import { apiUrl } from './api';

describe('apiUrl', () => {
  it('stays relative in the web app', () => {
    expect(apiUrl('/api/health', { native: false })).toBe('/api/health');
  });
  it('targets the production gateway from the APK', () => {
    expect(apiUrl('/api/health', { native: true })).toBe(
      'https://hackathon.robinluiz.fr/api/health',
    );
  });
  it('uses the configured origin on every platform', () => {
    const origin = 'http://localhost:8787';
    expect(apiUrl('/api/health', { native: false, origin })).toBe(`${origin}/api/health`);
    expect(apiUrl('/api/health', { native: true, origin })).toBe(`${origin}/api/health`);
  });
});
