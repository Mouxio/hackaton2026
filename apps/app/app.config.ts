import type { ExpoConfig } from 'expo/config';
// Version unique du projet : celle du package.json racine (tag de release).
import pkg from '../../package.json';

const BRAND = '#0b5394';

const config: ExpoConfig = {
  name: 'Hackathon TransDev',
  slug: 'hackathon-transdev',
  // La CI de release fixe APP_VERSION et ANDROID_VERSION_CODE (docs/deployment.md).
  version: process.env.APP_VERSION ?? pkg.version,
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'transdev',
  userInterfaceStyle: 'light',
  android: {
    // Identifiant et keystore inchangés depuis l'APK Capacitor : les installations existantes se mettent à jour.
    package: 'com.hackathon.transdev',
    versionCode: Number(process.env.ANDROID_VERSION_CODE ?? 1),
    adaptiveIcon: {
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundColor: BRAND,
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    // Une seule page : le gateway renvoie index.html pour toute URL inconnue.
    output: 'single',
    favicon: './assets/favicon.png',
    name: 'Hackathon TransDev',
    shortName: 'TransDev',
    lang: 'fr',
    themeColor: BRAND,
    backgroundColor: BRAND,
  },
  plugins: [
    'expo-router',
    'expo-status-bar',
    [
      'expo-splash-screen',
      { image: './assets/splash-icon.png', imageWidth: 200, backgroundColor: BRAND },
    ],
    './plugins/with-release-signing.js',
  ],
};

export default config;
