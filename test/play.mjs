/* Играет партию целиком, от заставки до победителя, в jsdom с поддельным временем: node test/play.mjs
   Проверяет счёт, паузу, таймер, повторы слов и продолжение после перезагрузки.
   Это не настоящий браузер: звук, вёрстку и полный экран тут не проверить. */
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const shots = process.env.SHOTS; // папка, куда сложить HTML экранов
if (shots) mkdirSync(shots, { recursive: true });
// Свои скрипты вставляем в страницу, внешние шрифты выкидываем.
const html = readFileSync(join(root, 'index.html'), 'utf8').replace(/<link[^>]*>/g, '')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>${readFileSync(join(root, f), 'utf8')}</script>`);

function open(storage = {}, tag = '') {
  let now = 0, id = 0, timers = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => { throw e; });
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://game.test/', virtualConsole, beforeParse(w) {
    w.performance.now = () => now;
    w.scrollTo = () => {};
    w.setInterval = (run, every) => { timers.push({ run, every, at: now + every, id: ++id }); return id; };
    w.setTimeout = (run, wait) => { timers.push({ run, at: now + wait, id: ++id }); return id; };
    w.clearTimeout = x => { timers = timers.filter(t => t.id !== x); };
    for (const k in storage) w.localStorage.setItem(k, storage[k]);
  } });
  const { window } = dom, doc = window.document;
  const wait = ms => {
    const end = now + ms;
    for (;;) {
      const t = timers.filter(x => x.at <= end).sort((a, b) => a.at - b.at)[0];
      if (!t) break;
      now = Math.max(now, t.at);
      if (t.every) t.at += t.every; else timers = timers.filter(x => x !== t);
      t.run();
    }
    now = end;
  };
  return {
    doc, wait,
    state: () => JSON.parse(window.localStorage.getItem('lyapni.v1')),
    storage: () => Object.fromEntries(['lyapni.v1', 'lyapni.used.v1'].map(k => [k, window.localStorage.getItem(k)])),
    key: code => { wait(300); doc.body.dispatchEvent(new window.KeyboardEvent('keydown', { code, key: code, bubbles: true, cancelable: true })); },
    click: sel => { wait(300); const el = doc.querySelector(sel); assert(el, `нет кнопки ${sel}`); el.click(); },
    type: (sel, value) => { const el = doc.querySelector(sel); el.value = value; el.dispatchEvent(new window.Event('input', { bubbles: true })); },
    shot: name => { if (shots) writeFileSync(join(shots, tag + name + '.html'), '<!doctype html>' + doc.documentElement.outerHTML.replace(/<script[\s\S]*?<\/script>/g, '')); },
  };
}

function playGame({ team = false, names, turns = 1 }) {
  const p = open({}, `${team ? 'team' : 'free'}${names.split(',').length}-`), once = new Set(), cards = [];
  const first = name => !once.has(name) && once.add(name);
  const shot = name => { if (first('shot ' + name)) p.shot(name); };
  p.shot('home');
  p.key('Space');
  assert.equal(p.state()?.set.mode ?? 'free', 'free', 'режим без команд включён сразу');
  if (team) p.click('#b-mode-team');
  p.type('#people', names);
  const crew = [...p.doc.querySelectorAll('.chip')].map(c => c.textContent);
  p.shot('setup');
  if (team) {
    assert.deepEqual(crew.sort(), ['Боря', 'Влад', 'Маша', 'Маша 2', 'Оля']);
    p.type('#name0', '<b>x</b>"'); // чужая разметка в имени не должна сработать
    assert.equal(p.doc.querySelector('.team b'), null);
  }
  p.click(`#b-turns-${turns}`);
  p.key('Space');

  for (let guard = 0; p.state().screen !== 'end'; guard++) {
    assert(guard < 5000, 'партия не заканчивается');
    const { screen, g, set } = p.state(), round = g.cur?.round || set.rounds[g.r];
    if (screen !== 'play') shot(`${screen}-${round}`);
    if (!team && /intro|hand/.test(screen)) assert(!/оперник|очк|оманд|штраф/i.test(p.doc.querySelector('#app').textContent), `без команд экран ${screen} говорит о соперниках или очках`);
    if (screen === 'intro' || screen === 'reveal') p.key('Space');
    else if (screen === 'hand') { p.key(/say|act/.test(round) ? (g.n % 2 ? 'Digit2' : 'Digit1') : 'Space'); p.wait(1600); }
    else if (screen === 'play') {
      for (let i = 0; i < 40 && p.doc.querySelector('#b-ok'); i++) p.wait(100); // до 4 секунд или до звонка
      if (p.state().screen !== 'play') continue;
      const c = p.state().g.cur, n = c.items.length;
      if (n === 1) shot(`play-${round}`);
      if (n === 2 && first('pause')) {
        p.key('KeyP'); const { left } = p.state().g.cur;
        p.wait(20000); p.key('Space');
        assert(Math.abs(p.state().g.cur.left - left) < 600, 'на паузе время стоит');
      }
      cards.push([round, c.card.en]);
      assert.equal(!!p.doc.querySelector('#b-foul'), team, 'штраф есть только у команд');
      p.key(['Space', 'Space', 'KeyS', 'Space', team ? 'KeyX' : 'KeyS'][n % 5]);
    } else if (screen === 'bluff') {
      if (!g.cur.pick) { p.key(g.t % 2 ? 'Digit1' : 'Digit2'); continue; }
      shot('bluff-told');
      if (g.t % 2) { p.wait(70000); assert.equal(p.state().screen, 'bluff', 'после звонка ждём решения соперников'); }
      p.key('Digit1');
    } else if (screen === 'result') {
      if (first('late')) { p.key('Space'); assert.equal(p.state().screen, 'result', 'поздний пробел не листает итоги'); }
      p.wait(1500);
      const last = () => JSON.stringify(p.state().g.log.at(-1)), before = last(), step = team ? 3 : 2;
      for (let i = 1; i <= step; i++) { p.click('#i0'); assert.equal(last() === before, i === step, 'исправление счёта ходит по кругу'); }
      p.key('Space');
    } else assert.fail(`неожиданный экран ${screen}`);
  }
  p.shot('end');
  const { log } = p.state().g, total = t => log.reduce((s, e) => s + (e.team === t ? e.pts : 0), 0);
  const ok = e => e.items.filter(i => i.st === 'ok').length, foul = e => e.items.filter(i => i.st === 'foul').length;
  const shown = [...p.doc.querySelectorAll('.score b')].map(b => +b.textContent);
  if (team) {
    assert.equal(log.length, 5 * 2 * turns, 'все ходы сыграны');
    for (const e of log) assert.equal(e.pts, e.round === 'bluff' ? 2 : Math.max(0, ok(e) * e.mult - foul(e)), `счёт хода ${e.round}`);
    assert.deepEqual(shown, [total(0), total(1)]);
  } else {
    assert.equal(log.length, 4 * 2 * turns + [1, 1, 2][turns - 1], 'все ходы сыграны');
    assert.deepEqual(shown, [log.filter(e => e.round !== 'story').reduce((n, e) => n + ok(e), 0), log.filter(e => e.fooled).length], 'общий счёт');
    assert.equal(log.reduce((n, e) => n + foul(e), 0), 0, 'штрафов нет');
    const who = crew.length > 1 ? crew : [''];
    assert.deepEqual(log.map(e => e.who), log.map((_, i) => who[i % who.length]), 'ход идёт по кругу');
    assert.equal(p.doc.querySelectorAll('.prizes li').length, crew.length > 1 ? crew.length : 0, 'приз каждому');
  }
  const own = cards.filter(([r]) => r !== 'one').map(String);
  assert.equal(new Set(own).size, own.length, 'слова не повторяются');

  p.click('#b-again'); p.key('Space'); p.key('Digit1'); p.wait(8000); p.key('Space');
  const word = p.state().g.cur.card.en, q = open(p.storage());
  assert.match(q.doc.body.textContent, /Продолжить партию/);
  q.key('Space');
  assert(q.doc.querySelector('.pause'), 'после перезагрузки партия на паузе');
  q.key('Space');
  assert.equal(q.state().g.cur.card.en, word, 'слово то же');
  console.log(`${team ? 'Команды' : 'Без команд'}, игроки: ${names || 'без имён'}. Ходов: ${log.length}, счёт ${shown.join(':')}.`);
  return p.storage();
}

