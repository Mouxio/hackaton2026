import { Platform } from 'react-native';
import { createServiceClient, type ApiTarget } from './api';
import { detectRuntime, isIos, type Runtime } from './platform';

const native = Platform.OS !== 'web';

/** Cible des appels d'API ; `EXPO_PUBLIC_API_ORIGIN` la remplace (gateway local, voir docs/development.md). */
export const apiTarget: ApiTarget = {
  native,
  origin: process.env.EXPO_PUBLIC_API_ORIGIN || undefined,
};

/**
 * Client typé d'un service, d'après son contrat :
 * `serviceClient<paths>('hello')` avec `import type { paths } from '@hackathon/contracts/hello'`.
 */
export function serviceClient<Paths extends object>(service: string) {
  return createServiceClient<Paths>(service, apiTarget);
}

export function currentRuntime(): Runtime {
  if (native) return 'android-apk';
  return detectRuntime({
    native,
    displayStandalone: window.matchMedia('(display-mode: standalone)').matches,
    iosStandalone: (navigator as Navigator & { standalone?: boolean }).standalone === true,
  });
}

/** Version web ouverte sur iPhone ou iPad : l'installation passe par Safari. */
export function onIosWeb(): boolean {
  return !native && isIos(navigator.userAgent, navigator.maxTouchPoints);
}
