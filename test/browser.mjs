/* Играет короткую партию в настоящем Chrome на разных экранах: node test/browser.mjs
   Ищет ошибки страницы и текст, который вылез за край. Снимки экранов складывает в shots/. */
import assert from 'node:assert/strict';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const home = join(dirname(fileURLToPath(import.meta.url)), '..'), root = join(home, 'public'), shots = join(home, 'shots');
mkdirSync(shots, { recursive: true });
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname, file = join(root, normalize(path === '/' ? '/index.html' : path));
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPE[extname(file)] || 'text/plain' });
  createReadStream(file).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch({ channel: 'chrome' });
const problems = [];

async function play(name, viewport, names, team = false) {
  const page = await browser.newPage({ viewport });
  page.on('pageerror', e => problems.push(`${name}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') problems.push(`${name}: ${m.text()}`); });
  await page.clock.install();
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  assert(['Dela Gothic One', 'Onest'].every(f => fonts.some(x => x.includes(f))), `шрифты не загрузились: ${fonts}`);
  await page.clock.pauseAt(Date.now() + 60_000);

  const seen = new Set();
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('lyapni.v1')));
  const press = async key => { await page.clock.runFor(300); await page.keyboard.press(key); };
  const look = async screen => { // снимок и проверка, что ничего не вылезло
    if (seen.has(screen)) return;
    seen.add(screen);
    await page.screenshot({ path: join(shots, `${name}-${String(seen.size).padStart(2, '0')}-${screen}.png`), fullPage: screen === 'home' || screen === 'end' });
    const bad = await page.evaluate(() => {
      const out = [], W = document.documentElement.clientWidth;
      for (const el of document.querySelectorAll('h1,h2,p,button,input,.big,.score span,.card,li')) {
        const r = el.getBoundingClientRect(), text = (el.textContent || el.id).trim().slice(0, 30);
        if (r.width && (r.left < -1 || r.right > W + 1)) out.push(`за краем: ${text}`);
        else if (el.scrollWidth > el.clientWidth + 2 && el.tagName !== 'INPUT' && getComputedStyle(el).display !== 'inline') out.push(`не помещается: ${text}`);
      }
      const card = document.querySelector('.card');
      if (card && card.scrollHeight > card.clientHeight + 2) out.push('карточка прокручивается');
      return out;
    });
    problems.push(...bad.map(b => `${name}, экран ${screen}: ${b}`));
  };

  await look('home');
  await press('Space');
  if (team) await page.click('#b-mode-team');
  await page.fill('#people', names);
  await look('setup');
  await page.click('#b-turns-1');
  await page.evaluate(() => document.activeElement.blur());
  await press('Space');
  for (let guard = 0, s = await state(); s.screen !== 'end'; s = await state()) {
    assert(guard++ < 400, `${name}: партия не заканчивается`);
    const { screen, g, set } = s, round = g.cur?.round || set.rounds[g.r];
    await look(screen === 'bluff' ? (g.cur.pick ? 'bluff-told' : 'bluff') : `${screen}-${round}`);
    if (screen === 'hand') { await press(/say|act/.test(round) ? (g.n % 2 ? 'Digit2' : 'Digit1') : 'Space'); await page.clock.runFor(1600); }
    else if (screen === 'play') { await page.clock.runFor(Math.min(9000, g.cur.left + 100)); if ((await state()).screen === 'play') await press(g.cur.items.length % 3 === 2 ? 'KeyS' : 'Space'); }
    else if (screen === 'bluff') await press(g.t % 2 ? 'Digit1' : 'Digit2');
    else { await page.clock.runFor(1500); await press('Space'); }
  }
  await look('end');

  // звук и полный экран включаются по нажатию
  if (name === 'laptop') {
    const sound = await page.evaluate(async () => { const a = new AudioContext(); await a.resume(); return a.state; });
    assert.equal(sound, 'running', 'звук не включается');
    await page.click('#b-full');
    await page.waitForFunction(() => document.fullscreenElement, null, { polling: 'raf', timeout: 5000 }).catch(() => problems.push('полный экран не включился'));
  }
  console.log(`${name} ${viewport.width}×${viewport.height}: экранов ${seen.size}, счёт ${(await page.locator('.score b').allTextContents()).join(':')}`);
  await page.close();
}

try {
  await Promise.all([
    play('laptop', { width: 1366, height: 768 }, 'Аня, Гена, Ян'),
    play('small', { width: 1280, height: 620 }, 'Аня, Гена'),
    play('big', { width: 1920, height: 1080 }, 'Маша, Боря, Оля, Влад', true),
    play('phone', { width: 390, height: 844 }, 'Аня, Гена, Ян, Оля, Константин'),
  ]);
} finally { await browser.close(); server.close(); }
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log('Ошибок и вылезшего текста нет.');
