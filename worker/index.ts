/**
 * Point d'entrée serveur de hackathon.robinluiz.fr.
 * Seules les requêtes /api/* arrivent ici (`run_worker_first`) ; le reste est servi depuis dist/.
 */

/** Origine de l'APK Capacitor : ses appels à l'API sont cross-origin. */
const APK_ORIGIN = 'https://localhost';

function withCors(request: Request, response: Response): Response {
  if (request.headers.get('Origin') !== APK_ORIGIN) return response;
  const headers = new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin', APK_ORIGIN);
  headers.append('Vary', 'Origin');
  return new Response(response.body, { status: response.status, headers });
}

function route(request: Request): Response {
  const url = new URL(request.url);
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      },
    });
  }
  if (url.pathname === '/api/health') {
    return Response.json({ status: 'ok' });
  }
  return Response.json({ error: 'not_found' }, { status: 404 });
}

export default {
  async fetch(request) {
    return withCors(request, route(request));
  },
} satisfies ExportedHandler<Env>;
