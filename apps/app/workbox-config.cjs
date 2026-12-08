// Service worker de la version web (hors ligne), généré après `expo export` : npm run build.
module.exports = {
  globDirectory: 'dist/',
  globPatterns: ['**/*.{js,css,html,json,png,jpg,ico,ttf,woff2}'],
  swDest: 'dist/sw.js',
  // Les fichiers de _expo/ ont un hash dans leur nom : inutile de les re-vérifier.
  dontCacheBustURLsMatching: /\/_expo\//,
  maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
  navigateFallback: '/index.html',
  // /api/* appartient au gateway : le service worker ne doit pas y répondre par index.html.
  navigateFallbackDenylist: [/^\/api\//],
  clientsClaim: true,
  skipWaiting: true,
};
