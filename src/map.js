// Journey map: an overview of all lands and a detailed map for each land, in three styles.
// Pure SVG strings. No red anywhere: red is reserved for mistakes.
const MAP_STYLES = ['kids', 'fantasy', 'cyber'];
const ACC = {
  kids: ['#22a86a', '#6fb42c', '#d99a00', '#f2711c', '#0f8b8d', '#9046d8', '#3657d6'],
  fantasy: ['#4c8a3f', '#a8802a', '#2f6b45', '#6f55a8', '#8a6a45', '#3f78ad', '#3a63c4'],
  cyber: ['#00e5ff', '#b6ff3b', '#ffb020', '#8b6dff', '#00ffa3', '#4da3ff', '#c77dff']
};
// Land centres on the overview (600x800) and quest nodes on a land map (600x900).
const OV = [[170, 700], [430, 650], [240, 560], [450, 455], [190, 380], [400, 290], [300, 95]];
// Each land has its own road: start, then points in order; [x, y, 1] marks a quest node.
const LAYOUT = [
  { s: [300, 905], r: [[300, 815, 1], [200, 760], [165, 690, 1], [260, 640], [395, 590, 1], [440, 520], [330, 455, 1], [200, 400], [180, 320, 1], [220, 230]], c: [300, 175], g: [515, 95] },
  { s: [110, 905], r: [[150, 820, 1], [300, 800], [440, 760, 1], [480, 680], [380, 615, 1], [200, 570], [140, 480, 1], [210, 390], [400, 330, 1], [400, 240]], c: [300, 175], g: [520, 92] },
  { s: [480, 905], r: [[450, 820, 1], [300, 790], [160, 740, 1], [170, 660], [300, 610, 1], [450, 560], [430, 480, 1], [270, 445], [150, 380, 1], [180, 270]], c: [310, 185], g: [505, 95] },
  { s: [300, 905], r: [[300, 830, 1], [380, 780], [450, 700, 1], [400, 625], [240, 610, 1], [140, 540], [200, 450, 1], [330, 420], [430, 350, 1], [420, 255]], c: [290, 190], g: [520, 98] },
  { s: [200, 905], r: [[170, 830, 1], [330, 800], [470, 760], [440, 690, 1], [250, 650], [150, 580, 1], [300, 530], [460, 500], [420, 420, 1], [250, 380], [160, 300, 1], [200, 225]], c: [300, 170], g: [520, 90] },
  { s: [300, 905], r: [[260, 830, 1], [140, 770], [160, 690, 1], [200, 610], [300, 560, 1], [260, 480], [150, 420, 1], [250, 350], [400, 300, 1], [390, 220]], c: [280, 165], g: [505, 95] },
  { s: [300, 905], r: [[300, 820, 1], [420, 770], [440, 670, 1], [330, 610], [180, 580, 1], [130, 480], [260, 410, 1], [420, 380], [430, 290, 1], [360, 220]], c: [260, 170], g: [520, 90] }
];
let DN, CROWN, GATE, ROAD, LWI = -1;
function useLand(wi) {
  if (wi === LWI) return;
  const L = LAYOUT[wi] || LAYOUT[0];
  LWI = wi; DN = L.r.filter(p => p[2]).map(p => [p[0], p[1]]); CROWN = L.c; GATE = L.g;
  ROAD = [L.s].concat(L.r.map(p => [p[0], p[1]]), [L.c]);
}
useLand(0);
const f1 = v => (+v).toFixed(1);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const at = (x, y, s, body, rot) => `<g transform="translate(${f1(x)} ${f1(y)})${rot ? ` rotate(${f1(rot)})` : ''}${s !== 1 ? ` scale(${(+s).toFixed(2)})` : ''}">${body}</g>`;
const pick = (r, a) => a[Math.floor(r() * a.length)];
function MS() { return MAP_STYLES.includes(S.mapStyle) ? S.mapStyle : 'kids'; }
function SG(st) { const s = STORY[st || MS()]; return s[LANG] || s.en; }
function RN(wi) { const st = MS(); return st === 'kids' ? WN(wi) : SG(st).r[wi].name; }
function quest(wi, l) { const q = SG().r[wi].q[l].split('|'); return { title: q[0], line: q[1] }; }
function acc(wi) { return ACC[MS()][wi]; }
function curLevel(wi) { const n = WORLDS[wi].n; for (let l = 0; l < 5; l++) if (!reqMet(n, l)) return l; return 4; }

// ---------- geometry ----------
function crPts(p, closed, steps) {
  const n = p.length, out = [], get = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = get(i - 1), b = get(i), c = get(i + 1), d = get(i + 2);
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  if (!closed) out.push(p[n - 1]);
  return out;
}
const dPath = (pts, closed) => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + (closed ? 'Z' : '');
function blob(r, cx, cy, rx, ry, k = 9, j = 0.2) {
  const pts = [];
  for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2, f = 1 - j + r() * j * 2; pts.push([cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f]); }
  return dPath(crPts(pts, true, 6), true);
}
function near(x, y, pts, d) { const d2 = d * d; for (const p of pts) if ((p[0] - x) ** 2 + (p[1] - y) ** 2 < d2) return true; return false; }
function scatter(r, n, box, avoid, minD, sep, test) {
  const out = []; let tries = 0;
  while (out.length < n && tries++ < n * 40) {
    const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
    if (test && !test(x, y)) continue;
    if (near(x, y, avoid, minD)) continue;
    if (sep && near(x, y, out, sep)) continue;
    out.push([x, y]);
  }
  return out;
}
const starP = (x, y, R, fill, stroke) => {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * 0.45 : R; d += (i ? 'L' : 'M') + f1(x + Math.cos(a) * q) + ' ' + f1(y + Math.sin(a) * q); }
  return `<path d="${d}Z" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.2"` : ''}/>`;
};
const lockIc = (x, y, c, s = 1) => at(x, y, s, `<rect x="-7" y="-2" width="14" height="11" rx="2" fill="${c}"/><path d="M-4.5 -2v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="${c}" stroke-width="2.4"/>`);
const dots = (r, n, box, c, rmax, op) => Array.from({ length: n }, () => `<circle cx="${f1(box[0] + r() * (box[2] - box[0]))}" cy="${f1(box[1] + r() * (box[3] - box[1]))}" r="${f1(0.4 + r() * rmax)}" fill="${c}" opacity="${(op * (0.35 + r() * 0.65)).toFixed(2)}"/>`).join('');

// A detailed castle (origin = base centre, about 170 wide and 165 tall). Drawn without the brush filter.
function castleArt() {
  const ink = '#2b2013', st = '#dccba3', sh = '#b9a47a', dk = '#9c8760', rf = '#4a5f86', rs = '#33456a', gold = '#c9a227';
  const merl = (x0, x1, y) => { let d = ''; for (let x = x0; x < x1 - 1; x += 7) d += `<rect x="${x}" y="${y - 6}" width="4.5" height="6" fill="${st}" stroke="${ink}" stroke-width=".9"/>`; return d; };
  const courses = (x0, x1, y0, y1) => { let d = ''; for (let y = y0 + 7, k = 0; y < y1 - 2; y += 7, k++) { d += `M${x0} ${y}H${x1}`; for (let x = x0 + (k % 2 ? 6 : 12); x < x1 - 2; x += 12) d += `M${x} ${y}v-7`; } return `<path d="${d}" stroke="${ink}" stroke-width=".45" opacity=".35" fill="none"/>`; };
  const slit = (x, y) => `<rect x="${x - 1.2}" y="${y}" width="2.4" height="8" rx="1.2" fill="${ink}"/>`;
  const win = (x, y) => `<path d="M${x - 3} ${y + 10}v-6a3 3 0 0 1 6 0v6z" fill="#3a2e1c"/><path d="M${x - 1.6} ${y + 9}v-5a1.6 1.6 0 0 1 3.2 0v5z" fill="#f2c66b" opacity=".85"/>`;
  const flag = (x, y, c) => `<path d="M${x} ${y}v-18" stroke="${ink}" stroke-width="1.3"/><path d="M${x} ${y - 18}c5 -2 9 2 14 0c-2 3 -2 5 0 8c-5 2 -9 -2 -14 0z" fill="${c}" stroke="${ink}" stroke-width=".7"/>`;
  // round tower: body x-w/2..x+w/2 from top t to base b, cone roof of height rh
  const tower = (x, w, t, b, rh, fc) => {
    const l = x - w / 2, r = x + w / 2;
    return `<rect x="${l}" y="${t}" width="${w}" height="${b - t}" fill="${st}" stroke="${ink}" stroke-width="1.2"/>`
      + `<rect x="${x + w * 0.18}" y="${t}" width="${w * 0.32}" height="${b - t}" fill="${sh}" opacity=".75"/>` + courses(l, r, t, b)
      + `<rect x="${l - 3}" y="${t - 4}" width="${w + 6}" height="5" fill="${st}" stroke="${ink}" stroke-width="1"/>`
      + `<path d="M${l - 4} ${t - 4}L${x} ${t - 4 - rh}L${r + 4} ${t - 4}Z" fill="${rf}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x} ${t - 4 - rh}L${r + 4} ${t - 4}H${x + 3}Z" fill="${rs}"/>`
      + Array.from({ length: 4 }, (_, k) => `<path d="M${l - 2 + k * (w + 4) / 4} ${t - 5}L${x} ${t - 4 - rh}" stroke="${ink}" stroke-width=".4" opacity=".5"/>`).join('')
      + slit(x - w * 0.15, t + (b - t) * 0.3) + flag(x, t - 4 - rh, fc);
  };
  let g = `<ellipse cx="0" cy="2" rx="96" ry="10" fill="#3a2a14" opacity=".25"/>`;
  // back keep and back towers
  g += tower(-44, 20, -98, -40, 34, '#2f5d9a') + tower(44, 20, -98, -40, 34, '#2f5d9a');
  g += `<rect x="-26" y="-118" width="52" height="80" fill="${st}" stroke="${ink}" stroke-width="1.3"/><rect x="6" y="-118" width="20" height="80" fill="${sh}" opacity=".7"/>` + courses(-26, 26, -118, -38)
    + merl(-27, 27, -118) + win(-12, -104) + win(0, -104) + win(12, -104) + win(-6, -80) + win(6, -80);
  g += tower(0, 18, -130, -118, 30, gold);
  // curtain wall
  g += `<rect x="-78" y="-44" width="156" height="44" fill="${st}" stroke="${ink}" stroke-width="1.4"/><rect x="30" y="-44" width="48" height="44" fill="${sh}" opacity=".55"/>` + courses(-78, 78, -44, 0) + merl(-78, 78, -44)
    + `<path d="M-78 -4H78" stroke="${dk}" stroke-width="3" opacity=".6"/>`;
  // gatehouse
  g += `<rect x="-20" y="-62" width="40" height="62" fill="${st}" stroke="${ink}" stroke-width="1.4"/><rect x="6" y="-62" width="14" height="62" fill="${sh}" opacity=".65"/>` + courses(-20, 20, -62, 0) + merl(-21, 21, -62)
    + `<path d="M-11 0v-20a11 11 0 0 1 22 0v20z" fill="#24180c" stroke="${ink}"/><path d="M-8 -2v-19M-3 -2v-23M2 -2v-23M7 -2v-19M-10 -18h20M-10 -11h20M-10 -4h20" stroke="${gold}" stroke-width="1" opacity=".75"/>`
    + `<path d="M-13 -1v-20a13 13 0 0 1 26 0v20" fill="none" stroke="${ink}" stroke-width="1.6"/>` + win(-7, -50) + win(7, -50)
    + `<path d="M-4 -40h8v6h-8z" fill="${gold}" stroke="${ink}" stroke-width=".6"/>`;
  // front corner towers
  g += tower(-78, 26, -74, 0, 40, gold) + tower(78, 26, -74, 0, 40, gold);
  // path to the gate
  g += `<path d="M-11 0L-18 14H18L11 0z" fill="#cdb78a" stroke="${ink}" stroke-width=".8"/>`;
  return g;
}

