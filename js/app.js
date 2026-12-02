// Lathi BD — app glue (DOM). Pure logic in js/logic.js, content in js/data.js.
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const LS_KEY = 'lathi-bd-state-v1';

  let state = defaultState();
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { const p = JSON.parse(raw); if (p && typeof p === 'object') state = Object.assign(defaultState(), p); }
  } catch (e) { /* corrupted storage -> defaults */ }

  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }
  function lang() { return state.lang; }
  function t(key, vars) {
    let s = (I18N[lang()] && I18N[lang()][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace('{' + k + '}', String(vars[k])); });
    return s;
  }
  function L(obj) { return (obj && obj[lang()]) || (obj && obj.en) || ''; }
  function num(n) { return fmtNum(n, lang()); }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  // ---------- Tabs ----------
  let currentTab = 'guide';
  function showTab(id) {
    currentTab = id;
    $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
    $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + id));
    if (id === 'practice') renderLog();
  }

  // ---------- Guide ----------
  function renderGuide() {
    $('#timeline-list').innerHTML = DATA.timeline.map((ev) => {
      const c = ev[lang()] || ev.en;
      return '<li class="tl-item"><span class="tl-year">' + esc(ev.year) + '</span>' +
        '<div><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div></li>';
    }).join('');
    $('#glossary-list').innerHTML = DATA.glossary.map((g) => (
      '<div class="gloss-item"><strong>' + esc(g.term) + ' · ' + esc(g.bn) + '</strong><p>' + esc(lang() === 'bn' ? g.bnb : g.en) + '</p></div>'
    )).join('');
    $('#safety-list').innerHTML = DATA.safety.map((s) => '<li>' + esc(L(s)) + '</li>').join('');
    $('#district-chips').innerHTML = DATA.districts.map((d) => '<span class="chip">' + esc(d) + '</span>').join('');
  }

  // ---------- Moves ----------
  let moveQuery = '', moveCat = 'all', moveDiff = 0, moveFavOnly = false, openTip = null;
  function moveList() {
    let list = filterMoves(DATA.moves, moveCat, moveDiff);
    list = searchMoves(list, moveQuery, lang());
    if (moveFavOnly) list = list.filter((m) => state.favourites.includes(m.id));
    return list;
  }
  function diffLabel(d) { return d === 1 ? t('diff1') : d === 2 ? t('diff2') : t('diff3'); }
  function catLabel(c) { return t('cat' + c.charAt(0).toUpperCase() + c.slice(1)); }
  function renderMoves() {
    const list = moveList();
    $('#move-count').textContent = t('countMoves', { n: num(list.length), total: num(DATA.moves.length) });
    const box = $('#moves-grid');
    if (!list.length) { box.innerHTML = '<p class="empty" data-testid="moves-empty">' + esc(t('noMoves')) + '</p>'; return; }
    box.innerHTML = list.map((m) => {
      const c = m[lang()] || m.en;
      const fav = state.favourites.includes(m.id);
      const stars = '★'.repeat(m.diff) + '☆'.repeat(3 - m.diff);
      return '<article class="move-card" data-testid="move-' + m.id + '">' +
        '<div class="move-head"><h3>' + esc(c.name) + '</h3>' +
        '<button class="fav-btn" data-fav="' + m.id + '" aria-label="favourite">' + (fav ? '♥ ' + esc(t('saved')) : '♡ ' + esc(t('save'))) + '</button></div>' +
        '<p class="move-meta"><span class="pill">' + esc(catLabel(m.cat)) + '</span> <span class="pill">' + esc(diffLabel(m.diff)) + '</span> <span class="stars" title="' + m.diff + '/3">' + stars + '</span></p>' +
        '<p>' + esc(c.desc) + '</p>' +
        '<button class="tip-btn" data-tip="' + m.id + '">' + esc(t('tipLabel')) + '</button>' +
        (openTip === m.id ? '<p class="tip" data-testid="tip-' + m.id + '">' + esc(c.tip) + '</p>' : '') +
        '</article>';
    }).join('');
  }

  // ---------- Size finder ----------
  function runSize() {
    const input = $('#height-input').value.trim();
    const res = recommendLathi(input);
    const box = $('#size-result');
    if (!res.ok) {
      const key = { empty: 'sizeErrEmpty', 'not-a-number': 'sizeErrNan', 'too-short': 'sizeErrShort', 'too-tall': 'sizeErrTall' }[res.error];
      box.innerHTML = '<p class="error" data-testid="size-error">' + esc(t(key)) + '</p>';
      return;
    }
    const catKey = res.category === 'bari' ? 'sizeBari' : res.category === 'long' ? 'sizeLong' : 'sizeStandard';
    box.innerHTML = '<div class="size-out" data-testid="size-result">' +
      '<p class="size-big">' + num(res.cm) + ' cm · ' + num(res.ft) + ' ft ' + num(res.inch) + ' in</p>' +
      '<p><strong>' + esc(t('sizeResult')) + ': ' + esc(t(catKey)) + '</strong></p>' +
      '<p>' + esc(t('sizeGrip')) + '</p></div>';
  }

  // ---------- Practice timer ----------
  let timer = null; // {phase, round, remaining, work, rest, rounds}
  let timerId = null;
  let paused = false;
  function beep() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0.12, ac.currentTime);
      o.start(); o.stop(ac.currentTime + 0.18);
      o.onended = () => ac.close();
    } catch (e) { /* audio unavailable -> silent */ }
  }
  function fmtClock(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function renderTimer() {
    const box = $('#timer-display');
    if (!timer) { box.innerHTML = '<p class="timer-idle" data-testid="timer-idle">—</p>'; return; }
    const phase = timer.phase === 'work' ? t('phaseWork') : timer.phase === 'rest' ? t('phaseRest') : t('phaseDone');
    box.innerHTML = '<p class="timer-phase" data-testid="timer-phase">' + esc(phase) + '</p>' +
      '<p class="timer-clock" data-testid="timer-clock">' + fmtClock(timer.remaining) + '</p>' +
      '<p class="timer-round" data-testid="timer-round">' + esc(t('roundLabel', { r: num(timer.round), n: num(timer.rounds) })) + '</p>';
  }
  function stopTimerInterval() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function finishSession() {
    stopTimerInterval();
    const minutes = Math.max(1, Math.round(timerTotalSeconds(timer.work, timer.rest, timer.rounds) / 60));
    state.sessions.push({ date: dayKey(new Date()), drill: state.drill, rounds: timer.rounds, minutes });
    save(); renderLog();
    $('#start-btn').textContent = t('startBtn');
    $('#pause-btn').disabled = true;
    beep();
  }
  function tickTimer() {
    if (paused) return;
    const next = timerTick(timer);
    const changed = next.phase !== timer.phase;
    timer = next;
    if (changed) beep();
    if (timer.phase === 'done') { renderTimer(); finishSession(); return; }
    renderTimer();
  }
  function startSession() {
    const v = validateTimer($('#work-input').value, $('#rest-input').value, $('#rounds-input').value);
    if (!v.ok) {
      $('#timer-error').textContent = v.error === 'work' ? 'Work: 10–300' : v.error === 'rest' ? 'Rest: 5–120' : 'Rounds: 1–12';
      return;
    }
    $('#timer-error').textContent = '';
    state.drill = $('#drill-select').value;
    state.work = v.work; state.rest = v.rest; state.rounds = v.rounds;
    save();
    timer = timerInit(v.work, v.rest, v.rounds);
    paused = false;
    $('#start-btn').textContent = t('resetBtn');
    $('#pause-btn').disabled = false;
    $('#pause-btn').textContent = t('pauseBtn');
    renderTimer();
    stopTimerInterval();
    timerId = setInterval(tickTimer, 1000);
  }
  function renderLog() {
    const s = state.sessions;
    $('#log-stats').innerHTML =
      '<span data-testid="log-sessions">' + esc(t('logSessions', { n: num(s.length) })) + '</span> · ' +
      '<span data-testid="log-minutes">' + esc(t('logMinutes', { n: num(totalMinutes(s)) })) + '</span> · ' +
      '<span data-testid="log-streak">' + esc(t('logStreak', { n: num(computeStreak(s.map((x) => x.date), new Date())) })) + '</span>';
    const box = $('#log-list');
    if (!s.length) { box.innerHTML = '<p class="empty">' + esc(t('logEmpty')) + '</p>'; return; }
    box.innerHTML = '<p class="log-cols">' + esc(t('logCols')) + '</p>' + s.slice().reverse().map((x) => {
      const mv = DATA.moves.find((m) => m.id === x.drill);
      const name = mv ? (mv[lang()] || mv.en).name : x.drill;
      return '<p class="log-row" data-testid="log-row">' + esc(x.date) + ' · ' + esc(name) + ' · ' + num(x.rounds) + ' · ' + num(x.minutes) + '</p>';
    }).join('');
  }

  // ---------- Quiz ----------
  let quizOrder = [], quizIdx = 0, quizAnswers = [], quizAnswered = false;
  function startQuiz() {
    quizOrder = shuffle(DATA.quiz);
    quizIdx = 0; quizAnswers = []; quizAnswered = false;
    $('#quiz-start-box').style.display = 'none';
    $('#quiz-play').style.display = 'block';
    $('#quiz-result').style.display = 'none';
    renderQuizQ();
  }
  function renderQuizQ() {
    const q = quizOrder[quizIdx];
    // Shuffle display order but keep track of the correct option text.
    const display = shuffle(q.options.en.map((o, i) => ({ text: q.options[lang()] ? q.options[lang()][i] : o, correct: i === q.answer })));
    $('#quiz-qnum').textContent = t('quizQ', { n: num(quizIdx + 1) });
    $('#quiz-qtext').textContent = L(q.q);
    $('#quiz-options').innerHTML = display.map((o, i) =>
      '<button class="quiz-opt" data-testid="quiz-opt-' + i + '" data-correct="' + (o.correct ? '1' : '0') + '">' + esc(o.text) + '</button>').join('');
    $('#quiz-feedback').textContent = '';
    $('#quiz-next').style.display = 'none';
    quizAnswered = false;
  }
  function answerQuiz(btn) {
    if (quizAnswered) return;
    quizAnswered = true;
    const correct = btn.dataset.correct === '1';
    quizAnswers.push(correct);
    $$('#quiz-options .quiz-opt').forEach((b) => {
      if (b.dataset.correct === '1') b.classList.add('correct');
      b.disabled = true;
    });
    btn.classList.add(correct ? 'correct' : 'wrong');
    const fact = L(quizOrder[quizIdx].fact);
    $('#quiz-feedback').textContent = (correct ? t('quizCorrect') : t('quizWrong')) + ' ' + fact;
    const last = quizIdx === quizOrder.length - 1;
    const next = $('#quiz-next');
    next.textContent = last ? t('quizFinish') : t('quizNext');
    next.style.display = 'inline-block';
  }
  function nextQuiz() {
    if (quizIdx === quizOrder.length - 1) {
      const score = quizAnswers.filter(Boolean).length;
      if (score > state.quizBest) { state.quizBest = score; save(); }
      $('#quiz-play').style.display = 'none';
      const r = $('#quiz-result');
      r.style.display = 'block';
      r.innerHTML = '<p class="quiz-score" data-testid="quiz-score">' + esc(t('quizScore', { n: num(score) })) + '</p>' +
        '<p>' + esc(t('quizBest', { n: num(state.quizBest) })) + '</p>' +
        '<button class="btn" id="quiz-again">' + esc(t('quizAgain')) + '</button>';
      $('#quiz-again').addEventListener('click', startQuiz);
      return;
    }
    quizIdx++;
    renderQuizQ();
  }

  // ---------- Export / import / erase ----------
  function exportData() {
    const payload = JSON.stringify({ app: 'lathi-bd', version: 1, state }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'lathi-bd-export.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        const v = validateImport(obj);
        if (!v.ok) throw new Error('bad');
        state = Object.assign(defaultState(), v.state);
        save(); applyLang(); renderAll();
        $('#data-msg').textContent = t('importOk');
      } catch (e) { $('#data-msg').textContent = t('importBad'); }
    };
    reader.readAsText(file);
  }

  // ---------- i18n apply ----------
  function applyLang() {
    document.documentElement.lang = lang() === 'bn' ? 'bn' : 'en';
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $('#lang-btn').textContent = t('langBtn');
    $('#quiz-best').textContent = t('quizBest', { n: num(state.quizBest) });
    $('#start-btn').textContent = timer ? t('resetBtn') : t('startBtn');
    $('#pause-btn').textContent = paused ? t('resumeBtn') : t('pauseBtn');
  }
  function renderAll() {
    applyLang();
    renderGuide();
    renderMoves();
    renderTimer();
    renderLog();
    $('#height-input').value = state.heightCm;
    $('#work-input').value = state.work;
    $('#rest-input').value = state.rest;
    $('#rounds-input').value = state.rounds;
    // drill select options
    const sel = $('#drill-select');
    sel.innerHTML = DATA.moves.map((m) => '<option value="' + m.id + '">' + esc((m[lang()] || m.en).name) + '</option>').join('');
    sel.value = state.drill;
  }

  // ---------- Events ----------
  function bind() {
    $$('.tab-btn').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));
    $('#lang-btn').addEventListener('click', () => {
      state.lang = lang() === 'en' ? 'bn' : 'en';
      save(); renderAll();
    });
    // moves
    $('#move-search').addEventListener('input', (e) => { moveQuery = e.target.value; renderMoves(); });
    $('#move-cat').addEventListener('change', (e) => { moveCat = e.target.value; renderMoves(); });
    $('#move-diff').addEventListener('change', (e) => { moveDiff = Number(e.target.value); renderMoves(); });
    $('#fav-only').addEventListener('change', (e) => { moveFavOnly = e.target.checked; renderMoves(); });
    $('#moves-grid').addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        const id = favBtn.dataset.fav;
        state.favourites = state.favourites.includes(id)
          ? state.favourites.filter((x) => x !== id)
          : state.favourites.concat(id);
        save(); renderMoves(); return;
      }
      const tipBtn = e.target.closest('[data-tip]');
      if (tipBtn) { openTip = openTip === tipBtn.dataset.tip ? null : tipBtn.dataset.tip; renderMoves(); }
    });
    // size
    $('#size-btn').addEventListener('click', () => { state.heightCm = $('#height-input').value.trim(); save(); runSize(); });
    $('#height-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#size-btn').click(); });
    // practice
    $('#start-btn').addEventListener('click', () => {
      if (timer && timer.phase !== 'done') { // reset
        stopTimerInterval(); timer = null; paused = false;
        $('#pause-btn').disabled = true; renderTimer();
        $('#start-btn').textContent = t('startBtn');
      } else startSession();
    });
    $('#pause-btn').addEventListener('click', () => {
      paused = !paused;
      $('#pause-btn').textContent = paused ? t('resumeBtn') : t('pauseBtn');
    });
    // quiz
    $('#quiz-start-btn').addEventListener('click', startQuiz);
    $('#quiz-options').addEventListener('click', (e) => {
      const b = e.target.closest('.quiz-opt');
      if (b) answerQuiz(b);
    });
    $('#quiz-next').addEventListener('click', nextQuiz);
    // data
    $('#export-btn').addEventListener('click', exportData);
    $('#import-btn').addEventListener('click', () => $('#import-file').click());
    $('#import-file').addEventListener('change', (e) => { if (e.target.files[0]) importData(e.target.files[0]); e.target.value = ''; });
    $('#erase-btn').addEventListener('click', () => {
      const w = window.prompt(t('eraseConfirm'));
      if (w === null) return;
      if (w.trim() !== 'DELETE') { $('#data-msg').textContent = t('eraseWrong'); return; }
      state = defaultState(); save(); renderAll();
      $('#size-result').innerHTML = '';
      $('#data-msg').textContent = t('eraseDone');
    });
  }

  document.addEventListener('DOMContentLoaded', () => { bind(); renderAll(); showTab('guide'); });
})();
