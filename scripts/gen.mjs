// npm run gen : régénère tout ce qui découle des contrats et de services/*/service.json.
// - contracts/generated/<nom>.ts : types TypeScript (paths, components) pour le front et les services ;
// - gateway/src/registry.generated.ts : table de routage du gateway, contrats inclus ;
// - gateway/wrangler.jsonc : wrangler.base.json + un service binding par service Worker.
// Ajouter un service ne modifie donc aucun fichier partagé.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';
import { parse } from 'yaml';
import { ROOT, contracts, services } from './lib.mjs';

const HEADER = '// GÉNÉRÉ par `npm run gen` : ne pas modifier, ne pas versionner.\n';
const binding = (name) => `SVC_${name.toUpperCase().replaceAll('-', '_')}`;

function write(relative, content) {
  const file = join(ROOT, relative);
  if (existsSync(file) && readFileSync(file, 'utf8') === content) return;
  mkdirSync(join(file, '..'), { recursive: true });
  writeFileSync(file, content);
}

const allContracts = contracts();
const allServices = new Map(services().map((s) => [s.name, s]));

for (const { name, file } of allContracts) {
  const ast = await openapiTS(pathToFileURL(file));
  write(`contracts/generated/${name}.ts`, HEADER + astToString(ast));
}

const routes = allContracts.map(({ name, file }) => {
  const service = allServices.get(name);
  return {
    name,
    ...(service?.worker && { binding: binding(name) }),
    ...(service?.url && { url: service.url }),
    contract: parse(readFileSync(file, 'utf8')),
  };
});
write(
  'gateway/src/registry.generated.ts',
  `${HEADER}import type { OpenApiDoc } from './mock';

export interface ServiceRoute {
  name: string;
  binding?: string;
  url?: string;
  contract: OpenApiDoc;
}

export const services: ServiceRoute[] = ${JSON.stringify(routes, null, 2)};
`,
);

const base = JSON.parse(readFileSync(join(ROOT, 'gateway/wrangler.base.json'), 'utf8'));
const bindings = [...allServices.values()]
  .filter((s) => s.worker)
  .map((s) => ({ binding: binding(s.name), service: s.worker }));
write(
  'gateway/wrangler.jsonc',
  `// GÉNÉRÉ par \`npm run gen\` depuis wrangler.base.json et services/*/service.json.\n${JSON.stringify(
    { ...base, ...(bindings.length && { services: bindings }) },
    null,
    2,
  )}\n`,
);

console.log(
  `gen : ${allContracts.length} contrat(s) ; ` +
    routes.map((r) => `${r.name} → ${r.binding ? 'worker' : r.url ? 'url' : 'mock'}`).join(', '),
);
