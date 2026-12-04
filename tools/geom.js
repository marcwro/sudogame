// Dumps map geometry (nodes, routes, label zones) for tools/paintmap.py.
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../src/map.js', 'utf8');
const grab = re => src.match(re)[0];
eval([grab(/const OV = .*\n/), grab(/const LAYOUT = [\s\S]*?\n\];\n/), grab(/let DN[\s\S]*?\nuseLand\(0\);\n/), grab(/function crPts[\s\S]*?\n}\n/)].join('\n') + `
const lands = LAYOUT.map((_, wi) => { useLand(wi); return { DN, CROWN, GATE, route: crPts(ROAD, false, 10), branch: crPts([CROWN, [(CROWN[0] + GATE[0]) / 2 + 10, (CROWN[1] + GATE[1]) / 2 - 18], GATE], false, 10) }; });
const out = Object.assign({ OV, ovRoute: crPts(OV, false, 14), lands }, lands[0]);
fs.writeFileSync(process.argv[2], JSON.stringify(out));`);
