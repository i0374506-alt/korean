// Korean pronunciation engine: spelling -> real pronunciation -> Vietnamese-style respelling,
// plus a log of which sound rules fired (used for the "Vì sao?" explanations) and answer scoring.
(function (root) {
  const INI = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
  const MED = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
  const FIN = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const isSyl = c => c >= '가' && c <= '힣';
  const split = c => {
    const n = c.charCodeAt(0) - 0xac00;
    return { i: INI[Math.floor(n / 588)], m: MED[Math.floor((n % 588) / 28)], f: FIN[n % 28] };
  };
  const join = s => String.fromCharCode(0xac00 + INI.indexOf(s.i) * 588 + MED.indexOf(s.m) * 28 + FIN.indexOf(s.f));

  const ASP = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' };
  const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' };
  const NASAL = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
  const NEUT = { ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ',
    ㅍ: 'ㅂ', ㅄ: 'ㅂ', ㄿ: 'ㅂ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ', ㄻ: 'ㅁ' };
  const CLUSTER = { ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅄ: 'ㅂㅅ' };
  const Y = 'ㅑㅒㅕㅖㅛㅠ';

  // Returns { syl:[{i,m,f,ch,sp}], text, rules:[{r,from,to}] }. sp = a space precedes this syllable.
  function pronounce(text) {
    const syl = [];
    let gap = 'start';
    for (const c of text) {
      if (isSyl(c)) { syl.push({ ...split(c), ch: c, gap }); gap = ''; }
      else if (c === ' ') gap = gap || 'space';
      else gap = 'stop';
    }
    const log = [];
    const note = (r, k) => log.push({ r, k });
    const N = syl.length;

    // Future / ability endings: ㄹ + 거·게·수 are pronounced tense.
    for (let k = 1; k < N; k++) {
      const a = syl[k - 1], b = syl[k], c = syl[k + 1];
      if (a.f !== 'ㄹ' || b.gap === 'stop' || !c) continue;
      const two = b.ch + c.ch;
      if (/^(거예|거야|게요|수있|수없)/.test(two)) { b.i = TENSE[b.i]; note('tenseL', k - 1); }
    }

    for (let k = 0; k < N; k++) {
      const a = syl[k];
      // Vowel simplifications
      if (a.m === 'ㅢ' && a.i !== 'ㅇ') { a.m = 'ㅣ'; note('vowel', k); }
      if (a.m === 'ㅖ' && a.i !== 'ㅇ' && a.i !== 'ㄹ') { a.m = 'ㅔ'; note('vowel', k); }
      if (a.m === 'ㅕ' && 'ㅈㅉㅊ'.includes(a.i)) { a.m = 'ㅓ'; note('vowel', k); }
    }

    for (let k = 0; k < N; k++) {
      const a = syl[k];
      if (!a.f) continue;
      const b = syl[k + 1];
      const linked = b && b.gap !== 'stop';
      const spaced = linked && b.gap === 'space';

      if (linked) {
        // ㅎ in the final position
        if ('ㅎㄶㅀ'.includes(a.f)) {
          const rest = a.f === 'ㄶ' ? 'ㄴ' : a.f === 'ㅀ' ? 'ㄹ' : '';
          if (ASP[b.i] && b.i !== 'ㅂ') { b.i = ASP[b.i]; a.f = rest; note('asp', k); continue; }
          if (b.i === 'ㅅ') { b.i = 'ㅆ'; a.f = rest; note('tense', k); continue; }
          if (b.i === 'ㅇ') {
            a.f = '';
            if (rest) b.i = rest;
            note('hdrop', k); continue;
          }
          if (b.i === 'ㄴ' && a.f === 'ㅎ') { a.f = 'ㄴ'; note('nasal', k); continue; }
          a.f = rest || 'ㄷ';
        }
        // stop + ㅎ -> aspirated
        if (b.i === 'ㅎ' && (!spaced || b.ch === '해' || b.ch === '하')) {
          let hit = '', keep = '';
          if ((a.f === 'ㄷ' || a.f === 'ㅌ') && b.m === 'ㅣ' && !spaced) hit = 'ㅊ';
          else if (a.f === 'ㄵ') { hit = 'ㅊ'; keep = 'ㄴ'; }
          else if (a.f === 'ㅈ' && !spaced) hit = 'ㅊ';
          else if (a.f === 'ㄼ') { hit = 'ㅍ'; keep = 'ㄹ'; }
          else if (a.f === 'ㄺ') { hit = 'ㅋ'; keep = 'ㄹ'; }
          else hit = ASP[NEUT[a.f] || a.f] || '';
          if (hit) { b.i = hit; a.f = keep; note('asp', k); continue; }
        }
        // linking into an empty ㅇ (kept inside one word, as learners first hear it)
        if (b.i === 'ㅇ' && a.f !== 'ㅇ' && !spaced) {
          if (b.m === 'ㅣ' && 'ㄷㅌㄾ'.includes(a.f)) {
            b.i = a.f === 'ㄷ' ? 'ㅈ' : 'ㅊ'; a.f = a.f === 'ㄾ' ? 'ㄹ' : ''; note('palatal', k); continue;
          }
          if (CLUSTER[a.f]) {
            const [x, y] = CLUSTER[a.f];
            a.f = x; b.i = y === 'ㅅ' ? 'ㅆ' : y;
          } else { b.i = a.f; a.f = ''; }
          note('link', k); continue;
        }
      }

      const before = a.f;
      a.f = NEUT[a.f] || a.f;
      const neutral = before !== a.f;
      if (linked) {
        if (TENSE[b.i] && ('ㄱㄷㅂ'.includes(a.f) || before === 'ㄵ')) { b.i = TENSE[b.i]; note('tense', k); }
        else if (NASAL[a.f] && 'ㄴㅁ'.includes(b.i)) { a.f = NASAL[a.f]; note('nasal', k); }
        else if (NASAL[a.f] && b.i === 'ㄹ') { a.f = NASAL[a.f]; b.i = 'ㄴ'; note('nasal', k); }
        else if ('ㅁㅇ'.includes(a.f) && b.i === 'ㄹ') { b.i = 'ㄴ'; note('nasal', k); }
        else if (!spaced && ((a.f === 'ㄴ' && b.i === 'ㄹ') || (a.f === 'ㄹ' && b.i === 'ㄴ'))) { a.f = 'ㄹ'; b.i = 'ㄹ'; note('lateral', k); }
        else if (neutral) note('final', k);
      } else if (neutral) note('final', k);
    }

    const out = syl.map(join);
    const seen = new Set();
    const rules = log.sort((p, q) => p.k - q.k).map(({ r, k }) => {
      const single = r === 'vowel' || (r === 'final' && (!syl[k + 1] || syl[k + 1].gap));
      const end = single ? k + 1 : k + 2;
      return { r, from: syl.slice(k, end).map(s => s.ch).join(''), to: out.slice(k, end).join('') };
    }).filter(x => { const id = x.r + x.from; return !seen.has(id) && seen.add(id); });

    let t = '';
    syl.forEach((s, k) => { t += (s.gap === 'space' || s.gap === 'stop' ? ' ' : '') + out[k]; });
    return { syl: syl.map((s, k) => ({ i: s.i, m: s.m, f: s.f, ch: s.ch, out: out[k], gap: s.gap })), text: t.trim(), rules };
  }

  // ---- Vietnamese-style respelling ----
  const VOW = { ㅏ: 'a', ㅐ: 'ê', ㅑ: 'ya', ㅒ: 'yê', ㅓ: 'ơ', ㅔ: 'ê', ㅕ: 'yơ', ㅖ: 'yê', ㅗ: 'ô', ㅘ: 'oa', ㅙ: 'uê',
    ㅚ: 'uê', ㅛ: 'yô', ㅜ: 'u', ㅝ: 'uơ', ㅞ: 'uê', ㅟ: 'uy', ㅠ: 'yu', ㅡ: 'ư', ㅢ: 'ưi', ㅣ: 'i' };
  const COD = { ㄱ: 'c', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' };
  const ONS = { ㄴ: 'n', ㅁ: 'm', ㅇ: '', ㅋ: 'kʰ', ㅌ: 'th', ㅍ: 'pʰ', ㅊ: 'chʰ', ㅎ: 'h', ㄲ: 'kk', ㄸ: 'tt', ㅃ: 'pp', ㅉ: 'cch' };
  const SOFT = { ㄱ: ['k', 'g'], ㄷ: ['t', 'đ'], ㅂ: ['p', 'b'], ㅈ: ['ch', 'j'] };

  // Lax stops become voiced between voiced sounds inside a word.
  const isVoiced = (s, prev) => !!(SOFT[s.i] && prev && !s.gap && (!prev.f || 'ㄴㄹㅁㅇ'.includes(prev.f)));
  function viet(s, prev) {
    let v = VOW[s.m], o;
    const y = Y.includes(s.m);
    if (SOFT[s.i]) o = SOFT[s.i][isVoiced(s, prev) ? 1 : 0];
    else if (s.i === 'ㄹ') o = prev && !s.gap && prev.f === 'ㄹ' ? 'l' : 'r';
    else if (s.i === 'ㅅ' || s.i === 'ㅆ') {
      const sh = y || s.m === 'ㅣ' || s.m === 'ㅟ';
      o = s.i === 'ㅅ' ? (sh ? 'sh' : 'x') : (sh ? 'ssh' : 'xx');
      if (y) v = v.slice(1);
    } else if (s.i === 'ㄴ' && y) { o = 'nh'; v = v.slice(1); }
    else o = ONS[s.i];
    return { on: o, vo: v, co: s.f ? COD[s.f] : '', all: o + v + (s.f ? COD[s.f] : '') };
  }
  function respell(p) {
    return p.syl.map((s, k) => (s.gap === 'start' ? '' : s.gap ? ' ' : '-') + viet(s, p.syl[k - 1]).all).join('');
  }

  // ---- Scoring what the phone heard ----
  const SINO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
  const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
  function sino(n) {
    if (n === 0) return '영';
    let s = '';
    [[10000, '만'], [1000, '천'], [100, '백'], [10, '십']].forEach(([u, w]) => {
      const q = Math.floor(n / u);
      if (q) s += (q > 1 ? sino(q) : '') + w;
      n %= u;
    });
    return s + (n ? SINO[n] : '');
  }
  function variants(text) {
    if (!/\d/.test(text)) return [text];
    const rep = f => text.replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+/g, d => (+d < 1e8 ? f(+d) : d));
    return [...new Set([rep(sino), rep(n => NATIVE[n] || sino(n)), rep(n => COUNT[n] || sino(n))])];
  }
  const SAME = { ㅐ: 'ㅔ', ㅒ: 'ㅖ', ㅙ: 'ㅚ', ㅞ: 'ㅚ' };
  function flat(p) {
    const a = [];
    p.syl.forEach((s, k) => {
      if (s.i !== 'ㅇ') a.push({ c: s.i, k, part: 'i' });
      a.push({ c: SAME[s.m] || s.m, k, part: 'm' });
      if (s.f) a.push({ c: s.f, k, part: 'f' });
    });
    return a;
  }
  const VOWELS = new Set(MED);
  const CLASS = c => { for (const g of ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅈㅊㅉ', 'ㅅㅆ']) if (g.includes(c)) return g; return c; };
  function subCost(a, b) {
    if (a === b) return 0;
    if (VOWELS.has(a) !== VOWELS.has(b)) return 3;
    return CLASS(a) === CLASS(b) ? 0.8 : 1.2;
  }
  // Align target and heard phonemes; returns score 0..1 and the list of mismatches.
  function align(target, heard) {
    const n = target.length, m = heard.length;
    const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) D[i][0] = i;
    for (let j = 1; j <= m; j++) D[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      D[i][j] = Math.min(D[i - 1][j - 1] + subCost(target[i - 1].c, heard[j - 1].c), D[i - 1][j] + 1, D[i][j - 1] + 1);
    const miss = [];
    let i = n, j = m;
    while (i || j) {
      if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - subCost(target[i - 1].c, heard[j - 1].c)) < 1e-9) {
        if (target[i - 1].c !== heard[j - 1].c) miss.unshift({ t: target[i - 1], h: heard[j - 1].c });
        i--; j--;
      } else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) { miss.unshift({ t: target[i - 1], h: '' }); i--; }
      else { miss.unshift({ t: null, h: heard[j - 1].c, k: i ? target[i - 1].k : 0 }); j--; }
    }
    return { score: Math.max(0, 1 - D[n][m] / Math.max(n, 1)), miss };
  }
  function grade(target, alternatives) {
    const tp = pronounce(target), tf = flat(tp);
    let best = null;
    for (const raw of alternatives) for (const v of variants(raw)) {
      const hp = pronounce(v);
      if (!hp.syl.length) continue;
      const hf = flat(hp);
      const tries = [hf];
      // Learners often say a short word two or three times: grade one repetition.
      for (const r of [2, 3]) if (hf.length === tf.length * r) tries.push(hf.slice(0, tf.length));
      for (const h of tries) {
        const g = align(tf, h);
        if (!best || g.score > best.score) best = { ...g, heard: raw, heardPron: hp.text };
      }
    }
    return best && { ...best, target: tp };
  }

  const api = { INI, MED, FIN, split, join, pronounce, viet, respell, isVoiced, grade, isSyl, VOW, COD };
  root.KP = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
