#!/usr/bin/env node
/* verify.cjs – kontrollerar Kökskollens data, scener, röst och regler. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./public/data.js");
const D = window.KOKS;
const app = fs.readFileSync(path.join(__dirname, "public/app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public/index.html"), "utf8");
let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(Array.isArray(D.UPPGIFTER) && D.UPPGIFTER.length === 15, "ska vara 15 uppgifter");
ok(D.NIVAER.length === 3, "ska vara 3 nivåer");
for (let n = 0; n < 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.length === 5, "nivå " + (n + 1) + " ska ha 5 uppgifter, har " + i.length);
}
const ids = new Set(), forkl = new Set();
for (const u of D.UPPGIFTER) {
  ok(!ids.has(u.id), "dubbelt id: " + u.id); ids.add(u.id);
  ok(u.alt.length === 3, "tre alternativ krävs: " + u.id);
  ok(u.ratt >= 0 && u.ratt < 3, "rätt index utanför: " + u.id);
  ok(new Set(u.alt).size === 3, "dubbla alternativ: " + u.id);
  ok(u.fraga.length > 15, "frågan för kort: " + u.id);
  ok(u.forklaring.length > 40, "förklaringen för kort: " + u.id);
  ok(!forkl.has(u.forklaring), "dubbel förklaring: " + u.id); forkl.add(u.forklaring);
  ok(app.includes(u.scen + ": () =>"), "scen saknas i app.js: " + u.scen);
}
const scener = [...app.matchAll(/^    ([a-zA-ZÅÄÖåäö]+): \(\) =>/gm)].map(m => m[1]);
for (const s of scener) ok(D.UPPGIFTER.some(u => u.scen === s), "scen utan uppgift: " + s);

/* röst: varje replik appen säger ska ha en mp3 */
const lines = {};
try {
  const src = fs.readFileSync(path.join(__dirname, "public/ljud/lines.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", src)(sandbox.window);
  Object.assign(lines, sandbox.window.__ROST || {});
} catch (e) { fel.push("ljud/lines.js kan inte läsas: " + e.message); }
const sagt = [];
for (const n of D.NIVAER) sagt.push(n.intro);
for (const u of D.UPPGIFTER) { sagt.push(u.fraga); sagt.push(D.RATT + " " + u.forklaring); }
sagt.push(D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.ALLA_KLARA + " " + D.SLUT_RAD);
for (const t of new Set(sagt)) {
  ok(lines[t], "saknar mp3: " + t.slice(0, 60));
  if (lines[t]) {
    const p = path.join(__dirname, "public/ljud", lines[t] + ".mp3");
    ok(fs.existsSync(p) && fs.statSync(p).size > 400, "mp3-filen saknas/tom: " + p);
  }
}
/* inga talsynteser, ingen tredjepart, inga länkar ut */
for (const f of ["app.js", "index.html"]) {
  const s = fs.readFileSync(path.join(__dirname, "public", f), "utf8");
  ok(!/speechSynthesis/.test(s), "speechSynthesis får inte finnas i " + f);
}
ok(!/<a [^>]*href="http/.test(html), "inga länkar ut från appen");
ok(html.includes("kotten.js"), "kodsnutten kotten.js saknas");
ok(html.includes('lang="sv"'), "lang=sv saknas");
ok(html.includes("touch-action") || fs.readFileSync(path.join(__dirname, "public/styles.css"), "utf8").includes("touch-action"), "touch-action saknas");

if (fel.length) { console.log("FEL (" + fel.length + "):"); fel.forEach(f => console.log("  - " + f)); process.exit(1); }
console.log("OK: 15 uppgifter, 3 nivåer, " + scener.length + " scener, " + Object.keys(lines).length + " röstfiler, inga regelbrott.");
