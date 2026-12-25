# Stage 13 audit: Model Fine-Tuning & Adaptation

_Written 24 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 25 in 5 modules | written, verified locally and in the browser |
| Exercises | 75 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 150 (6 per lesson) | exactly one correct option each |
| Widgets | 50 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 50 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 25 | all executed locally with tiny or small public models |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage13-final` | 40 questions (8 per module, all 25 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s13-p1`, `s13-p2`, `s13-final`) | in `content-src/projects-stage13.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage13` is 2.2 MB |
| Engine and Stages 1–12 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 13. Of the existing files, only `curriculum.yaml`, the generated `data/curriculum.js` and `README.md` changed |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s13-m01 Pretrained Models & SFT | 5 | 20.7 | 15 | 30 | 21 + 3 | 4.8 h |
| s13-m02 Parameter-Efficient Methods | 5 | 20.2 | 15 | 30 | 21 + 3 | 4.9 h |
| s13-m03 PEFT & Dataset Preparation | 4 | 23.8 | 12 | 24 | 21 + 3 | 3.9 h |
| s13-m04 Synthetic Data & Instruction Tuning | 5 | 24.1 | 15 | 30 | 21 + 3 | 5.0 h |
| s13-m05 Preference Data, Evaluation & Decision | 6 | 24.0 | 18 | 36 | 21 + 3 | 5.9 h |
| **Total** | **25** | range 19.4–26.0 | 75 | 150 | 105 + 15 | ≈ 24.5 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 25 lessons | **125 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges); all 19 bare starters fail |
| `check_predicts.py content-src/stage13` | **82 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 25 lessons | 25 snippets, all return code 0 |
| Stage 12 regression | 120 items, 0 failed; its 6 exams 0 problems |
| `structure.py stage13` | **0 errors**; quiz answer positions 53 / 71 / 90 / 81 |
| Own ID check | 233 lesson-ID mentions (counted once per file): all exist; all lesson titles equal the curriculum |
| Browser harness | **125 jobs (50 examples, 75 exercises), 0 failed after two fixes (below), 0 starters pass**; 19 of 19 exam challenges pass, their starters fail; a mismatched solution is rejected |
| Page pass | 51 pages opened by script (all Stage 13 lessons, topics, exams, projects, the final exam, the unwritten Stage 14, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run) and the final exam were also looked at |

After the first browser run, two failing examples and one slow one were changed. The changed modules' jobs were run again in the browser.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage13/` and aren't shipped. Browser storage was empty before testing and
is empty again; the local servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| Pretrained Models | m01-l01, l02 | f1–f3 | p2 |
| Supervised Fine-Tuning (SFT) | m01-l03–l05 | f4–f8, c2 | p2 |
| Parameter-Efficient Fine-Tuning | m02-l01 | f9 | p2 |
| LoRA | m02-l02, l03 | f10–f13, c2 | p2 |
| QLoRA | m02-l04, l05 | f14–f16, c1 | p2 |
| PEFT | m03-l01, l02 | f17–f20 | p2, final |
| Dataset Preparation | m03-l03, l04 | f21–f24 | p1 |
| Synthetic Data Generation | m04-l01–l03 | f25–f29, c3 | p1 |
| Instruction Tuning | m04-l04, l05 | f30–f32 | p1 |
| DPO | m05-l01, l02 | f33, f34 | final |
| Fine-Tuning Evaluation | m05-l03, l04 | f35–f37 | p2, final |
| When to Fine-Tune vs RAG | m05-l05, l06 | f38–f40, c4 | final |

The four final challenges combine modules: the smallest form of an adapter for operation, a run with replay and masks under a forgetting limit,
a student that asks its teacher when unsure, and an inspection of a model's whole origin.

## Promises honoured (handover Section 7.3)

- **From Stages 2 to 4:** masked loss, accumulation, warm-up, checkpoint choice, replay (`s13-m01-l03`, `l04`); LoRA targets by name, QLoRA (`s13-m02`); splitting by conversation, near-duplicates, dataset records (`s13-m03-l03`, `l04`).
- **From Stage 5:** templates, `-100`, `SFTTrainer`, first-loss check, token-weighted accumulation (`s13-m01-l03`); new tokens (`s13-m01-l02`); memory (`s13-m01-l05`).
- **From Stage 6:** SFT and DPO with TRL, GPT-2's `fan_in_fan_out`, reserved tokens, RoPE settings (`s13-m01-l02`, `l03`, `s13-m02-l03`, `s13-m05-l02`).
- **From Stages 8 and 12:** when instructions, examples or an optimised prompt are enough (`s13-m05-l05`).
- **From Stage 10:** a small cross-encoder that learns from a large model (`s13-m04-l03`).
- **Left by plans, without a promise in a lesson:** training agents (`s13-m04-l05`), embedding models (`s13-m04-l03`, briefly).

New promises made by Stage 13 are listed in `HANDOVER-Stages-14-to-23.md`, Section 7.3.

## Issues found and fixed

- **Two examples worked locally, but not in the browser:** one ran into the 8-second limit (`s13-m02-l01`), one passed 64-bit integers to `np.bincount` (`s13-m04-l02`). A third was slow (4.5 s) and is now faster (`s13-m02-l05`). The conclusion of the shortened example was confirmed with several seeds.
- **A build with another Markdown version** changed three Stage 1 bundles slightly. The comparison with the backup showed it; the site was rebuilt with the project's `.venv`.
- **A verification run that checked nothing** (file paths instead of IDs: "0 items run") was noticed and repeated.
- **Expected values worked out by hand** were wrong in several checks. Each was derived from the rules again before the check was changed.
- **One infeasible rule** (calibrating a judge in `s13-m04-l02`) was replaced.
- **Claims that didn't match the output** were reworded or their examples changed (`s13-m03-l02`, `s13-m05-l01`, `l02`, `l06`).

## Not verified / known limits

- **No real fine-tuning run on a GPU.** Library code ran with tiny random models or small public ones: this proves that the calls work in these versions, not the quality of a result. QLoRA's memory figures come from the formulas and the paper.
- Teachers, judges and customers in the examples are simulated with stated rules.
- Rules of thumb (numbers of examples, learning rates, shares of replay) are orientation, not measurements of this project.
- Provider offers were read on the web on 24 December 2026, not tried.
- Projects are specifications with acceptance criteria, reviewed by a person.
