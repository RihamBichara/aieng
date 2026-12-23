# Stage 5 audit: Deep Learning Frameworks

_Written 21 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 31 in 5 modules | written, verified locally and in the browser |
| Exercises | 93 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 186 (6 per lesson) | exactly one correct option each (enforced by build) |
| Widgets | 62 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 92 | all run without errors locally **and in Pyodide 0.26.4**; none above 3 s in the browser |
| Framework code (`norun`) | PyTorch, `transformers`, Keras, Triton, CUDA snippets | PyTorch/`transformers` snippets and predict questions executed against real libraries (see below) |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage5-final` | 40 questions + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s05-p1`, `s05-p2`, `s05-final`) | in `content-src/projects-stage5.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; Stage 5: 4 top-level topic groups (11 leaves), 31 lessons placed; `data/stage5` is 2.9 MB |
| Engine | `app/app.js` | unchanged (all stages already open) |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Code examples | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|---|
| s05-m01 Tensors & Autograd | 5 | 25.0 | 14 | 15 | 30 | 21 + 3 | 4.2 h |
| s05-m02 Modules, Data & Training Loops | 7 | 26.1 | 21 | 21 | 42 | 21 + 3 | 5.9 h |
| s05-m03 GPU Training, Checkpointing & Keras | 7 | 25.0 | 21 | 21 | 42 | 21 + 3 | 5.9 h |
| s05-m04 Hugging Face Transformers, Datasets & Tokenizers | 7 | 25.8 | 21 | 21 | 42 | 21 + 3 | 6.1 h |
| s05-m05 Accelerate, Distributed Training & CUDA | 5 | 24.9 | 15 | 15 | 30 | 21 + 3 | 4.4 h |
| **Total** | **31** | 25.4 (range 19.9–30.5) | 92 | 93 | 186 | 105 + 15 | ≈ 26.5 h + exams and projects |

Lessons are a little larger than Stage 4's (20.7 KB average): each pairs `norun` framework code with a NumPy
re-implementation of the mechanism, and exercises that build engines (autograd, `Module`, `DataLoader`, schedulers)
carry their own base classes. Twelve lessons exceed 26 KB; the largest is `s05-m01-l03` (scalar autograd, 30.5 KB).

## Verification runs

| Tool | Command | Result |
|---|---|---|
| Lesson verifier | `verify_content.py` on all 31 `s05-*` lessons (IDs piped through `xargs`) | **185 items run, 0 raised or failed** (92 code blocks; 93 exercises, each solution passing its check and its bare starter failing it) |
| Exam checker | `check_exam.py content-src/stage5/s05-m0N/exam.md …/stage5/s05-m0N.py` for N = 1–5 | **3 challenges, 0 problems** for each module |
| Final exam checker | `check_exam.py content-src/stage5/final-exam.md …/stage5/stage5-final.py` | **4 challenges, 0 problems** |
| Predict checker | `FRAMEWORK_PYTHON=<venv with torch> check_predicts.py content-src/stage5` | **91 predict items, 0 problems, 0 need a human look** (32 of them run with real PyTorch / `transformers`) |
| Build | `build.py` | Build OK, 0 errors; 5 modules with exams, final exam 40 questions + 4 challenges, 3 projects |
| Cross-references | every `Stage N` mention listed with context and checked against the roadmap; every backticked lesson ID and `lesson=` resolved | **all correct** (no wrong stage pointers found) |
| Structure | script over all lessons: exactly the 10 allowed sections, 3 exercises (basic/practical/challenge), 6 quizzes, 2 widgets including a predict | **0 problems** (one false positive for "or True" inside a comment about `truncation=True`) |
| Browser harness | the Section 6 harness from the handover over `s05-m01` … `s05-m05`, in a fresh page | **185/185 pass, 0 bare starters pass, no item over 3 s**; whole run ≈ 21 s |
| Browser exam challenges | all 19 private solutions run with `PyRunner.run(solution, check)`, plus each bare starter; sanity check that a mismatched solution fails | **19/19 pass, 0 starters pass** |
| Visual pass | stage page, a lesson (running an example), a module exam, the final exam, the projects page, an unwritten stage (6) | all render; no console errors |

The private exam solutions live outside the site, in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage5/`
(`s05-m01.py` … `s05-m05.py`, `stage5-final.py`). They are **not shipped**. For the browser run they were served by a
temporary localhost-only server (port 8766, CORS limited to the site's origin, stopped afterwards). Local storage in
the test browser was empty before testing and was restored to empty afterwards.

### Framework verification (new for Stage 5)

PyTorch, `transformers`, `tokenizers`, `datasets` and `accelerate` can't run in Pyodide or the project's `.venv`. A
separate scratch virtualenv (Python 3.9; torch 2.8.0, transformers 4.57.6, tokenizers 0.22.2, datasets 4.5.0,
accelerate 1.10.1; models fetched from the public Hub: `bert-base-uncased`, `gpt2`, `sshleifer/tiny-gpt2`) was used to:

- run every framework **predict question** (via the new `FRAMEWORK_PYTHON` option of `check_predicts.py`, below);
- check claims against real behaviour before writing them: dtype promotion and error messages, `view` stride rules
  (the `view_strides` exercise was validated against `Tensor.view`), default `nn.Linear` init bounds, LSTM parameter
  names, `state_dict` key order, `load_state_dict` reports, `default_collate` (Python floats become float64), worker
  seeding (global RNGs reseeded per worker, a dataset's `Generator` copied), unsharded `IterableDataset` duplication,
  AdamW reference values (used verbatim in an exercise check), `LambdaLR` applying `fn(0)` at creation, which RNG states
  load with `weights_only=True`, BERT's tokenizer pipeline, offsets and `word_ids`, overflow windows with `stride`,
  `DataCollatorForLanguageModeling` masking real EOS when `pad = eos`, `TrainingArguments` defaults and names
  (`eval_strategy`, `processing_class`), `DistributedSampler` outputs, Accelerate's scheduler stepping
  (`num_processes` steps per optimiser step unless `split_batches`), LLaMA-2-7B's exact parameter count, the FSDP2
  `fully_shard` import path;
- run the mechanics `norun` snippets that are self-contained (a scratch `norun.py` helper); snippets that depend on
  undefined names (`model`, `loader`) were read, not run.

Library versions taught are the current ones (checked on the web on 21 December 2026: PyTorch 2.x with 2.10 released in
January 2026; `transformers` v5; Keras 3.16; TensorFlow 2.20). The verification environment is older (Python 3.9 caps
it at torch 2.8 / transformers 4.57), so v5-only details (for example `dtype=` replacing `torch_dtype=`) are stated
from documentation, not executed.

### Tool change

`tools/check_predicts.py` gained an optional `FRAMEWORK_PYTHON` environment variable. When a predict snippet fails with
`ModuleNotFoundError` for a framework (torch, tensorflow, keras, transformers, datasets, tokenizers, accelerate,
safetensors), it's re-run with that interpreter; without the variable it's reported as a `FRAMEWORK` skip ("needs a
human look"). Stages 1–4 are unaffected (106 Stage 4 predicts still 0 problems). The previous version is backed up at
`aieng-private/backups/check_predicts.py.before-stage5`.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Module-exam questions | Module-exam challenge | Final exam | Project |
|---|---|---|---|---|---|
| PyTorch → **Tensors** | m01-l01, l02 | m01 x1–x8 | c1 (strided view object) | f1–f3 | p1 |
| PyTorch → **Autograd** | m01-l03–l05 | m01 x9–x21 | c2 (tensor engine with embedding lookups), c3 (functional grad, `create_graph`) | f4–f8 | p1 |
| PyTorch → **nn.Module** | m02-l01, l02 | m02 x1–x6 | c1 (Module with buffers and state dicts) | f9, f10 | p1, final |
| PyTorch → **DataLoaders** | m02-l03, l04 | m02 x7–x12 | c2 (token-budget batching + LM collate) | f11, f12 | p1, p2 |
| PyTorch → **Custom Training Loops** | m02-l05–l07 | m02 x13–x21 | c3 (accumulation + clipping + schedule) | f13–f16, **c1** (token-weighted LM loss across micro-batches) | p1, final |
| PyTorch → **GPU Training** | m03-l01–l03 | m03 x1–x9 | c1 (one AMP optimiser step) | f17–f21 | final |
| PyTorch → **Model Checkpointing** | m03-l04, l05 | m03 x10–x15 | c2 (serialise a resumable state) | f22, f23, **c2** (AMP trainer that resumes exactly) | final |
| **TensorFlow & Keras Basics** | m03-l06, l07 | m03 x16–x21 | c3 (bucket by sequence length) | f24 | – (optional Keras parts) |
| Hugging Face → **Transformers** | m04-l01–l03 | m04 x1–x9 | c1 (beam search with length penalty) | f25–f28 | p2, final |
| Hugging Face → **Datasets** | m04-l04, l05 | m04 x10–x15 | c2 (chunking documents with a batched map) | f29, f30 | p2, final |
| Hugging Face → **Tokenizers** | m04-l06, l07 | m04 x16–x21 | c3 (NER decoding with averaged sub-word scores) | f31, f32, **c3** (end-to-end NER pipeline) | p2 |
| Hugging Face → **Accelerate** | m05-l01, l02 | m05 x1–x8 | c1 (ZeRO-style sharded optimiser step) | f33–f35, **c4** (plan a full fine-tuning job) | final |
| **CUDA Fundamentals** | m05-l03–l05 | m05 x9–x21 | c2 (decode throughput on the roofline), c3 (blockwise causal attention) | f36–f40 | final |

Distributed training (DDP, all-reduce, ZeRO/FSDP) is placed under the Accelerate leaf (`s05-m05-l02`), since Accelerate
is how most learners will use it.

## Promises honoured (handover Section 7.3)

- Stage 4 → Stage 5: `nn.Module` = Stage 4's layer design (`s05-m02-l01` maps it explicitly); the autograd engine
  extends the tape of `s04-m01-l05` (`s05-m01-l03`–`l05`); training loop and `Trainer` (`s05-m02-l06`,
  `s05-m04-l03`); `CrossEntropyLoss` from logits (`s05-m01-l04`); parameter groups and schedulers (`s05-m02-l05`);
  `train()/eval()` with dropout and BN (`s05-m02-l01`); `nn.Conv2d` and `nn.LSTM` layouts (`s05-m02-l02`,
  `s05-m03-l06`); `attention_mask`, Auto classes and config fields (`s05-m04-l01`, `l02`); model hubs (`s05-m04-l01`).
- Stage 3 → Stage 5: Parquet and data cards ↔ Datasets (`s05-m04-l04`); memory-mapped token arrays (`s05-m04-l05`);
  caching by content hash ↔ dataset fingerprints (`s05-m04-l04`).
- New promises made by Stage 5 for later stages: BPE training is left to Stage 6 (`s05-m04-l06`); chat templates,
  SFT packing and PEFT to Stage 13 (`s05-m04-l02`, `l05`); serving, KV-cache management, quantisation and continuous
  batching to Stage 16 (`s05-m05-l04`, `l05`); experiment tracking to Stage 18 (`s05-m04-l03`).

## Issues found and fixed during writing

- **Hand-computed expected values were wrong** in several exercise checks and predict options (view strides for a
  trailing size-1 dimension, parameter order with own parameters before submodules, a bucket-flush order, register
  rounding in the occupancy calculator, a ZeRO stage, `ln 50257` rounding, an online-softmax sum, a matmul intensity,
  a bf16 parameter-memory option). Every one was caught by `verify_content.py`, `check_exam.py` or
  `check_predicts.py` because the reference solution failed. Keep writing solutions before trusting checks.
- **Demos that didn't show their point**: a bigram "generate" example that never reached EOS, a `from_logits` demo
  with a tiny gap, a weighted-sampler claim ("40% unseen", really ≈ 60%), a random split that happened to look fine, a
  launch-overhead demo with arrays too large to show overhead, a learning-rate finder whose "steepest slope" rule was
  dominated by noise (switched to the robust "minimum ÷ 10" rule). All rewritten from real output.
- **Library facts corrected against real behaviour**: the exact dtype-mismatch error text; NumPy RNG states (not
  Python's) failing `weights_only=True`; `datasets` 4.x returning `Column` objects (a predict now uses `list(...)`).
- **Privacy**: an NER example used a full personal name; replaced with a historical name.
- No wrong "Stage N" pointers this time (the stage list was kept open while writing).

## Not verified / known limits

- GPU-only behaviour (CUDA streams, the caching allocator, `torch.compile`, FlashAttention, NCCL, FSDP, Keras on any
  backend, TensorFlow) is taught from documentation and simulated in NumPy; none of it was executed on a GPU, and
  TensorFlow/Keras were not installed for verification.
- Performance figures (MFU examples, interconnect bandwidths, H100/A100 specs) are datasheet or illustrative values,
  labelled as such in the lessons; they are not benchmarks.
- `transformers` v5-specific APIs weren't executed (the verification venv has v4.57); lessons use APIs common to v4 and
  v5 and name the v5 renames explicitly.
- Projects are specifications with acceptance criteria; they're reviewed by a human, not auto-checked.
- As in Stage 4, the app's preview tool couldn't start the local server; it was started from a shell and the preview
  attached to it.
