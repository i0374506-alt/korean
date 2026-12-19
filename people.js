// Names the learner registers. They stay in this phone's browser and are never written into the site files.
(function (root) {
  const SUR = '김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용';
  const HANGUL = /^[가-힣]{1,8}$/;
  const coda = t => (t.charCodeAt(t.length - 1) - 0xac00) % 28 > 0;
  const josa = (t, a, b) => t + (coda(t) ? a : b);
  const given = t => (t.length === 3 && SUR.includes(t[0]) ? t.slice(1) : t);
  const ROLES = {
    dongsaeng: { n: 'Em quen biết (아는 동생)', say: t => [[`${given(t)} 씨, 안녕하세요.`, 'Xin chào (gọi tên lịch sự).'], [`이 사람은 아는 동생 ${josa(t, '이에요', '예요')}.`, 'Đây là một người em tôi quen.']],
      tip: t => `Chưa thân thì gọi tên + 씨. Thân rồi thì gọi ${given(t)}${coda(given(t)) ? '아' : '야'}.` },
    sajang: { n: 'Giám đốc (사장님)', say: t => [['사장님, 안녕하세요.', 'Chào giám đốc ạ.'], [`저희 회사 ${t} 사장님이에요.`, 'Đây là giám đốc công ty tôi.'], ['사장님, 식사하셨어요?', 'Giám đốc dùng bữa chưa ạ?']],
      tip: () => 'Không gọi thẳng tên cấp trên. Gọi chức vụ + 님 là đủ: 사장님.' },
    bujang: { n: 'Trưởng phòng (부장님)', say: t => [['부장님, 안녕하세요.', 'Chào trưởng phòng ạ.'], [`저희 회사 ${t} 부장님이에요.`, 'Đây là trưởng phòng công ty tôi.'], ['부장님, 다시 말씀해 주세요.', 'Trưởng phòng nói lại giúp em ạ.']],
      tip: () => 'Với cấp trên, nói “xin nói lại” bằng 말씀해 주세요. Từ này kính trọng hơn 말해 주세요.' },
    chingu: { n: 'Bạn bè (친구)', say: t => [[`${josa(t, '은', '는')} 제 친구예요.`, 'Đây là bạn tôi.'], [`${given(t)} 씨, 뭐 해요?`, 'Bạn đang làm gì vậy?']], tip: () => 'Bạn mới quen thì gọi tên + 씨 và dùng đuôi 요.' },
    unni: { n: 'Chị (언니)', say: t => [[`${given(t)} 언니, 안녕하세요.`, 'Em chào chị.'], ['언니, 어디예요?', 'Chị ơi, chị ở đâu?']], tip: () => 'Con gái gọi chị là 언니, có thể thêm tên phía trước.' },
  };
  const me = t => [[`안녕하세요. 저는 ${josa(t, '이에요', '예요')}.`, 'Xin chào. Tôi là … (nhẹ nhàng).'], [`제 이름은 ${t}입니다.`, 'Tên tôi là … (trang trọng).']];
  const bf = t => [[`제 남자친구 이름은 ${josa(t, '이에요', '예요')}.`, 'Bạn trai em tên là ….'], ['오빠, 보고 싶어요.', 'Anh ơi, em nhớ anh.'], ['오빠, 밥 먹었어요?', 'Anh ăn cơm chưa?']];

  // Replace the sample name 란 / Lan in a lesson with the learner's own name.
  function personal(x, n, esc) {
    if (!n || !n.ko) return x;
    if (typeof x === 'string') return x
      .replace(/(^|[\s.])란(입니다|이에요|은|이)?(?=$|[\s.?!])/g, (m, a, j) => a + (!j ? n.ko : j === '입니다' ? n.ko + j : j === '이에요' ? josa(n.ko, '이에요', '예요') : j === '은' ? josa(n.ko, '은', '는') : josa(n.ko, '이', '가')))
      .replace(/\bLan\b/g, () => esc(n.vi || n.ko)).replace(' (thay bằng tên bạn)', '');
    if (Array.isArray(x)) return x.map(y => personal(y, n, esc));
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, personal(v, n, esc)]));
    return x;
  }
  const api = { HANGUL, ROLES, me, bf, personal, josa, given };
  root.PEOPLE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