// ---------- medieval village (fantasy land 1) ----------
const VI = '#3b2f1e';
const VS = {
  house: () => `<path d="M-12 0V-12H12V0Z" fill="#efe4c8" stroke="${VI}" stroke-width="1"/><path d="M-12 -6H12M-6 -12V0M6 -12V0M-12 -12L-6 -6M6 -12L12 -6" stroke="#6b4a2a" stroke-width="1.1"/><path d="M-15 -11L-8 -23H8L15 -11Z" fill="#b98b45" stroke="${VI}" stroke-linejoin="round"/><path d="M-11 -14L-6 -21M-5 -13L-1 -22M2 -13L4 -22M8 -14L6 -21" stroke="#7a5a2a" stroke-width=".7"/><rect x="5" y="-27" width="3.5" height="7" fill="#9c8760" stroke="${VI}" stroke-width=".7"/><rect x="-2" y="-6" width="4" height="6" fill="#5a3d1e"/>`,
  barn: () => `<path d="M-15 0V-14L0 -25L15 -14V0Z" fill="#8a5a32" stroke="${VI}" stroke-linejoin="round"/><path d="M-10 0V-17M-5 0V-21M5 0V-21M10 0V-17" stroke="#6b4423" stroke-width=".7"/><path d="M-17 -13L0 -27L17 -13" fill="none" stroke="#5a3d1e" stroke-width="2.4"/><rect x="-5" y="-10" width="10" height="10" fill="#5a3d1e"/><path d="M-5 -10L5 0M5 -10L-5 0" stroke="#c9a66b" stroke-width=".8"/>`,
  hay: () => `<path d="M-6 0a6 8 0 0 1 12 0z" fill="#d9b25a" stroke="${VI}" stroke-width=".7"/><path d="M-4 -2q4 -3 8 0M-3 -5q3 -2 6 0" stroke="#a8803a" stroke-width=".6" fill="none"/>`,
  sheep: () => `<ellipse rx="4.2" ry="3" fill="#fbf6ea" stroke="${VI}" stroke-width=".6"/><circle cx="4.3" cy="-1" r="1.6" fill="${VI}"/>`,
  tree: c => `<ellipse cx="0" cy="1" rx="7" ry="2" fill="#3a2a14" opacity=".25"/><path d="M0 0v-5" stroke="#5a3d1e" stroke-width="1.6"/><circle cy="-10" r="7" fill="${c}" stroke="${VI}" stroke-width=".9"/><circle cx="-2.5" cy="-12" r="2.5" fill="#fff" opacity=".18"/>`,
  well: () => `<ellipse cy="-2" rx="11" ry="5" fill="#9c8f7a" stroke="${VI}"/><ellipse cy="-3" rx="7" ry="3" fill="#2f4f5a"/><path d="M-9 -3V-20M9 -3V-20" stroke="#6b4423" stroke-width="2"/><path d="M-13 -19L0 -28L13 -19Z" fill="#b98b45" stroke="${VI}"/><path d="M0 -18v8" stroke="${VI}" stroke-width=".8"/><rect x="-2" y="-11" width="4" height="4" fill="#6b4423"/>`,
  mill: () => `<path d="M-16 0V-20H10V0Z" fill="#dccba3" stroke="${VI}"/><path d="M-16 -10H10M-8 -20V0M2 -20V0" stroke="#6b4a2a" stroke-width="1"/><path d="M-19 -19L-3 -33L13 -19Z" fill="#8a6a45" stroke="${VI}" stroke-linejoin="round"/><g transform="translate(18 -8)"><circle r="13" fill="none" stroke="#5a3d1e" stroke-width="3"/>${Array.from({ length: 8 }, (_, k) => `<path d="M0 0L${f1(Math.cos(k * Math.PI / 4) * 13)} ${f1(Math.sin(k * Math.PI / 4) * 13)}" stroke="#5a3d1e" stroke-width="1.4"/>`).join('')}<circle r="2.5" fill="#5a3d1e"/></g><path d="M8 6q12 -4 26 0" stroke="#6f93a0" stroke-width="3" fill="none"/>`,
  chapel: () => `<path d="M-18 0V-16H6V0Z" fill="#dccba3" stroke="${VI}"/><path d="M-20 -15L-6 -26L8 -15Z" fill="#6b5a4a" stroke="${VI}"/><path d="M6 0V-30H16V0Z" fill="#cdbb92" stroke="${VI}"/><path d="M4 -29L11 -48L18 -29Z" fill="#4a5f86" stroke="${VI}"/><path d="M11 -48v-6M8 -52h6" stroke="${VI}" stroke-width="1.2"/><path d="M9 -22a2 3 0 0 1 4 0v4h-4z" fill="${VI}"/><path d="M-12 0v-6a3 3 0 0 1 6 0v6z" fill="#5a3d1e"/><path d="M-1 -10a2 2 0 0 1 4 0v3h-4z" fill="#f2c66b"/>`,
  gate: () => `${[-28, -22, -16, 16, 22, 28].map(x => `<path d="M${x - 3} 0V-14l3 -4l3 4V0z" fill="#a88456" stroke="${VI}" stroke-width=".7"/>`).join('')}<path d="M-12 0V-26H-4V0zM4 0V-26H12V0z" fill="#a88456" stroke="${VI}"/><path d="M-14 -25L-8 -34L-2 -25ZM2 -25L8 -34L14 -25Z" fill="#8a6a45" stroke="${VI}"/><path d="M-4 -18H4" stroke="${VI}" stroke-width="2"/><path d="M-4 0V-14H4V0" fill="#3a2a14"/>`,
  bridge: () => `<path d="M-22 0Q0 -10 22 0V5Q0 -5 -22 5Z" fill="#b5a688" stroke="${VI}" stroke-width="1"/><path d="M-22 -5Q0 -15 22 -5" fill="none" stroke="${VI}" stroke-width="1.4"/><path d="M-22 -5V0M22 -5V0" stroke="${VI}" stroke-width="1.4"/>${[-14, -7, 0, 7, 14].map(x => `<path d="M${x} ${f1(-5 - 10 * (1 - (x / 22) ** 2))}v5" stroke="${VI}" stroke-width=".6"/>`).join('')}<path d="M-8 5a8 6 0 0 1 16 0" fill="#2f4f5a" stroke="${VI}" stroke-width=".8"/>`,
  parcel: (w, h, c, k) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${c}" stroke="#5f7040" stroke-width="2.4" stroke-dasharray="2 1.5"/>` + Array.from({ length: Math.floor(h / 5) }, (_, j) => `<path d="M${-w / 2 + 2} ${-h / 2 + 3 + j * 5}H${w / 2 - 2}" stroke="${k}" stroke-width=".8" opacity=".55"/>`).join('')
};
// Builds the village: one landmark beside each quest, then fields, farmsteads, orchards and sheep.
function village(r, avoid, landOk, riv, route) {
  const out = [], put = (x, y, sc, body, rot) => out.push([y, at(x, y, sc, body, rot)]);
  const free = (x, y, d) => landOk(x, y) && x > 20 && x < 580 && y > 120 && y < 880 && !near(x, y, avoid, d);
  // a landmark is about 40 wide and 45 tall above its base: keep that whole box clear of nodes, stars, labels and the path
  const spot = (cx, cy) => { for (const R of [85, 105, 125, 145]) for (let a = 0; a < 16; a++) { const ang = Math.PI * (0.75 + a / 8), x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R; if (free(x, y, 30) && free(x, y - 24, 30) && free(x - 16, y - 10, 26) && free(x + 16, y - 10, 26) && !near(x, y - 20, DN, 75) && !near(x, y - 20, DN.map(([p, q]) => [p, q + 46]), 45)) return [x, y]; } return null; };
  // bridge where the path is closest to the river
  if (riv.length) {
    let best = null; for (const p of riv) for (const q of route) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (!best || d < best[0]) best = [d, p]; }
    const i = riv.indexOf(best[1]), a = riv[Math.max(0, i - 1)], b = riv[Math.min(riv.length - 1, i + 1)];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90;
    if (best[0] < 30) { put(best[1][0], best[1][1] + 6, 1.4, VS.bridge(), ang); avoid.push(best[1]); }
  }
  const marks = [VS.well, VS.mill, VS.house, VS.chapel, VS.gate];
  DN.forEach(([x, y], l) => { const p = spot(x, y); if (p) { put(p[0], p[1], l === 1 ? 1.6 : 1.5, marks[l]()); for (let k = -1; k <= 1; k++) avoid.push([p[0] + k * 22, p[1] - 12]); } });
  const crops = [['#e2c873', '#a8803a'], ['#bfc77a', '#6f7f3a'], ['#a87d4e', '#6b4a2a'], ['#d6b860', '#9c7a2a'], ['#9fb36a', '#5f7040']];
  for (const [x, y] of scatter(r, 34, [30, 120, 580, 890], avoid, 46, 60, landOk)) { const c = pick(r, crops); put(x, y, 1, VS.parcel(46 + r() * 16, 30 + r() * 10, c[0], c[1]), -18 + r() * 36); avoid.push([x, y]); }
  for (const [x, y] of scatter(r, 7, [40, 130, 570, 880], avoid, 40, 120, landOk)) {
    put(x - 12, y, 1.2, VS.house()); put(x + 16, y + 4, 1.1, VS.barn()); put(x + 2, y + 16, 1, VS.hay()); put(x + 30, y + 16, 0.9, VS.hay());
    out.push([y + 20, `<path d="M${f1(x - 30)} ${f1(y + 8)}q30 22 64 0" fill="none" stroke="#6b4a2a" stroke-width="1" stroke-dasharray="3 2"/>`]);
    avoid.push([x, y], [x + 20, y + 10], [x - 15, y + 5]);
  }
  for (const [x, y] of scatter(r, 40, [30, 120, 580, 890], avoid, 26, 13, landOk)) put(x, y, 1, VS.tree(pick(r, ['#7f9a55', '#93a862', '#6f8a4a'])));
  for (const [x, y] of scatter(r, 14, [30, 120, 580, 890], avoid, 20, 10, landOk)) put(x, y, 1, VS.sheep());
  return out.sort((p, q) => p[0] - q[0]).map(p => p[1]).join('');
}

