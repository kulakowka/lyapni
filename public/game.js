{
/* ---------- данные ---------- */
const rows = id => WORDS[id].trim().split('\n').map(l => l.trim()).filter(Boolean);
const cut = (id, name) => { // строки одного раздела «#name»
  const out = []; let on = false;
  for (const l of rows(id)) { if (l[0] === '#') on = l === '#' + name; else if (on) out.push(l.split('|')); }
  return out;
};
const say = p => ({ en: p[0], ru: p[1], ban: p[2].split(', ') });
const act = p => ({ en: p[0].replace(/[[\]]/g, ''), key: p[0], ru: p[1], lit: p[2] || '' });
const DECK = {
  sayE: cut('say', 'easy').map(say), sayH: cut('say', 'hard').map(say),
  actE: cut('act', 'easy').map(act), actH: cut('act', 'hard').map(act),
  bluff: rows('bluff').map(l => l.split('|')).map(p => ({ en: p[0], pron: p[1], yes: p[2], ru: p[3], no: p[4], noRu: p[5] })),
  start: cut('story', 'start').map(p => ({ en: p[0], ru: p[1] })),
  word: cut('story', 'word').map(p => ({ en: p[0], ru: p[1] })),
};
const NAMES = [['Loud Potatoes','Громкие картошки'],['Brave Pickles','Храбрые огурчики'],['Sleepy Sharks','Сонные акулы'],['Fancy Pigeons','Модные голуби'],['Angry Noodles','Злая лапша'],['Spicy Penguins','Острые пингвины'],['Lost Socks','Потерянные носки'],['Lazy Ninjas','Ленивые ниндзя'],['Wet Cats','Мокрые коты'],['Flying Dumplings','Летающие пельмени'],['Polite Pirates','Вежливые пираты'],['Nervous Cactuses','Нервные кактусы'],['Dancing Bears','Танцующие медведи'],['Secret Hamsters','Секретные хомяки']];

const ROUNDS = {
  say: { name: 'Объясни', short: 'Расскажи слово по-английски, но без трёх запретных слов.', secret: true,
    steps: ['Один объясняет слова по-английски, его команда угадывает.', 'Запретные слова, русский язык и само слово говорить нельзя. Соперники следят.', 'Угадали: жмёшь пробел, сразу новое слово.'],
    free: ['Один объясняет слова по-английски, остальные угадывают.', 'Запретные слова, русский язык и само слово говорить нельзя. Проговорился: жми «Дальше».', 'Угадали: жмёшь пробел, сразу новое слово.'],
    ex: [['Слово: <b>tiger</b>. Нельзя: cat, orange, animal.'], ['«It’s big. It lives in the forest. It’s dangerous. It has black lines!»', 'Говори как умеешь. Ошибки не считаются.']] },
  act: { name: 'Покажи', short: 'Изобрази фразу молча. Остальные называют её по-английски.', secret: true,
    steps: ['Один изображает фразу. Молча: ни слов, ни звуков.', 'Команда выкрикивает варианты по-английски.', 'Засчитывай, когда прозвучали слова, выделенные жёлтым. Форма слова не важна.'],
    free: ['Один изображает фразу. Молча: ни слов, ни звуков.', 'Остальные выкрикивают варианты по-английски.', 'Засчитывай, когда прозвучали слова, выделенные жёлтым. Форма слова не важна.'],
    ex: [['Фраза: <b>put on tight jeans</b>.'], ['Прыгаешь по комнате и втягиваешь живот. Все кричат: «Dance? Jump? Put on jeans!»', 'В сложной колоде идиомы. Можно показывать их буквально.']] },
  bluff: { name: 'Соври', short: 'Расскажи, что значит странное слово. Или придумай. Остальные решают, верить ли.', secret: true,
    steps: ['Тебе достаётся странное, но настоящее английское слово.', 'Расскажи по-английски, что оно значит. Правду или враньё, решаешь ты.', 'Соперники задают вопросы по-английски и говорят: True или Lie.'],
    free: ['Тебе достаётся странное, но настоящее английское слово.', 'Расскажи по-английски, что оно значит. Правду или враньё, решаешь ты.', 'Остальные задают вопросы по-английски и решают: True или Lie.'],
    freeEx: 'Это враньё: aglet — кончик шнурка. Но если поверили, врать по-английски ты уже умеешь.',
    ex: [['«<b>Aglet</b> is a baby eagle that can’t fly yet.»'], ['«Really? Is it big? What does it eat?»', 'Это враньё: aglet — кончик шнурка. Поверили? 2 очка твоей команде. Не поверили? 2 очка им.']] },
  story: { name: 'Сочини', short: 'Сочините по очереди безумную историю с заданными словами.', secret: false,
    steps: ['Экран видят все. Сверху первая фраза истории.', 'Команда продолжает по кругу: один человек, одно предложение по-английски, одно слово с экрана.', 'Слово прозвучало: жмёшь пробел, дальше говорит следующий.'],
    free: ['Экран видят все. Сверху первая фраза истории.', 'Продолжаете по кругу, вдвоём просто по очереди: одно предложение по-английски, одно слово с экрана.', 'Слово прозвучало: жмёшь пробел, дальше говорит следующий.'],
    ex: [['«My neighbor is definitely a vampire.» Слово: <b>garlic</b>.'], ['«Every morning he buys garlic… for his enemies!»', 'Чем глупее история, тем лучше.']] },
  one: { name: 'Одно слово', short: 'Финал: слова этого вечера возвращаются, но подсказка теперь из одного слова.', secret: true,
    steps: ['Возвращаются слова из раунда «Объясни». Все их уже слышали.', 'Подсказка: ровно одно английское слово. Без жестов и звуков.', 'Каждое угаданное слово даёт 2 очка, так что обогнать можно кого угодно.'],
    free: ['Возвращаются слова из раунда «Объясни». Все их уже слышали.', 'Подсказка: ровно одно английское слово. Без жестов и звуков.', 'Не угадали? Жми «Дальше»: слово ещё вернётся.'],
    ex: [['Слово: <b>garlic</b>.'], ['«Vampire!» — «Garlic!»', 'Если слов вечера не хватит, игра добавит новые простые.']] },
};
const ORDER = ['say', 'act', 'bluff', 'story', 'one'];

/* ---------- состояние ---------- */
const KEY = 'lyapni.v1', USED = 'lyapni.used.v1';
const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const plural = (n, a, b, c) => { const d = Math.abs(n) % 100, e = d % 10; return d > 10 && d < 20 ? c : e === 1 ? a : e > 1 && e < 5 ? b : c; };
const words = n => n + ' ' + plural(n, 'слово', 'слова', 'слов');
const pts = n => n + ' ' + plural(n, 'очко', 'очка', 'очков');

const fresh = () => {
  const [a, b] = shuffle(NAMES);
  return { screen: 'home', g: null, set: { teams: [{ name: a[0], ru: a[1] }, { name: b[0], ru: b[1] }], people: '', side: {}, mode: 'free', turns: 2, time: 60, rounds: [...ORDER], sound: true } };
};
let S, used, paused = false, countTimer = 0, lastHit = 0;
const g = () => S.g;
const cur = () => S.g.cur;
const save = () => store(KEY, S);

const people = () => { // имена без повторов: вторая Маша станет «Маша 2»
  const n = {}, out = [];
  for (const raw of S.set.people.split(/[,;\n]/)) { const p = raw.trim().slice(0, 24); if (!p) continue; n[p] = (n[p] || 0) + 1; out.push(n[p] > 1 ? p + ' ' + n[p] : p); }
  return out.slice(0, 24);
};
const seatPeople = () => {
  const old = S.set.side, now = {}, c = [0, 0], list = people();
  for (const p of list) if (p in old) { now[p] = old[p]; c[old[p]]++; }
  for (const p of list) if (!(p in now)) { const t = c[0] <= c[1] ? 0 : 1; now[p] = t; c[t]++; }
  S.set.side = now;
};
const free = () => S.set.mode === 'free'; // без команд: счёт общий, соперников нет
const squad = t => people().filter(p => S.set.side[p] === t);

/* колоды: слово не повторяется, пока не кончились остальные */
const draw = kind => {
  const all = DECK[kind]; used[kind] ||= [];
  let left = all.filter(c => !used[kind].includes(c.en));
  if (!left.length) { used[kind] = used[kind].slice(-Math.floor(all.length / 3)); left = all.filter(c => !used[kind].includes(c.en)); }
  const c = left[rnd(left.length)];
  used[kind].push(c.en); store(USED, used);
  return c;
};
const leftShare = () => { let a = 0, u = 0; for (const k in DECK) { a += DECK[k].length; u += (used[k] || []).length; } return [a - u, a]; };

/* ---------- партия ---------- */
const score = t => g().log.reduce((s, e) => s + (e.team === t ? e.pts : 0), 0);
const okCount = e => e.items.filter(i => i.st === 'ok').length;
const guessed = () => g().log.reduce((s, e) => s + (e.round === 'story' ? 0 : okCount(e)), 0);
const lies = () => g().log.filter(e => e.round === 'bluff' && e.fooled).length;
const total = e => Math.max(0, e.items.reduce((s, i) => s + (i.st === 'ok' ? e.mult : i.st === 'foul' ? -1 : 0), 0));
const roundKey = () => S.set.rounds[g().r];

// Сколько ходов в раунде. Без команд историю сочиняют все сразу, поэтому ходов в ней меньше.
const turnsIn = r => free() && r === 'story' ? [1, 1, 2][S.set.turns - 1] : S.set.turns * 2;

const newGame = () => {
  S.g = { n: 0, r: 0, t: 0, log: [], rot: [0, 0], pool: [], cur: null, over: false };
  S.screen = 'intro';
};
const nextTurn = () => { // готовит рассадку следующего хода
  const G = g(), all = people(), team = free() ? G.n % 2 : (G.t + G.r) % 2; // без команд это только цвет хода
  const sq = free() ? (all.length > 1 ? all : []) : squad(team);
  const who = sq.length ? sq[(free() ? G.n : G.rot[team]) % sq.length] : '';
  G.n++; G.rot[team]++;
  G.cur = { team, round: roundKey(), who, mult: 1, left: S.set.time * 1000, items: [], card: null, pick: null, rang: false };
  S.screen = 'hand';
};
const takeCard = () => {
  const c = cur();
  if (c.round === 'say') return draw(c.mult === 2 ? 'sayH' : 'sayE');
  if (c.round === 'act') return draw(c.mult === 2 ? 'actH' : 'actE');
  if (c.round === 'story') return draw('word');
  const i = g().pool.findIndex(p => !c.items.some(x => x.en === p.en)); // финал: слова вечера
  return i >= 0 ? g().pool.splice(i, 1)[0] : draw('sayE');
};
const begin = mult => {
  const c = cur();
  c.mult = c.round === 'one' && !free() ? 2 : mult;
  S.screen = 'count'; c.count = 3; render(); beep(440, .09);
  const step = () => {
    if (S.screen !== 'count' || !g() || cur() !== c) return;
    if (--c.count) { render(); beep(440, .09); countTimer = setTimeout(step, 750); return; }
    beep(880, .25);
    if (c.round === 'bluff') { c.card = draw('bluff'); S.screen = 'bluff'; }
    else { if (c.round === 'story') c.start = draw('start'); c.card = takeCard(); S.screen = 'play'; }
    last = performance.now(); save(); render();
  };
  clearTimeout(countTimer); countTimer = setTimeout(step, 750);
};
const mark = st => {
  const c = cur();
  if (S.screen !== 'play' || !c.card || paused) return;
  c.items.push({ ...c.card, st });
  if (c.round === 'one' && st !== 'ok') g().pool.push(c.card);
  c.card = takeCard();
  st === 'ok' ? (beep(660, .08), beep(990, .14, .08)) : st === 'foul' ? beep(130, .35, 0, 'sawtooth') : beep(300, .07);
  save(); render();
};
const finish = () => {
  const c = cur(), G = g();
  paused = false;
  if (c.card) { c.items.push({ ...c.card, st: 'skip' }); if (c.round === 'one') G.pool.push(c.card); c.card = null; }
  const e = { team: c.team, by: c.team, round: c.round, mult: c.mult, items: c.items, who: c.who, start: c.start || null };
  e.pts = free() ? 0 : total(e); G.log.push(e);
  if (c.round === 'say') G.pool = shuffle([...G.pool, ...c.items.map(({ en, ru, ban }) => ({ en, ru, ban }))]);
  lastHit = performance.now() + 1200; // чтобы пробел, нажатый на последней секунде, не пролистнул итоги
  buzz(); S.screen = 'result'; save(); render();
};
const verdict = believed => {
  const c = cur(), truth = c.pick === 'yes', right = believed === truth;
  g().log.push({ team: right ? 1 - c.team : c.team, by: c.team, round: 'bluff', pts: free() ? 0 : 2, fooled: !right, truth, who: c.who, items: [], card: c.card });
  right ? beep(220, .3, 0, 'sawtooth') : (beep(660, .1), beep(880, .1, .1), beep(1100, .2, .2));
  S.screen = 'reveal'; save(); render();
};
const forward = () => {
  const G = g(); G.cur = null;
  if (++G.t < turnsIn(roundKey())) nextTurn();
  else { G.t = 0; if (++G.r < S.set.rounds.length) S.screen = 'intro'; else { G.over = true; S.screen = 'end'; fanfare(); } }
  save(); render();
};

/* ---------- время и звук ---------- */
let last = performance.now(), tickSec = 99, saved = 0;
const running = () => !paused && g() && g().cur && (S.screen === 'play' || (S.screen === 'bluff' && cur().pick));
setInterval(() => {
  const now = performance.now(), dt = Math.min(now - last, 1500); last = now;
  if (!running()) return;
  const c = cur(); c.left = Math.max(0, c.left - dt); showTime();
  const s = Math.ceil(c.left / 1000);
  if (s <= 10 && s > 0 && s !== tickSec) { tickSec = s; beep(s <= 3 ? 900 : 600, .05); }
  if (now - saved > 2000) { saved = now; save(); }
  if (c.left <= 0) { if (S.screen === 'play') finish(); else if (!c.rang) { c.rang = true; buzz(); render(); } }
}, 100);
const showTime = () => {
  const c = cur(), n = document.getElementById('clock'), b = document.getElementById('tbar'), s = Math.ceil(c.left / 1000);
  if (n) { n.textContent = s; n.classList.toggle('hot', s <= 10); }
  if (b) b.style.width = c.left / S.set.time / 10 + '%';
};
document.addEventListener('visibilitychange', () => { if (document.hidden && running()) { paused = true; render(); } });

let ac;
const beep = (f, len, at = 0, type = 'triangle') => {
  if (!S.set.sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.();
    const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.value = f; v.gain.setValueAtTime(.22, t); v.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(v).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch {}
};
const buzz = () => { beep(196, .7, 0, 'square'); beep(147, .7, .05, 'sawtooth'); };
const fanfare = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, .28, i * .15));
const canSpeak = () => { try { const v = speechSynthesis.getVoices(); return v.some(x => /^en/i.test(x.lang)); } catch { return false; } };
const speak = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.voice = speechSynthesis.getVoices().find(x => /^en[-_]US/i.test(x.lang)) || speechSynthesis.getVoices().find(x => /^en/i.test(x.lang)) || null; u.rate = .85; speechSynthesis.speak(u); } catch {} };

