# AI Engineering Academy

A self-paced, interactive academy for becoming an AI engineer. It shows the full 23-stage roadmap. **Stage 1: Programming Fundamentals**, **Stage 2: Mathematics & ML Foundations** and **Stage 3: Data Engineering & Processing** have full content; each stage unlocks when the previous one is complete, and later stages show their topic outline until their lessons are written.

## Open it

Double-click **`index.html`** (or drag it into Chrome, Edge, Firefox or Safari). No installation and no server needed.

- **Runnable code:** every Python example with a **▶ Run** button, and every exercise, runs in your browser using [Pyodide](https://pyodide.org) (real CPython compiled to WebAssembly). Pyodide is downloaded from `cdn.jsdelivr.net` the first time you press Run, so that needs an internet connection. Everything else works offline.
- **If your browser blocks local files** (rare), serve the folder instead:
  `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>. A local server is also the most reliable way to run Stages 2 and 3, whose bundles are larger and whose examples load NumPy, SciPy, pandas, scikit-learn, matplotlib (and, in Stage 3, pydantic, BeautifulSoup, lxml and fastparquet) into Pyodide (the first Run of a session takes a little longer while those packages download).
- **What can't run in the browser:** real network requests, threads/processes, subprocesses and pytest itself. Lessons show those examples with their real output, and exercises use fakes (fake HTTP clients and transports, plain-assert test runners). You run the real thing locally in the projects.

## How progress works

| What | Rule |
|---|---|
| Lesson complete | Knowledge check passed with **≥ 80%** *and* all practice exercises completed (auto-checked exercises tick themselves when their tests pass) |
| Module complete | All lessons complete *and* the module exam passed (≥ 80%) |
| Stage 1 complete | All 12 modules + the Stage 1 final exam + all 11 projects signed off against their acceptance criteria |
| Stage 2 unlocks | When Stage 1 is complete |
| Stage 2 complete | All 5 modules + the Stage 2 final exam + all 5 projects signed off |
| Stage 3 complete | All 7 modules + the Stage 3 final exam + all 4 projects signed off |
| Stage N + 1 unlocks | When Stage N is complete |

- Quiz attempts, best scores, every incorrect answer, exercise completion, exam results (with weak concepts) and project milestones are **saved automatically** in your browser's local storage. Your exercise code is saved too.
- **Revision Center**: open mistakes grouped by lesson, a "practise my mistakes" quiz that clears them when answered correctly, weak-concept detection, and quick access to completed lessons.
- **Preview locked stages:** *Settings & Backup → Preview locked stages* lets you open any stage that has content before it unlocks. Progress made while previewing is kept, and the stage unlocks for real once the previous stage is complete. The setting is stored separately (`aiea.preview`) and never changes your progress data.
- **Back up your progress** in *Settings & Backup → Export*. Local storage is per browser: clearing browser data or switching browsers or computers needs an export and import.

## Current content: Level 1 complete

- Learning engine: dashboard, roadmap with stage locking, stage, module and lesson pages, interactive widgets (execution stepper, interactive diagrams, slicing playground, predict-the-output), in-browser Python, quizzes with retries and mistake tracking, module exams with weak-concept reports, Revision Center, projects with milestone, acceptance and review tracking, export/import, light and dark themes, mobile layout.
- **All 12 modules of Level 1: 183 lessons.** Every lesson has the 11-part structure (objectives, prerequisites, concept, internal mechanics, visual, code walkthrough, real-world applications, comparison, common mistakes, three exercises from basic to challenge, and a knowledge check), and every module has an exam with auto-checked coding challenges.

  | Module | Lessons |
  |---|---|
  | 1 Python Fundamentals | 16 |
  | 2 Functions & Program Structure | 17 |
  | 3 Object-Oriented Programming | 19 |
  | 4 Advanced Python Concepts (incl. mypy/Pyright, YAML/CSV/XML, JSONL, SQL with sqlite3) | 21 |
  | 5 Concurrency & Asynchronous Python | 16 |
  | 6 Python Environments, Dependencies & Packaging | 10 |
  | 7 Data Structures & Algorithms | 15 |
  | 8 Git & GitHub | 12 |
  | 9 Operating Systems & Linux Fundamentals | 12 |
  | 10 HTTP, Networking & REST APIs | 19 |
  | 11 Clean Code & Software Engineering Practices | 13 |
  | 12 Software Testing with Python | 13 |

- **Stage 1 final exam**: 40 questions across all modules plus 4 integrative challenges.
- **11 cumulative projects**: a CLI task manager, an OO inventory manager, a concurrent API data collector, a reusable package, a data structures toolkit, a GitHub-managed repository, a terminal-only Linux operation project, an external REST API integration, a clean-code refactoring project, a complete pytest suite, and the final production-style application.
- The audit behind this content, with the full concept coverage matrix, is in [`docs/CURRICULUM-AUDIT.md`](docs/CURRICULUM-AUDIT.md).

## Current content: Level 2 complete

- **All 5 modules of Level 2: 73 lessons**, same 11-part structure, teaching each idea as intuition → formula → NumPy code → where it shows up in AI engineering. Everything is implemented from scratch in NumPy and compared with scikit-learn where relevant.

  | Module | Lessons |
  |---|---|
  | 1 Linear Algebra (vectors, dot products, cosine similarity, matrix multiplication, eigenvalues, PCA/SVD) | 15 |
  | 2 Calculus (derivatives, partial derivatives, the Jacobian, gradients, the chain rule, computational graphs) | 12 |
  | 3 Probability & Statistics (distributions, softmax, Bayes, naive Bayes, mean/variance, MLE, intervals, tests, A/B testing) | 16 |
  | 4 Machine Learning Fundamentals (k-NN, k-means, splits, leakage, CV, bias–variance, regularisation, losses, linear/logistic regression, metrics) | 19 |
  | 5 Deep Learning Fundamentals (neurons, backpropagation, gradient descent, optimisers, activations, vanishing gradients, a network from scratch, debugging) | 11 |

- Five module exams and the **Stage 2 final exam** (40 questions + 4 integrative challenges).
- **5 projects**: a linear algebra toolkit for embeddings, a gradient descent visualiser, a statistical evaluation report, ML from scratch vs scikit-learn, and a neural network from scratch for digit recognition.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-2-AUDIT.md`](docs/STAGE-2-AUDIT.md); the plan is in [`docs/STAGE-2-PLAN.md`](docs/STAGE-2-PLAN.md); the handover for Stages 3–23 is [`docs/HANDOVER-Stages-3-to-23.md`](docs/HANDOVER-Stages-3-to-23.md).