// ---------- painted look ----------
// SVG filters that turn flat shapes into a painted map: wobbly brush edges, paper grain,
// light and shadow on the terrain, and a vignette. Cyberpunk gets neon bloom and scan lines instead.
function paintWrap(st, u, body, W, H, relief) {
  const grain = `<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="gr"/><feColorMatrix in="gr" type="saturate" values="0" result="g2"/>`;
  let f, over = '';
  if (st === 'cyber') {
    f = `<filter id="${u}pf" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/><feColorMatrix in="b" values="1.6 0 0 0 0 0 1.6 0 0 0 0 0 1.8 0 0 0 0 0 1 0" result="bb"/><feMerge result="m"><feMergeNode in="bb"/><feMergeNode in="SourceGraphic"/></feMerge>${grain}<feComposite in="m" in2="g2" operator="arithmetic" k1=".35" k2=".82" k3="0" k4="0"/></filter>
      <pattern id="${u}sl" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.3" fill="#000" opacity=".28"/></pattern>
      <radialGradient id="${u}vg" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>`;
    over = `<rect width="${W}" height="${H}" fill="url(#${u}sl)"/><rect width="${W}" height="${H}" fill="url(#${u}vg)"/>`;
  } else {
    const fan = st === 'fantasy';
    f = `<filter id="${u}pf" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${fan ? 0.25 : 0.35}" result="s"/><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="4" result="w"/><feDisplacementMap in="s" in2="w" scale="${fan ? 1.6 : 2.2}" xChannelSelector="R" yChannelSelector="G" result="d"/>${grain}<feComposite in="d" in2="g2" operator="arithmetic" k1="${fan ? 0.45 : 0.3}" k2="${fan ? 0.8 : 0.86}" k3="0" k4="0"/></filter>
      <filter id="${u}rf" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${fan ? '.011' : '.009'}" numOctaves="5" seed="${fan ? 11 : 3}" result="n"/><feDiffuseLighting in="n" surfaceScale="${fan ? 9 : 6}" lighting-color="#fff" diffuseConstant="1.1"><feDistantLight azimuth="235" elevation="${fan ? 38 : 48}"/></feDiffuseLighting></filter>
      <filter id="${u}wc" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .012" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 ${fan ? '.45 0 0 0 0 .3 0 0 0 0 .12' : '.2 0 0 0 0 .35 0 0 0 0 .5'} 0 0 0 ${fan ? '.5' : '.35'} -.12"/></filter>
      <radialGradient id="${u}vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="${fan ? '#3a2410' : '#1b2a4a'}" stop-opacity="0"/><stop offset="1" stop-color="${fan ? '#3a2410' : '#1b2a4a'}" stop-opacity="${fan ? 0.55 : 0.28}"/></radialGradient>`;
    over = (relief ? `<rect width="${W}" height="${H}" filter="url(#${u}rf)" opacity="${fan ? 0.42 : 0.3}" style="mix-blend-mode:multiply"/>` : '')
      + `<rect width="${W}" height="${H}" filter="url(#${u}wc)" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="url(#${u}vg)"/>`;
  }
  // Clip to the map frame: on wide screens the SVG shows space outside the viewBox.
  return `<defs>${f}<clipPath id="${u}fr"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${u}fr)"><g filter="url(#${u}pf)">${body}</g>${over}</g>`;
}

// ---------- kids shapes (origin = base centre) ----------
const K = {
  tree: (c, d) => `<rect x="-1.6" y="-8" width="3.2" height="8" fill="#7a5230"/><circle cy="-14" r="9" fill="${c}"/><path d="M0 -23a9 9 0 0 1 0 18z" fill="${d}"/>`,
  pine: (c, d) => `<rect x="-1.4" y="-5" width="2.8" height="5" fill="#6b4423"/><path d="M0 -30L10 -4H-10Z" fill="${c}"/><path d="M0 -30L10 -4H0Z" fill="${d}"/>`,
  house: (w, r) => `<rect x="-10" y="-14" width="20" height="14" fill="${w}" stroke="#0002"/><path d="M-13 -13L0 -25L13 -13Z" fill="${r}"/><rect x="-3" y="-8" width="6" height="8" fill="#7a5230"/><rect x="4" y="-11" width="4" height="4" fill="#ffd96a"/>`,
  tower: () => `<rect x="-7" y="-38" width="14" height="38" fill="#f6e6d0" stroke="#0002"/><path d="M-9 -37L0 -50L9 -37Z" fill="#3d5a80"/><circle cy="-27" r="4.5" fill="#fff" stroke="#3d5a80" stroke-width="1.5"/><path d="M0 -27v-3M0 -27h2.5" stroke="#3d5a80" stroke-width="1"/>`,
  flower: c => `<path d="M0 0v-7" stroke="#2f7d3a" stroke-width="1.4"/><circle cy="-9" r="3.4" fill="${c}"/><circle cy="-9" r="1.3" fill="#ffd23f"/>`,
  daisy: () => `<circle r="3" fill="#fff"/><circle r="1.2" fill="#ffc93c"/>`,
  bush: c => `<ellipse cy="-5" rx="10" ry="7" fill="${c}"/><ellipse cx="-7" cy="-3" rx="6" ry="5" fill="${c}"/><ellipse cx="3" cy="-8" rx="4" ry="2" fill="#fff" opacity=".25"/>`,
  bed: () => `<rect x="-24" y="-12" width="48" height="24" rx="5" fill="#9c6b3c"/>${[-6, 2].map(y => [-16, -8, 0, 8, 16].map(x => `<circle cx="${x}" cy="${y}" r="3.2" fill="#3c9a48"/>`).join('')).join('')}`,
  fence: () => `${[-18, -9, 0, 9, 18].map(x => `<path d="M${x - 3} 0V-12l3 -3l3 3V0z" fill="#fff4e0" stroke="#d9b98a" stroke-width=".8"/>`).join('')}<rect x="-22" y="-9" width="44" height="2.4" fill="#e8cfa6"/>`,
  peak: (c, d, snow) => `<path d="M-30 0L0 -44L30 0Z" fill="${c}"/><path d="M0 -44L30 0H6Z" fill="${d}"/>${snow ? `<path d="M0 -44L10 -29L4 -31L-1 -26L-6 -31L-10 -29Z" fill="${snow}"/>` : ''}`,
  cloud: (c = '#fff') => `<g fill="${c}"><circle cx="-16" r="12"/><circle cy="-7" r="16"/><circle cx="18" r="12"/><rect x="-28" width="58" height="11" rx="5"/></g>`,
  mush: () => `<rect x="-2" y="-6" width="4" height="6" fill="#fff4e0"/><path d="M-7 -6a7 6 0 0 1 14 0z" fill="#b5651d"/><circle cx="-2" cy="-9" r="1.2" fill="#fff"/><circle cx="3" cy="-8" r="1" fill="#fff"/>`,
  pond: () => `<ellipse rx="34" ry="17" fill="#7cc8f0" stroke="#5aa9d6" stroke-width="3"/><ellipse cx="-8" cy="-4" rx="10" ry="3" fill="#fff" opacity=".45"/>`,
  fly: () => `<path d="M0 0q-8 -10 -11 -2q2 5 11 2z" fill="#ffb15c"/><path d="M0 0q8 -10 11 -2q-2 5 -11 2z" fill="#ffd166"/><rect x="-.8" y="-5" width="1.6" height="8" rx=".8" fill="#3a2a1a"/>`,
  igloo: () => `<path d="M-18 0a18 16 0 0 1 36 0z" fill="#fff" stroke="#b9c6e6" stroke-width="1.5"/><path d="M-12 -8h24M-16 -3h32M-6 -13h12" stroke="#d6def2"/><path d="M-6 0a6 7 0 0 1 12 0z" fill="#5c6b9a"/>`,
  planet: (c, ring) => `<circle r="16" fill="${c}"/><path d="M0 -16a16 16 0 0 1 0 32a12 16 0 0 0 0 -32z" fill="#0003"/>${ring ? `<ellipse rx="27" ry="6" fill="none" stroke="${ring}" stroke-width="3" transform="rotate(-15)"/>` : ''}`,
  rocket: () => `<g transform="rotate(30)"><path d="M0 -18q7 7 7 18v8h-14v-8q0 -11 7 -18z" fill="#f3f4ff"/><circle cy="-4" r="3" fill="#4fc1e9"/><path d="M-7 2l-6 9h6zM7 2l6 9h-6z" fill="#4fc1e9"/><path d="M-4 8h8l-4 10z" fill="#ffb02e"/></g>`,
  fountain: () => `<ellipse rx="20" ry="8" fill="#9fdcff" stroke="#8a8f9a" stroke-width="3"/><path d="M0 -2v-14M0 -16q-8 2 -10 10M0 -16q8 2 10 10" stroke="#9fdcff" stroke-width="2.4" fill="none"/>`
};
// ---------- fantasy shapes ----------
const F = {
  tree: (f, ink) => `<path d="M0 -3c-7 0-10-6-7-11c-3-6 3-12 8-9c4-4 11 0 9 6c4 4 0 11-5 10c-1 3-3 4-5 4z" fill="${f}" stroke="${ink}" stroke-width="1.2"/><path d="M0 -3v4" stroke="${ink}" stroke-width="1.4"/>`,
  pine: (f, ink) => `<path d="M0 -26L8 -4H-8Z" fill="${f}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 -4v4" stroke="${ink}" stroke-width="1.2"/>`,
  mount: (f, sh, ink, snow) => `<path d="M-30 0L-4 -40L4 -32L10 -38L32 0Z" fill="${f}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4 -40L4 -32L10 -38L32 0H6L2 -20Z" fill="${sh}"/><path d="M12 -12l6 -8M18 -6l6 -8M22 -1l5 -7" stroke="${ink}" stroke-width=".8" opacity=".6"/>${snow ? `<path d="M-4 -40L4 -32L10 -38L16 -28L8 -25L2 -30L-6 -24L-12 -28Z" fill="${snow}" stroke="${ink}" stroke-width=".8"/>` : ''}`,
  hut: (w, r, ink) => `<rect x="-8" y="-9" width="16" height="9" fill="${w}" stroke="${ink}"/><path d="M-10 -8L0 -17L10 -8Z" fill="${r}" stroke="${ink}" stroke-linejoin="round"/><rect x="-2" y="-5" width="4" height="5" fill="${ink}"/>`,
  tower: (w, r, ink) => `<rect x="-5" y="-30" width="10" height="30" fill="${w}" stroke="${ink}"/><path d="M-7 -29L0 -42L7 -29Z" fill="${r}" stroke="${ink}" stroke-linejoin="round"/><rect x="-1.5" y="-22" width="3" height="5" fill="${ink}"/>`,
  castle: (w, r, ink) => `<rect x="-30" y="-18" width="60" height="18" fill="${w}" stroke="${ink}"/><path d="M-30 -18v-4h5v4h5v-4h5v4h5v-4h5v4h5v-4h5v4h5v-4h5v4h5v-4h5v4" fill="none" stroke="${ink}"/>`
    + at(-30, 0, 1, `<rect x="-6" y="-32" width="12" height="32" fill="${w}" stroke="${ink}"/><path d="M-8 -31L0 -45L8 -31Z" fill="${r}" stroke="${ink}"/>`)
    + at(30, 0, 1, `<rect x="-6" y="-32" width="12" height="32" fill="${w}" stroke="${ink}"/><path d="M-8 -31L0 -45L8 -31Z" fill="${r}" stroke="${ink}"/>`)
    + `<rect x="-11" y="-42" width="22" height="24" fill="${w}" stroke="${ink}"/><path d="M-13 -42a13 13 0 0 1 26 0z" fill="${r}" stroke="${ink}"/><path d="M0 -55v-10" stroke="${ink}" stroke-width="1.4"/><path d="M0 -65l9 3l-9 3z" fill="#2f5d9a"/><path d="M-5 0v-8a5 5 0 0 1 10 0v8z" fill="${ink}"/><rect x="-6" y="-34" width="3" height="5" fill="${ink}"/><rect x="3" y="-34" width="3" height="5" fill="${ink}"/>`,
  mill: (w, ink) => `<path d="M-6 0L-4 -24H4L6 0Z" fill="${w}" stroke="${ink}"/><path d="M-5 -24L0 -30L5 -24Z" fill="#6b4f3a" stroke="${ink}"/><g transform="translate(0 -24)" stroke="${ink}" stroke-width="1.4">${[20, 110, 200, 290].map(a => `<path d="M0 0L${f1(Math.cos(a * Math.PI / 180) * 16)} ${f1(Math.sin(a * Math.PI / 180) * 16)}"/>`).join('')}</g>`,
  field: (f, ink) => `<path d="M-18 -8L16 -12L20 6L-16 10Z" fill="${f}" stroke="${ink}" stroke-width=".8"/><path d="M-14 -4L17 -8M-13 0L18 -3M-12 4L19 2" stroke="${ink}" stroke-width=".5" opacity=".6"/>`,
  stones: ink => [0, 60, 120, 180, 240, 300].map(a => `<rect x="${f1(Math.cos(a * Math.PI / 180) * 12 - 2)}" y="${f1(Math.sin(a * Math.PI / 180) * 6 - 8)}" width="4" height="8" fill="#b8ad96" stroke="${ink}" stroke-width=".8"/>`).join(''),
  ship: () => `<path d="M-12 0h24l-5 6h-14z" fill="#5a4026"/><path d="M0 0v-18l11 14z" fill="#efe3c4"/><path d="M-1 -1v-12l-8 10z" fill="#e3d4ad"/>`,
  isle: (top, rock, ink) => `<path d="M-46 0q46 -12 92 0q-12 30 -46 52q-34 -22 -46 -52z" fill="${rock}" stroke="${ink}" stroke-width="1.5"/><path d="M-30 14l8 10M-10 18l6 14M12 16l-4 14M28 12l-6 10" stroke="${ink}" stroke-width=".8" opacity=".6"/><ellipse cy="-1" rx="46" ry="8" fill="${top}" stroke="${ink}" stroke-width="1.2"/>`,
  cloud: (c, o) => `<g fill="${c}" opacity="${o}"><circle cx="-22" r="14"/><circle cx="-4" cy="-8" r="18"/><circle cx="18" cy="-2" r="15"/><circle cx="34" cy="4" r="10"/><rect x="-34" width="76" height="12" rx="6"/></g>`,
  compass: (ink, gold) => `<circle r="34" fill="none" stroke="${ink}" stroke-width="1.2"/><circle r="28" fill="none" stroke="${ink}" stroke-width=".6"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 0L${a % 90 ? -4 : -6} 0L0 ${a % 90 ? -22 : -36}Z" fill="${a % 90 ? ink : gold}" stroke="${ink}" stroke-width=".6" transform="rotate(${a})"/><path d="M0 0L${a % 90 ? 4 : 6} 0L0 ${a % 90 ? -22 : -36}Z" fill="${a % 90 ? gold : ink}" opacity=".8" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="${gold}" stroke="${ink}"/><text y="-42" text-anchor="middle" class="mcap">N</text>`
};
// ---------- cyber shapes ----------
const C = {
  bld: (w, h, neon, k) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#0c1426" stroke="${neon}" stroke-width="1.6"/>` + Array.from({ length: Math.floor(h / 9) }, (_, j) => Array.from({ length: Math.floor(w / 7) }, (_, i) => ((i * 7 + j * 3 + k) % 5) ? `<rect x="${-w / 2 + 3 + i * 7}" y="${-h + 4 + j * 9}" width="3" height="4" fill="${neon}" opacity="${((i + j + k) % 3) ? 0.55 : 0.2}"/>` : '').join('')).join(''),
  antenna: neon => `<path d="M0 0V-26M-6 0L0 -18L6 0" stroke="${neon}" stroke-width="1.6" fill="none"/><circle cy="-28" r="2.6" fill="${neon}"/><path d="M-8 -34a10 10 0 0 1 16 0M-13 -38a16 16 0 0 1 26 0" stroke="${neon}" stroke-width="1.2" fill="none" opacity=".7"/>`,
  stall: (c, k) => `<rect x="-9" y="-10" width="18" height="10" fill="#0c1426" stroke="${c}"/><path d="M-11 -10h22l-3 -6h-16z" fill="${c}" opacity=".8"/>${k % 2 ? `<rect x="-5" y="-7" width="10" height="3" fill="${c}"/>` : ''}`,
  ring: (c, c2) => `<ellipse rx="44" ry="14" fill="none" stroke="${c}" stroke-width="4"/><ellipse rx="44" ry="14" fill="none" stroke="${c}" stroke-width="12" opacity=".15"/><rect x="-10" y="-22" width="20" height="30" rx="4" fill="#0c1426" stroke="${c2}" stroke-width="2"/><circle cy="-7" r="4" fill="${c2}"/><path d="M-44 0h-14M44 0h14" stroke="${c2}" stroke-width="3"/><rect x="-74" y="-6" width="16" height="12" fill="#0c1426" stroke="${c2}"/><rect x="58" y="-6" width="16" height="12" fill="#0c1426" stroke="${c2}"/>`
};

