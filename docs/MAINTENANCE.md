# Maintenance: the academy after Stage 23

_Written 26 December 2026. All 23 stages are finished; this replaces the handovers, which stay as history. Rules and recipes in detail: [`HANDOVER-Stage-23.md`](HANDOVER-Stage-23.md), Sections 1 to 6._

## 1. What exists

23 stages, 840 lessons, 90 projects. Sources in `content-src/`, generated bundles in `data/`, the app in `app/`. Private exam solutions, references and backups in `/Users/rihambichara/Documents/aieng-private/`: **never copy them into the site.**

## 2. What ages, and when to look at it

Do the first two rows even if there's no time for the rest: there, an outdated statement could cost somebody money or a right.

| When | What | Where |
|---|---|---|
| **Every 3 months, and before relying on it** | Saudi labour rules, Tamheer, certificates, telephone number, Jadarat and Qiwa, quotas | boxes "In Saudi Arabia": `s23-m05-l05`, `s23-m05-l06` (with rules and numbers); `s23-m01-l01` to `l04`, `s23-m03-l01`, `s23-m04-l06` (habits, wording); quiz q5 in `s23-m05-l06` |
| **Every 3 months** | fraud patterns, places to report | `s23-m05-l06` |
| **Every 6 months** | API parameters, model names, prices, limits | Stage 7; Stage 8; `s16-m05-l05`, `s18-m04-l01`, `s19-m04-l01` |
| **Every 6 months** | agent and orchestration frameworks, MCP | Stages 11 and 12, especially `s12-m04-l04` |
| **Every 6 months** | inference engines, formats, vector databases | `s16-m03-l03`, `l04`, `s16-m04-l01`, `l05`, `l06`; `s09-m04-l02`, `l05`, `l07` |
| **Every 6 months** | laws on AI and data | `s20-m05-l01`; Stage 22, projects with recordings or users |
| **Once a year** | statistics on advertisements, projects' rules on AI help | `s23-m01-l04`, `s23-m05-l01`, `s23-m05-l02` |
| **Once a year** | cloud, CI, containers, libraries for fine-tuning | Stages 13, 17 (`s17-m01-l04`, `s17-m02-l06`, `s17-m04-l04`), 18, 19 |
| **Once a year** | licences of data and models | `STAGE-22-AUDIT.md`, table of facts |
| **When something breaks** | version of Pyodide in `app/runner.js` | then run the browser check for all stages |
| Hardly ever | mathematics, foundations, algorithms, SQL | Stages 1 to 4, large parts of 5, 6, 10, 15, 21 |

The places named were found by a search for "as of" and "checked" with a date in 2026. Older dates or facts without a date aren't in it, so the plan of a stage (its table of sources) is the second place to look.

## 3. Open points

**Facts that couldn't be confirmed**

- A localisation quota for software or AI roles in Saudi Arabia: nothing found. An annex by the ministry from 2021 on the ICT sector exists, but couldn't be read.
- Quotas for engineering professions, and Kollona Amn as the place to report fraud: press reports only.
- Rights under the Saudi data protection law in detail: secondary sources only.

**Things nobody has tried yet**

- None of the 13 projects of Stage 22 and none of the 3 of Stage 23 has been carried out completely.
- The Arabic passages in Stage 23 haven't been read by an editor.
- Times per lesson and project are estimates.

## 4. How to change something

1. **Back up first** (not a git repository):
   `tar czf ../aieng-private/backups/aieng-main-DATE.tgz --exclude .venv .`
2. Edit the source in `content-src/`, never in `data/`.
3. Check the lesson: `.venv/bin/python tools/verify_content.py s23-m05-l06`, then `.venv/bin/python tools/check_predicts.py content-src/stage23/s23-m05`.
4. For an exam: `.venv/bin/python tools/check_exam.py <exam.md> <private solutions>`.
5. Build: `.venv/bin/python tools/build.py` must say **0 errors**.
6. Look at the page in the browser. For more than one lesson: the browser check in `aieng-private/tools/` (`browser_server.py N`).
7. Change the date next to the fact, and the audit of the stage.

**Never change IDs** (`m01-l01`, `s23-m05-l06`, `s22-p3`, `stage23-final`, exercise and quiz numbers). Progress in the browser hangs on them.

## 5. Check that nothing has changed by accident

`diff -rq` against the last backup should only show the files you meant to change. If more differ, the Markdown library in `.venv` is probably another version: restore and look before building again.
