// Run: node tests/quest.test.js
const Q = require('../quest.js'); let bad = 0;
const eq = (n, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('FAIL', n, a, b); } };
eq('lv', [0, 49, 50, 149, 150, 299, 300, 500].map(x => Q.level(x).n), [1, 1, 2, 2, 3, 3, 4, 5]);
eq('into', Q.level(60), { n: 2, into: 10, size: 100 });
eq('stage', [1, 2, 3, 4, 5, 6, 7, 9, 10, 40].map(Q.stage), [0, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
eq('day total', Object.values(Q.QUESTS).reduce((s, q) => s + q.xp, Q.CHEST), 100);
eq('streak done today', Q.streak({ '2026-12-31': 1, '2027-01-01': 1 }, '2027-01-01'), 2);
eq('streak still open', Q.streak({ '2026-12-30': 1, '2026-12-31': 1 }, '2027-01-01'), 2);
eq('streak broken', Q.streak({ '2026-12-30': 1 }, '2027-01-01'), 0);
for (let n = 1; n < 12; n++) if (/undefined|NaN/.test(Q.art(n))) { bad++; console.log('FAIL art', n); }
console.log(bad ? `${bad} failure(s)` : 'all passed'); process.exit(bad ? 1 : 0);