## Current content: Level 3 complete

- **All 7 modules of Level 3: 49 lessons**, same 11-part structure, aimed at turning raw, messy data into trustworthy, documented, ML-ready datasets. Everything runs in the browser, including SQLite, Parquet (via fastparquet), HTML parsing and Pydantic validation.

  | Module | Lessons |
  |---|---|
  | 1 NumPy (dtypes and memory, vectorisation, views and copies, group-wise aggregation, missing values and dates, memory-mapping and chunking) | 6 |
  | 2 pandas (Series and DataFrames, selection, I/O, str/dt accessors, groupby, merges, reshaping, time series and performance) | 8 |
  | 3 Data Cleaning & Transformation (missing data, duplicates and text normalisation, outliers, types and units, scaling, encoding, feature engineering, pipelines) | 8 |
  | 4 Exploratory Data Analysis (profiling, univariate and bivariate analysis, matplotlib, EDA for text and LLM datasets) | 5 |
  | 5 SQL & PostgreSQL (modelling, aggregation, joins, CTEs, window functions, indexes and plans, transactions and upserts, PostgreSQL) | 8 |
  | 6 Data Formats (JSON and JSON Schema, JSONL, CSV edge cases and encodings, XML, Parquet and columnar storage) | 5 |
  | 7 Pipelines, Scraping & Dataset Preparation (idempotent pipelines, Python pipelines, BeautifulSoup, responsible scraping, Pydantic, data contracts, leak-free splits, text datasets for LLMs, data cards and versioning) | 9 |

