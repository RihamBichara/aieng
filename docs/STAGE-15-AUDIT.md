# Stage 15 audit: AI Evaluation & Testing

_Written 25 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 25 in 5 modules | written, verified locally and in the browser |
| Exercises | 75 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 150 (6 per lesson) | exactly one correct option each |
| Widgets | 50 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 50 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 25 (one per lesson) | all executed locally with fake models or small synthetic data |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage15-final` | 40 questions (all 25 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s15-p1`, `s15-p2`, `s15-final`) | in `content-src/projects-stage15.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage15` is 1.9 MB |
| Engine and Stages 1–14 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 15, except the two Stage 7 corrections below, `curriculum.yaml`, `data/curriculum.js`, `README.md` and a note in `STAGE-14-AUDIT.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s15-m01 Why Evaluate, and Testing the Code | 4 | 18.4 | 12 | 24 | 21 + 3 | 3.8 h |
| s15-m02 Judges and Data | 5 | 20.1 | 15 | 30 | 21 + 3 | 5.1 h |
| s15-m03 Judging Answers | 6 | 20.3 | 18 | 36 | 21 + 3 | 5.9 h |
| s15-m04 RAG, Agents and People | 5 | 21.2 | 15 | 30 | 21 + 3 | 5.0 h |
| s15-m05 Evaluation in Operation | 5 | 20.4 | 15 | 30 | 21 + 3 | 5.2 h |
| **Total** | **25** | range 17.5–22.1 | 75 | 150 | 105 + 15 | ≈ 25 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 25 lessons | **125 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges), in both Python versions; all 19 bare starters fail |
| `check_predicts.py content-src/stage15` | **82 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 25 lessons | 25 snippets, all return code 0 |
| Regression | Stage 14 lessons and the two corrected Stage 7 lessons: 143 items, 0 failed; Stage 14 module exams 0 problems |
| `structure.py stage15` | 2 reports, both false alarms (a `print("go")` in a quiz question, and an escaped quotation mark in a title that displays correctly); quiz answer positions 52 / 74 / 86 / 83 |
| Own ID check | every cited lesson of other stages exists, and its title was compared with the reason given for citing it |
| Browser harness | **156 jobs, 0 failed, 0 starters pass, none over 3 seconds**: 125 lesson items, 19 exam challenges, 12 items of the two Stage 7 lessons; a mismatched solution is rejected |
| Page pass | 57 pages opened by script (all Stage 15 lessons, topics, exams, projects, the final exam, the unwritten Stage 16, the two Stage 7 lessons, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run) and the final exam were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage15/` and aren't shipped. Browser storage was empty before testing and is empty again; the local servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| Why AI Evaluation Matters | m01-l01, l02 | f1–f4 | p1 |
| Unit & Integration Testing | m01-l03, l04 | f5–f8 | final |
| LLM-as-a-Judge | m02-l01, l02 | f9–f12, c1 | p1 |
| Golden Datasets | m02-l03 | f13 | p1 |
| Evaluation Datasets | m02-l04, l05 | f14–f17, c1 | p1 |
| Model Accuracy | m03-l01, l02 | f18–f21 | p2 |
| Faithfulness & Groundedness | m03-l03 | f22, f23, c2 | p2 |
| Relevance & Context Precision | m03-l04 | f24 | none |
| Hallucination Detection | m03-l05, l06 | f25–f27 | p2 |
| RAG Evaluation | m04-l01 | f28, f29 | final |
| Agent Evaluation | m04-l02, l03 | f30, f31, c3 | final |
| Human Evaluation | m04-l04, l05 | f32, f33 | p1, final |
| Regression Testing | m05-l01, l02 | f34–f36, c4 | final |
| Online & Offline Evaluation | m05-l03, l04 | f37, f38 | final |
| Evals & Observability | m05-l05 | f39, f40, c4 | final |

## Promises honoured (handover Section 7.3)

- **From Stage 2:** correlation of a judge with people (`s15-m02-l02`), scores as regression (`s15-m03-l02`), similarity as a measure (`s15-m03-l01`), clusters that show what to test (`s15-m02-l04`).
- **From Stage 3:** labels out of free text (`s15-m02-l01`, `s15-m03-l01`), Simpson's paradox (`s15-m05-l03`), length bias of judges (`s15-m02-l02`), contamination (`s15-m02-l05`), versions of datasets (`s15-m02-l03`), signals from conversations (`s15-m05-l05`).
- **From Stage 5:** natural distribution and duplicates in distributed runs (`s15-m02-l04`), word F1 over spans (`s15-m03-l01`), pinned revisions (`s15-m01-l04`, `s15-m05-l02`).
- **From Stage 6:** contamination (`s15-m02-l05`), judge bias (`s15-m02-l02`), a ranking from comparisons (`s15-m04-l05`).
- **From Stage 7:** tests of a fallback, schedulers and batches (`s15-m05-l02`), comparing rules of a router (`s15-m05-l04`), choosing models (`s15-m02-l05`).
- **From Stage 8:** whole evaluation systems (`s15-m05`, `s15-final`).
- **From Stage 12:** contents that types can't check (`s15-m01-l03`), real answers behind test models (`s15-m01-l04`, `s15-m03`).

Stage 15 makes no new promises to later stages in its lessons.

## Issues found and fixed

- **Wrong Stage 2 IDs** in the prerequisites of three lessons, found by comparing titles.
- **Expected values** in about ten checks were wrong; the rules were derived again before the check was changed. Krippendorff's alpha was confirmed with the `krippendorff` library.
- **A claim that didn't hold:** "a few control cases" prevent dependent judges from outvoting a person. Measured: 20 of 200 aren't enough, 40 are. Text and check were corrected.
- **Asserts that accepted two results** were replaced by one exact result.
- **Library facts corrected by running them:** DeepEval's verdict names, and a metric that needs a model object although it calls none.

## Corrected in Stage 7 (requested together with Stage 15)

- `s07-m03-l07`: Gemini image tokens now follow the budget set by `media_resolution` (1,120 by default) instead of 258 per tile.
- `s07-m03-l08`: both documented rates for audio (25 and 32 tokens per second) instead of only 32.

## Not verified / known limits

- **No real judge, model or user was measured.** Judges, raters, users and models in examples and exercises are simulated with stated rules. The results show what follows from these rules.
- **No paid API was called.** Library snippets ran with fake models: this proves that the calls work in these versions.
- Facts about benchmarks and OpenAI's shutdowns were read on the web on 25 December 2026, partly as search extracts. The dates of the EU AI Act weren't checked in the Official Journal.
- **Relevance and context precision** aren't required by a project, only by exercises and exams. `s15-final` evaluates a RAG system **or** an agent, so each learner practises one of the two there.
- Projects are specifications with acceptance criteria, reviewed by a person.
