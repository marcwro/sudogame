#!/usr/bin/env python3
"""Paints the raster map backgrounds of Sudoku Ascent (painted, Inkarnate-like look).

Usage: python3 tools/paintmap.py [style ...] [--only land,...]
Writes www/maps/<style>-<0..6>.webp (land maps, 600x900 view) and <style>-over.webp (600x800).
Needs numpy, pillow, scipy. Node, path routes and labels stay SVG on top (src/map.js).
"""
import json, math, pathlib, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
from scipy.spatial import cKDTree

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'www' / 'maps'
S = 1.5            # pixels per map unit
SS = 2             # supersampling for stamps


# ---------------------------------------------------------------- basics
def geom():
    p = pathlib.Path('/tmp/sudo-geom.json')
    subprocess.run(['node', str(ROOT / 'tools' / 'geom.js'), str(p)], check=True)
    return json.loads(p.read_text())


def hx(c):
    c = c.lstrip('#')
    return np.array([int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)


def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(c1, c2, t):
    t = np.asarray(t, np.float32)[..., None]
    return np.asarray(c1, np.float32) * (1 - t) + np.asarray(c2, np.float32) * t


def vnoise(h, w, cell, rng):
    gh, gw = int(h / cell) + 3, int(w / cell) + 3
    g = rng.random((gh, gw)).astype(np.float32)
    a = np.asarray(Image.fromarray(g, 'F').resize((int(gw * cell), int(gh * cell)), Image.BICUBIC))
    oy, ox = int(rng.integers(0, max(1, int(cell)))), int(rng.integers(0, max(1, int(cell))))
    return a[oy:oy + h, ox:ox + w]


def fbm(h, w, cell, rng, octaves=5, gain=0.5):
    tot, amp, s = 0, 1.0, 0
    for _ in range(octaves):
        if cell < 1.5:
            break
        tot = tot + amp * vnoise(h, w, cell, rng)
        s += amp
        amp *= gain
        cell /= 2
    n = tot / s
    return (n - n.mean()) / (n.std() + 1e-6) * 0.18 + 0.5   # normalised, ~[0,1]


def poly_dist(h, w, pts, width=1):
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).line([(x * S, y * S) for x, y in pts], fill=255, width=width)
    return ndimage.distance_transform_edt(np.asarray(m) == 0).astype(np.float32)


def pts_dist(h, w, pts):
    m = np.ones((h, w), bool)
    for x, y in pts:
        xi, yi = int(x * S), int(y * S)
        if 0 <= xi < w and 0 <= yi < h:
            m[yi, xi] = False
    return ndimage.distance_transform_edt(m).astype(np.float32)


def qmask(v, frac, soft=0.04, where=None):
    """Mask covering about `frac` of the (where-)area, highest values of v first."""
    if frac <= 0:
        return np.zeros_like(v)
    vals = v[where] if where is not None and where.any() else v
    t = np.quantile(vals, 1 - frac)
    sd = vals.std() + 1e-6
    return sstep(t - soft * sd * 4, t + soft * sd * 4, v)


def river_pts(p, rng, rough=0.22, depth=6):
    pts = [np.array(x, float) for x in p]
    for _ in range(depth):
        q = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            d = b - a
            L = np.linalg.norm(d)
            nrm = np.array([-d[1], d[0]]) / (L + 1e-6)
            q += [(a + b) / 2 + nrm * rng.normal(0, rough) * L, b]
        pts = q
    return [list(x) for x in pts]


def crpts(p, steps=10):
    n, out = len(p), []
    g = lambda i: p[max(0, min(n - 1, i))]
    for i in range(n - 1):
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
        for s in range(steps):
            t = s / steps
            out.append([0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t
                               + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)])
    out.append(p[-1])
    return out


def meander(p, rng, amp=14, steps=12):
    """Spline through p with extra wiggle points."""
    q = []
    for i in range(len(p) - 1):
        a, b = np.array(p[i], float), np.array(p[i + 1], float)
        q.append(list(a))
        d = b - a
        nrm = np.array([-d[1], d[0]]) / (np.linalg.norm(d) + 1e-6)
        for f in (0.33, 0.66):
            q.append(list(a + d * f + nrm * rng.uniform(-amp, amp)))
    q.append(p[-1])
    return crpts(q, steps)


class Layer:
    """Supersampled RGBA stamp layer."""
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.im = Image.new('RGBA', (w * SS, h * SS), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.im)

    def P(self, pts):
        return [(x * SS, y * SS) for x, y in pts]

    def poly(self, pts, fill):
        self.d.polygon(self.P(pts), fill=fill)

    def ell(self, x, y, rx, ry, fill):
        self.d.ellipse([(x - rx) * SS, (y - ry) * SS, (x + rx) * SS, (y + ry) * SS], fill=fill)

    def line(self, pts, fill, width):
        self.d.line(self.P(pts), fill=fill, width=max(1, int(width * SS)), joint='curve')

    def rgba(self):
        return self.im.resize((self.w, self.h), Image.LANCZOS)


def col(c, a=255, k=1.0, rng=None, var=0.0):
    v = hx(c) * k
    if rng is not None and var:
        v = v * (1 + rng.uniform(-var, var))
    v = np.clip(v, 0, 1)
    return (int(v[0] * 255), int(v[1] * 255), int(v[2] * 255), int(a))


def comp(base, layer_im, blur_shadow=False):
    """Alpha-composite a PIL RGBA over a float RGB array."""
    a = np.asarray(layer_im).astype(np.float32) / 255
    al = a[..., 3:4]
    return base * (1 - al) + a[..., :3] * al


# ---------------------------------------------------------------- stamps
def tree(L, x, y, r, c, rng, kind='round', pal=None):
    pal = pal or {}
    sh = pal.get('shadow', '#1b220f')
    if kind == 'pine':
        L.ell(x + r * 0.45, y + r * 0.35, r * 0.9, r * 0.55, col(sh, 120))
        top, bl, br = (x, y - r * 1.7), (x - r * 0.85, y + r * 0.5), (x + r * 0.85, y + r * 0.5)
        L.poly([top, bl, (x, y + r * 0.62)], col(c, 255, 1.12, rng, 0.06))
        L.poly([top, (x, y + r * 0.62), br], col(c, 255, 0.72, rng, 0.06))
        return
    if kind == 'lolly':
        L.ell(x + r * 0.35, y + r * 0.5, r * 1.0, r * 0.6, col(sh, 110))
        L.line([(x, y + r * 0.9), (x, y + r * 0.1)], col('#7a5230'), r * 0.28)
        L.ell(x, y - r * 0.15, r, r, col(c, 255, 0.82, rng, 0.05))
        L.ell(x - r * 0.12, y - r * 0.3, r * 0.82, r * 0.8, col(c, 255, 1.0, rng, 0.04))
        L.ell(x - r * 0.35, y - r * 0.5, r * 0.36, r * 0.32, col(c, 220, 1.3))
        return
    L.ell(x + r * 0.42, y + r * 0.42, r * 1.02, r * 0.86, col(sh, 125))
    L.ell(x, y, r, r * 0.95, col(c, 255, 0.78, rng, 0.07))
    for _ in range(2):
        L.ell(x + rng.uniform(-0.4, 0.2) * r, y + rng.uniform(-0.4, 0.2) * r, r * 0.62, r * 0.58, col(c, 255, 1.0, rng, 0.06))
    L.ell(x - r * 0.32, y - r * 0.34, r * 0.38, r * 0.34, col(c, 200, 1.32))


