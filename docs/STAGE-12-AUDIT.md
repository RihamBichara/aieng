# Stage 12 audit: AI Frameworks & Orchestration

_Written 23 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 24 in 5 modules | written, verified locally and in the browser |
| Exercises | 72 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 144 (6 per lesson) | exactly one correct option each |
| Widgets | 48 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 48 | all run locally **and in Pyodide** |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage12-final` | 40 questions (8 per module, all 24 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s12-p1`, `s12-p2`, `s12-final`) | in `content-src/projects-stage12.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage12` is 1.9 MB |
| Engine and Stages 1–11 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 12. Of the existing files, only `curriculum.yaml`, the generated `data/curriculum.js` and `README.md` changed |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s12-m01 LangChain & LangGraph | 5 | 21.9 | 15 | 30 | 21 + 3 | 4.7 h |
| s12-m02 LlamaIndex & Haystack | 5 | 21.0 | 15 | 30 | 21 + 3 | 4.5 h |
| s12-m03 Semantic Kernel, Pydantic AI & DSPy | 5 | 23.2 | 15 | 30 | 21 + 3 | 4.7 h |
| s12-m04 CrewAI & AutoGen | 4 | 24.0 | 12 | 24 | 21 + 3 | 3.8 h |
| s12-m05 Orchestration & Choice | 5 | 23.6 | 15 | 30 | 21 + 3 | 4.6 h |
| **Total** | **24** | range 20.0–26.0 | 72 | 144 | 105 + 15 | ≈ 22.2 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 24 lessons | **120 items, 0 raised or failed** |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges); all 19 bare starters fail |
| `check_predicts.py content-src/stage12` | **82 predict items, 0 problems, 0 need a human look** |
| Stage 11 regression | 153 items, 0 failed (its exams and predicts were also re-run earlier the same day: 0 problems) |
| `structure.py stage12` | **0 errors**; quiz answer positions 53 / 74 / 79 / 83 |
| Own ID check | 216 lesson-ID mentions (counted once per file): all exist |
| Browser harness | **120 jobs (48 examples, 72 exercises), 0 failed, 0 starters pass**; 19 of 19 exam challenges pass, their starters fail; Python 3.12.1 on `emscripten`; a mismatched solution is rejected |
| Page pass | 45 pages opened by script (all Stage 12 lessons, topics, exams, projects, the final exam, the dashboard and the unwritten Stage 13): no raw markup, no sideways overflow, no script errors. The stage page, two lessons (one with Run) and the final exam were also looked at |

After the harness, a section on agent SDKs was added to `s12-m01-l02` (prose and a table, no change to runnable code). The lesson was checked again locally, and
the site was rebuilt before the page pass.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage12/` and aren't shipped. Browser storage was
empty before testing and is empty again; the local servers were stopped.

### Library snippets (`norun`)

The complete snippets ran without errors in Python 3.11 virtualenvs, with fake models or a local stand-in server. Versions are in `STAGE-12-PLAN.md`.
Short fragments in the explanations (a class without its imports) can't run alone, and were read instead. **Not executed:** the
Airflow snippet in `s12-m05-l01`, because Airflow wasn't installed.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| LangChain | m01-l01, l02 | f1–f4 | p1 |
| LangGraph | m01-l03–l05 | f5–f8, c1 | p1 |
| LlamaIndex | m02-l01–l03 | f9–f13 | p1 |
| Haystack | m02-l04, l05 | f14–f16 | p1 |
| Semantic Kernel | m03-l01 | f17, f18 | – |
| Pydantic AI | m03-l02, l03 | f19–f21, c2 | p1 |
| DSPy | m03-l04, l05 | f22–f24 | – |
| CrewAI | m04-l01, l02 | f25–f28, c1 | – |
| AutoGen | m04-l03, l04 | f29–f32 | – |
| Workflow Orchestration | m05-l01, l02 | f33–f36 | p2 |
| Framework Selection & Tradeoffs | m05-l03–l05 | f37–f40, c3, c4 | p1, final |

The four final challenges combine modules: a crew turned into a graph with supersteps, typed facts proven by their sources, a gradual switch
from one adapter to another, and the limits on requests and time of nested framework parts.

## Promises honoured (handover Section 7.3)

- **From Stage 7:** ready-made gateways and what frameworks do about retries (`s12-m05-l03`).
- **From Stage 8:** template classes (`s12-m01-l01`), programs that improve prompts (`s12-m03-l05`).
- **From Stage 11:** reducers per field (`s12-m01-l03`), LangGraph as state, nodes, edges, supersteps and checkpoints (`s12-m01-l03`, `l04`),
  handoffs as building blocks (`s12-m01-l03`, `s12-m04-l03`), runner, session, hooks and tools in agent SDKs (`s12-m01-l02`).

New promises made by Stage 12 are listed in `HANDOVER-Stages-13-to-23.md`, Section 7.3.

## Issues found and fixed

- **The promise about agent SDKs** was covered only by a passing remark. A comparison, tested with the OpenAI Agents SDK, was added.
- **Expected values worked out by hand** were wrong in four checks. Each was derived again before the check was changed.
- **One loose assert** in the final exam's challenge 2 (`… or …`) now demands one exact result.
- **A CrewAI example was rejected by the real library** (a method listening to a label with its own name). It was renamed, and the lesson mentions the rule.
- **An example that didn't show its point** in `s12-m05-l05` was changed.

## Not verified / known limits

- No real provider and no real language model was used. Models are scripts or simulations. Counts of requests and prompt sizes are real
  measurements of the libraries in the versions above, and will change with updates.
- The Airflow snippet wasn't run.
- Not confirmed: that AG2 continues the 0.2 line of AutoGen, that AutoGen's distributed runtime is still labelled experimental, and that
  Haystack's telemetry is on by default (only the switch was seen).
- Whether AutoGen's repository is archived was seen only in a search summary.
- Projects are specifications with acceptance criteria, reviewed by a person.
