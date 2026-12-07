import { Capacitor } from '@capacitor/core';

/** Origine du Worker. La web app l'appelle en relatif ; l'APK (servi sur https://localhost) en absolu. */
export const API_ORIGIN = 'https://hackathon.robinluiz.fr';

/** URL d'un chemin d'API (`/api/...`) valable dans la web app comme dans l'APK. */
export function apiUrl(path: string, native = Capacitor.isNativePlatform()): string {
  return native ? `${API_ORIGIN}${path}` : path;
}
