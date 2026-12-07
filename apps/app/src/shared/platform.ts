/** Où tourne l'application. */
export type Runtime = 'android-apk' | 'installed-pwa' | 'browser';

export interface RuntimeSignals {
  /** Vrai dans l'APK React Native. */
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