- Seven module exams and the **Stage 3 final exam** (40 questions + 4 integrative challenges).
- **4 projects**: analysing a real dataset with NumPy and pandas, a cleaning and EDA report, an analytics database in SQLite and PostgreSQL, and an end-to-end dataset pipeline with a data card.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-3-AUDIT.md`](docs/STAGE-3-AUDIT.md); the plan is in [`docs/STAGE-3-PLAN.md`](docs/STAGE-3-PLAN.md); the handover for Stages 4–23 is [`docs/HANDOVER-Stages-4-to-23.md`](docs/HANDOVER-Stages-4-to-23.md).

## Folder layout

```
index.html              the app
app/                    engine (app.js), widgets, Python runner, styles
data/                   compiled content bundles: generated, don't edit by hand
content-src/            the lesson sources: edit these
  curriculum.yaml       roadmap, modules and lesson lists
  projects.yaml         Stage 1 projects (stage defaults to 1)
  projects-stage2.yaml  Stage 2 projects (projects-stageN.yaml for later stages)
  projects-stage3.yaml  Stage 3 projects
  stage1/m01/*.md       one file per lesson, plus exam.md (m01 … m12)
  stage1/final-exam.md  the Stage 1 final exam
  stage2/s02-m01/*.md   Stage 2 lessons (s02-m01 … s02-m05), each module with exam.md
  stage2/final-exam.md  the Stage 2 final exam (id stage2-final)
  stage3/s03-m01/*.md   Stage 3 lessons (s03-m01 … s03-m07), each module with exam.md
  stage3/final-exam.md  the Stage 3 final exam (id stage3-final)
docs/                   audits, plans, coverage matrices and the handover
tools/build.py          compiles content-src → data (data/curriculum.js, data/stageN/*.js)
tools/verify_content.py runs every code example and checks every exercise (solution passes, bare starter fails)
tools/check_exam.py     checks exam challenges against a private solutions file (never shipped)
tools/check_predicts.py re-runs predict widgets/questions and compares with the marked answer (Stage 2+)
```

## Editing or adding content

Requirements: `pip install markdown pygments pyyaml` to build. To verify everything: also `pydantic httpx` (Stage 1) and `numpy scipy pandas scikit-learn matplotlib sympy` (Stage 2), plus `beautifulsoup4 lxml jsonschema fastparquet` (Stage 3). Pin versions close to Pyodide 0.26.4's (numpy 1.26.4, pandas 2.2.0, pydantic 2.7) so local results match the browser. A virtual environment is recommended:

```bash
python3 -m venv .venv && .venv/bin/pip install markdown pygments pyyaml pydantic httpx numpy scipy pandas scikit-learn matplotlib sympy beautifulsoup4 lxml jsonschema fastparquet
```

```bash
python3 tools/build.py                         # rebuild data/ after editing content-src/
python3 tools/verify_content.py                # run all examples and test all reference solutions
python3 tools/verify_content.py m10-l15        # or just some lessons
python3 tools/verify_content.py s02-m05-l10    # Stage 2 ids are prefixed with the stage
python3 tools/check_exam.py content-src/stage2/s02-m05/exam.md /private/path/s02-m05.py   # SOLS = {"c1": "code", ...}
python3 tools/check_predicts.py content-src/stage2
```

### Lesson source format

A lesson is a Markdown file split by `@@` directives:

```
@@meta
id: m01-l02
title: Variables and Assignment
minutes: 45
covers: "Topic 3"

@@section objectives        (also: prerequisites, concept, mechanics, visual,
...markdown...               code, compare, realworld, mistakes, exercises)

@@widget stepper            (also: flow, slicer, predict; YAML config)
...yaml...
@@endwidget

@@exercise e1 level=basic title="Trace the bindings"      (level: basic | practical | challenge)
...prompt markdown...
@@starter
...starter code...
@@hint
...one hint per @@hint...
@@solution
...markdown with code...
@@check
...python asserts run after the learner's code...

@@quiz q1 type=predict      (mc | predict | debug | scenario | code | input)
...prompt markdown...
@@options
- wrong option
+ correct option
@@explain
...explanation...
@@accept                    (input questions only: one accepted answer per line)
```

Code fences tagged ```` ```python ```` get Run/Edit buttons; add `norun` for fragments that aren't meant to run (or that need the network, threads or processes). Lines starting with `@@` are directives, so never start a line with `@@` outside a code fence (for example in diff output inside a check). In `exam.md` and `final-exam.md`, tag questions and challenges with `lesson=m01-l05` so wrong answers map to lessons to revise. Callouts: `:::tip`, `:::warn`, `:::info`, `:::key`, `:::deep` … `:::`.
