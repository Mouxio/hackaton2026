// npm run new:service -- <nom> [--contract-only]
// Crée contracts/<nom>.openapi.yaml et, sauf --contract-only, services/<nom>/ (Worker TypeScript).
// Contrat seul : le gateway simule déjà /api/<nom>/* avec les exemples du contrat.
import { cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { NAME, ROOT, fail, run } from './lib.mjs';

const [name] = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const contractOnly = process.argv.includes('--contract-only');
if (!name || !NAME.test(name))
  fail('Usage : npm run new:service -- <nom-en-minuscules> [--contract-only]');

const template = join(ROOT, 'templates/service');
const contract = join(ROOT, 'contracts', `${name}.openapi.yaml`);
const target = join(ROOT, 'services', name);
const fill = (file) => writeFileSync(file, readFileSync(file, 'utf8').replaceAll('__NAME__', name));

if (!existsSync(contract)) {
  cpSync(join(template, 'contract.openapi.yaml'), contract);
  fill(contract);
  console.log(`créé : contracts/${name}.openapi.yaml`);
}
if (!contractOnly) {
  if (existsSync(target)) fail(`services/${name} existe déjà.`);
  cpSync(template, target, { recursive: true, filter: (src) => !src.endsWith('.openapi.yaml') });
  const walk = (dir) =>
    readdirSync(dir).forEach((entry) => {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) walk(path);
      else fill(path);
    });
  walk(target);
  console.log(`créé : services/${name}/`);
}
run('node', ['scripts/gen.mjs']);
console.log(`
Suite (docs/api.md) :
  1. Écrire le contrat contracts/${name}.openapi.yaml, l'ouvrir en PR pour relecture.
  2. Le front peut déjà appeler /api/${name}/… (réponses simulées) : npm run dev:api + npm run dev.
  3. ${contractOnly ? `Implémenter : npm run new:service -- ${name}` : `Implémenter services/${name}/src/index.ts, puis npm run deploy.`}`);
