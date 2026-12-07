import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
// Version unique du projet : celle du package.json racine (tag de release).
import pkg from '../../package.json' with { type: 'json' };

export default defineConfig({
  // Hébergement sous un sous-chemin : BASE_PATH=/app/ ; l'APK et le dev local servent sous /.
  base: process.env.BASE_PATH ?? '/',
  define: {
    __APP_VERSION__: JSON.stringify(process.env.APP_VERSION ?? pkg.version),
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      pwaAssets: {
        image: 'public/icon.svg',
        preset: 'minimal-2023',
        includeHtmlHeadLinks: true,
        overrideManifestIcons: true,
      },
      manifest: {
        id: './',
        name: 'Hackathon TransDev',
        short_name: 'TransDev',
        description: 'Application mobile Hackathon TransDev',
        lang: 'fr',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#0b5394',
        background_color: '#0b5394',
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        // /api/* appartient au Worker : le service worker ne doit pas y répondre par index.html.
        navigateFallbackDenylist: [/^\/api\//],
      },
    }),
  ],
  server: {
    // npm run dev:api sert le gateway et les services sur 8787.
    proxy: { '/api': 'http://localhost:8787' },
  },
});
