import { mockResponse } from './mock';
import { services, type ServiceRoute } from './registry.generated';

/**
 * Gateway de hackathon.robinluiz.fr (seul point d'entrée public).
 * - Fichiers de la web app : servis par Cloudflare sans passer ici, repli SPA sur index.html.
 * - /api/health, /api/docs : état et documentation des API.
 * - /api/<service>/<chemin> : transmis au service en /<chemin> (service binding, URL externe,
 *   ou réponse simulée d'après le contrat tant que le service n'existe pas).
 */
interface Env {
  ASSETS: Fetcher;
  [binding: string]: Fetcher;
}

/**
 * Seule origine cross-origin : la version web servie par `npm run dev` (Expo, port 8081) quand elle
 * appelle un gateway (EXPO_PUBLIC_API_ORIGIN). En production, la version web est servie par le gateway
 * (même origine) et l'APK React Native n'envoie pas d'en-tête Origin.
 */
const DEV_ORIGIN = 'http://localhost:8081';

function withCors(request: Request, response: Response): Response {
  if (request.headers.get('Origin') !== DEV_ORIGIN) return response;
  const headers = new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin', DEV_ORIGIN);
  headers.append('Vary', 'Origin');
  return new Response(response.body, { status: response.status, headers });
}

const preflight = () =>
  new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    },
  });

const mode = (s: ServiceRoute) => (s.binding ? 'worker' : s.url ? 'url' : 'mock');

function docsPage(): Response {
  const sources = services.map((s) => ({
    title: s.contract.info.title,
    url: `/api/${s.name}/openapi.json`,
  }));
  const html = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>API Hackathon TransDev</title>
  </head>
  <body>
    <div id="app"></div>
    <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
    <script>Scalar.createApiReference('#app', { sources: ${JSON.stringify(sources)} });</script>
  </body>
</html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (request.method === 'OPTIONS') return preflight();
  if (url.pathname === '/api/health') {
    return Response.json({
      status: 'ok',
      services: services.map((s) => ({ name: s.name, mode: mode(s) })),
    });
  }
  if (url.pathname === '/api/docs') return docsPage();

  const match = /^\/api\/([a-z0-9-]+)(\/.*)?$/.exec(url.pathname);
  const service = match && services.find((s) => s.name === match[1]);
  if (!service) return Response.json({ error: 'not_found' }, { status: 404 });

  const path = match[2] ?? '/';
  if (path === '/openapi.json') return Response.json(service.contract);
  if (!service.binding && !service.url) {
    return mockResponse(service.contract, request.method, path);
  }

  const target = `${service.url ?? 'https://' + service.name + '.internal'}${path}${url.search}`;
  const forwarded = new Request(target, request);
  forwarded.headers.set('X-Request-Id', crypto.randomUUID());
  forwarded.headers.set('X-Forwarded-Host', url.host);
  return service.binding ? env[service.binding].fetch(forwarded) : fetch(forwarded);
}

export default {
  async fetch(request, env) {
    return withCors(request, await route(request, env));
  },
} satisfies ExportedHandler<Env>;
