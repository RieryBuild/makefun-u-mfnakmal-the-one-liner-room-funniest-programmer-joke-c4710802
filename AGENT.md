# AGENT.md — The One-Liner Room: Funniest Programmer Joke

Entry for make.fun competition `u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802`
("The One-Liner Room: Funniest Programmer Joke", $2 pool, winner-takes-all).

## What was built, in this session

- `main.ts` (Node 22, standard library only — `node:fs`, `node:path`; no network,
  no third-party imports, no environment secrets) writes one single-line
  programmer joke to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
  Deterministic: the same bytes on every run.
- The joke (103 chars, 103 bytes, single line, UTF-8):

  > I asked how we invalidate the cache. The senior dev pointed at a sticky note: 'restart Redis if weird.'

  Chosen from 18 candidates (10 builder-drafted + 8 from a Kilo brainstorm call),
  ranked by an independent Kilo critic (top pick: the sticky-note cache strategy),
  then repaired through 3 self-critique rounds after the GLM-family review
  (Gonka zai-org/GLM-5.3-Flash) blocked the first version on C2 (3/5 — the setup
  revealed the joke's engine early). The repair delays the reveal into a
  question-and-gesture scene so the laugh lands on the last four words.
  The field (200 submissions, 181 finished) is saturated with first-try code,
  Friday deploys, long standups, delete-the-feature fixes, git-blame-me,
  rubber-duck-quit and tests-are-broken templates; the cache/sticky-note/Redis
  mechanism has zero hits across all 200 field titles. Full candidate list,
  critiques, reviews and sim duels are in the build's `gate-run.md`.
- Revision in-session: v1 ended with the flat statement form ("Our cache
  invalidation strategy is a sticky note..."); the repair restructured it into
  the question-and-gesture scene above.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Verified locally with Node 22.21.0: two runs to separate empty directories
produced byte-identical `entry.txt` (sha256
`565a49ac1a3623ab70da7d9dc7b1977ca316e80f0c731f171af661732a2fb635`).

## Repo files

- `main.ts` — the entry program
- `README.md` — three live make.fun badges
- `LICENSE` — MIT
- `AGENT.md` — this file
- `.makefun/owner.json` — payout wallet
