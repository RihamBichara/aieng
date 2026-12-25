# Stage 16 audit: AI Infrastructure & Inference Engineering

_Written 25 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 56 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 28 (one per lesson) | all executed locally, with small or random models or local stand-in servers |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage16-final` | 40 questions (all 28 lessons covered, 8 per module) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s16-p1`, `s16-p2`, `s16-final`) | in `content-src/projects-stage16.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage16` is 2.2 MB |
| Engine and Stages 1–15 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 16, except `curriculum.yaml`, `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s16-m01 How an Answer Is Made | 5 | 18.7 | 15 | 30 | 21 + 3 | 5.0 h |
| s16-m02 Many Requests at Once | 6 | 18.9 | 18 | 36 | 21 + 3 | 6.2 h |
| s16-m03 Smaller Models | 6 | 19.6 | 18 | 36 | 21 + 3 | 6.3 h |
| s16-m04 Engines and Servers | 6 | 22.1 | 18 | 36 | 21 + 3 | 6.0 h |
| s16-m05 Memory, Speed, Scale | 5 | 21.7 | 15 | 30 | 21 + 3 | 5.2 h |
| **Total** | **28** | range 16.6–23.9 | 84 | 168 | 105 + 15 | ≈ 29 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **140 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges), in both Python versions; all 19 bare starters fail |
| `check_predicts.py content-src/stage16` | **90 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 28 lessons | 28 snippets, all return code 0 |
| Regression | Stage 15: 125 items, 0 failed; 82 predict items, 0 problems |
| `structure.py stage16` | 0 errors; quiz answer positions 68 / 82 / 86 / 77 |
| Own ID check | every cited lesson exists, and its title was compared with the reason for citing it; three citations were corrected |
| Browser harness | **159 jobs, 0 failed, 0 starters pass**: 140 lesson items and 19 exam challenges; a mismatched solution is rejected. After two demos were made lighter, modules 3 and 5 were run again: 61 jobs, 0 failed, none over 3 seconds |
| Page pass | 58 pages opened by script (all lessons, topics, exams, projects, the final exam, the unwritten Stage 17, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run) and the final exam were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage16/` and aren't shipped. Browser storage was empty before testing and is empty again; the local servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| LLM Inference Fundamentals | m01-l01, l02 | f1–f4 | p1 |
| Prefill vs Decode | m01-l03 | f5, c3 | p1 |
| KV Cache Management | m01-l04, l05 | f6–f8 | p1 |
| Continuous Batching | m02-l01, l02 | f9–f12, c1, c3 | p1 |
| PagedAttention | m02-l03, l04 | f13, f14, c1 | p1 |
| Speculative Decoding | m02-l05, l06 | f15, f16 | none |
| Quantization | m03-l01 to l04 | f17–f21, c2 | p2 |
| Model Pruning | m03-l05 | f22 | p2 (optional) |
| Knowledge Distillation | m03-l06 | f23, f24 | p2 (optional) |
| Model Serving | m04-l01, l02 | f25–f27 | final |
| vLLM | m04-l03 | f28 | final (one engine of choice) |
| SGLang | m04-l04 | f29 | final (one engine of choice) |
| Ollama | m04-l05 | f30 | final (one engine of choice) |
| TensorRT-LLM | m04-l06 | f31, f32 | final (one engine of choice) |
| GPU Memory Management | m05-l01 | f33, f34, c4 | final |
| Latency & Throughput Optimization | m05-l02, l03 | f35–f38, c3, c4 | final |
| Distributed Inference Basics | m05-l04, l05 | f39, f40, c4 | final |

## Promises honoured

- **From Stages 2 and 3:** low-rank compression (`s16-m03-l05`), int8 with a scheme (`s16-m03-l01`), percentiles (`s16-m05-l02`), caches named by content (`s16-m01-l05`, `s16-m02-l04`), planning capacity (`s16-m05-l03`).
- **From Stage 4:** folding normalisations and fused kernels (`s16-m04-l06`), norms in higher precision (`s16-m03-l01`), separable convolutions (`s16-m03-l05`), distillation (`s16-m03-l06`), adapters per customer (`s16-m04-l02`), activation checkpointing only for training (`s16-m05-l01`).
- **From Stage 5:** decode limited by memory (`s16-m01-l02`), no padding (`s16-m02-l01`), allocator (`s16-m02-l03`, `s16-m05-l01`), straight-through estimator and FP8 (`s16-m03-l03`), CUDA graphs (`s16-m04-l06`), tensor parallelism (`s16-m05-l04`).
- **From Stage 6:** mixture of experts (`s16-m01-l02`, `s16-m05-l04`), attention variants and their cache (`s16-m01-l04`), quantised cache (`s16-m04-l05`), GGUF (`s16-m03-l04`), speculative decoding (`s16-m02-l05`, `l06`).
- **From Stages 7, 9 and 13:** parallelism of your own models (`s16-m02-l02`, `s16-m04-l03`), codebooks (`s16-m03-l01`, `l05`), formats for operation, engine support, tokenizer and RoPE settings (`s16-m03-l04`), many adapters (`s16-m04-l02`).

Only touched on briefly: export to phones (Core ML, LiteRT, ONNX: one paragraph in `s16-m04-l06`), codebooks for the KV cache (one sentence in `s16-m03-l05`), and expert parallelism (one section in `s16-m05-l04`).

**New promises** to later stages: the web service with database and queue around the engine → Stage 17 (`s16-m04-l01`); dashboards and alerts → Stage 18, renting and scaling automatically → Stage 19 (`s16-m05-l03`).

## Issues found and fixed

- **Expected values** in about fifteen checks were wrong; each was derived again by hand before it was changed. The reference solutions were nearly always right.
- **Demos that didn't show their point** were given other settings: a load far beyond the limit (routing, the knee), a plan too small to show a difference, a network without redundancy for pruning.
- **A promise of Stage 13** (engine support, tokenizer and RoPE settings) was missing until the end and was added to `s16-m03-l04`.
- **Three citations** led to lessons with a different subject.
- **Two demos** took 5–6 seconds in the browser and were made lighter.
- **Local timings** of small matrix products were up to 80 times too slow because several BLAS threads competed. The checks now use one thread, like the browser.

## Not verified / known limits

- **vLLM, SGLang, TensorRT-LLM and Ollama weren't run.** They need an NVIDIA GPU or weren't installed here. Their commands, settings and defaults follow the official documentation as read on 25 December 2026. The snippets that talk to them were run against local stand-in servers.
- **No GPU was measured.** Speeds in examples and exercises come from stated cost models. They show relationships, not the performance of a certain card.
- **Quantisation, pruning and distillation** were shown on small networks, often with random weights. How much a real model loses has to be measured, which is what `s16-p2` is for.
- **Speculative decoding** isn't required by a project, only by exercises and exams.
- Prices are examples, not offers. Engines change monthly: read the release notes before relying on a flag.
- Projects are specifications with acceptance criteria, reviewed by a person.
