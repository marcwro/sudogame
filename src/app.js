{
/*ENGINE*/

// World illustrations. Each returns SVG for a 240x100 scene.
function scene(wi, uid, align) {
  const id = 's' + wi + '_' + uid;
  let seed = 7 + wi * 131;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sky = (a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="240" height="100" fill="url(#${id})"/>`;
  const stars = (k, op) => Array.from({ length: k }, () => `<circle cx="${(rnd() * 240).toFixed(1)}" cy="${(rnd() * 60).toFixed(1)}" r="${(0.4 + rnd() * 0.9).toFixed(2)}" fill="#fff" opacity="${(op * (0.4 + rnd() * 0.6)).toFixed(2)}"/>`).join('');
  const pine = (x, y, h, c, d) => `<g><rect x="${x - 1.2}" y="${y - h * 0.15}" width="2.4" height="${h * 0.15}" fill="#5b3a1e"/><path d="M${x} ${y - h}L${x + h * 0.32} ${y - h * 0.15}H${x - h * 0.32}Z" fill="${c}"/><path d="M${x} ${y - h}L${x + h * 0.32} ${y - h * 0.15}H${x}Z" fill="${d}"/></g>`;
  const round = (x, y, r, c, d) => `<g><rect x="${x - 1.5}" y="${y - r}" width="3" height="${r}" fill="#6b4423"/><circle cx="${x}" cy="${y - r * 1.4}" r="${r * 0.8}" fill="${c}"/><path d="M${x} ${y - r * 2.2}a${r * 0.8} ${r * 0.8} 0 0 1 0 ${r * 1.6}z" fill="${d}"/></g>`;
  const flower = (x, y, h, c) => `<g><path d="M${x} ${y}V${y - h}" stroke="#2f7d3a" stroke-width="1.4"/><path d="M${x} ${y - h * 0.4}q4 -3 6 -1q-3 3 -6 1z" fill="#3c9a48"/><circle cx="${x}" cy="${y - h - 2.2}" r="2.6" fill="${c}"/><circle cx="${x - 2.6}" cy="${y - h}" r="2.2" fill="${c}"/><circle cx="${x + 2.6}" cy="${y - h}" r="2.2" fill="${c}"/><circle cx="${x}" cy="${y - h}" r="1.6" fill="#ffd23f"/></g>`;
  const daisy = (x, y) => `<g><circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/><circle cx="${x}" cy="${y}" r="1" fill="#ffc93c"/></g>`;
  const S = [
    // 0 Ogródek: sun, fence, tulips
    () => sky('#bfe9ff', '#eafaf0') + `<circle cx="200" cy="24" r="13" fill="#ffd23f"/><circle cx="200" cy="24" r="18" fill="#ffd23f" opacity=".25"/>
      <path d="M0 74Q60 62 120 70T240 66V100H0Z" fill="#7fd08a"/><path d="M0 84Q80 76 160 82T240 80V100H0Z" fill="#22a86a"/>
      ${Array.from({ length: 13 }, (_, k) => `<path d="M${8 + k * 18} 86V62l4 -5l4 5V86z" fill="#fff4e0" stroke="#d9b98a" stroke-width=".8"/>`).join('')}
      <rect x="0" y="66" width="240" height="3" fill="#e8cfa6"/><rect x="0" y="77" width="240" height="3" fill="#e8cfa6"/>
      ${[['#8e44ad', 30], ['#ffb703', 62], ['#4a7fd4', 96], ['#f4a261', 140], ['#8e44ad', 172], ['#ffd23f', 206]].map(([c, x], k) => flower(x, 98, 14 + (k % 3) * 4, c)).join('')}`,
    // 1 Łąka: rolling hills, daisies, butterfly
    () => sky('#9ed8ff', '#f1fbe6') + `<path d="M8 22q6 -6 12 0q6 -4 10 2H8z" fill="#fff" opacity=".9"/><path d="M150 16q7 -7 14 0q7 -5 12 2h-26z" fill="#fff" opacity=".9"/>
      <path d="M0 62Q50 40 110 58T240 50V100H0Z" fill="#a8d96b"/><path d="M0 76Q70 56 140 74T240 70V100H0Z" fill="#6fb42c"/><path d="M0 90Q90 80 240 88V100H0Z" fill="#4e8f1c"/>
      ${Array.from({ length: 26 }, () => daisy((rnd() * 240).toFixed(1), (72 + rnd() * 26).toFixed(1))).join('')}
      <g transform="translate(120 40) rotate(-12)"><path d="M0 0q-9 -10 -12 -2q2 6 12 2z" fill="#ff8a3d"/><path d="M0 0q9 -10 12 -2q-2 6 -12 2z" fill="#ffb15c"/><path d="M0 0q-6 7 -9 4q1 -4 9 -4z" fill="#ff8a3d"/><path d="M0 0q6 7 9 4q-1 -4 -9 -4z" fill="#ffb15c"/><rect x="-.8" y="-5" width="1.6" height="9" rx=".8" fill="#3a2a1a"/></g>`,
    // 2 Las: autumn forest in layers
    () => sky('#ffe6a8', '#fff6e2') + `<circle cx="60" cy="30" r="14" fill="#ffc23f" opacity=".8"/>
      <path d="M0 70Q60 58 120 66T240 60V100H0Z" fill="#e9c77a"/>
      ${Array.from({ length: 12 }, (_, k) => pine(10 + k * 21 + rnd() * 6, 72, 30 + rnd() * 10, '#c9a35a', '#b88f45')).join('')}
      <path d="M0 82Q80 74 160 80T240 78V100H0Z" fill="#c98a1c"/>
      ${Array.from({ length: 9 }, (_, k) => k % 2 ? pine(14 + k * 27, 90, 40 + rnd() * 10, '#2f6b3a', '#24552d') : round(14 + k * 27, 90, 14 + rnd() * 4, '#e36414', '#c4500a')).join('')}
      <path d="M0 92H240V100H0Z" fill="#8a5a12"/>`,
    // 3 Klasyk: small town at golden hour
    () => sky('#ffcf9a', '#fff1e0') + `<circle cx="190" cy="40" r="16" fill="#ff9b42"/>
      <path d="M0 76H240V100H0Z" fill="#9c6b3c"/>
      ${[[8, 26, 34, '#f6e6d0', '#3d5a80'], [38, 22, 46, '#ffd9a8', '#6b4f3a'], [64, 30, 28, '#f0f0e6', '#5c4d7d'], [98, 20, 52, '#ffe6c4', '#2f4858'], [122, 28, 36, '#f7d9b8', '#3d5a80'], [154, 24, 42, '#fff1dc', '#6b4f3a'], [182, 30, 30, '#ffd9a8', '#5c4d7d'], [216, 22, 40, '#f6e6d0', '#2f4858']].map(([x, w, h, c, r]) =>
        `<rect x="${x}" y="${78 - h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 2} ${78 - h}L${x + w / 2} ${78 - h - w * 0.45}L${x + w + 2} ${78 - h}Z" fill="${r}"/>` +
        Array.from({ length: Math.floor(h / 12) }, (_, j) => `<rect x="${x + 4}" y="${82 - h + j * 12}" width="5" height="6" fill="#ffcf5c"/><rect x="${x + w - 9}" y="${82 - h + j * 12}" width="5" height="6" fill="#4a3a5a" opacity=".55"/>`).join('')).join('')}
      <rect x="0" y="78" width="240" height="4" fill="#6b4a2a"/>
      ${Array.from({ length: 9 }, (_, k) => `<rect x="${k * 27 + 10}" y="90" width="12" height="2" fill="#f7c59f" opacity=".7"/>`).join('')}`,
    // 4 Góry: mountain ranges at dusk
    () => sky('#a8dadc', '#f1faee') + `<circle cx="170" cy="34" r="12" fill="#fff8e1"/>
      <path d="M0 70L30 40L55 58L90 22L120 52L150 30L190 60L215 38L240 52V100H0Z" fill="#8cc5cc"/>
      <path d="M90 22L100 32L94 31L88 36L82 30Z" fill="#fff"/><path d="M150 30L160 40L154 39L148 44L142 38Z" fill="#fff"/>
      <path d="M0 82L40 50L70 72L110 40L150 74L180 54L240 80V100H0Z" fill="#2a8f99"/><path d="M110 40L150 74H118Z" fill="#1f6f78"/><path d="M40 50L70 72H48Z" fill="#1f6f78"/>
      <path d="M0 92Q60 84 120 90T240 88V100H0Z" fill="#14505c"/>
      ${Array.from({ length: 10 }, (_, k) => pine(6 + k * 26, 98, 12 + rnd() * 6, '#0d3b44', '#082e35')).join('')}`,
    // 5 Szczyt: high snowy peak with flag, twilight
    () => sky('#3b1f6e', '#b48ae6') + stars(40, 0.8) + `
      <path d="M0 100L70 60L100 70L130 18L170 58L200 48L240 74V100Z" fill="#6a3fb5"/>
      <path d="M130 18L150 40L141 37L135 45L127 38L118 44L113 40Z" fill="#f3ecff"/><path d="M130 18L170 58L150 40Z" fill="#d9c8f7"/>
      <path d="M130 18V4" stroke="#f3ecff" stroke-width="1.4"/><path d="M130 4L142 7.5L130 11Z" fill="#ffd23f"/>
      <path d="M0 100L40 78L80 90L120 74L160 92L200 80L240 94V100Z" fill="#4a2a86"/>`,
    // 6 Kosmos: planet with ring, stars, rocket
    () => sky('#060a2e', '#1f2f8a') + stars(80, 1) + `
      <circle cx="60" cy="62" r="26" fill="#3657d6"/><path d="M60 36a26 26 0 0 1 0 52a20 26 0 0 0 0 -52z" fill="#2441a8"/>
      <circle cx="52" cy="54" r="4" fill="#5b7cf0"/><circle cx="66" cy="72" r="3" fill="#5b7cf0"/>
      <ellipse cx="60" cy="62" rx="44" ry="8" fill="none" stroke="#ffc94d" stroke-width="3" transform="rotate(-14 60 62)"/>
      <path d="M33 47a26 26 0 0 1 52 0" fill="#3657d6" transform="rotate(-14 60 62)" opacity="0"/>
      <circle cx="200" cy="22" r="7" fill="#ffd166"/><circle cx="202" cy="20" r="2" fill="#fff1b8"/>
      <g transform="translate(160 64) rotate(35)"><path d="M0 -16q6 6 6 16v8h-12v-8q0 -10 6 -16z" fill="#f3f4ff"/><circle cx="0" cy="-4" r="2.6" fill="#4fc1e9"/><path d="M-6 2l-5 8h5zM6 2l5 8h-5z" fill="#4fc1e9"/><path d="M-4 8h8l-4 9z" fill="#ffb02e"/></g>`
  ];
  return `<svg viewBox="0 0 240 100" preserveAspectRatio="${align || 'xMidYMid'} slice" aria-hidden="true">${S[wi]()}</svg>`;
}

/*I18N*/
/*STORY*/
/*MAP*/
let LANG = 'en';
function t(k, v) {
  let s = (STR[LANG] && STR[LANG][k] !== undefined ? STR[LANG][k] : STR.en[k]);
  if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]);
  return s;
}
const WN = wi => t('w')[wi];
const LV = l => t('l')[l];
function pickLang() {
  if (S.lang && STR[S.lang]) return S.lang;
  for (const l of (navigator.languages || [navigator.language || 'en'])) { const c = String(l).slice(0, 2).toLowerCase(); if (STR[c]) return c; }
  return 'en';
}
function price(i) {
  const p = PRICES[LANG] || PRICES.def;
  try { return new Intl.NumberFormat(LANG, { style: 'currency', currency: p[0] }).format(p[i]); } catch (e) { return p[i] + ' ' + p[0]; }
}
function applyLang() {
  LANG = pickLang();
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-ta]').forEach(el => { const [a, k] = el.dataset.ta.split(':'); el.setAttribute(a, t(k)); });
  document.querySelectorAll('.pr').forEach(el => { el.textContent = price(+el.dataset.p); });
  $('#langSel').innerHTML = LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
  $('#langSel').value = LANG;
  $('#rulesBody').innerHTML = LEVELS.map((L, l) => `<tr><td>${LV(l)}</td><td>${REQ[l].boards}</td><td style="color:var(--gold)">${'★'.repeat(REQ[l].stars)}</td><td>${l < 4 ? LV(l + 1) : t('masterTitle')}</td></tr>`).join('');
  const fs = $('#fpSize').value || 9, fl = $('#fpLevel').value || 2;
  $('#fpSize').innerHTML = WORLDS.map((w, wi) => `<option value="${w.n}">${w.n}×${w.n} ${RN(wi)}</option>`).join('');
  $('#fpLevel').innerHTML = LEVELS.map((L, l) => `<option value="${l}">${LV(l)}</option>`).join('');
  $('#fpSize').value = fs; $('#fpLevel').value = fl;
  if (S.game && $('#board').children.length) { buildBoard(); render(); } else renderSide();
  if (!$('#mapV').hidden) drawMap(true);
}
const HINT_COST = 15;
// Colour mode palette. No red or pink: red means a mistake.
const COLORS = ['#00a6d6','#f4a261','#e9c46a','#2a9d8f','#3a5bd9','#8e44ad','#8ac926','#7f5539','#6c757d'];
const KEY = 'sudokrok-v1'; // old name kept on purpose: changing it would erase players' saved progress
const $ = s => document.querySelector(s);
const wOf = n => WORLDS.find(w => w.n === n);
const wIdx = n => WORLDS.findIndex(w => w.n === n);

let S = { coins: 60, premium: false, prog: {}, daily: {}, mode: 'num', game: null, lang: '', mapStyle: 'kids', seen: [], intro: false };
let winMapTo = [0, 'region'];
let sel = -1, notesMode = false, genId = 0, undo = [];

function load(d) {
  let x = d && d.coins !== undefined ? d : null;
  if (!x) { try { x = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} }
  if (x) S = Object.assign(S, x);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }
function today() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
function fmt(s) { const m = Math.floor(s / 60), h = Math.floor(m / 60); const ss = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m % 60).padStart(2, '0')}:${ss}` : `${m}:${ss}`; }

// Unlock rules. REQ[l] = what a player needs in level l to open level l+1:
// a number of finished boards, each with at least `stars` stars. Harder levels need more.
const REQ = [
  { boards: 2, stars: 1 },  // Bardzo łatwy -> Łatwy
  { boards: 2, stars: 2 },  // Łatwy -> Średni
  { boards: 3, stars: 2 },  // Średni -> Trudny
  { boards: 3, stars: 3 },  // Trudny -> Ekspert
  { boards: 3, stars: 3 }   // Ekspert -> tytuł Mistrza świata
];
// Most mistakes that still give 2 stars, per board size.
const ERR2 = { 4: 1, 6: 1, 8: 2, 9: 2, 12: 3, 16: 4, 25: 6 };
// Big boards take long, so they need one board less.
function req(n, l) { const r = REQ[l]; return { boards: n >= 12 ? Math.max(1, r.boards - 1) : r.boards, stars: r.stars }; }
function prog(n, l) {
  let p = S.prog[n + '-' + l];
  if (typeof p === 'number') p = S.prog[n + '-' + l] = { c: [0, 0, 0].map((_, i) => i === p - 1 ? 1 : 0) };
  return p || { c: [0, 0, 0] };
}
function best(n, l) { if (S.admin) return 3; const c = prog(n, l).c; return c[2] ? 3 : c[1] ? 2 : c[0] ? 1 : 0; }
function played(n, l) { return prog(n, l).c.reduce((a, b) => a + b, 0); }
function goodCount(n, l) { const r = req(n, l), c = prog(n, l).c; return c.slice(r.stars - 1).reduce((a, b) => a + b, 0); }
function reqMet(n, l) { if (S.admin) return true; return goodCount(n, l) >= req(n, l).boards; }
// A new world opens only when the player is Master of the previous one (all 5 levels done).
function worldOpen(wi) { return S.admin || wi === 0 || isMaster(wi - 1); }
function isMaster(wi) { const n = WORLDS[wi].n; for (let l = 0; l < LEVELS.length; l++) if (!reqMet(n, l)) return false; return true; }
function levelOpen(wi, l) {
  if (S.admin) return true;
  if (!worldOpen(wi)) return false;
  for (let k = 0; k < l; k++) if (!reqMet(WORLDS[wi].n, k)) return false;
  return true;
}
function starsFor(g) { return g.mistakes === 0 && g.hints === 0 ? 3 : g.mistakes <= ERR2[g.n] && g.hints <= 1 ? 2 : 1; }
function reqText(n, l) {
  const r = req(n, l);
  return t('req', { a: Math.min(goodCount(n, l), r.boards), b: r.boards, s: '★'.repeat(r.stars) });
}
// What the player works toward next in world wi, or null when all is done.
function nextGoal(wi) {
  const n = WORLDS[wi].n;
  for (let l = 0; l < LEVELS.length; l++) if (!reqMet(n, l)) {
    const what = l < 4 ? t('toLevel', { L: LV(l + 1) }) : t('toMaster');
    return t('goal', { what, r: reqText(n, l), L: LV(l) });
  }
  return null;
}
function needPremium(n) {
  if (S.admin) return false;
  if (!wOf(n).premium || S.premium) return false;
  openShop(t('premiumNeeded', { w: RN(wIdx(n)) }));
  return true;
}

// A scene is plain text or a dialogue: [[speaker, line], ...]; speakers come from SAGA_CAST
// ([name, emoji, colour, optional English name used by every language except Polish]).
function sceneHTML(st, sc) {
  if (!Array.isArray(sc)) return `<p>${esc(sc)}</p>`;
  const cast = SAGA_CAST[st] || {};
  return sc.map(([who, txt], i) => {
    const c = cast[who];
    if (!c) return `<p class="dl nar" style="--d:${i}">${esc(txt)}</p>`;
    return `<p class="dl" style="--d:${i};--c:${c[2]}"><span class="av" aria-hidden="true">${c[1]}</span><span><b>${esc(LANG !== 'pl' && c[3] ? c[3] : c[0])}</b>${esc(txt)}</span></p>`;
  }).join('');
}
// Journey levels open with their story scene first (all lands, all map styles).
function showScene(n, level, seed) {
  const wi = wIdx(n), q = quest(wi, level), st = MS();
  setWorld(n);
  $('#scArt').innerHTML = stageArt(wi, 'sc');
  $('#scKick').textContent = `${t('chapterN', { n: wi + 1 })} · ${RN(wi)} · ${t('questN', { n: level + 1 })}`;
  $('#scTitle').textContent = q.title;
  // First visit: the full scene. Return visits: a new short event, so the story never repeats itself.
  const key = `${st}:${wi}:${level}`, seen = (S.scSeen = S.scSeen || {})[key] || 0, full = sceneHTML(st, sceneText(st, wi, level) || q.line);
  const again = sagaOf(st).again, beat = seen ? again[(seen - 1 + wi * 3 + level) % again.length].replace(/\{q\}/g, q.title) : '';
  S.scSeen[key] = seen + 1; save();
  if (seen) $('#scKick').textContent = t('returnTo', { q: `${RN(wi)} · ${t('questN', { n: level + 1 })}` });
  $('#scIntro').hidden = level !== 0 || !!seen; $('#scIntro').textContent = level === 0 && !seen ? SG().r[wi].intro : '';
  $('#scText').innerHTML = seen ? esc(beat) : full;
  $('#scRe').hidden = !seen;
  $('#scRe').onclick = () => { $('#scText').innerHTML = full; $('#scRe').hidden = true; };
  $('#scProg').hidden = !seen; $('#scProg').textContent = seen ? `${reqText(n, level)} · ${t('thBoards')}: ${played(n, level)}` : '';
  $('#scText').style.animation = 'none'; void $('#scText').offsetWidth; $('#scText').style.animation = '';
  $('#scGoal').textContent = '🧩 ' + q.line;
  $('#scGo').onclick = () => startGame(n, level, 'journey', seed, true);
  $('#scMap').onclick = () => { $('#mScene').hidden = true; openMap(wi, 'region'); };
  $('#mScene').hidden = false;
  $('#scGo').focus();
}
async function startGame(n, level, kind, seed, told) {
  if (needPremium(n)) return;
  if (kind === 'journey' && !told) { closeModals(); showScene(n, level, seed); return; }
  const id = ++genId;
  closeModals();
  setWorld(n);
  $('#busy').hidden = false; $('#busyPct').textContent = '';
  $('#gTitle').textContent = `${RN(wIdx(n))} ${n}×${n}`;
  $('#gSub').textContent = kind === 'journey' ? `${LV(level)} · ${quest(wIdx(n), level).title}` : LV(level);
  const p = await makePuzzle(n, level, seed ?? Math.floor(Math.random() * 2 ** 31), f => { if (id === genId) $('#busyPct').textContent = Math.min(99, Math.round(f * 100)) + '%'; });
  if (id !== genId) return;
  S.game = { n, level, kind, puzzle: p.puzzle, sol: p.solution, val: p.puzzle.slice(), notes: new Array(n * n).fill(0), hinted: [], mistakes: 0, hints: 0, time: 0, done: false, day: kind === 'daily' ? today() : 0 };
  undo = []; notesMode = false;
  sel = p.puzzle.indexOf(0);
  $('#busy').hidden = true;
  save(); buildBoard(); render();
  if (innerWidth < 980) $('.play').scrollIntoView({ block: 'start' });
}

// Board look per world: cell colours, texture, frame and glow.
const THEMES = [
  { cell: '#fbfff6', alt: '#e9f7e1', line: '#cfe6c4', thick: '#2e7d4f', frame: '#a8713f', given: '#1f4d2f', entry: '#7b3fbf', peer: '#e2f4e6', same: '#e6dcff', selc: '#cdb8ff', rad: '18px', fw: '7px',
    glow: '0 0 0 3px #e8cfa6, 0 10px 24px rgb(40 90 40/.35)' },
  { cell: '#fffef2', alt: '#eef8d2', line: '#dbe9b5', thick: '#4e8f1c', frame: '#5d9e22', given: '#2f5a12', entry: '#d98a00', peer: '#f3f9de', same: '#fff0a8', selc: '#ffe27a', rad: '22px', fw: '6px',
    glow: '0 0 0 4px #fff, 0 10px 24px rgb(60 110 20/.35)', tex: 'radial-gradient(circle at 20% 25%,rgb(111 180 44/.10) 0 6%,transparent 7%)' },
  { cell: '#fff2d8', alt: '#f4dcae', line: '#e2c38c', thick: '#6b4423', frame: '#6b4423', given: '#4a2c0f', entry: '#9a5b00', peer: '#ffe9c2', same: '#ffc98a', selc: '#ffb062', rad: '8px', fw: '8px',
    glow: '0 0 0 3px #f3d29a, 0 10px 24px rgb(90 50 10/.4)', tex: 'repeating-linear-gradient(90deg,rgb(120 70 20/.07) 0 2px,transparent 2px 9px)' },
  { cell: '#fffdf8', alt: '#f6eee2', line: '#e6dccb', thick: '#2b2b2b', frame: '#6b4f3a', given: '#1f1f1f', entry: '#c26a00', peer: '#fbf3e6', same: '#ffdcb8', selc: '#ffc48f', rad: '6px', fw: '8px',
    glow: '0 0 0 4px #fff4e6, 0 10px 24px rgb(120 50 10/.35)', tex: 'linear-gradient(transparent 92%,rgb(0 0 0/.04) 92%)' },
  { cell: '#f4fbfb', alt: '#dff0f1', line: '#c3e0e2', thick: '#14505c', frame: '#14505c', given: '#0d3b44', entry: '#0f8b8d', peer: '#e6f4f5', same: '#bfe6e8', selc: '#9fd8db', rad: '10px', fw: '7px',
    glow: '0 0 0 3px #a8dadc, 0 12px 26px rgb(10 60 70/.4)', tex: 'radial-gradient(circle at 25% 20%,rgb(255 255 255/.8),transparent 55%)' },
  { cell: '#f8f5ff', alt: '#e8e0fb', line: '#d6caf2', thick: '#4a2a86', frame: '#e9e2ff', given: '#2d1660', entry: '#8a3fd6', peer: '#efe9ff', same: '#dccbff', selc: '#c9b0ff', rad: '16px', fw: '6px',
    glow: '0 0 0 3px #9a72e0, 0 0 26px rgb(200 180 255/.7)', tex: 'linear-gradient(135deg,rgb(255 255 255/.75),transparent 45%)' },
  { cell: '#111845', alt: '#182260', line: '#26337a', thick: '#7d95ff', frame: '#3657d6', given: '#eef1ff', entry: '#ffc94d', peer: '#1b2766', same: '#2c40a6', selc: '#3a56d6', rad: '16px', fw: '5px',
    glow: '0 0 0 2px #7d95ff, 0 0 28px rgb(90 120 255/.65)', tex: 'radial-gradient(circle at 50% 50%,rgb(125 149 255/.14),transparent 70%)', tsh: '0 0 6px rgb(255 220 120/.6)' }
];
// Board looks for the fantasy and cyberpunk map styles (one look for all lands).
const STYLE_THEME = {
  fantasy: { cell: '#f7eed6', alt: '#efe0bb', line: '#d9c294', thick: '#4a3318', frame: '#5a3d1e', given: '#2e1f0c', entry: '#1f4e79', peer: '#f1e4c2', same: '#e3d29c', selc: '#d6bd78', rad: '4px', fw: '9px',
    glow: '0 0 0 3px #c8a868, 0 12px 26px rgb(60 40 10/.45)', tex: 'radial-gradient(circle at 30% 25%,rgb(255 252 240/.55),transparent 60%)' },
  cyber: { cell: '#0b1020', alt: '#0f172c', line: '#1c2a4a', thick: '#00e5ff', frame: '#00e5ff', given: '#e6faff', entry: '#b6ff3b', peer: '#13213f', same: '#1d3a5c', selc: '#245078', rad: '6px', fw: '3px', nt: '#8fb3c9',
    glow: '0 0 0 1px #00e5ff, 0 0 26px rgb(0 229 255/.5)', tex: 'linear-gradient(rgb(0 229 255/.05) 1px,transparent 1px)', tsh: '0 0 6px rgb(182 255 59/.6)' }
};
function setWorld(n) {
  const wi = wIdx(n), st = MS(), t = st === 'kids' ? THEMES[wi] : STYLE_THEME[st], col = $('.col'), root = document.documentElement.style;
  root.setProperty('--w', acc(wi));
  root.setProperty('--wt', st === 'cyber' ? '#06101c' : '#fff');
  for (const k of ['cell', 'alt', 'line', 'thick', 'frame', 'given', 'entry', 'peer', 'same', 'selc', 'rad', 'fw', 'glow', 'tex', 'tsh']) col.style.setProperty('--' + k, t[k] || 'none');
  col.style.setProperty('--nt', t.nt || 'var(--muted)');
  const b = $('#banner'); if (b.dataset.n !== st + n) { b.innerHTML = stageArt(wi, 'b'); b.dataset.n = st + n; }
}

function buildBoard() {
  const g = S.game, n = g.n, sp = spec(n), b = $('#board');
  b.style.setProperty('--n', n);
  // RULE: the board never scrolls. It always fits its box, at every size (no minimum cell width, no zoom).
  $('.tools').style.setProperty('--tc', 5);
  // Big boards get a wider column on large screens, so cells stay readable without any scrolling.
  $('.play').style.setProperty('--need', n >= 16 && innerWidth >= 600 ? 'min(860px, calc(100svh - 150px))' : '0px');
  b.style.setProperty('--nc', Math.ceil(Math.sqrt(n)));
  let h = '';
  for (let i = 0; i < n * n; i++) {
    const r = sp.R[i], c = sp.C[i];
    const cls = ['c'];
    if ((Math.floor(r / sp.br) + Math.floor(c / sp.bc)) % 2) cls.push('alt');
    if (c === n - 1) cls.push('re'); else if ((c + 1) % sp.bc === 0) cls.push('br');
    if (r === n - 1) cls.push('be'); else if ((r + 1) % sp.br === 0) cls.push('bb');
    h += `<div class="${cls.join(' ')}" data-i="${i}"></div>`;
  }
  b.innerHTML = h;
  const pc = n <= 9 ? n : n === 12 ? 6 : n === 16 ? 8 : 9;
  $('#pad').style.setProperty('--pc', pc);
  $('#pad').innerHTML = Array.from({ length: n }, (_, k) => `<button class="k" data-v="${k + 1}"></button>`).join('');
  sizeCells();
}
function sizeCells() { const b = $('#board'); if (S.game) b.style.setProperty('--cs', (b.clientWidth / S.game.n) + 'px'); }

function sym(v, small) {
  const g = S.game;
  if (S.mode === 'color' && g.n <= 9) return `<span class="${small ? 'nd' : 'dot'}" style="background:${COLORS[v - 1]}"></span>`;
  return SYM[v - 1];
}

function render() {
  const g = S.game; if (!g) return;
  const n = g.n, sp = spec(n);
  const cells = $('#board').children;
  const sv = sel >= 0 ? g.val[sel] : 0;
  for (let i = 0; i < n * n; i++) {
    const el = cells[i], v = g.val[i];
    const peer = sel >= 0 && i !== sel && (sp.R[i] === sp.R[sel] || sp.C[i] === sp.C[sel] || sp.B[i] === sp.B[sel]);
    el.classList.toggle('g', !!g.puzzle[i]);
    el.classList.toggle('sel', i === sel);
    el.classList.toggle('peer', peer);
    el.classList.toggle('same', !!sv && v === sv && i !== sel);
    el.classList.toggle('bad', !!v && v !== g.sol[i]);
    el.classList.toggle('hint', g.hinted.includes(i));
    let h = '';
    if (v) h = sym(v);
    else if (g.notes[i]) { for (let k = 1; k <= n; k++) h += `<span>${g.notes[i] & (1 << (k - 1)) ? sym(k, true) : ''}</span>`; h = `<div class="notes">${h}</div>`; }
    if (el._h !== h) { el.innerHTML = h; el._h = h; }
  }
  const cnt = new Array(n + 1).fill(0);
  g.val.forEach((v, i) => { if (v && v === g.sol[i]) cnt[v]++; });
  [...$('#pad').children].forEach((k, j) => { k.innerHTML = sym(j + 1) + `<small>${n - cnt[j + 1] || ''}</small>`; k.disabled = cnt[j + 1] >= n || g.done; });
  $('#mist').textContent = g.mistakes;
  $('#timer').textContent = fmt(g.time);
  $('#tNotes').classList.toggle('on', notesMode);
  $('#tMode').disabled = n > 9;
  $('#modeLbl').textContent = t(S.mode === 'color' && n <= 9 ? 'digits' : 'colors');
  $('#hintCost').textContent = S.premium ? t('free') : t('coinsN', { n: HINT_COST });
  $('#tUndo').disabled = !undo.length;
  $('#coins').textContent = S.coins;
  const kindTxt = t(g.kind === 'daily' ? 'kDaily' : g.kind === 'journey' ? 'kJourney' : 'kFree');
  $('#gTitle').textContent = `${RN(wIdx(n))} ${n}×${n}`;
  $('#gSub').textContent = `${LV(g.level)} · ${g.kind === 'journey' ? quest(wIdx(n), g.level).title : kindTxt}`;
  renderSide();
}

function renderSide() {
  const g = S.game;
  $('#miniMap').innerHTML = overviewSVG(MS(), 'mm', true);
  const jw = g && g.kind === 'journey' ? wIdx(g.n) : WORLDS.reduce((m, w, k) => worldOpen(k) ? k : m, 0);
  $('#jGoal').textContent = `${RN(jw)}: ${nextGoal(jw) || t('master')}`;
  const d = new Date(), dd = S.daily[today()];
  let mon = ''; try { mon = new Intl.DateTimeFormat(LANG, { month: 'short' }).format(d).replace('.', '').toUpperCase(); } catch (e) {}
  $('#calM').textContent = mon; $('#calD').textContent = d.getDate();
  $('#dailyTxt').textContent = dd ? t('dailyDone', { t: fmt(dd.time), s: '★'.repeat(dd.stars) }) : t('dailyDesc');
  $('#dailyBtn').textContent = t(dd ? 'playAgain' : 'play');
}

function pushUndo() { undo.push({ i: sel, v: S.game.val[sel], notes: S.game.notes.slice() }); if (undo.length > 200) undo.shift(); }

function input(v) {
  const g = S.game;
  if (!g || g.done || sel < 0 || g.puzzle[sel]) return;
  if (g.val[sel] && g.val[sel] === g.sol[sel]) return;
  if (notesMode) {
    if (g.val[sel]) return;
    pushUndo(); g.notes[sel] ^= 1 << (v - 1);
  } else {
    if (g.val[sel] === v) return;
    pushUndo(); g.val[sel] = v; g.notes[sel] = 0;
    if (v !== g.sol[sel]) { g.mistakes++; vibrate(60); }
    else clearPeerNotes(sel, v);
  }
  save(); render(); checkWin();
}
function clearPeerNotes(i, v) {
  const sp = spec(S.game.n), bit = ~(1 << (v - 1));
  for (let j = 0; j < S.game.n ** 2; j++) if (sp.R[j] === sp.R[i] || sp.C[j] === sp.C[i] || sp.B[j] === sp.B[i]) S.game.notes[j] &= bit;
}
function erase() {
  const g = S.game;
  if (!g || g.done || sel < 0 || g.puzzle[sel]) return;
  if (g.val[sel] && g.val[sel] === g.sol[sel]) return;
  if (!g.val[sel] && !g.notes[sel]) return;
  pushUndo(); g.val[sel] = 0; g.notes[sel] = 0; save(); render();
}
function doUndo() {
  const g = S.game, u = undo.pop();
  if (!g || !u || g.done) return;
  g.val[u.i] = u.v; g.notes = u.notes; sel = u.i; save(); render();
}
function hint() {
  const g = S.game; if (!g || g.done) return;
  let i = sel >= 0 && g.val[sel] !== g.sol[sel] ? sel : -1;
  if (i < 0) { const list = g.val.map((v, k) => v !== g.sol[k] ? k : -1).filter(k => k >= 0); i = list[Math.floor(Math.random() * list.length)]; }
  if (i === undefined || i < 0) return;
  if (!S.premium) {
    if (S.coins < HINT_COST) { openShop(t('noCoins')); return; }
    S.coins -= HINT_COST;
  }
  sel = i; pushUndo();
  g.val[i] = g.sol[i]; g.notes[i] = 0; g.hints++; g.hinted.push(i); clearPeerNotes(i, g.sol[i]);
  save(); render(); checkWin();
}

function checkWin() {
  const g = S.game;
  if (g.done || g.val.some((v, i) => v !== g.sol[i])) return;
  g.done = true;
  const stars = starsFor(g);
  const wi = wIdx(g.n);
  const masterBefore = isMaster(wi), metBefore = reqMet(g.n, g.level);
  const openBefore = LEVELS.map((_, l) => levelOpen(wi, l)).concat(WORLDS.map((_, k) => worldOpen(k)));
  const reward = 5 + (g.level + 1) * (wIdx(g.n) + 1) * 3;
  g.reward = reward; g.stars = stars;
  S.coins += reward;
  let progTxt = g.kind === 'journey' ? '' : t('notCounted');
  winMapTo = [wi, 'region'];
  if (g.kind === 'journey') {
    const p = prog(g.n, g.level); p.c[stars - 1]++; S.prog[g.n + '-' + g.level] = p;
    const openAfter = LEVELS.map((_, l) => levelOpen(wi, l)).concat(WORLDS.map((_, k) => worldOpen(k)));
    const newLv = LEVELS.filter((_, l) => openAfter[l] && !openBefore[l]);
    const newW = WORLDS.filter((_, k) => openAfter[5 + k] && !openBefore[5 + k]);
    const r = req(g.n, g.level);
    const nwi = WORLDS.indexOf(newW[0]), nl = LEVELS.indexOf(newLv[0]);
    winMapTo = newW.length ? [nwi, 'over'] : [wi, 'region'];
    progTxt = newW.length ? t('newWorld', { w: `${RN(nwi)} ${newW[0].n}×${newW[0].n}` })
      : newLv.length ? t('newLevel', { L: LV(nl) })
      : stars < r.stars ? t('notEnough', { s: '★'.repeat(r.stars), how: r.stars === 3 ? t('how3') : t('how2', { e: ERR2[g.n] }), r: reqText(g.n, g.level) })
      : t('progress', { r: reqText(g.n, g.level) });
  }
  const newMaster = g.kind === 'journey' && !masterBefore && isMaster(wi);
  if (newMaster) winMapTo = [wi, 'master'];
  // Story outcome when a quest is newly complete; praise every few journey wins.
  let outcome = '', praise = '';
  if (g.kind === 'journey') {
    S.jw = (S.jw || 0) + 1;
    const L = sagaLand(MS(), wi), met = !metBefore && reqMet(g.n, g.level);
    if (met) outcome = L.w[g.level] || '';
    if ((met && (g.level === 1 || g.level === 3)) || (!met && S.jw % 3 === 0)) { const pr = sagaOf(MS()).praise; praise = pr[(S.jw + wi) % pr.length].replace(/\{n\}/g, S.jw); }
  }
  if (g.kind === 'daily' && g.day === today()) { const p = S.daily[g.day]; if (!p || p.stars < stars || p.time > g.time) S.daily[g.day] = { stars, time: g.time }; }
  save(); render();
  $('#wStars').innerHTML = '★'.repeat(stars) + `<i>${'★'.repeat(3 - stars)}</i>`;
  $('#wTitle').textContent = t(stars === 3 ? 'perfect' : 'bravo');
  $('#wInfo').textContent = t('winInfo', { w: `${RN(wi)} ${g.n}×${g.n}`, L: LV(g.level), t: fmt(g.time), m: g.mistakes, h: g.hints, c: reward });
  $('#wDouble').hidden = S.premium;
  $('#wDouble').disabled = false;
  $('#wProg').textContent = progTxt;
  $('#wScene').innerHTML = stageArt(wi, 'w');
  $('#wQuest').hidden = g.kind !== 'journey';
  if (g.kind === 'journey') $('#wQuest').textContent = t('questDone', { q: quest(wi, g.level).title });
  $('#wStory').hidden = !outcome; $('#wStory').textContent = outcome;
  $('#wPraise').hidden = !praise; $('#wPraise').textContent = praise ? '🌟 ' + t('praiseH') + ' ' + praise : '';
  $('#wMap').hidden = g.kind !== 'journey';
  $('#wNext').textContent = nextLabel();
  if (newMaster) showFinale(wi, () => { $('#mWin').hidden = false; });
  else $('#mWin').hidden = false;
}
// Land finale: the gift, the strength the player showed, and the closing scene.
function giftsHTML(st) {
  return WORLDS.map((_, k) => { const L = sagaLand(st, k), ok = isMaster(k); return `<li class="${ok ? '' : 'no'}" title="${esc(ok ? L.gift : t('fogged'))}">${ok ? L.icon : '?'}</li>`; }).join('');
}
function showFinale(wi, then) {
  const st = MS(), L = sagaLand(st, wi);
  setWorld(WORLDS[wi].n);
  $('#finKick').textContent = `${t('chapterN', { n: wi + 1 })} · ${RN(wi)}`;
  $('#finIcon').textContent = L.icon;
  $('#finName').textContent = `${t('gift')}: ${L.gift}`;
  $('#finStr').textContent = `${t('strength')}: ${L.n}`;
  $('#finText').textContent = L.fin;
  $('#finMoral').textContent = L.m;
  $('#finGifts').innerHTML = giftsHTML(st);
  $('#finGo').onclick = () => { $('#mFin').hidden = true; then && then(); };
  $('#mFin').hidden = false;
  $('#finGo').focus();
}
function nextTarget() {
  const g = S.game, wi = wIdx(g.n);
  if (g.kind !== 'journey') return [g.n, g.level, g.kind === 'daily' ? 'free' : g.kind];
  if (g.level < 4 && levelOpen(wi, g.level + 1) && !reqMet(g.n, g.level + 1)) return [g.n, g.level + 1, 'journey'];
  if (wi < WORLDS.length - 1 && worldOpen(wi + 1) && !played(WORLDS[wi + 1].n, 0) && !wOf(WORLDS[wi + 1].n).premium) return [WORLDS[wi + 1].n, 0, 'journey'];
  if (g.level < 4 && levelOpen(wi, g.level + 1)) return [g.n, g.level + 1, 'journey'];
  return [g.n, g.level, 'journey'];
}
function nextLabel() {
  const g = S.game, [n, l] = nextTarget();
  return n === g.n && l === g.level ? t('again', { L: LV(l) }) : t('nextTo', { s: `${n}×${n}`, L: LV(l) });
}

function showAd(done) {
  if (S.premium) { done(); return; }
  closeModals(); $('#mAd').hidden = false;
  let sec = 3; $('#adTxt').textContent = t('adIn', { t: sec });
  const iv = setInterval(() => { sec--; $('#adTxt').textContent = sec > 0 ? t('adIn', { t: sec }) : t('adDone'); if (sec <= 0) { clearInterval(iv); $('#mAd').hidden = true; done(); } }, 1000);
}
function openShop(msg) { closeModals(); $('#shopMsg').textContent = msg || t('shopDefault'); $('#shopMsg').hidden = false; $('#mShop').hidden = false; }
function closeModals() { document.querySelectorAll('.modal').forEach(m => m.hidden = true); }
function vibrate(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }

// Events
$('#board').addEventListener('click', e => { const c = e.target.closest('.c'); if (!c) return; sel = +c.dataset.i; render(); });
$('#pad').addEventListener('click', e => { const k = e.target.closest('.k'); if (k) input(+k.dataset.v); });
$('#tUndo').onclick = doUndo;
$('#tErase').onclick = erase;
$('#tNotes').onclick = () => { notesMode = !notesMode; render(); };
$('#tHint').onclick = hint;
$('#tMode').onclick = () => { S.mode = S.mode === 'color' ? 'num' : 'color'; save(); render(); };
$('#miniMap').addEventListener('click', mapClick);
$('#openMapBtn').onclick = () => openMap();
$('#mapBtn').onclick = () => openMap();
$('#mSvg').addEventListener('click', mapClick);
$('#mPanel').addEventListener('click', mapClick);
$('#mSvg').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mapClick(e); } });
$('#mBack').onclick = () => openMap(undefined, 'over');
$('#mStory').onclick = () => { MV.view = 'story'; drawMap(false); };
$('#mClose').onclick = closeMap;
// Test tool: Admin view opens every land, quest and Premium world. It does not change saved progress.
// `python3 build.py --release` sets DEV to false and hides the button in store builds.
const DEV = true;
$('#mAdmin').hidden = !DEV;
$('#mAdmin').onclick = () => { S.admin = !S.admin; save(); onStyle(); toast(S.admin ? 'Admin: ON' : 'Admin: OFF'); };
$('#wMap').onclick = () => { closeModals(); if (winMapTo[1] === 'master') { openMap(winMapTo[0], 'region'); MV.q = 5; drawMap(true); } else openMap(winMapTo[0], winMapTo[1]); };
function onStyle() {
  $('#mAdmin').classList.toggle('on', !!S.admin); $('#admBadge').hidden = !S.admin;
  for (const k in artCache) delete artCache[k];
  if (S.game) { setWorld(S.game.n); if ($('#board').children.length) { buildBoard(); render(); } }
  renderSide();
  if (!$('#mapV').hidden) drawMap(MV.view !== 'story');
}
$('#dailyBtn').onclick = () => startGame(9, 2, 'daily', today());
$('#langSel').onchange = e => { S.lang = e.target.value; save(); applyLang(); };
$('#fpGo').onclick = () => startGame(+$('#fpSize').value, +$('#fpLevel').value, 'free');
$('#shopBtn').onclick = () => openShop();
$('#coinsBtn').onclick = () => openShop(t('coinsInfo'));
$('#shopClose').onclick = closeModals;
$('#mShop').addEventListener('click', e => {
  const b = e.target.closest('[data-buy]'); if (!b) return;
  const it = b.dataset.buy;
  if (it === 'premium' || it === 'club') { S.premium = true; save(); closeModals(); render(); toast(t('premiumOn')); }
  if (it === 'coins') { S.coins += 300; save(); closeModals(); render(); toast(t('coinsAdded', { n: 300 })); }
  if (it === 'ad') showAd(() => { S.coins += 25; save(); render(); toast(t('adCoins')); });
});
$('#wDouble').onclick = () => { const g = S.game; showAd(() => { S.coins += g.reward; save(); render(); toast(t('doubled', { n: g.reward })); $('#mWin').hidden = false; $('#wDouble').disabled = true; }); };
$('#wNext').onclick = () => { const [n, l, k] = nextTarget(); startGame(n, l, k); };
$('#wClose').onclick = closeModals;
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m && m.id !== 'mAd') m.hidden = true; }));

