// Dumps map geometry (nodes, routes, label zones) for tools/paintmap.py.
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../src/map.js', 'utf8');
const grab = re => src.match(re)[0];
eval([grab(/const OV = .*\n/), grab(/const DN = .*\n/), grab(/const CROWN = .*\n/), grab(/function crPts[\s\S]*?\n}\n/)].join('\n') + `
const main = [[300, 905]].concat(DN, [CROWN]);
const out = { OV, DN, CROWN, GATE, route: crPts(main, false, 12), branch: crPts([CROWN, [420, 118], GATE], false, 10), ovRoute: crPts(OV, false, 14) };
fs.writeFileSync(process.argv[2], JSON.stringify(out));`);
