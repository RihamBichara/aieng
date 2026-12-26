# Stage 19 audit: Cloud & DevOps

_Written 26 December 2026. All numbers come from tool runs on that day._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 56 | all run locally **and in Pyodide** |
| Tool snippets (`norun`) | 28 (one per lesson) | all run or checked by a real tool, return code 0, without accounts |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage19-final` | 40 questions (all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s19-p1`, `s19-p2`, `s19-final`) | in `content-src/projects-stage19.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage19` is 2.0 MB |
| Engine and Stages 1–18 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 19, except `curriculum.yaml` (only additions), `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s19-m01 Renting Computers and Storage | 6 | 20.3 | 18 | 36 | 21 + 3 | 5.5 h |
| s19-m02 Managed Services on Three Clouds | 5 | 20.3 | 15 | 30 | 21 + 3 | 4.6 h |
| s19-m03 Containers and Kubernetes | 6 | 20.4 | 18 | 36 | 21 + 3 | 5.8 h |
| s19-m04 Infrastructure as Text | 6 | 21.5 | 18 | 36 | 21 + 3 | 5.6 h |
| s19-m05 GPUs, Load and Failure | 5 | 20.5 | 15 | 30 | 21 + 3 | 4.8 h |
| **Total** | **28** | range 18.6–23.3 | 84 | 168 | 105 + 15 | ≈ 26 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **140 items, 0 raised or failed**, in Python 3.9 (`.venv`) and 3.11, with the same output |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges), Python 3.9 and 3.11 |
| `check_predicts.py content-src/stage19` | **87 predict items, 0 problems, 0 need a human look** |
| `norun.py` (13 Python snippets) and `norun_files.py` (15 files) | 28 snippets, all return code 0 |
| Regression | Stage 18: 140 items, 0 failed |
| `structure.py stage19` | 0 errors; answer positions 63 / 75 / 91 / 84 |
| `cited_ids.py 19` and a list of all references within the stage | every ID exists, every title compared with its reason (see below) |
| Browser harness | **159 jobs, 0 failed, 0 starters pass** (140 lesson items, 19 exam challenges); a mismatched solution is rejected; no job over 3 seconds. Modules 2 and 4 and the final exam ran again after the last text change |
| Page pass, 1280 pixels wide | 362 addresses (55 pages plus links to each lesson section): no raw markup, no overflow, no script errors |
| Page pass, 375 pixels wide | 39 pages (lessons, exams, stage, projects, final exam): none wider than the screen |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage19/` and aren't shipped. Browser storage was empty before testing and is empty again; servers were stopped, test images removed.

## What the tool snippets were checked with

| Lessons | Check | Proves |
|---|---|---|
| m01, m02, m05-l01, m05-l05 | executed; AWS calls against `moto`, an imitation in memory | the calls are right; not how the real service behaves |
| m03-l01 | `docker build --check`; variants really built on `python:3.13-slim` | sizes and layers in the text are measured |
| m03-l02 | `docker compose config`; signals and exit codes tried in containers | the values in the text are measured |
| m03-l03 to l06, m04-l03, m05-l02 to l04 | `kubeconform` with schemas | the files are valid; **not** run in a cluster |
| m04-l01, l02, l04 | `actionlint` | the workflows are valid; not executed |
| m04-l05, l06 | OpenTofu: formatted and validated; plan, `moved`, lock, stale plan and lost state tried out locally | messages in the text are real |

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| S3 | m01-l01, l02 | f1–f3, c1 | final |
| EC2 | m01-l03, l04 | f4, f5 | final |
| Lambda | m01-l05, l06 | f6–f8 | none |
| ECS & EKS | m02-l01 | f9, f10 | none |
| SageMaker Basics | m02-l02 | f11, f12 | none |
| Google Cloud & Vertex AI | m02-l03, l04 | f13–f15 | none |
| Microsoft Azure AI | m02-l05 | f16 | none |
| Docker | m03-l01, l02 | f17, f18 | p1, p2 |
| Kubernetes | m03-l03 to l06 | f19–f24, c2 | p1 |
| GitHub Actions | m04-l01, l02 | f25–f27 | p2 |
| CI/CD Pipelines | m04-l03, l04 | f28, f29, c3 | p2 |
| Terraform | m04-l05, l06 | f30–f32 | p2, final |
| GPU Cloud Infrastructure | m05-l01, l02 | f33–f35 | final |
| Deployment & Scaling | m05-l03 to l05 | f36–f40, c4 | final |

## Promises honoured

- **From Stage 5:** object stores and checkpoints (`s19-m01-l01`, `s19-m05-l02`), MFU, memory and bandwidth when choosing a GPU (`s19-m05-l01`), training on several GPUs in a cluster (`s19-m03-l04`), Accelerate on machines that vanish (`s19-m05-l02`).
- **From Stage 9:** consistency across copies (`s19-m05-l05`).
- **From Stage 13:** pre-emptible GPUs (`s19-m01-l04`, `s19-m05-l02`).
- **From Stage 16:** renting GPUs and scaling automatically (`s19-m05-l01`, `l03`, `l04`).

**New promises:** none in the lessons.

## Issues found and fixed

- **Eight wrong references within the stage** (for example "roles" pointing to the EC2 lesson). They were written from memory while modules 3 to 5 were in progress. `cited_ids.py` leaves out references inside the same stage, so only a list made by hand showed them.
- **Four wrong references to earlier stages**, corrected or dropped.
- **Two lessons too wide for a phone** (`s19-m02-l05`, `s19-m04-l02`): long inline code can't wrap. The usual overflow test missed them, because the phone view grows along with the page; `innerWidth` has to be compared with 375.
- **Expected values** in about eight checks were wrong; each was derived again before it was changed.
- **Loose asserts** (`or`, `if False`) were replaced by exact results.
- **Two rules in the final exam** were rewritten because they were unclear, before the solutions were written.

## Not verified / known limits

- **No cloud account was used and nothing was rented.** Prices, limits and quotas come from the sources in `STAGE-19-PLAN.md`; GPU prices come from comparison sites, not official price lists.
- **Kubernetes files never ran in a cluster**, workflows never ran at GitHub.
- **Terraform** was tried with OpenTofu 1.13.13, not with HashiCorp's program.
- **Traffic, failures and start times are simulated,** with rules stated in the lessons.
- **Lambda, ECS, SageMaker, Google Cloud and Azure** aren't required by a project, only by exercises and exams, because they would need an account.
- **Two Stage 18 pages** (`#/exam/s18-m02`, `#/final-exam/18`) are 15 pixels too wide on a phone because of a long lesson title. Not changed.
- Projects are specifications with acceptance criteria, reviewed by a person.