/* ---------- рисунки ---------- */
let uid = 0;
const blobPath = r => {
  const n = r.length, p = r.map((d, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return [100 + Math.cos(a) * d, 96 + Math.sin(a) * d]; });
  const m = (a, b) => ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1);
  return 'M' + m(p[n - 1], p[0]) + p.map((q, i) => 'Q' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ' + m(q, p[(i + 1) % n])).join('') + 'Z';
};
const SHAPE = [
  { d: blobPath([86, 92, 80, 98, 82, 94, 86, 92, 80, 96, 84]), drips: [[48, 150, 20, 42], [82, 160, 26, 34], [132, 150, 20, 50]], dots: [[14, 40, 8], [186, 30, 11], [194, 58, 5]], c: ['#f02f78', '#a80b47'], out: '#a80b47' },
  { d: blobPath([116, 64, 108, 66, 112, 62, 104, 68, 114, 66, 104, 62, 112, 66, 106, 64]), drips: [[62, 150, 18, 30], [118, 148, 24, 48]], dots: [[8, 64, 7], [20, 22, 11], [190, 24, 8]], c: ['#3a6bff', '#1233a0'], out: '#1233a0' },
];
const MOUTH = {
  happy: '<path d="M68 118q32 34 64 0q-4 40-32 40t-32-40z" fill="#1d1136"/><path d="M80 144q20-14 40 0q-8 14-20 14t-20-14z" fill="#ff9db8"/>',
  shout: '<ellipse cx="100" cy="134" rx="24" ry="28" fill="#1d1136"/><path d="M82 148q18-14 36 0q-6 14-18 14t-18-14z" fill="#ff9db8"/><path d="M84 114h32v7q-16 6-32 0z" fill="#fff"/>',
  sly: '<path d="M72 126q30 22 58-6" fill="none" stroke="#1d1136" stroke-width="8" stroke-linecap="round"/>',
  hmm: '<path d="M78 132q12-10 22 0t22 0" fill="none" stroke="#1d1136" stroke-width="8" stroke-linecap="round"/>',
  sad: '<path d="M74 138q26-24 52 0" fill="none" stroke="#1d1136" stroke-width="8" stroke-linecap="round"/>',
};
const blot = (t, mood = 'happy', lx = 0, ly = 0) => { // клякса 200×200: тень снизу справа, блик сверху слева
  const s = SHAPE[t], id = 'c' + ++uid;
  const body = `<path d="${s.d}"/>` + s.drips.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}"/>`).join('');
  return `<clipPath id="${id}">${body}</clipPath><g fill="${s.c[1]}">${body}</g><g clip-path="url(#${id})"><g fill="${s.c[0]}" transform="translate(-11 -9)">${body}</g><ellipse cx="58" cy="42" rx="17" ry="8" fill="#fff" opacity=".5" transform="rotate(-36 58 42)"/></g>
  <g fill="${s.c[0]}">${s.dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <ellipse cx="74" cy="84" rx="20" ry="24" fill="#fff"/><ellipse cx="126" cy="84" rx="20" ry="24" fill="#fff"/>
  <circle cx="${75 + lx}" cy="${87 + ly}" r="10" fill="#1d1136"/><circle cx="${125 + lx}" cy="${87 + ly}" r="10" fill="#1d1136"/><circle cx="${71 + lx}" cy="${83 + ly}" r="3.5" fill="#fff"/><circle cx="${121 + lx}" cy="${83 + ly}" r="3.5" fill="#fff"/>${MOUTH[mood]}`;
};
const at = (x, y, k, inner, cls = '') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}">${inner}</g></g>`;
const txt = (x, y, s, size, fill = '#1d1136', font = 'Dela Gothic One,Arial Black,sans-serif') => `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="middle">${esc(s)}</text>`;
const face = (t, mood) => `<svg viewBox="-6 -24 212 236" aria-hidden="true">${blot(t, mood)}</svg>`;

