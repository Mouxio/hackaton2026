import { Capacitor } from '@capacitor/core';
import createClient from 'openapi-fetch';

/** Origine du gateway. La web app l'appelle en relatif ; l'APK (servi sur https://localhost) en absolu. */
export const API_ORIGIN = 'https://hackathon.robinluiz.fr';

/** URL d'un chemin d'API (`/api/...`) valable dans la web app comme dans l'APK. */
export function apiUrl(path: string, native = Capacitor.isNativePlatform()): string {
  return native ? `${API_ORIGIN}${path}` : path;
}

/**
 * Client typé d'un service, d'après son contrat :
 * `serviceClient<paths>('hello')` avec `import type { paths } from '@hackathon/contracts/hello'`.
 */
export function serviceClient<Paths extends object>(service: string) {
  return createClient<Paths>({ baseUrl: apiUrl(`/api/${service}`) });
}
