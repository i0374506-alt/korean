// Everything that touches the speaker or the microphone.
// iOS notes: recording and recognition fight over the microphone, so only one runs at a time, and
// recordings are played with Web Audio because <audio> playback can break later recognition on iOS.
(function () {
  const synth = window.speechSynthesis;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const clips = new Map(); // target text -> { buf, gain, quiet } ; kept in memory only
  let voice = null, utter = null, recorder = null, recog = null, source = null, ctx = null, token = 0;

  function pickVoice() {
    const ko = (synth ? synth.getVoices() : []).filter(v => /^ko/i.test(v.lang));
    const rank = v => (/premium|enhanced|고급|향상/i.test(v.name) ? 0 : /yuna|유나/i.test(v.name) ? 1 : /google|natural|sunhi/i.test(v.name) ? 2 : 3);
    voice = ko.sort((a, b) => rank(a) - rank(b))[0] || null;
    return voice;
  }
  if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); }
  const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* not supported */ } };

  function stopAll() {
    token++;
    if (synth) synth.cancel();
    if (source) { try { source.stop(); } catch (e) { /* already stopped */ } source = null; }
    if (recog) { const r = recog; recog = null; try { r.abort(); } catch (e) { /* not running */ } }
    if (recorder && recorder.state !== 'inactive') recorder.stop();
  }

  // Resolves true when the phrase was spoken, false when stopped or silent.
  function speak(text, rate = 0.9) {
    stopAll();
    const my = token;
    return new Promise((resolve, reject) => {
      if (!synth) return reject(new Error('no-voice'));
      pickVoice();
      if (!voice && synth.getVoices().length) return reject(new Error('no-voice'));
      session('playback');
      utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';
      if (voice) utter.voice = voice;
      utter.rate = rate;
      let started = false;
      const guard = setTimeout(() => { if (!started && my === token) { synth.cancel(); reject(new Error('silent')); } }, 4000);
      utter.onstart = () => { started = true; clearTimeout(guard); };
      utter.onend = () => { clearTimeout(guard); resolve(my === token); };
      utter.onerror = () => { clearTimeout(guard); if (my === token) reject(new Error('silent')); else resolve(false); };
      synth.speak(utter);
    });
  }

  const newCtx = () => {
    if (ctx) ctx.close().catch(() => {});
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    return ctx;
  };

  async function record(text, onStart) {
    stopAll();
    if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error('no-mic');
    session('play-and-record');
    const my = token;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const off = () => stream.getTracks().forEach(t => t.stop());
    if (my !== token) { off(); return null; }
    const mime = ['audio/mp4', 'audio/webm'].find(m => MediaRecorder.isTypeSupported(m));
    const rec = recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const parts = [];
    const done = new Promise(res => { rec.onstop = res; });
    rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
    rec.start();
    onStart();
    const limit = setTimeout(() => rec.state !== 'inactive' && rec.stop(), 10000);
    await done;
    clearTimeout(limit);
    off();
    if (recorder === rec) recorder = null;
    if (my === token) session('playback'); // otherwise another action already owns the audio session
    if (!parts.length) throw new Error('empty');
    const bytes = await new Blob(parts, { type: rec.mimeType }).arrayBuffer();
    const c = newCtx();
    const buf = await new Promise((res, rej) => { const p = c.decodeAudioData(bytes, res, rej); if (p && p.catch) p.catch(rej); });
    let peak = 0;
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; }
    const clip = { buf, gain: Math.min(8, 0.9 / Math.max(peak, 0.01)), quiet: peak < 0.02 };
    clips.set(text, clip);
    return clip;
  }
  const stopRecord = () => { if (recorder && recorder.state !== 'inactive') recorder.stop(); };

  function playOn(c, clip) {
    return new Promise(resolve => {
      const s = source = c.createBufferSource(), g = c.createGain();
      s.buffer = clip.buf; g.gain.value = clip.gain;
      s.connect(g); g.connect(c.destination);
      s.onended = () => { if (source === s) source = null; resolve(); };
      s.start();
    });
  }
  function playClip(text) { stopAll(); session('playback'); return playOn(newCtx(), clips.get(text)); }
  async function compare(text) {
    const c = newCtx(); // created inside the tap so iOS lets it play later
    if (await speak(text)) { c.resume(); await playOn(c, clips.get(text)); }
  }

  // Resolves with a list of candidate transcripts. Rejects with Error(code).
  function listen(onStart) {
    stopAll();
    const my = token;
    return new Promise((resolve, reject) => {
      if (!Rec) return reject(new Error('no-recog'));
      session('auto');
      const r = recog = new Rec();
      let heard = [], over = false;
      r.lang = 'ko-KR'; r.maxAlternatives = 5; r.interimResults = true; r.continuous = false;
      const finish = err => {
        if (over) return;
        over = true; clearTimeout(soft); clearTimeout(hard);
        if (recog === r) recog = null;
        if (my === token) session('playback');
        if (heard.length) resolve(heard); else reject(new Error(err || 'no-speech'));
      };
      const soft = setTimeout(() => { try { r.stop(); } catch (e) { finish('stuck'); } }, 9000);
      const hard = setTimeout(() => { try { r.abort(); } catch (e) { /* gone */ } finish('stuck'); }, 12000);
      r.onstart = onStart;
      r.onresult = e => {
        const all = Array.from(e.results);
        // Alternatives of the last piece, each joined to what came before it.
        const head = all.slice(0, -1).map(x => x[0].transcript).join(' ');
        const last = all[all.length - 1];
        heard = Array.from(last, a => (head + ' ' + a.transcript).trim()).filter(Boolean);
        if (last.isFinal) { try { r.stop(); } catch (x) { /* ending */ } }
      };
      r.onerror = e => finish(e.error);
      r.onend = () => finish();
      try { r.start(); } catch (e) { finish('stuck'); }
    });
  }
  const stopListen = () => { if (recog) recog.stop(); };

  window.SPEECH = { speak, record, stopRecord, playClip, compare, listen, stopListen, stopAll, has: t => clips.has(t), get recognises() { return !!Rec; } };
})();