const poster = () => `<svg viewBox="0 0 640 500" role="img" aria-label="Две кляксы играют: одна кричит «It’s a big cat, but angry!», другая отвечает «My boss?!»">
  <ellipse cx="170" cy="462" rx="150" ry="22" fill="#e5a800"/><ellipse cx="490" cy="462" rx="130" ry="20" fill="#e5a800"/>
  <path d="M30 22h300q26 0 26 26v88q0 26-26 26h-96l-40 44 2-44H30q-26 0-26-26V48q0-26 26-26z" fill="#fff"/>
  ${txt(180, 82, 'It’s a big cat,', 32)}${txt(180, 124, 'but angry!', 32)}
  <path d="M430 96h170q26 0 26 26v46q0 26-26 26h-66l-22 38-12-38h-70q-26 0-26-26v-46q0-26 26-26z" fill="#1d1136"/>
  ${txt(515, 157, 'My boss?!', 30, '#fff')}
  ${at(22, 196, 1.36, blot(0, 'shout', 5, -1), 'wob')}${at(376, 236, 1.14, blot(1, 'happy', -5, -2))}
  <g transform="rotate(-8 330 400)"><rect x="262" y="350" width="136" height="92" rx="14" fill="#fff"/><rect x="262" y="350" width="136" height="92" rx="14" fill="none" stroke="#1d1136" stroke-width="5"/>${txt(330, 395, 'tiger', 30)}${txt(330, 424, 'тигр', 19, '#1d1136', 'Onest,Arial,sans-serif')}</g></svg>`;