def mountain(L, x, y, w, rng, pal, snow=0.0):
    h = w * rng.uniform(0.5, 0.95)
    px = x + rng.uniform(-0.22, 0.22) * w
    pk = (px, y - h)
    lb, rb = (x - w / 2, y), (x + w / 2, y)
    mid = (px + w * rng.uniform(0.02, 0.14), y + w * 0.04)
    L.ell(x + w * 0.18, y + w * 0.02, w * 0.62, w * 0.16, col(pal['shadow'], 90))

    def jag(a, b, n=4, amp=0.05):
        out = [a]
        for i in range(1, n):
            t = i / n
            out.append((a[0] + (b[0] - a[0]) * t + rng.uniform(-amp, amp) * w, a[1] + (b[1] - a[1]) * t + rng.uniform(-amp, amp) * w * 0.6))
        return out
    left = jag(lb, pk) + [pk]
    right = jag(pk, rb)[1:] + [rb]
    L.poly(left + [mid], col(pal['lit'], 255, 1, rng, 0.05))
    L.poly([pk] + right + [mid], col(pal['shade'], 255, 1, rng, 0.05))
    # ridges and gullies on the lit face
    for _ in range(2):
        t = rng.uniform(0.25, 0.7)
        a = (pk[0] + (lb[0] - pk[0]) * t * 0.6, pk[1] + (lb[1] - pk[1]) * t * 0.6)
        b = (a[0] + w * rng.uniform(0.05, 0.16), a[1] + h * rng.uniform(0.18, 0.35))
        L.line([a, b], col(pal['shade'], 150), max(0.8, w * 0.025))
    L.line([pk, mid], col(pal['dark'], 140), max(0.8, w * 0.02))
    if snow > 0:
        f = min(0.55, snow)
        sl = (pk[0] + (lb[0] - pk[0]) * f, pk[1] + (lb[1] - pk[1]) * f)
        sr = (pk[0] + (rb[0] - pk[0]) * f * 0.9, pk[1] + (rb[1] - pk[1]) * f * 0.9)
        sm = (pk[0] + (mid[0] - pk[0]) * f * 1.15, pk[1] + (mid[1] - pk[1]) * f * 1.15)
        L.poly([pk, sl, ((sl[0] + sm[0]) / 2, (sl[1] + sm[1]) / 2 - h * 0.06), sm], col(pal.get('snow', '#f4f2ea')))
        L.poly([pk, sm, ((sm[0] + sr[0]) / 2, (sm[1] + sr[1]) / 2 - h * 0.05), sr], col(pal.get('snowsh', '#aeb8c6')))


def hill(L, x, y, w, rng, pal):
    h = w * rng.uniform(0.3, 0.42)
    L.ell(x + w * 0.12, y + h * 0.15, w * 0.55, h * 0.55, col(pal['shadow'], 80))
    L.d.pieslice([(x - w / 2) * SS, (y - h) * SS, (x + w / 2) * SS, (y + h) * SS], 180, 360, fill=col(pal['hshade'], 255, 1, rng, 0.04))
    L.d.pieslice([(x - w / 2) * SS, (y - h) * SS, (x + w * 0.18) * SS, (y + h * 0.95) * SS], 180, 360, fill=col(pal['hlit'], 255, 1, rng, 0.04))


def house(L, x, y, w, l, ang, roof, rng, wall=None):
    ca, sa = math.cos(ang), math.sin(ang)
    R = lambda u, v: (x + u * ca - v * sa, y + u * sa + v * ca)
    hw, hl = w / 2, l / 2
    L.poly([R(-hl + 2, -hw + 2), R(hl + 2.6, -hw + 2), R(hl + 2.6, hw + 2.6), R(-hl + 2, hw + 2.6)], col('#141008', 120))
    L.poly([R(-hl, -hw), R(hl, -hw), R(hl, 0), R(-hl, 0)], col(roof, 255, 1.18, rng, 0.06))
    L.poly([R(-hl, 0), R(hl, 0), R(hl, hw), R(-hl, hw)], col(roof, 255, 0.78, rng, 0.06))
    L.line([R(-hl, 0), R(hl, 0)], col(roof, 255, 0.55), 0.7)


def tower(L, x, y, r, roof, rng, wall='#c9bea5'):
    L.ell(x + r * 0.5, y + r * 0.5, r * 1.1, r * 0.9, col('#141008', 120))
    L.ell(x, y, r, r, col(wall, 255, 0.85))
    L.d.pieslice([(x - r * 0.86) * SS, (y - r * 0.86) * SS, (x + r * 0.86) * SS, (y + r * 0.86) * SS], 135, 315, fill=col(roof, 255, 1.2))
    L.d.pieslice([(x - r * 0.86) * SS, (y - r * 0.86) * SS, (x + r * 0.86) * SS, (y + r * 0.86) * SS], 315, 135, fill=col(roof, 255, 0.75))


# ---------------------------------------------------------------- painted terrain
PAL = {
    'fantasy': dict(
        grass=['#b7b55c', '#8d9a43', '#6d7f35'], meadow='#c8c070', shadow='#1e1a0c',
        forest=['#4e6a2a', '#3f5a24', '#5b7430', '#36501f'], pine=['#2f4a2a', '#3a5530'],
        lit='#cdbb92', shade='#7a6648', dark='#4d3d28', hlit='#a7a55a', hshade='#6d7436',
        sea='#2b6b86', shallow='#6fb9c0', sand='#d8c999', river='#5fb0c2', bank='#3e5c46', foam='#eaf3ee',
        fields=['#c9b15a', '#b59a45', '#93a04a', '#a68a5a', '#c2b870', '#7f9240'],
        roofs=['#8a6a4a', '#6f6a62', '#a07d4c', '#5d6470'], cloud='#f6f1e6', cloudsh='#a9a9b5', light='#ffd98a',
        snowg=['#e9edf0', '#d5dde4', '#c4cfd8'], flowers=['#f3eede', '#e9c94a', '#9b86c9']),
    'kids': dict(
        grass=['#a8e07a', '#86cf5e', '#6cbb4c'], meadow='#c4ec8a', shadow='#2a4a20',
        forest=['#4fb04a', '#3e9c44', '#63c255', '#2f8a3e'], pine=['#2f8a4e', '#3a9a5a'],
        lit='#a6dc7a', shade='#5ea64c', dark='#3f7d38', hlit='#b4e48a', hshade='#79c25a',
        sea='#3aa4e6', shallow='#8fdcf5', sand='#f6e3a6', river='#5ec4f2', bank='#3a8fc0', foam='#ffffff',
        fields=['#e9d36a', '#9bd46a', '#b98a5a', '#c9e07a', '#7cc45a', '#a87a50'],
        roofs=['#3d7fd4', '#8e5ad0', '#f0a030', '#2fa6a0'], cloud='#ffffff', cloudsh='#c8d6ee', light='#fff2b0',
        flowers=['#ffffff', '#ffd23f', '#9b6be0', '#4a90e2', '#ffa62b'], hs=1.5,
        snowg=['#f4f8ff', '#e2ecfb', '#d0ddf4']),
}


def keepout(h, w, g, extra=()):
    """Distance to nodes, labels and the route (map units)."""
    pts = [p for p in g['DN']] + [g['CROWN'], g['GATE']] + list(extra)
    node_d = pts_dist(h, w, pts) / S
    lab = np.zeros((h, w), bool)
    for x, y in g['DN']:
        x0, x1 = (x + 36, x + 36 + 200) if x <= 300 else (x - 36 - 200, x - 36)
        lab[int(max(0, (y - 22) * S)):int((y + 30) * S), int(max(0, x0 * S)):int(min(w, x1 * S))] = True
    cx, cy = g['CROWN']
    lab[int((cy + 26) * S):int((cy + 52) * S), int((cx - 70) * S):int((cx + 70) * S)] = True
    gx, gy = g['GATE']
    lab[int(max(0, (gy - 62) * S)):int((gy - 30) * S), int((gx - 190) * S):int(min(w, (gx + 40) * S))] = True
    route = poly_dist(h, w, g['route'] + [[None, None]][:0], 1) / S
    branch = poly_dist(h, w, g['branch'], 1) / S
    return node_d, lab, np.minimum(route, branch)


def keepout_over(h, w, g):
    node_d = pts_dist(h, w, g['OV']) / S
    lab = np.zeros((h, w), bool)
    for x, y in g['OV']:
        lab[int((y + 46) * S):int((y + 94) * S), int(max(0, (x - 95) * S)):int(min(w, (x + 95) * S))] = True
    return node_d, lab, poly_dist(h, w, g['ovRoute'], 1) / S


def regions(spec, xx, yy, n2):
    """Per-pixel blend of region settings (overview map)."""
    cs = np.array([c for c, _ in spec['regions']], np.float32)
    d = np.stack([np.hypot(xx - x, yy - y) for x, y in cs]) + (n2[None] - 0.5) * 80
    w = np.exp(-(d - d.min(0, keepdims=True)) / 22)
    w /= w.sum(0, keepdims=True)
    keys = ('mount', 'forest', 'fields', 'snow', 'flowers', 'sky')
    return {k: sum(w[i] * r.get(k, 0) for i, (_, r) in enumerate(spec['regions'])) for k in keys}


