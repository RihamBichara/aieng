# AI Engineering Academy

A self-paced, interactive academy for becoming an AI engineer. It shows the full 9-stage roadmap; **Stage 1: Programming & Software Engineering Foundations** is the current stage, and the later stages stay locked until Stage 1's completion requirements are met.

## Open it

Double-click **`index.html`** (or drag it into Chrome, Edge, Firefox or Safari). No installation and no server needed.

- **Runnable code:** every Python example with a **▶ Run** button, and every exercise, runs in your browser using [Pyodide](https://pyodide.org) (real CPython compiled to WebAssembly). Pyodide is downloaded from `cdn.jsdelivr.net` the first time you press Run, so that needs an internet connection. Everything else works offline.
- **If your browser blocks local files** (rare), serve the folder instead:
  `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>.
- **What can't run in the browser:** real network requests, threads/processes, subprocesses and pytest itself. Lessons show those examples with their real output, and exercises use fakes (fake HTTP clients and transports, plain-assert test runners). You run the real thing locally in the projects.

## How progress works

| What | Rule |
|---|---|
| Lesson complete | Knowledge check passed with **≥ 80%** *and* all practice exercises completed (auto-checked exercises tick themselves when their tests pass) |
| Module complete | All lessons complete *and* the module exam passed (≥ 80%) |
| Stage 1 complete | All 12 modules + the Stage 1 final exam + all 11 projects signed off against their acceptance criteria |
| Stage 2 unlocks | When Stage 1 is complete |

- Quiz attempts, best scores, every incorrect answer, exercise completion, exam results (with weak concepts) and project milestones are **saved automatically** in your browser's local storage. Your exercise code is saved too.
- **Revision Center**: open mistakes grouped by lesson, a "practise my mistakes" quiz that clears them when answered correctly, weak-concept detection, and quick access to completed lessons.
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

## Folder layout

```
index.html              the app
app/                    engine (app.js), widgets, Python runner, styles
data/                   compiled content bundles: generated, don't edit by hand
content-src/            the lesson sources: edit these
  curriculum.yaml       roadmap, modules and lesson lists
  projects.yaml         the cumulative projects
  stage1/m01/*.md       one file per lesson, plus exam.md (m01 … m12)
  stage1/final-exam.md  the Stage 1 final exam
docs/                   curriculum audit and coverage matrix
tools/build.py          compiles content-src → data
tools/verify_content.py runs every code example and checks every exercise solution
```

## Editing or adding content

Requirements: `pip install markdown pygments pyyaml` (add `pydantic` and `httpx` to run every example with `verify_content.py`)

```bash
python3 tools/build.py                         # rebuild data/ after editing content-src/
python3 tools/verify_content.py                # run all examples and test all reference solutions
python3 tools/verify_content.py m10-l15        # or just some lessons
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
