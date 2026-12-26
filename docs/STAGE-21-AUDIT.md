# Stage 21 audit: AI System Design & Architecture

_Written 26 December 2026. All numbers come from tool runs on that day._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson): 79 with an automatic check, 5 with a rubric | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 56 | all run locally **and in Pyodide** |
| Snippets for your own computer (`norun`) | 28 (one per lesson) | run with the real packages, all return code 0 |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage21-final` | 40 questions (all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s21-p1`, `s21-p2`, `s21-final`) | in `content-src/projects-stage21.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage21` is 2.2 MB |
| Engine and Stages 1–20 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 21, except `curriculum.yaml`, `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s21-m01 From a Wish to a Design | 6 | 21.8 | 18 | 36 | 21 + 3 | 6.4 h |
| s21-m02 Many Models, Many Customers | 6 | 22.6 | 18 | 36 | 21 + 3 | 6.4 h |
| s21-m03 Data and Work, Spread Out | 6 | 22.5 | 18 | 36 | 21 + 3 | 6.5 h |
| s21-m04 Cheaper, Faster, Bigger | 6 | 20.6 | 18 | 36 | 21 + 3 | 6.3 h |
| s21-m05 Reliable, and Decided with Reasons | 4 | 22.1 | 12 | 24 | 21 + 3 | 4.3 h |
| **Total** | **28** | range 19.1–25.8 | 84 | 168 | 105 + 15 | ≈ 30 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **135 items, 0 raised or failed**, in Python 3.9 (`.venv`) and 3.11 (56 examples + 79 exercises) |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| `check_predicts.py` on all files of the stage | **83 predict items, 0 problems, 0 need a human look** |
| `norun.py` | 28 snippets, all return code 0; those for PostgreSQL ran against a real local server |
| Regression | Stage 20: 141 items, 0 failed; 19 exam challenges, 0 problems |
| `structure.py stage21` | 0 errors; answer positions 59 / 73 / 93 / 88 |
| `cited_ids.py 21` and a list of all references within the stage | every ID exists, titles compared with the text around them |
| Browser harness | **154 jobs, 0 failed, 0 starters pass** (135 lesson items, 19 exam challenges); a mismatched solution is rejected; 5 rubric exercises are skipped and counted |
| Rubric exercise in the browser | tried in `s21-m05-l04`: all 12 items ticked → "Completed", and the ticks are still there after a reload |
| Page pass, 1024 pixels wide | 59 pages (all of Stage 21, plus the dashboard, Revision Center, settings, Stages 20 and 22 and one Stage 20 lesson), 59 different titles: no raw markup, no overflow, no script errors |
| Page pass, 375 pixels wide | the same 59 pages: none wider than the screen |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage21/` and aren't shipped. Browser storage was empty before testing and is empty again; both servers and the scratch database were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| Designing Scalable AI Applications | m01-l01, l02 | f1–f3 | p1, final |
| RAG System Design | m01-l03, l04 | f4–f6 | p1 |
| Agent System Design | m01-l05, l06 | f7, f8 | p1, final |
| Model Routing Architecture | m02-l01, l02 | f9, f10 | final |
| Multi-Tenant AI Systems | m02-l03, l04 | f11–f13, c1 | p1, final |
| Caching Strategies | m02-l05, l06 | f14–f16 | p1 |
| Database & Vector Storage Design | m03-l01, l02 | f17, f18, c1 | p2 |
| Distributed Task Processing | m03-l03, l04 | f19–f21, c2 | p2 |
| Fault Tolerance & Retries | m03-l05, l06 | f22–f24, c3 | p2 |
| Cost Optimization | m04-l01, l02 | f25–f27, c4 | p1, final |
| Latency Optimization | m04-l03, l04 | f28–f30, c3, c4 | p2 |
| Horizontal Scaling | m04-l05, l06 | f31, f32 | p2 |
| Reliability & Availability | m05-l01, l02 | f33–f36, c3, c4 | final |
| AI Tradeoff Analysis | m05-l03, l04 | f37–f40, c4 | p1, final |

## Promises honoured

- **From Stage 2** (`s02-m01-l07`): a semantic cache returns a stored answer for a similar prompt → `s21-m02-l06`, with the harm it can do.
- **From Stage 17** (`s17-m05-l03`): what changes with a hundred times the load → `s21-m01-l02`.
- **From the plans of Stages 17 to 20:** designing whole platforms → `s21-m01-l06`, `s21-m05-l04`, and the projects.
- **From Stages 4 and 5:** formulas for parameters, the KV cache and memory → `s21-m01-l01`, `s21-m04-l02`.

**New promises:** none in the lessons.

## A decision taken as the handover foresaw

Whether self-assessed rubric exercises are acceptable was an open question (handover, Section 8.1, no. 2). Section 7 of the same document plans Stage 21 "with rubric exercises and calculators", so **five** exercises use a rubric: the last one of each module, a design on paper with a model answer. The other 79 are checked automatically.

## Facts checked on the web (26 December 2026)

| Fact | Source |
|---|---|
| Prompt cache: writing 1.25 × or 2 ×, reading 0.1 ×; batch 50% off | [Anthropic, pricing](https://platform.claude.com/docs/en/about-claude/pricing) (search extract) |
| Iterative index scans since pgvector 0.8.0, 20,000 tuples by default | [PostgreSQL news](https://www.postgresql.org/about/news/pgvector-0.8.0-released-2952/) |
| Shuffle sharding | [Amazon Builders' Library](https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/) |
| Static stability | [Amazon Builders' Library](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) |
| Metastable failures: 22 cases from 11 organisations, at least 4 of 15 large AWS outages | [OSDI 2022](https://www.usenix.org/conference/osdi22/presentation/huang-lexiang) |
| Agents use about 4 ×, several agents about 15 × the tokens of a chat | [Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system) (secondary extracts) |
| 99.9% availability is contractual only for certain offers | [OpenAI Scale Tier](https://openai.com/api-scale-tier/) (search extract) |
| Status pages with values between 99% and 99.9% for some 90-day periods | providers' status pages (search extracts) |

## Issues found and fixed

- **More than ten wrong expected values** in checks, calculated by hand. Each was derived again before it was changed; the solutions were right.
- **Sentences that didn't match the output** were rewritten, for example the shares of popular questions (`s21-m02-l05`) and the cascade (`s21-m04-l02`).
- **An idea that didn't pay off:** in `s21-m02-l06`, no threshold makes the semantic cache worthwhile with the lesson's costs. The text now says exactly that.
- **Bad designs shown as Python** would have been counted as snippets to run. They're plain text now.
- **Six wrong lesson references,** found by comparing titles. Two of them (expected value, Bayes) were only noticed in Module 5.
- **Two loose checks** (`a or b`) in the exams of Module 3 and the final exam were replaced by one exact result.
- **The first full run had checked nothing:** `verify_content.py` got file paths instead of IDs and reported "0 items, 0 failed". The item count showed it, and the run was repeated.

## Not verified / known limits

- **All prices, loads and failure rates in the lessons are invented,** and labelled so. They show how to calculate, not what something costs.
- **The simulations are simplified** (independent failures, fixed service times), with rules stated in the lessons.
- **Nothing was measured on a real distributed system or a real provider.** The snippets use a local PostgreSQL, imitated Redis and simulated services.
- **Rubric exercises can't be checked by a program.** The learner assesses the work, with a model answer to compare.
- **Several facts come from search extracts,** as marked above, not from the full pages.
- **`s21-m05-l04` is longer than planned** (25.8 KB).
- Projects are specifications with acceptance criteria, reviewed by a person.
