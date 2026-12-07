// npm run dev:api : gateway + services Worker en local sur http://localhost:8787, dans un seul process
// (les service bindings fonctionnent comme en production). L'app (npm run dev) l'appelle avec EXPO_PUBLIC_API_ORIGIN.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, run, services } from './lib.mjs';

run('node', ['scripts/gen.mjs']);
mkdirSync(join(ROOT, 'apps/app/dist'), { recursive: true });
const configs = [
  'gateway/wrangler.jsonc',
  ...services().flatMap((s) => (s.config ? [s.config] : [])),
];
run('npx', ['wrangler', 'dev', ...configs.flatMap((c) => ['-c', c]), ...process.argv.slice(2)]);
