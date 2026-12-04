// Sudoku Ascent engine: board specs, generator, solvers. No DOM code here.
const WORLDS = [
  { n: 4,  br: 2, bc: 2, name: 'Ogródek', color: '#22a86a' },
  { n: 6,  br: 2, bc: 3, name: 'Łąka',    color: '#6fb42c' },
  { n: 8,  br: 2, bc: 4, name: 'Las',     color: '#d99a00' },
  { n: 9,  br: 3, bc: 3, name: 'Klasyk',  color: '#f2711c' },
  { n: 12, br: 3, bc: 4, name: 'Góry',    color: '#0f8b8d' },
  { n: 16, br: 4, bc: 4, name: 'Szczyt',  color: '#9046d8' },
  { n: 25, br: 5, bc: 5, name: 'Kosmos',  color: '#3657d6', premium: true }
];
const LEVELS = ['Bardzo łatwy', 'Łatwy', 'Średni', 'Trudny', 'Ekspert'];
// Target share of given (visible) cells per level.
const GIVEN = [0.62, 0.52, 0.45, 0.38, 0.30];
const SYM = '123456789ABCDEFGHIJKLMNOP';
// Node limits for the backtracking uniqueness check, per board size.
const MAX_NODES = { 4: 1e5, 6: 1e5, 8: 1e5, 9: 2e5, 12: 4e4, 16: 1.5e4, 25: 2500 };
// Time budget (ms) for backtracking checks. After it, only fast singles checks run.
const BUDGET_MS = 2500;

function rng(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffle(a, r) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function popcount(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return Math.imul((x + (x >>> 4)) & 0x0F0F0F0F, 0x01010101) >>> 24;
}

const specCache = {};
function spec(n) {
  if (specCache[n]) return specCache[n];
  const w = WORLDS.find(w => w.n === n);
  const { br, bc } = w;
  const R = [], C = [], B = [];
  const rows = [], cols = [], boxes = [];
  for (let k = 0; k < n; k++) { rows.push([]); cols.push([]); boxes.push([]); }
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n;
    const b = Math.floor(r / br) * (n / bc) + Math.floor(c / bc);
    R.push(r); C.push(c); B.push(b);
    rows[r].push(i); cols[c].push(i); boxes[b].push(i);
  }
  return (specCache[n] = { n, br, bc, R, C, B, units: rows.concat(cols, boxes), full: (1 << n) - 1 });
}

// A valid full grid from a base pattern, then random row/column/band/stack/symbol shuffles.
function fullGrid(sp, r) {
  const { n, br, bc } = sp;
  const rows = [], cols = [];
  for (const band of shuffle([...Array(n / br).keys()], r))
    for (const k of shuffle([...Array(br).keys()], r)) rows.push(band * br + k);
  for (const st of shuffle([...Array(n / bc).keys()], r))
    for (const k of shuffle([...Array(bc).keys()], r)) cols.push(st * bc + k);
  const perm = shuffle([...Array(n).keys()], r);
  const g = new Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const rr = rows[y], cc = cols[x];
    g[y * n + x] = perm[(bc * (rr % br) + Math.floor(rr / br) + cc) % n] + 1;
  }
  return g;
}

// True when naked and hidden singles alone solve the grid (this also proves a unique solution).
function singlesSolvable(grid, sp) {
  const { n, R, C, B, units, full } = sp;
  const g = grid.slice();
  const rowM = new Int32Array(n), colM = new Int32Array(n), boxM = new Int32Array(n);
  let empty = 0;
  for (let i = 0; i < g.length; i++) {
    const v = g[i];
    if (v) { const bit = 1 << (v - 1); rowM[R[i]] |= bit; colM[C[i]] |= bit; boxM[B[i]] |= bit; } else empty++;
  }
  const cand = i => full & ~(rowM[R[i]] | colM[C[i]] | boxM[B[i]]);
  const place = (i, bit) => { g[i] = 32 - Math.clz32(bit); rowM[R[i]] |= bit; colM[C[i]] |= bit; boxM[B[i]] |= bit; empty--; };
  let progress = true;
  while (empty && progress) {
    progress = false;
    for (let i = 0; i < g.length; i++) {
      if (g[i]) continue;
      const m = cand(i);
      if (!m) return false;
      if ((m & (m - 1)) === 0) { place(i, m); progress = true; }
    }
    if (progress) continue;
    for (const u of units) {
      let once = 0, twice = 0, placed = 0;
      for (const i of u) {
        if (g[i]) { placed |= 1 << (g[i] - 1); continue; }
        const m = cand(i); twice |= once & m; once |= m;
      }
      if ((once | placed) !== full) return false;
      const hs = once & ~twice & ~placed;
      if (!hs) continue;
      for (const i of u) {
        if (g[i]) continue;
        const m = cand(i) & hs;
        if (m) { place(i, m & -m); progress = true; break; }
      }
    }
  }
  return empty === 0;
}

