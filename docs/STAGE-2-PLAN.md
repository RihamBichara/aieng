# Stage 2 plan: Mathematics & ML Foundations

_Written 18 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage2`._

## Audience and approach

Riham knows Python well (Stage 1) but not necessarily university maths. Every lesson goes
**intuition → formula → NumPy code → where it shows up in AI engineering**, keeps the 11-section
standard, has 3 auto-checked exercises (basic, practical, challenge) and a 6-question quiz.

## Topic tree → lessons → modules

Top-level and leaf titles are the roadmap's, character for character (`build.py` enforces it).
One top-level topic = one module = one exam.

| Module | Roadmap topic | Leaf → lessons |
|---|---|---|
| `s02-m01` Linear Algebra (15) | Linear Algebra | Vectors & Matrices → l01–l04 · Dot Products → l05–l07 · Matrix Multiplication → l08–l12 · Eigenvalues & Eigenvectors → l13–l15 |
| `s02-m02` Calculus (12) | Calculus | Derivatives → l01–l03 · Partial Derivatives → l04–l06 · Gradients → l07–l09 · Chain Rule → l10–l12 |
| `s02-m03` Probability & Statistics (16) | Probability & Statistics | Probability Distributions → l01–l05 · Bayes' Theorem → l06–l08 · Mean & Variance → l09–l11 · Statistical Inference → l12–l16 |
| `s02-m04` ML Fundamentals (19) | Machine Learning Fundamentals | Supervised & Unsupervised Learning → l01–l05 · Training & Testing → l06–l08 · Overfitting & Underfitting → l09–l11 · Loss Functions → l12–l15 · Model Evaluation → l16–l19 |
| `s02-m05` DL Fundamentals (11) | Deep Learning Fundamentals | Neural Networks → l01–l03 · Backpropagation → l04–l05 · Gradient Descent → l06–l07 · Activation Functions → l08–l09 · **Putting It Together** (extra) → l10–l11 |

Total: 73 lessons, 5 module exams (about 20 questions + 3 challenges each), `stage2-final`
(40 questions + 4 challenges), 5 projects.

## Overlap decisions ("Builds on …")

| Concept | Home here | Recapped later in |
|---|---|---|
| Cosine similarity | `s02-m01-l07` (maths + NumPy) | Stage 9 (embedding search, vector databases) |
| Gradient descent, backprop, loss functions | Stage 2 (concepts + small NumPy) | Stage 4 (in depth, optimisers such as Adam) |
| Softmax / cross-entropy | `s02-m03-l05`, `s02-m04-l13` | Stage 4 (losses), Stage 6 (next-token prediction) |
| PCA / SVD | intuition in `s02-m01-l15`, practice in `s02-m04-l05` | Stage 13 (LoRA = low-rank update) |
| NumPy | used throughout as a tool | Stage 3 m01 (NumPy as a data-engineering tool) |
| Testing | Stage 1 m12 | — (exercises here use plain asserts) |

## Browser vs local

- Runs in the browser (Pyodide 0.26): NumPy, SciPy, pandas, scikit-learn, matplotlib. Figures are
  returned as PNG images by `app/runner.js`.
- No PyTorch in the browser; Stage 2 needs none. Everything is implemented from scratch in NumPy.
- Checks use fixed seeds and tolerances (`np.allclose`, `math.isclose`), and finish well under 8 s.

## Projects (stage 2, `content-src/projects-stage2.yaml`)

1. `s02-p1` Linear algebra toolkit, tested against NumPy (after `s02-m01`)
2. `s02-p2` Gradient descent visualiser (after `s02-m02`)
3. `s02-p3` Statistics report on a real dataset (after `s02-m03`)
4. `s02-p4` ML from scratch vs scikit-learn, with an evaluation report (after `s02-m04`)
5. `s02-final` Neural network from scratch on the digits dataset, with experiments and a write-up (after all modules)

## Python packages needed for verification

numpy, scipy, pandas, scikit-learn, matplotlib (plus markdown, pygments, pyyaml for the build).
