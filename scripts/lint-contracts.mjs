// Lint des contrats OpenAPI (règles : contracts/redocly.yaml), modèle de service compris.
import { contracts, run } from './lib.mjs';

const files = [...contracts().map((c) => c.file), 'templates/service/contract.openapi.yaml'];
run('npx', [
  'redocly',
  'lint',
  '--config',
  'contracts/redocly.yaml',
  ...files.map((f) => `"${f}"`),
]);