const laptopSide = x => `<path d="M${x - 62} 196l26-118" stroke="#1d1136" stroke-width="13" stroke-linecap="round"/><path d="M${x - 52} 190l23-104" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${x - 62} 200h128" stroke="#1d1136" stroke-width="15" stroke-linecap="round"/>`;
const seat = (round, t) => { // кто где сидит; экран смотрит вправо, на объясняющего
  const o = 1 - t, lab = (x, s) => txt(x, 256, s, 24, '#fff', 'Onest,Arial,sans-serif').replace('<text', '<text font-weight="800"');
  const table = (x, w) => `<rect x="${x}" y="207" width="${w}" height="16" rx="8" fill="#1d1136" opacity=".55"/>`;
  const halo = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  const two = people().length === 2;
  if (free() && round !== 'story') return `<svg viewBox="${two ? '130 32 620 236' : '0 32 740 236'}" role="img" aria-label="Угадывающие сидят за крышкой ноутбука и не видят экран">
    ${table(330, 200)}${laptopSide(424)}
    ${two ? '' : halo(92, 128, 88) + at(22, 56, .7, blot(t, 'hmm', 6))}${halo(244, 132, 78)}${at(182, 68, .62, blot(o, 'shout', 6))}
    ${halo(636, 128, 92)}${at(562, 54, .74, blot(t, round === 'bluff' ? 'sly' : 'shout', -6, 2))}
    ${lab(two ? 244 : 168, round === 'bluff' ? 'Верят или нет' : two ? 'Угадывает' : 'Угадывают')}${lab(636, round === 'bluff' ? 'Рассказывает' : round === 'act' ? 'Показывает' : 'Объясняет')}</svg>`;
  if (round === 'story') return `<svg viewBox="0 32 900 236" role="img" aria-label="Экран видят все">
    <rect x="372" y="66" width="156" height="108" rx="12" fill="#1d1136"/><rect x="383" y="77" width="134" height="86" rx="5" fill="#ffc81a"/>${txt(450, 130, 'garlic', 27)}<path d="M350 182h200l16 20H334z" fill="#1d1136"/>${table(300, 300)}
    ${halo(110, 128, 92)}${at(36, 54, .74, blot(t, 'shout', 6))}${free() && two ? '' : halo(250, 132, 76) + at(190, 70, .6, blot(t, 'happy', 6))}${halo(790, 128, 92)}${at(716, 54, .74, blot(o, 'happy', -6))}
    ${free() ? lab(450, 'Сочиняете по кругу') : lab(180, 'Сочиняют по кругу') + lab(790, 'Слушают')}</svg>`;
  const guess = round === 'bluff' ? o : t, side = round === 'bluff' ? t : o;
  return `<svg viewBox="0 32 900 236" role="img" aria-label="Угадывающие сидят за крышкой ноутбука и не видят экран">
    ${table(330, 200)}${laptopSide(424)}
    ${halo(92, 128, 88)}${at(22, 56, .7, blot(guess, 'hmm', 6))}${halo(244, 132, 78)}${at(182, 68, .62, blot(guess, 'shout', 6))}
    ${halo(620, 128, 92)}${at(546, 54, .74, blot(t, round === 'bluff' ? 'sly' : 'shout', -6, 2))}${halo(800, 130, 82)}${at(734, 64, .66, blot(side, 'sly', -6, 2))}
    ${lab(168, round === 'bluff' ? 'Верят или нет' : 'Угадывают')}${lab(620, round === 'bluff' ? 'Рассказывает' : round === 'act' ? 'Показывает' : 'Объясняет')}${lab(800, round === 'bluff' ? 'Помогают' : 'Судят')}</svg>`;
};
const SIGN = {
  ok: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#1d1136"/><path d="M11 21l6 7 12-15" fill="none" stroke="#ffc81a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  skip: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#8d80a6" stroke-width="4"/><path d="M12 20h16" stroke="#8d80a6" stroke-width="5" stroke-linecap="round"/></svg>',
  foul: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#dd1460"/><path d="M13 13l14 14M27 13L13 27" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
};
const EAR = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 10h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M20 9q4 5 0 10M23 5q7 9 0 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

/* ---------- экраны ---------- */
const btn = (act, label, key = '', cls = '', hint = '') => `<button class="btn ${cls}" id="b-${act.replace(/\W+/g, '-')}" data-act="${act}" data-key="${key}">${label}${hint ? `<kbd>${hint}</kbd>` : ''}</button>`;
const ear = en => canSpeak() ? `<button class="ear" data-act="speak" data-say="${esc(en)}" aria-label="Послушать: ${esc(en)}">${EAR}</button>` : '';
const tName = t => esc(S.set.teams[t].name);
const tools = () => `<div class="tools"><button class="ico" id="b-sound" data-act="sound" data-key="KeyM">Звук: ${S.set.sound ? 'да' : 'нет'}</button><button class="ico wide" id="b-full" data-act="full" data-key="KeyF">Во весь экран</button>${S.g ? '<button class="ico" id="b-home" data-act="home">В меню</button>' : ''}</div>`;
const scoreBar = () => free() ? `<div class="score one"><div><b>${guessed()}</b><span>угадали вместе</span></div><div><b>${lies()}</b><span>${plural(lies(), 'раз', 'раза', 'раз')} обманулись</span></div></div>` : `<div class="score"><div class="t0"><b>${score(0)}</b><span>${tName(0)}</span></div><div class="t1"><b>${score(1)}</b><span>${tName(1)}</span></div></div>`;
const where = () => `<b>Раунд ${g().r + 1} из ${S.set.rounds.length}</b>`;
const clock = () => { const s = Math.ceil(cur().left / 1000); return `<div class="clock ${s <= 10 ? 'hot' : ''}" id="clock" role="timer">${s}</div>`; };
const tbar = () => `<div class="time"><i id="tbar" style="width:${cur().left / S.set.time / 10}%"></i></div>`;
const longest = s => Math.max(...s.split(/\s+/).map(w => w.length), Math.ceil(s.length * .62));
const keyed = s => esc(s).replace(/\[/g, '<mark>').replace(/\]/g, '</mark>');
const minutes = () => Math.max(5, Math.round(S.set.rounds.reduce((s, r) => s + turnsIn(r), 0) * (S.set.time / 60 + 1) / 5) * 5);