def paint_land(style, wi, spec, g, seed):
    VH = spec.get('vh', 900)
    W, H = int(600 * S), int(VH * S)
    rng = np.random.default_rng(seed)
    P = dict(PAL[style]); P.update(spec.get('pal', {}))
    node_d, lab, road = keepout_over(H, W, g) if spec.get('over') else keepout(H, W, g)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / S
    n1 = fbm(H, W, 220 * S, rng); n2 = fbm(H, W, 90 * S, rng); n3 = fbm(H, W, 30 * S, rng); fine = fbm(H, W, 6 * S, rng, 3)
    RG = regions(spec, xx, yy, n2) if spec.get('regions') else None
    # land / water
    land = np.ones((H, W), np.float32)
    if spec.get('coast'):
        cxp = 92 + 26 * np.sin(yy / 95 + wi) + 12 * np.sin(yy / 33 + wi * 2) + (n2 - 0.5) * 30
        land = sstep(-2, 2, xx - cxp)
    if spec.get('islands'):
        isl = np.zeros((H, W), np.float32)
        for (x, y), r in spec['islands']:
            d = np.hypot((xx - x) / r, (yy - y) / (r * 0.8)) + (n2 - 0.5) * 0.7
            isl = np.maximum(isl, sstep(1.0, 0.9, d))
        land = isl
    if spec.get('lake'):
        (lx, ly), lr = spec['lake']
        d = np.hypot((xx - lx) / lr, (yy - ly) / (lr * 0.7)) + (n2 - 0.5) * 0.6
        land = np.minimum(land, sstep(0.95, 1.05, d))
    # base ground colour
    gr = P['grass'] if not spec.get('snowy') else P['snowg']
    base = mix(hx(gr[0]), hx(gr[1]), sstep(0.3, 0.7, n1))
    base = mix(base, hx(gr[2]), sstep(0.5, 0.8, n2) * 0.7)
    base = mix(base, hx(P['meadow']), sstep(0.62, 0.8, n3) * 0.35 * (0 if spec.get('snowy') else 1))
    if RG is not None:
        sg = mix(hx(P['snowg'][0]), hx(P['snowg'][1]), sstep(0.3, 0.7, n1))
        base = mix(base, sg, sstep(0.35, 0.65, RG['snow'] + (n2 - 0.5) * 0.5))
    base *= (0.94 + 0.12 * fine)[..., None]
    # relief: hillshade of a height field (mountains are higher)
    mount_m = np.zeros((H, W), np.float32)
    if spec.get('mount', 0) > 0:
        mm = n1 * 0.6 + n2 * 0.4
        if spec.get('mount_band'):
            a, b = spec['mount_band']
            mm = mm + sstep(a - 120, a, yy) * sstep(b + 120, b, yy) * 0.25 - 0.1
        if spec.get('mount_edge'):
            e = np.minimum(np.minimum(xx, 600 - xx), np.minimum(yy, VH - yy))
            mm = mm + sstep(130, 10, e) * 0.35
        mount_m = qmask(mm, spec['mount'], 0.06) if RG is None else sstep(0.6, 0.68, mm + (RG['mount'] - 0.5) * 0.8) * (land > 0.5)
    ht = n1 * 0.5 + n2 * 0.35 + n3 * 0.15 + mount_m * 0.5
    gy, gx = np.gradient(ndimage.gaussian_filter(ht, 3))
    shade = np.clip(1 + (-gx - gy) * (55 if spec.get('snowy') else spec.get('relief', 28)) * S, 0.8, 1.12)
    base *= shade[..., None]
    # fields (patchwork)
    field_m = np.zeros((H, W), np.float32)
    if spec.get('fields', 0) > 0:
        nf = int(600 * VH / (spec.get('fsize', 30) ** 2))
        seeds = np.column_stack([rng.uniform(0, W, nf), rng.uniform(0, H, nf)])
        tree_ = cKDTree(seeds)
        _, lbl = tree_.query(np.column_stack([xx.ravel() * S, yy.ravel() * S]))
        lbl = lbl.reshape(H, W)
        fz = n2 * 0.6 + n1 * 0.4 + sstep(200, 30, road) * 0.12 - mount_m * 0.5
        field_m = (qmask(fz, spec['fields'], 0.02, land > 0.5) if RG is None else sstep(0.6, 0.62, fz + (RG['fields'] - 0.5) * 0.8)) * land
        field_m = field_m.astype(np.float32)
        field_m = np.where(field_m > 0.5, 1.0, 0.0).astype(np.float32)
        cell_on = np.bincount(lbl.ravel(), field_m.ravel(), len(seeds)) / np.maximum(1, np.bincount(lbl.ravel(), None, len(seeds)))
        field_m = (cell_on[lbl] > 0.5).astype(np.float32)
        fcols = np.array([hx(c) for c in P['fields']])
        cidx = rng.integers(0, len(fcols), len(seeds))
        ang = rng.uniform(0, math.pi, len(seeds))
        fc = fcols[cidx[lbl]] * (0.92 + 0.16 * rng.random(len(seeds)))[lbl][..., None]
        a = ang[lbl]
        stripes = 0.5 + 0.5 * np.sin((xx * np.cos(a) + yy * np.sin(a)) * 3.2)
        fc *= (0.93 + 0.08 * stripes)[..., None]
        fc *= (0.95 + 0.08 * fine)[..., None]
        edge = (lbl != np.roll(lbl, 1, 0)) | (lbl != np.roll(lbl, 1, 1))
        fc[edge] = fc[edge] * 0.55 + hx(P['forest'][1]) * 0.45
        # fields follow the ground relief a little
        fc *= shade[..., None] ** 0.5
        keep = sstep(14, 22, road) * sstep(30, 44, node_d)
        field_m *= keep
        base = mix(base, fc, field_m)
    else:
        edge = np.zeros((H, W), bool)
    # water bodies
    water = 1 - land
    if water.max() > 0:
        wd = ndimage.distance_transform_edt(water > 0.5).astype(np.float32) / S
        sea = mix(hx(P['shallow']), hx(P['sea']), sstep(4, 70, wd))
        sea *= (0.93 + 0.12 * fbm(H, W, 40 * S, rng))[..., None]
        waves = 0.5 + 0.5 * np.sin(wd * 1.1 + n3 * 8)
        sea = mix(sea, hx(P['foam']), (sstep(6, 0, wd) * 0.55 + sstep(0.93, 1, waves) * sstep(40, 8, wd) * 0.25))
        ld = ndimage.distance_transform_edt(land > 0.5).astype(np.float32) / S
        if not spec.get('snowy'):
            base = mix(base, hx(P['sand']), sstep(5, 0, ld) * land)
        if spec.get('space'):
            sea = mix(hx('#070b2e'), hx('#1c2a78'), sstep(0, VH, yy))
            neb = fbm(H, W, 120 * S, rng)
            sea = mix(sea, hx('#5b3fb5'), sstep(0.55, 0.85, neb) * 0.55)
            sea = mix(sea, hx('#2a7fd4'), sstep(0.6, 0.9, fbm(H, W, 90 * S, rng)) * 0.45)
            stars = (rng.random((H, W)) > 0.9975).astype(np.float32)
            stars = np.maximum(stars, ndimage.gaussian_filter(stars, 1.2) * 4)
            sea = mix(sea, hx('#ffffff'), np.clip(stars, 0, 1))
            c = int(10 * S)
            cliff = np.clip(np.roll(land, c, 0) - land, 0, 1)
            sea = mix(sea, hx('#6a6f9a') * (0.8 + 0.3 * fine)[..., None], cliff)
            base = mix(base, sea, water)
        elif spec.get('sky'):
            sea = mix(hx(P['cloudsh']), hx(P['cloud']), sstep(0.3, 0.7, fbm(H, W, 70 * S, rng)))
            sea = mix(sea, hx(spec.get('skyc', '#9fc3dd')), sstep(0.55, 0.3, fbm(H, W, 160 * S, rng)) * 0.6)
            c = int(16 * S)
            below = np.roll(land, c, 0)
            cliff = np.clip(below - land, 0, 1)
            depth = np.zeros_like(land)
            for k in range(1, c + 1):
                depth = np.maximum(depth, np.clip(np.roll(land, k, 0) - land, 0, 1) * (1 - k / c))
            rock = mix(hx('#5b4a3a'), hx('#a08a6a'), depth) * (0.85 + 0.3 * fine)[..., None]
            sh = ndimage.gaussian_filter(np.roll(np.roll(land, int(30 * S), 0), int(12 * S), 1), 8 * S)
            sea *= (1 - sh * 0.35)[..., None]
            sea = mix(sea, rock, cliff)
            base = mix(base, sea, water)
        else:
            base = mix(base, sea, water)
    # rivers
    rivL = Layer(W, H)
    riv_d = np.full((H, W), 1e9, np.float32)
    for rv in spec.get('rivers', []):
        pts = crpts(river_pts(rv['p'], rng, rv.get('rough', 0.18), 4), 3)
        n = len(pts)
        for i in range(n - 1):
            wdt = rv['w0'] + (rv['w1'] - rv['w0']) * i / n
            seg = [(pts[i][0] * S, pts[i][1] * S), (pts[i + 1][0] * S, pts[i + 1][1] * S)]
            rivL.line(seg, col(P['bank'], 150), wdt * S + 2.2 * S)
        for i in range(n - 1):
            wdt = rv['w0'] + (rv['w1'] - rv['w0']) * i / n
            seg = [(pts[i][0] * S, pts[i][1] * S), (pts[i + 1][0] * S, pts[i + 1][1] * S)]
            rivL.line(seg, col(P['river'], 255), wdt * S)
        for i in range(n - 1):
            wdt = rv['w0'] + (rv['w1'] - rv['w0']) * i / n
            seg = [(pts[i][0] * S, pts[i][1] * S), (pts[i + 1][0] * S, pts[i + 1][1] * S)]
            rivL.line(seg, col(P['foam'], 90), max(1, wdt * 0.3) * S)
        riv_d = np.minimum(riv_d, poly_dist(H, W, pts, 1) / S)
    base = comp(base, rivL.rgba())
    # stamps: hills, mountains, trees, houses (sorted by y)
    stamps = []
    free = (land > 0.6) & (riv_d > 7) & (road > 10) & (node_d > 34)
    free_m = free & ~lab
    # mountains
    if spec.get('mount', 0) > 0:
        step = spec.get('mstep', 20)
        for y in np.arange(8, VH, step * 0.55):
            for x in np.arange(-10, 610, step * 0.8):
                x2, y2 = x + rng.uniform(-step * 0.4, step * 0.4), y + rng.uniform(-step * 0.3, step * 0.3)
                xi, yi = int(np.clip(x2 * S, 0, W - 1)), int(np.clip(y2 * S, 0, H - 1))
                m = mount_m[yi, xi]
                if m < 0.35 or not free_m[yi, xi] or road[yi, xi] < 26 or node_d[yi, xi] < 48:
                    continue
                if rng.random() > m:
                    continue
                w = step * (0.9 + m * 0.8) * rng.uniform(0.6, 1.4)
                sn = spec.get('snow', 0) if RG is None else float(RG['snow'][yi, xi]) * 0.6
                stamps.append((y2, 'm', x2, w, sn + (0.2 if sn and m > 0.8 else 0)))
    # foothills
    if spec.get('hills', 0) > 0:
        for _ in range(int(spec['hills'] * 400)):
            x, y = rng.uniform(0, 600), rng.uniform(0, VH)
            xi, yi = int(x * S), int(y * S)
            m = mount_m[yi, xi]
            if free_m[yi, xi] and 0.05 < m < 0.5 and road[yi, xi] > 20 and field_m[yi, xi] < 0.5:
                stamps.append((y, 'h', x, rng.uniform(16, 28), 0))
    # forests
    fz = n1 * 0.45 + n2 * 0.4 + n3 * 0.15
    forest_m = (qmask(fz - field_m * 2 - mount_m * 0.4, spec.get('forest', 0.3), 0.05, land > 0.5) if RG is None else sstep(0.6, 0.66, fz + (RG['forest'] - 0.5) * 0.8) * (1 - mount_m * 0.8) * (land > 0.5)) * (1 - field_m)
    if spec.get('forest', 0) > 0:
        step = spec.get('tstep', 6.5)
        kinds = spec.get('trees', ['round'])
        for y in np.arange(4, VH, step * 0.8):
            for x in np.arange(0, 600, step):
                x2, y2 = x + rng.uniform(-step / 2, step / 2), y + rng.uniform(-step / 2, step / 2)
                xi, yi = int(np.clip(x2 * S, 0, W - 1)), int(np.clip(y2 * S, 0, H - 1))
                f = forest_m[yi, xi]
                lone = spec.get('lone', 0.012) * (1 - field_m[yi, xi])
                if not free[yi, xi] or (rng.random() > f and rng.random() > lone) or (lab[yi, xi] and rng.random() < 0.6):
                    continue
                if road[yi, xi] < 11:
                    continue
                k = kinds[int(rng.integers(0, len(kinds)))]
                if (mount_m[yi, xi] > 0.3 and 'pine' not in kinds) or (RG is not None and RG['snow'][yi, xi] > 0.4):
                    k = 'pine'
                stamps.append((y2, 't', x2, rng.uniform(0.85, 1.2) * step * 0.62, k))
        # hedgerow trees along field borders
        if spec.get('fields', 0) > 0:
            ys, xs = np.nonzero(edge & (field_m > 0.5) & free)
            for i in rng.choice(len(ys), min(len(ys), int(500 * spec['fields'])), replace=False) if len(ys) else []:
                stamps.append((ys[i] / S, 't', xs[i] / S, rng.uniform(2.6, 3.6), 'round'))
    # meadow flowers
    for _ in range(int(spec.get('flowers', 0) * 9000)):
        x, y = rng.uniform(0, 600), rng.uniform(0, VH)
        xi, yi = int(x * S), int(y * S)
        if free[yi, xi] and field_m[yi, xi] < 0.5 and forest_m[yi, xi] < 0.3 and mount_m[yi, xi] < 0.3 and (RG is None or RG['snow'][yi, xi] < 0.3):
            stamps.append((y, 'f', x, rng.uniform(1.1, 2.0), P['flowers'][int(rng.integers(0, len(P['flowers'])))]))
    # extra towns over open ground
    for _ in range(spec.get('towns', 0)):
        for _try in range(30):
            x, y = rng.uniform(40, 560), rng.uniform(40, VH - 40)
            xi, yi = int(x * S), int(y * S)
            if free_m[yi, xi] and road[yi, xi] > 22 and riv_d[yi, xi] > 20:
                stamps += settlement('village', x, y, rng, P)
                r0 = int(26 * S)
                free[max(0, yi - r0):yi + r0, max(0, xi - r0):xi + r0] = False
                free_m[max(0, yi - r0):yi + r0, max(0, xi - r0):xi + r0] = False
                break
    # planets (space)
    for x, y, r, c in spec.get('planets', []):
        stamps.append((y, 'fn', x, planet_fn(r, c)))
    # settlements near quest nodes
    for (x, y), kind in zip(g['OV'] if spec.get('over') else g['DN'] + [g['CROWN']], spec.get('marks', ['village'] * 6)):
        best = None                          # a free spot near the node, off the road and labels
        for ang in np.linspace(0, 2 * math.pi, 24, endpoint=False):
            for rad in (58, 70, 84):
                cx, cy = x + math.cos(ang) * rad, y + math.sin(ang) * rad * 0.9
                xi, yi = int(np.clip(cx * S, 0, W - 1)), int(np.clip(cy * S, 0, H - 1))
                if land[yi, xi] < 0.9 or lab[yi, xi] or not (8 < cx < 592 and 8 < cy < VH - 8):
                    continue
                sc = road[yi, xi] + min(riv_d[yi, xi], 40) * 0.5 - abs(rad - 64) * 0.3 + (12 if cy < y else 0)
                if best is None or sc > best[0]:
                    best = (sc, cx, cy)
        if best and kind != 'none':
            stamps += settlement(kind, best[1], best[2], rng, P)
            yy0, xx0 = int(best[2] * S), int(best[1] * S)
            r0 = int(34 * S)
            free[max(0, yy0 - r0):yy0 + r0, max(0, xx0 - r0):xx0 + r0] = False
    for x, y, kind in spec.get('extra', []):
        stamps += settlement(kind, x, y, rng, P)
    if spec.get('marks'):
        stamps = [st_ for st_ in stamps if st_[1] not in ('t', 'm', 'h') or free[int(np.clip(st_[0] * S, 0, H - 1)), int(np.clip(st_[2] * S, 0, W - 1))]]
    stamps.sort(key=lambda s: s[0])
    L = Layer(W, H)
    mpal = dict(lit=P['lit'], shade=P['shade'], dark=P['dark'], shadow=P['shadow'], snow=P.get('snow', '#f4f2ea'), snowsh=P.get('snowsh', '#aeb8c6'),
                hlit=P['hlit'], hshade=P['hshade'])
    for s in stamps:
        y, k, x = s[0], s[1], s[2]
        if k == 'm':
            mountain(L, x * S, y * S, s[3] * S, rng, mpal, s[4])
        elif k == 'h':
            hill(L, x * S, y * S, s[3] * S, rng, mpal)
        elif k == 't':
            kind = s[4]
            c = P['pine'][int(rng.integers(0, len(P['pine'])))] if kind == 'pine' else P['forest'][int(rng.integers(0, len(P['forest'])))]
            tree(L, x * S, y * S, s[3] * S, c, rng, kind, {'shadow': P['shadow']})
        elif k == 'house':
            house(L, x * S, y * S, s[3] * S, s[4] * S, s[5], s[6], rng)
        elif k == 'tower':
            tower(L, x * S, y * S, s[3] * S, s[4], rng)
        elif k == 'f':
            L.ell(x * S, y * S, s[3] * S, s[3] * S, col(s[4]))
            L.ell(x * S, y * S, s[3] * S * 0.4, s[3] * S * 0.4, col('#ffe680'))
        elif k == 'fn':
            s[3](L, x * S, y * S, rng)
    base = comp(base, L.rgba())
    # clouds at the edges and warm light
    tex = fbm(H, W, 2.6 * S, rng, 2)
    base *= (0.94 + 0.12 * tex)[..., None]
    base = atmosphere(base, rng, P, spec, W, H, xx, yy)
    return base