document.addEventListener('keydown', e => {
  if (!$('#mapV').hidden) { if (e.key === 'Escape') closeMap(); return; }
  const g = S.game; if (!g || e.target.tagName === 'SELECT' || !$('#mWin').hidden || !$('#mShop').hidden) return;
  const n = g.n, k = e.key;
  if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { e.preventDefault(); doUndo(); return; }
  if (((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'n') || k === ' ') { e.preventDefault(); notesMode = !notesMode; render(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const mv = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[k];
  if (mv) { e.preventDefault(); sel = sel < 0 ? 0 : (sel + mv + n * n) % (n * n); render(); return; }
  if (k === 'Backspace' || k === 'Delete' || k === '0') { erase(); return; }
  if ((k === 'n' || k === 'N') && SYM.indexOf('N') >= n) { notesMode = !notesMode; render(); return; }
  const v = SYM.indexOf(k.toUpperCase());
  if (v >= 0 && v < n) input(v + 1);
});

setInterval(() => { const g = S.game; if (g && !g.done && document.visibilityState === 'visible' && $('#busy').hidden) { g.time++; $('#timer').textContent = fmt(g.time); if (g.time % 10 === 0) save(); } }, 1000);
const ro = new ResizeObserver(sizeCells); ro.observe($('#board'));

function start(data) {
  load(data);
  applyLang();
  if (S.game && S.game.n && !S.game.done) { setWorld(S.game.n); buildBoard(); sel = S.game.val.findIndex((v, i) => v !== S.game.sol[i]); render(); }
  else startGame(4, 0, 'journey', undefined, true);
  if (!DEV) S.admin = false;
  $('#mAdmin').classList.toggle('on', !!S.admin); $('#admBadge').hidden = !S.admin;
  if (!S.intro) { S.intro = true; save(); openMap(undefined, 'over'); }
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.host)) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
}