const V = {
  home: () => `<section class="scr"><div class="wrap bar"><span></span>${tools()}</div>
    <div class="wrap home"><div><h1>Ляпни <span class="nb">по-английски</span></h1>
      <p class="lead">Игра для компании от двух человек. Один объясняет, изображает или врёт по-английски, остальные угадывают. Ошибаться можно, молчать нельзя.</p>
      <div class="row">${S.g && !S.g.over ? btn('resume', 'Продолжить партию', 'Space Enter', 'huge', 'Пробел') + btn('setup', S.ask ? 'Точно? Счёт сбросится' : 'Новая игра', '', 'alt') : btn('setup', 'Играть', 'Space Enter', 'huge', 'Пробел')}</div></div>
      ${poster()}</div>
    <div class="band"><div class="wrap"><h2>Пять раундов</h2><ol class="rounds">${ORDER.map(r => `<li><b>${ROUNDS[r].name}</b>${ROUNDS[r].short}</li>`).join('')}</ol>
      <footer>Сделал <a href="https://antonkulakov.com">Антон Кулаков</a> · <a href="https://www.youtube.com/@antonkulakovcom">YouTube</a> · <a href="https://t.me/antonkulakovcom">Telegram</a> · <a href="https://github.com/kulakowka/lyapni">GitHub</a> · потренироваться одному: <a href="https://english.antonkulakov.com">english_typing</a></footer></div></div></section>`,

  setup: () => { const s = S.set, [l, a] = leftShare();
    const seg = (act, v, list) => `<div class="seg">${list.map(([x, n]) => `<button id="b-${act}-${x}" data-act="${act}" data-v="${x}" aria-pressed="${Array.isArray(v) ? v.includes(x) : v === x}">${n}</button>`).join('')}</div>`;
    return `<section class="scr"><div class="wrap setup"><div class="bar"><h1>${free() ? 'Кто играет?' : 'Кто против кого?'}</h1>${tools()}</div>
    ${seg('mode', s.mode, [['free', 'Без команд, от двух человек'], ['team', 'Две команды, от четырёх']])}
    ${free() ? `<div class="panel"><label for="people">Имена через запятую. Можно не писать, тогда очередь держите сами</label><input id="people" autocomplete="off" placeholder="Маша, Боря, Оля" value="${esc(s.people)}"><div class="chips" id="crew">${crew()}</div></div>` : `<div class="teams">${[0, 1].map(t => `<div class="team t${t}">${face(t, t ? 'sly' : 'happy')}<div><label class="sr" for="name${t}">Название команды ${t + 1}</label><input id="name${t}" data-name="${t}" maxlength="26" autocomplete="off" value="${tName(t)}"></div><div class="ru"><span id="ru${t}">${esc(s.teams[t].ru)}</span><button class="link" data-act="dice" data-v="${t}">Другое имя</button></div><div class="chips" id="chips${t}">${chips(t)}</div></div>`).join('')}</div>
    <div class="panel"><label for="people">Имена игроков через запятую. Можно не писать, тогда очередь держите сами</label><input id="people" autocomplete="off" placeholder="Маша, Боря, Оля, Влад" value="${esc(s.people)}">
      <div class="row"><button class="btn alt" id="b-mix" data-act="mix">Перемешать команды</button><span class="note">Нажми на имя, чтобы перевести человека в другую команду.</span></div></div>`}
    <div class="panel opts"><div><span class="lab">Длина</span>${seg('turns', s.turns, [[1, 'Короткая'], [2, 'Обычная'], [3, 'Длинная']])}</div>
      <div><span class="lab">Секунд на ход</span>${seg('time', s.time, [[45, '45'], [60, '60'], [90, '90']])}</div>
      <div><span class="lab">Раунды</span>${seg('round', s.rounds, ORDER.map(r => [r, ROUNDS[r].name]))}</div></div>
    <div class="row">${btn('start', 'Поехали', 'Space Enter', 'huge', 'Пробел')}<span>Примерно ${minutes()} минут. Новых заданий осталось: ${l} из ${a}.${l < a ? ' <button class="link" data-act="reset">Начать колоды заново</button>' : ''}</span></div></div></section>`; },

  intro: () => { const k = roundKey(), R = ROUNDS[k]; return `<section class="scr">${scoreBar()}<div class="wrap bar">${where()}${tools()}</div>
    <div class="wrap mid"><h1>${R.name}</h1><div class="two"><ol class="steps">${(free() ? R.free : R.steps).map((s, i) => `<li><i>${i + 1}</i><span>${s}</span></li>`).join('')}</ol>
    <div class="say"><p>${R.ex[0][0]}</p><p>${R.ex[1][0]}</p><p><em>${free() && R.freeEx || R.ex[1][1]}</em></p></div></div>
    <div class="row">${btn('hand', 'Понятно, играем', 'Space Enter', 'huge', 'Пробел')}</div></div></section>`; },

  hand: () => { const c = cur(), R = c.round, o = 1 - c.team, verb = { say: 'Объясняет', act: 'Показывает', bluff: 'Рассказывает', story: 'Начинает', one: 'Объясняет' }[R];
    const who = c.who ? `${verb} ${esc(c.who)}` : `${verb} ${free() ? 'следующий по кругу' : 'кто-то новый'}`;
    const text = free() ? (R === 'story' ? 'Поверните экран ко всем. Сочиняете вместе: по одному предложению, потом говорит следующий.'
      : `Экран к тому, кто ${{ act: 'показывает', bluff: 'рассказывает' }[R] || 'объясняет'}. ${people().length === 2 ? 'Второй садится напротив и не подглядывает.' : 'Остальные садятся напротив и не подглядывают.'}${R === 'bluff' ? ' Потом решают, правда это или враньё.' : ''}`)
      : R === 'story' ? `Поверните экран ко всем. <b>${tName(c.team)}</b> сочиняют по кругу, <b>${tName(o)}</b> слушают и следят, чтобы слово прозвучало.`
      : R === 'bluff' ? `Экран к рассказчику. <b>${tName(o)}</b> садятся напротив и не подглядывают: им решать, правда это или враньё.`
      : `Экран к тому, кто ${R === 'act' ? 'показывает' : 'объясняет'}. Его команда садится напротив и не подглядывает. <b>${tName(o)}</b> рядом, судят.`;
    return `<section class="scr t${c.team}">${scoreBar()}<div class="wrap bar">${where()}<b>${ROUNDS[R].name}${free() ? '' : ': ' + tName(c.team)}</b>${tools()}</div>
    <div class="wrap mid"><div><h1>${who}</h1><p class="sub" style="margin-top:12px">${text}</p></div><div class="seat">${seat(R, c.team)}</div>
    <div class="row">${R === 'say' || R === 'act' ? btn('go:1', `<span>${R === 'say' ? 'Слова попроще' : 'Простые действия'}${free() ? '' : '<small>1 очко за каждое</small>'}</span>`, 'Digit1 Numpad1', 'sun', '1') + btn('go:2', `<span>${R === 'say' ? 'Слова посложнее' : 'Идиомы'}${free() ? '' : '<small>2 очка за каждое</small>'}</span>`, 'Digit2 Numpad2', 'alt', '2') : btn('go:1', 'Все сели, начинаем', 'Space Enter', 'sun huge', 'Пробел')}</div></div></section>`; },

  count: () => `<section class="scr t${cur().team}"><div class="count"><p class="sub" style="font-size:clamp(22px,3vw,36px);font-weight:800">${cur().round === 'story' ? 'Приготовились' : 'Напротив не подглядывают'}</p><div class="big">${cur().count}</div></div></section>`,

  play: () => { const c = cur(), k = c.card, R = c.round, ok = c.items.filter(i => i.st === 'ok');
    const card = R === 'story' ? `<p class="ru">${esc(c.start.en)}</p><p class="lit">${esc(c.start.ru)}</p><div class="big" style="--n:${longest(k.en) + 3}">${esc(k.en)}</div><p class="lit">${esc(k.ru)}</p>${ok.length ? `<div class="used">${ok.slice(-9).map(i => `<span>${esc(i.en)}</span>`).join('')}</div>` : '<p class="help">Одно предложение с этим словом, потом говорит следующий.</p>'}`
      : R === 'act' ? `<div class="big" style="--n:${longest(k.en)}">${keyed(k.key)}</div><p class="ru">${esc(k.ru)}</p>${k.lit && k.lit !== k.ru ? `<p class="lit">Буквально: ${esc(k.lit)}</p>` : ''}<p class="help">Молча. Засчитывай, когда назвали слова, выделенные жёлтым.</p>`
      : R === 'one' ? `<div class="big" style="--n:${longest(k.en)}">${esc(k.en)}</div><p class="ru">${esc(k.ru)}</p><p class="help">Одно английское слово. Без жестов.</p>`
      : `<div class="big" style="--n:${longest(k.en)}">${esc(k.en)}</div><p class="ru">${esc(k.ru)}</p><div class="ban"><span>Нельзя:</span>${k.ban.map(b => `<s>${esc(b)}</s>`).join('')}</div><p class="help">Не знаешь, с чего начать? <b>It’s a thing that…</b> / <b>It’s a person who…</b> / <b>You need it when…</b> / <b>The opposite of…</b></p>`;
    return `<section class="scr t${c.team}">${tbar()}<div class="wrap top"><div class="who">${ROUNDS[R].name}<br>${c.who && R !== 'story' ? esc(c.who) : free() ? 'Все вместе' : tName(c.team)}</div>${clock()}<button class="ico" id="b-pause" data-act="pause" data-key="KeyP Escape">Пауза</button></div>
    <div class="wrap" style="flex:1;display:flex"><div class="card">${card}</div></div>
    <div class="wrap keys ${free() ? 'kf' : ''}">${btn('ok', R === 'story' ? 'Слово прозвучало' : 'Угадали', 'Space Enter ArrowRight', 'sun', 'Пробел')}${btn('skip', 'Дальше', 'KeyS ArrowDown', 'alt', 'S')}${free() ? '' : btn('foul', '<span>Штраф<small>минус 1</small></span>', 'KeyX Backspace', '', 'X')}</div></section>`; },

  bluff: () => { const c = cur(), k = c.card; const head = `<div class="wrap top"><div class="who">Соври<br>${c.who ? esc(c.who) : free() ? 'Рассказчик' : tName(c.team)}</div>${clock()}<button class="ico" id="b-pause" data-act="pause" data-key="KeyP Escape">Пауза</button></div>`;
    const word = `<div class="big" style="--n:${longest(k.en) + 2}">${esc(k.en)}</div><p class="lit">Читается примерно так: ${esc(k.pron)}</p>`;
    return `<section class="scr t${c.team}">${tbar()}${head}<div class="wrap" style="flex:1;display:flex;padding-bottom:${c.pick ? 0 : 20}px"><div class="card">${word}${c.pick
      ? `<p class="read">${esc(c.pick === 'yes' ? k.yes : k.no)}</p><p class="help">${c.rang ? `<b>Время вышло.</b> ${free() ? 'Пора решать: True или Lie.' : 'Пусть соперники решают.'}` : `${c.pick === 'yes' ? `Это правда, но пусть ${free() ? 'все' : 'соперники'} сомневаются.` : 'Это враньё, не выдай себя.'} Расскажи вслух, ответь на вопросы. Начни так: <b>This word means…</b>`}</p>`
      : `<p class="help">Что расскажешь? Можно прочитать как есть, можно своими словами.</p><div class="tell"><button data-act="pick:yes" data-key="Digit1 Numpad1"><h3>Правду</h3><p>${esc(k.yes)}</p><p>${esc(k.ru)}</p></button><button data-act="pick:no" data-key="Digit2 Numpad2"><h3>Враньё</h3><p>${esc(k.no)}</p><p>${esc(k.noRu)}</p></button></div>`}</div></div>
      ${c.pick ? `<div class="wrap keys k2">${btn('vote:1', free() ? 'Мне верят' : 'Соперники верят', 'Digit1 Numpad1', 'sun', '1')}${btn('vote:0', free() ? 'Мне не верят' : 'Соперники не верят', 'Digit2 Numpad2', 'alt', '2')}</div>` : ''}</section>`; },

  reveal: () => { const e = g().log.at(-1), k = e.card; return `<section class="scr">${scoreBar()}<div class="wrap bar">${where()}<b>Поверните ноутбук ко всем</b>${tools()}</div>
    <div class="wrap mid"><div><h1>${e.truth ? 'Это была правда!' : 'Это было враньё!'}</h1><p class="sub" style="margin-top:10px">${free() ? freeVerdict(e) : `${e.fooled ? 'Соперники попались.' : 'Соперников не провести.'} ${pts(2)} получают <b>${tName(e.team)}</b>.`}</p></div>
    <div class="say"><div class="row"><div class="big" style="font-size:clamp(32px,4.4vw,60px)">${esc(k.en)}</div>${ear(k.en)}</div><p style="font-size:1.25em;font-weight:800;margin-top:10px">${esc(k.yes)}</p><p><em>${esc(k.ru)}</em></p>${e.truth ? '' : `<p>А наврали так: ${esc(k.no)}</p>`}</div>
    <div class="row">${btn('next', nextLabel(), 'Space Enter', 'huge', 'Пробел')}</div></div></section>`; },

  result: () => { const e = g().log.at(-1), n = e.items.filter(i => i.st === 'ok').length, T = free() ? { ok: 'да', skip: 'нет', foul: 'нет' } : { ok: '+' + e.mult, skip: '0', foul: '−1' };
    return `<section class="scr">${scoreBar()}<div class="wrap bar">${where()}<b>Поверните ноутбук ко всем</b>${tools()}</div>
    <div class="wrap mid"><div><h1>${free() ? freeResult(e, n) : e.pts ? '+' + pts(e.pts) : 'Ноль очков, зато смело'}</h1><p class="sub" style="margin-top:8px">${free() ? '' : tName(e.team) + '. '}Посчитали не так? Нажми на слово, чтобы исправить.</p></div>
    <div class="list">${e.items.map((i, x) => `<div class="item"><button id="i${x}" data-act="flip" data-v="${x}" aria-label="${esc(i.en)}: ${{ ok: 'засчитано', skip: 'мимо', foul: 'штраф' }[i.st]}">${SIGN[i.st]}<span><b>${esc(i.en)}</b><span>${esc(i.ru)}</span></span><span class="tag">${T[i.st]}</span></button>${ear(i.en)}</div>`).join('')}</div>
    <div class="row">${btn('next', nextLabel(), 'Space Enter', 'huge', 'Пробел')}</div></div></section>`; },

  end: () => { const a = score(0), b = score(1), win = a === b ? -1 : a > b ? 0 : 1, seen = {}, W = [];
    for (const e of g().log) for (const i of (e.round === 'bluff' ? [{ en: e.card.en, ru: e.card.ru, st: 'ok' }] : e.items)) {
      if (seen[i.en]) { if (i.st !== 'ok') seen[i.en].miss = true; } else W.push(seen[i.en] = { en: i.en, ru: i.ru, miss: i.st !== 'ok' }); }
    W.sort((x, y) => y.miss - x.miss);
    return `<section class="scr">${scoreBar()}<div class="wrap bar"><b>Финал</b>${tools()}</div><div class="wrap mid"><div class="end">
    <svg viewBox="0 -10 440 306" aria-hidden="true"><ellipse cx="160" cy="276" rx="130" ry="16" fill="#e5a800"/><ellipse cx="350" cy="276" rx="70" ry="11" fill="#e5a800"/>${win < 0 ? at(20, 70, .98, blot(0, 'happy', 5), 'wob') + at(232, 70, .98, blot(1, 'happy', -5), 'wob') : at(40, 34, 1.16, blot(win, 'shout'), 'wob') + at(284, 138, .66, blot(1 - win, 'hmm', -6, -4))}
    ${win < 0 ? '' : `<path d="M112 46l-10-46 34 22 22-26 20 26 36-20-12 44z" fill="#fff" stroke="#1d1136" stroke-width="5" stroke-linejoin="round"/>`}</svg>
    <div>${free() ? freeEnd() : `<h1>${win < 0 ? 'Ничья! Nobody lost. Suspicious.' : `Победа: ${tName(win)}`}</h1>
    <div class="pod">${[0, 1].map(t => `<div class="t${t}"><strong>${tName(t)}</strong><b>${score(t)}</b><p>${award(t)}</p></div>`).join('')}</div>`}
    <div class="row">${btn('again', free() ? 'Ещё раз' : 'Реванш', '', 'huge')}${btn('setup', free() ? 'Настройки' : 'Поменять команды', '', 'alt')}</div></div></div></div></section>
    <section class="words"><div class="wrap"><h2>Слова вечера</h2><p>Жёлтым отмечены те, что не дались с первого раза.</p><ul>${W.map(w => `<li class="${w.miss ? 'miss' : ''}"><b>${esc(w.en)}</b> ${esc(w.ru)}</li>`).join('')}</ul><div class="row" style="margin-top:18px">${btn('copy', 'Скопировать слова', '', '')}<span id="copied" role="status"></span></div></div></section>`; },
};
const nextLabel = () => { const G = g(); return G.t + 1 < turnsIn(roundKey()) ? 'Следующий ход' : G.r + 1 < S.set.rounds.length ? `Раунд «${ROUNDS[S.set.rounds[G.r + 1]].name}»` : free() ? 'Что у вас вышло?' : 'Кто победил?'; };
const award = t => { // за что похвалить каждую команду
  const n = (r, f) => [0, 1].map(x => g().log.filter(e => e.by === x && e.round === r).reduce((s, e) => s + f(e), 0));
  const ok = e => e.items.filter(i => i.st === 'ok').length, foul = e => e.items.filter(i => i.st === 'foul').length;
  const list = [[n('bluff', e => e.fooled ? 1 : 0), 'Мастера вранья: соперники им верили'], [n('story', ok), 'Лучшие сказочники вечера'], [n('act', ok), 'Актёры без слов, но с душой'], [n('say', ok), 'Объяснят что угодно кому угодно'], [n('one', ok), 'Понимают друг друга с одного слова'], [ORDER.map(r => n(r, foul)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]), 'Чемпионы по штрафам: зато не молчали']];
  const mine = list.find(([v]) => v[t] > v[1 - t]);
  return mine ? mine[1] : 'Приз за храбрость: говорили по-английски при свидетелях';
};
const freeVerdict = e => e.truth ? (e.fooled ? 'А вы не поверили. Вот так и теряют друзей.' : 'И вы в неё поверили.') : e.fooled ? 'И вы поверили!' : 'Вас не провести.';
const freeResult = (e, n) => e.round === 'story' ? `${n ? 'В истории ' + words(n) : 'История без слов. Это авангард'}` : n ? 'Угадано ' + words(n) : 'Ноль слов, зато смело';
const FUN = ['Душа компании', 'Приз за храбрость', 'Надежда английского языка', 'Лучшее лицо при угадывании', 'Громче всех думает', 'Отвечает за хохот'];
const prizes = () => { // приз достаётся каждому: сначала по делам, потом просто так
  const left = people(), out = [], sum = (r, f) => p => g().log.filter(e => e.who === p && r.includes(e.round)).reduce((s, e) => s + f(e), 0);
  for (const [title, f] of [['Мастер вранья', sum(['bluff'], e => e.fooled ? 1 : 0)], ['Актёр без слов', sum(['act'], okCount)], ['Объяснит что угодно', sum(['say', 'one'], okCount)]]) {
    const best = [...left].sort((a, b) => f(b) - f(a))[0];
    if (best && f(best)) { out.push([best, title]); left.splice(left.indexOf(best), 1); }
  }
  left.forEach((p, i) => out.push([p, FUN[i % FUN.length]]));
  return out.sort((a, b) => people().indexOf(a[0]) - people().indexOf(b[0]));
};
const freeEnd = () => { const n = guessed(), l = lies(), crowd = people().length > 1 ? prizes() : []; return `<h1>${n ? 'Ну вы и наговорили!' : 'Зато посидели хорошо!'}</h1>
    <div class="pod"><div class="t0"><b>${n}</b><p>${plural(n, 'слово угадали', 'слова угадали', 'слов угадали')} вместе</p></div><div class="t1"><b>${l}</b><p>${plural(l, 'раз', 'раза', 'раз')} обманулись: кто-то врал убедительно</p></div></div>
    ${crowd.length ? `<ul class="prizes">${crowd.map(([p, t]) => `<li><b>${esc(p)}</b> ${t}</li>`).join('')}</ul>` : ''}`; };
