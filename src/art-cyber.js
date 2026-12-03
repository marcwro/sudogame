
// ---------- cyber kit: neon city drawings (origin = base centre, dark bodies, neon edges) ----------
const CD = '#0c1426', CD2 = '#111c34', CE = '#1e2c4c';
const neonR = (x, y, w, h, c, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${c}" stroke-width="5" stroke-opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${CD}" stroke="${c}" stroke-width="1.5"/>`;
const nGlow = (x, y, c, rr = 2) => `<circle cx="${x}" cy="${y}" r="${rr * 3}" fill="${c}" opacity=".2"/><circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/>`;
const csh = w => `<ellipse cy="1" rx="${w}" ry="${f1(w * 0.25)}" fill="#000" opacity=".45"/>`;
const CMARK = {
  // Sector 4
  hideout: () => `${csh(22)}${neonR(-22, -16, 44, 16, '#ffb020', 1)}${[-16, -10, -4, 2, 8, 14].map(x => `<path d="M${x} -14v12" stroke="#5a4a20" stroke-width="1.4"/>`).join('')}<rect x="10" y="-13" width="9" height="13" fill="#05070d" stroke="#ffb020"/>${nGlow(14, -18, '#00e5ff', 1.4)}<path d="M-20 -22l6 4h-8" fill="#ffb020" opacity=".8"/>`,
  ramen: () => `${csh(12)}${neonR(-10, -30, 20, 30, '#00e5ff', 2)}<rect x="-7" y="-27" width="14" height="10" fill="#0b2a3a" stroke="#00e5ff" stroke-width=".8"/><path d="M-5 -20q5 4 10 0M-3 -25q1 -2 0 -4M2 -25q1 -2 0 -4" stroke="#ffb020" fill="none"/><rect x="-7" y="-13" width="6" height="4" fill="#b6ff3b"/><rect x="2" y="-13" width="5" height="4" fill="#ffb020"/><rect x="-7" y="-6" width="14" height="3" fill="#05070d"/>`,
  camera: () => `${csh(8)}<path d="M0 0V-30H10" stroke="#5a6a8a" stroke-width="2.4" fill="none"/><path d="M6 -34h12l3 4h-15z" fill="${CD}" stroke="#8b6dff" stroke-width="1.2"/>${nGlow(19, -31, '#b6ff3b', 1.2)}<path d="M20 -30L40 -8L22 -2Z" fill="#8b6dff" opacity=".16"/>`,
  garage: () => `${csh(22)}<rect x="-24" y="-30" width="48" height="30" fill="${CD2}" stroke="${CE}"/>${neonR(-18, -24, 36, 24, '#ffb020', 0)}${[-20, -16, -12, -8, -4].map(y => `<path d="M-17 ${y}h34" stroke="#ffb020" stroke-opacity=".5"/>`).join('')}<path d="M-18 -28h36" stroke="#ffb020" stroke-width="2" stroke-dasharray="4 4"/>`,
  node: () => `${csh(14)}${neonR(-12, -26, 24, 26, '#00e5ff', 3)}${[-20, -14, -8].map(y => `<path d="M-8 ${y}h16" stroke="#00e5ff" stroke-opacity=".6"/>`).join('')}${nGlow(6, -20, '#b6ff3b', 1)}${at(-6, -26, 0.6, C.antenna('#00e5ff'))}${at(6, -26, 0.5, C.antenna('#00e5ff'))}`,
  // Neon Bazaar
  chips: () => at(0, 0, 1.6, C.stall('#b6ff3b', 1)) + [[-6, -22], [0, -26], [6, -22]].map(([x, y]) => `<rect x="${x - 2.5}" y="${y - 2.5}" width="5" height="5" fill="#0b2a10" stroke="#b6ff3b" stroke-width=".8"/>`).join(''),
  sign: () => `${csh(8)}<path d="M-14 0V-14M14 0V-14" stroke="#5a6a8a" stroke-width="2"/>${neonR(-20, -40, 40, 26, '#ff4fd8', 3)}<text x="0" y="-22" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="11" fill="#ffb6ee">24/7</text><path d="M-14 -36h6M8 -18h6" stroke="#00e5ff"/>`,
  drone: () => `<g transform="translate(0 -22)"><ellipse cy="18" rx="10" ry="3" fill="#000" opacity=".4"/><rect x="-9" y="-3" width="18" height="7" rx="3" fill="${CD}" stroke="#00e5ff" stroke-width="1.4"/>${[-14, 14].map(x => `<path d="M${x / 1.6} 0H${x}" stroke="#5a6a8a" stroke-width="1.4"/><ellipse cx="${x}" cy="-1" rx="7" ry="1.6" fill="#00e5ff" opacity=".45"/>`).join('')}<rect x="-5" y="4" width="10" height="7" fill="#ffb020" opacity=".9"/>${nGlow(0, 1, '#b6ff3b', 1)}</g>`,
  casino: () => `${csh(24)}<rect x="-24" y="-34" width="48" height="34" fill="${CD2}" stroke="${CE}"/>${neonR(-24, -44, 48, 12, '#ffd23f', 2)}<text x="0" y="-35" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="9" fill="#ffd23f">CASINO</text>${[-16, -6, 4, 14].map((x, k) => `<rect x="${x - 3}" y="-26" width="6" height="8" fill="${['#ff4fd8', '#00e5ff', '#b6ff3b', '#ffd23f'][k]}" opacity=".7"/>`).join('')}<path d="M-6 0v-12h12v12" fill="#05070d" stroke="#ffd23f"/><g transform="translate(18 -54) rotate(15)"><rect x="-4" y="-4" width="8" height="8" rx="1.4" fill="#fff"/><circle r="1" fill="#05070d"/></g>`,
  turnstile: () => `${csh(22)}<rect x="-24" y="-8" width="48" height="8" fill="${CD2}" stroke="#4da3ff"/>${[-14, 0, 14].map(x => `<rect x="${x - 3}" y="-20" width="6" height="12" fill="${CD}" stroke="#4da3ff"/>${nGlow(x, -16, '#b6ff3b', 1)}`).join('')}${neonR(-18, -38, 36, 12, '#4da3ff', 6)}<text x="0" y="-29" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="9" fill="#cfe8ff">M</text>`,
  // Metro
  platform: () => `${csh(26)}<rect x="-28" y="-10" width="56" height="10" fill="${CD2}" stroke="#ffb020"/><path d="M-28 -3h56" stroke="#ffd23f" stroke-dasharray="3 3"/><rect x="-26" y="-26" width="52" height="14" rx="6" fill="${CD}" stroke="#00e5ff" stroke-width="1.5"/>${[-18, -8, 2, 12].map(x => `<rect x="${x}" y="-23" width="7" height="5" fill="#00e5ff" opacity=".55"/>`).join('')}`,
  switch: () => `<path d="M-26 0H26M-26 -6H26M-26 0L10 -18M-20 -6L16 -24" stroke="#ffb020" stroke-width="1.6" fill="none"/>${[-20, -12, -4, 4, 12, 20].map(x => `<path d="M${x} -9v12" stroke="#5a4a20" stroke-width="2"/>`).join('')}<path d="M18 -8V-28" stroke="#5a6a8a" stroke-width="2"/>${nGlow(18, -30, '#b6ff3b', 2)}`,
  offline: () => `${csh(22)}<path d="M-26 0L-16 -18L-6 0Z" fill="#2a2416" stroke="#ffb020" stroke-width="1"/><path d="M8 0L18 -16L28 0Z" fill="#1f2a3a" stroke="#4da3ff" stroke-width="1"/><rect x="-5" y="-10" width="10" height="10" fill="#3a3a3a" stroke="#5a6a8a"/>${nGlow(0, -13, '#ffb020', 2.4)}${[-12, 12].map(x => `<circle cx="${x}" cy="-4" r="2.6" fill="#5a6a8a"/>`).join('')}`,
  servers: () => `${csh(24)}${[-18, -6, 6, 18].map(x => `${neonR(x - 5, -34, 10, 34, '#00ffa3', 1)}${[-30, -24, -18, -12, -6].map(y => `<path d="M${x - 3} ${y}h6" stroke="#00ffa3" stroke-opacity=".6"/>`).join('')}${nGlow(x + 2, -28, '#b6ff3b', .8)}`).join('')}<path d="M-24 -40q8 -6 16 0t16 0t16 0" stroke="#7cdcff" fill="none" stroke-opacity=".6"/>`,
  freight: () => `${csh(18)}<rect x="-18" y="-46" width="36" height="46" fill="${CD2}" stroke="${CE}"/>${neonR(-12, -34, 24, 34, '#ffb020', 0)}<path d="M-12 -34l24 34M12 -34l-24 34" stroke="#ffb020" stroke-opacity=".4"/><path d="M0 -46V-56" stroke="#ffb020" stroke-width="2"/><path d="M-6 -52l6 -6l6 6" stroke="#ffb020" fill="none" stroke-width="2"/>`,
  // Corporate Plaza
  lobby: () => `${csh(26)}<path d="M-26 0V-30H26V0Z" fill="#0f2240" stroke="#4da3ff"/>${[-18, -9, 0, 9, 18].map(x => `<path d="M${x} -30V0" stroke="#4da3ff" stroke-opacity=".5"/>`).join('')}<path d="M-26 -30L-10 -40H26" stroke="#4da3ff" fill="none"/><rect x="-7" y="-14" width="14" height="14" fill="#cfe8ff" opacity=".35"/><text x="0" y="-33" text-anchor="middle" font-family="Chakra Petch,monospace" font-size="7" fill="#cfe8ff">OMNIA</text>`,
  hologram: () => `<ellipse cy="-2" rx="12" ry="4" fill="${CD}" stroke="#00e5ff"/><path d="M-10 -2L-6 -40H6L10 -2Z" fill="#00e5ff" opacity=".12"/><g fill="none" stroke="#7cf0ff" stroke-width="1.2" opacity=".9"><circle cy="-32" r="4"/><path d="M0 -28v12M-6 -24h12M0 -16l-4 10M0 -16l4 10"/></g>${[-30, -22, -14].map(y => `<path d="M-8 ${y}h16" stroke="#00e5ff" stroke-opacity=".25"/>`).join('')}`,
  office: () => `${csh(22)}<rect x="-22" y="-36" width="44" height="36" fill="#0f2240" stroke="#8b6dff"/>${[-28, -18, -8].map(y => [-16, -4, 8].map(x => `<rect x="${x}" y="${y}" width="9" height="6" fill="${x === -4 && y === -18 ? '#ffd23f' : '#8b6dff'}" opacity="${x === -4 && y === -18 ? 0.9 : 0.25}"/>`).join('')).join('')}<text x="0" y="-40" text-anchor="middle" font-family="Chakra Petch,monospace" font-size="8" fill="#c9b6ff">909</text>`,
  boardroom: () => `${csh(24)}<rect x="-24" y="-24" width="48" height="24" fill="#0f2240" stroke="#8b6dff"/><ellipse cy="-10" rx="15" ry="5" fill="${CD}" stroke="#c9b6ff"/>${[-12, -4, 4, 12].map(x => `<circle cx="${x}" cy="-17" r="2" fill="#8b6dff"/><circle cx="${x}" cy="-3" r="2" fill="#8b6dff"/>`).join('')}<rect x="-6" y="-14" width="12" height="7" fill="#00e5ff" opacity=".3"/>`,
  rooftop: () => `${csh(24)}<path d="M-24 0V-14H24V0Z" fill="#0f2240" stroke="#4da3ff"/><ellipse cy="-14" rx="22" ry="7" fill="${CD}" stroke="#b6ff3b"/><text x="0" y="-11" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="9" fill="#b6ff3b">H</text>${[-18, 18].map(x => nGlow(x, -16, '#b6ff3b', 1)).join('')}`,
  // Data Towers
  antenna: () => `${csh(14)}<path d="M-10 0L0 -48L10 0M-7 -14H7M-5 -26H5M-3 -38H3M-8 -8L5 -20M8 -8L-5 -20" stroke="#00ffa3" stroke-width="1.2" fill="none"/><g transform="translate(0 -48)"><path d="M-10 -6a12 12 0 0 1 20 0" stroke="#00ffa3" fill="none"/><path d="M-15 -10a18 18 0 0 1 30 0" stroke="#00ffa3" fill="none" opacity=".5"/>${nGlow(0, 0, '#b6ff3b', 1.6)}</g>`,
  cables: () => `${[-20, 20].map(x => `<rect x="${x - 3}" y="-32" width="6" height="32" fill="${CD}" stroke="#4da3ff"/>`).join('')}${['#00ffa3', '#00e5ff', '#8b6dff', '#ffb020', '#b6ff3b'].map((c, k) => `<path d="M-17 ${-28 + k * 4}Q0 ${-8 + k * 3 - (k % 2) * 10} 17 ${-26 + k * 4}" stroke="${c}" fill="none" stroke-width="1.3"/>`).join('')}`,
  firewall: () => `${csh(26)}<path d="M-26 0V-24H26V0Z" fill="${CD}" stroke="#00e5ff"/>${[-20, -12, -4].map((y, k) => `<path d="M-26 ${y}H26" stroke="#00e5ff" stroke-opacity=".5"/>${[-18, -6, 6, 18].map(x => `<path d="M${x + (k % 2) * 6} ${y}v${y === -4 ? 4 : 8}" stroke="#00e5ff" stroke-opacity=".5"/>`).join('')}`).join('')}<path d="M-26 -24q8 -16 14 -4q6 -14 12 -2q6 -14 12 -2q6 -12 14 4" fill="#00e5ff" opacity=".22"/><path d="M-4 -12h8v8h-8z" fill="none" stroke="#b6ff3b"/>`,
  archive: () => `${csh(22)}${[-14, 0, 14].map(x => `<rect x="${x - 6}" y="-34" width="12" height="34" fill="${CD}" stroke="#8b6dff"/>${[-30, -20, -10].map(y => `<rect x="${x - 4}" y="${y}" width="8" height="7" fill="none" stroke="#8b6dff" stroke-opacity=".7"/><path d="M${x - 1.5} ${y + 3.5}h3" stroke="#c9b6ff"/>`).join('')}`).join('')}<rect x="8" y="-22" width="12" height="7" fill="#c9b6ff" opacity=".6" transform="translate(6 0)"/>`,
  databridge: () => `${[-24, 24].map(x => `<rect x="${x - 5}" y="-40" width="10" height="40" fill="${CD}" stroke="#00ffa3"/>`).join('')}<path d="M-19 -28H19M-19 -22H19" stroke="#00ffa3" stroke-width="1.4"/>${[-12, -4, 4, 12].map(x => `<path d="M${x} -28v6" stroke="#00ffa3" stroke-opacity=".6"/>`).join('')}<path class="flow" d="M-19 -25H19" stroke="#fff" stroke-width="1.4"/>`,
  // Spire
  lift: () => `${csh(12)}<rect x="-8" y="-56" width="16" height="56" rx="8" fill="#0f2240" fill-opacity=".6" stroke="#4da3ff"/><rect x="-6" y="-30" width="12" height="10" rx="2" fill="#ffd23f" opacity=".85"/><path d="M0 -56V-30M0 -20V0" stroke="#4da3ff" stroke-opacity=".5"/>`,
  skygarden: () => `${csh(24)}<path d="M-24 0V-16H24V0Z" fill="#0f2240" stroke="#4da3ff"/>${[-16, -4, 8, 18].map(x => `<rect x="${x - 4}" y="-20" width="8" height="4" fill="#3a2a1a"/><circle cx="${x}" cy="-24" r="5" fill="#00ffa3" opacity=".75"/>`).join('')}<path d="M-24 -16l24 -10l24 10" stroke="#4da3ff" fill="none" stroke-opacity=".5"/>`,
  vault: () => `${csh(20)}<rect x="-22" y="-36" width="44" height="36" fill="${CD2}" stroke="${CE}"/><circle cy="-18" r="14" fill="${CD}" stroke="#ffd23f" stroke-width="2"/><circle cy="-18" r="9" fill="none" stroke="#ffd23f" stroke-dasharray="3 2"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 -18L${f1(Math.cos(a * Math.PI / 180) * 6)} ${f1(-18 + Math.sin(a * Math.PI / 180) * 6)}" stroke="#ffd23f"/>`).join('')}`,
  aiwarden: () => `${csh(16)}${neonR(-16, -40, 32, 40, '#c77dff', 4)}<ellipse cy="-24" rx="10" ry="6" fill="#05070d" stroke="#c77dff"/>${nGlow(0, -24, '#00e5ff', 3)}${[-34, -10, -6].map(y => `<path d="M-10 ${y}h20" stroke="#c77dff" stroke-opacity=".5"/>`).join('')}`,
  launch: () => `${csh(22)}<ellipse cy="-4" rx="22" ry="7" fill="${CD}" stroke="#ffb020"/><path d="M-22 -4l4 -4M22 -4l-4 -4" stroke="#ffb020"/><path d="M0 -10q8 -10 6 -40q-6 -8 -12 0q-2 30 6 40z" fill="#cfe8ff" stroke="#4da3ff"/><circle cy="-34" r="2.6" fill="#00e5ff"/><path d="M-6 -12l-5 6h5M6 -12l5 6h-5" fill="#4da3ff"/>`,
  // Core
  dock: () => `<rect x="-24" y="-18" width="48" height="14" rx="7" fill="${CD}" stroke="#00e5ff"/>${[-16, -8, 0, 8, 16].map(x => `<rect x="${x - 2}" y="-14" width="4" height="6" fill="#00e5ff" opacity=".5"/>`).join('')}<path d="M24 -11h10" stroke="#5a6a8a" stroke-width="4"/><path d="M34 -20l12 9l-12 9z" fill="#cfe8ff" stroke="#4da3ff"/>`,
  coolring: () => `<g transform="translate(0 -18)"><circle r="18" fill="none" stroke="#00e5ff" stroke-width="5" stroke-opacity=".25"/><circle r="18" fill="none" stroke="#00e5ff" stroke-width="2" stroke-dasharray="6 4"/><circle r="8" fill="${CD}" stroke="#7cf0ff"/>${nGlow(0, 0, '#7cf0ff', 2)}</g>`,
  memory: () => `${csh(22)}${[-16, -6, 4, 14].map((x, k) => `<path d="M${x} 0V${-16 - k % 2 * 10}l4 -6l4 6V0z" fill="#c77dff" fill-opacity=".35" stroke="#c77dff"/>`).join('')}`,
  barrier: () => `<path d="M-28 0Q0 -60 28 0" fill="#00e5ff" fill-opacity=".1" stroke="#00e5ff" stroke-width="2"/>${[-18, -6, 6, 18].map(x => `<path d="M${x} ${f1(-60 * (1 - (x / 28) ** 2) * 0.5)}V0" stroke="#00e5ff" stroke-opacity=".3"/>`).join('')}<text x="0" y="-10" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="9" fill="#7cf0ff">25</text>`,
  core: () => `<g transform="translate(0 -22)"><circle r="20" fill="#c77dff" opacity=".18"/><circle r="13" fill="${CD}" stroke="#c77dff" stroke-width="2"/><circle r="6" fill="#fff"/><circle r="9" fill="none" stroke="#00e5ff" stroke-dasharray="2 3"/><ellipse rx="26" ry="7" fill="none" stroke="#00e5ff" transform="rotate(-20)"/></g>`
};
// The city under the map: avenues with lane marks and traffic, blocks split into lots, and every lot
// a building seen from above at a slant (roof plus lit south facade), or a plaza where the path runs.
const CYP = [
  { lot: 34, h: [8, 26], tint: ['#ffb020', '#00e5ff'], neon: 0.22, rows: [150, 420, 700], cols: [150, 440] },
  { lot: 26, h: [6, 16], tint: ['#b6ff3b', '#ff4fd8', '#00e5ff', '#ffb020'], neon: 0.5, rows: [120, 330, 560, 780], cols: [110, 300, 480] },
  { lot: 40, h: [6, 18], tint: ['#ffb020'], neon: 0.12, rows: [180, 450, 720], cols: [210, 430], dim: 0.45, rail: 1 },
  { lot: 64, h: [34, 80], tint: ['#8b6dff', '#4da3ff'], neon: 0.25, rows: [200, 520], cols: [180, 430], glass: 1 },
  { lot: 40, h: [20, 46], tint: ['#00ffa3', '#00e5ff'], neon: 0.2, rows: [170, 470, 760], cols: [200, 420], ant: 1 },
  { lot: 52, h: [30, 70], tint: ['#4da3ff', '#00ffa3'], neon: 0.2, rows: [260, 560], cols: [150, 450], glass: 1, garden: 1 }
];
const lotHit = (x, y, w, h, avoid) => { for (let px = x; px <= x + w + 0.1; px += Math.max(6, w / Math.ceil(w / 12))) for (let py = y; py <= y + h + 0.1; py += Math.max(6, h / Math.ceil(h / 12))) if (near(px, py, avoid, 9)) return true; return false; };
function cyberCity(r, wi, avoid) {
  const P = CYP[wi] || CYP[CYP.length - 1], tint = () => pick(r, P.tint);
  let g = '', b = [];
  const road = (x, y, w, h) => g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#090e1a"/>`;
  for (const y of P.rows) { road(0, y - 14, 600, 28); g += P.rail ? `<path d="M0 ${y - 4}H600M0 ${y + 4}H600" stroke="#ffb020" stroke-opacity=".55" stroke-width="1.4"/>${Array.from({ length: 50 }, (_, i) => `<path d="M${i * 12} ${y - 7}v14" stroke="#3a3018" stroke-width="2"/>`).join('')}` : `<path d="M0 ${y}H600" stroke="#2a3a5a" stroke-width="1.2" stroke-dasharray="12 10"/><path d="M0 ${y - 14}H600M0 ${y + 14}H600" stroke="${P.tint[0]}" stroke-opacity=".28"/>`; }
  for (const x of P.cols) { road(x - 14, 0, 28, 900); g += P.rail ? `<path d="M${x - 4} 0V900M${x + 4} 0V900" stroke="#ffb020" stroke-opacity=".55" stroke-width="1.4"/>` : `<path d="M${x} 0V900" stroke="#2a3a5a" stroke-width="1.2" stroke-dasharray="12 10"/><path d="M${x - 14} 0V900M${x + 14} 0V900" stroke="${P.tint[0]}" stroke-opacity=".28"/>`; }
  for (const y of P.rows) for (const x of P.cols) g += P.rail ? `<rect x="${x - 22}" y="${y - 22}" width="44" height="44" rx="6" fill="none" stroke="#ffd23f" stroke-opacity=".5"/>` : [-1, 1].map(s => Array.from({ length: 5 }, (_, i) => `<rect x="${x - 10 + i * 5}" y="${y + s * 19 - 2}" width="3" height="5" fill="#cfe8ff" opacity=".22"/>`).join('')).join('');
  // traffic: cars with head and tail lights and light trails
  for (let k = 0; k < 26; k++) {
    const hz = r() < 0.6 && P.rows.length, lane = r() < 0.5 ? -7 : 7;
    if (hz) { const y = pick(r, P.rows) + lane, x = 20 + r() * 560, dir = lane < 0 ? -1 : 1; if (near(x, y, avoid, 16)) continue; g += `<path d="M${f1(x)} ${y}h${-dir * 40}" stroke="${lane < 0 ? '#cfe8ff' : '#ffb020'}" stroke-opacity=".25" stroke-width="2"/><rect x="${f1(x - 5)}" y="${y - 2.5}" width="10" height="5" rx="1.5" fill="${pick(r, ['#1e2c4c', '#2a2440', '#203a3a'])}"/><circle cx="${f1(x + dir * 5)}" cy="${y}" r="1.4" fill="${lane < 0 ? '#ffffff' : '#ffb020'}"/>`; }
    else { const x = pick(r, P.cols) + lane, y = 20 + r() * 860; if (near(x, y, avoid, 16)) continue; g += `<path d="M${x} ${f1(y)}v${lane < 0 ? 40 : -40}" stroke="${lane < 0 ? '#cfe8ff' : '#ffb020'}" stroke-opacity=".25" stroke-width="2"/><rect x="${x - 2.5}" y="${f1(y - 5)}" width="5" height="10" rx="1.5" fill="#1e2c4c"/>`; }
  }
  // blocks and lots
  const xs = [0, ...P.cols, 600], ys = [0, ...P.rows, 900];
  const lots = [];
  const split = (x, y, w, h) => { if (w > P.lot * 1.5 || h > P.lot * 1.5) { if (w >= h) { const c = w * (0.35 + r() * 0.3); split(x, y, c - 2, h); split(x + c + 2, y, w - c - 2, h); } else { const c = h * (0.35 + r() * 0.3); split(x, y, w, c - 2); split(x, y + c + 2, w, h - c - 2); } } else lots.push([x, y, w, h]); };
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) { const x0 = xs[i] + (i ? 18 : 6), x1 = xs[i + 1] - (i < xs.length - 2 ? 18 : 6), y0 = ys[j] + (j ? 18 : 6), y1 = ys[j + 1] - (j < ys.length - 2 ? 18 : 6); if (x1 - x0 > 12 && y1 - y0 > 12) split(x0, y0, x1 - x0, y1 - y0); }
  lots.sort((p, q) => p[1] + p[3] - q[1] - q[3]);
  for (const [x, y, w, h] of lots) {
    const cx = x + w / 2, cy = y + h / 2;
    if (w < 10 || h < 10) continue;
    if (near(cx, cy, avoid, Math.min(w, h) / 2 + 8) || lotHit(x, y, w, h, avoid)) {
      // plaza: paving grid and a tree or a bench light
      g += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="#0b1120" stroke="#141f38" stroke-width=".8"/>`;
      continue;
    }
    const hh = P.h[0] + r() * (P.h[1] - P.h[0]), fd = Math.min(h * 0.45, hh * 0.45), rh = h - fd, neon = r() < P.neon ? tint() : '';
    const roof = P.glass && r() < 0.6 ? '#13274a' : pick(r, ['#111a30', '#141e36', '#0f182c']);
    let s = `<rect x="${f1(x + 3)}" y="${f1(y + 4)}" width="${f1(w)}" height="${f1(h)}" fill="#000" opacity=".35"/>`;
    s += `<rect x="${f1(x)}" y="${f1(y + rh)}" width="${f1(w)}" height="${f1(fd)}" fill="#0a1020"/>`;
    // lit windows on the facade
    const wc = neon || tint();
    for (let fy = y + rh + 3; fy < y + h - 3; fy += 4.5) for (let fx = x + 2.5; fx < x + w - 3; fx += 4) if (r() < 0.42) s += `<rect x="${f1(fx)}" y="${f1(fy)}" width="2.2" height="2" fill="${r() < 0.8 ? wc : '#fff'}" opacity="${(0.35 + r() * 0.5).toFixed(2)}"/>`;
    s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(rh)}" fill="${roof}" stroke="${neon || CE}" stroke-width="${neon ? 1.4 : 0.8}"/>`;
    s += `<path d="M${f1(x)} ${f1(y + rh)}V${f1(y)}H${f1(x + w)}" stroke="#2a3c60" stroke-width=".8" fill="none"/>`;
    if (neon) s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(rh)}" fill="none" stroke="${neon}" stroke-width="5" stroke-opacity=".13"/>`;
    if (P.glass && roof === '#13274a') s += `<path d="M${f1(x + w * 0.2)} ${f1(y)}L${f1(x)} ${f1(y + rh * 0.4)}M${f1(x + w * 0.5)} ${f1(y)}L${f1(x)} ${f1(y + rh * 0.9)}" stroke="#cfe8ff" stroke-opacity=".12" stroke-width="3"/>`;
    // rooftop kit
    const rw = w - 6, rhh = rh - 6;
    if (rw > 8 && rhh > 8) {
      const k = r();
      if (w > 44 && rh > 30 && k < 0.1) s += `<circle cx="${f1(cx)}" cy="${f1(y + rh / 2)}" r="${f1(Math.min(w, rh) * 0.32)}" fill="none" stroke="#b6ff3b" stroke-opacity=".7"/><text x="${f1(cx)}" y="${f1(y + rh / 2 + 3.5)}" text-anchor="middle" font-family="Chakra Petch,monospace" font-weight="700" font-size="10" fill="#b6ff3b" opacity=".75">H</text>`;
      else if ((P.garden && k < 0.5) || k < 0.12) for (let i = 0; i < 4; i++) s += `<circle cx="${f1(x + 4 + r() * rw)}" cy="${f1(y + 4 + r() * rhh)}" r="${f1(2 + r() * 3)}" fill="#00ffa3" opacity=".45"/>`;
      else if (k < 0.45) { for (let px = x + 4; px < x + w - 7; px += 6) for (let py = y + 4; py < y + rh - 5; py += 5) s += `<rect x="${f1(px)}" y="${f1(py)}" width="5" height="4" fill="#1d3566" stroke="#2f4f8a" stroke-width=".4"/>`; }
      else for (let i = 0; i < 3; i++) { const ax = x + 3 + r() * (rw - 5), ay = y + 3 + r() * (rhh - 4); s += r() < 0.5 ? `<rect x="${f1(ax)}" y="${f1(ay)}" width="5" height="4" fill="#1e2c4c" stroke="#2a3c60" stroke-width=".5"/>` : `<circle cx="${f1(ax + 2)}" cy="${f1(ay + 2)}" r="2.2" fill="#0a1020" stroke="#2a3c60" stroke-width=".6"/>`; }
      if (P.ant && r() < 0.5) s += `<path d="M${f1(cx)} ${f1(y + rh / 2)}v-14" stroke="#00ffa3" stroke-width="1.2"/>${nGlow(f1(cx), f1(y + rh / 2 - 15), '#b6ff3b', 1)}`;
    }
    g += P.dim ? `<g opacity="${P.dim}">${s}</g>` : s;
  }
  if (P.ant) for (let k = 0; k < 10; k++) { const a = pick(r, lots), c = pick(r, lots); if (Math.hypot(a[0] - c[0], a[1] - c[1]) < 180 && !near((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, avoid, 30)) g += `<path d="M${f1(a[0] + a[2] / 2)} ${f1(a[1])}Q${f1((a[0] + c[0]) / 2 + a[2] / 2)} ${f1((a[1] + c[1]) / 2 + 30)} ${f1(c[0] + c[2] / 2)} ${f1(c[1])}" stroke="#00e5ff" stroke-opacity=".35" fill="none"/>`; }
  // street lamps along the path
  return g;
}
KIT.cyber = {
  mark: CMARK, ms: 1.4, box: [20, 30, 580, 890],
  markBase(c, x, y) { c.put(x, y + 2, 1, `<ellipse rx="34" ry="12" fill="#070b16" opacity=".85"/><ellipse rx="34" ry="12" fill="none" stroke="#1e2c4c"/>`, 0, -500 + y); },
  tree: () => '', crops: [], hedge: '', hw: 0, bushP: 0, bush: () => '',
  deco: {
    solar: r => `<g transform="rotate(${f1((r() - 0.5) * 30)})"><rect x="-18" y="-6" width="36" height="12" fill="#13274a" stroke="#4da3ff" stroke-width=".8"/><path d="M-9 -6v12M0 -6v12M9 -6v12M-18 0h36" stroke="#4da3ff" stroke-opacity=".6" stroke-width=".6"/></g>`,
    module: r => `<rect x="-12" y="-7" width="24" height="14" rx="7" fill="#0c1426" stroke="${pick(r, ['#00e5ff', '#c77dff'])}" stroke-width="1.2"/><circle cx="-5" r="1.6" fill="#ffd23f"/><circle cx="2" r="1.6" fill="#00e5ff"/>`
  },
  lands: [
    { marks: ['hideout', 'ramen', 'camera', 'garage', 'node'], use: [] },
    { marks: ['chips', 'sign', 'drone', 'casino', 'turnstile'], use: [] },
    { marks: ['platform', 'switch', 'offline', 'servers', 'freight'], use: [] },
    { marks: ['lobby', 'hologram', 'office', 'boardroom', 'rooftop'], use: [] },
    { marks: ['antenna', 'cables', 'firewall', 'archive', 'databridge'], use: [] },
    { marks: ['lift', 'skygarden', 'vault', 'aiwarden', 'launch'], use: [] },
    { marks: ['dock', 'coolring', 'memory', 'barrier', 'core'], use: [['deco', 10, 'solar', 60], ['deco', 8, 'module', 50]] }
  ]
};
