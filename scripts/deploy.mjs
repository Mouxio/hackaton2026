// npm run deploy : build de la version web, puis chaque service Worker, puis le gateway
// (un service binding doit viser un Worker déjà déployé).
// npm run check:workers (--dry-run) : valide les configurations sans rien publier ni builder.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, run, services } from './lib.mjs';

const dryRun = process.argv.includes('--dry-run');
run('node', ['scripts/gen.mjs']);
if (dryRun) mkdirSync(join(ROOT, 'apps/app/dist'), { recursive: true });
else run('npm', ['run', 'build', '-w', '@hackathon/app']);

const flags = dryRun ? ['--dry-run', '--outdir', '.wrangler/dry-run'] : [];
for (const { config } of services().filter((s) => s.worker)) {
  run('npx', ['wrangler', 'deploy', '-c', config, ...flags]);
}
run('npx', ['wrangler', 'deploy', '-c', 'gateway/wrangler.jsonc', ...flags]);
