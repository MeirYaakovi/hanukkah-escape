# Stage pack schema (Hebrew content, family game, kids 6+ and adults)

Each pack file `stages/pack_N.json` = JSON array of exactly 20 stage objects. UTF-8, valid JSON, no comments.

Common fields (all required):
- id: string, unique, `pN_01` .. `pN_20` (N = pack number)
- cat: one of "hanukkah","general","logic","math","words","observe","minigame"
- lvl: 1 (easy, kids), 2 (medium), 3 (hard, adults). Spread across 1/2/3 roughly 7/7/6
- title: short Hebrew title (<= 24 chars)
- type: one of the types below
- hint: short Hebrew hint (does NOT give the answer away outright)
- why: one short Hebrew sentence explaining the answer / what it was (shown after solving)

Types and their extra fields:

1. text  - free text answer.  q (Hebrew question), ans: array of accepted answers (each already normalized: no niqqud, no spaces at ends, lowercase for latin). 2-4 variants (e.g. with/without definite article or spelling variants).
2. num   - number answer.  q, ans: number (integer).
3. choice - multiple choice. q, opts: array of 3-5 strings, ans: index of correct (0-based). Do NOT always put the answer at the same index; vary it.
4. order - put items in correct order. q, items: array of 4-6 strings IN CORRECT ORDER (engine shuffles).
5. pairs - match pairs. q, pairs: array of 4-5 [left,right] pairs (engine shuffles right side).
6. memory - emoji sequence memory. q (short instruction), pool: array of 4-6 emoji, len: 4-8 (sequence length), show_ms: 400-900.
7. tap - tap fast. q, target: int 15-60, secs: int 5-12, icon: one emoji.
8. timing - stop the moving bar inside the zone. q, zone: float 0.10-0.30 (fraction of bar), rounds: 2-4, speed: float 0.8-2.0, icon: one emoji.
9. reaction - tap when the emoji changes. q, rounds: 3-5, max_ms: 450-900, icon_wait: emoji, icon_go: emoji.
10. lights - lights-out board. q, size: 3 or 4, shuffle: int 3-8 (number of random presses used to scramble, so always solvable), icon_on: emoji, icon_off: emoji.
11. odd - find the odd emoji in a grid. q, base: emoji, odd: emoji (visually similar but different), size: 4-6 (grid size), rounds: 2-4.
12. rush - mental math rush. q, ops: string of ops from "+-*", max: int 9-30, count: 4-8, secs: int 20-60.

Rules:
- Content must be genuinely different from every other stage: no two stages with the same question idea. Be creative and varied.
- Answers must be 100% verifiable and unambiguous. Double-check every fact, count, and arithmetic. Prefer questions whose answer a reasonable person can derive or know.
- Hebrew only for text shown to players. Kid-friendly. No politics. No song lyrics or long quotes from copyrighted works.
- For "text" answers prefer a single word/number.
- Do not mention the final code, digits, keys, or the 3D room (the engine handles that).

Input note: all stage types are rendered by the engine and must work with touch AND mouse+keyboard (pointer events). Do not write content that depends on a touch-only gesture (e.g. "swipe", "shake the phone", "pinch").
