// Rules every daily lesson file must pass. Used by the page (a broken file is never shown) and by the tests.
(function (root) {
  const ROLE = /^[soptv]$/;
  const HOSTS = ['korean.go.kr', 'ksif.or.kr', 'aks.ac.kr', 'wiktionary.org', 'wikipedia.org'];
  function check(l, KP) {
    const bad = [], need = (ok, m) => { if (!ok) bad.push(m); }, str = x => typeof x === 'string' && x.trim().length > 0;
    const walk = x => { if (typeof x === 'string') need(!/[<>]/.test(x), 'markup in text: ' + x.slice(0, 40)); else if (x && typeof x === 'object') Object.values(x).forEach(walk); };
    const pairs = (a, n, m) => { const ok = Array.isArray(a) && a.every(x => Array.isArray(x) && x.length === n && x.every(str)); need(ok, m); return ok ? a : []; };
    const kor = (t, m) => need(KP.pronounce(t).syl.length > 0 && !/undefined/.test(KP.respell(KP.pronounce(t))), m + ': ' + t);
    if (!l || typeof l !== 'object') return ['not an object'];
    walk(l);
    need(/^\d{4}-\d\d-\d\d$/.test(l.date || ''), 'date');
    need(str(l.t) && str(l.hook), 'title or hook');
    need(Array.isArray(l.b) && l.b.length >= 2, 'at least two blocks');
    (l.b || []).forEach(b => {
      need(str(b.h), 'block heading');
      if (b.sent || b.vn) {
        const s = pairs(b.sent, 2, 'sent'), v = pairs(b.vn, 2, 'vn');
        need([...s, ...v].every(x => ROLE.test(x[1])), 'sticker role');
        need(s.length && s[s.length - 1][1] === 'v', 'the verb sticker must be last in Korean');
        need(s.map(x => x[1]).sort().join() === v.map(x => x[1]).sort().join(), 'stickers differ between languages');
      }
      if (b.play) pairs(b.play, 2, 'play').forEach(x => kor(x[0], 'play'));
      if (b.grid) {
        pairs(b.grid, (b.grid[0] || []).length, 'grid');
        const w = b.grid[0].indexOf('Viết'), r = b.grid[0].indexOf('Đọc');
        if (w >= 0 && r >= 0) b.grid.slice(1).forEach(x => { const p = KP.pronounce(x[w]).text; need(p === x[r], `pronunciation of ${x[w]}: engine ${p}, lesson ${x[r]}`); });
      }
    });
    const say = pairs(l.say, 2, 'say'); need(say.length >= 3, 'three sentences to say'); say.forEach(x => kor(x[0], 'say'));
    need(pairs(l.free, 2, 'free').length === 3, 'three Sino-Vietnamese words');
    if (l.trap) need(Array.isArray(l.trap) && l.trap.length === 3 && l.trap.every(str), 'trap');
    if (l.role) { const r = pairs(l.role, 3, 'role'); need(r.some(x => x[0] === 'B') && r.every(x => 'AB'.includes(x[0])), 'role speakers'); r.forEach(x => kor(x[1], 'role')); }
    need(Array.isArray(l.q) && l.q.length === 3, 'three questions');
    (l.q || []).forEach(q => {
      if (q.k === 'order') need(str(q.q) && Array.isArray(q.a) && q.a.length > 1 && new Set(q.a).size === q.a.length, 'order question');
      else {
        need((q.k === 'ear' || (q.k === 'pick' && str(q.q))) && Array.isArray(q.o) && q.o.length > 1 && q.o.every(str) && new Set(q.o).size === q.o.length, 'choice question');
        if (q.vi) need(q.vi.length === q.o.length, 'option meanings');
        if (q.k === 'ear' && q.o) need(new Set(q.o.map(o => KP.pronounce(o).text + (o.endsWith('?') ? '?' : ''))).size === q.o.length, 'listening options sound the same');
      }
    });
    const host = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.hostname : ''; } catch (e) { return ''; } };
    const ok = Array.isArray(l.src) && l.src.length >= 2 && l.src.every(s => str(s.h) && str(s.t) && Array.isArray(s.k) && s.k.length && s.k.every(str) && HOSTS.some(h => host(s.u) === h || host(s.u).endsWith('.' + h)));
    need(ok, 'at least two sources, each from an approved site with quoted evidence');
    need(ok && l.src.some(s => host(s.u).endsWith('korean.go.kr')), 'one source must be korean.go.kr');
    return bad;
  }
  root.DAILY_CHECK = check;
  if (typeof module !== 'undefined') module.exports = check;
})(typeof window !== 'undefined' ? window : globalThis);
