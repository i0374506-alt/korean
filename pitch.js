// Voice pitch of a recording: used to show whether a sentence ends flat, falling or rising.
(function (root) {
  const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

  // samples -> [{ t: seconds, st: semitones }] for voiced frames only
  function contour(samples, rate) {
    const step = Math.max(1, Math.floor(rate / 11025)), sr = rate / step, n = Math.floor(samples.length / step);
    const x = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < step; j++) s += samples[i * step + j]; x[i] = s / step; }
    const win = Math.round(sr * 0.04), hop = Math.round(sr * 0.015), lo = Math.floor(sr / 450), hi = Math.ceil(sr / 75);
    const frames = [];
    let top = 0;
    for (let s = 0; s + win + hi < n; s += hop) {
      let e = 0;
      for (let i = 0; i < win; i++) e += x[s + i] * x[s + i];
      const rms = Math.sqrt(e / win);
      top = Math.max(top, rms);
      frames.push({ s, e, rms });
    }
    const out = [];
    for (const f of frames) {
      if (f.rms < top * 0.1 || f.rms < 0.001) continue;
      const r = [];
      let best = 0;
      for (let lag = lo; lag <= hi; lag++) {
        let c = 0, e2 = 0;
        for (let i = 0; i < win; i++) { const b = x[f.s + i + lag]; c += x[f.s + i] * b; e2 += b * b; }
        r[lag] = c / Math.sqrt(f.e * e2 || 1);
        best = Math.max(best, r[lag]);
      }
      if (best < 0.6) continue;
      // First strong peak, so we do not jump an octave down.
      for (let lag = lo + 1; lag < hi; lag++) {
        if (r[lag] > best * 0.9 && r[lag] >= r[lag - 1] && r[lag] >= r[lag + 1]) {
          const d = r[lag - 1] - 2 * r[lag] + r[lag + 1], fine = d ? lag + (0.5 * (r[lag - 1] - r[lag + 1])) / d : lag;
          out.push({ t: (f.s + win / 2) / sr, st: 12 * Math.log2(sr / fine / 100) });
          break;
        }
      }
    }
    return out.map((p, i) => ({ t: p.t, st: median(out.slice(Math.max(0, i - 2), i + 3).map(q => q.st)) }));
  }

  // 'up' | 'down' | 'flat' | null (too short to tell), from the last third of a second
  function ending(c) {
    if (c.length < 12) return null;
    const last = c[c.length - 1].t, tail = c.filter(p => p.t > last - 0.35);
    if (tail.length < 8) return null;
    const k = Math.ceil(tail.length / 3), d = median(tail.slice(-k).map(p => p.st)) - median(tail.slice(0, k).map(p => p.st));
    return d > 2 ? 'up' : d < -1 ? 'down' : 'flat';
  }
  const api = { contour, ending };
  root.PITCH = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