def settlement(kind, cx, cy, rng, P):
    out = []
    roofs = P['roofs']
    if kind == 'none':
        return out
    if kind in ('village', 'town', 'hamlet'):
        n = {'hamlet': 5, 'village': 10, 'town': 18}[kind]
        rad = {'hamlet': 16, 'village': 24, 'town': 34}[kind] * P.get('hs', 1)
        base_ang = rng.uniform(0, math.pi)
        for _ in range(n):
            a, r = rng.uniform(0, 2 * math.pi), rad * math.sqrt(rng.random())
            x, y = cx + math.cos(a) * r, cy + math.sin(a) * r * 0.8
            w, l = rng.uniform(6, 8.5) * P.get('hs', 1), rng.uniform(9, 14) * P.get('hs', 1)
            out.append((y, 'house', x, w, l, base_ang + rng.choice([0, math.pi / 2]) + rng.uniform(-0.2, 0.2), roofs[int(rng.integers(0, len(roofs)))]))
        if kind != 'hamlet':
            out.append((cy - 4, 'tower', cx + rng.uniform(-6, 6), 4.2, roofs[1]))
    elif kind == 'castle':
        out.append((cy, 'fn', cx, castle_fn(P)))
    elif kind == 'tower':
        out.append((cy, 'tower', cx, 7, roofs[1]))
    elif kind in ('mill', 'chapel', 'well', 'gatehouse', 'stones', 'inn', 'lodge', 'ruin'):
        out += settlement('hamlet', cx + 8, cy + 6, rng, P)[:3]
        out.append((cy, 'fn', cx - 6, special_fn(kind, P)))
    elif kind == 'camp':
        for i in range(5):
            a = i * 1.25
            out.append((cy + math.sin(a) * 10, 'fn', cx + math.cos(a) * 14, tent_fn(P)))
    return out