// ---------- overview ----------
function islandPath(r) {
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, f = 0.9 + r() * 0.16; pts.push([300 + Math.cos(a) * 270 * f, 500 + Math.sin(a) * 292 * f]); }
  return dPath(crPts(pts, true, 8), true);
}
const onIsland = (x, y) => ((x - 300) / 228) ** 2 + ((y - 500) / 250) ** 2 < 1;

const LM = {
  kids: [
    (x, y) => at(x - 26, y + 14, 1.5, K.house('#fff4e0', '#5c4d7d')) + at(x + 20, y + 20, 0.9, K.bed()) + [[-44, 34], [-12, 36], [8, 38], [40, 34]].map(([a, b], k) => at(x + a, y + b, 1.3, K.flower(['#8e44ad', '#ffb703', '#4a7fd4', '#f4a261'][k]))).join(''),
    (x, y) => `<ellipse cx="${x}" cy="${y + 20}" rx="50" ry="22" fill="#a8d96b"/>` + [[-30, 22], [-14, 30], [6, 18], [24, 28], [36, 20]].map(([a, b]) => at(x + a, y + b, 1.2, K.daisy())).join('') + at(x - 22, y + 10, 1.6, K.bush('#5e9e2a')) + at(x + 14, y - 8, 1.6, K.fly()),
    (x, y) => at(x - 28, y + 24, 1.7, K.pine('#2f6b3a', '#24552d')) + at(x + 2, y + 28, 2, K.tree('#f08c00', '#d97a00')) + at(x + 30, y + 24, 1.6, K.tree('#e9a23b', '#cc8a2a')) + at(x - 6, y + 34, 1.4, K.mush()),
    (x, y) => at(x - 30, y + 24, 1.4, K.house('#ffd9a8', '#6b4f3a')) + at(x, y + 20, 1.1, K.tower()) + at(x + 28, y + 24, 1.4, K.house('#f0f0e6', '#2f4858')),
    (x, y) => at(x - 18, y + 28, 1.4, K.peak('#2a8f99', '#1f6f78', '#fff')) + at(x + 22, y + 30, 1.1, K.peak('#8cc5cc', '#6fb0b8', '#fff')),
    (x, y) => at(x, y + 30, 1.8, K.peak('#8a63d2', '#6a3fb5', '#f3ecff')) + `<path d="M${x} ${y - 49}v-16" stroke="#fff" stroke-width="2"/><path d="M${x} ${y - 65}l13 4l-13 4z" fill="#ffd23f"/>`,
    (x, y) => at(x - 34, y + 4, 1.3, K.planet('#3657d6', '#ffc94d')) + at(x + 32, y + 8, 1.3, K.rocket()) + starP(x + 6, y - 22, 5, '#ffd166') + starP(x - 70, y - 30, 4, '#fff')
  ],
  fantasy: [
    (x, y) => fieldSystem(rng(5), { cx: x, cy: y + 34, cols: 4, rows: 2, cw: 22, ch: 15, ang: -0.12, ok: () => true }, KIT.fantasy).svg + at(x - 18, y + 12, 1.3, VS.house()) + at(x + 8, y + 18, 1.3, VS.barn()) + at(x + 30, y + 4, 1.1, VS.mill()) + at(x - 40, y + 4, 1, VS.tree('#7f9a55')),
    (x, y) => fieldSystem(rng(9), { cx: x, cy: y + 26, cols: 4, rows: 3, cw: 22, ch: 15, ang: 0.2, ok: () => true }, KIT.fantasy).svg + at(x + 4, y + 10, 1.6, F.mill('#e3d4ad', '#2a2614')),
    (x, y) => [[-30, 20], [-12, 10], [8, 14], [26, 22], [-20, 34], [2, 32], [22, 38], [-4, 0]].map(([a, b]) => at(x + a, y + b, 1.5, F.tree('#1f3d1c', '#0f1f0c'))).join(''),
    (x, y) => at(x, y + 36, 0.62, castleArt()),
    (x, y) => at(x - 26, y + 28, 1.1, F.mount('#8a7350', '#5d4b33', '#1f1a10')) + at(x + 18, y + 30, 1.3, F.mount('#9a8360', '#6a5638', '#1f1a10')) + at(x - 2, y + 16, 1.0, F.mount('#7d6948', '#54442d', '#1f1a10')),
    (x, y) => at(x - 20, y + 30, 1.3, F.mount('#c9d2d8', '#97a4ad', '#1f2a30', '#fff')) + at(x + 24, y + 30, 1.0, F.mount('#b9c4cb', '#8794a0', '#1f2a30', '#fff')) + at(x + 6, y - 4, 1.2, F.tower('#9aa3a8', '#4a5560', '#1f2a30')),
    (x, y) => at(x - 70, y + 10, 0.9, F.cloud('#f4efe2', 0.85)) + at(x, y + 2, 1.1, F.isle('#6f8a46', '#6b5a40', '#1f1a10')) + at(x + 6, y - 6, 1.2, F.tower('#d8c08a', '#3a63c4', '#1f1a10')) + at(x - 20, y - 4, 1.1, F.tree('#2d4a24', '#1a2a12')) + at(x + 60, y + 20, 0.8, F.cloud('#f4efe2', 0.85))
  ],
  cyber: [
    (x, y) => [[-30, 26, 14, 18], [-12, 28, 16, 26], [6, 26, 14, 20], [24, 28, 18, 30]].map(([a, b, w, h], k) => at(x + a, y + b, 1, C.bld(w, h, k % 2 ? '#00e5ff' : '#ffb020', k))).join(''),
    (x, y) => [-30, -10, 10, 30].map((a, k) => at(x + a, y + 26, 1.2, C.stall(['#b6ff3b', '#00e5ff', '#ffb020', '#8b6dff'][k], k))).join('') + `<rect x="${x - 22}" y="${y - 20}" width="44" height="14" rx="3" fill="#0c1426" stroke="#b6ff3b" stroke-width="2"/><path d="M${x - 14} ${y - 13}h28" stroke="#b6ff3b" stroke-width="3" stroke-dasharray="4 3"/>`,
    (x, y) => `<path d="M${x - 40} ${y + 30}h80M${x - 40} ${y + 38}h80" stroke="#ffb020" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${x - 36 + k * 9} ${y + 27}v14" stroke="#5a4a20" stroke-width="2"/>`).join('')}<path d="M${x - 22} ${y + 22}v-24a22 22 0 0 1 44 0v24z" fill="#0c1426" stroke="#ffb020" stroke-width="2.4"/><path d="M${x - 12} ${y + 22}v-18a12 12 0 0 1 24 0v18z" fill="#05070d"/><text x="${x}" y="${y - 8}" text-anchor="middle" class="mcap c" fill="#ffb020">M</text>`,
    (x, y) => [[-26, 28, 20, 56, '#8b6dff'], [0, 28, 24, 78, '#4da3ff'], [26, 28, 20, 48, '#8b6dff']].map(([a, b, w, h, c], k) => at(x + a, y + b, 1, C.bld(w, h, c, k + 2))).join(''),
    (x, y) => at(x - 22, y + 28, 1, C.bld(16, 50, '#00ffa3', 1)) + at(x - 22, y - 22, 1, C.antenna('#00ffa3')) + at(x + 18, y + 28, 1, C.bld(18, 64, '#00ffa3', 3)) + at(x + 18, y - 36, 1, C.antenna('#00ffa3')),
    (x, y) => `<path d="M${x - 16} ${y + 30}L${x - 6} ${y - 50}L${x} ${y - 76}L${x + 6} ${y - 50}L${x + 16} ${y + 30}Z" fill="#0c1426" stroke="#4da3ff" stroke-width="2"/><path d="M${x} ${y - 76}v-14" stroke="#4da3ff" stroke-width="2"/><circle cx="${x}" cy="${y - 92}" r="3" fill="#b6ff3b"/>` + Array.from({ length: 8 }, (_, k) => `<path d="M${x - 10 + k * 0.8} ${y + 20 - k * 10}h${20 - k * 1.6}" stroke="#4da3ff" stroke-width="1.2" opacity=".6"/>`).join(''),
    (x, y) => at(x, y + 4, 1.2, C.ring('#c77dff', '#00e5ff'))
  ]
};
const PATCH = {
  kids: ['#6cc77a', '#b7e06a', '#f0c060', '#f5ddb5', '#86c9cf', '#d4c6f2'],
  fantasy: ['#7f9a4a', '#b59a4e', '#2f4f26', '#8c9660', '#7d6b4e', '#cfd6d6']
};

function overviewSVG(st, u, mini) {
  const r = rng(st.length * 977 + 11);
  const open = WORLDS.map((_, wi) => worldOpen(wi));
  const seen = S.seen || (S.seen = []);
  let last = 0; open.forEach((o, i) => { if (o) last = i; });
  const route = crPts(OV, false, 14), done = crPts(OV.slice(0, last + 1), false, 14);
  const isl = islandPath(r);
  const avoid = OV.map(p => p).concat(route.filter((_, i) => i % 2 === 0));
  let s = '';
  const ras = hasRaster(st, 'over');
  if (ras) s += `<image href="maps/${st}-over.webp" x="0" y="0" width="600" height="800" preserveAspectRatio="none"/>`;
  else if (st === 'kids') {
    s += `<defs><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16206a"/><stop offset=".16" stop-color="#3a5bd9"/><stop offset=".3" stop-color="#9fdcff"/><stop offset="1" stop-color="#7cc8f0"/></linearGradient><clipPath id="${u}cl"><path d="${isl}"/></clipPath></defs>`;
    s += `<rect width="600" height="800" fill="url(#${u}sky)"/>` + dots(r, 60, [0, 0, 600, 140], '#fff', 1.4, 1);
    s += Array.from({ length: 34 }, () => { const x = r() * 580, y = 230 + r() * 560; return `<path d="M${f1(x)} ${f1(y)}q5 -4 10 0t10 0" stroke="#fff" stroke-opacity=".55" fill="none" stroke-width="2"/>`; }).join('');
    s += `<path d="${isl}" fill="#f3e2a8" stroke="#f3e2a8" stroke-width="24" stroke-linejoin="round"/><path d="${isl}" fill="#8fd67a"/>`;
    s += `<g clip-path="url(#${u}cl)">` + PATCH.kids.map((c, wi) => `<path d="${blob(r, OV[wi][0], OV[wi][1] + 10, 120, 92)}" fill="${c}"/>`).join('') + `</g>`;
    s += `<path d="${dPath(crPts([[235, 330], [300, 400], [330, 500], [470, 560], [620, 600]], false, 10))}" fill="none" stroke="#59b8ec" stroke-width="9" stroke-linecap="round"/>`;
    s += scatter(r, 46, [40, 200, 560, 790], avoid, 62, 16, onIsland).sort((a, b) => a[1] - b[1]).map(([x, y]) => at(x, y, 0.8, r() < 0.5 ? K.tree('#3f9a4a', '#2f7d3a') : K.pine('#2f7d3a', '#256a30'))).join('');
    s += at(70, 230, 1.3, K.cloud()) + at(540, 190, 1, K.cloud()) + at(520, 770, 1.1, K.cloud('#ffffffcc'));
  } else if (st === 'fantasy') {
    s += `<defs><radialGradient id="${u}sea" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#2f5963"/><stop offset="1" stop-color="#0e2028"/></radialGradient><clipPath id="${u}cl"><path d="${isl}"/></clipPath>
      <pattern id="${u}hx" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v8" stroke="#000" stroke-width="1" opacity=".12"/></pattern></defs>`;
    s += `<rect width="600" height="800" fill="url(#${u}sea)"/>` + dots(r, 40, [0, 0, 600, 150], '#f3e6c4', 1.1, 0.7);
    s += `<circle cx="300" cy="470" r="318" fill="none" stroke="#e9dcb4" stroke-opacity=".28" stroke-width="1.5"/><circle cx="300" cy="470" r="326" fill="none" stroke="#e9dcb4" stroke-opacity=".18"/>`;
    s += `<path d="M92 72a24 24 0 1 0 22 32a19 19 0 1 1 -22 -32z" fill="#f3e6c4" opacity=".85"/>`;
    s += Array.from({ length: 40 }, () => { const x = r() * 580, y = 190 + r() * 600; return `<path d="M${f1(x)} ${f1(y)}q4 -3 8 0t8 0" stroke="#8fb5bb" stroke-opacity=".35" fill="none" stroke-width="1.2"/>`; }).join('');
    s += `<path d="${isl}" fill="none" stroke="#c9b27a" stroke-opacity=".45" stroke-width="14" stroke-linejoin="round"/><path d="${isl}" fill="#5f7a3a" stroke="#1f1a10" stroke-width="3"/>`;
    s += `<g clip-path="url(#${u}cl)">` + PATCH.fantasy.map((c, wi) => `<path d="${blob(r, OV[wi][0], OV[wi][1] + 10, 118, 90)}" fill="${c}" opacity=".95"/>`).join('') + `<rect width="600" height="800" fill="url(#${u}hx)"/></g>`;
    s += `<path d="${dPath(crPts([[230, 335], [300, 400], [330, 500], [470, 560], [620, 600]], false, 10))}" fill="none" stroke="#3f7f8f" stroke-width="5" stroke-linecap="round"/>`;
    s += scatter(r, 60, [40, 200, 560, 790], avoid, 60, 14, onIsland).sort((a, b) => a[1] - b[1]).map(([x, y]) => at(x, y, 0.9, r() < 0.6 ? F.tree('#2d4a24', '#141a0c') : F.mount('#7d6b4e', '#54442d', '#141a0c'))).join('');
    s += at(500, 760, 0.8, F.ship()) + at(70, 330, 0.7, F.ship()) + at(530, 270, 0.6, F.ship());
    s += at(80, 640, 1.6, F.cloud('#e9e4d4', 0.7)) + at(510, 170, 1.4, F.cloud('#e9e4d4', 0.6)) + at(60, 780, 1.3, F.cloud('#e9e4d4', 0.8));
    s += at(530, 690, 0.9, F.compass('#e9dcb4', '#c9a227'));
  } else {
    s += `<defs><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f2e"/><stop offset=".2" stop-color="#060912"/></linearGradient></defs>`;
    s += `<rect width="600" height="800" fill="url(#${u}sky)"/>` + dots(r, 70, [0, 0, 600, 160], '#cfe8ff', 1.2, 0.9);
    s += `<path d="M0 175H600" stroke="#00e5ff" stroke-opacity=".3" stroke-width="1.5"/>`;
    for (let y = 190; y < 800; y += 34) s += `<path d="M0 ${y}H600" stroke="${(y - 190) % 136 ? '#0f1c33' : '#16305a'}" stroke-width="${(y - 190) % 136 ? 2 : 5}"/>`;
    for (let x = 10; x < 600; x += 34) s += `<path d="M${x} 180V800" stroke="${(x - 10) % 136 ? '#0f1c33' : '#16305a'}" stroke-width="${(x - 10) % 136 ? 2 : 5}"/>`;
    for (let y = 194; y < 800; y += 34) for (let x = 14; x < 600; x += 34) if (r() < 0.7) s += `<rect x="${x}" y="${y}" width="${f1(10 + r() * 16)}" height="${f1(10 + r() * 16)}" fill="#0c1426" stroke="#1a2a48"/>`;
    s += OV.slice(0, 6).map(([x, y], wi) => { const a = ACC.cyber[wi]; return `<rect x="${x - 95}" y="${y - 62}" width="190" height="124" rx="18" fill="${a}" fill-opacity=".07" stroke="${a}" stroke-width="2"/><rect x="${x - 95}" y="${y - 62}" width="190" height="124" rx="18" fill="none" stroke="${a}" stroke-width="10" stroke-opacity=".12"/>`; }).join('');
  }
  if (!ras) s = paintWrap(st, u, s, 600, 800, true);
  // route
  const rs = { kids: ['#fff', 8, '2 14', '#f6e7bf', 12], fantasy: ['#e9dcb4', 3, '8 7', '#f3e6c4', 4], cyber: ['#00e5ff', 3, '', '#00e5ff', 3] }[st];
  s += `<path d="${dPath(route)}" fill="none" stroke="${rs[0]}" stroke-opacity=".45" stroke-width="${rs[1]}" stroke-linecap="round" stroke-dasharray="${rs[2] || '3 9'}"/>`;
  if (last > 0) s += (st === 'cyber' ? `<path d="${dPath(done)}" fill="none" stroke="#00e5ff" stroke-width="12" stroke-opacity=".2" stroke-linecap="round"/>` : '') + `<path class="${st === 'cyber' ? 'flow' : ''}" d="${dPath(done)}" fill="none" stroke="${rs[3]}" stroke-width="${rs[4]}" stroke-linecap="round"${rs[2] && st !== 'cyber' ? ` stroke-dasharray="${rs[2]}"` : ''}/>`;
  // landmarks, labels, fog, hit areas
  const lift = [];
  OV.forEach(([x, y], wi) => {
    const fresh0 = !mini && open[wi] && !seen.includes(wi);
    if ((open[wi] || fresh0) && !ras) s += LM[st][wi](x, y);
    const name = esc(RN(wi)), n = WORLDS[wi].n, a = ACC[st][wi], cls = { kids: 'k', fantasy: 'f', cyber: 'c' }[st];
    const lab = `<text class="mlab ${cls}" x="${x}" y="${y + 66}" text-anchor="middle" fill="${st === 'cyber' ? a : st === 'fantasy' ? '#f3e6c4' : '#1b1d3a'}">${open[wi] ? name : esc(t('fogged'))}</text><text class="msub ${cls}" x="${x}" y="${y + 86}" text-anchor="middle" fill="${st === 'cyber' ? '#9fb7d6' : st === 'fantasy' ? '#e9dcb4' : '#3a3d5c'}">${n}×${n}${open[wi] && !nextGoal(wi) ? ' ★' : ''}</text>`;
    const fresh = !mini && open[wi] && !seen.includes(wi);
    if (open[wi] && !fresh) { s += lab; } else {
      if (fresh) { lift.push(wi); s += lab; }
      s += `<g class="fog${fresh ? ' lift' : ''}" aria-hidden="true">${fogSVG(st, x, y, r)}${fresh ? '' : `<text class="mlab ${cls}" x="${x}" y="${y + 74}" text-anchor="middle" fill="${st === 'cyber' ? '#7f8fb0' : st === 'fantasy' ? '#3b3a33' : '#5c6080'}"${st === 'fantasy' ? ' style="stroke:#e8e2d0"' : ''}>${esc(t('fogged'))} · ${n}×${n}</text>` + lockIc(x, y - 4, st === 'cyber' ? '#7f8fb0' : st === 'fantasy' ? '#5a584c' : '#8a8fae', 2)}</g>`;
    }
    s += `<circle class="hit" data-w="${wi}" cx="${x}" cy="${y + 10}" r="78" fill="transparent" role="button" tabindex="${mini ? -1 : 0}" aria-label="${name} ${n}×${n}"/>`;
  });
  if (lift.length) { S.seen = seen.concat(lift); save(); }
  return `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(SG(st).title)}">${s}</svg>`;
}
function fogSVG(st, x, y, r) {
  if (st === 'cyber') return `<rect x="${x - 100}" y="${y - 66}" width="200" height="164" rx="18" fill="#080c18" stroke="#2a3550" stroke-dasharray="6 5"/>` + Array.from({ length: 14 }, () => `<rect x="${f1(x - 92 + r() * 170)}" y="${f1(y - 58 + r() * 140)}" width="${f1(8 + r() * 30)}" height="2" fill="#2a3a60" opacity=".8"/>`).join('');
  const c = st === 'fantasy' ? '#dcd6c4' : '#ffffff', sh = st === 'fantasy' ? '#a9a390' : '#d7e6f5';
  const puffs = [[-60, 20, 34], [-28, -10, 42], [14, -22, 44], [54, 4, 38], [-40, 46, 34], [0, 30, 46], [44, 48, 36], [70, 34, 26], [-72, 52, 22]];
  return puffs.map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b + 6}" r="${rr}" fill="${sh}"/>`).join('') + puffs.map(([a, b, rr]) => `<circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="${c}"/>`).join('');
}

