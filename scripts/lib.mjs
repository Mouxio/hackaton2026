// Outils communs aux scripts du dépôt : inventaire des contrats et des services.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const NAME = /^[a-z][a-z0-9-]{1,30}$/;

export function fail(message) {
  console.error(`\u2716 ${message}`);
  process.exit(1);
}

/** Exécute une commande en affichant sa sortie ; s'arrête au premier échec. */
export function run(command, args) {
  const line = [command, ...args].join(' ');
  console.log(`> ${line}`);
  const { status } = spawnSync(line, { cwd: ROOT, stdio: 'inherit', shell: true });
  if (status !== 0) process.exit(status ?? 1);
}

/** Contrats `contracts/<nom>.openapi.yaml`. */
export function contracts() {
  return readdirSync(join(ROOT, 'contracts'))
    .filter((file) => file.endsWith('.openapi.yaml'))
    .map((file) => {
      const name = file.slice(0, -'.openapi.yaml'.length);
      if (!NAME.test(name))
        fail(`contracts/${file} : nom invalide (minuscules, chiffres, tirets).`);
      return { name, file: join(ROOT, 'contracts', file) };
    });
}

/** Services `services/<nom>/service.json` : { worker } (Worker du dossier) ou { url } (hébergé ailleurs). */
export function services() {
  const dir = join(ROOT, 'services');
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, 'service.json')))
    .map(({ name }) => {
      const where = `services/${name}/service.json`;
      if (!NAME.test(name)) fail(`services/${name} : nom invalide (minuscules, chiffres, tirets).`);
      if (!existsSync(join(ROOT, 'contracts', `${name}.openapi.yaml`))) {
        fail(
          `${where} : contrat contracts/${name}.openapi.yaml manquant (le contrat vient d'abord).`,
        );
      }
      const { worker, url } = JSON.parse(readFileSync(join(dir, name, 'service.json'), 'utf8'));
      if (Boolean(worker) === Boolean(url)) fail(`${where} : indiquer soit "worker", soit "url".`);
      if (worker) {
        const config = join(dir, name, 'wrangler.jsonc');
        if (!existsSync(config) || !readFileSync(config, 'utf8').includes(`"name": "${worker}"`)) {
          fail(`${where} : services/${name}/wrangler.jsonc doit déclarer "name": "${worker}".`);
        }
        return { name, worker, config: `services/${name}/wrangler.jsonc` };
      }
      if (!/^https:\/\/[^/]+$/.test(url)) fail(`${where} : "url" = origine HTTPS sans chemin.`);
      return { name, url };
    });
}
