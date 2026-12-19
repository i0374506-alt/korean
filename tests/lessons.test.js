// Run: node tests/lessons.test.js   (-v prints every phrase with its pronunciation)
const KP = require('../phonetics.js'), L = require('../lessons.js'), P = require('../pitch.js'), C = require('../data.js');
let bad = 0;
const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const V = process.argv.includes('-v');
if (L.LESSONS.length !== 20) fail('lesson count', L.LESSONS.length);
const free = new Map();
L.LESSONS.forEach((l, n) => {
  const at = `lesson ${n + 1}`;
  if (!l.t || !l.hook || !l.b.length || !l.say.length) fail(at, 'missing part');
  if (l.free.length !== 3) fail(at, 'free words');
  if (l.q.length !== (n === 19 ? 6 : 3)) fail(at, 'quiz length');
  l.b.forEach(b => {
    [...(b.sent || []), ...(b.vn || [])].forEach(x => { if (!L.ROLES[x[1]]) fail(at, 'role', x); });
    if (b.sent && b.sent.map(x => x[1]).sort().join() !== b.vn.map(x => x[1]).sort().join()) fail(at, 'stickers differ', b.h);
    if (b.sent && b.sent[b.sent.length - 1][1] !== 'v') fail(at, 'verb must be last', b.h);
    if (b.grid && new Set(b.grid.map(r => r.length)).size !== 1) fail(at, 'ragged grid', b.h);
    // "Viết / Đọc" tables must agree with the pronunciation engine
    if (b.grid) { const w = Math.max(b.grid[0].indexOf('Viết'), b.grid[0].indexOf('Sẽ')), r = b.grid[0].indexOf('Đọc');
      if (w >= 0 && r >= 0) b.grid.slice(1).forEach(x => { const p = KP.pronounce(x[w]).text; if (p !== x[r]) fail(at, x[w], 'engine says', p, 'table says', x[r]); }); }
  });
  l.q.forEach(q => {
    if (q.k === 'order') { if (new Set(q.a).size !== q.a.length) fail(at, 'repeated chunk', q.a); }
    else if (new Set(q.o).size !== q.o.length) fail(at, 'repeated option', q.o);
    if (q.k === 'ear' && new Set(q.o.map(o => KP.pronounce(o).text + (o.endsWith('?') ? '?' : ''))).size !== q.o.length) fail(at, 'options sound the same', q.o);
    if (q.vi && q.vi.length !== q.o.length) fail(at, 'meanings', q.o);
  });
  if (l.role && !l.role.some(r => r[0] === 'B')) fail(at, 'no learner line');
  const all = [...l.say.map(x => x[0]), ...(l.role || []).map(x => x[1]), ...l.free.map(x => x[0])];
  for (const t of all) {
    const p = KP.pronounce(t);
    if (!p.syl.length || /undefined/.test(KP.respell(p))) fail(at, t);
    p.rules.forEach(r => { if (!C.RULES[r.r]) fail('rule', r.r); });
    if (V) console.log(n + 1, t, `[${p.text}]`, KP.respell(p));
  }
});

// Pitch: synthetic voices with a known ending
const tone = (f0, f1, rate = 48000, sec = 1) => { const a = new Float32Array(rate * sec); let ph = 0;
  for (let i = 0; i < a.length; i++) { const t = i / a.length, f = t < 0.7 ? f0 : f0 + (f1 - f0) * (t - 0.7) / 0.3; ph += 2 * Math.PI * f / rate; a[i] = 0.3 * Math.sin(ph) + 0.2 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph); } return a; };
for (const [f0, f1, want] of [[220, 320, 'up'], [220, 160, 'down'], [220, 220, 'flat'], [120, 180, 'up'], [300, 220, 'down']]) {
  for (const rate of [44100, 48000]) { const got = P.ending(P.contour(tone(f0, f1, rate), rate)); if (got !== want) fail('pitch', f0, f1, rate, got); }
}
const mid = P.contour(tone(220, 220), 48000)[10].st, want = 12 * Math.log2(2.2);
if (Math.abs(mid - want) > 0.3) fail('pitch value', mid, want);
if (P.ending(P.contour(new Float32Array(48000), 48000)) !== null) fail('silence');
const g = KP.grade('이해 못 했어요', ['이해 못했어요']); if (g.score !== 1) fail('못 했어요 spacing', g.miss);
console.log(bad ? `${bad} failure(s)` : 'all passed');
process.exit(bad ? 1 : 0);
