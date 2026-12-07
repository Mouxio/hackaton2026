import { describe, expect, it } from 'vitest';
import { apiUrl } from './api';

describe('apiUrl', () => {
  it('stays relative in the web app', () => {
    expect(apiUrl('/api/health', false)).toBe('/api/health');
  });
  it('targets the Worker from the APK', () => {
    expect(apiUrl('/api/health', true)).toBe('https://hackathon.robinluiz.fr/api/health');
  });
});
