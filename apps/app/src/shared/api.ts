import createClient from 'openapi-fetch';

/** Gateway de production : l'APK l'appelle en absolu, la version web en relatif (même origine). */
export const API_ORIGIN = 'https://hackathon.robinluiz.fr';

export interface ApiTarget {
  /** Vrai dans l'APK (React Native), faux dans la version web. */
  native: boolean;
  /** Origine imposée (`EXPO_PUBLIC_API_ORIGIN`), par exemple le gateway local en développement. */
  origin?: string;
}

/** URL d'un chemin d'API (`/api/...`) valable dans l'APK comme dans la version web. */
export function apiUrl(path: string, target: ApiTarget): string {
  return `${target.origin ?? (target.native ? API_ORIGIN : '')}${path}`;
}

/** Client typé d'un service d'après son contrat ; utiliser `serviceClient` de `./runtime`. */
export function createServiceClient<Paths extends object>(service: string, target: ApiTarget) {
  return createClient<Paths>({ baseUrl: apiUrl(`/api/${service}`, target) });
}
