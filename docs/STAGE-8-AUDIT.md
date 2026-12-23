# Stage 8 audit: Prompt & Context Engineering

_Written 22 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 29 in 5 modules | written, verified locally and in the browser |
| Exercises | 87 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 174 (6 per lesson) | exactly one correct option each |
| Widgets | 58 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 87 | all run without errors locally **and in Pyodide** |
| `norun` code | 8 snippets (6 with the Anthropic SDK, 2 with Jinja2) | executed; one fails on purpose (see below) |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage8-final` | 40 questions (8 per module, all 29 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s08-p1`, `s08-p2`, `s08-final`) | in `content-src/projects-stage8.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage8` is 2.0 MB |
| Engine and Stages 1–7 | `app/`, `index.html`, `tools/`, `content-src/stage1…7`, `data/stage1…7` | **identical** to the state before Stage 8 |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s08-m01 Instructions, Examples & Reasoning | 6 | 18.7 | 18 | 36 | 21 + 3 | 5.2 h |
| s08-m02 Structured Prompts & Templates | 5 | 20.1 | 15 | 30 | 21 + 3 | 4.2 h |
| s08-m03 Managing the Context Window | 7 | 20.6 | 21 | 42 | 21 + 3 | 6.1 h |
| s08-m04 Prompt Versions & Injection Defense | 5 | 19.8 | 15 | 30 | 21 + 3 | 4.5 h |
| s08-m05 Context Engineering & Prompt Evaluation | 6 | 19.8 | 18 | 36 | 21 + 3 | 5.4 h |
| **Total** | **29** | range 18.0–22.4 | 87 | 174 | 105 + 15 | ≈ 25.4 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 29 lessons | **174 items run, 0 raised or failed** |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges; bare starters fail) |
| `check_exam.py`, Stage 7 exams (regression) | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage8` | **88 predict items, 0 problems, 0 need a human look** |
| `check_predicts.py content-src/stage7` (regression) | **85 predict items, 0 problems** |
| `structure.py stage8` | **0 errors**; quiz answer positions 62 / 79 / 89 / 89 |
| Lesson IDs and stage pointers | every backticked ID exists; every pointer to Stages 9–20 read against the roadmap |
| Browser harness (`s08-m01` … `s08-m05`) | **174/174 pass, 0 bare starters pass** |
| Browser exam challenges | **19/19 private solutions pass, 0 starters pass**; all 6 mismatched solutions are rejected |
| Browser speed | no code over 3 s. The first run of a session waits for Pyodide (16 s here) and the first NumPy example for its download (6–7 s) |
| Page pass | stage page, 29 lessons, 5 exams, final exam, projects and Stage 9 opened by script: titles right, no raw markup, no sideways overflow, no console errors. The stage page and one lesson (with Run) were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage8/` and aren't shipped. Browser
storage was empty before testing and was restored to empty; all local servers were stopped.

### SDK verification

Python 3.11 virtualenv in a scratch folder: openai 3.75.0, anthropic 2.25.0, google-genai 3.12.0, tiktoken 0.14.0, Jinja2 3.1.6,
pydantic 2.14.4.

- **No paid API was called.** The snippets ran with the real SDK against the local fake server. This checks names, parameters and
  response parsing in the SDK, **not** whether the real provider accepts the request.
- The second Jinja2 snippet in `s08-m02-l03` stops with a `NameError`: it's a fragment that uses `values` from the reader's code.
- Provider facts (roles, thinking settings, compaction, clearing, the memory tool) come from the documentation, read on
  22 December 2026, and are dated in the lessons.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Module-exam challenges | Project |
|---|---|---|---|---|
| System & User Instructions | m01-l01, l02 | f1, f2 | m01 c1 | p1 |
| Few-Shot Prompting | m01-l03, l04 | f3, f4, f8 | m01 c2 | p1 |
| Chain-of-Thought Concepts | m01-l05, l06 | f5–f7, **c2** | m01 c3 | – |
| Structured Prompting | m02-l01, l02 | f9, f10, f15 | m02 c1, c2 | p1 |
| Prompt Templates | m02-l03–l05 | f11–f14, f16 | m02 c3 | p1 |
| Context Window Management | m03-l01, l02 | f17, f18, f24 | – | p2 |
| Context Compression | m03-l03, l04 | f19, f20 | m03 c1, c3 | p2 |
| Context Selection & Retrieval | m03-l05–l07 | f21–f23, **c1** | m03 c2 | p2 |
| Prompt Versioning | m04-l01, l02 | f25–f27 | m04 c1 | final |
| Prompt Injection Defense | m04-l03–l05 | f28–f32, **c3** | m04 c2, c3 | final |
| Context Engineering | m05-l01, l02 | f33, f34 | – | p2 |
| Prompt Evaluation | m05-l03–l06 | f35–f40, **c4** | m05 c1–c3 | final |

## Promises honoured (handover Section 7.3)

- **Tokenisation quirks and stop sequences:** `s08-m02-l02`, `l03`. **Trailing whitespace in templates:** `s08-m02-l03`.
- **Few-shot formats and why consistency helps:** `s08-m01-l03`.
- **Clear instructions before fine-tuning:** `s08-m01-l02`, and the table of remedies in `s08-m05-l06`.
- **Majority votes:** `s08-m01-l06`. **Validation with a retry:** `s08-m02-l02`.
- **Prompt evaluation with Stage 2 statistics:** `s08-m05-l05`.

New promises made by Stage 8 are listed in `HANDOVER-Stages-9-to-23.md`, Section 7.3.

## Issues found and fixed

- **Wrong expected values** worked out by hand in about ten checks. The reference solution failed each time, and the value was
  derived again before it was changed.
- **Checks that were too loose:** a few asserts accepted two results with `or`. They now demand the exact one.
- **The fake server** crashed on Anthropic's built-in tools, which have no `input_schema`. Fixed in
  `aieng-private/tools/fake_llm_server.py`.

## Not verified / known limits

- No request went to a real provider. Beta features (compaction, context editing) can change; they are dated in the lessons.
- The simulated models follow rules and error rates stated in the text. They show what follows from assumptions and aren't
  evidence about real models.
- No defence in module 4 makes prompt injection impossible, and the lessons say so. They limit the damage.
- Projects are specifications with acceptance criteria, reviewed by a person.
