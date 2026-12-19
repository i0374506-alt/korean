// Run: node tests/people.test.js
const P = require('../people.js'), L = require('../lessons.js'), KP = require('../phonetics.js');
let bad = 0; const eq = (a, b) => { if (a !== b) { bad++; console.log('FAIL got', a, 'want', b); } };
const id = x => x, a = { ko: '지수', vi: 'Su' }, b = { ko: '하은', vi: 'Eun' };
eq(P.personal('저는 란이에요.', a, id), '저는 지수예요.'); eq(P.personal('저는 란이에요.', b, id), '저는 하은이에요.');
eq(P.personal('저는 란입니다.', a, id), '저는 지수입니다.'); eq(P.personal('란은', a, id), '지수는'); eq(P.personal('란은', b, id), '하은은'); eq(P.personal('란', a, id), '지수');
eq(P.personal('안녕하세요. 저는 란이에요.', a, id), '안녕하세요. 저는 지수예요.'); eq(P.personal('파란 노란 란제리', a, id), '파란 노란 란제리');
eq(P.personal('Tôi là Lan. (thay bằng tên bạn)', a, id), 'Tôi là Su.'); eq(P.personal('저는 란이에요.', {}, id), '저는 란이에요.');
eq(P.given('이지수'), '지수'); eq(P.given('베이커'), '베이커'); eq(P.given('하은'), '하은');
const all = JSON.stringify(P.personal(L.LESSONS, a, id)); if (/(^|[\s"])란(?=[입이은"])|\bLan\b/.test(all)) { bad++; console.log('FAIL sample name left'); }
for (const r of Object.values(P.ROLES)) for (const n of ['지수', '이하은', '베이커']) for (const [t] of r.say(n)) if (!KP.pronounce(t).syl.length) { bad++; console.log('FAIL', t); }
console.log(bad ? `${bad} failure(s)` : 'all passed'); process.exit(bad ? 1 : 0);
