{
  const { DAYS, RULES, CONS, VOWELS, CODAS, ROUND, PAIRS, PAIR_WHY } = COURSE;
  const view = document.getElementById('view'), notice = document.getElementById('notice');
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const sup = s => s.replace(/ʰ/g, '<sup>h</sup>');
  const ko = (s, cls = '') => `<span lang="ko" class="ko ${cls}">${esc(s)}</span>`;
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---- Saved progress (this phone only) ----
  const KEY = 'tieng-han-moi-ngay';
  const S = { tab: 'course', day: 0, at: 0, known: {}, lesson: 0, done: {} };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode */ }
  if (!DAYS[S.day]) S.day = 0;
  if (!DAYS[S.day].w[S.at]) S.at = 0;
  if (!(S.lesson >= 0 && S.lesson < LESSONS.LESSONS.length)) S.lesson = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  const knownIn = d => DAYS[d].w.filter(w => S.known[w[0]]).length;
  const lab = { i: 'ㄱ', m: 'ㅏ', f: '' };
  let quiz = null;

  const ICON = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l13 8-13 8z"/></svg>',
    mic: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1a3 3 0 013 3v6a3 3 0 01-6 0V4a3 3 0 013-3zM4 9h2a4 4 0 008 0h2a6 6 0 01-5 5.9V19H9v-4.1A6 6 0 014 9z"/></svg>',
    stop: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2"/></svg>',
    check: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 16.5L1.5 10l2-2 4 4.200L16.500 3l2 2z"/></svg>',
  };
  const btn = (act, icon, label, cls = '', dis = false) => `<button class="act ${cls}" data-act="${act}" ${dis ? 'disabled' : ''}>${ICON[icon]}<span>${label}</span></button>`;

  // ---- Side view of the mouth; the blue dot is where to block the air ----
  const TONGUE = {
    glot: 'M146 170V130C136 113 100 113 78 121C64 126 62 132 68 138C84 150 120 156 146 170Z',
    velar: 'M146 170L147 120C147 100 136 89 125 89C112 92 104 116 84 123C66 128 62 132 68 138C84 150 120 156 146 170Z',
    alv: 'M146 170V130C136 114 110 116 95 111C84 106 79 91 71 89C63 92 65 120 68 138C84 150 120 156 146 170Z',
    pal: 'M146 170V128C136 108 114 88 97 84C84 83 76 98 70 114C64 126 63 132 68 138C84 150 120 156 146 170Z',
    teeth: 'M146 170V130C136 113 104 112 84 108C74 104 68 102 65 105C62 112 64 130 68 138C84 150 120 156 146 170Z',
  };
  const SPOT = { glot: [154, 150], velar: [125, 88], alv: [71, 89], pal: [96, 84], teeth: [64, 103], lip: [37, 102] };
  const PLACE = { glot: 'cổ họng', velar: 'cuống lưỡi nâng lên', alv: 'đầu lưỡi chạm lợi trên', pal: 'mặt lưỡi chạm vòm miệng', teeth: 'đầu lưỡi gần răng', lip: 'hai môi khép' };
  const mouth = p => `<svg class="mouth" viewBox="10 20 170 150" role="img" aria-label="Vị trí miệng: ${PLACE[p]}">
    <path fill="var(--skin)" d="M72 0C64 20 60 32 50 46L30 66C26 72 32 78 44 78L42 86C30 90 30 99 42 102C30 106 32 118 44 120C42 126 44 128 42 134C40 150 52 158 72 158C90 158 100 164 104 180H200V0Z"/>
    <path fill="var(--cave)" d="M46 75C68 58 120 54 146 70C160 80 164 96 164 112V180H146V120C142 104 148 92 138 82C120 70 76 68 52 78Z"/>
    <path fill="var(--cave)" d="M50 102C60 92 72 83 98 82C122 82 134 90 140 104L148 122V172C120 158 80 150 64 134Z"/>
    ${p === 'lip' ? '' : '<path fill="var(--cave)" d="M28 98L60 96V112L28 106Z"/>'}
    <path fill="var(--tongue)" d="${TONGUE[p] || TONGUE.glot}"/>
    <path fill="#fff" d="M55 92l8-5 1 14-6 1zM56 110l7-1 2 13-6-2z"/>
    <circle cx="${SPOT[p][0]}" cy="${SPOT[p][1]}" r="8" fill="var(--spot)" stroke="#fff" stroke-width="3"/></svg>`;
  const placeOf = s => (s.i === 'ㅇ' ? { ㄱ: 'velar', ㅇ: 'velar', ㄴ: 'alv', ㄷ: 'alv', ㄹ: 'alv', ㅁ: 'lip', ㅂ: 'lip' }[s.f] || 'glot' : CONS[s.i].p);

  function consText(s, prev) {
    const c = CONS[s.i], y = 'ㅑㅒㅕㅖㅛㅠ'.includes(s.m);
    if (c.v && KP.isVoiced(s, prev)) return c.v;
    if (c.l && prev && !s.gap && prev.f === 'ㄹ') return c.l;
    if (c.y && y) return c.y;
    if (c.i && (y || s.m === 'ㅣ' || s.m === 'ㅟ')) return c.i;
    return c.s;
  }
  function parts(s, prev) {
    const v = KP.viet(s, prev), line = (j, r, t, w = '') => `<dt lang="ko" class="ko">${j}</dt><dd>${r ? `<b>${sup(r)}</b>: ` : ''}${t}${w ? `<span class="warn">${w}</span>` : ''}</dd>`;
    return `<dl>${line(s.i, v.on, consText(s, prev))}${line(s.m, v.vo, VOWELS[s.m])}${s.f ? line(s.f, v.co, CODAS[s.f], 'ㄱㅇ'.includes(s.f) && 'ㅗㅛㅜㅠ'.includes(s.m) ? ROUND : '') : ''}</dl>`;
  }

  // ---- Listen / record / check panel, shared by words, examples and dialogue ----
  function panel(text, small) {
    const has = SPEECH.has(text);
    return `<div class="panel" data-say="${esc(text)}">
      ${btn('say', 'play', 'Nghe mẫu', 'main')}${btn('slow', 'play', 'Nghe chậm')}
      ${btn('rec', 'mic', 'Ghi âm giọng mình', small ? '' : 'wide')}
      ${btn('mine', 'play', 'Nghe giọng mình', '', !has)}${btn('cmp', 'play', 'So mẫu với mình', '', !has)}
      ${btn('check', 'check', 'Kiểm tra phát âm', small ? '' : 'main wide')}
      <div class="out" aria-live="polite"></div></div>`;
  }

  const dayBar = () => `<div class="days">${DAYS.map((d, i) => `<button data-day="${i}" aria-current="${i === S.day}" aria-label="Ngày ${i + 1}: ${d.t}" class="${knownIn(i) === 10 ? 'done' : ''}">${i + 1}</button>`).join('')}</div>`;
  const head = (title, right) => `<div class="top"><h1>${title}</h1><span>${right}</span></div>`;

  // ---- Words ----
  function words() {
    const day = DAYS[S.day], w = day.w[S.at], p = KP.pronounce(w[0]), e = KP.pronounce(w[3]);
    const first = p.syl[0].i, high = 'ㅋㅌㅍㅊㄲㄸㅃㅉㅅㅆㅎ'.includes(first);
    const changed = p.text.replace(/ /g, '') !== w[0].replace(/ /g, '');
    return `<header class="band"><div class="wrap">${head(`Ngày ${S.day + 1}: ${day.t}`, `Đã thuộc ${knownIn(S.day)}/10`)}${dayBar()}
      <div class="word"><p class="big ko" lang="ko">${w[0]}</p><p class="say">${sup(KP.respell(p))}</p><p class="mean">${w[1]}</p>
        <p class="tone"><svg viewBox="0 0 44 22" aria-hidden="true"><path d="${high ? 'M3 5H41' : 'M3 18C14 18 16 5 41 5'}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>${high ? 'Bắt đầu bằng giọng cao' : 'Bắt đầu bằng giọng thấp rồi lên'}</p></div>
      <div class="step"><button data-go="-1">Từ trước</button><b>${S.at + 1}/10</b><button data-go="1">Từ sau</button></div></div></header>
    <div class="wrap">
      <section>${panel(w[0])}</section>
      <section><h2>Đọc từng chữ</h2>${p.syl.map((s, k) => { const v = KP.viet(s, p.syl[k - 1]); return `<div class="syl"><div><button class="tile" data-say1="${s.out}" aria-label="Nghe chữ ${s.out}">${ko(s.out)}<i>${sup(v.all)}</i></button>${mouth(placeOf(s))}</div>${parts(s, p.syl[k - 1])}</div>`; }).join('')}
        <p class="small soft">Chấm xanh là chỗ chặn hoặc tạo ra âm. Bấm vào ô chữ để nghe riêng chữ đó.</p></section>
      <section><h2>Vì sao đọc như vậy?</h2>
        ${changed ? `<p>Viết là ${ko(w[0])}, nhưng đọc là ${ko('[' + p.text + ']')}.</p>` + p.rules.map(r => `<div class="why"><h3>${RULES[r.r].n}</h3><p class="chg ko" lang="ko">${r.from} → ${r.to}</p><p>${RULES[r.r].w}</p></div>`).join('')
          : '<p>Từ này đọc đúng như cách viết. Chỉ cần ghép các âm ở phần trên theo thứ tự: âm đầu, nguyên âm, âm cuối, giống như đánh vần tiếng Việt.</p>'}
        <div class="why"><h3>Mẹo cho người Việt</h3><p>${w[2]}</p></div></section>
      <section class="ex"><h2>Dùng trong câu</h2>${ko(w[3])}<p class="read">${sup(KP.respell(e))}</p><p>${w[4]}</p>${panel(w[3], true)}</section>
      <section><button class="act wide ${S.known[w[0]] ? '' : 'main'}" style="width:100%" data-known="${w[0]}">${ICON.check}<span>${S.known[w[0]] ? 'Đã thuộc. Bấm để bỏ đánh dấu' : 'Tôi đã thuộc từ này'}</span></button></section>
      <section><h2>10 từ hôm nay</h2><ol class="list">${day.w.map((x, i) => `<li><button data-at="${i}" aria-current="${i === S.at}">${ko(x[0])}<span>${x[1]}</span><span class="tick">${S.known[x[0]] ? '✓' : ''}</span></button></li>`).join('')}</ol></section>
      ${help()}</div>`;
  }
  const help = () => `<details><summary>Cách học và khi gặp lỗi trên iPhone</summary><ul>
    <li>Nghe mẫu 3 lần, nghe chậm 1 lần, rồi ghi âm giọng mình và so với mẫu. Cuối cùng bấm “Kiểm tra phát âm”.</li>
    <li>Luôn mở trang bằng Safari. Nếu mở trong Zalo, Messenger hay KakaoTalk thì micro thường không chạy.</li>
    <li>Không nghe thấy tiếng: tăng âm lượng và tắt chế độ im lặng.</li>
    <li>Không có giọng tiếng Hàn: vào Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói, Tiếng Hàn, rồi tải giọng Yuna.</li>
    <li>Không kiểm tra được phát âm: vào Cài đặt, Cài đặt chung, Bàn phím, rồi bật Đọc chính tả.</li>
    <li>Bản ghi âm chỉ nằm trên điện thoại và mất khi đóng trang. Khi bấm “Kiểm tra phát âm”, giọng nói có thể được gửi đến dịch vụ nhận dạng của Apple.</li></ul></details>`;

  // ---- Dialogue ----
  function talk() {
    const day = DAYS[S.day];
    return `<header class="band"><div class="wrap">${head(`Ngày ${S.day + 1}: ${day.t}`, 'Hội thoại')}${dayBar()}</div></header><div class="wrap"><section>
      <h2>Nghe cả đoạn, rồi tự nói từng câu</h2><button class="act main" data-act="all">${ICON.play}<span>Nghe cả đoạn</span></button>
      ${day.d.map(l => `<div class="line ${l[0] === 'B' ? 'b' : ''}">${ko(l[1])}<p class="read">${sup(KP.respell(KP.pronounce(l[1])))}</p><p>${l[2]}</p>${panel(l[1], true)}</div>`).join('')}</section></div>`;
  }

  // ---- Basic sounds ----
  const TRIO = [['가', '카', '까'], ['다', '타', '따'], ['바', '파', '빠'], ['자', '차', '짜'], ['사', '', '싸']];
  const CODA_EX = { ㄱ: '악', ㄴ: '안', ㄷ: '앋', ㄹ: '알', ㅁ: '암', ㅂ: '압', ㅇ: '앙' };
  function sounds() {
    const s = { ...lab, gap: 'start' }, ch = KP.join(s), v = KP.viet(s);
    const keys = (k, arr) => `<div class="keys">${arr.map(x => `<button lang="ko" class="ko" data-lab="${k}" data-v="${x}" aria-pressed="${lab[k] === x}" ${x ? '' : 'aria-label="Không có âm cuối"'}>${x || '–'}</button>`).join('')}</div>`;
    return `<header class="band"><div class="wrap">${head('Âm cơ bản', 'Vì sao đọc như vậy')}<p style="margin-top:8px">Chữ Hàn là các âm xếp thành một ô vuông. Cách ghép giống đánh vần tiếng Việt: b + a + n thành “ban”.</p></div></header><div class="wrap">
      <section><h2>Thử ghép một chữ</h2><div class="lab"><p class="ko" lang="ko">${ch}</p>${mouth(placeOf(s))}</div>
        <p class="labsay">${sup(v.all)}</p><button class="act main" style="width:100%;margin:12px 0 18px" data-say1="${ch}">${ICON.play}<span>Nghe chữ này</span></button>
        <h3>Âm đầu</h3>${keys('i', KP.INI)}<h3>Nguyên âm</h3>${keys('m', KP.MED)}<h3>Âm cuối</h3>${keys('f', ['', ...Object.keys(CODA_EX)])}${parts(s)}</section>
      <section><h2>Chữ cái vẽ lại hình cái miệng</h2><p>Vua Sejong tạo chữ Hàn năm 1443 bằng cách vẽ miệng khi phát âm. Thêm một nét nghĩa là thêm gió.</p>
        ${[['ㄱ', 'velar', 'Cuống lưỡi cong lên chặn họng. Thêm nét thành ㅋ, có thêm gió.'], ['ㄴ', 'alv', 'Đầu lưỡi chạm lợi trên. Thêm nét thành ㄷ, rồi ㅌ.'], ['ㅁ', 'lip', 'Cái miệng khép lại. Thêm nét thành ㅂ, rồi ㅍ.'], ['ㅅ', 'teeth', 'Hình chiếc răng. Thêm nét thành ㅈ, rồi ㅊ.'], ['ㅇ', 'glot', 'Vòng tròn cổ họng. Thêm nét thành ㅎ.']].map(x => `<div class="syl"><div>${mouth(x[1])}</div><div><p class="ko" lang="ko" style="font-size:44px;font-weight:700;line-height:1.1">${x[0]}</p><p>${x[2]}</p></div></div>`).join('')}</section>
      <section><h2>Ba kiểu hơi: khó nhất với người Việt</h2><p>Cầm tờ giấy mỏng trước miệng. Âm bật hơi làm giấy bay. Âm căng thì giấy đứng yên. Người Việt có thanh điệu nên hãy nghe độ cao của giọng: âm thường bắt đầu thấp, hai loại kia bắt đầu cao.</p>
        <div class="heads"><p><b>Thường</b>giọng thấp, thả lỏng</p><p><b>Bật hơi</b>giọng cao, nhiều gió</p><p><b>Căng</b>giọng cao, không gió</p></div>
        ${TRIO.map(t => `<div class="trio">${t.map(x => (x ? `<button data-say1="${x}">${ko(x)}${sup(KP.respell(KP.pronounce(x)))}</button>` : '<span></span>')).join('')}</div>`).join('')}
        <p class="small soft" style="margin-top:12px">Chữ “c, t, ch” tiếng Việt gần với âm căng hơn. Vì vậy người Việt hay đọc 가 thành 까. Hãy thả lỏng và hạ giọng xuống.</p></section>
      <section><h2>Nguyên âm</h2>${KP.MED.map(m => { const c = KP.join({ i: 'ㅇ', m, f: '' }); return `<div class="row"><button lang="ko" class="ko" data-say1="${c}" aria-label="Nghe ${c}">${c}</button><p><b>${KP.VOW[m]}</b>: ${VOWELS[m]}</p></div>`; }).join('')}</section>
      <section><h2>Chỉ có 7 âm cuối</h2>${Object.keys(CODAS).map(f => `<div class="row"><button lang="ko" class="ko" data-say1="${CODA_EX[f]}" aria-label="Nghe ${CODA_EX[f]}">${CODA_EX[f]}</button><p><b>${KP.COD[f]}</b>: ${CODAS[f]}</p></div>`).join('')}<p class="warn">${ROUND}</p></section>
      <section><h2>Vì sao viết một kiểu, đọc một kiểu?</h2><p>Người Hàn giữ nguyên cách viết để nhận ra nghĩa, còn khi nói thì chọn cách đỡ mỏi miệng nhất.</p>
        ${Object.values(RULES).map(r => `<div class="why"><h3>${r.n}</h3><button class="chg ko" lang="ko" data-say1="${r.ex}" aria-label="Nghe ${r.ex}" style="min-height:44px;padding:0;text-align:left">${r.ex} → [${KP.pronounce(r.ex).text}]</button><p>${r.w}</p></div>`).join('')}</section></div>`;
  }

  // ---- Listening quiz ----
  const MODES = { hoi: 'Ba kiểu hơi', vow: 'Nguyên âm', fin: 'Âm cuối', day: 'Từ trong ngày' };
  function startQuiz(mode) {
    let q;
    if (mode === 'day') {
      const w = DAYS[S.day].w;
      q = shuffle(w).map((x, i) => ({ ear: i % 2 === 0, a: x, o: shuffle([x, ...shuffle(w.filter(y => y !== x)).slice(0, 3)]) }));
    } else q = shuffle(PAIRS.filter(p => p.g === mode)).slice(0, 8).map(p => ({ ear: true, a: shuffle(p.o)[0], o: p.o }));
    quiz = { mode, q, n: 0, right: 0, pick: null };
  }
  function quizView() {
    if (!quiz) startQuiz('hoi');
    const { q, n, mode, pick } = quiz, c = q[n], day = mode === 'day';
    let body;
    if (!c) body = `<h2>Bạn đúng ${quiz.right}/${q.length} câu</h2><p>${quiz.right === q.length ? 'Tai rất tốt. Thử sang phần khác nhé.' : 'Làm lại một lần nữa, tai sẽ quen dần với các âm này.'}</p><button class="act main" style="width:100%;margin-top:16px" data-mode="${mode}">Làm lại</button>`;
    else {
      const done = pick !== null;
      body = `<div class="top"><b>Câu ${n + 1}/${q.length}</b><span>Đúng ${quiz.right}</span></div><div class="bar"><i style="width:${(n / q.length) * 100}%"></i></div>
        <h2>${c.ear ? (day ? 'Nghe rồi chọn nghĩa' : 'Bạn nghe thấy từ nào?') : `“${c.a[1]}” tiếng Hàn là gì?`}</h2>
        ${c.ear ? `<button class="act main" style="width:100%" data-say1="${c.a[0]}">${ICON.play}<span>Bấm để nghe</span></button>` : ''}
        <div class="opts">${c.o.map((o, i) => `<button data-pick="${i}" ${done ? 'disabled' : ''} class="${done ? (o === c.a ? 'right' : i === pick ? 'wrong' : '') : ''}">${day && c.ear && !done ? '' : ko(o[0])}${!day || c.ear || done ? `<span>${o[1]}</span>` : ''}</button>`).join('')}</div>
        ${done ? `<div class="res ${c.o[pick] === c.a ? 'ok' : 'no'}"><b class="h">${c.o[pick] === c.a ? 'Đúng rồi!' : 'Chưa đúng'}</b><p>Đáp án: ${ko(c.a[0])} (${sup(KP.respell(KP.pronounce(c.a[0])))}), ${c.a[1]}.</p>${day ? '' : `<p>${PAIR_WHY[mode]}</p><div class="trio">${c.o.map(o => `<button data-say1="${o[0]}" style="background:var(--bg)">${ko(o[0])}Nghe lại</button>`).join('')}</div>`}</div>
          <button class="act main" style="width:100%;margin-top:14px" data-next>${n + 1 < q.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button>` : ''}`;
    }
    return `<header class="band"><div class="wrap">${head('Luyện tai', day ? `Ngày ${S.day + 1}` : MODES[mode])}<p style="margin-top:8px">Nghe ra được sự khác nhau thì miệng mới nói đúng được.</p></div></header><div class="wrap"><section>
      <div class="seg">${Object.entries(MODES).map(([k, t]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${t}</button>`).join('')}</div>${body}</section></div>`;
  }

  // ---- Voice line of a recording ----
  function voiceLine(clip, text) {
    const c = PITCH.contour(clip.buf.getChannelData(0), clip.buf.sampleRate);
    if (c.length < 6) return '';
    const st = c.map(p => p.st), lo = Math.min(...st), hi = Math.max(...st), mid = (lo + hi) / 2, span = Math.max(hi - lo, 8);
    const t0 = c[0].t, len = Math.max(c[c.length - 1].t - t0, 0.1);
    let d = '', prev = null;
    c.forEach(p => { const x = 6 + ((p.t - t0) / len) * 288, y = 35 - ((p.st - mid) / span) * 54; d += `${prev && p.t - prev < 0.06 ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; prev = p.t; });
    const end = /[.?!]$/.test(text) ? PITCH.ending(c) : null, ask = text.endsWith('?');
    const note = !end ? '' : end === 'up' ? (ask ? 'Cuối câu lên giọng, đúng kiểu câu hỏi.' : 'Cuối câu đang lên giọng, dễ bị nghe thành câu hỏi. Hãy giữ phẳng hoặc hạ nhẹ.')
      : ask ? 'Cuối câu chưa lên giọng. Với câu hỏi có hoặc không, hãy lên giọng ở cuối.' : 'Cuối câu phẳng hoặc hạ nhẹ, đúng kiểu câu kể.';
    return `<svg class="voice" viewBox="0 0 300 70" role="img" aria-label="Đường giọng của bạn"><path d="${d}"/></svg><p class="small">Đường giọng của bạn: cao là giọng cao, thấp là giọng thấp. ${note}</p>`;
  }

  // ---- Feedback ----
  const ERR = {
    'no-voice': 'Điện thoại chưa có giọng tiếng Hàn. Vào Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói, Tiếng Hàn để tải.',
    silent: 'Chưa phát được tiếng. Hãy bấm lại, tăng âm lượng và tắt chế độ im lặng.',
    'no-mic': 'Trình duyệt này không cho dùng micro. Hãy mở trang bằng Safari.',
    denied: 'Micro đang bị chặn. Bấm biểu tượng cạnh thanh địa chỉ của Safari, chọn Cài đặt trang web, rồi cho phép Micro.',
    empty: 'Bản ghi bị trống. Hãy bấm ghi âm và thử lại.',
    'no-recog': 'Trình duyệt này không chấm phát âm được. Hãy mở bằng Safari, hoặc dùng “So mẫu với mình” để tự nghe và so sánh.',
    'no-speech': 'Máy chưa nghe thấy gì. Đưa điện thoại gần miệng và nói to hơn một chút.',
    'not-allowed': 'Safari chưa được phép nghe giọng nói. Hãy cho phép Micro, rồi vào Cài đặt, Cài đặt chung, Bàn phím và bật Đọc chính tả.',
    network: 'Phần chấm phát âm cần có mạng. Hãy kiểm tra kết nối.',
    stuck: 'Phần chấm phát âm không phản hồi. Hãy tải lại trang rồi thử lại.',
  };
  ERR['service-not-allowed'] = ERR['not-allowed'];
  const codeOf = e => (ERR[e.message] ? e.message : e.name === 'NotAllowedError' ? 'denied' : e.name === 'NotFoundError' ? 'no-mic' : 'stuck');
  const message = (t, cls = '') => `<div class="res ${cls}">${t}</div>`;

  const kind = c => ('ㅋㅌㅍㅊ'.includes(c) ? 'asp' : 'ㄲㄸㅃㅆㅉ'.includes(c) ? 'tense' : 'lax');
  const FIX = { lax: 'Thả lỏng, hạ giọng thấp và đừng thổi gió.', asp: 'Thổi gió ra mạnh hơn, giấy trước miệng phải bay.', tense: 'Siết cổ họng, bật gọn, giọng cao và không có gió.' };
  const FAMILY = ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅈㅊㅉ', 'ㅅㅆ'];
  function missText(m, target) {
    if (!m.t) return `Có thêm âm ${ko(m.h)} không cần thiết.`;
    const s = target.syl[m.t.k], prev = target.syl[m.t.k - 1], at = `Chữ ${ko(s.out)}`;
    const how = m.t.part === 'f' ? CODAS[m.t.c] : m.t.part === 'm' ? VOWELS[s.m]
      : m.h && FAMILY.some(f => f.includes(m.t.c) && f.includes(m.h)) ? FIX[kind(m.t.c)] : consText(s, prev);
    return m.h ? `${at}: cần ${ko(m.t.c)} nhưng máy nghe thành ${ko(m.h)}. ${how}` : `${at}: máy không nghe thấy âm ${ko(m.t.c)}. ${how}`;
  }
  function verdict(g) {
    if (!g) return message(ERR['no-speech']);
    const ok = g.score > 0.999, near = g.score >= 0.7;
    const bad = new Set(g.miss.map(m => (m.t ? m.t.k : m.k)));
    const far = g.score < 0.4;
    return `<div class="res ${ok ? 'ok' : 'no'}"><b class="h">${ok ? 'Đúng rồi! Máy nghe ra đúng từ này.' : near ? 'Gần đúng rồi. Sửa chữ màu đỏ nhé.' : 'Chưa đúng. Nghe mẫu rồi thử lại nhé.'}</b>
      <p>Máy nghe thành: ${ko(g.heard)}</p><div class="marks">${g.target.syl.map((s, k) => `<span lang="ko" class="ko ${bad.has(k) ? 'bad' : ''}">${s.out}</span>`).join('')}</div>
      ${ok ? '' : far ? '<p>Máy nghe ra một từ khác hẳn. Hãy nói chậm, rõ từng chữ và đưa điện thoại gần miệng.</p>' : `<ul>${g.miss.slice(0, 3).map(m => `<li>${missText(m, g.target)}</li>`).join('')}</ul>`}
      <p class="small">Máy chấm theo từ mà nó nghe ra, nên từ rất ngắn có thể bị chấm sai. Hãy dùng thêm “So mẫu với mình”.</p></div>`;
  }

  // ---- Actions ----
  const idle = { rec: [ICON.mic, 'Ghi âm giọng mình'], check: [ICON.check, 'Kiểm tra phát âm'] };
  function face(b, on, label) {
    b.classList.toggle('on', on);
    b.innerHTML = on ? `${ICON.stop}<span>${label}</span>` : `${idle[b.dataset.act][0]}<span>${idle[b.dataset.act][1]}</span>`;
  }
  async function act(b) {
    const p = b.closest('.panel'), out = p && p.querySelector('.out'), text = p && p.dataset.say, kindOf = b.dataset.act;
    try {
      if (kindOf === 'all') { for (const l of DAYS[S.day].d) if (!(await SPEECH.speak(l[1]))) break; return; }
      if (kindOf === 'say') await SPEECH.speak(text);
      if (kindOf === 'slow') await SPEECH.speak(text, 0.5);
      if (kindOf === 'mine') await SPEECH.playClip(text);
      if (kindOf === 'cmp') await SPEECH.compare(text);
      if (kindOf === 'rec') {
        if (b.classList.contains('on')) return SPEECH.stopRecord();
        out.innerHTML = '';
        const clip = await SPEECH.record(text, () => face(b, true, 'Đang ghi. Bấm để dừng'));
        face(b, false);
        if (clip) {
          p.querySelectorAll('[data-act=mine],[data-act=cmp]').forEach(x => { x.disabled = false; });
          out.innerHTML = message(clip.quiet ? 'Tiếng ghi quá nhỏ. Hãy nói gần micro hơn rồi ghi lại.' : 'Đã ghi xong. Bấm “So mẫu với mình” để nghe hai giọng liền nhau.' + voiceLine(clip, text));
        }
      }
      if (kindOf === 'check') {
        if (b.classList.contains('on')) return SPEECH.stopListen();
        out.innerHTML = '';
        const heard = await SPEECH.listen(() => face(b, true, 'Đang nghe. Hãy nói đi'));
        face(b, false);
        out.innerHTML = verdict(KP.grade(text, heard));
      }
    } catch (e) {
      if (b.classList.contains('on')) face(b, false);
      if (e.message === 'aborted') return;
      const t = ERR[codeOf(e)];
      if (out) out.innerHTML = message(t); else warn(t);
    }
  }
  function warn(t) { notice.hidden = false; notice.textContent = t; scrollTo(0, 0); }
  const say1 = t => SPEECH.speak(t, 0.75).catch(e => warn(ERR[codeOf(e)]));

  const lessonTab = COURSE_TAB({ S, esc, sup, ko, shuffle, panel, head, draw: t => draw(t), icon: ICON, say: say1 });
  const VIEWS = { course: lessonTab.view, words, talk, sounds, quiz: quizView };
  function draw(top) {
    const days = view.querySelector('.days'), x = days ? days.scrollLeft : null;
    view.innerHTML = VIEWS[S.tab]();
    document.querySelectorAll('nav button').forEach(b => (b.dataset.tab === S.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    const bar = view.querySelector('.days');
    if (bar) { const c = bar.querySelector('[aria-current=true]'); bar.scrollLeft = x === null ? c.offsetLeft - bar.clientWidth / 2 + 22 : x; }
    if (top) scrollTo(0, 0);
    save();
  }
  if (!VIEWS[S.tab]) S.tab = 'course';

  document.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.act) return act(b);
    if (d.say1) return say1(d.say1);
    if (d.copy !== undefined) return navigator.clipboard.writeText(location.href).then(() => { b.textContent = 'Đã chép liên kết'; }, () => { b.textContent = location.href; });
    SPEECH.stopAll();
    if (lessonTab.click(d)) return save();
    if (d.tab) { S.tab = d.tab; return draw(true); }
    if (d.day) { S.day = +d.day; S.at = 0; quiz = null; return draw(false); }
    if (d.go) { S.at = (S.at + +d.go + 10) % 10; return draw(true); }
    if (d.at) { S.at = +d.at; return draw(true); }
    if (d.known) {
      if (S.known[d.known]) { delete S.known[d.known]; return draw(false); }
      S.known[d.known] = 1;
      if (S.at < 9) { S.at++; return draw(true); }
      return draw(false);
    }
    if (d.lab) { lab[d.lab] = d.v; return draw(false); }
    if (d.mode) { startQuiz(d.mode); return draw(false); }
    if (d.pick) { quiz.pick = +d.pick; const c = quiz.q[quiz.n]; if (c.o[quiz.pick] === c.a) quiz.right++; return draw(false); }
    if (d.next !== undefined) { quiz.n++; quiz.pick = null; draw(false); const c = quiz.q[quiz.n]; if (c && c.ear) say1(c.a[0]); }
  });

  // Chat apps open links in their own browser, where the microphone usually fails.
  if (/FBAN|FBAV|Instagram|Zalo|KAKAOTALK|Line\//i.test(navigator.userAgent)) {
    notice.hidden = false;
    notice.innerHTML = 'Bạn đang mở trang trong ứng dụng chat. Hãy mở bằng Safari để dùng được micro.<button data-copy>Chép liên kết để dán vào Safari</button>';
  }
  draw(true);
}
