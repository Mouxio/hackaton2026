import { Capacitor } from '@capacitor/core';

/** Où tourne l'application. */
export type Runtime = 'android-apk' | 'installed-pwa' | 'browser';

export interface RuntimeSignals {
  /** Vrai dans l'APK Capacitor. */
  native: boolean;
  /** `matchMedia('(display-mode: standalone)')` : PWA lancée depuis l'écran d'accueil. */
  displayStandalone: boolean;
  /** `navigator.standalone` : équivalent historique propre à iOS Safari. */
  iosStandalone: boolean;
}

export function detectRuntime(signals: RuntimeSignals): Runtime {
  if (signals.native) return 'android-apk';
  if (signals.displayStandalone || signals.iosStandalone) return 'installed-pwa';
  return 'browser';
}

/** iPhone/iPod/iPad, y compris iPadOS qui se présente comme un Mac tactile. */
export function isIos(userAgent: string, maxTouchPoints: number): boolean {
  if (/iPad|iPhone|iPod/.test(userAgent)) return true;
  return /Macintosh/.test(userAgent) && maxTouchPoints > 1;
}

export function currentSignals(): RuntimeSignals {
  return {
    native: Capacitor.isNativePlatform(),
    displayStandalone: window.matchMedia('(display-mode: standalone)').matches,
    iosStandalone: (navigator as Navigator & { standalone?: boolean }).standalone === true,
  };
}
