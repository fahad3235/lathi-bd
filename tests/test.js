// Lathi BD — node unit tests. Run from the project root: `node tests/test.js`
// Exits non-zero if anything fails.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const logic = require(path.join(ROOT, 'js', 'logic.js'));
const DATA = new Function(fs.readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8') + '; return DATA;')();
const I18N = new Function(fs.readFileSync(path.join(ROOT, 'js', 'i18n.js'), 'utf8') + '; return I18N;')();

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

// ---------- data integrity ----------
check('timeline: 7 events, unique ids', DATA.timeline.length === 7 && new Set(DATA.timeline.map((x) => x.id)).size === 7);
check('timeline: every event EN+BN title/text', DATA.timeline.every((x) => x.en.title && x.bn.title && x.en.text && x.bn.text));
check('timeline: 1932 Bratachari + 2016 festival + 2017 UNESCO present',
  DATA.timeline.some((x) => x.year === '1932' && x.en.title.includes('Bratachari')) &&
  DATA.timeline.some((x) => x.year === 'Jan 2016' && x.en.text.includes('500 lathials')) &&
  DATA.timeline.some((x) => x.year === '2017' && x.en.title.includes('UNESCO')));
check('glossary: 6 terms, EN+BN', DATA.glossary.length === 6 && DATA.glossary.every((g) => g.term && g.bn && g.en && g.bnb));
check('moves: 12, unique ids', DATA.moves.length === 12 && new Set(DATA.moves.map((m) => m.id)).size === 12);
check('moves: categories valid', DATA.moves.every((m) => ['strike', 'defence', 'footwork', 'performance'].includes(m.cat)));
check('moves: difficulty 1–3', DATA.moves.every((m) => m.diff >= 1 && m.diff <= 3));
check('moves: every move EN+BN name/desc/tip', DATA.moves.every((m) => m.en.name && m.bn.name && m.en.desc && m.bn.desc && m.en.tip && m.bn.tip));
check('moves: 6 performance forms', DATA.moves.filter((m) => m.cat === 'performance').length === 6);
check('moves: documented forms present', ['baoi-jhak', 'nori-bari', 'dao-khela', 'fala-khela', 'chhuri-dance', 'fara-khela'].every((id) => DATA.moves.some((m) => m.id === id)));
check('safety: 6 rules EN+BN', DATA.safety.length === 6 && DATA.safety.every((s) => s.en && s.bn));
check('districts: 8 incl. Kushtia + Jashore', DATA.districts.length === 8 && DATA.districts.includes('Kushtia') && DATA.districts.includes('Jashore'));
check('quiz: 10 questions', DATA.quiz.length === 10);
check('quiz: 4 options EN+BN each, answer in range, fact EN+BN',
  DATA.quiz.every((q) => q.options.en.length === 4 && q.options.bn.length === 4 && q.answer >= 0 && q.answer < 4 && q.q.en && q.q.bn && q.fact.en && q.fact.bn));
// pinned quiz answers (all correct answers are option 0 by design — verify the pinned text)
check('quiz pinned: lathi=stick, lathial, 6–8 ft, male bamboo, Kushtia, Gurusaday Dutta, Baoi Jhak=group, Nori Bari=mock, 500, proverb',
  DATA.quiz[0].options.en[0] === 'Stick' && DATA.quiz[1].options.en[0] === 'Lathial' &&
  DATA.quiz[2].options.en[0] === '6 to 8 feet' && DATA.quiz[3].options.en[0] === 'Male bamboo' &&
  DATA.quiz[4].options.en[0] === 'Kushtia' && DATA.quiz[5].options.en[0] === 'Gurusaday Dutta' &&
  DATA.quiz[6].options.en[0] === 'A group stick-fight display' && DATA.quiz[7].options.en[0] === 'A mock stick-fight' &&
  DATA.quiz[8].options.en[0] === '500' && DATA.quiz[9].options.en[0] === 'Whoever holds the stick owns the buffalo');

// ---------- i18n ----------
const enKeys = Object.keys(I18N.en);
check('i18n: 90+ EN keys', enKeys.length >= 90, 'got ' + enKeys.length);
check('i18n: every EN key has non-empty BN', enKeys.every((k) => typeof I18N.bn[k] === 'string' && I18N.bn[k].length > 0));
check('bnDigits: 2026 -> ২০২৬', logic.bnDigits(2026) === '২০২৬');
check('bnDigits: 500 -> ৫০০', logic.bnDigits(500) === '৫০০');

// ---------- size finder ----------
let r = logic.recommendLathi(170);
check('size: 170 cm -> 187 cm, 6 ft 2 in, standard', r.ok && r.cm === 187 && r.ft === 6 && r.inch === 2 && r.category === 'standard', JSON.stringify(r));
r = logic.recommendLathi(150);
check('size: 150 cm -> 165 cm bari', r.ok && r.cm === 165 && r.category === 'bari', JSON.stringify(r));
r = logic.recommendLathi(200);
check('size: 200 cm -> 220 cm long', r.ok && r.cm === 220 && r.category === 'long', JSON.stringify(r));
r = logic.recommendLathi(100);
check('size: 100 cm clamps to 150 cm floor', r.ok && r.cm === 150, JSON.stringify(r));
r = logic.recommendLathi(220);
check('size: 220 cm -> 242 cm (cap 244 never binds: 220 is the max height)', r.ok && r.cm === 242 && r.ft === 7 && r.inch === 11 && r.category === 'long', JSON.stringify(r));
check('size validation: empty/not-a-number/too-short/too-tall',
  logic.validateHeight('').error === 'empty' && logic.validateHeight('abc').error === 'not-a-number' &&
  logic.validateHeight(99).error === 'too-short' && logic.validateHeight(221).error === 'too-tall' &&
  logic.validateHeight(170).ok === true);
check('size: 6 ft 12 in normalises (187 cm check already covers)', logic.recommendLathi(185).inch !== 12);

// ---------- moves search / filter ----------
check('search: "spin" -> spin-twirl + chhuri-dance', (() => {
  const res = logic.searchMoves(DATA.moves, 'spin', 'en');
  return res.length === 2 && res.some((m) => m.id === 'spin-twirl') && res.some((m) => m.id === 'chhuri-dance');
})());
check('search: Bengali "ঘূর্ণন" -> spin-twirl + chhuri-dance', (() => {
  const res = logic.searchMoves(DATA.moves, 'ঘূর্ণন', 'bn');
  return res.length === 2 && res.some((m) => m.id === 'spin-twirl');
})());
check('search: "nori" -> 1 (nori-bari)', logic.searchMoves(DATA.moves, 'nori', 'en').length === 1);
check('search: empty -> all 12', logic.searchMoves(DATA.moves, '', 'en').length === 12);
check('search: no match -> 0', logic.searchMoves(DATA.moves, 'zzzz', 'en').length === 0);
check('filter: performance 6, strike 2, footwork 3, defence 1',
  logic.filterMoves(DATA.moves, 'performance', 0).length === 6 &&
  logic.filterMoves(DATA.moves, 'strike', 0).length === 2 &&
  logic.filterMoves(DATA.moves, 'footwork', 0).length === 3 &&
  logic.filterMoves(DATA.moves, 'defence', 0).length === 1);
check('filter: diff 1 -> 3, diff 2 -> 4, diff 3 -> 5',
  logic.filterMoves(DATA.moves, 'all', 1).length === 3 &&
  logic.filterMoves(DATA.moves, 'all', 2).length === 4 &&
  logic.filterMoves(DATA.moves, 'all', 3).length === 5);

// ---------- quiz logic ----------
check('shuffle: does not mutate, returns permutation', (() => {
  const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const s = logic.shuffle(a, () => 0.5);
  return a.length === 10 && a[0] === 1 && s.length === 10 && eq(s.slice().sort((x, y) => x - y), a);
})());
check('scoreQuiz: all correct 10, all wrong 0, empty 0',
  logic.scoreQuiz(DATA.quiz.map((q) => q.answer), DATA.quiz) === 10 &&
  logic.scoreQuiz(DATA.quiz.map((q) => (q.answer + 1) % 4), DATA.quiz) === 0 &&
  logic.scoreQuiz([], DATA.quiz) === 0);

// ---------- timer ----------
check('timer: total seconds 60/20/5 = 380', logic.timerTotalSeconds(60, 20, 5) === 380);
check('timer: 60 work ticks -> rest 20, then round 2', (() => {
  let s = logic.timerInit(60, 20, 5);
  for (let i = 0; i < 60; i++) s = logic.timerTick(s);
  if (s.phase !== 'rest' || s.remaining !== 20 || s.round !== 1) return false;
  for (let i = 0; i < 20; i++) s = logic.timerTick(s);
  return s.phase === 'work' && s.round === 2 && s.remaining === 60;
})());
check('timer: 380 ticks -> done', (() => {
  let s = logic.timerInit(60, 20, 5);
  for (let i = 0; i < 380; i++) s = logic.timerTick(s);
  return s.phase === 'done';
})());
check('timer validation: work 9 / rest 4 / rounds 0 / 13 rejected; 60/20/5 ok',
  logic.validateTimer(9, 20, 5).error === 'work' && logic.validateTimer(60, 4, 5).error === 'rest' &&
  logic.validateTimer(60, 20, 0).error === 'rounds' && logic.validateTimer(60, 20, 13).error === 'rounds' &&
  logic.validateTimer(60, 20, 5).ok === true);

// ---------- streak / log ----------
check('streak: today+yesterday = 2, gap = 1, empty = 0', (() => {
  const today = new Date(2026, 11, 2);
  const d = (offset) => { const x = new Date(2026, 11, 2); x.setDate(x.getDate() - offset); return logic.dayKey(x); };
  return logic.computeStreak([d(0), d(1)], today) === 2 &&
    logic.computeStreak([d(0), d(2)], today) === 1 &&
    logic.computeStreak([], today) === 0 &&
    logic.computeStreak([d(1), d(2), d(3)], today) === 3; // today missing: counts back from yesterday
})());
check('totalMinutes sums', logic.totalMinutes([{ minutes: 5 }, { minutes: 3 }]) === 8);

// ---------- import validation ----------
check('import: good accepted; wrong app / missing state / bad sessions rejected',
  logic.validateImport({ app: 'lathi-bd', state: { favourites: [], sessions: [], quizBest: 7 } }).ok === true &&
  logic.validateImport({ app: 'other', state: {} }).ok === false &&
  logic.validateImport({ app: 'lathi-bd' }).ok === false &&
  logic.validateImport({ app: 'lathi-bd', state: { sessions: 'x' } }).ok === false &&
  logic.validateImport(null).ok === false &&
  logic.validateImport({ app: 'lathi-bd', state: { quizBest: 11 } }).ok === false);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
