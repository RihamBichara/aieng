# Stage 4 audit: Deep Learning & Neural Networks

_Written 21 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 38 in 5 modules | written, verified locally and in the browser |
| Exercises | 114 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 228 (6 per lesson) | exactly one correct option each (enforced by build) |
| Widgets | 76 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 114 (3 per lesson) | all run without errors locally **and in Pyodide 0.26.4**, each under the 8-second limit |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage4-final` | 40 questions + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s04-p1`, `s04-p2`, `s04-final`) | in `content-src/projects-stage4.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; Stage 4: 12 topic groups, 38 lessons placed; `data/stage4` is 3.1 MB |
| Engine | `app/app.js` | **all stages open** (`ALL_STAGES_OPEN = true`); see "Engine change" below |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Code examples | Widgets | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|---|---|
| s04-m01 Neural Network Foundations | 7 | 19.5 | 21 | 14 | 21 | 42 | 21 + 3 | 5.7 h |
| s04-m02 Training Deep Networks | 9 | 19.0 | 27 | 18 | 27 | 54 | 21 + 3 | 7.3 h |
| s04-m03 CNNs, RNNs, LSTMs & GRUs | 8 | 21.3 | 24 | 16 | 24 | 48 | 21 + 3 | 7.3 h |
| s04-m04 Attention & Transformers | 8 | 21.9 | 24 | 16 | 24 | 48 | 21 + 3 | 7.5 h |
| s04-m05 Embeddings & Transfer Learning | 6 | 22.0 | 18 | 12 | 18 | 36 | 21 + 3 | 5.5 h |
| **Total** | **38** | 20.7 (range 16.9–26.1) | 114 | 76 | 114 | 228 | 105 + 15 | ≈ 33 h + exams and projects |

## Verification runs

| Tool | Command | Result |
|---|---|---|
| Lesson verifier | `verify_content.py` on all 38 `s04-*` lessons (IDs piped through `xargs`; zsh doesn't word-split `$ids`) | **228 items run, 0 raised or failed** (114 code blocks; 114 exercises, each solution passing its check and its bare starter failing it) |
| Exam checker | `check_exam.py content-src/stage4/s04-m0N/exam.md …/stage4/s04-m0N.py` for N = 1–5 | **3 challenges, 0 problems** for each module |
| Final exam checker | `check_exam.py content-src/stage4/final-exam.md …/stage4/stage4-final.py` | **4 challenges, 0 problems** |
| Predict checker | `check_predicts.py content-src/stage4` | **106 predict items, 0 problems, 0 need a human look** |
| Build | `build.py` | Build OK, 0 errors; 5 modules with exams, final exam 40 questions + 4 challenges, 3 projects |
| Cross-references | every `Stage N` mention checked against the roadmap; every backticked lesson ID and `lesson=` resolved against all `id:` lines | 44 wrong stage numbers fixed (see below); **all lesson references resolve** |
| Browser harness | the Section 6 harness from the handover, over `s04-m01` … `s04-m05`, in a fresh page | **228/228 after one fix** (one example ran past 8 s); 0 bare starters pass; whole run ≈ 66 s |
| Browser exam challenges | all 19 private solutions run with `PyRunner.run(solution, check)`, plus each bare starter | **19/19 pass, 0 starters pass** |
| Visual pass | stage page, a lesson, the Module 5 exam, the final exam, the projects page, settings, dashboard roadmap, an unwritten stage | all render; no console errors |

The private exam solutions live outside the site, in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage4/`
(`s04-m01.py` … `s04-m05.py`, `stage4-final.py`). They are **not shipped**. For the browser run they were served to the
page by a temporary localhost-only server reading that folder (port 8766, CORS limited to the site's origin, stopped
afterwards); they never entered `aieng-main` or the site's editors, so nothing was saved to `aiea.code.v1`. Local
storage in the test browser was empty before testing and was cleared again afterwards.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Module-exam questions | Module-exam challenge | Final exam | Project |
|---|---|---|---|---|---|
| **Perceptrons** | m01-l01, l02 | m01 x1–x6 | c1 (multi-class perceptron) | f1, f2 | p1 |
| **Feedforward Neural Networks** | m01-l03, l04 | m01 x7–x13 | c2 (residual and sigmoid layers) | f3, f8 | p1 |
| **Forward & Backpropagation** | m01-l05–l07 | m01 x14–x21 | c3 (train an MLP end to end) | f4–f7, **c1** (MLP + LayerNorm gradients) | p1 |
| **Loss Functions** | m02-l01–l03 | m02 x1–x8 | c1 (weighted, label-smoothed CE) | f9, f10 | p1 |
| **Optimizers** | m02-l04–l06 | m02 x9–x15 | c2 (AdamW + warmup + cosine + clipping) | f11–f13 | p1 |
| **Regularisation & Normalisation** (extra) | m02-l07–l09 | m02 x16–x21 | c3 (one normalisation layer, two axes) | f14–f16, **c1** | p1 |
| **CNNs & RNNs** | m03-l01–l06 | m03 x1–x16 | c1 (average pooling with backward), c2 (batched masked BPTT) | f17–f21, f24, **c2** (causal dilated conv + backward) | p2 |
| **LSTMs & GRUs** | m03-l07, l08 | m03 x17–x21 | c3 (GRU step backward) | f22, f23, **c3** (beam search) | p2 |
| **Attention Mechanisms** | m04-l01–l04 | m04 x1–x12 | c1 (padded self-attention + pooling), c2 (MHA with KV cache) | f25–f28 | final |
| **Transformer Architecture** | m04-l05–l08 | m04 x13–x21 | c3 (half-split RoPE causal MHA) | f29–f32, **c3** | final |
| **Embeddings** | m05-l01–l03 | m05 x1–x12 | c1 (InfoNCE gradients through normalisation) | f33–f36, **c4** (embedding-bag text classifier) | final |
| **Transfer Learning** | m05-l04–l06 | m05 x13–x21 | c2 (probe layers), c3 (batched multi-LoRA serving) | f37–f40 | final |

