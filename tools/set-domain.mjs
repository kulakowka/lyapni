#!/usr/bin/env node
/* Меняет адрес сайта во всех файлах: node tools/set-domain.mjs party.antonkulakov.com
   Текущий адрес берёт из <link rel="canonical"> в public/index.html. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const next = process.argv[2] || '';
if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(next)) { console.error('Нужен домен без https:// и слэша, например party.antonkulakov.com'); process.exit(1); }
const now = readFileSync(join(root, 'public/index.html'), 'utf8').match(/rel="canonical" href="https:\/\/([^/"]+)\/"/)[1];
for (const f of ['public/index.html', 'README.md', 'DEPLOY.md']) {
  const text = readFileSync(join(root, f), 'utf8');
  writeFileSync(join(root, f), text.replaceAll(now, next));
  console.log(`${f}: ${text.split(now).length - 1}`);
}
console.log(`${now} → ${next}`);