const crew = () => { const all = people(); return all.length > 1 ? all.map(p => `<span class="chip">${esc(p)}</span>`).join('') : `<span class="note">${all.length ? 'Нужен ещё хотя бы один человек' : 'Здесь появятся имена'}</span>`; };
const chips = t => { const s = squad(t); return s.length ? s.map(p => `<button class="chip" data-act="move" data-v="${esc(p)}">${esc(p)}</button>`).join('') : '<span class="note">Здесь появятся имена</span>'; };

const app = document.getElementById('app');
let shown = '';
const render = () => {
  const keep = document.activeElement?.matches?.(':focus-visible') ? document.activeElement.id : '';
  app.classList.toggle('full', /play|bluff|count/.test(S.screen));
  app.innerHTML = (V[S.screen] || V.home)() + (paused ? `<div class="pause" role="dialog" aria-label="Пауза"><h1>Пауза</h1><p class="sub">Карточка спрятана, время стоит.</p><div class="row" style="justify-content:center">${btn('pause', 'Продолжить', 'Space Enter KeyP Escape', 'sun huge', 'Пробел')}${S.screen === 'play' ? btn('stop', 'Закончить ход', '', 'alt') : ''}${btn('home', 'В меню', '', 'alt')}</div></div>` : '');
  if (S.screen !== shown) { shown = S.screen; scrollTo(0, 0); } else if (keep) document.getElementById(keep)?.focus();
  // длинные слова ужимаем, пока не поместятся
  const big = app.querySelector('.card .big'), box = big?.parentElement;
  if (big && box.clientHeight) { let f = parseFloat(getComputedStyle(big).fontSize); while (f > 22 && (big.scrollWidth > big.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1)) big.style.fontSize = (f -= 4) + 'px'; }
};

