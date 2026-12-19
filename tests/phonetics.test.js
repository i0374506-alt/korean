// Run: node tests/phonetics.test.js
const KP = require('../phonetics.js');
let bad = 0;
const eq = (name, got, want) => { if (got !== want) { bad++; console.log(`FAIL ${name}: got "${got}", want "${want}"`); } };

// Standard pronunciations
const P = {
  안녕하세요: '안녕하세요', 감사합니다: '감사함니다', 괜찮아요: '괜차나요', 좋아요: '조아요', 좋아해요: '조아해요',
  맛있어요: '마시써요', 없어요: '업써요', 같이: '가치', 한국말: '한궁말', 학생: '학쌩', 육: '육', 십: '십',
  여덟: '여덜', 다섯: '다섣', 꽃: '꼳', 옷: '옫', 앞: '압', 부엌: '부억', 밖: '박', 읽어요: '일거요', 앉아요: '안자요',
  앉다: '안따', 축하해요: '추카해요', 행복해요: '행보캐요', '못 해요': '모 태요', '몇 시': '멷 씨', '밥 먹어요': '밤 머거요',
  설날: '설랄', 신라: '실라', 종로: '종노', 독립: '동닙', 좋고: '조코', 많이: '마니', 싫어요: '시러요', 희망: '히망',
  시계: '시게', 가져요: '가저요', 굳이: '구지', 입니다: '임니다', 작년: '장년', 택시: '택씨', 식당: '식땅', 씻어요: '씨서요',
  '할 수 있어요': '할 쑤 이써요', 할게요: '할께요', '갈 거예요': '갈 꺼예요', 놓는: '논는', 값: '갑', 닭: '닥', 삶: '삼',
  '안녕, 학생': '안녕 학쌩', '오늘 아침': '오늘 아침', '오늘 날씨': '오늘 날씨', '저는 란이에요': '저는 라니에요', '아직 화나요': '아직 화나요', 몰라요: '몰라요', 왼쪽: '왼쪽', 강아지: '강아지', 영어: '영어',
};
for (const k in P) eq(k, KP.pronounce(k).text, P[k]);

const V = {
  안녕하세요: 'an-nhơng-ha-xê-yô', 감사합니다: 'kam-xa-ham-ni-đa', 고마워요: 'kô-ma-uơ-yô', 괜찮아요: 'kuên-chʰa-na-yô',
  사랑해요: 'xa-rang-hê-yô', 친구: 'chʰin-gu', 시간: 'shi-gan', 토끼: 'thô-kki', 몰라요: 'môl-la-yô', '잘 자요': 'chal cha-yô',
};
for (const k in V) eq('viet ' + k, KP.respell(KP.pronounce(k)), V[k]);

// Scoring
const ok = (t, h) => { const g = KP.grade(t, [].concat(h)); if (!g || g.score < 1) { bad++; console.log('FAIL should match', t, h, g && g.score, g && g.miss); } };
const no = (t, h) => { const g = KP.grade(t, [].concat(h)); if (!g || g.score === 1) { bad++; console.log('FAIL should differ', t, h); } };
ok('네', '내'); ok('일', '1'); ok('하나', '1'); ok('육', '6'); ok('오늘 아침', '오늘아침'); ok('안녕하세요', '안녕 하세요');
ok('물', '물물'); ok('몇 시', '몇시'); ok('안녕하세요', ['안녕', '안녕하세요']); ok('십', '10'); ok('지금 몇 시예요?', '지금 몇 시예요');
ok('세 시예요', '3시예요'); ok('만 원', '10,000원');
no('불', '풀'); no('방', '빵'); no('커피', '코피'); no('물', '무');
const g = KP.grade('방', ['빵']); eq('miss', g.miss.map(x => x.t.c + x.h).join(), 'ㅂㅃ');

// Every item in the course must go through the engine cleanly
const fs = require('fs'), path = require('path');
const dataFile = path.join(__dirname, '..', 'data.js');
if (fs.existsSync(dataFile)) {
  const C = require(dataFile);
  if (C.DAYS.length !== 14) { bad++; console.log('FAIL day count', C.DAYS.length); }
  const all = new Set();
  C.DAYS.forEach((d, n) => {
    if (d.w.length !== 10) { bad++; console.log(`FAIL day ${n + 1} has ${d.w.length} words`); }
    d.w.forEach(w => {
      if (w.length !== 5 || w.some(x => !x)) { bad++; console.log('FAIL fields', w); }
      if (all.has(w[0])) { bad++; console.log('FAIL duplicate', w[0]); }
      all.add(w[0]);
      const p = KP.pronounce(w[0]), e = KP.pronounce(w[3]);
      if (process.argv.includes('-v')) console.log(`${w[0]} [${p.text}] ${KP.respell(p)} {${p.rules.map(r => r.r + ':' + r.from + '>' + r.to)}} | ${w[3]} [${e.text}]`);
    });
    d.d.forEach(l => { if (l.length !== 3) { bad++; console.log('FAIL line', l); }
      if (process.argv.includes('-v')) console.log(`   ${l[1]} [${KP.pronounce(l[1]).text}] ${KP.respell(KP.pronounce(l[1]))}`); });
    for (const t of [...d.w.flatMap(w => [w[0], w[3]]), ...d.d.map(l => l[1])])
      for (const r of KP.pronounce(t).rules) if (!C.RULES[r.r]) { bad++; console.log('FAIL rule text', r.r); }
  });
  C.PAIRS.forEach(s => { const set = new Set(s.o.map(o => KP.pronounce(o[0]).text)); if (set.size !== s.o.length) { bad++; console.log('FAIL pair sounds identical', s.o); } });
}
console.log(bad ? `${bad} failure(s)` : 'all passed');
process.exit(bad ? 1 : 0);
