
// ---------- shared detail engine (all styles, all lands) ----------
const KIT = {};
// RULE: every look change goes through these shared generators, so it reaches every land and every map style,
// including lands added later. A style kit (KIT.kids / KIT.fantasy / KIT.cyber) only supplies the drawings.

// Clip segment a-b to a convex polygon (Cyrus-Beck). Returns [p0, p1] or null.
function clipSeg(poly, a, b) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    let nx = q[1] - p[1], ny = p[0] - q[0];
    if ((cx - p[0]) * nx + (cy - p[1]) * ny > 0) { nx = -nx; ny = -ny; }
    const num = (a[0] - p[0]) * nx + (a[1] - p[1]) * ny, den = dx * nx + dy * ny;
    if (Math.abs(den) < 1e-9) { if (num > 0) return null; continue; }
    const t = -num / den;
    if (den > 0) t1 = Math.min(t1, t); else t0 = Math.max(t0, t);
    if (t0 > t1) return null;
  }
  return [[a[0] + dx * t0, a[1] + dy * t0], [a[0] + dx * t1, a[1] + dy * t1]];
}
const polyD = q => 'M' + q.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';
const cen = q => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];
const inQuad = (r, q) => { const t = r(), u = r(), a = [q[0][0] + (q[1][0] - q[0][0]) * t, q[0][1] + (q[1][1] - q[0][1]) * t], b = [q[3][0] + (q[2][0] - q[3][0]) * t, q[3][1] + (q[2][1] - q[3][1]) * t]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };

// One field: crop colour, then rows (furrows) that run along one edge of the plot.
// crop = [fill, row colour, kind]. Kinds: rows, fine, plough, dots (plants in rows), meadow (grass tufts), flowers.
function fieldFill(r, q, crop, kit) {
  const [fill, line, kind] = crop, c = cen(q);
  const inner = q.map(p => [c[0] + (p[0] - c[0]) * 0.86, c[1] + (p[1] - c[1]) * 0.86]);
  let s = `<path d="${polyD(q)}" fill="${fill}"/>`;
  if (kind === 'meadow' || kind === 'flowers') {
    for (let k = 0; k < 10; k++) {
      const [x, y] = inQuad(r, inner);
      s += kind === 'meadow' ? `<path d="M${f1(x - 2)} ${f1(y)}l1 -3M${f1(x)} ${f1(y)}v-3.5M${f1(x + 2)} ${f1(y)}l-1 -3" stroke="${line}" stroke-width=".7" fill="none"/>`
        : `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.9" fill="${pick(r, line.split(','))}"/>`;
    }
    return s;
  }
  const e = r() < 0.5 ? 0 : 1, a = q[e], b = q[e + 1];
  let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
  const nx = -dy, ny = dx, R = 70, sp = { rows: 3.4, fine: 2.4, plough: 2.6, dots: 5.5 }[kind] || 3;
  let d = '';
  for (let t = -R; t <= R; t += sp) {
    const seg = clipSeg(inner, [c[0] + nx * t - dx * R, c[1] + ny * t - dy * R], [c[0] + nx * t + dx * R, c[1] + ny * t + dy * R]);
    if (seg) d += `M${f1(seg[0][0])} ${f1(seg[0][1])}L${f1(seg[1][0])} ${f1(seg[1][1])}`;
  }
  const w = { rows: 0.8, fine: 0.55, plough: 1.1, dots: 3.4 }[kind] || 0.7;
  return s + `<path d="${d}" stroke="${line}" stroke-width="${w}" fill="none"${kind === 'dots' ? ' stroke-dasharray=".1 5" stroke-linecap="round"' : ''} opacity="${kind === 'dots' ? 1 : 0.75}"/>`;
}

// A patchwork of fields: plots share their corners (no gaps), each plot is a slightly irregular
// quadrilateral, and hedgerows with bushes run between the plots.
function fieldSystem(r, o, kit) {
  const { cx, cy, cols, rows, cw, ch, ang, ok } = o, ca = Math.cos(ang), sa = Math.sin(ang);
  const V = [];
  for (let j = 0; j <= rows; j++) { V[j] = []; for (let i = 0; i <= cols; i++) { const lx = (i - cols / 2) * cw + (r() - 0.5) * cw * 0.34, ly = (j - rows / 2) * ch + (r() - 0.5) * ch * 0.34; V[j][i] = [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]; } }
  let body = '', hedge = '', bush = ''; const pts = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const q = [V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]], c = cen(q);
    if (!ok(c[0], c[1], Math.min(cw, ch) * 0.62) || q.some(p => !ok(p[0], p[1], 9))) continue;
    body += fieldFill(r, q, pick(r, kit.crops), kit); hedge += polyD(q); pts.push(c, ...q);
    for (let k = 0; k < 4; k++) if (r() < kit.bushP) {
      const a = q[k], b = q[(k + 1) % 4];
      for (let m = 0; m < 3; m++) { const t = r(); bush += kit.bush(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, r); }
    }
  }
  return { svg: body + (hedge ? `<path d="${hedge}" fill="none" stroke="${kit.hedge}" stroke-width="${kit.hw}" stroke-linejoin="round"/>` : '') + bush, pts };
}

// Find a free spot for a quest landmark near its node. The landmark box (about 40 wide, 45 tall) must stay clear.
function markSpot(cx, cy, free) {
  for (const R of [85, 105, 125, 145]) for (let a = 0; a < 16; a++) {
    const ang = Math.PI * (0.75 + a / 8), x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
    if (free(x, y, 30) && free(x, y - 24, 30) && free(x - 16, y - 10, 26) && free(x + 16, y - 10, 26) && !near(x, y - 20, DN, 75) && !near(x, y - 20, DN.map(([p, q]) => [p, q + 46]), 45)) return [x, y];
  }
  return null;
}