Every roadmap leaf has lessons, module-exam questions, a module-exam challenge and final-exam coverage. The four
final-exam challenges are new tasks: none repeats a lesson exercise or module challenge.

## Engine change: all stages open

Riham asked to "unlock all stages". In `app/app.js`:

- A constant `ALL_STAGES_OPEN = true` (next to `earnedUnlock`). With it on, `earnedUnlock(n)` is true for every
  implemented stage, so `stageUnlocked`, the stage switcher, the sidebar, the stage page and the lock guard all treat
  implemented stages as open. `currentStage()` still returns the first implemented stage that isn't complete.
- Final exams open whenever they're published (the module-exam gate is skipped); the stage-page card says "Open".
- Unwritten stages (5–23) show "Lessons coming" instead of a lock, both on the dashboard and on their stage page.
- Settings shows an "All stages are open" card in place of the "Preview locked stages" toggle.
- **Unchanged:** `stageStats` and the completion rule (all lessons, module exams, final exam, projects), the progress
  format `aiea.progress.v1`, every lesson/exam/project ID, and the `aiea.preview` key (still read if the constant is
  switched back to `false`, which restores sequential unlocking exactly as before).
- A backup of the previous `app.js` is in `/Users/rihambichara/Documents/aieng-private/backups/app.js.before-unlock-2026-12-21`.

## Issues found and fixed during writing

These are repeated as pitfalls in `HANDOVER-Stages-5-to-23.md`:

- **Hand-computed numbers were wrong again** (parameter counts such as 16,837 vs 16,901, conv output sizes, gradient
  values, an adapter's parameter count, perplexities). `verify_content.py` and `check_predicts.py` caught them all. Write
  examples first, run them, then write the prose from the output.
- **Small training demos are fragile.** The RNN-vs-LSTM memory comparison flipped when the LSTM gate order changed and
  when the truncation window (K = 16) split the "dog … log" dependency across chunks; fixed with K = 24, a probability
  probe and four seeds tried. SGNS diverged with batch 256 and summed `np.add.at` updates (fixed: batch 32, lr 0.025,
  and turned into a "Mistakes" item). The transfer-learning curve needed a synthetic shared-factor task; on 8 × 8 digits
  pretrained features don't beat scratch, which became Example 2 ("negative transfer") instead.
- **Pyodide is ≈ 3–5× slower than CPython for small-matrix training loops.** One example (Module 5 Lesson 4,
  learning curves) took 1.8 s locally and timed out at 8 s in the browser. Fixed by cutting steps and trials
  (0.7 s locally, 2.2 s in the browser) and rewriting the prose to the new output. Keep training demos ≲ 1 s CPython.
- **Prose drifted from output** several times (top-p equal to top-k, "behaves like d = 1", a rotation-matrix sign,
  alignment descriptions). Re-read prose against the printed output after every change.
- **Fragile checks:** a check that inspected source with `inspect.getsource` was replaced by an `np.ndarray` subclass that
  logs matmul shapes; a few placeholder asserts (`… or True`) and one mathematically wrong assert (`db1 == 0` instead of
  `sum(db1) == 0` after LayerNorm) were caught by `check_exam.py` and removed.
- **Stage cross-references:** 44 "Stage N" pointers in Modules 3–5 named the wrong stage (fine-tuning is **13**, not 7;
  RAG is **10** and vector databases **9**; serving and KV-cache infrastructure **16**; MLOps **18**; Hugging Face
  **5**). All fixed against the roadmap; four that pointed at no relevant stage were removed.
- **A stray section** (`@@section mechanics_extra`) slipped into one lesson; the build accepts unknown sections, so look
  for them when reviewing.

## Not verified / known limits

- PyTorch, Hugging Face and PEFT code appears only in `norun` blocks (Stage 5 teaches the frameworks); their exact
  output wasn't executed.
- Training demos use tiny synthetic or `sklearn.datasets.load_digits` data so they finish within the browser limit; the
  numbers illustrate trends and are not benchmarks.
- Projects are specifications with acceptance criteria; they're reviewed by a human, not auto-checked.
- The local static server could not be launched by the app's preview tool (macOS privacy blocks it from reading
  `~/Documents`); it was started from a terminal shell instead.
