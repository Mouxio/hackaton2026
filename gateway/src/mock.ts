/** Sous-ensemble d'un document OpenAPI 3.1 utile au gateway. */
export interface OpenApiDoc {
  info: { title: string; [key: string]: unknown };
  [key: string]: unknown;
  paths?: Record<string, Record<string, Operation | unknown>>;
}

interface Operation {
  responses?: Record<
    string,
    {
      content?: Record<
        string,
        { example?: unknown; examples?: Record<string, { value?: unknown }> }
      >;
    }
  >;
}

const METHODS = new Set(['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace']);

/** `/lines/{id}/stops` → regex qui accepte `/lines/42/stops`. */
function templateToRegex(template: string): RegExp {
  const escaped = template
    .split(/\{[^}]+\}/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('[^/]+');
  return new RegExp(`^${escaped}$`);
}

/**
 * Réponse simulée d'après le contrat : premier code 2xx de l'opération, avec son exemple JSON.
 * Permet au front de coder contre un service qui n'existe pas encore.
 */
export function mockResponse(contract: OpenApiDoc, method: string, path: string): Response {
  const verb = method.toLowerCase();
  for (const [template, item] of Object.entries(contract.paths ?? {})) {
    if (!templateToRegex(template).test(path)) continue;
    const operation = METHODS.has(verb) ? (item[verb] as Operation | undefined) : undefined;
    if (!operation) {
      return Response.json({ error: 'method_not_allowed' }, { status: 405 });
    }
    const [status, response] =
      Object.entries(operation.responses ?? {}).find(([code]) => /^2\d\d$/.test(code)) ?? [];
    if (!status) return Response.json({ error: 'not_implemented' }, { status: 501 });
    const media = response?.content?.['application/json'];
    const example = media?.example ?? Object.values(media?.examples ?? {})[0]?.value;
    const headers = { 'X-Mock': 'contract' };
    if (status === '204' || example === undefined) {
      return new Response(null, { status: Number(status), headers });
    }
    return Response.json(example, { status: Number(status), headers });
  }
  return Response.json({ error: 'not_found' }, { status: 404 });
}