playGame({ names: 'Аня, Гена' });
playGame({ names: 'Аня, Гена, Ян', turns: 2 });
playGame({ names: 'Аня, Гена, Ян, Оля, Влад', turns: 3 });
playGame({ names: '' });
const crowd = 'Маша, Боря, Оля, Влад, Маша';
playGame({ team: true, names: crowd });
const saved = playGame({ team: true, names: crowd, turns: 2 });

// Сохранение прошлой версии, где режима ещё не было: партия на середине продолжается командами, законченная ничего не ломает.
const old = JSON.parse(saved['lyapni.v1']);
delete old.set.mode; delete old.g.n;
const q = open({ ...saved, 'lyapni.v1': JSON.stringify(old) });
q.key('Space'); q.key('Space'); q.wait(61000); q.wait(1500);
assert.match(q.doc.body.textContent, /Посчитали не так/);
q.key('Space');
assert.match(q.doc.querySelector('.scr').textContent, /Loud|Оля|Влад|Боря|Маша/);
assert.equal(q.state().set.mode, 'team');
old.g.over = true;
const done = open({ 'lyapni.v1': JSON.stringify(old) });
done.key('Space');
assert.match(done.doc.querySelector('h1').textContent, /Кто играет/);
console.log('Старые сохранения открываются.');
