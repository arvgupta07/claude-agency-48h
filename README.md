# Claude Opus 5.6 ran a freelance agency for 48 hours: every file

These are the files behind the two-part YouTube video "I Gave Claude Opus 5.6 48 Hours to Run a Freelance Agency". The repo holds each brief, the full Claude Code session log, the delivered work and the review.

**These are simulated client jobs.** I wrote the briefs and judged the work myself, using the same four checks every time (see `RUBRIC.md`). The prices are what each job would cost at public Fiverr top-quarter rates, found by search on 27 Dec 2026 (see `RATES.md`). No real money was paid or earned. This project is not affiliated with Fiverr or Anthropic.

## The five jobs

| # in the video | Folder | Job | Priced at | Result |
|---|---|---|---|---|
| 01 | `01-website` | Café website (Tapri Twelve) | ₹9,751 | approved |
| 02 | `03-explainer` | 30-second explainer video (Bachat Labs) | ₹19,501 | approved |
| 03 | `04-pitch-deck` | Pitch deck (FarmLoop) | ₹17,063 | approved |
| 04 | `02-dashboard` | Sales spreadsheet clean-up + dashboard | ₹1,951 | approved |
| 05 | `05-chai-ad` | 15-second 3D chai ad (Kesar Leaf) | ₹17,551 | approved |

Total: ₹65,817. The folder numbers are the order the jobs were set up in. The video numbers them in the order they're shown.

## What's in each folder

- `BRIEF.md`: the brief exactly as Claude got it
- `log/round-N.jsonl`: the full Claude Code session (stream-json), and `round-N.meta.json`: start time, model and the final message
- `deliverables/`: what was handed over
- `review/` or `REVIEW-FOR-ARV.md`: what was checked and the verdict
- `TIMELINE.md`: timestamps for each step

Top level: `REVIEWS.md` (all five reviews), `SCOREBOARD.json`, `RUBRIC.md`, `RATES.md`, and `run.mjs`, the script that started each session.

## Notes

- Local folder paths in the logs were changed to `C:\Users\me\...` for privacy. Nothing else in the logs was edited.
- The chai ad's working folder (about 2 GB of rendered frames) is left out. The final ad and its logs are included.
- The briefs, client names and data are fictional. Any match with a real business is a coincidence.
- Claude produced the delivered work, and it has not been checked by a professional in each field. Use it as an example, not as advice.
