# Group 04 · Race Day

A step-through presentation site for our Group 4 endline fitness assessment: baseline → endline, what moved, how the spread changed, and what we'd train next.

**Present:** `→` / `Space` next · `←` back · `F` fullscreen · `T` reset the 7-minute clock · `1–5` switch events on the Event splits stage.

## Method
- Every result is converted to a z-score against the group's **baseline** mean and SD for that event; an athlete's composite score is the mean of their five z-scores.
- The sheet's "Average %" column is not used: % change explodes on tiny or zero baselines.
- Four suspicious entries are flagged (kept, but shown hatched, with medians reported with and without them).
- All data is anonymised. Bib numbers are randomly assigned and no names are stored in this repo.

## Stack
Next.js 15 · React 19 · Motion · KaTeX. Design inspired by sports Sites of the Day on Awwwards (race-bib / night-track UI, poster-style condensed type).

```bash
npm install
npm run dev
```
