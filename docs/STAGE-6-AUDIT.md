# Stage 6 audit: LLM Fundamentals

_Written 22 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 31 in 5 modules | written, verified locally and in the browser |
| Exercises | 93 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 186 (6 per lesson) | exactly one correct option each |
| Widgets | 62 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 93 | all run without errors locally **and in Pyodide 0.26.4**; none above 2 s in the browser |
| Library code (`norun`) | 19 snippets (`transformers`, `tokenizers`, `trl`, `tiktoken`, `huggingface_hub`) | executed against current libraries (see below) |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage6-final` | 40 questions (8 per module, all 31 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s06-p1`, `s06-p2`, `s06-final`) | in `content-src/projects-stage6.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; 15 topic groups, 31 lessons placed; `data/stage6` is 2.2 MB |
| Engine and Stages 1–5 | `app/`, `content-src/stage1…5`, `data/stage1…5` | **byte-identical** to the backup taken before Stage 6 |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Code examples | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|---|
| s06-m01 Language Models & Transformer Architectures | 7 | 20.5 | 21 | 21 | 42 | 21 + 3 | 6.0 h |
| s06-m02 Tokenization & Vocabulary | 5 | 20.5 | 15 | 15 | 30 | 21 + 3 | 4.4 h |
| s06-m03 Context Windows, Positions & Attention | 6 | 18.7 | 18 | 18 | 36 | 21 + 3 | 5.2 h |
| s06-m04 Pretraining & Instruction Tuning | 5 | 19.7 | 15 | 15 | 30 | 21 + 3 | 4.6 h |
| s06-m05 RLHF, DPO, Parameters & Model Choice | 8 | 18.9 | 24 | 24 | 48 | 21 + 3 | 7.4 h |
| **Total** | **31** | range 17.3–21.9 | 93 | 93 | 186 | 105 + 15 | ≈ 27.6 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 31 lessons | **186 items run, 0 raised or failed** |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges; bare starters fail) |
| `check_exam.py`, Stage 5 exams (regression) | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage6` | **84 predict items, 0 problems, 0 need a human look** |
| `aieng-private/tools/structure.py` | **0 problems**: 10 sections in order, 3 exercises, 6 quizzes of at least 3 types, 2 widgets, titles equal to the curriculum, lesson IDs resolve, ≤ 26 KB, no names, no placeholders |
| Stage pointers | every `Stage N` mention listed and read against the roadmap: all correct |
| Browser harness (`s06-m01` … `s06-m05`) | **186/186 pass, 0 bare starters pass, none over 2 s** |
| Browser exam challenges | **19/19 private solutions pass, 0 starters pass**; a mismatched solution and one with a gradient wrong by 1% both fail |
| Visual pass | 45 pages opened (stage, all lessons, exams, final exam, projects, Stages 5 and 7, dashboard): all render, no raw markup, no overflow, no console errors |