// ---------- land maps ----------
const KD = [
  { base: '#a6e08f', b: ['#8fd67a', '#c3eba8'], deco: [['bed', 6, 70, 1.4], ['fence', 5, 60, 1.3], ['tree', 12, 34, 1.3], ['flower', 80, 12, 1.2]] },
  { base: '#bfe57a', b: ['#a8d96b', '#d6f09a'], deco: [['pond', 2, 120, 1.4], ['bush', 16, 30, 1.4], ['fly', 6, 60, 1.4], ['daisy', 140, 10, 1.3]] },
  { base: '#f0cf86', b: ['#e9b44c', '#f7dfa6'], deco: [['pine', 30, 24, 1.5], ['autumn', 30, 24, 1.5], ['mush', 14, 20, 1.6]] },
  { base: '#efe3cc', b: ['#e2d3b2', '#f7eedd'], deco: [['fountain', 1, 0, 1.5], ['house', 28, 34, 1.5], ['tree', 12, 30, 1.2]] },
  { base: '#b6e0dc', b: ['#8fcfd2', '#d3efec'], deco: [['peak', 16, 60, 1.5], ['pine', 24, 22, 1.2]] },
  { base: '#ece8fb', b: ['#dcd0f6', '#ffffff'], deco: [['speak', 14, 60, 1.5], ['igloo', 2, 80, 1.4], ['spine', 14, 24, 1.2]] },
  { base: '#0b1240', b: ['#1a2670', '#121a56'], deco: [['planet', 6, 90, 1.5], ['rocket', 1, 0, 1.6]] }
];
const kDeco = (name, r) => ({
  bed: () => K.bed(), fence: () => K.fence(), tree: () => K.tree(pick(r, ['#3f9a4a', '#4cae55']), '#2f7d3a'), flower: () => K.flower(pick(r, ['#8e44ad', '#ffb703', '#4a7fd4', '#f4a261', '#ffffff'])),
  pond: () => K.pond(), bush: () => K.bush(pick(r, ['#5e9e2a', '#79b83a'])), fly: () => K.fly(), daisy: () => K.daisy(),
  pine: () => K.pine('#2f6b3a', '#24552d'), autumn: () => K.tree(pick(r, ['#f08c00', '#e9a23b', '#c98a1c']), '#b8741a'), mush: () => K.mush(),
  fountain: () => K.fountain(), house: () => K.house(pick(r, ['#f6e6d0', '#ffd9a8', '#f0f0e6', '#ffe6c4']), pick(r, ['#3d5a80', '#6b4f3a', '#5c4d7d', '#2f4858'])),
  peak: () => K.peak(pick(r, ['#2a8f99', '#3a9fa8']), '#1f6f78', '#fff'), speak: () => K.peak(pick(r, ['#8a63d2', '#9a78dc']), '#6a3fb5', '#f3ecff'),
  spine: () => K.pine('#4a2a86', '#3a1f6e') + '<path d="M0 -30L5 -17H-5Z" fill="#fff"/>', igloo: () => K.igloo(),
  planet: () => K.planet(pick(r, ['#3657d6', '#ffd166', '#2a9d8f', '#8e44ad', '#4fc1e9']), r() < 0.5 ? '#ffc94d' : ''), rocket: () => K.rocket()
}[name]());

