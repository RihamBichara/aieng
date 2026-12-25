# Stage 14 audit: Multimodal AI Engineering

_Written 25 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 26 in 5 modules | written, verified locally and in the browser |
| Exercises | 78 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 156 (6 per lesson) | exactly one correct option each |
| Widgets | 52 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 53 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 26 (one per lesson) | all executed locally with tiny random models, small synthetic data or a fake server |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage14-final` | 40 questions (all 26 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s14-p1`, `s14-p2`, `s14-final`) | in `content-src/projects-stage14.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage14` is 1.9 MB |
| Engine and Stages 1–13 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 14. Of the existing files, only `curriculum.yaml`, the generated `data/curriculum.js` and `README.md` changed |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s14-m01 Vision-Language Models & Image Understanding | 5 | 18.6 | 15 | 30 | 21 + 3 | 4.8 h |
| s14-m02 OCR & Document Intelligence | 4 | 19.2 | 12 | 24 | 21 + 3 | 3.9 h |
| s14-m03 Speech | 5 | 20.4 | 15 | 30 | 21 + 3 | 4.9 h |
| s14-m04 Audio, Video & Multimodal Embeddings | 6 | 18.8 | 18 | 36 | 21 + 3 | 5.8 h |
| s14-m05 Image Generation, Diffusion & Multimodal RAG | 6 | 20.9 | 18 | 36 | 21 + 3 | 6.1 h |
| **Total** | **26** | range 17.2–23.0 | 78 | 156 | 105 + 15 | ≈ 25.5 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 26 lessons | **131 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges), in both Python versions; all 19 bare starters fail |
| `check_predicts.py content-src/stage14` | **86 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 26 lessons | 26 snippets, all return code 0 |
| Stage 13 regression | 125 items, 0 failed; its 6 exams 0 problems |
| `structure.py stage14` | **0 errors**; quiz answer positions 58 / 74 / 85 / 84 |
| Own ID check | 227 lesson-ID mentions (counted once per file) and the IDs in the projects: all exist. Prerequisite topics were compared with the cited lessons' titles |
| Browser harness | **131 jobs (53 examples, 78 exercises), 0 failed, 0 starters pass**; 19 of 19 exam challenges pass, their starters fail; a mismatched solution is rejected |
| Page pass | 56 pages opened by script (all Stage 14 lessons, topics, modules, exams, projects, the final exam, the unwritten Stage 15, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run) and the final exam were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage14/` and aren't shipped. Browser storage was empty before testing and
is empty again; the local servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| Vision-Language Models | m01-l01–l03 | f1–f4, c1 | final |
| Image Understanding | m01-l04, l05 | f5–f8 | p1, final |
| OCR & Document Intelligence | m02-l01–l04 | f9–f16 | p1 |
| Speech-to-Text | m03-l01–l03 | f17–f21, c2 | p2 |
| Text-to-Speech | m03-l04, l05 | f22–f24 | none |
| Audio Understanding | m04-l01, l02 | f25–f27, c2 | p2 |
| Video Understanding | m04-l03, l04 | f28, f29 | final |
| Multimodal Embeddings | m04-l05, l06 | f30–f32 | final |
| Image Generation Models | m05-l01, l02 | f33, f34 | none |
| Diffusion Models | m05-l03, l04 | f35–f38, c4 | none |
| Multimodal RAG | m05-l05, l06 | f39, f40, c3 | final |

The four final challenges combine modules: the cheapest view of a page that can still be read, words assigned to the right person, one list from pages,
pictures and recordings, and a small diffusion model that is trained, sampled and judged.

## Promises honoured (handover Section 7.3)

- **From Stage 2:** interpolation between latent vectors (`s14-m05-l01`).
- **From Stage 4:** patches and projectors (`s14-m01-l01`, `l02`), U-Nets and transposed convolution (`s14-m05-l01`, `l03`), cross-attention as conditioning (`s14-m01-l02`, `s14-m05-l03`), CLIP (`s14-m04-l05`), few labels with pretrained encoders (`s14-m04-l01`).
- **From Stage 6:** Whisper as encoder–decoder (`s14-m03-l02`), rotary positions for images and video (`s14-m01-l03`).
- **From Stage 7:** how pixels become vectors (`s14-m01-l01`).
- **From Stage 10:** searching with pictures (`s14-m04-l06`), described diagrams (`s14-m05-l05`).

Stage 14 makes no new promises to later stages in its lessons. The plan leaves some topics to them (`HANDOVER-Stages-15-to-23.md`, Section 7.3).

## Issues found and fixed

- **Prerequisite IDs that existed, but pointed to another topic** (nine, for example a LoRA reference to a lesson on data formats). An ID check alone can't find this; the cited titles were compared.
- **Expected values worked out by hand** were wrong in several checks. Each was derived from the rules again before the check was changed.
- **Asserts that accepted two results** were replaced by one exact result.
- **Final challenge 4** had wrong assumptions in its check (noise "covers" every cluster; an advantage at a noise level where there's hardly any) and a solution that was unstable for some seeds. Both were corrected and tested with 25 seeds. It also took 5 seconds in the browser and now stays under 3.
- **One lesson had no library snippet** (`s14-m03-l04`). It now has one with an audio codec.
- **A verification run that checked nothing** (file paths instead of IDs) was noticed and repeated.

## Not verified / known limits

- **No real vision, speech or image model was judged.** Library code ran with tiny random models: this proves that the calls work in these versions, not the quality of a result. Pictures, tones and recordings in the examples are synthetic.
- **No paid API was called.** OpenAI requests ran against a local fake server.
- Provider facts were read on the web on 25 December 2026, not tried. Two pages by Google contradict each other on audio tokens (25 or 32 per second). The dates for the EU AI Act come from law firms, not from the Official Journal.
- **Text-to-Speech, Image Generation and Diffusion aren't part of a project**, only of exercises and exams.
- **Outdated numbers in Stage 7, corrected afterwards on 25 December 2026:** `s07-m03-l07` calculated 258 Gemini tokens per tile; it now has the budgets per image that Google states since Gemini 3 (1,120 by default). `s07-m03-l08` said 32 audio tokens per second; it now names both documented rates (25 and 32).
- Projects are specifications with acceptance criteria, reviewed by a person.