The whole browser run took about 6 s, much less than Stage 5's 21 s, so it was checked separately that code really ran:
`sys.platform` is `emscripten`, and altered solutions fail with the expected message.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage6/` and aren't shipped. Browser
storage was empty before testing and was restored to empty; both local servers were stopped.

### Library verification

Python 3.11 virtualenv in a scratch folder: torch 2.16.0, transformers 5.27.1, tokenizers 0.23.3, datasets 5.2.0,
accelerate 1.16.0, trl 1.20.0, tiktoken 0.14.0, sentencepiece 0.2.3. Unlike Stage 5's (Python 3.9), it has current versions.

- **`norun` snippets**: all run. The `tiktoken` snippets in `s06-m02-l02` and `s06-m02-l04` raise on purpose (special
  tokens in user text); in `s06-m02-l04` that error comes first, so the lines after it were checked separately.
- **Architectures**: the NumPy GPT-2 and BERT blocks match `transformers` to about 1e-13.
- **RoPE scaling**: linear, Llama 3 and YaRN frequencies match `transformers` to about 2e-7 (relative).
- **Parameter formulas**: GPT-2, Mixtral, DeepSeek-V3, gpt-oss, Qwen3, Mistral, SmolLM3, Llama 3.1 and others are
  reproduced exactly from their configs (difference 0 to the published counts).
- **TRL defaults** quoted in lessons were read from the config classes.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Module-exam challenges | Project |
|---|---|---|---|---|
| What Are Large Language Models? | m01-l01, l02 | f1–f3 | m01 c1 | final |
| Transformer Architecture | m01-l03, l04 | f4, f5, **c2** | m01 c2 | final |
| Encoder & Decoder Models | m01-l05 | f6 | – | – |
| GPT Architecture | m01-l06 | f7 | m01 c2 | final |
| BERT Architecture | m01-l07 | f8 | m01 c3 | – |
| Tokenization | m02-l01–l03 | f9–f12, **c1** | m02 c1–c3 | p1 |
| Vocabulary & Token IDs | m02-l04, l05 | f13–f16, **c1** | m02 c2 | p1 |
| Context Windows | m03-l01, l02 | f17–f19 | m03 c1 | p2 |
| Positional Encoding | m03-l03, l04 | f20, f21, **c2** | m03 c2 | – |
| Self-Attention & Multi-Head Attention | m03-l05, l06 | f22–f24, **c2** | m03 c3 | – |
| Pretraining & Post-Training | m04-l01–l03 | f25–f29 | m04 c1, c2 | final |
| Instruction Tuning | m04-l04, l05 | f30–f32, **c1**, **c3** | m04 c3 | final |
| RLHF & DPO | m05-l01–l04 | f33–f36, **c3** | m05 c1, c2 | final |
| Model Parameters | m05-l05, l06 | f37, f38, **c4** | m05 c3 | p2 |
| Open-Source vs Proprietary Models | m05-l07, l08 | f39, f40, **c4** | m05 c3 | p2 |

## Promises honoured (handover Section 7.3)

- **BPE training** and tokenisation effects on numbers, languages and code: `s06-m02-l01`, `l02`, `l05`.
- **Pretraining data**, streaming, packing, flat arrays: `s06-m04-l01`, `l03`, `l04`.
- **6·N·D and MFU**, scaling laws: `s06-m04-l02`. **Long-context cost**: `s06-m03-l01`.
- **DPO's detached reference**: `s06-m05-l03`. **Gradients through sampled sequences**: `s06-m05-l02`. **Reward heads**: `s06-m05-l01`.
- **Instruction tuning**: `s06-m04-l04`, `l05`. **Open vs proprietary licences**: `s06-m05-l07`.
- Transformer, positions and attention are recapped, not re-taught (overlap table in `STAGE-6-PLAN.md`).

New promises made by Stage 6 are listed in `HANDOVER-Stages-7-to-23.md`, Section 7.3.

## Issues found and fixed

- **Hand-computed expectations were wrong** in several checks (a merge result, a phase-transition count, the model sizes in
  `s06-m05-l05` e3). All were caught because the reference solution failed; each was re-derived before the check was changed.
- **Prose that didn't match the output**: scaling-law extrapolation, far distances in RoPE, judge bias, DPO log-probabilities,
  the self-hosting break-even point. Rewritten from real output.
- **A quadratic haystack builder** (6 s) was replaced with a linear one (0.2 s).
- **Predict widgets**: the right answer was always the first option, and the app doesn't shuffle widget options. Stage 6's
  are now spread evenly over the positions (8, 8, 8, 7).

## Not verified / known limits

- Nothing ran on a GPU, and no large model was downloaded or run. Speeds in `s06-m05-l06` come from the roofline model.
- Prices, GPU rates and capacities are examples and are labelled as such.
- Licence tags were read from Hub metadata on 22 December 2026 and can change. The licence and EU AI Act sections are an
  overview, not legal advice.
- RLHF, DPO and GRPO are shown on tiny NumPy policies. Real TRL training runs weren't done; only configs and defaults were checked.
- Projects are specifications with acceptance criteria, reviewed by a person.

## Seen outside Stage 6, not changed

- **Predict widgets in Stages 2–5** have the same weakness: the first option is right in 50 of 72 (Stage 2), 48 of 49
  (Stage 3), 38 of 38 (Stage 4) and 31 of 31 (Stage 5).
- **Old stage numbers**: about 18 mentions in Stage 1 and a few in Stages 2 and 4 use an earlier numbering (for example
  "Stage 6" for RAG, which is Stage 10).
- **`model.pt`** (2.5 KB, 21 December) in the project folder isn't part of the site; probably left by a Stage 5 snippet.
