/**
 * Point d'entrée serveur de hackathon.robinluiz.fr.
 * Seules les requêtes /api/* arrivent ici (`run_worker_first`) ; le reste est servi depuis dist/.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health') {
      return Response.json({ status: 'ok' });
    }
    if (url.pathname.startsWith('/api/')) {
      return Response.json({ error: 'not_found' }, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
