# TEST RESULTS — Lathi BD (run, 2026-12-02)

## Unit tests — 42/42 passed

Run: `node tests/test.js` (from the project root).

- Data integrity: 7 timeline events (unique ids, EN+BN title/text), 6 glossary terms, 12 moves (unique ids, valid categories, difficulty 1–3, EN+BN name/desc/tip), 6 safety rules, 8 districts, 10 quiz questions (4 options EN+BN, answer in range, per-answer facts).
- Pinned facts: lathi = stick, lathial, 6–8 ft, male bamboo, Kushtia convention, Gurusaday Dutta 1932, Baoi Jhak = group fight, Nori Bari = mock fight, 500 lathials Jan 2016, proverb.
- i18n: 90+ keys, every key EN+BN non-empty. bnDigits: 2026 → ২০২৬, 500 → ৫০০.
- Size finder (hand-verified): 170 cm → 187 cm / 6 ft 2 in / standard; 150 cm → 165 cm / bari; 200 cm → 220 cm / long; 100 cm clamps to 150 cm floor; 220 cm → 242 cm (244 cap never binds: 220 is the max height). Validation: empty / not-a-number / 99 / 221 rejected.
- Search/filter: 'spin' → 2 (spin-twirl, chhuri-dance), Bengali 'ঘূর্ণন' → 2, 'nori' → 1, empty → 12, no-match → 0; performance 6 / strike 2 / footwork 3 / defence 1; difficulty 1 → 3, 2 → 4, 3 → 5.
- Quiz logic: shuffle does not mutate, returns a permutation; all-correct 10/10, all-wrong 0/10, empty 0.
- Timer state machine: 60/20/5 totals 380 s; 60 work ticks → rest 20 → round 2 work 60; 380 ticks → done. Validation: work 9 / rest 4 / rounds 0 / 13 rejected.
- Streak: today+yesterday = 2, gap = 1, empty = 0, today-missing counts back from yesterday = 3.
- Import validation: good accepted; wrong app / missing state / bad sessions / quizBest 11 rejected.

Repairs: 2 unit-test expectation fixes (app numbers correct in each case) — bari boundary moved to the traditional 6 ft floor (183 cm), so 165 cm is bari; 220 cm → 242 cm (220 × 1.10), not 244. 0 app-logic bugs in tests.

## Headless-Chrome smoke — 63/63 @1280, 63/63 @390

Run: `node tests/smoke.mjs 1280` and `node tests/smoke.mjs 390` (raw CDP, headless_shell-1187, file://).

- Load: title/heading, 4 fact cards, 7 timeline items (1932 Bratachari, 500 lathials), 6 glossary, 6 safety rules, 8 district chips, proverb, 0 console/page errors, 0 failed requests, 0 network requests.
- Moves: 12 cards, count "12 of 12"; search 'spin' → 2, BN 'ঘূর্ণন' → 2, clear → 12; filter performance → 6, strike → 2, level 3 → 5; favourite spin-twirl persisted; fav-only → 1; tip shows with "control" text.
- Size finder: 170 → "187 cm · 6 ft 2 in · Standard lathi"; height 99 rejected; 200 → "220 cm · Long lathi"; height persisted.
- Practice: real 10 s work / 1-round session — phase "Work", clock counts down, session logged (1 session, 1-day streak) after finish.
- Quiz: start → Question 1 of 10, 4 options; all 10 answered correctly → "You scored 10 / 10", best 10 persisted; restart → Question 1 again.
- Export click: no errors. Bad import rejected (fav kept, "not a valid" message). Good import: fav nori-bari, quizBest 7, "imported" message.
- Reload: imported fav + quizBest survive.
- Language: BN title লাঠি খেলা, BN count uses Bengali digits (১২), persisted bn, back to EN.
- Erase: wrong word keeps data ("Wrong word"); DELETE resets state to defaults (favourites [], quizBest 0, sessions []), "erased" message.
- Layout: no horizontal overflow at either width; 0 console errors and 0 failed requests across the whole run.

Repairs: 1 smoke expectation fix — DELETE resets state to defaults rather than removing the localStorage key (app correct; the erase handler saves the default state). 0 app-logic bugs in smoke.

## Screenshots

- `tests/smoke-1280.png` — desktop 1280x800, viewed: hero, fact strip, tabs, move cards render cleanly.
- `tests/smoke-390.png` — mobile 390x844, viewed: hero stacks, fact cards 2-up, tabs wrap, no overflow.