function landBase(wi) {
  useLand(wi);
  const route = crPts(ROAD, false, 10);
  const branch = wi < 6 ? crPts([CROWN, [(CROWN[0] + GATE[0]) / 2 + 10, (CROWN[1] + GATE[1]) / 2 - 18], GATE], false, 10) : [];
  // keep labels readable: free space beside each node, on the side where its label goes
  const lab = [];
  DN.forEach(([x, y]) => { for (let d = 50; d < 230; d += 18) lab.push([x > 300 ? x - d : x + d, y + 6]); });
  for (let d = -70; d <= 70; d += 20) lab.push([CROWN[0] + d, CROWN[1] + 40]);
  for (let d = 0; d < 200; d += 20) lab.push([GATE[0] + 20 - d, GATE[1] - 48]);
  return { route, branch, avoid: route.concat(branch, DN, [CROWN, GATE], lab) };
}

// Painted raster backgrounds (tools/paintmap.py -> www/maps/<style>-<land>.webp).
// SVG keeps the route, nodes and labels on top, so they stay crisp and clickable.
const RASTER = { fantasy: [0, 1, 2, 3, 4, 5, 6, 'over'], kids: [0, 1, 2, 3, 4, 5, 6, 'over'], cyber: [0, 1, 2, 3, 4, 5, 6, 'over'] };
const hasRaster = (st, wi) => (RASTER[st] || []).includes(wi);
function rasterLand(st, wi, u, mini) {
  const { route, branch } = landBase(wi), n = WORLDS[wi].n, ink = '#3b2f1e';
  let s = `<image href="maps/${st}-${wi}.webp" x="0" y="0" width="600" height="900" preserveAspectRatio="none"/>`;
  const road = pts => {
    const d = dPath(pts);
    if (st === 'fantasy') return `<path d="${d}" fill="none" stroke="#f1e2bb" stroke-opacity=".55" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#7a5a32" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#d9bf8a" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>`;
    if (st === 'kids') return `<path d="${d}" fill="none" stroke="#c9a76a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f6e7bf" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>`;
    const a = ACC.cyber[wi];
    return `<path d="${d}" fill="none" stroke="${a}" stroke-width="16" stroke-opacity=".18" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  };
  s += road(route) + (branch.length ? road(branch) : '');
  if (st === 'fantasy' && !mini) {
    s += `<g><rect x="16" y="16" width="300" height="88" fill="#efe0b8" stroke="${ink}" stroke-width="2.4"/><rect x="22" y="22" width="288" height="76" fill="none" stroke="${ink}"/><text class="mcart" x="166" y="60" text-anchor="middle">${esc(RN(wi))}</text><text class="mcap" x="166" y="84" text-anchor="middle">${esc(t('chapterN', { n: wi + 1 }))} · ${n}×${n}</text></g>`;
    s += at(540, 842, 0.85, F.compass('#f3e6c4', '#c9a227'));
  }
  return s;
}

function landSVG(st, wi, u, mini) {
  useLand(wi);
  if (hasRaster(st, wi)) return rasterLand(st, wi, u, mini);
  const r = rng(wi * 7919 + st.length * 131 + 3), { route, branch, avoid } = landBase(wi);
  const a = ACC[st][wi], n = WORLDS[wi].n;
  let s = '';
  if (st === 'kids') {
    const d = KD[wi];
    if (wi === 6) s += `<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a2e"/><stop offset="1" stop-color="#1f2f8a"/></linearGradient></defs><rect width="600" height="900" fill="url(#${u}g)"/>` + dots(r, 220, [0, 0, 600, 900], '#fff', 1.4, 1);
    else s += `<rect width="600" height="900" fill="${d.base}"/>`;
    s += Array.from({ length: 10 }, (_, k) => `<path d="${blob(r, r() * 600, r() * 900, 90 + r() * 80, 60 + r() * 60)}" fill="${d.b[k % 2]}" opacity="${wi === 6 ? 0.5 : 0.9}"/>`).join('');
    if (wi === 5) s += dots(r, 50, [0, 0, 600, 130], '#b9a6f0', 1.6, 1);
    if (wi === 4) s += `<path d="${dPath(crPts([[620, 120], [470, 220], [520, 380], [560, 640], [470, 920]], false, 10))}" fill="none" stroke="#59b8ec" stroke-width="14" stroke-linecap="round"/>`;
    if (wi === 3) s += [180, 380, 600].map(y => `<path d="M0 ${y}H600" stroke="#ddcca6" stroke-width="16"/>`).join('') + [120, 480].map(x => `<path d="M${x} 0V900" stroke="#ddcca6" stroke-width="16"/>`).join('');
    if (wi === 3) for (let y = 30; y < 900; y += 24) for (const x of [120, 480]) avoid.push([x, y]);
    if (wi === 3) for (let x = 0; x < 600; x += 24) for (const y of [180, 380, 600]) avoid.push([x, y]);
    let landOk = () => true;
    if (wi === 4) { const rv = crPts([[620, 120], [470, 220], [520, 380], [560, 640], [470, 920]], false, 10); avoid.push(...rv); }
    s += landDetail('kids', wi, r, avoid, landOk);
    if (wi === 6) s += `<path d="${dPath(route)}" fill="none" stroke="#ffd166" stroke-width="14" stroke-opacity=".18" stroke-linecap="round"/><path d="${dPath(route)}" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>`;
    else s += `<path d="${dPath(route)}" fill="none" stroke="#d9bf86" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/><path d="${dPath(route)}" fill="none" stroke="#f6e7bf" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="${dPath(route)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>`;
    if (branch.length) s += `<path d="${dPath(branch)}" fill="none" stroke="${wi === 6 ? '#ffd166' : '#f6e7bf'}" stroke-width="${wi === 6 ? 4 : 20}" stroke-linecap="round" stroke-dasharray="${wi === 6 ? '2 10' : '2 0'}"/>`;
  } else if (st === 'fantasy') {
    const ink = '#3b2f1e', sea = '#b3c2b4';
    s += `<defs><radialGradient id="${u}p" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#f1e2bb"/><stop offset="1" stop-color="#c9a66b"/></radialGradient><filter id="${u}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${wi + 2}"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .09 0"/></filter></defs>`;
    s += `<rect width="600" height="900" fill="url(#${u}p)"/><rect width="600" height="900" filter="url(#${u}n)"/>`;
    let landOk = () => true, riv = [];
    if (wi < 6) {
      const cx = y => 92 + 26 * Math.sin(y / 95 + wi) + 12 * Math.sin(y / 33 + wi * 2);
      const coast = []; for (let y = -10; y <= 910; y += 15) coast.push([cx(y), y]);
      landOk = (x, y) => x > cx(y) + 26;
      s += `<path d="M0 -10${coast.map(p => 'L' + f1(p[0]) + ' ' + f1(p[1])).join('')}L0 910Z" fill="${sea}"/>`;
      s += [12, 24].map((o, k) => `<path d="${dPath(coast.map(p => [p[0] - o, p[1]]))}" fill="none" stroke="${ink}" stroke-width=".7" opacity="${0.5 - k * 0.2}"/>`).join('');
      s += `<path d="${dPath(coast)}" fill="none" stroke="${ink}" stroke-width="2.4"/>`;
      s += Array.from({ length: 16 }, () => { const y = 40 + r() * 820, x = 10 + r() * (cx(y) - 50); return `<path d="M${f1(x)} ${f1(y)}q4 -3 8 0t8 0" stroke="${ink}" stroke-opacity=".45" fill="none"/>`; }).join('');
      s += at(40, 520, 0.8, F.ship());
      if (wi !== 4) {
        riv = crPts([[620, 60 + wi * 30], [520, 230], [560, 420], [470, 640], [cx(840) - 4, 840]], false, 10);
        s += `<path d="${dPath(riv)}" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="${dPath(riv)}" fill="none" stroke="${sea}" stroke-width="6" stroke-linecap="round"/>`;
        avoid.push(...riv.filter((_, i) => i % 2 === 0));
      }
    } else {
      s += Array.from({ length: 14 }, () => at(r() * 600, r() * 900, 0.8 + r() * 0.8, F.cloud('#e4d3a8', 0.8))).join('');
      s += DN.concat([CROWN]).map(([x, y]) => at(x, y + 24, 1.2, F.isle('#9aa66a', '#b39a6a', ink))).join('');
      s += at(GATE[0], GATE[1] + 24, 0.6, F.isle('#9aa66a', '#b39a6a', ink));
    }
    if (wi === 3) for (let x = 420; x <= 580; x += 16) for (let y = 360; y <= 515; y += 16) avoid.push([x, y]);
    s += landDetail('fantasy', wi, r, avoid, wi === 6 ? () => true : (x, y) => landOk(x, y) && !(x < 330 && y < 120) && !(x > 480 && y > 780), { riv, route });
    s += `<path d="${dPath(route)}" fill="none" stroke="#5a3d1e" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>`;
    if (branch.length) s += `<path d="${dPath(branch)}" fill="none" stroke="#5a3d1e" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>`;
    if (!mini) {
      s += `<g><rect x="16" y="16" width="300" height="88" fill="#efe0b8" stroke="${ink}" stroke-width="2.4"/><rect x="22" y="22" width="288" height="76" fill="none" stroke="${ink}"/><text class="mcart" x="166" y="60" text-anchor="middle">${esc(RN(wi))}</text><text class="mcap" x="166" y="84" text-anchor="middle">${esc(t('chapterN', { n: wi + 1 }))} · ${n}×${n}</text></g>`;
      s += at(540, 842, 0.85, F.compass(ink, '#c9a227'));
      s += `<g transform="translate(26 862)"><path d="M0 0h80M0 -4v8M40 -3v6M80 -4v8" stroke="${ink}" stroke-width="1.4"/><rect x="0" y="-2" width="40" height="4" fill="${ink}"/></g>`;
    }
  } else {
    const pal = ACC.cyber;
    s += `<rect width="600" height="900" fill="#070b16"/>`;
    if (wi === 6) {
      s += dots(r, 200, [0, 0, 600, 900], '#cfe8ff', 1.3, 0.9);
      s += [380, 300, 220, 150].map((R, k) => `<circle cx="300" cy="500" r="${R}" fill="none" stroke="${k % 2 ? '#c77dff' : '#00e5ff'}" stroke-opacity="${0.15 + k * 0.08}" stroke-width="${10 - k * 2}"/>`).join('');
      s += Array.from({ length: 12 }, (_, k) => { const ang = k * Math.PI / 6; return `<path d="M${f1(300 + Math.cos(ang) * 150)} ${f1(500 + Math.sin(ang) * 150)}L${f1(300 + Math.cos(ang) * 380)} ${f1(500 + Math.sin(ang) * 380)}" stroke="#1c2c4c" stroke-width="6"/>`; }).join('');
      s += Array.from({ length: 16 }, (_, k) => { const ang = k * Math.PI / 8 + 0.2, x = 300 + Math.cos(ang) * 300, y = 500 + Math.sin(ang) * 300; return near(x, y, avoid, 40) ? '' : `<rect x="${f1(x - 16)}" y="${f1(y - 12)}" width="32" height="24" rx="4" fill="#0c1426" stroke="${pick(r, pal)}" stroke-width="1.6"/>`; }).join('');
    } else {
      const det = landDetail('cyber', wi, r, avoid, () => true);
      s += cyberCity(r, wi, avoid);
      if (wi === 5) s += [120, 90, 60, 34].map((R, k) => `<circle cx="300" cy="120" r="${R}" fill="${k === 3 ? '#0c1426' : 'none'}" stroke="#4da3ff" stroke-opacity="${0.25 + k * 0.2}" stroke-width="3"/>`).join('');
      s += det;
    }
    if (wi === 6) s += landDetail('cyber', wi, r, avoid, () => true);
    s += `<path d="${dPath(route)}" fill="none" stroke="${a}" stroke-width="16" stroke-opacity=".16" stroke-linecap="round" stroke-linejoin="round"/><path d="${dPath(route)}" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path class="flow" d="${dPath(route)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    if (branch.length) s += `<path d="${dPath(branch)}" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="6 6"/>`;
  }
  const crisp = st === 'fantasy' && wi === 3 ? at(500, 505, 0.85, castleArt()) : '';
  return paintWrap(st, u, s, 600, 900, !(st === 'kids' && wi === 6)) + crisp;
}

function nodeSVG(st, wi, l, sel) {
  const [x, y] = DN[l], n = WORLDS[wi].n, open = levelOpen(wi, l), met = reqMet(n, l), b = best(n, l), a = ACC[st][wi];
  const cur = open && curLevel(wi) === l && !met;
  let g = '';
  if (st === 'kids') {
    if (sel) g += `<circle r="42" fill="#fff" fill-opacity=".55" stroke="${a}" stroke-width="4" stroke-dasharray="6 6"/>`;
    if (cur) g += `<circle class="pulse" r="30" fill="none" stroke="${a}" stroke-width="5"/>`;
    g += `<circle r="30" fill="${!open ? '#e6e7ef' : met ? a : '#fff'}" stroke="${open ? a : '#b9bccc'}" stroke-width="6"/>`;
    g += open ? `<text class="mnum k" y="10" text-anchor="middle" fill="${met ? '#fff' : a}">${l + 1}</text>` : lockIc(0, -3, '#9a9db3', 1.4);
  } else if (st === 'fantasy') {
    if (sel) g += `<circle r="42" fill="none" stroke="#3b2f1e" stroke-width="2" stroke-dasharray="3 5"/>`;
    if (cur) g += `<circle class="pulse" r="30" fill="none" stroke="#c9a227" stroke-width="4"/>`;
    g += `<circle r="29" fill="${!open ? '#d8c9a3' : met ? '#c9a227' : '#f3e6c4'}" stroke="#3b2f1e" stroke-width="3"/><circle r="23" fill="none" stroke="#3b2f1e" stroke-width="1" stroke-dasharray="2 3"/>`;
    g += open ? `<text class="mnum f" y="8" text-anchor="middle" fill="#2b2013">${['I', 'II', 'III', 'IV', 'V'][l]}</text>` : lockIc(0, -3, '#6b5d45', 1.4);
  } else {
    const hex = R => Array.from({ length: 6 }, (_, k) => { const ang = Math.PI / 6 + k * Math.PI / 3; return (k ? 'L' : 'M') + f1(Math.cos(ang) * R) + ' ' + f1(Math.sin(ang) * R); }).join('') + 'Z';
    if (sel) g += `<path d="${hex(42)}" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="4 4"/>`;
    if (cur) g += `<path class="pulse" d="${hex(31)}" fill="none" stroke="${a}" stroke-width="4"/>`;
    g += `<path d="${hex(31)}" fill="${!open ? '#0b1020' : met ? a : '#0b1222'}" fill-opacity="${met ? 0.85 : 1}" stroke="${open ? a : '#2a3550'}" stroke-width="3"${open ? '' : ' stroke-dasharray="5 4"'}/>`;
    g += open ? `<text class="mnum c" y="8" text-anchor="middle" fill="${met ? '#06101c' : a}">0${l + 1}</text>` : lockIc(0, -3, '#3a4a6a', 1.4);
  }
  if (open) g += [0, 1, 2].map(i => starP(-17 + i * 17, 46, 7.5, i < b ? '#f5b400' : st === 'cyber' ? '#24304a' : st === 'fantasy' ? '#b9a77e' : '#ffffffb0', st === 'kids' ? '#0002' : '')).join('');
  const q = quest(wi, l), left = x > 300, cls = { kids: 'k', fantasy: 'f', cyber: 'c' }[st];
  const lx = left ? -44 : 44, anc = left ? 'end' : 'start';
  g += `<text class="mq ${cls}" x="${lx}" y="2" text-anchor="${anc}">${esc(open ? q.title : t('fogged'))}</text><text class="mql ${cls}" x="${lx}" y="22" text-anchor="${anc}">${esc(LV(l))}</text>`;
  if (cur) g += at(26, -30, 1, hero(st));
  return `<g class="qn" data-q="${l}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${esc(q.title)}, ${esc(LV(l))}">${g}</g>`;
}
function hero(st) {
  if (st === 'kids') return `<path d="M-12 -4l-2 -14l10 7zM12 -4l2 -14l-10 7z" fill="#f28c28" stroke="#fff" stroke-width="2"/><circle r="13" fill="#f28c28" stroke="#fff" stroke-width="3"/><path d="M-7 3q7 9 14 0q-7 -4 -14 0z" fill="#fff"/><circle cx="-4.5" cy="-2" r="1.8" fill="#1b1d3a"/><circle cx="4.5" cy="-2" r="1.8" fill="#1b1d3a"/><circle cy="4" r="1.8" fill="#1b1d3a"/>`;
  if (st === 'fantasy') return `<path d="M0 8c-9 -12 -13 -18 -13 -24a13 13 0 0 1 26 0c0 6 -4 12 -13 24z" fill="#2f5d9a" stroke="#1a2a40" stroke-width="2"/><circle cy="-16" r="5.5" fill="#f1e2bb"/>`;
  return `<circle cx="-13" cy="-8" r="6" fill="none" stroke="#00e5ff" stroke-width="1.6"/><circle cx="13" cy="-8" r="6" fill="none" stroke="#00e5ff" stroke-width="1.6"/><rect x="-10" y="-5" width="20" height="10" rx="4" fill="#0b1222" stroke="#00e5ff" stroke-width="2"/><circle r="2.6" fill="#b6ff3b"/>`;
}
function landMapSVG(st, wi, u, sel) {
  useLand(wi);
  let s = landSVG(st, wi, u, false);
  const n = WORLDS[wi].n, all = !nextGoal(wi), a = ACC[st][wi], cls = { kids: 'k', fantasy: 'f', cyber: 'c' }[st];
  // finale (master)
  const [cx, cy] = CROWN;
  const crown = st === 'kids' ? `<path d="M-22 10L-26 -14L-11 -2L0 -20L11 -2L26 -14L22 10Z" fill="${all ? '#f5b400' : '#e6e7ef'}" stroke="${all ? '#b07f00' : '#b9bccc'}" stroke-width="3" stroke-linejoin="round"/>`
    : st === 'fantasy' ? `<circle r="26" fill="${all ? '#c9a227' : '#d8c9a3'}" stroke="#3b2f1e" stroke-width="3"/>${starP(0, 0, 14, all ? '#f3e6c4' : '#b9a77e', '#3b2f1e')}`
    : `<path d="M0 -26L26 0L0 26L-26 0Z" fill="${all ? a : '#0b1020'}" fill-opacity="${all ? 0.8 : 1}" stroke="${all ? a : '#2a3550'}" stroke-width="3"/><circle r="6" fill="${all ? '#fff' : '#2a3550'}"/>`;
  s += `<g class="qn" data-q="5" transform="translate(${cx} ${cy})" role="button" tabindex="0" aria-label="${esc(t('masterTitle'))}">${sel === 5 ? `<circle r="40" fill="none" stroke="${st === 'kids' ? a : st === 'fantasy' ? '#3b2f1e' : a}" stroke-width="3" stroke-dasharray="5 5"/>` : ''}${crown}<text class="mql ${cls}" y="${st === 'cyber' ? 46 : 44}" text-anchor="middle">${esc(t('masterTitle'))}</text>${all ? at(26, -30, 1, hero(st)) : ''}</g>`;
  // gate to the next land
  if (wi < 6) {
    const go = worldOpen(wi + 1), [gx, gy] = GATE;
    const icon = st === 'kids' ? `<rect x="-2.5" y="-6" width="5" height="34" fill="#8a5a2b"/><path d="M-26 -30h40l10 10l-10 10h-40z" fill="${go ? ACC.kids[wi + 1] : '#c9ccd8'}" stroke="#fff" stroke-width="2"/>`
      : st === 'fantasy' ? `<path d="M-18 24v-28a18 18 0 0 1 36 0v28" fill="none" stroke="#3b2f1e" stroke-width="7"/><path d="M-18 24v-28a18 18 0 0 1 36 0v28" fill="none" stroke="${go ? '#efe0b8' : '#c9b78f'}" stroke-width="4"/>`
      : `<rect x="-22" y="-22" width="44" height="44" rx="8" fill="#0b1222" stroke="${go ? ACC.cyber[wi + 1] : '#2a3550'}" stroke-width="3"/><path d="M-8 -10l12 10l-12 10" fill="none" stroke="${go ? ACC.cyber[wi + 1] : '#2a3550'}" stroke-width="4"/>`;
    s += `<g class="gate" data-gate="1" transform="translate(${gx} ${gy})" role="button" tabindex="0" aria-label="${esc(t('gateTo', { w: RN(wi + 1) }))}"><rect x="-190" y="-64" width="230" height="100" fill="transparent"/>${icon}${go ? '' : lockIc(st === 'kids' ? -6 : 0, st === 'kids' ? -24 : 0, st === 'cyber' ? '#3a4a6a' : '#6b5d45', 1.1)}<text class="mql ${cls}" x="30" y="-44" text-anchor="end">${esc(t('gateTo', { w: go ? RN(wi + 1) : '???' }))}</text></g>`;
  }
  for (let l = 4; l >= 0; l--) s += nodeSVG(st, wi, l, sel === l);
  return `<svg viewBox="0 0 600 900" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(RN(wi))}">${s}</svg>`;
}
// Background art for the board stage and the win sheet.
const artCache = {};
function stageArt(wi, uid, align) {
  const st = MS();
  if (st === 'kids') return scene(wi, uid, align);
  const key = st + wi + uid;
  return artCache[key] || (artCache[key] = `<svg viewBox="0 120 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${landSVG(st, wi, 'a' + uid + wi, true)}</svg>`);
}