// Counts solutions up to `limit`. Returns -1 if the node limit stops the search.
function countSolutions(grid, sp, limit, maxNodes) {
  const { n, R, C, B, full } = sp;
  const rowM = new Int32Array(n), colM = new Int32Array(n), boxM = new Int32Array(n);
  const empties = [];
  for (let i = 0; i < grid.length; i++) {
    const v = grid[i];
    if (!v) { empties.push(i); continue; }
    const bit = 1 << (v - 1);
    if ((rowM[R[i]] | colM[C[i]] | boxM[B[i]]) & bit) return 0;
    rowM[R[i]] |= bit; colM[C[i]] |= bit; boxM[B[i]] |= bit;
  }
  let count = 0, nodes = 0, aborted = false;
  function rec(k) {
    if (k === empties.length) { count++; return count >= limit; }
    let best = -1, bestMask = 0, bestCnt = 99;
    for (let j = k; j < empties.length; j++) {
      const i = empties[j];
      const m = full & ~(rowM[R[i]] | colM[C[i]] | boxM[B[i]]);
      const c = popcount(m);
      if (c < bestCnt) { bestCnt = c; best = j; bestMask = m; if (c <= 1) break; }
    }
    if (bestCnt === 0) return false;
    const t = empties[k]; empties[k] = empties[best]; empties[best] = t;
    const i = empties[k];
    let m = bestMask;
    while (m) {
      const bit = m & -m; m ^= bit;
      if (++nodes > maxNodes) { aborted = true; return true; }
      rowM[R[i]] |= bit; colM[C[i]] |= bit; boxM[B[i]] |= bit;
      const stop = rec(k + 1);
      rowM[R[i]] &= ~bit; colM[C[i]] &= ~bit; boxM[B[i]] &= ~bit;
      if (stop) return true;
    }
    return false;
  }
  rec(0);
  return aborted ? -1 : count;
}

// Builds a puzzle with exactly one solution. Levels 0-2 must be solvable with singles only.
async function makePuzzle(n, level, seed, onProgress) {
  const sp = spec(n), r = rng(seed);
  const sol = fullGrid(sp, r);
  const g = sol.slice();
  const target = Math.round(n * n * GIVEN[level]);
  const order = shuffle([...Array(n * n).keys()], r);
  let given = n * n;
  let t0 = Date.now(), btTime = 0;
  for (let k = 0; k < order.length && given > target; k++) {
    const i = order[k], v = g[i];
    g[i] = 0;
    let ok = singlesSolvable(g, sp);
    if (!ok && level >= 3 && btTime < BUDGET_MS) {
      const t1 = Date.now();
      ok = countSolutions(g, sp, 2, MAX_NODES[n]) === 1;
      btTime += Date.now() - t1;
    }
    if (ok) given--; else g[i] = v;
    if (Date.now() - t0 > 30) {
      if (onProgress) onProgress((n * n - given) / (n * n - target));
      await new Promise(res => setTimeout(res, 0));
      t0 = Date.now();
    }
  }
  return { puzzle: g, solution: sol, given };
}

if (typeof module !== 'undefined') module.exports = { WORLDS, LEVELS, GIVEN, SYM, spec, fullGrid, singlesSolvable, countSolutions, makePuzzle, rng };