def castle_fn(P):
    def f(L, x, y, rng):
        r = 40 * S
        pts = [(x + math.cos(a) * r, y + math.sin(a) * r * 0.78) for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
        L.poly([(px + 4 * S, py + 4 * S) for px, py in pts], col('#141008', 120))
        L.poly(pts, col('#8f8672'))
        L.poly([(x + (px - x) * 0.84, y + (py - y) * 0.84) for px, py in pts], col('#b9ae92'))
        for i in range(26):
            house(L, x + rng.uniform(-26, 26) * S, y + rng.uniform(-20, 22) * S, 6 * S, 10 * S, rng.choice([0, 1.57]), P['roofs'][i % len(P['roofs'])], rng)
        house(L, x, y - 2 * S, 14 * S, 24 * S, 0, '#6f6a62', rng)
        for px, py in pts:
            tower(L, px, py, 7 * S, P['roofs'][1], rng)
        tower(L, x + 9 * S, y - 12 * S, 10 * S, '#5d6470', rng)
    return f


def special_fn(kind, P):
    def f(L, x, y, rng):
        k = S
        if kind == 'mill':
            house(L, x, y, 7 * k, 7 * k, 0.3, P['roofs'][2], rng)
            for a in (0.4, 0.4 + math.pi / 2):
                L.line([(x - math.cos(a) * 10 * k, y - math.sin(a) * 10 * k), (x + math.cos(a) * 10 * k, y + math.sin(a) * 10 * k)], col('#e9dfc8'), 2.2 * k)
            L.ell(x, y, 1.6 * k, 1.6 * k, col('#4d3d28'))
        elif kind == 'chapel':
            house(L, x, y, 7 * k, 14 * k, 0, '#6f6a62', rng)
            tower(L, x, y - 9 * k, 4 * k, '#5d6470', rng)
        elif kind == 'well':
            L.ell(x + 2 * k, y + 2 * k, 5 * k, 5 * k, col('#141008', 110))
            L.ell(x, y, 5 * k, 5 * k, col('#9b927c'))
            L.ell(x, y, 3.2 * k, 3.2 * k, col('#2b5a6a'))
        elif kind == 'gatehouse':
            for dx in (-9, 9):
                tower(L, x + dx * k, y, 5 * k, P['roofs'][1], rng)
            L.line([(x - 20 * k, y), (x - 13 * k, y)], col('#8f8672'), 3 * k)
            L.line([(x + 13 * k, y), (x + 20 * k, y)], col('#8f8672'), 3 * k)
        elif kind == 'stones':
            for i in range(9):
                a = i / 9 * 2 * math.pi
                px, py = x + math.cos(a) * 11 * k, y + math.sin(a) * 8 * k
                L.ell(px + k, py + k, 2.4 * k, 2 * k, col('#141008', 110))
                L.ell(px, py, 2.2 * k, 2 * k, col('#b8b2a2'))
        elif kind == 'inn':
            house(L, x, y, 10 * k, 15 * k, 0.2, P['roofs'][0], rng)
            house(L, x + 9 * k, y + 6 * k, 6 * k, 8 * k, 1.77, P['roofs'][2], rng)
        elif kind in ('lodge', 'ruin'):
            c = '#8f8672' if kind == 'ruin' else '#7a5a3a'
            for i in range(4):
                a = i * math.pi / 2 + 0.3
                L.line([(x + math.cos(a) * 9 * k, y + math.sin(a) * 9 * k), (x + math.cos(a + 1.3) * 9 * k, y + math.sin(a + 1.3) * 9 * k)], col(c), 2.2 * k)
            if kind == 'lodge':
                house(L, x, y, 7 * k, 9 * k, 0.3, P['roofs'][0], rng)
    return f


def planet_fn(r, c):
    def f(L, x, y, rng):
        k = S
        L.ell(x, y, r * k, r * k, col(c, 255, 0.7))
        L.ell(x - r * 0.12 * k, y - r * 0.12 * k, r * 0.86 * k, r * 0.86 * k, col(c))
        L.ell(x - r * 0.38 * k, y - r * 0.4 * k, r * 0.3 * k, r * 0.26 * k, col(c, 160, 1.35))
        if r > 22:
            L.d.arc([(x - r * 1.7 * k) * SS, (y - r * 0.45 * k) * SS, (x + r * 1.7 * k) * SS, (y + r * 0.45 * k) * SS], 340, 200, fill=col('#ffe08a', 230), width=int(4 * k * SS))
    return f


def tent_fn(P):
    def f(L, x, y, rng):
        L.ell(x + 2 * S, y + 2 * S, 5 * S, 4 * S, col('#141008', 110))
        L.poly([(x, y - 6 * S), (x - 5 * S, y + 3 * S), (x, y + 3 * S)], col('#e8dcc0'))
        L.poly([(x, y - 6 * S), (x, y + 3 * S), (x + 5 * S, y + 3 * S)], col('#b0a38a'))
    return f


def atmosphere(base, rng, P, spec, W, H, xx, yy):
    e = np.minimum(np.minimum(xx, 600 - xx), np.minimum(yy, (H / S) - yy))
    cn = fbm(H, W, 120 * S, rng) * 0.65 + fbm(H, W, 40 * S, rng) * 0.35
    amt = spec.get('clouds', 1.0)
    cor = np.minimum(np.hypot(np.minimum(xx, 600 - xx), np.minimum(yy, H / S - yy)) / 260, 1)
    a = sstep(0.6, 0.9, cn * 0.45 + sstep(1, 0.1, cor) * 0.6 * amt + sstep(50, 0, e) * 0.3 * amt + spec.get('cloudall', 0)) * min(1, amt)
    a = ndimage.gaussian_filter(a, 2)
    under = np.roll(np.roll(a, -int(8 * S), 0), -int(5 * S), 1)
    cloud = mix(hx(P['cloudsh']), hx(P['cloud']), np.clip(1 - (under - a) * 3, 0, 1) * 0.7 + 0.3)
    sh = ndimage.gaussian_filter(np.roll(np.roll(a, int(10 * S), 0), int(8 * S), 1), 6)
    base = base * (1 - sh * 0.28)[..., None]
    base = mix(base, cloud, a * 0.95)
    # warm light from the top left, cool corner opposite
    lx, ly = spec.get('light', (0.1, 0.05))
    d = np.hypot(xx / 600 - lx, yy / (H / S) - ly)
    glow = sstep(0.75, 0, d)[..., None] * hx(P['light'])
    base = 1 - (1 - base) * (1 - glow * 0.35)
    v = np.hypot(xx / 600 - 0.5, yy / (H / S) - 0.5)
    base *= (1 - sstep(0.45, 0.85, v) * 0.25)[..., None]
    return base


def save(arr, path):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8), 'RGB')
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'WEBP', quality=80, method=6)
    return path.stat().st_size