// ---------- map view ----------
const MV = { view: 'over', wi: 0, q: 0 };
function openMap(wi, view) {
  if (wi !== undefined) { MV.wi = wi; MV.q = curLevel(wi); }
  MV.view = view || (wi === undefined ? 'over' : 'region');
  $('#mapV').hidden = false; document.body.classList.add('noscroll');
  drawMap(true);
}
function closeMap() { $('#mapV').hidden = true; document.body.classList.remove('noscroll'); }
function drawMap(svgToo) {
  const st = MS(), v = $('#mapV'), wi = MV.wi;
  v.dataset.st = st;
  v.style.setProperty('--a', MV.view === 'region' ? ACC[st][wi] : ACC[st][0]);
  v.style.setProperty('--at', st === 'cyber' ? '#06101c' : '#fff');
  $('#mTitle').textContent = MV.view === 'region' ? `${RN(wi)} ${WORLDS[wi].n}×${WORLDS[wi].n}` : MV.view === 'story' ? t('story') : SG().title;
  $('#mBack').hidden = MV.view === 'over';
  if (svgToo) $('#mSvg').innerHTML = MV.view === 'region' ? landMapSVG(st, wi, 'mv', MV.q) : MV.view === 'over' ? overviewSVG(st, 'mv', false) : $('#mSvg').innerHTML;
  const seg = `<div class="seg" role="group" aria-label="${esc(t('mapStyle'))}">${MAP_STYLES.map(x => `<button data-st="${x}" class="${x === st ? 'on' : ''}">${esc(t({ kids: 'stKids', fantasy: 'stFantasy', cyber: 'stCyber' }[x]))}</button>`).join('')}</div>`;
  const note = LANG !== 'en' && LANG !== 'pl' ? `<p class="mnote">${esc(t('storyNote'))}</p>` : '';
  let h = '';
  if (MV.view === 'over') {
    h += `<p class="mlead">${esc(SG().intro)}</p>${note}<h3>${esc(t('chapters'))}</h3><div class="chaps">` + WORLDS.map((w, k) => {
      const o = worldOpen(k), goal = nextGoal(k);
      const sub = !o ? (worldOpen(k - 1) ? t('lockedM', { w: RN(k - 1) }) : '') : goal || t('master');
      return `<button class="chap${o ? '' : ' lock'}" data-w="${k}" style="--c:${ACC[st][k]}"><b>${k + 1}</b><span><strong>${esc(o ? RN(k) : t('fogged'))} · ${w.n}×${w.n}</strong><small>${esc(sub)}</small></span></button>`;
    }).join('') + `</div>`;
  } else if (MV.view === 'region') {
    const n = WORLDS[wi].n, l = MV.q;
    h += `<p class="mlead">${esc(SG().r[wi].intro)}</p>${note}`;
    if (l === 5) {
      const ok = isMaster(wi);
      h += `<div class="qcard"><small>${esc(RN(wi))} · ${n}×${n}</small><h3>${esc(t('masterTitle'))}</h3>` + (ok ? (() => { const L = sagaLand(st, wi); return `<p class="qreq">${L.icon} ${esc(t('gift'))}: ${esc(L.gift)}</p><p><b>${esc(t('strength'))}:</b> ${esc(L.n)}</p><p>${esc(L.fin)}</p>`; })() + `<p class="moral">${esc(SG().r[wi].m)}</p>` + (wi < 6 ? `<button class="btn main" data-gate="1">${esc(t('gateTo', { w: RN(wi + 1) }))}</button>` : '') : `<p>${esc(t('masterHint'))}</p><p class="qreq">${esc(nextGoal(wi) || '')}</p>`) + `</div>`;
    } else {
      const q = quest(wi, l), open = levelOpen(wi, l), b = best(n, l);
    h += `<div class="qcard"><small>${esc(t('questN', { n: l + 1 }))} · ${esc(LV(l))}</small><h3>${esc(open ? q.title : t('fogged'))}</h3>`;
    h += open ? `<p>${esc(q.line)}</p><p class="qreq">${esc(reqText(n, l))} · ${esc(t('thBoards'))}: ${played(n, l)}</p><div class="qstars">${'★'.repeat(b)}<i>${'★'.repeat(3 - b)}</i></div><button class="btn main" data-start="1">${esc(t('startQuest'))}</button>`
      : `<p>${esc(nextGoal(wi) || '')}</p>`;
    h += `</div>`;
    }
    h += `<div class="qlist">` + LEVELS.map((_, k) => { const o = levelOpen(wi, k); return `<button data-q="${k}" class="${k === l ? 'on' : ''}"${o ? '' : ' disabled'}><b>${k + 1}</b>${esc(o ? quest(wi, k).title : t('fogged'))}<small>${'★'.repeat(best(n, k))}</small></button>`; }).join('') + `<button data-q="5" class="${l === 5 ? 'on' : ''}"><b>★</b>${esc(t('masterTitle'))}<small>${isMaster(wi) ? '✓' : ''}</small></button></div>`;
  } else {
    const sg = SG();
    h += `<h3>${esc(t('prologue'))}</h3><p>${esc(sg.intro)}</p>${note}`;
    WORLDS.forEach((w, k) => { if (worldOpen(k)) h += `<h3>${esc(t('chapterN', { n: k + 1 }))}: ${esc(RN(k))}</h3><p>${esc(sg.r[k].intro)}</p>` + (isMaster(k) ? `<p class="moral"><b>${esc(t('moral'))}:</b> ${esc(sg.r[k].m)}</p>` : ''); });
    if (!nextGoal(6)) h += `<h3>${esc(t('epilogue'))}</h3><p>${esc(sg.end)}</p>`;
    h += `<h3>${esc(t('treasures'))}</h3><ul class="gifts">${giftsHTML(st)}</ul>`;
  }
  $('#mPanel').innerHTML = seg + h;
  if (svgToo) focusMap();
}
// On a phone the map scrolls: bring the current place into view.
function focusMap() {
  const box = $('#mSvg'), svg = box.querySelector('svg');
  if (!svg || box.scrollHeight <= box.clientHeight + 4) return;
  let y;
  if (MV.view === 'region') { useLand(MV.wi); y = (DN[MV.q] || CROWN)[1] / 900; }
  else { let last = 0; WORLDS.forEach((_, k) => { if (worldOpen(k)) last = k; }); y = OV[last][1] / 800; }
  box.scrollTop = y * svg.getBoundingClientRect().height - box.clientHeight / 2;
}
function mapClick(e) {
  const el = e.target.closest('[data-w],[data-q],[data-gate],[data-start],[data-st]');
  if (!el) return;
  if (el.dataset.st) { S.mapStyle = el.dataset.st; save(); onStyle(); return; }
  if (el.dataset.start) { closeMap(); startGame(WORLDS[MV.wi].n, MV.q, 'journey'); return; }
  if (el.dataset.gate) { if (worldOpen(MV.wi + 1)) openMap(MV.wi + 1, 'region'); else toast(t('lockedM', { w: RN(MV.wi) })); return; }
  if (el.dataset.q !== undefined) {
    const l = +el.dataset.q;
    if (l < 5 && !levelOpen(MV.wi, l)) { toast(nextGoal(MV.wi) || ''); return; }
    MV.q = l; const top = $('#mSvg').scrollTop; drawMap(true); $('#mSvg').scrollTop = top; return;
  }
  if (el.dataset.w !== undefined) {
    const k = +el.dataset.w;
    if (!worldOpen(k)) { toast(t('lockedM', { w: RN(k - 1) })); return; }
    if (e.currentTarget.id === 'miniMap') openMap(k, 'region'); else openMap(k, 'region');
  }
}
