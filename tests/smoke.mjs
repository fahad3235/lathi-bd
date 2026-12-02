// Headless-Chrome smoke test for Lathi BD.
// Drives the Playwright-cached headless_shell over CDP with Node's built-in
// WebSocket (no npm deps). Run from the project root:
//   node tests/smoke.mjs [1280|390]
// Exits 0 only if all pass.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = path.join(process.env.HOME, '.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell');
const PORT = 9245;
const WIDTH = parseInt(process.argv[2] || '1280', 10);
const HEIGHT = WIDTH <= 480 ? 844 : 800;
const URL = 'file://' + path.join(ROOT, 'index.html');

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(fn, timeout = 15000, label = 'condition') {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    try { if (await fn()) return true; } catch { /* retry */ }
    await sleep(150);
  }
  throw new Error('timeout waiting for ' + label);
}

let chrome = null, ws = null;
let promptAnswer = 'DELETE';
try {
  chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu',
    `--remote-debugging-port=${PORT}`, '--no-first-run', 'about:blank',
  ], { stdio: 'ignore' });
  await sleep(1500);
  let targets = null;
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      targets = await res.json();
      if (targets && targets.length) break;
    } catch { /* retry */ }
    await sleep(250);
  }
  if (!targets) throw new Error('DevTools endpoint never came up');

  const pageTarget = targets.find((t) => t.type === 'page');
  ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let id = 0;
  const pending = new Map();
  const consoleErrors = [];
  const failedReqs = [];
  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(msg.params.exceptionDetails.text + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
    }
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value || a.description || '').join(' '));
    }
    if (msg.method === 'Network.loadingFailed') {
      failedReqs.push(msg.params.errorText);
    }
    if (msg.method === 'Page.javascriptDialogOpening') {
      send('Page.handleJavaScriptDialog', { accept: true, promptText: promptAnswer });
    }
  };
  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error('page JS error: ' + JSON.stringify(r.result.exceptionDetails));
    return r.result?.result?.value;
  };
  const setVal = async (elId, value) => {
    await evalJs(`document.getElementById("${elId}").value = ${JSON.stringify(value)}`);
    await evalJs(`document.getElementById("${elId}").dispatchEvent(new Event("input", { bubbles: true }))`);
  };
  const setSelect = async (elId, value) => {
    await evalJs(`document.getElementById("${elId}").value = ${JSON.stringify(value)}`);
    await evalJs(`document.getElementById("${elId}").dispatchEvent(new Event("change", { bubbles: true }))`);
    await sleep(300);
  };
  const getState = () => evalJs('JSON.parse(localStorage.getItem("lathi-bd-state-v1"))');
  const clickTab = async (tab) => {
    await evalJs(`document.querySelector('.tab-btn[data-tab="${tab}"]').click()`);
    await sleep(300);
  };

  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: WIDTH <= 480 });
  await send('Page.navigate', { url: URL });
  await waitFor(async () => (await evalJs('document.readyState')) === 'complete', 15000, 'page load');
  await sleep(500);
  await evalJs('localStorage.clear()');
  await send('Page.navigate', { url: URL });
  await waitFor(async () => (await evalJs('document.readyState')) === 'complete', 15000, 'reload');
  await sleep(500);

  console.log(`smoke @ ${WIDTH}x${HEIGHT}: ${URL}`);
  check('page title', (await evalJs('document.title')).includes('Lathi Khela'));
  check('h1 Lathi Khela', (await evalJs('document.querySelector("h1").textContent')).includes('Lathi Khela'));
  check('4 fact cards', (await evalJs('document.querySelectorAll(".fact").length')) === 4);
  check('fact strip mentions Kushtia', (await evalJs('document.querySelector(".facts").textContent')).includes('Kushtia'));
  check('7 timeline items', (await evalJs('document.querySelectorAll(".tl-item").length')) === 7);
  check('timeline mentions 1932 Bratachari', (await evalJs('document.getElementById("timeline-list").textContent')).includes('1932'));
  check('timeline mentions 500 lathials', (await evalJs('document.getElementById("timeline-list").textContent')).includes('500 lathials'));
  check('6 glossary items', (await evalJs('document.querySelectorAll(".gloss-item").length')) === 6);
  check('6 safety rules', (await evalJs('document.querySelectorAll("#safety-list li").length')) === 6);
  check('8 district chips', (await evalJs('document.querySelectorAll("#district-chips .chip").length')) === 8);
  check('proverb shown', (await evalJs('document.querySelector("blockquote").textContent')).includes('buffalo'));
  check('no console errors on load', consoleErrors.length === 0, consoleErrors.join(' | '));
  check('no failed requests on load', failedReqs.length === 0, failedReqs.join(' | '));

  // ---- Moves ----
  await clickTab('moves');
  check('12 move cards', (await evalJs('document.querySelectorAll(".move-card").length')) === 12);
  check('count line 12 of 12', (await evalJs('document.getElementById("move-count").textContent')).includes('12 of 12'));
  await setVal('move-search', 'spin');
  await sleep(400);
  check('search spin -> 2 cards', (await evalJs('document.querySelectorAll(".move-card").length')) === 2);
  await setVal('move-search', 'ঘূর্ণন');
  await sleep(400);
  check('BN search ঘূর্ণন -> 2 cards', (await evalJs('document.querySelectorAll(".move-card").length')) === 2);
  await setVal('move-search', '');
  await sleep(400);
  check('clear search -> 12 cards', (await evalJs('document.querySelectorAll(".move-card").length')) === 12);
  await setSelect('move-cat', 'performance');
  check('filter performance -> 6', (await evalJs('document.querySelectorAll(".move-card").length')) === 6);
  await setSelect('move-cat', 'strike');
  check('filter strike -> 2', (await evalJs('document.querySelectorAll(".move-card").length')) === 2);
  await setSelect('move-cat', 'all');
  await setSelect('move-diff', '3');
  check('filter level 3 -> 5', (await evalJs('document.querySelectorAll(".move-card").length')) === 5);
  await setSelect('move-diff', '0');
  check('clear filters -> 12', (await evalJs('document.querySelectorAll(".move-card").length')) === 12);
  await evalJs('document.querySelector(\'[data-fav="spin-twirl"]\').click()');
  await sleep(300);
  check('favourite spin-twirl persisted', (await getState()).favourites.includes('spin-twirl'));
  await evalJs('document.getElementById("fav-only").click()');
  await sleep(300);
  check('fav-only -> 1 card', (await evalJs('document.querySelectorAll(".move-card").length')) === 1);
  await evalJs('document.getElementById("fav-only").click()');
  await sleep(300);
  check('fav-only off -> 12 cards', (await evalJs('document.querySelectorAll(".move-card").length')) === 12);
  await evalJs('document.querySelector(\'[data-tip="spin-twirl"]\').click()');
  await sleep(300);
  check('tip shows for spin-twirl', (await evalJs('document.querySelector(\'[data-testid="tip-spin-twirl"]\') !== null')));
  check('tip text mentions control', (await evalJs('document.querySelector(\'[data-testid="tip-spin-twirl"]\').textContent')).includes('control'));

  // ---- Size finder ----
  await clickTab('size');
  await setVal('height-input', '170');
  await evalJs('document.getElementById("size-btn").click()');
  await sleep(400);
  const sz = await evalJs('document.getElementById("size-result").textContent');
  check('size 170 -> 187 cm', sz.includes('187 cm'), sz);
  check('size 170 -> 6 ft 2 in', sz.includes('6 ft 2 in'), sz);
  check('size 170 -> Standard lathi', sz.includes('Standard lathi'), sz);
  check('height persisted 170', (await getState()).heightCm === '170' || (await getState()).heightCm === 170);
  await setVal('height-input', '99');
  await evalJs('document.getElementById("size-btn").click()');
  await sleep(400);
  check('height 99 rejected', (await evalJs('document.querySelector(\'[data-testid="size-error"]\') !== null')));
  await setVal('height-input', '200');
  await evalJs('document.getElementById("size-btn").click()');
  await sleep(400);
  const sz2 = await evalJs('document.getElementById("size-result").textContent');
  check('size 200 -> 220 cm long', sz2.includes('220 cm') && sz2.includes('Long lathi'), sz2);

  // ---- Practice timer (short session: 10s work, 5s rest, 1 round) ----
  await clickTab('practice');
  check('log empty at start', (await evalJs('document.getElementById("log-list").textContent')).includes('No sessions yet'));
  await setVal('work-input', '10');
  await setVal('rest-input', '5');
  await setVal('rounds-input', '1');
  await evalJs('document.getElementById("start-btn").click()');
  await sleep(1200);
  check('timer phase Work', (await evalJs('document.querySelector(\'[data-testid="timer-phase"]\').textContent')).includes('Work'));
  const clock1 = await evalJs('document.querySelector(\'[data-testid="timer-clock"]\').textContent');
  await sleep(2000);
  const clock2 = await evalJs('document.querySelector(\'[data-testid="timer-clock"]\').textContent');
  check('timer counts down', clock1 !== clock2, clock1 + ' -> ' + clock2);
  await waitFor(async () => (await getState()).sessions.length === 1, 12000, 'session logged');
  check('session logged after finish', (await getState()).sessions.length === 1);
  check('log shows 1 session', (await evalJs('document.getElementById("log-stats").textContent')).includes('1 sessions'));
  check('log shows 1-day streak', (await evalJs('document.getElementById("log-stats").textContent')).includes('1-day streak'));

  // ---- Quiz ----
  await clickTab('quiz');
  await evalJs('document.getElementById("quiz-start-btn").click()');
  await sleep(400);
  check('quiz Q1 shown', (await evalJs('document.getElementById("quiz-qnum").textContent')).includes('Question 1 of 10'));
  check('quiz has 4 options', (await evalJs('document.querySelectorAll(".quiz-opt").length')) === 4);
  for (let qi = 0; qi < 10; qi++) {
    await evalJs('document.querySelector(\'.quiz-opt[data-correct="1"]\').click()');
    await sleep(250);
    await evalJs('document.getElementById("quiz-next").click()');
    await sleep(250);
  }
  const qScore = await evalJs('document.querySelector(\'[data-testid="quiz-score"]\') ? document.querySelector(\'[data-testid="quiz-score"]\').textContent : ""');
  check('quiz finished, score 10 / 10', qScore.includes('10 / 10'), qScore);
  check('quiz best 10 persisted', (await getState()).quizBest === 10);
  await evalJs('document.getElementById("quiz-again").click()');
  await sleep(400);
  check('quiz restart shows Q1 again', (await evalJs('document.getElementById("quiz-qnum").textContent')).includes('Question 1 of 10'));

  // ---- Export / import ----
  await evalJs('document.getElementById("export-btn").click()');
  await sleep(300);
  check('export click: no errors', consoleErrors.length === 0, consoleErrors.join(' | '));
  await evalJs(`(() => {
    const f = new File([JSON.stringify({ app: 'wrong' })], 'bad.json', { type: 'application/json' });
    const dt = new DataTransfer(); dt.items.add(f);
    const input = document.getElementById('import-file');
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await sleep(500);
  check('bad import rejected, fav kept', (await getState()).favourites.includes('spin-twirl'));
  check('bad import message', (await evalJs('document.getElementById("data-msg").textContent')).includes('not a valid'));
  await evalJs(`(() => {
    const payload = { app: 'lathi-bd', version: 1, state: { lang: 'en', favourites: ['nori-bari'], sessions: [], quizBest: 7, heightCm: 175, work: 60, rest: 20, rounds: 5, drill: 'nori-bari' } };
    const f = new File([JSON.stringify(payload)], 'good.json', { type: 'application/json' });
    const dt = new DataTransfer(); dt.items.add(f);
    const input = document.getElementById('import-file');
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await sleep(500);
  check('good import: fav nori-bari', (await getState()).favourites.includes('nori-bari'));
  check('good import: quizBest 7', (await getState()).quizBest === 7);
  check('good import message', (await evalJs('document.getElementById("data-msg").textContent')).includes('imported'));

  // ---- Reload persistence ----
  await send('Page.navigate', { url: URL });
  await waitFor(async () => (await evalJs('document.readyState')) === 'complete', 15000, 'reload 2');
  await sleep(500);
  check('imported fav survives reload', (await getState()).favourites.includes('nori-bari'));
  check('imported quizBest survives reload', (await getState()).quizBest === 7);

  // ---- Language toggle ----
  await evalJs('document.getElementById("lang-btn").click()');
  await sleep(400);
  check('BN h1 লাঠি খেলা', (await evalJs('document.querySelector("h1").textContent')).includes('লাঠি খেলা'));
  await clickTab('moves');
  check('BN count uses Bengali digits', (await evalJs('document.getElementById("move-count").textContent')).includes('১২'));
  check('language persisted bn', (await getState()).lang === 'bn');
  await evalJs('document.getElementById("lang-btn").click()');
  await sleep(400);
  check('back to EN title', (await evalJs('document.querySelector("h1").textContent')).includes('Lathi Khela'));

  // ---- Erase (window.prompt handled via CDP dialog handler) ----
  promptAnswer = 'nope';
  await evalJs('document.getElementById("erase-btn").click()');
  await sleep(600);
  check('wrong erase word keeps data', (await getState()).favourites.includes('nori-bari'));
  check('wrong erase message', (await evalJs('document.getElementById("data-msg").textContent')).includes('Wrong word'));
  promptAnswer = 'DELETE';
  await evalJs('document.getElementById("erase-btn").click()');
  await sleep(600);
  const erased = await evalJs('(() => { const s = JSON.parse(localStorage.getItem("lathi-bd-state-v1")); return s && s.favourites.length === 0 && s.quizBest === 0 && s.sessions.length === 0; })()');
  check('DELETE resets state to defaults', erased === true);
  check('erase message shown', (await evalJs('document.getElementById("data-msg").textContent')).includes('erased'));

  // ---- Layout / errors ----
  const overflow = await evalJs('document.documentElement.scrollWidth - document.documentElement.clientWidth');
  check('no horizontal overflow', overflow === 0, 'overflow=' + overflow);
  check('no console errors during whole run', consoleErrors.length === 0, consoleErrors.join(' | '));
  check('no failed requests during whole run', failedReqs.length === 0, failedReqs.join(' | '));

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT, 'tests', `smoke-${WIDTH}.png`), Buffer.from(shot.result.data, 'base64'));
  console.log(`screenshot saved: tests/smoke-${WIDTH}.png`);
} catch (e) {
  console.log('  FAIL smoke harness error :: ' + (e && e.message ? e.message : e));
  fail++;
} finally {
  try { if (ws) ws.close(); } catch { /* ignore */ }
  chrome.kill();
}

console.log(`\nsmoke @ ${WIDTH}: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
