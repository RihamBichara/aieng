# Stage 18 audit: MLOps & LLMOps

_Written 26 December 2026. Numbers come from tool runs on 25 and 26 December 2026._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 56 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 28 (one per lesson) | all executed locally, return code 0, without accounts |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage18-final` | 40 questions (all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s18-p1`, `s18-p2`, `s18-final`) | in `content-src/projects-stage18.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage18` is 2.3 MB |
| Engine and Stages 1–17 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 18, except `curriculum.yaml` (only additions), `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s18-m01 Runs You Can Trust | 6 | 21.1 | 18 | 36 | 21 + 3 | 5.5 h |
| s18-m02 Tools for Runs and Traces | 5 | 23.1 | 15 | 30 | 21 + 3 | 4.9 h |
| s18-m03 Versions of Everything | 6 | 23.1 | 18 | 36 | 21 + 3 | 5.5 h |
| s18-m04 Seeing What Happens | 6 | 22.0 | 18 | 36 | 21 + 3 | 5.8 h |
| s18-m05 Changes Without Fear | 5 | 24.1 | 15 | 30 | 21 + 3 | 4.9 h |
| **Total** | **28** | range 19.2–26.0 | 84 | 168 | 105 + 15 | ≈ 27 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **140 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges), in Python 3.9 and 3.11 |
| `check_predicts.py content-src/stage18` | **84 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 28 lessons | 28 snippets, all return code 0 |
| Regression | Stage 17: 140 items, 0 failed; 5 module exams and the final exam, 0 problems |
| `structure.py stage18` | no real errors (one false alarm: a quiz snippet that contains `print`); quiz answer positions 50 / 84 / 99 / 80 |
| Own ID check | every cited lesson exists, and each title was compared with the reason for citing it (two were wrong, see below) |
| Browser harness | **159 jobs, 0 failed, 0 starters pass**: 140 lesson items and 19 exam challenges; a mismatched solution is rejected. Four lesson examples took 3–6 seconds while three tabs ran side by side (limit: 8) |
| Page pass | 56 pages opened by script (all lessons, topics, exams, projects, the final exam, Stage 17, the unwritten Stage 19, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run) and the final exam were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage18/` and aren't shipped. Browser storage was empty before testing and is empty again; the local servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| ML & LLM Lifecycle Management | m01-l01, l02 | f1–f3 | final |
| Experiment Tracking | m01-l03, l04 | f4, f5 | p1 |
| MLflow | m01-l05, l06 | f6–f8 | p1 |
| Weights & Biases | m02-l01, l02 | f9–f11 | p1 (search) |
| Langfuse | m02-l03, l04 | f12–f14 | p2 (traces) |
| LangSmith | m02-l05 | f15, f16 | none |
| Prompt Versioning | m03-l01, l02 | f17–f19, c1, c3 | final |
| Model Versioning | m03-l03, l04 | f20–f22, c1, c3 | p1, final |
| Data Versioning (DVC) | m03-l05, l06 | f23, f24, c1 | p1 |
| Tracing & Observability | m04-l01, l02 | f25–f28, c2 | p2 |
| Cost Monitoring | m04-l03, l04 | f29, f30, c2 | p2 |
| Model Monitoring | m04-l05, l06 | f31, f32, c4 | p2 |
| CI/CD for AI Applications | m05-l01, l02 | f33–f36, c3 | final |
| Automated Evaluation Pipelines | m05-l03 to l05 | f37–f40, c3, c4 | final |

## Promises honoured

- **From Stage 2:** drift of inputs (`s18-m04-l05`).
- **From Stage 3:** the same features in training and use, as of a point in time (`s18-m01-l02`); preprocessing packed with the model (`s18-m01-l06`); pipelines (`s18-m03-l06`); dashboards, percentiles, logs and costs (`s18-m04-l01` to `l04`); versions of data (`s18-m03-l05`); registries (`s18-m03-l03`).
- **From Stages 4 and 5:** curves, gradient norm and `report_to` (`s18-m01-l03`, `l05`, `s18-m02-l01`); updating a model regularly (`s18-m05-l05`); which checkpoint is in operation (`s18-m03-l03`).
- **From Stage 7:** traces without keys, one trace per round of an agent (`s18-m02-l03`, `s18-m04-l01`).
- **From Stages 11 and 12:** traces in operation (`s18-m04-l01`), repetitions as an early sign (`s18-m04-l02`).
- **From Stage 13:** run records as a system (`s18-m01-l03`), registries (`s18-m03-l03`), automatic retraining (`s18-m05-l05`).
- **From Stage 16:** an engine's metrics and alarms (`s18-m04-l02`).

**New promises** to later stages: what records laws ask for (`s18-m01-l01`), storage time, access and deletion for traces (`s18-m02-l03`) → Stage 20.

## Issues found and fixed

- **Wrong references:** two pointers to Stage 1 led to "The GIL" and "asyncio" instead of the Git lessons, and one named Stage 9 for agents. No tool noticed; the printed titles did.
- **Expected values** in about ten checks were wrong. Each was derived again before it was changed.
- **Demos that didn't show their point:** a classifier for a new topic (`s18-m04-l05`) and the spiral of a filter that trains itself (`s18-m05-l05`) were rewritten.
- **A claim about chance:** "20 groups at 5% each" is a false alarm in nearly two out of three runs, not in one (`s18-m05-l03`).
- **Two lessons over the size limit** were shortened.
- **A Dockerfile that couldn't be built** (`s18-m05-l02`, found on 26 December 2026 with Docker 29.10.2, after the first version of this audit): comments stood behind the commands, which Docker doesn't allow. They now have lines of their own. The lesson passed `verify_content.py` and `check_predicts.py` again, and the site was rebuilt; the browser run wasn't repeated, since only text changed.

## Not verified / known limits

- **No account and no cloud service** was used. Weights & Biases ran offline; Langfuse and LangSmith ran with transports in memory, not against their servers.
- **The Dockerfile in `s18-m05-l02` was only partly tested:** its layout builds on an empty base image. The real base image (`python:3.13-slim`) wasn't downloaded, so installing libraries, starting as user 1000, reuse of layers and a deleted key in an earlier layer weren't tried.
- **GitHub Actions workflows weren't executed** (no repository). They follow the official documentation as read on 25 December 2026.
- **Not confirmed:** third-party reports that newer versions of `actions/checkout` refuse foreign code by default.
- **Costs, traffic and user behaviour are simulated,** with rules stated in the lessons.
- **LangSmith** isn't required by a project, only by exercises and exams.
- Projects are specifications with acceptance criteria, reviewed by a person.