# ---------------------------------------------------------------- land recipes
def fantasy_lands():
    R = lambda pts, w0=4, w1=10, amp=14: dict(p=pts, w0=w0, w1=w1, amp=amp)
    return [
        dict(coast=True, fields=0.3, forest=0.3, mount=0.1, tstep=7, mount_edge=True, hills=0.6,
             rivers=[R([[620, 60], [520, 240], [560, 430], [470, 640], [110, 860]])],
             marks=['well', 'mill', 'hamlet', 'chapel', 'gatehouse', 'tower']),
        dict(coast=True, fields=0.62, forest=0.22, mount=0.08, mount_edge=True, hills=0.5,
             rivers=[R([[620, 90], [520, 260], [560, 450], [470, 660], [110, 860]])],
             marks=['hamlet', 'none', 'inn', 'stones', 'tower', 'tower']),
        dict(coast=True, fields=0.08, forest=0.78, mount=0.1, mount_edge=True, hills=0.3, tstep=6.0, trees=['round', 'round', 'pine'],
             rivers=[R([[620, 120], [520, 280], [560, 470], [470, 680], [110, 860]], 3, 8)],
             marks=['none', 'lodge', 'ruin', 'none', 'none', 'tower']),
        dict(coast=True, fields=0.4, forest=0.25, mount=0.1, mount_edge=True, hills=0.6,
             rivers=[R([[620, 150], [520, 300], [560, 490], [470, 700], [110, 860]])],
             marks=['town', 'town', 'village', 'village', 'tower', 'tower'], extra=[(500, 505, 'castle')]),
        dict(coast=True, fields=0.0, forest=0.25, mount=0.62, mstep=24, hills=0.8, snow=0.18, trees=['pine'],
             marks=['camp', 'none', 'lodge', 'none', 'gatehouse', 'tower']),
        dict(coast=True, snowy=True, fields=0.0, forest=0.18, mount=0.5, mstep=24, hills=0.4, snow=0.5, trees=['pine'],
             lake=((470, 610), 70), pal=dict(sea='#3b6680', shallow='#9cc7d4', meadow='#eef2f4', forest=['#2f4a3a'], pine=['#2c4636', '#36523f'],
                                            lit='#e9eef2', shade='#93a3b5', dark='#5d6b7c', hlit='#f2f5f7', hshade='#c2ccd6'),
             marks=['none', 'camp', 'none', 'none', 'tower', 'tower']),
        dict(sky=True, islands='auto',
             fields=0.12, fsize=16, forest=0.35, tstep=6, hills=0.3, clouds=0.6,
             marks=['none', 'tower', 'stones', 'hamlet', 'inn', 'castle'],
             pal=dict(cloud='#fbfaf6', cloudsh='#c9cfdc')),
    ]


# ---------------------------------------------------------------- cyberpunk city (night, top-down)
def cut_lines(n0, n1, rng, a, b):
    out, v = [], n0
    while v < n1:
        out.append(v)
        v += rng.uniform(a, b)
    return np.array(out)


