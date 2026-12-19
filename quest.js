// Quests, experience points and the persimmon that grows with the learner.
(function (root) {
  // Level n starts at 25·n·(n-1) points: 0, 50, 150, 300, 500, 750 … A full daily lesson is worth 100.
  const start = n => 25 * n * (n - 1);
  function level(xp) { let n = 1; while (xp >= start(n + 1)) n++; return { n, into: xp - start(n), size: start(n + 1) - start(n) }; }
  const STAGES = [[1, 'Hạt hồng'], [2, 'Mầm hồng'], [3, 'Cây hồng non'], [5, 'Cây hồng ra hoa'], [7, 'Trái hồng xanh'], [10, 'Trái hồng chín']];
  const stage = n => STAGES.reduce((k, s, i) => (n >= s[0] ? i : k), 0);
  const title = n => STAGES[stage(n)][1];

  // Days in a row, counted from today, or from yesterday while today is still open.
  function streak(days, today) {
    const back = (d, n) => { const [y, m, x] = d.split('-').map(Number), t = new Date(y, m - 1, x - n); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
    let n = 0, k = days[today] ? 0 : 1;
    while (days[back(today, k)]) { n++; k++; }
    return n;
  }

  const QUESTS = { listen: { n: 'Nghe', xp: 10, goal: 3, todo: 'Nghe 3 câu hoặc từ bất kỳ', to: 'sec-learn' }, speak: { n: 'Nói', xp: 20, goal: 2, todo: 'Ghi âm hoặc kiểm tra phát âm 2 câu', to: 'sec-say' },
    role: { n: 'Nhập vai', xp: 20, goal: 1, todo: 'Nói hết đoạn nhập vai', to: 'sec-role' }, quiz: { n: 'Thử thách', xp: 30, goal: 1, todo: 'Vượt qua 3 câu kiểm tra', to: 'sec-quiz' } };
  const CHEST = 20;

  const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="eyes" fill="#2b1200"><circle cx="-9" cy="0" r="3.4"/><circle cx="9" cy="0" r="3.4"/><circle cx="-8" cy="-1.200" r="1.100" fill="#fff"/><circle cx="10" cy="-1.200" r="1.100" fill="#fff"/></g><path d="M-4 5Q0 10 4 5" fill="none" stroke="#2b1200" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-15" cy="6" rx="4" ry="2.600" fill="#ff8fa0"/><ellipse cx="15" cy="6" rx="4" ry="2.600" fill="#ff8fa0"/></g>`;
  const LEAF = '#4fa36a', DARK = '#2f7d4c', SOIL = '<path d="M14 104Q60 82 106 104Q106 114 60 114Q14 114 14 104Z" fill="#9a6240"/>';
  const crown = `<path d="M55 104V74H65V104Z" fill="#8a5a3b"/><circle cx="38" cy="62" r="22" fill="${DARK}"/><circle cx="84" cy="62" r="20" fill="${DARK}"/><circle cx="60" cy="48" r="31" fill="${LEAF}"/><circle cx="42" cy="60" r="18" fill="${LEAF}"/><circle cx="79" cy="60" r="17" fill="${LEAF}"/>`;
  const flower = (x, y) => `<g transform="translate(${x} ${y})" fill="#fff6d8"><circle cx="-4" cy="0" r="4"/><circle cx="4" cy="0" r="4"/><circle cx="0" cy="-4" r="4"/><circle cx="0" cy="4" r="4"/><circle r="2.600" fill="#f2a52b"/></g>`;
  const fruit = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse rx="8" ry="7" fill="${c}"/><path d="M-5 -6Q0 -10 5 -6Q0 -3 -5 -6Z" fill="${DARK}"/></g>`;
  const ART = [
    `${SOIL}<path d="M60 40C82 56 86 78 78 92C70 102 50 102 42 92C34 78 38 56 60 40Z" fill="#b9773f"/><path d="M60 40C70 56 74 78 70 98C80 94 86 74 60 40Z" fill="#9a5d2c"/>${face(59, 78)}`,
    `<path d="M60 74C58 58 60 46 60 36" fill="none" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/><path d="M60 42C40 44 30 32 30 20C48 18 60 26 60 42Z" fill="${LEAF}"/><path d="M60 38C62 22 76 14 90 18C90 32 78 42 60 38Z" fill="#6fbf86"/><path d="M28 70H92L86 110H34Z" fill="#fff"/><path d="M76 70H92L86 110H72Z" fill="#f1ddd0"/><rect x="24" y="64" width="72" height="11" rx="5" fill="#f7e6da"/>${face(58, 88)}`,
    `${SOIL}${crown}${face(60, 52)}`,
    `${SOIL}${crown}${flower(34, 50)}${flower(84, 46)}${flower(62, 26)}${flower(44, 74)}${flower(80, 72)}${face(60, 52)}`,
    `${SOIL}${crown}${fruit(33, 66, '#d7d65a')}${fruit(88, 64, '#d7d65a')}${fruit(62, 80, '#e3c24d')}${fruit(60, 26, '#d7d65a')}${face(60, 52)}`,
    `<ellipse cx="60" cy="108" rx="40" ry="6" fill="#e9cdb9"/><path d="M60 38C96 30 112 50 108 74C104 98 84 106 60 106C36 106 16 98 12 74C8 50 24 30 60 38Z" fill="#ff7a2f"/><path d="M92 40C112 50 108 92 78 104C98 102 108 88 108 72C110 56 104 44 92 40Z" fill="#e5601a"/><path d="M60 46C48 48 36 44 30 36C42 34 50 32 60 34C70 32 78 34 90 36C84 44 72 48 60 46Z" fill="${DARK}"/><path d="M42 27L45 8L53 18L60 5L67 18L75 8L78 27Z" fill="#ffd166" stroke="#c98a12" stroke-width="2" stroke-linejoin="round"/>${face(59, 72, 1.25)}`,
  ];
  const art = n => `<svg class="pet" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="59" fill="#fff1e8"/>${ART[stage(n)]}</svg>`;
  const ICONS = { listen: '<path d="M5 12v-1a7 7 0 0114 0v1M5 12h3v7H6a1 1 0 01-1-1zM19 12h-3v7h2a1 1 0 001-1z"/>', speak: '<path d="M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4"/>', role: '<path d="M4 5h16v10h-9l-4 4v-4H4z"/>', quiz: '<path d="M12 3l2.700 5.600 6.200.8-4.500 4.300 1.100 6.100L12 16.900 6.500 19.800l1.100-6.100L3.100 9.400l6.200-.8z"/>', done: '<path d="M5 13l4.500 4.500L19 7"/>',
    chest: '<path d="M4 11V9a4 4 0 014-4h8a4 4 0 014 4v2M4 11h16v8H4zM10 11h4v4h-4z"/>' };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

  const api = { level, start, stage, title, streak, QUESTS, CHEST, art, icon, STAGES };
  root.QUEST = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
