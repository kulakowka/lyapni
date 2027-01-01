#!/usr/bin/env node
/* Проверка слов и страницы: node tools/check-words.mjs
   Ловит то, что сломает игру: пропущенный перевод, не три запретных слова, фразу без выделенных слов,
   повторы, а ещё разные адреса в тегах и ссылки на файлы, которых нет. */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const ctx = vm.createContext({ WORDS: {} });
const errors = [], count = {};
for (const f of ['say', 'act', 'bluff', 'story']) vm.runInContext(readFileSync(join(root, 'words', f + '.js'), 'utf8'), ctx, { filename: f + '.js' });

/* У каждой колоды: разделы, сколько частей в строке и своя проверка. */
const RULES = {
  say: { parts: ['easy', 'hard'], size: [3, 3], test: p => p[2].split(', ').length !== 3 ? 'нужно три запретных слова через запятую и пробел'
    : p[2].split(', ').some(b => b.toLowerCase() === p[0].toLowerCase()) ? 'само слово среди запретных' : '' },
  act: { parts: ['easy', 'hard'], size: [2, 3], test: p => !/^[^[\]]*(\[[^[\]]+\][^[\]]*)+$/.test(p[0]) ? 'нет слов в [скобках] или скобка не закрыта' : '' },
  bluff: { parts: [''], size: [6, 6], test: p => p[2] === p[4] ? 'правда и враньё одинаковы' : '' },
  story: { parts: ['start', 'word'], size: [2, 2], test: () => '' },
};
for (const [deck, R] of Object.entries(RULES)) {
  let part = '';
  const seen = new Set();
  for (const line of ctx.WORDS[deck].split('\n').map(l => l.trim()).filter(Boolean)) {
    const err = m => errors.push(`[${deck}] ${line}: ${m}`);
    if (line[0] === '#') { part = line.slice(1); if (!R.parts.includes(part)) err('такого раздела нет'); continue; }
    if (!R.parts.includes(part)) { err('строка вне раздела'); continue; }
    const p = line.split('|'), key = p[0].replace(/[[\]]/g, '').toLowerCase();
    if (p.length < R.size[0] || p.length > R.size[1] || p.some(x => !x.trim())) { err(`частей ${p.length}, нужно ${R.size.join('–')}, без пустых`); continue; }
    if (/[а-яё]/i.test(p[0]) || !/[а-яё]/i.test(deck === 'bluff' ? p[3] : p[1])) err('русское и английское перепутаны');
    if (seen.has(part + key)) err('повтор');
    seen.add(part + key);
    const m = R.test(p); if (m) err(m);
    const name = part ? `${deck}/${part}` : deck; count[name] = (count[name] || 0) + 1;
  }
  for (const part of R.parts) if (!(count[part ? `${deck}/${part}` : deck] >= 20)) errors.push(`[${deck}] в разделе ${part || deck} меньше 20 строк: партии не хватит`);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
const site = html.match(/rel="canonical" href="(https:\/\/[^/"]+\/)"/)?.[1];
for (const [tag, want] of [['og:url', site], ['og:image', site + 'og.png'], ['twitter:image', site + 'og.png']])
  if (!html.includes(`"${tag}" content="${want}"`)) errors.push(`index.html: ${tag} не на ${site}`);
for (const [, f] of html.matchAll(/(?:src|href)="(?!https:)([^"]+)"/g)) if (!existsSync(join(root, f))) errors.push(`index.html: нет файла ${f}`);
if (!existsSync(join(root, 'og.png'))) errors.push('нет public/og.png');

console.log(Object.entries(count).map(([k, n]) => `${k}: ${n}`).join(', '));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Всё в порядке. Адрес сайта: ${site}`);
