@@meta
id: stage2-final
title: "Level 2 Final Examination: Mathematics & ML Foundations"

@@section intro
This exam covers all five modules of Level 2: linear algebra, calculus, probability and statistics, machine-learning fundamentals and deep-learning fundamentals. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (about eight per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Level 2 counts as complete when you pass this exam, finish every module and sign off every project. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=predict lesson=s02-m01-l03
```python norun
import numpy as np
v = np.array([3.0, -4.0])
print(np.linalg.norm(v), np.abs(v).sum())
```

@@options
+ `5.0 7.0`
- `7.0 5.0`
- `25.0 7.0`
- `5.0 1.0`
@@explain
L2 norm √(9 + 16) = 5; L1 norm 3 + 4 = 7.

@@quiz f2 type=mc lesson=s02-m01-l07
Two embedding vectors point in the same direction but one is twice as long. What is their cosine similarity?

@@options
- 0.5
- 2
+ 1
- It depends on the dimension
@@explain
Cosine similarity ignores length.

@@quiz f3 type=mc lesson=s02-m01-l06
What does projecting **b** onto **a** give?

@@options
- The vector perpendicular to **a**
+ The component of **b** along **a**: (**a**·**b**/**a**·**a**) **a**
- The length of **a**
- **a** × **b**
@@explain
The residual **b** − proj is orthogonal to **a**.

@@quiz f4 type=debug lesson=s02-m01-l09
`errors = y_true - y_pred` gives a (100, 100) matrix, although both arrays hold 100 values. What's the likely cause?

@@options
- NumPy is buggy
+ One array has shape (100,) and the other (100, 1), so broadcasting forms every pairwise difference
- The arrays have different dtypes
- Subtraction is not defined for arrays
@@explain
Flatten one, or reshape both to the same shape.

@@quiz f5 type=predict lesson=s02-m01-l12
```python norun
import numpy as np
X = np.zeros((64, 768)); W = np.zeros((768, 3))
print((X @ W).shape, W.size)
```

@@options
+ `(64, 3) 2304`
- `(768, 3) 2304`
- `(64, 768) 2304`
- `(64, 3) 771`
@@explain
A batch of 64 embeddings mapped to 3 scores by 768 × 3 weights.

@@quiz f6 type=mc lesson=s02-m01-l11
A 5 × 3 data matrix has rank 2. What does this tell you?

@@options
- There are two rows
+ One feature column is a linear combination of the other two
- The matrix is invertible
- Two values are missing
@@explain
Only two independent directions in feature space.

@@quiz f7 type=mc lesson=s02-m01-l14
For a symmetric covariance matrix, what do its eigenvectors and eigenvalues represent?

@@options
- Rows and columns of the data
+ Orthogonal directions of variation and the variance along each
- Cluster centres and sizes
- Means and medians
@@explain
The basis of PCA.

@@quiz f8 type=scenario lesson=s02-m01-l15
You want to reduce 768-dimensional embeddings to 2-D for a plot while keeping as much variance as possible with a linear map. What do you use?

@@options
- Random projection to 2 coordinates
+ PCA (via the SVD of the centred data), keeping the top 2 components
- k-means with k = 2
- Drop all but the first two dimensions
@@explain
PCA maximises retained variance among linear projections.

@@quiz f9 type=predict lesson=s02-m02-l02
```python norun
f = lambda x: 3 * x ** 2 + 2 * x
df = lambda x: 6 * x + 2
print(df(1.0))
```

@@options
+ `8.0`
- `5.0`
- `6.0`
- `11.0`
@@explain
Power rule: d/dx 3x² = 6x.

@@quiz f10 type=mc lesson=s02-m02-l03
What is the derivative of the sigmoid σ(z), written in terms of its output?

@@options
- σ(z)²
+ σ(z)(1 − σ(z))
- 1 − σ(z)
- e^(−z)
@@explain
It peaks at 0.25 when z = 0.

@@quiz f11 type=mc lesson=s02-m02-l07
Which direction does the gradient of a function point?

@@options
- Toward the minimum
+ The direction of steepest increase
- Along a contour line
- Always along the first axis
@@explain
Gradient descent steps the opposite way.

@@quiz f12 type=mc lesson=s02-m02-l06
f maps ℝ⁴ → ℝ². What's the shape of its Jacobian?

@@options
- (4, 2)
+ (2, 4)
- (4, 4)
- (2,)
@@explain
Outputs × inputs.

@@quiz f13 type=mc lesson=s02-m02-l09
Why use a central difference (f(x + h) − f(x − h))/2h for gradient checking?

@@options
- It's faster than the forward difference
+ Its error shrinks like h², much faster than the forward difference's h
- It needs no function evaluations
- It works without floating point
@@explain
More accurate for the same step size.

@@quiz f14 type=predict lesson=s02-m02-l10
```python norun
# y = (2x + 1)^3, dy/dx at x = 1 by the chain rule
x = 1.0
u = 2 * x + 1
print(3 * u ** 2 * 2)
```

@@options
+ `54.0`
- `27.0`
- `18.0`
- `9.0`
@@explain
dy/du · du/dx = 3u² · 2 = 3·9·2.

@@quiz f15 type=mc lesson=s02-m02-l11
In reverse-mode differentiation on a computational graph, what does each node need from the forward pass?

@@options
- Nothing
+ Its cached inputs/outputs, to compute local derivatives
- The final loss only
- The learning rate
@@explain
That's why training stores activations.

@@quiz f16 type=mc lesson=s02-m03-l03
Which distribution models the number of correct answers in 50 independent questions each answered correctly with probability 0.8?

@@options
- Gaussian with mean 0.8
+ Binomial(n = 50, p = 0.8)
- Categorical with 50 classes
- Uniform on [0, 50]
@@explain
Counts of successes over independent trials.

@@quiz f17 type=predict lesson=s02-m03-l07
```python norun
prior, sens, fpr = 0.01, 0.9, 0.05
post = sens * prior / (sens * prior + fpr * (1 - prior))
print(round(post, 3))
```

@@options
+ `0.154`
- `0.9`
- `0.009`
- `0.5`
@@explain
A rare condition stays fairly unlikely after one positive test.

@@quiz f18 type=mc lesson=s02-m03-l05
Why subtract the maximum logit before computing softmax?

@@options
- To make the output sum to 1
+ To avoid overflow in exp without changing the result
- To make all probabilities equal
- To sort the classes
@@explain
Softmax is invariant to adding a constant to every logit.

@@quiz f19 type=mc lesson=s02-m03-l09
Response latencies have a long right tail. Which summary best describes a "typical" latency?

@@options
- The mean
+ The median (and report high percentiles such as p95)
- The maximum
- The variance
@@explain
The mean is pulled up by the tail.

@@quiz f20 type=mc lesson=s02-m03-l11
Two features have correlation 0. What can you conclude?

@@options
- They are independent
+ There's no linear relationship, but they may still be related non-linearly
- One of them is constant
- They have equal variances
@@explain
Correlation measures linear association only.

@@quiz f21 type=mc lesson=s02-m03-l12
What does the Central Limit Theorem say about the mean of n independent samples?

@@options
- It equals the population mean exactly
+ Its distribution is approximately normal with standard error σ/√n for large n
- It is always skewed
- Its variance grows with n
@@explain
The basis of confidence intervals for metrics.

@@quiz f22 type=mc lesson=s02-m03-l13
Minimising cross-entropy for a classifier is equivalent to what?

@@options
- Minimising the number of parameters
+ Maximising the likelihood of the observed labels
- Maximising the variance of predictions
- Minimising the learning rate
@@explain
Negative log-likelihood.

@@quiz f23 type=scenario lesson=s02-m03-l14
Model A scores 86% and model B 88% accuracy on a 200-example evaluation set. What should you report?

@@options
- B is better, full stop
+ Confidence intervals (about ±5 points each here) and a paired test; the difference may be noise
- Nothing; evaluations can't be compared
- The average of the two
@@explain
With n = 200 the standard error is about 2.4 points.

@@quiz f24 type=mc lesson=s02-m03-l15
What does p = 0.03 mean in a test of "no difference between prompts"?

@@options
- There is a 3% chance the prompts are the same
+ If there were no difference, data at least this extreme would occur about 3% of the time
- The new prompt is 3% better
- The test has 97% power
@@explain
A statement about the data under H₀.

@@quiz f25 type=mc lesson=s02-m04-l06
What is the validation set used for?

@@options
- The final unbiased score
+ Choosing hyperparameters and models
- Training the weights
- Nothing, it's optional decoration
@@explain
The test set is touched once, at the end.

@@quiz f26 type=debug lesson=s02-m04-l07
```python norun
X = StandardScaler().fit_transform(X)
X_tr, X_te, y_tr, y_te = train_test_split(X, y)
```
What's wrong?

@@options
- Nothing
+ The scaler is fitted on all data, including the test rows (leakage); fit it on the training split only, ideally in a Pipeline
- StandardScaler must be applied after training
- train_test_split needs stratify
@@explain
Test statistics leak into preprocessing.

@@quiz f27 type=mc lesson=s02-m04-l09
A model has low training error but high validation error. What is the diagnosis?

@@options
- High bias (underfitting)
+ High variance (overfitting)
- A data-loading bug, certainly
- Perfect generalisation
@@explain
Regularise, simplify or get more data.

@@quiz f28 type=mc lesson=s02-m04-l10
Which regulariser tends to set some weights exactly to zero?

@@options
- L2 (ridge)
+ L1 (lasso)
- Early stopping
- Dropout
@@explain
L1's corner geometry produces sparse solutions.

@@quiz f29 type=predict lesson=s02-m04-l16
```python norun
tp, fp, fn = 30, 10, 20
p = tp / (tp + fp); r = tp / (tp + fn)
print(round(p, 2), round(r, 2), round(2 * p * r / (p + r), 3))
```

@@options
+ `0.75 0.6 0.667`
- `0.6 0.75 0.667`
- `0.75 0.6 0.675`
- `0.3 0.2 0.24`
@@explain
Precision 30/40, recall 30/50, F1 their harmonic mean.

@@quiz f30 type=scenario lesson=s02-m04-l17
A fraud model has AUC 0.95, but only 0.1% of transactions are fraud. What else must you check before deploying?

@@options
- Nothing; AUC 0.95 is excellent
+ Precision at the operating threshold (or the precision–recall curve), since false positives may vastly outnumber frauds
- The training loss
- The number of features
@@explain
ROC curves can look great under heavy imbalance.

@@quiz f31 type=mc lesson=s02-m04-l08
Why use cross-validation on a small dataset?

@@options
- It trains faster
+ It uses every example for validation once, giving a more stable estimate with a measure of its variability
- It removes the need for a test set
- It prevents all overfitting
@@explain
Report the mean and spread across folds.

@@quiz f32 type=mc lesson=s02-m04-l19
What does a scikit-learn Pipeline guarantee during cross-validation?

@@options
- Higher accuracy
+ Preprocessing is fitted only on each training fold, avoiding leakage
- GPU acceleration
- Automatic feature engineering
@@explain
The whole chain is refit per fold.

@@quiz f33 type=mc lesson=s02-m05-l02
Why are non-linear activations essential in a neural network?

@@options
- They speed up training
+ Without them, stacked layers collapse into a single linear map
- They reduce the parameter count
- They normalise the outputs
@@explain
Non-linearity gives depth its power.

@@quiz f34 type=mc lesson=s02-m05-l03
What initialisation suits ReLU layers?

@@options
- All zeros
+ He: std √(2/fan_in)
- Uniform on [0, 1]
- Std 1 regardless of width
@@explain
Keeps activation variance stable through depth.

@@quiz f35 type=predict lesson=s02-m05-l05
```python norun
import numpy as np
P = np.array([[0.7, 0.2, 0.1]]); y = np.array([0])
dZ = P.copy(); dZ[0, y] -= 1
print(dZ)
```

@@options
+ `[[-0.3  0.2  0.1]]`
- `[[0.7 0.2 0.1]]`
- `[[ 0.3 -0.2 -0.1]]`
- `[[-1.   0.   0. ]]`
@@explain
P − one-hot(y) for a single example.

@@quiz f36 type=mc lesson=s02-m05-l06
Which batch size gives the noisiest gradient estimates?

@@options
- The full dataset
- 512
+ 1 (pure stochastic gradient descent)
- 128
@@explain
Noise falls as the batch grows.

@@quiz f37 type=mc lesson=s02-m05-l07
What does momentum add to gradient descent?

@@options
- Per-parameter learning rates
+ A running velocity that accumulates consistent gradient directions and damps oscillations
- Weight decay
- Gradient clipping
@@explain
v ← βv + g; θ ← θ − ηv.

@@quiz f38 type=mc lesson=s02-m05-l09
A recurrent model's loss becomes NaN after a few hundred steps. Which remedy addresses the most likely cause directly?

@@options
- Sigmoid activations
+ Gradient clipping by global norm (plus a lower learning rate)
- A larger model
- Removing the validation set
@@explain
Exploding gradients.

@@quiz f39 type=mc lesson=s02-m05-l10
During training with early stopping, what should you restore at the end?

@@options
- The final weights
+ A copy of the weights with the best validation loss
- The initial weights
- The weights from the middle epoch
@@explain
Training continues past the best point while patience runs out.

@@quiz f40 type=scenario lesson=s02-m05-l11
Your validation accuracy is far better than seems possible, and stays high even when training labels are shuffled. What is most likely?

@@options
- A great architecture
+ Leakage between training and validation data
- The learning rate is ideal
- Too much dropout
@@explain
The label-shuffle control should drop to chance.

@@exercise c1 level=challenge lesson=s02-m01-l15 title="PCA from the SVD"
Write `pca(X, k)` that centres X (rows are examples) with its column means and uses `np.linalg.svd(Xc, full_matrices=False)` to return `(components, explained_ratio, Z, mean)`:

- `components`: shape (k, d), the top k right singular vectors, each sign-fixed so that its entry with the largest absolute value is positive
- `explained_ratio`: shape (k,), the fraction of total variance captured by each component (S² over the sum of all S²)
- `Z`: shape (n, k), the centred data projected onto the components
- `mean`: the column means

Also write `reconstruct(Z, components, mean)` mapping projections back to the original space.

@@starter
import numpy as np

def pca(X, k):
    pass


def reconstruct(Z, components, mean):
    pass
@@check
import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
X = load_digits().data
comps, ratio, Z, mean = pca(X, 5)
assert comps.shape == (5, 64) and ratio.shape == (5,) and Z.shape == (len(X), 5)
ref = PCA(5).fit(X)
assert np.allclose(ratio, ref.explained_variance_ratio_), "explained variance ratios must match sklearn"
for c, r in zip(comps, ref.components_):
    assert np.isclose(abs(c @ r), 1.0, atol=1e-6), "components must match sklearn up to sign"
    assert c[np.argmax(np.abs(c))] > 0, "sign convention: largest-magnitude entry positive"
assert np.allclose(comps @ comps.T, np.eye(5), atol=1e-8)
full = pca(X, 64)
assert np.allclose(reconstruct(full[2], full[0], full[3]), X, atol=1e-8), "keeping every component reconstructs exactly"
c20, _, Z20, m20 = pca(X, 20)
err5 = np.mean((reconstruct(Z, comps, mean) - X) ** 2); err20 = np.mean((reconstruct(Z20, c20, m20) - X) ** 2)
assert err20 < err5, "more components, lower reconstruction error"
print(f"✓ Challenge 1 passed: top-5 components explain {ratio.sum():.1%} of the variance")

@@exercise c2 level=challenge lesson=s02-m02-l09 title="Gradient-checked ridge regression"
Write `ridge_loss_grad(w, X, y, lam)` returning `(loss, grad)` for L(w) = mean((Xw − y)²) + lam·‖w‖², `numerical_grad(f, w, h=1e-6)` returning the central-difference gradient of a scalar function f at w (a new array; w unchanged on return), and `fit_ridge_gd(X, y, lam, lr, steps)` that starts at w = 0 and runs plain gradient descent, returning w. Finally write `ridge_closed_form(X, y, lam)` returning the exact minimiser by solving (XᵀX/n + lam·I) w = Xᵀy/n with `np.linalg.solve`.

@@starter
import numpy as np

def ridge_loss_grad(w, X, y, lam):
    pass


def numerical_grad(f, w, h=1e-6):
    pass


def fit_ridge_gd(X, y, lam, lr, steps):
    pass


def ridge_closed_form(X, y, lam):
    pass
@@check
import numpy as np
rng = np.random.default_rng(3)
X = rng.normal(size=(200, 4)); y = X @ np.array([1.0, -2.0, 0.5, 0.0]) + rng.normal(0, 0.1, 200)
w0 = rng.normal(size=4)
L, g = ridge_loss_grad(w0, X, y, 0.3)
assert np.isclose(L, np.mean((X @ w0 - y) ** 2) + 0.3 * w0 @ w0)
before = w0.copy()
num = numerical_grad(lambda w: ridge_loss_grad(w, X, y, 0.3)[0], w0)
assert np.allclose(w0, before), "numerical_grad must leave w unchanged"
assert np.allclose(g, num, atol=1e-5), "analytic gradient must match the numerical one"
w_cf = ridge_closed_form(X, y, 0.3)
assert np.allclose(ridge_loss_grad(w_cf, X, y, 0.3)[1], 0, atol=1e-10), "closed form must zero the gradient"
w_gd = fit_ridge_gd(X, y, 0.3, lr=0.1, steps=2000)
assert np.allclose(w_gd, w_cf, atol=1e-6), "gradient descent must converge to the closed form"
assert np.linalg.norm(ridge_closed_form(X, y, 10.0)) < np.linalg.norm(w_cf), "stronger penalty, smaller weights"
print("✓ Challenge 2 passed:", np.round(w_cf, 3))

@@exercise c3 level=challenge lesson=s02-m03-l14 title="Is model B really better? A paired bootstrap"
Write `paired_bootstrap(correct_a, correct_b, n_boot=5000, seed=0)` for two models evaluated on the **same** examples (boolean arrays saying whether each example was answered correctly). Using `rng = np.random.default_rng(seed)`, resample example indices with replacement `n_boot` times (`rng.integers(0, n, size=(n_boot, n))` in one call) and compute the accuracy difference B − A for each resample. Return a dict with `"diff"` (the observed B − A accuracy), `"ci"` (the 2.5th and 97.5th percentiles of the bootstrap differences, as a tuple) and `"p_better"` (the fraction of bootstrap differences that are > 0). Then write `verdict(result)` returning `"B better"` if the whole CI is above 0, `"A better"` if it's entirely below 0, else `"inconclusive"`.

@@starter
import numpy as np

def paired_bootstrap(correct_a, correct_b, n_boot=5000, seed=0):
    pass


def verdict(result):
    pass
@@check
import numpy as np
rng = np.random.default_rng(11)
n = 1000
base = rng.random(n) < 0.80
a = base.copy(); b = base.copy()
flip = rng.choice(np.where(~base)[0], 60, replace=False); b[flip] = True     # B fixes 60 of A's errors
r = paired_bootstrap(a, b)
assert np.isclose(r["diff"], 0.06)
lo, hi = r["ci"]
assert 0.04 < lo < 0.06 < hi < 0.08 and r["p_better"] == 1.0
assert verdict(r) == "B better"
assert verdict(paired_bootstrap(b, a)) == "A better"
c = base.copy(); c[np.where(base)[0][:5]] = False; c[np.where(~base)[0][:5]] = True   # 5 gains, 5 losses
assert verdict(paired_bootstrap(a, c)) == "inconclusive"
r2 = paired_bootstrap(a, b, n_boot=200, seed=5)
idx = np.random.default_rng(5).integers(0, n, size=(200, n))
ref = b[idx].mean(1) - a[idx].mean(1)
assert np.isclose(r2["ci"][0], np.percentile(ref, 2.5)) and np.isclose(r2["ci"][1], np.percentile(ref, 97.5)), "follow the specified resampling exactly"
print(f"✓ Challenge 3 passed: diff {r['diff']:.3f}, 95% CI ({lo:.3f}, {hi:.3f})")

@@exercise c4 level=challenge lesson=s02-m05-l10 title="A neural network that beats logistic regression"
Write `train_net(X, y, hidden=32, lr=0.05, epochs=300, seed=0)` that trains a two-layer network (tanh hidden layer, a single sigmoid output) on binary labels with **full-batch** gradient descent on the mean binary cross-entropy. Initialise from `np.random.default_rng(seed)`: W1 with Xavier std √(1/d), W2 with std √(1/hidden), zero biases. Return a function `predict_proba(X)`. Also write `macro_f1(y_true, y_pred)` returning the mean of the F1 scores of class 0 and class 1 (treat an undefined F1 as 0). On the two-moons data your network must beat a logistic regression's macro-F1 by at least 0.05 on held-out data.

@@starter
import numpy as np

def train_net(X, y, hidden=32, lr=0.05, epochs=300, seed=0):
    pass


def macro_f1(y_true, y_pred):
    pass
@@check
import numpy as np
from sklearn.datasets import make_moons
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score
X, y = make_moons(600, noise=0.2, random_state=0)
X_tr, y_tr, X_te, y_te = X[:400], y[:400], X[400:], y[400:]
yt = np.array([0, 0, 1, 1, 1]); yp = np.array([0, 1, 1, 1, 0])
assert np.isclose(macro_f1(yt, yp), f1_score(yt, yp, average="macro"))
assert np.isclose(macro_f1(np.array([1, 1]), np.array([1, 1])), 0.5), "an undefined F1 counts as 0"
predict_proba = train_net(X_tr, y_tr, epochs=3000, lr=0.5)
p = predict_proba(X_te)
assert p.shape == (200,) and np.all((p > 0) & (p < 1)), "return one probability per row"
net_f1 = macro_f1(y_te, (p > 0.5).astype(int))
lr_f1 = macro_f1(y_te, LogisticRegression().fit(X_tr, y_tr).predict(X_te))
assert net_f1 >= lr_f1 + 0.05, f"network {net_f1:.3f} vs logistic regression {lr_f1:.3f}"
print(f"✓ Challenge 4 passed: macro-F1 network {net_f1:.3f} vs logistic regression {lr_f1:.3f}")
