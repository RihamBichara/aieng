# Stage 2 audit: Mathematics & ML Foundations

_Written 18 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 73 in 5 modules | written, verified |
| Exercises | 219 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks |
| Lesson quiz questions | 438 (6 per lesson) | exactly one correct option each (enforced by build) |
| Widgets | 146 (one predict + one flow/stepper per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 219 (3 per lesson, many with plots) | all run without errors |
| Module exams | 5 (20–22 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage2-final` | 40 questions + 4 challenges | every challenge solved by a private solution |
| Projects | 5 (`s02-p1` … `s02-p4`, `s02-final`) | in `content-src/projects-stage2.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)** |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Code examples | Widgets | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|---|---|
| s02-m01 Linear Algebra | 15 | 16.2 | 45 | 30 | 45 | 90 | 22 + 3 | 13.0 h |
| s02-m02 Calculus | 12 | 15.9 | 36 | 24 | 36 | 72 | 20 + 3 | 10.2 h |
| s02-m03 Probability & Statistics | 16 | 16.2 | 48 | 32 | 48 | 96 | 22 + 3 | 13.5 h |
| s02-m04 ML Fundamentals | 19 | 16.8 | 57 | 38 | 57 | 114 | 22 + 3 | 15.3 h |
| s02-m05 DL Fundamentals | 11 | 17.8 | 33 | 22 | 33 | 66 | 22 + 3 | 9.1 h |
| **Total** | **73** | 16.5 (range 14.3–22.2) | 219 | 146 | 219 | 438 | 108 + 15 | ≈ 61 h + exams and projects |

## Verification runs

| Tool | Command | Result |
|---|---|---|
| Lesson verifier | `verify_content.py` on all 73 `s02-*` lessons | **438 items run, 0 raised or failed** (219 code blocks; 219 exercises, each solution passing its check and its bare starter failing it) |
| Exam checker | `check_exam.py content-src/stage2/s02-m0N/exam.md sols/s02-m0N.py` for N = 1–5 | **3 challenges, 0 problems** for each module |
| Final exam checker | `check_exam.py content-src/stage2/final-exam.md sols/stage2-final.py` | **4 challenges, 0 problems** |
| Predict checker (new) | `check_predicts.py content-src/stage2` | 162+ predict items; **0 mismatches**; the remaining "needs a human look" items are multi-line answers written with "then" or "/", checked by hand |
| Build | `build.py` | Build OK, 0 errors; Stage 2: 73/73 lessons placed in 5 topic groups, 5 exams, final exam, 5 projects |

The private exam solutions live outside the site, in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage2/`
(`s02-m01.py` … `s02-m05.py`, `stage2-final.py`). They are **not shipped**, and from that folder they all re-check
with 0 problems.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Exam questions | Exam challenge | Final exam | Project |
|---|---|---|---|---|---|
| **Linear Algebra** / Vectors & Matrices | m01-l01–l04 | x1–x5 | — | f1 | p1 |
| Dot Products | m01-l05–l07 | x6–x10 | c1 (near-duplicate detection) | f2, f3 | p1 |
| Matrix Multiplication | m01-l08–l12 | x11–x17 | c2 (polynomial least squares) | f4–f6 | p1 |
| Eigenvalues & Eigenvectors | m01-l13–l15 | x18–x22 | c3 (PCA whitening) | f7, f8, **c1** (PCA from SVD) | p1 |
| **Calculus** / Derivatives | m02-l01–l03 | x1–x5 | — | f9, f10 | p2 |
| Partial Derivatives | m02-l04–l06 | x6–x10 | — | f12 | p2 |
| Gradients | m02-l07–l09 | x11–x15 | c1 (gradient checker), c2 (GD with backtracking) | f11, f13, **c2** (gradient-checked ridge) | p2 |
| Chain Rule | m02-l10–l12 | x16–x20 | c3 (ReLU network backprop) | f14, f15 | p2, final |
| **Probability & Statistics** / Probability Distributions | m03-l01–l05 | x1–x6 | — | f16, f18 | p3 |
| Bayes' Theorem | m03-l06–l08 | x7–x11 | c1 (spam posterior) | f17 | p3 |
| Mean & Variance | m03-l09–l11 | x12–x15 | — | f19, f20 | p3 |
| Statistical Inference | m03-l12–l16 | x16–x22 | c2 (Wilson intervals), c3 (McNemar) | f21–f24, **c3** (paired bootstrap) | p3 |
| **ML Fundamentals** / Supervised & Unsupervised | m04-l01–l05 | x1–x5 | — | — | p4 |
| Training & Testing | m04-l06–l08 | x6–x10 | c1 (leak-free CV) | f25, f26, f31 | p4 |
| Overfitting & Underfitting | m04-l09–l11 | x11–x14 | — | f27, f28 | p4 |
| Loss Functions | m04-l12–l15 | x15–x18 | c2 (L2 logistic regression) | f22 | p4 |
| Model Evaluation | m04-l16–l19 | x19–x22 | c3 (average precision) | f29, f30, f32 | p3, p4 |
| **DL Fundamentals** / Neural Networks | m05-l01–l03 | x1–x6 | — | f33, f34 | final |
| Backpropagation | m05-l04–l05 | x7–x10 | c1 (Dense layer backward) | f35 | final |
| Gradient Descent | m05-l06–l07 | x11–x15 | c2 (AdamW + schedule + clipping) | f36, f37 | p2, final |
| Activation Functions | m05-l08–l09 | x16–x19 | — | f38 | final |
| Putting It Together (extra) | m05-l10–l11 | x20–x22 | c3 (digits MLP) | f39, f40, **c4** (net vs logistic regression) | final |

Every roadmap leaf has lessons, module-exam questions and final-exam coverage; leaves without a
module-exam challenge are covered by challenges elsewhere or by projects.

## Issues found and fixed during writing

These are worth knowing when writing later stages (they are repeated as pitfalls in the handover):

- **Hand-computed expected values were wrong** in several places (e.g. a 1/δ² sample size off by
  one, a softmax-axis widget answer, a stability-limit threshold). Fix: compute every expected
  value with code; `check_predicts.py` now does this for predict items.
- **Random "inconclusive" test cases** sometimes weren't neutral (a random flip pattern produced a
  significant difference). Fix: build such cases deterministically.
- **Rounding at boundaries:** Wilson upper bound for 10/10 is 0.99999…, so equality checks failed;
  use `np.isclose`.
- **Standardising with `std + 1e-8`** blows up constant columns (digit border pixels) on unseen
  data. Fix: replace zero standard deviations with 1. Now taught explicitly in `s02-m05-l10`.
- **Thresholds in checks** must be calibrated against the reference solution's actual value with
  margin (silhouette 0.466 vs a 0.5 threshold; plain-vs-residual gradient ratio).
- **Sloppy `or` assertions** made checks pass for wrong answers; removed.
- **`.round` on a Python float** (`AttributeError`); use `round()`.
- **Cross-stage references** were renumbered to the real roadmap (fine-tuning = Stage 13,
  evaluation = Stage 15, frameworks/PyTorch = Stage 5, LLM fundamentals = Stage 6,
  embeddings = Stage 9, RAG = Stage 10, inference = Stage 16, MLOps = Stage 18).

## Not verified / known limits

- The browser (Pyodide 0.26.4) run was spot-checked on representative lessons, not on every
  exercise; the Python verifier uses the local venv with the same library families. Heavier
  checks (e.g. digits MLP training, ~2–5 s locally) may take longer in the browser.
- `check_predicts.py` reports many false positives for **Stage 1**, whose predict snippets are
  fragments (undefined names, `pytest` fixtures). It is meant for Stage 2 and later.
- Projects are specifications with acceptance criteria; they're reviewed by a human, not auto-checked.
