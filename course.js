// Lesson page used by both "Hôm nay" (daily files) and "Bài học" (the 20 lessons): word-order stickers, three-question quiz and role play.
// app.js passes in the shared helpers plus what differs per tab: cur, header, after, finish, next.
(function () {
  const { ROLES } = window.LESSONS;
  const HAN = /[가-힣]/;
  window.COURSE_TAB = ({ esc, sup, ko, shuffle, panel, icon, say }, { cur, header, after, finish, next, roleDone = () => {} }) => {
    let quiz = null, role = null;
    const read = t => sup(KP.respell(KP.pronounce(t)));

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
        const pass = quiz.right / total >= 0.6, more = next();
        return `<div class="res ${pass ? 'ok' : 'no'}"><b class="h">Đúng ${quiz.right}/${total} câu</b><p>${pass ? 'Bạn đã xong bài này.' : 'Xem lại phần mẫu câu rồi làm lại nhé.'}</p></div>
          <div class="panel" style="margin-top:12px"><button class="act ${pass ? '' : 'main wide'}" data-c="again"><span>Làm lại</span></button>${pass ? more : ''}</div>`;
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
      if (quiz.n === quiz.q.length - 1 && quiz.right / quiz.q.length >= 0.6) finish();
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
      return `${rows}<button class="act main" style="width:100%;margin-top:14px" data-c="${end ? 'rolestop' : 'rolenext'}"><span>${end ? 'Hoàn thành nhập vai' : 'Tiếp tục'}</span></button>`;
    }
    const fill = (id, html) => { document.getElementById(id).innerHTML = html; };
    function rolePlay() { const l = cur().role[role.n]; if (l[0] === 'A') say(l[1]); }

    function view() {
      const l = cur();
      if (!quiz) startQuiz();
      return `${header(l)}<div class="wrap">
        <section id="sec-learn"><h2>Hiểu mẫu câu</h2>${l.b.map(block).join('')}${l.trap ? `<div class="blk"><h3>Lỗi người Việt hay gặp</h3><p class="x no">✕ ${ko(l.trap[0])}</p><p class="x ok">✓ ${ko(l.trap[1])}</p><p>${l.trap[2]}</p></div>` : ''}</section>
        <section id="sec-say"><h2>Nói theo</h2>${l.say.map(x => `<div class="line">${ko(x[0])}<p class="read">${read(x[0])}</p><p>${x[1]}</p>${panel(x[0], true)}</div>`).join('')}</section>
        ${l.role ? `<section id="sec-role"><h2>Nhập vai</h2><div id="role">${roleHtml()}</div></section>` : ''}
        <section><h2>Từ Hán Việt cho không</h2><p>Cùng gốc Hán với tiếng Việt nên dễ nhớ.</p><div class="plays">${l.free.map(tile).join('')}</div></section>
        <section id="sec-quiz"><h2>Kiểm tra nhanh</h2><div id="lq">${quizHtml()}</div></section>
        ${after(l)}</div>`;
    }
    // Returns true when the click belonged to this tab.
    function click(d) {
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
        if (d.c === 'rolestop') { role = null; roleDone(); }
        fill('role', roleHtml());
        if (role) rolePlay();
      } else fill('lq', quizHtml());
      return true;
    }
    return { view, click, reset() { quiz = role = null; } };
  };
})();
