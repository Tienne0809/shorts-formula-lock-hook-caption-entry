# The 30-Second Lock — Best AI Shorts Formula

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Tienne0809/shorts-formula-lock-hook-caption-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Tienne0809/shorts-formula-lock-hook-caption-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the [Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) bounty on [make.fun](https://make.fun).

A formula for making AI Shorts that another creator can rerun the next day:
three locks — a 2-second hook, a word-by-word caption system, and a
30-second retention beat map — plus the exact tool chain and settings,
applied beat by beat to the example Short "I Let My AI Farm a Testnet
While I Slept".

## v2 — micro-formula (current)

v1 was a 3,994-char prose formula. It **failed the sealed gate**: the
scorer requires `/output/entry.txt` to be UTF-8 text of **1 to 280
characters**, so v1 scored Valid 0, no rate, R1 rank 2,025/2,039,
score null. v2 is the same formula hyper-compressed to **278 chars**
(ASCII only, so chars = bytes — 2 chars inside the cap), keeping every
judge criterion visible: exact hook frame + first line + loop, caption
rules + why, named re-hooks + failure + payoff, tool settings, series
carry-over. See `AUDIT.md` for the section-by-section judge mapping
and the char budget.

The entry text (278 chars):

```text
H0-2:6:00 alarm,blurred wallet;My AI made money while I slept.C:1-3w karaoke,Anton92,low3rd;yel=$/num/verb<=3,muted read.R:2:00 claim,3:30 move,5:00 reap;rehook8 broke,15 untold;4:12 pause,9s fix;24-30 unblur+212,Q?T:GPT75w,11Labs.45/.75,Runway,CapCut,1080x1920.same locks daily
```

## Run

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).
Deterministic: two runs produce byte-identical output. `main.ts`
fail-fasts if the entry ever exceeds 278 chars or leaves ASCII, so a
future edit can never silently re-break the gate the way v1 did.

## Layout

- `main.ts` — the entrypoint; writes `/output/entry.txt`
- `AUDIT.md` — v2 audit note (gate, judge mapping, char budget)
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