def paint_cyber(wi, spec, g, seed):
    VH = spec.get('vh', 900)
    W, H = int(600 * S), int(VH * S)
    rng = np.random.default_rng(seed)
    node_d, lab, road = keepout_over(H, W, g) if spec.get('over') else keepout(H, W, g)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / S
    fine = fbm(H, W, 3 * S, rng, 2); n2 = fbm(H, W, 90 * S, rng); n1 = fbm(H, W, 200 * S, rng)
    acc = [hx(c) for c in spec.get('neon', ['#00e5ff', '#c77dff', '#ffd166', '#39ff88', '#4da3ff'])]
    if spec.get('radial'):
        cx, cy = spec['radial']
        u = np.hypot(xx - cx, yy - cy)
        v = (np.arctan2(yy - cy, xx - cx) + math.pi) * u.clip(60) / 1.0
        v = np.arctan2(yy - cy, xx - cx) * 180 / math.pi * 2.2
    else:
        th = spec.get('angle', 0.12)
        u = xx * math.cos(th) + yy * math.sin(th)
        v = -xx * math.sin(th) + yy * math.cos(th)
    big = spec.get('block', (60, 110))
    lu = cut_lines(-700, 1300, rng, *big); lv = cut_lines(-700, 1300, rng, *big)
    iu = np.searchsorted(lu, u); iv = np.searchsorted(lv, v)
    du = np.minimum(np.abs(u - lu[np.clip(iu - 1, 0, len(lu) - 1)]), np.abs(lu[np.clip(iu, 0, len(lu) - 1)] - u))
    dv = np.minimum(np.abs(v - lv[np.clip(iv - 1, 0, len(lv) - 1)]), np.abs(lv[np.clip(iv, 0, len(lv) - 1)] - v))
    sw = spec.get('street', 5.5)
    street = (np.minimum(du, dv) < sw) | (road < 13) | (node_d < 42)
    lot = spec.get('lot', (14, 26))
    fu = cut_lines(-700, 1300, rng, *lot); fv = cut_lines(-700, 1300, rng, *lot)
    ju = np.searchsorted(fu, u); jv = np.searchsorted(fv, v)
    dju = np.minimum(np.abs(u - fu[np.clip(ju - 1, 0, len(fu) - 1)]), np.abs(fu[np.clip(ju, 0, len(fu) - 1)] - u))
    djv = np.minimum(np.abs(v - fv[np.clip(jv - 1, 0, len(fv) - 1)]), np.abs(fv[np.clip(jv, 0, len(fv) - 1)] - v))
    alley = np.minimum(dju, djv) < 1.1
    lid = (ju * 7919 + jv * 104729 + iu * 31 + iv * 17) % 1000003
    hsh = lambda k: ((lid * (k * 2654435761 % 1000003 + 1)) % 1000003) / 1000003.0
    block = (iu * 131 + iv * 7) % 9973
    bh = lambda k: ((block * (k * 2246822519 % 9973 + 1)) % 9973) / 9973.0
    park = (bh(3) < spec.get('parks', 0.06)) & ~street
    water = np.zeros((H, W), bool)
    for rv in spec.get('canals', []):
        pts = crpts(river_pts(rv['p'], rng, 0.05, 3), 3)
        water |= poly_dist(H, W, pts, 1) / S < rv['w']
    plaza = np.zeros((H, W), bool)
    for (x, y), r in spec.get('plazas', []):
        plaza |= np.hypot(xx - x, yy - y) < r
    built = ~street & ~alley & ~park & ~water & ~plaza
    dens = spec.get('dens', 0.85)
    built &= hsh(1) < dens + (n2 - 0.5)
    # height per lot: taller toward the centre band and where noise is high
    tall = spec.get('tall', 1.0)
    hgt = (4 + 26 * hsh(2) ** 2 * tall + 18 * sstep(0.45, 0.8, n1) * tall) * built
    if spec.get('tallup'):
        hgt *= 0.6 + 1.2 * sstep(VH, 0, yy)
    for (x, y), r, hmax in spec.get('towers', []):
        m = np.hypot(xx - x, yy - y) < r
        hgt = np.where(m & ~street, hmax * (1 - 0.3 * np.hypot(xx - x, yy - y) / r), hgt)
        built |= m & ~street
    # ground
    base = mix(hx('#0a0f1c'), hx('#121a2c'), fine) * 1.0
    base = np.where(street[..., None], mix(hx('#151c2c'), hx('#1c2436'), fine), base)
    base = np.where(plaza[..., None], mix(hx('#1c2538'), hx('#243049'), fine), base)
    base = np.where(park[..., None], mix(hx('#0c2420'), hx('#12342c'), fbm(H, W, 6 * S, rng, 2)), base)
    base = np.where(water[..., None], mix(hx('#071428'), hx('#0c2140'), n2), base)
    # roofs
    rc = [hx(c) for c in spec.get('roofs', ['#1b2438', '#222d45', '#2a3550', '#1a2030', '#2f3a52'])]
    rci = (hsh(4) * len(rc)).astype(int).clip(0, len(rc) - 1)
    roof = np.stack([rc[i] for i in range(len(rc))])[rci]
    roof *= (0.85 + 0.25 * fine)[..., None] * (0.8 + 0.012 * hgt)[..., None]
    glass = hsh(5) < spec.get('glass', 0.15)
    gl = mix(hx('#1d3a6a'), hx('#4d7fc0'), sstep(0, 1, (xx + yy) % 40 / 40 * 0.6 + fine * 0.4))
    roof = np.where((glass & built)[..., None], gl, roof)
    green = hsh(6) < spec.get('greenroof', 0.0)
    roof = np.where((green & built)[..., None], mix(hx('#1d5a3a'), hx('#2f8a52'), fine), roof)
    base = np.where(built[..., None], roof, base)
    # shadows (light from top left)
    hs = ndimage.gaussian_filter(hgt, 0.6)
    sh = np.zeros_like(hs)
    for k in range(1, int(26 * S)):
        sh = np.maximum(sh, np.roll(np.roll(hs, k, 0), k, 1) - k * 0.9 / S)
    shadow = sstep(0, 3, sh - hs)
    base *= (1 - shadow * 0.6)[..., None]
    gy_, gx_ = np.gradient(hs)
    edge = -gx_ - gy_
    base = mix(base, hx('#8fa3c8'), sstep(1.5, 6, edge) * 0.35)
    base *= (1 - sstep(1.5, 6, -edge) * 0.4)[..., None]
    # emissive layer
    em = np.zeros((H, W, 3), np.float32)
    trim = built & (hsh(7) < spec.get('trim', 0.18)) & (gx_ + gy_ < -1.2)
    tc = np.stack(acc)[(hsh(8) * len(acc)).astype(int).clip(0, len(acc) - 1)]
    em += tc * trim[..., None] * 1.0
    # windows: tiny lit dots on roofs
    win = built & (rng.random((H, W)) > 0.993) & (hgt > 8)
    em += mix(hx('#ffd98a'), hx('#9fe8ff'), rng.random((H, W)) > 0.5) * win[..., None] * 0.9
    # signs (bazaar)
    if spec.get('signs'):
        L = Layer(W, H)
        for _ in range(int(spec['signs'])):
            x, y = rng.uniform(0, 600), rng.uniform(0, VH)
            xi, yi = int(x * S), int(y * S)
            if not street[yi, xi] or road[yi, xi] < 14 or node_d[yi, xi] < 40:
                continue
            c = spec.get('neon', ['#00e5ff', '#c77dff', '#ffd166', '#39ff88'])[int(rng.integers(0, 4))]
            w_, h_ = rng.uniform(4, 9), rng.uniform(2, 4)
            L.poly([(x * S, y * S), ((x + w_) * S, y * S), ((x + w_) * S, (y + h_) * S), (x * S, (y + h_) * S)], col(c, 255))
        sg = np.asarray(L.rgba()).astype(np.float32) / 255
        em += sg[..., :3] * sg[..., 3:4]
    # street lights and traffic
    sl = street & ~(road < 13) & (rng.random((H, W)) > 0.9965)
    em += hx('#ffc46b') * sl[..., None]
    lane = street & (road > 13) & (np.minimum(du, dv) < 0.8) & (((u + v) * 0.5) % 14 < 3) & (vnoise(H, W, 18 * S, rng) > 0.72)
    em += hx('#cfe8ff') * lane[..., None] * 0.6
    # rails (metro)
    for rv in spec.get('rails', []):
        pts = crpts(rv, 6)
        d = poly_dist(H, W, pts, 1) / S
        bed = d < 9
        base = np.where(bed[..., None], mix(hx('#1a1f2a'), hx('#232a38'), fine), base)
        sleepers = bed & (d < 7) & ((np.arange(W)[None, :] + np.arange(H)[:, None]) % 6 < 2)
        base = np.where(sleepers[..., None], hx('#3a3f4a'), base)
        rails = (np.abs(d - 2.6) < 0.6) | (np.abs(d - 6.2) < 0.6)
        base = np.where(rails[..., None], hx('#9aa6b8'), base)
        em += hx('#00e5ff') * ((np.abs(d - 9) < 0.7) & (rng.random((H, W)) > 0.5))[..., None] * 0.5
    # water reflections
    if water.any():
        refl = water & (((yy * 2.3 + fine * 6) % 7) < 0.8)
        em += np.stack(acc)[(n2 * len(acc)).astype(int).clip(0, len(acc) - 1)] * refl[..., None] * 0.35
    # extra structures (rings, antennas, core)
    L = Layer(W, H)
    for k, *a in spec.get('fx', []):
        if k == 'ring':
            (x, y), r, c, w_ = a
            L.d.ellipse([(x - r) * S * SS, (y - r) * S * SS, (x + r) * S * SS, (y + r) * S * SS], outline=col(c, 255), width=int(w_ * S * SS))
        elif k == 'dish':
            (x, y), r = a
            L.ell(x * S + 3 * S, y * S + 3 * S, r * S, r * S, col('#000000', 140))
            L.ell(x * S, y * S, r * S, r * S, col('#b9c4d8'))
            L.ell(x * S, y * S, r * 0.7 * S, r * 0.7 * S, col('#7d8aa3'))
            L.ell(x * S, y * S, r * 0.15 * S, r * 0.15 * S, col('#00e5ff'))
    fxl = np.asarray(L.rgba()).astype(np.float32) / 255
    base = base * (1 - fxl[..., 3:4]) + fxl[..., :3] * fxl[..., 3:4]
    em += fxl[..., :3] * fxl[..., 3:4] * 0.5
    # glow
    glow = np.stack([ndimage.gaussian_filter(em[..., c], 2.2 * S) for c in range(3)], -1)
    glow2 = np.stack([ndimage.gaussian_filter(em[..., c], 9 * S) for c in range(3)], -1)
    base = base + em * 0.9 + glow * 1.6 + glow2 * 1.4
    # smog and vignette
    e = np.minimum(np.minimum(xx, 600 - xx), np.minimum(yy, VH - yy))
    smog = sstep(0.55, 0.85, fbm(H, W, 120 * S, rng) * 0.6 + sstep(90, 0, e) * 0.5) * 0.7
    base = mix(base, hx(spec.get('smog', '#1a1238')), smog)
    vv = np.hypot(xx / 600 - 0.5, yy / VH - 0.5)
    base *= (1 - sstep(0.4, 0.8, vv) * 0.45)[..., None]
    return base


def cyber_lands():
    return [
        dict(angle=0.1, block=(55, 85), lot=(9, 16), tall=0.35, dens=0.95, trim=0.08, glass=0.0, parks=0.03,
             roofs=['#2a2a2e', '#33302a', '#24303a', '#2e3440', '#3a342c'], canals=[dict(p=[[620, 220], [380, 300], [140, 250], [-20, 300]], w=8)]),
        dict(angle=-0.2, block=(50, 80), lot=(10, 18), tall=0.45, dens=0.9, trim=0.25, signs=900, parks=0.02,
             neon=['#ff4fd8', '#00e5ff', '#ffd166', '#39ff88', '#b37bff']),
        dict(angle=0.35, block=(70, 120), lot=(14, 24), tall=0.6, dens=0.7, trim=0.12, parks=0.05,
             rails=[[[-20, 760], [200, 620], [420, 520], [620, 380]], [[-20, 300], [250, 360], [620, 230]]]),
        dict(angle=0.0, block=(90, 150), lot=(24, 44), tall=1.4, dens=0.8, trim=0.15, glass=0.45, parks=0.08,
             plazas='auto'),
        dict(angle=0.25, block=(80, 130), lot=(18, 34), tall=1.0, dens=0.85, trim=0.2, glass=0.1,
             roofs=['#1e2636', '#252f44', '#2c3850'], fx=[('dish', (480, 200), 18), ('dish', (90, 380), 14), ('dish', (520, 700), 16), ('dish', (110, 820), 12)]),
        dict(angle=-0.1, block=(80, 140), lot=(20, 36), tall=1.6, dens=0.75, trim=0.2, glass=0.35, greenroof=0.18, parks=0.1,
             towers=[((300, 140), 46, 90)], fx=[('ring', (300, 140), 70, '#4da3ff', 3), ('ring', (300, 140), 92, '#c77dff', 2)]),
        dict(radial=(300, 480), block=(40, 70), lot=(12, 22), tall=0.9, dens=0.8, trim=0.3, glass=0.2,
             fx=[('ring', (300, 480), 120, '#00e5ff', 4), ('ring', (300, 480), 210, '#c77dff', 3), ('ring', (300, 480), 330, '#00e5ff', 2), ('ring', (300, 480), 30, '#ffffff', 6)]),
    ]


