// Run: node tests/daily.test.js            checks the format and pronunciation of every daily lesson
//      node tests/daily.test.js --online   also opens each source and looks for the quoted evidence
//      node tests/daily.test.js --online 2026-12-19   only the sources of lessons from that day on
const fs = require('fs'), path = require('path');
const KP = require('../phonetics.js'), check = require('../dailycheck.js');
const dir = path.join(__dirname, '..', 'daily'), only = process.argv.find(a => /^\d{4}-/.test(a));
let bad = 0;
const fail = (...a) => { bad++; console.log('FAIL', ...a); };
const read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const index = read('index.json').days, files = fs.readdirSync(dir).filter(f => /^\d{4}-\d\d-\d\d\.json$/.test(f)).map(f => f.slice(0, 10));
if (index.map(d => d.date).join() !== [...files].sort().reverse().join()) fail('index.json must list every lesson, newest first');
const titles = new Set();
const lessons = files.map(f => { const l = read(f + '.json'); check(l, KP).forEach(m => fail(f, m)); if (l.date !== f) fail(f, 'date field');
  if (titles.has(l.t)) fail(f, 'title already used', l.t); titles.add(l.t);
  const i = index.find(d => d.date === f); if (!i || i.t !== l.t) fail(f, 'title differs from index'); return l; });
(async () => {
  if (process.argv.includes('--online')) {
    const pages = new Map();
    for (const l of lessons.filter(x => !only || x.date >= only)) for (const s of l.src) {
      if (!pages.has(s.u)) {
        const t = await fetch(s.u, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(40000) }).then(r => (r.ok ? r.text() : ''), () => '');
        pages.set(s.u, t.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[\sː]+/g, ' '));
      }
      const t = pages.get(s.u);
      if (!t) { fail(l.date, 'source did not open', s.u); continue; }
      for (const k of s.k) if (!t.includes(k)) fail(l.date, `"${k}" not found in`, s.t); else console.log('found', k, '|', s.t);
    }
  }
  console.log(bad ? `${bad} failure(s)` : `all passed (${lessons.length} lesson(s))`);
  process.exitCode = bad ? 1 : 0;
})();
