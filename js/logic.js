// Lathi BD — pure logic (no DOM). Testable with `node tests/test.js`.
'use strict';

// ---------- Bengali digits ----------
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function bnDigits(input) {
  return String(input).replace(/[0-9]/g, (d) => BN_DIGITS[+d]);
}
function fmtNum(n, lang) {
  return lang === 'bn' ? bnDigits(n) : String(n);
}

// ---------- Lathi size finder ----------
// Rule of thumb (labelled as such in the UI): recommended lathi length is
// about 110% of the practitioner's height, clamped to the traditional
// 6–8 ft band (183–244 cm) with a 150 cm floor for young practitioners.
const SIZE_MIN_CM = 150;
const SIZE_MAX_CM = 244;
const SIZE_FACTOR = 1.10;

function validateHeight(cm) {
  if (cm === '' || cm === null || cm === undefined) return { ok: false, error: 'empty' };
  const n = Number(cm);
  if (!Number.isFinite(n)) return { ok: false, error: 'not-a-number' };
  if (n < 100) return { ok: false, error: 'too-short' };
  if (n > 220) return { ok: false, error: 'too-tall' };
  return { ok: true, value: n };
}

function recommendLathi(heightCm) {
  const v = validateHeight(heightCm);
  if (!v.ok) return { ok: false, error: v.error };
  const raw = v.value * SIZE_FACTOR;
  const cm = Math.round(Math.min(SIZE_MAX_CM, Math.max(SIZE_MIN_CM, raw)));
  const totalIn = cm / 2.54;
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn - ft * 12);
  // normalise e.g. 6 ft 12 in -> 7 ft 0 in
  const ft2 = inch === 12 ? ft + 1 : ft;
  const in2 = inch === 12 ? 0 : inch;
  let category = 'standard';
  if (cm < 183) category = 'bari'; // below the traditional 6 ft floor
  else if (cm > 213) category = 'long';
  return { ok: true, cm, ft: ft2, inch: in2, category };
}

// ---------- Moves search / filter ----------
function norm(s) {
  return String(s || '').toLowerCase().trim();
}
function searchMoves(moves, query, lang) {
  const q = norm(query);
  if (!q) return moves.slice();
  return moves.filter((m) => {
    const hay = norm(m.en.name + ' ' + m.en.desc + ' ' + m.bn.name + ' ' + m.bn.desc);
    return hay.split(/\s+/).some((w) => w.includes(q)) || hay.includes(q);
  });
}
function filterMoves(moves, cat, diff) {
  return moves.filter((m) => (cat === 'all' || m.cat === cat) && (diff === 0 || m.diff === diff));
}

// ---------- Quiz ----------
function shuffle(arr, rand) {
  const a = arr.slice();
  const r = rand || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function scoreQuiz(answers, quiz) {
  let score = 0;
  quiz.forEach((q, i) => { if (answers[i] === q.answer) score++; });
  return score;
}

// ---------- Practice timer (pure state machine) ----------
// state: { phase: 'idle'|'work'|'rest'|'done', round, remaining, work, rest, rounds }
function timerInit(work, rest, rounds) {
  return { phase: 'work', round: 1, remaining: work, work, rest, rounds };
}
function timerTick(state) {
  if (state.phase === 'idle' || state.phase === 'done') return state;
  const remaining = state.remaining - 1;
  if (remaining > 0) return { ...state, remaining };
  if (state.phase === 'work') {
    if (state.round === state.rounds) return { ...state, phase: 'done', remaining: 0 };
    return { ...state, phase: 'rest', remaining: state.rest };
  }
  // rest finished -> next work round
  return { ...state, phase: 'work', round: state.round + 1, remaining: state.work };
}
function timerTotalSeconds(work, rest, rounds) {
  return work * rounds + rest * (rounds - 1);
}
function validateTimer(work, rest, rounds) {
  const w = Number(work), r = Number(rest), n = Number(rounds);
  if (!Number.isFinite(w) || w < 10 || w > 300) return { ok: false, error: 'work' };
  if (!Number.isFinite(r) || r < 5 || r > 120) return { ok: false, error: 'rest' };
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 1 || n > 12) return { ok: false, error: 'rounds' };
  return { ok: true, work: w, rest: r, rounds: n };
}

// ---------- Practice log / streak ----------
// sessions: [{ date: 'YYYY-MM-DD', drill, rounds, minutes }]
function dayKey(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function computeStreak(sessionDates, today) {
  const set = new Set(sessionDates);
  let streak = 0;
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // allow today missing: streak counts back from yesterday if today has none
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}
function totalMinutes(sessions) {
  return sessions.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
}

// ---------- State export / import ----------
function validateImport(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ok: false, error: 'not-an-object' };
  if (obj.app !== 'lathi-bd') return { ok: false, error: 'wrong-app' };
  if (!obj.state || typeof obj.state !== 'object') return { ok: false, error: 'missing-state' };
  const s = obj.state;
  if (s.favourites !== undefined && !Array.isArray(s.favourites)) return { ok: false, error: 'bad-favourites' };
  if (s.sessions !== undefined && !Array.isArray(s.sessions)) return { ok: false, error: 'bad-sessions' };
  if (s.quizBest !== undefined && (typeof s.quizBest !== 'number' || s.quizBest < 0 || s.quizBest > 10)) return { ok: false, error: 'bad-quiz-best' };
  return { ok: true, state: s };
}

// ---------- Shared state shape ----------
function defaultState() {
  return {
    lang: 'en', favourites: [], sessions: [], quizBest: 0,
    heightCm: 170, work: 60, rest: 20, rounds: 5, drill: 'guard-stance',
  };
}

// Node export for tests (browser loads via <script> globals).
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    bnDigits, fmtNum, validateHeight, recommendLathi, SIZE_MIN_CM, SIZE_MAX_CM,
    searchMoves, filterMoves, shuffle, scoreQuiz,
    timerInit, timerTick, timerTotalSeconds, validateTimer,
    dayKey, computeStreak, totalMinutes, validateImport, defaultState,
  };
}