def overviews():
    OVP = [[170, 700], [430, 650], [240, 560], [450, 455], [190, 380], [400, 290], [300, 95]]
    isl = [((x, y + 10), 128) for x, y in OVP] + [((300, 470), 170), ((320, 200), 120)]
    fan = dict(over=True, vh=800, islands=isl, mount=1, fields=1, forest=1, hills=0.5, tstep=6.5, fsize=18, clouds=1.0,
               regions=[(OVP[0], dict(fields=0.7, forest=0.5)), (OVP[1], dict(fields=0.75, forest=0.45)), (OVP[2], dict(forest=1.0)),
                        (OVP[3], dict(fields=0.55, forest=0.45, mount=0.3)), (OVP[4], dict(mount=1.0, forest=0.45)),
                        (OVP[5], dict(mount=0.85, snow=0.55, forest=0.45)), (OVP[6], dict(mount=0.8, snow=1, forest=0.2)),
                        ((300, 470), dict(forest=0.6, fields=0.3)), ((320, 200), dict(mount=0.9, snow=0.7, forest=0.3))],
               rivers=[dict(p=[[250, 330], [300, 400], [330, 500], [470, 560], [620, 600]], w0=3, w1=7, rough=0.15)],
               marks=['village', 'hamlet', 'lodge', 'castle', 'camp', 'tower', 'tower'])
    kid = dict(fan, trees=['lolly', 'lolly', 'round'], tstep=8.5, flowers=1.0, relief=14,
               regions=[(OVP[0], dict(fields=0.7, forest=0.4)), (OVP[1], dict(forest=0.45)), (OVP[2], dict(forest=1.0)),
                        (OVP[3], dict(fields=0.2, forest=0.4)), (OVP[4], dict(mount=1.0, forest=0.45)),
                        (OVP[5], dict(mount=0.8, snow=0.6, forest=0.4)), (OVP[6], dict(mount=0.8, snow=1, forest=0.2)),
                        ((300, 470), dict(forest=0.55, fields=0.2)), ((320, 200), dict(mount=0.9, snow=0.7, forest=0.3))],
               marks=['hamlet', 'none', 'lodge', 'town', 'camp', 'tower', 'tower'])
    cyb = dict(over=True, vh=800, block=(60, 110), lot=(14, 28), tall=0.9, tallup=True, dens=0.85, trim=0.2, glass=0.25, parks=0.06, signs=300,
               plazas=[((x, y), 46) for x, y in OVP], canals=[dict(p=[[-20, 470], [200, 500], [420, 430], [620, 470]], w=7)],
               fx=[('ring', (300, 95), 60, '#c77dff', 3), ('ring', (300, 95), 80, '#00e5ff', 2)])
    return {'fantasy': fan, 'kids': kid, 'cyber': cyb}


def kids_lands():
    R = lambda pts, w0=6, w1=12: dict(p=pts, w0=w0, w1=w1, rough=0.12)
    T = ['lolly', 'lolly', 'round']
    return [
        dict(relief=14, fields=0.32, fsize=22, forest=0.18, mount=0.05, mount_edge=True, hills=0.8, flowers=0.6, trees=T, tstep=9, lone=0.02,
             pal=dict(fields=['#e9d36a', '#a6d86a', '#c9e07a', '#8fcf5e', '#d9c58a']),
             rivers=[R([[620, 300], [480, 420], [520, 560], [610, 700]], 5, 7)], marks=['hamlet', 'well', 'none', 'lodge', 'hamlet', 'tower']),
        dict(relief=14, fields=0.08, fsize=22, forest=0.16, mount=0.05, mount_edge=True, hills=1.0, flowers=1.6, trees=T, tstep=9, lone=0.02,
             lake=((230, 665), 55), marks=['none', 'none', 'none', 'none', 'lodge', 'tower']),
        dict(fields=0.0, forest=0.55, mount=0.06, mount_edge=True, hills=0.5, flowers=0.4, trees=['lolly', 'round', 'pine'], tstep=8.5,
             pal=dict(forest=['#f0a030', '#e9c03a', '#d98a1c', '#c9a227', '#7fb24a'], grass=['#d9d27a', '#b9c46a', '#a3b45a'], meadow='#ecd98a'),
             rivers=[R([[620, 120], [520, 300], [560, 500], [470, 700], [-20, 860]], 5, 10)], marks=['none', 'lodge', 'none', 'tower', 'none', 'tower']),
        dict(relief=12, fields=0.05, fsize=20, forest=0.1, mount=0.0, hills=0.2, flowers=0.3, trees=T, tstep=9, towns=12,
             pal=dict(grass=['#b9e08a', '#a2d47a', '#8cc66a']),
             rivers=[R([[620, 640], [430, 700], [250, 640], [-20, 700]], 8, 10)], marks=['inn', 'tower', 'village', 'chapel', 'town', 'tower']),
        dict(fields=0.0, forest=0.22, mount=0.5, mstep=26, hills=0.6, flowers=0.5, trees=['pine', 'lolly'], tstep=9, snow=0.3,
             pal=dict(lit='#9fe0dc', shade='#3a9fa8', dark='#1f6f78'),
             rivers=[R([[620, 120], [470, 220], [520, 380], [560, 640], [470, 920]], 6, 12)], marks=['none', 'camp', 'lodge', 'none', 'gatehouse', 'tower']),
        dict(snowy=True, fields=0.0, forest=0.15, mount=0.42, mstep=26, hills=0.4, trees=['pine'], tstep=9, snow=0.55,
             lake=((470, 620), 60), pal=dict(lit='#dccff6', shade='#9a7fd8', dark='#6a4fb0', hlit='#f4f8ff', hshade='#d0ddf4', pine=['#4a2a86', '#5a3aa0']),
             marks=['none', 'camp', 'none', 'none', 'tower', 'tower']),
        dict(space=True, islands='auto',
             fields=0.0, forest=0.12, trees=['lolly'], tstep=9, flowers=0.8, clouds=0.0, light=(0.8, 0.1),
             pal=dict(grass=['#b9b6e8', '#a6a2dc', '#c9c6f0'], meadow='#dcdaf8', forest=['#7fd4ff', '#ffd166', '#b48cf0'], flowers=['#ffffff', '#ffd166', '#7fd4ff']),
             planets=[(90, 150, 34, '#ffb347'), (540, 260, 18, '#4fc1e9'), (70, 560, 22, '#8e7ae0'), (540, 520, 26, '#2a9d8f'), (520, 790, 16, '#ffd166')],
             marks=['none', 'none', 'none', 'none', 'none', 'tower']),
    ]


def main():
    g = geom()
    styles = [a for a in sys.argv[1:] if not a.startswith('--')] or ['fantasy']
    only = None
    for a in sys.argv[1:]:
        if a.startswith('--only='):
            only = [int(x) for x in a[7:].split(',')]
    for st in styles:
        lands = {'fantasy': fantasy_lands, 'kids': kids_lands, 'cyber': cyber_lands}[st]()
        for wi, spec in enumerate(lands):
            if spec is None or (only is not None and wi not in only):
                continue
            paint = paint_cyber if st == 'cyber' else lambda *a: paint_land(st, *a)
            gl = dict(g, **g['lands'][wi])
            if spec.get('islands') == 'auto':
                big = [(tuple(p), 64) for p in gl['DN']] + [(tuple(gl['CROWN']), 76), (tuple(gl['GATE']), 46), ((300, 880), 40)]
                deco = [(p, r) for p, r in [((540, 760), 32), ((70, 560), 30), ((80, 250), 36), ((545, 430), 28), ((60, 860), 26)]
                        if all(math.hypot(p[0] - q[0][0], p[1] - q[0][1]) > 110 for q in big)]
                spec = dict(spec, islands=big + deco)
            if spec.get('plazas') == 'auto':
                spec = dict(spec, plazas=[(tuple(p), 55) for p in gl['DN'][::2]])
            arr = paint(wi, spec, gl, 1000 + wi * 17 + len(st))
            print(st, wi, save(arr, OUT / f'{st}-{wi}.webp') // 1024, 'KB', flush=True)
        if only is None or -1 in only:
            spec = overviews()[st]
            arr = paint_cyber(0, spec, g, 77) if st == 'cyber' else paint_land(st, 0, spec, g, 77 + len(st))
            print(st, 'over', save(arr, OUT / f'{st}-over.webp') // 1024, 'KB', flush=True)


if __name__ == '__main__':
    main()