// Fills a land with detail: a landmark beside each quest (what the quest is about), then the land use
// of that land (fields, farms, forests, mountains, hamlets, animals...). Kit recipes drive it.
function landDetail(st, wi, r, avoid, landOk, extra) {
  const kit = KIT[st], rec = kit.lands[wi] || kit.lands[kit.lands.length - 1];
  const out = [], put = (x, y, sc, body, rot, key) => out.push([key === undefined ? y : key, at(x, y, sc, body, rot)]);
  const box = extra && extra.box || kit.box || [20, 120, 580, 880];
  const free = (x, y, d) => landOk(x, y) && x > box[0] && x < box[2] && y > box[1] && y < box[3] && !near(x, y, avoid, d);
  const ctx = { r, wi, avoid, free, put, out, landOk, kit, box, extra: extra || {} };
  if (kit.pre) kit.pre(ctx);
  DN.forEach(([x, y], l) => {
    const name = rec.marks[l], f = kit.mark[name];
    if (!f) return;
    const p = markSpot(x, y, free);
    if (!p) return;
    if (kit.markBase) kit.markBase(ctx, p[0], p[1]);
    put(p[0], p[1], rec.ms || kit.ms || 1.45, f(r));
    for (let k = -1; k <= 1; k++) avoid.push([p[0] + k * 22, p[1] - 12], [p[0] + k * 22, p[1] - 34]);
  });
  for (const [kind, n, a1, a2] of rec.use) USE[kind](ctx, n, a1, a2);
  return out.sort((p, q) => p[0] - q[0]).map(p => p[1]).join('');
}

// Land-use generators shared by all styles. The kit supplies the drawings.
const treeOf = c => (c.kit.treeFor && c.kit.treeFor[c.wi]) || c.kit.tree;
const USE = {
  fields(c, n, big) {
    for (const [x, y] of scatter(c.r, n, [c.box[0] + 30, c.box[1] + 20, c.box[2] - 30, c.box[3] - 20], c.avoid, 40, 120, c.landOk)) {
      const fs = fieldSystem(c.r, { cx: x, cy: y, cols: 2 + Math.floor(c.r() * (big ? 3 : 2)), rows: 2 + Math.floor(c.r() * 2), cw: 34 + c.r() * 16, ch: 26 + c.r() * 10, ang: (c.r() - 0.5) * 0.9, ok: c.free }, c.kit);
      if (!fs.pts.length) continue;
      c.out.push([-1000 + y, fs.svg]); c.avoid.push(...fs.pts);
    }
  },
  farm(c, n) {
    for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 40, 110, c.landOk)) { if (!c.free(x + 20, y, 30) || !c.free(x - 20, y, 30)) continue; c.kit.farm(c, x, y); c.avoid.push([x, y], [x + 20, y + 10], [x - 15, y + 5], [x, y - 20]); }
  },
  hamlet(c, n, size) {
    for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 46, 120, c.landOk)) {
      const k = size || 4;
      for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2 + c.r(), d = 12 + c.r() * 14, hx = x + Math.cos(a) * d * 1.3, hy = y + Math.sin(a) * d * 0.8; if (c.free(hx, hy, 18)) { c.put(hx, hy, c.kit.hs || 1, c.kit.house(c.r)); c.avoid.push([hx, hy], [hx, hy - 14]); } }
    }
  },
  forest(c, n, size) {
    for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 36, 120, c.landOk)) {
      const rx = (size || 50) * (0.7 + c.r() * 0.6), ry = rx * (0.55 + c.r() * 0.3), cnt = Math.round(rx * ry / 38);
      for (let i = 0; i < cnt; i++) { const a = c.r() * Math.PI * 2, d = Math.sqrt(c.r()), tx = x + Math.cos(a) * rx * d, ty = y + Math.sin(a) * ry * d; if (c.free(tx, ty, 16)) c.put(tx, ty, 0.85 + c.r() * 0.3, treeOf(c)(c.r)); }
      c.avoid.push([x, y]);
    }
  },
  trees(c, n) { for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 24, 14, c.landOk)) c.put(x, y, 0.9 + c.r() * 0.25, treeOf(c)(c.r)); },
  range(c, n, size) {
    for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 40, 110, c.landOk)) {
      const rx = (size || 60) * (0.7 + c.r() * 0.5), cnt = Math.round(rx / 9);
      for (let i = 0; i < cnt; i++) { const a = c.r() * Math.PI * 2, d = Math.sqrt(c.r()), mx = x + Math.cos(a) * rx * d, my = y + Math.sin(a) * rx * 0.45 * d; if (c.free(mx, my, 30) && c.free(mx, my - 30, 30)) c.put(mx, my, 0.75 + c.r() * 0.55, c.kit.mount(c.r)); }
      c.avoid.push([x, y]);
    }
  },
  herd(c, n) { for (const [x, y] of scatter(c.r, n, c.box, c.avoid, 18, 10, c.landOk)) { const k = 2 + Math.floor(c.r() * 3); for (let i = 0; i < k; i++) { const hx = x + (c.r() - 0.5) * 22, hy = y + (c.r() - 0.5) * 12; if (c.free(hx, hy, 12)) c.put(hx, hy, 1, c.kit.animal(c.r)); } } },
  deco(c, n, name, sep) { for (const [x, y] of scatter(c.r, n, c.box, c.avoid, sep || 24, sep || 20, c.landOk)) { c.put(x, y, 0.9 + c.r() * 0.3, c.kit.deco[name](c.r)); c.avoid.push([x, y]); } }
};