/* ---------- действия ---------- */
const DO = {
  setup: () => { if (S.g && !S.g.over && !S.ask) { S.ask = true; return; } S.ask = false; S.screen = 'setup'; S.g = null; }, home: () => { clearTimeout(countTimer); if (running()) paused = true; if (S.g && !S.g.over) S.g.back = S.screen === 'count' ? 'hand' : S.screen; else S.g = null; paused = false; S.screen = 'home'; },
  resume: () => { S.ask = false; S.screen = S.g.back || 'intro'; paused = S.screen === 'play' || (S.screen === 'bluff' && !!cur().pick); last = performance.now(); },
  dice: el => { const t = +el.dataset.v, busy = S.set.teams.map(x => x.name), [n, r] = shuffle(NAMES.filter(x => !busy.includes(x[0])))[0]; S.set.teams[t] = { name: n, ru: r }; },
  mix: () => { const first = rnd(2); S.set.side = {}; shuffle(people()).forEach((p, i) => { S.set.side[p] = (i + first) % 2; }); },
  move: el => { S.set.side[el.dataset.v] = 1 - S.set.side[el.dataset.v]; },
  mode: el => { S.set.mode = el.dataset.v; if (!free()) seatPeople(); },
  turns: el => { S.set.turns = +el.dataset.v; }, time: el => { S.set.time = +el.dataset.v; },
  round: el => { const r = el.dataset.v, has = S.set.rounds.includes(r); if (has && S.set.rounds.length === 1) return; S.set.rounds = ORDER.filter(x => x === r ? !has : S.set.rounds.includes(x)); },
  reset: () => { used = {}; store(USED, used); },
  start: () => { S.set.teams.forEach((t, i) => { t.name = t.name.trim() || 'Team ' + (i + 1); }); newGame(); }, again: newGame,
  hand: nextTurn, go: (el, v) => { tickSec = 99; begin(+v); return 'no'; },
  ok: () => { mark('ok'); return 'no'; }, skip: () => { mark('skip'); return 'no'; }, foul: () => { mark('foul'); return 'no'; },
  pick: (el, v) => { cur().pick = v; last = performance.now(); }, vote: (el, v) => { verdict(v === '1'); return 'no'; },
  flip: el => { const e = g().log.at(-1), i = e.items[+el.dataset.v]; i.st = { ok: 'skip', skip: free() ? 'ok' : 'foul', foul: 'ok' }[i.st]; if (!free()) e.pts = total(e); },
  next: () => { forward(); return 'no'; }, stop: () => { finish(); return 'no'; },
  pause: () => { paused = !paused; last = performance.now(); }, sound: () => { S.set.sound = !S.set.sound; if (S.set.sound) beep(660, .1); },
  full: () => { try { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen())?.catch?.(() => {}); } catch {} return 'no'; },
  speak: el => { speak(el.dataset.say); return 'no'; },
  copy: () => { const t = [...document.querySelectorAll('.words li')].map(l => l.firstChild.textContent + ' — ' + l.lastChild.textContent.trim()).join('\n'), m = document.getElementById('copied'); const no = () => { m.textContent = 'Браузер не дал скопировать. Выдели список мышью.'; }; try { navigator.clipboard.writeText(t).then(() => { m.textContent = 'Скопировано'; }, no); } catch { no(); } return 'no'; },
};
const run = el => {
  const now = performance.now(), [a, v] = el.dataset.act.split(':');
  if (/^(ok|skip|foul|next|hand|go|pick|vote)$/.test(a)) { if (now - lastHit < 220) return; lastHit = now; } // защита от двойного нажатия
  if (DO[a](el, v) === 'no') return;
  save(); render();
};
document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el) run(el); });
document.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) { if (e.repeat && e.code === 'Space' && e.target.tagName !== 'INPUT') e.preventDefault(); return; }
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter') e.target.blur(); return; }
  const f = document.activeElement;
  if ((e.code === 'Space' || e.code === 'Enter') && f?.tagName === 'BUTTON' && f.matches(':focus-visible')) return; // кнопку выбрали Tab’ом
  const scope = document.querySelector('.pause') || app;
  const el = [...scope.querySelectorAll('[data-key]')].find(b => b.dataset.key.split(' ').includes(e.code));
  if (el) { e.preventDefault(); run(el); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.name) { S.set.teams[t.dataset.name] = { name: t.value, ru: '' }; document.getElementById('ru' + t.dataset.name).textContent = ''; save(); }
  if (t.id === 'people') { S.set.people = t.value; seatPeople(); if (free()) document.getElementById('crew').innerHTML = crew(); else for (const k of [0, 1]) document.getElementById('chips' + k).innerHTML = chips(k); save(); }
});
try { speechSynthesis.addEventListener('voiceschanged', () => { if (/result|reveal/.test(S.screen)) render(); }); } catch {}

/* ---------- запуск ---------- */
used = load(USED) || {};
S = load(KEY) || fresh();
if (!S.set) S = fresh();
if (!S.set.mode) S.set.mode = S.g && !S.g.over ? 'team' : 'free'; // в старых сохранениях режима нет: начатую партию команд доигрываем
if (S.screen === 'count') S.screen = 'hand';
if (S.g && !S.g.over && !/home|setup/.test(S.screen)) S.g.back = S.screen; // после перезагрузки предложим продолжить
else if (S.g?.over) S.g = null;
S.screen = 'home';
render();
document.fonts?.ready?.then(() => { if (S.screen !== 'setup') render(); }); // шрифт догрузился: слова могли стать шире
}
