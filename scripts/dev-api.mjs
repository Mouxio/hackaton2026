// npm run dev:api : gateway + services Worker en local sur http://localhost:8787, dans un seul process
// (les service bindings fonctionnent comme en production). La web app (npm run dev) y relaie /api.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, run, services } from './lib.mjs';

run('node', ['scripts/gen.mjs']);
mkdirSync(join(ROOT, 'apps/web/dist'), { recursive: true });
const configs = [
  'gateway/wrangler.jsonc',
  ...services().flatMap((s) => (s.config ? [s.config] : [])),
];
run('npx', ['wrangler', 'dev', ...configs.flatMap((c) => ['-c', c]), ...process.argv.slice(2)]);
