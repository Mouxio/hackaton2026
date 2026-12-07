import { describe, expect, it } from 'vitest';
import { detectRuntime, isIos } from './platform';

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const IPADOS =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
const ANDROID =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';

describe('detectRuntime', () => {
  it('prefers the native APK over display mode', () => {
    expect(detectRuntime({ native: true, displayStandalone: true, iosStandalone: false })).toBe(
      'android-apk',
    );
  });
  it('recognises an installed PWA on Android and on iOS', () => {
    expect(detectRuntime({ native: false, displayStandalone: true, iosStandalone: false })).toBe(
      'installed-pwa',
    );
    expect(detectRuntime({ native: false, displayStandalone: false, iosStandalone: true })).toBe(
      'installed-pwa',
    );
  });
  it('falls back to the browser', () => {
    expect(detectRuntime({ native: false, displayStandalone: false, iosStandalone: false })).toBe(
      'browser',
    );
  });
});

describe('isIos', () => {
  it('detects iPhone', () => expect(isIos(IPHONE, 5)).toBe(true));
  it('detects iPadOS posing as a Mac', () => expect(isIos(IPADOS, 5)).toBe(true));
  it('does not flag a desktop Mac', () => expect(isIos(IPADOS, 0)).toBe(false));
  it('does not flag Android', () => expect(isIos(ANDROID, 5)).toBe(false));
});
