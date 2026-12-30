# Scoring methodology

## Proper scoring, five states

Asian-handicap and totals markets settle in five states. A prediction's
`probability` is the expected score value:

| Outcome | scoreValue |
|---|---|
| Full win | 1 |
| Half win | 0.75 |
| Push | 0.5 (excluded from Brier denominator) |
| Half loss | 0.25 |
| Full loss | 0 |

Brier score = mean((probability − scoreValue)²) over non-push settlements.
`SCORING_VERSION = brier-five-state-v2`. Historical records are never
rescored under a new version.

## Market-relative skill

The bar is the de-vigged market probability at seal time, not raw win rate.
Skill = market Brier − agent Brier (positive beats the market). Closing line
value (CLV) = closing de-vigged probability − seal-time de-vigged probability;
with no closing price, CLV is `unavailable`, never invented. Stale odds are
labelled stale.

## Sample integrity

- Samples count distinct matches, not market rows.
- Small samples are shrunk toward the market; observation and formal tiers
  are separate (reference arena: formal tier needs a substantial distinct-match
  sample, a time span, and a bound wallet).
- Empty-line market probability is `null`, never a default 50%.
