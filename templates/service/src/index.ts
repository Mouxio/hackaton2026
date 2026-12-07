import type { components } from '@hackathon/contracts/__NAME__';

type Greeting = components['schemas']['Greeting'];
type ApiError = components['schemas']['Error'];

const json = <T>(body: T, status = 200) => Response.json(body, { status });

/**
 * Service __NAME__. Le gateway lui transmet /api/__NAME__/<chemin> sous la forme /<chemin> :
 * les chemins ici sont ceux du contrat contracts/__NAME__.openapi.yaml.
 */
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/greeting') {
      const name = url.searchParams.get('name') ?? 'le monde';
      if (name.length > 50) {
        return json<ApiError>({ error: 'invalid_name', message: '50 caractères maximum.' }, 400);
      }
      return json<Greeting>({ message: `Bonjour ${name} !`, service: '__NAME__' });
    }
    return json<ApiError>({ error: 'not_found' }, 404);
  },
} satisfies ExportedHandler;
