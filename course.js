// The "Bài học" tab: lesson page, word-order stickers, three-question quiz and role play.
// app.js passes in the shared helpers and calls view() / click().
(function () {
  const { ROLES, WEEKS, LESSONS: ALL } = window.LESSONS;
  const HAN = /[가-힣]/;
  window.COURSE_TAB = ({ S, esc, sup, ko, shuffle, panel, head, draw, icon, say }) => {
    let quiz = null, role = null;
    const cur = () => ALL[S.lesson];
    const read = t => sup(KP.respell(KP.pronounce(t)));
    const norm = t => t.replace(/[\s.?!,]/g, '');

    const tile = ([t, note]) => `<button class="play" data-say1="${esc(t)}">${ko(t)}<b>${read(t)}</b><span>${note}</span></button>`;
    const chips = (row, isKo, label) => row.map(([t, r]) => `<span class="stick ${r}">${isKo ? ko(t) : `<b>${t}</b>`}<i>${(label && label[r]) || ROLES[r]}</i></span>`).join('');
    const order = b => `<p class="small soft">Tiếng Việt</p><div class="sent">${chips(b.vn, false, b.label)}</div><p class="small soft">Tiếng Hàn</p><div class="sent">${chips(b.sent, true, b.label)}</div>
      <button class="act" data-say1="${esc(b.sent.map(x => x[0]).join(' '))}">${icon.play}<span>Nghe câu tiếng Hàn</span></button>`;
    const cell = c => { const t = (c.match(/^[가-힣 ]*[가-힣]/) || [''])[0]; return t ? `<button data-say1="${t}">${ko(t)}${c.slice(t.length)}</button>` : c; };
    const grid = g => `<table><thead><tr>${g[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${g.slice(1).map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const block = b => `<div class="blk"><h3>${b.h}</h3>${b.p ? `<p>${b.p}</p>` : ''}${b.sent ? order(b) : ''}${b.play ? `<div class="plays">${b.play.map(tile).join('')}</div>` : ''}${b.grid ? grid(b.grid) : ''}</div>`;

    // ---- Quiz ----
    function startQuiz() {
      quiz = { n: 0, right: 0, pick: null, q: cur().q.map(q => (q.k === 'order' ? { ...q, bag: shuffle(q.a), put: [] } : { ...q, ans: q.o[0], opts: shuffle(q.o.map((t, i) => [t, q.vi && q.vi[i]])) })) };
      quiz.q.forEach(q => { while (q.bag && q.bag.join() === q.a.join()) q.bag = shuffle(q.a); });
    }
    function quizHtml() {
      const q = quiz.q[quiz.n], total = quiz.q.length;
      if (!q) {
        const pass = quiz.right / total >= 0.6, last = S.lesson === ALL.length - 1;
        return `<div class="res ${pass ? 'ok' : 'no'}"><b class="h">Đúng ${quiz.right}/${total} câu</b><p>${pass ? (last ? 'Chúc mừng! Bạn đã học hết 20 bài.' : 'Bạn đã xong bài này.') : 'Xem lại phần mẫu câu rồi làm lại nhé.'}</p></div>
          <div class="panel" style="margin-top:12px"><button class="act ${pass ? '' : 'main wide'}" data-c="again"><span>Làm lại</span></button>${pass && !last ? `<button class="act main" data-lesson="${S.lesson + 1}"><span>Bài tiếp theo</span></button>` : ''}</div>`;
      }
      const done = quiz.pick !== null, good = done && quiz.good;
      let body;
      if (q.k === 'order') {
        const left = q.bag.filter(x => !q.put.includes(x));
        body = `<h3>Xếp thành câu: “${q.q}”</h3><div class="slot" aria-live="polite">${q.put.map(x => `<button class="chip" data-c="take" data-v="${esc(x)}" ${done ? 'disabled' : ''}>${ko(x)}</button>`).join('') || '<span class="soft">Bấm các từ bên dưới theo thứ tự</span>'}</div>
          <div class="bag">${left.map(x => `<button class="chip" data-c="put" data-v="${esc(x)}">${ko(x)}</button>`).join('')}</div>`;
      } else body = `<h3>${q.k === 'ear' ? 'Bạn nghe thấy câu nào?' : q.q}</h3>${q.k === 'ear' ? `<button class="act main" style="width:100%" data-say1="${esc(q.ans)}">${icon.play}<span>Bấm để nghe</span></button>` : ''}
        <div class="opts">${q.opts.map(([t, v], i) => `<button data-c="pick" data-v="${i}" ${done ? 'disabled' : ''} class="${done ? (t === q.ans ? 'right' : i === quiz.pick ? 'wrong' : '') : ''}">${HAN.test(t) ? ko(t) : t}${v && done ? `<span>${v}</span>` : ''}</button>`).join('')}</div>`;
      const full = q.k === 'order' ? q.a.join(' ') : q.ans;
      const hint = q.k === 'order' && !good && done ? (q.put[q.put.length - 1] === q.a[q.a.length - 1] ? 'Động từ ở cuối là đúng rồi. Thứ tự tự nhiên nhất là:' : 'Nhớ để động từ ở cuối câu. Thứ tự đúng là:') : 'Đáp án:';
      return `<div class="top"><b>Câu ${quiz.n + 1}/${total}</b><span>Đúng ${quiz.right}</span></div><div class="bar"><i style="width:${(quiz.n / total) * 100}%"></i></div>${body}
        ${done ? `<div class="res ${good ? 'ok' : 'no'}"><b class="h">${good ? 'Đúng rồi!' : 'Chưa đúng'}</b><p>${hint} ${HAN.test(full) ? `${ko(full)} (${read(full)})` : full}</p></div>
        <button class="act main" style="width:100%;margin-top:12px" data-c="next"><span>${quiz.n + 1 < total ? 'Câu tiếp theo' : 'Xem kết quả'}</span></button>` : ''}`;
    }
    function answer(ok, pick) {
      quiz.pick = pick; quiz.good = ok;
      if (ok) quiz.right++;
      if (quiz.n === quiz.q.length - 1 && quiz.right / quiz.q.length >= 0.6) S.done[S.lesson] = 1;
    }

    // ---- Role play: the phone reads A, the learner speaks B ----
    function roleHtml() {
      const r = cur().role;
      if (!role) return `<p>Điện thoại đóng vai người Hàn. Đến lượt bạn, hãy thử nói trước khi mở gợi ý.</p><button class="act main" style="width:100%;margin-top:12px" data-c="role"><span>Bắt đầu nhập vai</span></button>`;
      const rows = r.slice(0, role.n + 1).map((l, i) => {
        const now = i === role.n, mine = l[0] === 'B';
        const text = `${ko(l[1])}<p class="read">${read(l[1])}</p>`;
        return `<div class="line ${mine ? 'b' : ''}">${mine && now ? `<p><b>Lượt của bạn:</b> ${l[2]}</p><details><summary>Xem gợi ý</summary>${text}</details>${panel(l[1], true)}` : `${text}<p>${l[2]}</p>${mine ? '' : `<button class="act" style="margin-top:10px" data-say1="${esc(l[1])}">${icon.play}<span>Nghe lại</span></button>`}`}</div>`;
      }).join('');
      const end = role.n >= r.length - 1;
      return `${rows}<button class="act main" style="width:100%;margin-top:14px" data-c="${end ? 'rolestop' : 'rolenext'}"><span>${end ? 'Xong, làm lại từ đầu' : 'Tiếp tục'}</span></button>`;
    }
    const fill = (id, html) => { document.getElementById(id).innerHTML = html; };
    function rolePlay() { const l = cur().role[role.n]; if (l[0] === 'A') say(l[1]); }

    function view() {
      const l = cur(), n = S.lesson, week = Math.floor(n / 5);
      if (!quiz) startQuiz();
      const list = WEEKS.map((w, i) => `<h3 style="margin-top:18px">Tuần ${i + 1}: ${w}</h3><ol class="list one">${ALL.slice(i * 5, i * 5 + 5).map((x, k) => { const id = i * 5 + k; return `<li><button data-lesson="${id}" aria-current="${id === n}"><span>${id + 1}. ${x.t}</span><span class="tick">${S.done[id] ? '✓' : ''}</span></button></li>`; }).join('')}</ol>`).join('');
      return `<header class="band"><div class="wrap">${head(`Tuần ${week + 1}: ${WEEKS[week]}`, `Xong ${Object.keys(S.done).length}/${ALL.length}`)}
        <div class="days">${ALL.map((x, i) => `<button data-lesson="${i}" aria-current="${i === n}" aria-label="Bài ${i + 1}: ${x.t}" class="${S.done[i] ? 'done' : ''}">${i + 1}</button>`).join('')}</div>
        <p class="ltitle">${l.t}</p><p>${l.hook}</p></div></header><div class="wrap">
        <section><h2>Hiểu mẫu câu</h2>${l.b.map(block).join('')}${l.trap ? `<div class="blk"><h3>Lỗi người Việt hay gặp</h3><p class="x no">✕ ${ko(l.trap[0])}</p><p class="x ok">✓ ${ko(l.trap[1])}</p><p>${l.trap[2]}</p></div>` : ''}</section>
        <section><h2>Nói theo</h2>${l.say.map(x => `<div class="line">${ko(x[0])}<p class="read">${read(x[0])}</p><p>${x[1]}</p>${panel(x[0], true)}</div>`).join('')}</section>
        ${l.role ? `<section><h2>Nhập vai</h2><div id="role">${roleHtml()}</div></section>` : ''}
        <section><h2>Từ Hán Việt cho không</h2><p>Cùng gốc Hán nên nghe gần giống tiếng Việt.</p><div class="plays">${l.free.map(tile).join('')}</div></section>
        <section><h2>Kiểm tra nhanh</h2><div id="lq">${quizHtml()}</div></section>
        <section><h2>Tất cả bài học</h2>${list}</section></div>`;
    }
    // Returns true when the click belonged to this tab.
    function click(d) {
      if (d.lesson) { S.lesson = +d.lesson; quiz = role = null; draw(true); return true; }
      if (!d.c) return false;
      const q = quiz.q[quiz.n];
      if (d.c === 'pick') { answer(q.opts[+d.v][0] === q.ans, +d.v); }
      if (d.c === 'put') { q.put.push(d.v); if (q.put.length === q.a.length) answer(q.put.join() === q.a.join(), 0); }
      if (d.c === 'take') q.put = q.put.filter(x => x !== d.v);
      if (d.c === 'next') { quiz.n++; quiz.pick = null; const z = quiz.q[quiz.n]; if (z && z.k === 'ear') say(z.ans); }
      if (d.c === 'again') startQuiz();
      if (/^role/.test(d.c)) {
        if (d.c === 'role') role = { n: 0 };
        if (d.c === 'rolenext') role.n++;
        if (d.c === 'rolestop') role = null;
        fill('role', roleHtml());
        if (role) rolePlay();
      } else fill('lq', quizHtml());
      return true;
    }
    return { view, click, get quiz() { return quiz; } };
  };
})();
