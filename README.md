# Lathi Khela BD — লাঠি খেলা

A free, fully offline bilingual (Bangla/English) guide to **Lathi Khela** — Bangladesh's traditional stick-fighting martial art. Learn its history, explore its moves and forms, find the right lathi size for your height, run timed practice sessions, and test yourself with a quiz.

Live site: https://fahad3235.github.io/lathi-bd/

## Features

- **Guide** — what lathi khela is, a 7-event verified timeline (rural origins → zamindar era → Hindu Mela → Bratachari revival 1932 → Kushtia national convention → 500-lathial festival 2016 → UNESCO Dhaka documentation 2017), the lathi itself, the proverb, a 6-term glossary, the 8 festival districts, and safety & etiquette.
- **Moves & forms** — 12 moves: 6 documented performance forms (Baoi Jhak, Nori Bari, Dao Khela, Fala Khela, Chhuri Dance, Fara Khela) + 6 foundational drills (guard stance, strikes, block & parry, spin & twirl, step drill). Search in English or Bangla, filter by category and level, save favourites, per-move tips.
- **Size Finder** — enter your height and get a recommended lathi length (rule of thumb: ~110% of height, inside the traditional 6–8 ft band), in cm and ft/in, labelled as planning guidance.
- **Practice timer** — pick a drill, set work / rest / rounds, run a real countdown session with phase beeps. Finished sessions are logged with a day-streak.
- **Quiz** — 10 questions drawn from the guide, shuffled questions and options, per-answer facts, best score saved.
- **Offline-first** — zero network requests; all data in `localStorage`. Export / strict import / typed-DELETE erase. EN/বাংলা toggle persisted, Bengali digits in Bangla mode. 390px mobile layout.

## Stack

Vanilla HTML + CSS + JavaScript. No build step, no dependencies, no backend.

## Prerequisites

Any modern browser. For tests: Node.js 18+ and the Playwright-cached `headless_shell` (used by the smoke test) — no `npm install` needed.

## Install & run

```bash
# just open it — no build step
open index.html        # or serve: python3 -m http.server
```

## Dev commands

```bash
node tests/test.js          # unit tests (42 checks)
node tests/smoke.mjs 1280   # headless-Chrome smoke @ desktop
node tests/smoke.mjs 390    # headless-Chrome smoke @ mobile
```

## Testing

- **42/42 node unit tests** — data integrity (every move/quiz/timeline entry EN+BN), pinned facts, size-finder math (170 cm → 187 cm / 6 ft 2 in), search/filter counts, quiz scoring, timer state machine (380 ticks → done), streak math, import validation.
- **63/63 headless-Chrome smoke checks @1280 and @390** — load, guide content, moves search/filter/favourites/tips, size finder + validation, a real 10-second timed session logged with streak, full quiz run (10/10), export/import, reload persistence, EN↔বাংলা toggle, typed-DELETE erase, no horizontal overflow, 0 console errors, 0 failed requests.

See [TEST_RESULTS.md](TEST_RESULTS.md) for the full report.

## Limitations

- Educational guide only — not a substitute for training with a qualified ustad (teacher). Practise with a partner, a light practice stick, and a clear floor.
- The size finder is a rule of thumb (~110% of height), not a standard; your ustad's word comes first.
- No live data anywhere: no class listings, no event calendar, no club directory. Festival dates and troupe contacts change — check locally.
- The 6 foundational drills are generic descriptions of basic stick work, not a full curriculum.

## Sources (facts verified 2026-12-02)

- Wikipedia — "Lathi khela" (https://en.wikipedia.org/wiki/Lathi_khela): 6–8 ft male-bamboo lathi, iron rings, bari, zamindar lathials, Bratachari, Kushtia convention until 1989 → every 3 years, Baoi Jhak / Nori Bari / Dao Khela / Fala Khela / Chhuri dance / Fara Khela.
- UNESCO Dhaka — "Traditional Games of Bangladesh" (2017), pp. 48–57: lathi khela documented in depth.
- heritagehub.gov.bd — "Ruponti performs Lathikhela" (https://heritagehub.gov.bd/HeritageInfoes/Details/2030): Jan 2016 Kushtia festival, 500 lathials, 25 teams, 8 districts; Gurusaday Dutta / Bratachari 1932.
- The Daily Star — "Roots and rules: the folk games of Bangladesh": at least three centuries of practice, no fixed rules, choreographed performance form.
- inside-bangladesh.com, heritage.info.bd, historified.in — grip guidance (middle to defend/spin, one end to strike), proverb "jiski lathi uski bhains".

Note: lathi khela is **documented in** a UNESCO Dhaka publication; it is **not** claimed here as UNESCO-inscribed heritage.

## Status

Built and tested 2026-12-02 (MUSE Project Factory run). See the ledger for publication status.
