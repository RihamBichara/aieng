@@meta
id: s02-m01-exam
title: "Linear Algebra Exam"

@@section intro
This exam checks whether you can reason about vectors, matrices and their shapes, and use linear algebra the way AI engineers do: similarity, projections, solving and fitting, and eigen/SVD-based structure.

- **Part A:** 20 questions across all 15 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges in NumPy, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=predict lesson=s02-m01-l01
```python norun
X = np.arange(12).reshape(3, 4)
print(X[:, 1:3].shape, X.sum(axis=0).shape)
```

@@options
- `(3, 2) (3,)`
+ `(3, 2) (4,)`
- `(2, 3) (4,)`
- `(3, 3) (3,)`
@@explain
Columns 1 and 2 of all 3 rows give (3, 2). Summing over axis 0 (the rows) leaves one value per column: (4,).

@@quiz x2 type=mc lesson=s02-m01-l01
What is the memory needed for 500,000 embeddings of dimension 1,024 stored as `float16`?

@@options
- 512 MB
+ 1.024 GB
- 2.048 GB
- 4.096 GB
@@explain
500,000 × 1,024 × 2 bytes = 1,024,000,000 bytes ≈ 1.024 GB.

@@quiz x3 type=mc lesson=s02-m01-l02
An attention layer outputs 0.7·**v**₁ + 0.2·**v**₂ + 0.1·**v**₃. What kind of combination is this?

@@options
- A linear combination with weights summing to 0
+ A convex combination: non-negative weights that sum to 1
- An element-wise product
- A projection
@@explain
Softmax weights are non-negative and sum to 1, so the output is a weighted average of the value vectors.

@@quiz x4 type=predict lesson=s02-m01-l03
```python norun
x = np.array([3.0, -4.0])
print(np.linalg.norm(x, 1), np.linalg.norm(x))
```

@@options
- `5.0 7.0`
+ `7.0 5.0`
- `-1.0 5.0`
- `7.0 25.0`
@@explain
L1 = |3| + |−4| = 7; L2 = √(9 + 16) = 5.

@@quiz x5 type=scenario lesson=s02-m01-l03
k-means on raw `[salary_eur, years_experience]` produces clusters that split only by salary. What should you do first?

@@options
- Use more clusters
+ Standardise the features so both contribute comparably to Euclidean distance
- Switch to cosine similarity without changing anything else
- Remove the salary column
@@explain
Distances are dominated by the feature with the largest scale.

@@quiz x6 type=mc lesson=s02-m01-l04
Why should you call `np.linalg.solve(A, b)` rather than `np.linalg.inv(A) @ b`?

@@options
- `inv` only works for 2 × 2 matrices
+ `solve` is faster and numerically more accurate because it never forms the full inverse
- `solve` works for singular matrices
- They give different answers for well-conditioned A
@@explain
For well-conditioned systems the answers agree, but `solve` does less work and loses less precision.

@@quiz x7 type=predict lesson=s02-m01-l04
```python norun
A = np.array([[2.0, 3.0], [4.0, 6.0]])
print(round(np.linalg.det(A), 6), np.linalg.matrix_rank(A))
```

@@options
- `0.0 2`
+ `0.0 1`
- `24.0 2`
- `-12.0 1`
@@explain
2·6 − 3·4 = 0; the second row is twice the first, so the rank is 1.

@@quiz x8 type=mc lesson=s02-m01-l05
For non-zero vectors, **a**·**b** < 0 means the angle between them is…

@@options
- exactly 90°
- less than 90°
+ greater than 90°
- zero
@@explain
The sign of the dot product is the sign of cos θ.

@@quiz x9 type=debug lesson=s02-m01-l05
```python norun
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
angle = np.degrees(np.arccos(cos))
```
For two nearly identical vectors this sometimes returns `nan`. Fix?

@@options
- Use `np.arcsin`
+ Clip `cos` to [−1, 1] before `arccos`
- Normalise only `a`
- Multiply by 180/π instead of `np.degrees`
@@explain
Rounding can produce 1.0000000000000002, outside arccos's domain.

@@quiz x10 type=predict lesson=s02-m01-l06
```python norun
a = np.array([2.0, 2.0])
b = np.array([1.0, 0.0])
p = (a @ b) / (b @ b) * b
print(p, a - p)
```

@@options
- `[2. 2.] [0. 0.]`
+ `[2. 0.] [0. 2.]`
- `[1. 0.] [1. 2.]`
- `[0. 2.] [2. 0.]`
@@explain
The projection onto the x-axis keeps the x-part (2, 0); the rejection is the rest (0, 2), orthogonal to b.

@@quiz x11 type=mc lesson=s02-m01-l07
For L2-normalised vectors, which statement is true?

@@options
- Cosine similarity and Euclidean distance rank neighbours in opposite orders
+ Cosine similarity, dot product and Euclidean distance all produce the same ranking of neighbours
- Dot products are always zero
- Cosine similarity can exceed 1
@@explain
‖â − b̂‖² = 2 − 2 cos, and â·b̂ = cos.

@@quiz x12 type=scenario lesson=s02-m01-l07
Your semantic search suddenly returns irrelevant results after a deployment that "only updated the embedding model version". What's the most likely cause?

@@options
- The index ran out of memory
+ Stored document vectors came from the old model while queries use the new one
- Cosine similarity is not suitable for new models
- The top-k value changed
@@explain
Vectors from different models live in different spaces; re-embed the corpus.

@@quiz x13 type=mc lesson=s02-m01-l08
The product AB represents which transformation?

@@options
- A first, then B
+ B first, then A
- A and B applied simultaneously, in any order
- The inverse of A applied to B
@@explain
(AB)**x** = A(B**x**): read right to left.

@@quiz x14 type=predict lesson=s02-m01-l08
```python norun
A = np.array([[1, 2], [3, 4]])
B = np.array([[0, 1], [1, 0]])
print(A @ B)
```

@@options
- `[[0 2] [3 0]]`
+ `[[2 1] [4 3]]`
- `[[3 4] [1 2]]`
- `[[1 2] [3 4]]`
@@explain
Multiplying by B on the right swaps A's columns.

@@quiz x15 type=debug lesson=s02-m01-l09
A loss computes `np.mean((y_pred - y_true) ** 2)` with `y_pred` of shape (256, 1) and `y_true` of shape (256,). The loss looks plausible but training doesn't improve. What's wrong?

@@options
- The learning rate is too high
+ The subtraction broadcasts to (256, 256), comparing every prediction with every label
- Squaring is the wrong operation for regression
- The mean should be a sum
@@explain
Flatten one side (`y_pred.ravel()`) or reshape labels to (256, 1).

@@quiz x16 type=mc lesson=s02-m01-l09
Which expression divides each row of X (shape (n, d)) by its own sum, even when n = d?

@@options
- `X / X.sum(axis=1)`
+ `X / X.sum(axis=1, keepdims=True)`
- `X / X.sum(axis=0)`
- `X / X.sum()`
@@explain
`keepdims=True` gives an (n, 1) column that broadcasts across the d columns.

@@quiz x17 type=scenario lesson=s02-m01-l10
You fit y ≈ w₀ + w₁x₁ + w₂x₂ to 10,000 noisy observations. What's the right tool?

@@options
- `np.linalg.solve` on the 10,000 × 3 matrix
+ `np.linalg.lstsq` on a design matrix with a column of ones
- `np.linalg.inv` of the design matrix
- Gaussian elimination by hand
@@explain
More equations than unknowns and noisy data call for least squares; the ones column provides the intercept.

@@quiz x18 type=mc lesson=s02-m01-l11
A data matrix X of shape (1000, 6) has rank 4. What does that tell you?

@@options
- Four rows are duplicates
+ Two of the six features are linear combinations of the others
- The data has four classes
- PCA will fail
@@explain
The rank counts independent columns; 6 − 4 = 2 columns are redundant.

@@quiz x19 type=predict lesson=s02-m01-l12
```python norun
Q = np.zeros((4, 10, 32))
K = np.zeros((4, 10, 32))
print(np.einsum("btd,bsd->bts", Q, K).shape)
```

@@options
- `(4, 32, 32)`
+ `(4, 10, 10)`
- `(10, 10)`
- `(4, 10, 32)`
@@explain
`d` is summed over; the output keeps batch `b` and the two token axes `t` and `s`.

@@quiz x20 type=mc lesson=s02-m01-l14
The Hessian of a loss at a point has eigenvalues 2.1, 0.3 and −0.05. What kind of point is it?

@@options
- A strict local minimum
- A local maximum
+ A saddle point
- A point where the loss is zero
@@explain
Mixed signs: the loss curves upward along two directions and downward along one.

@@quiz x21 type=mc lesson=s02-m01-l13
Power iteration repeatedly computes **v** ← A**v** / ‖A**v**‖. What does it converge to (for a typical start)?

@@options
- The eigenvector with the smallest eigenvalue
+ The eigenvector whose eigenvalue has the largest absolute value
- The first column of A
- The zero vector
@@explain
The dominant eigen-component grows fastest and takes over.

@@quiz x22 type=scenario lesson=s02-m01-l15
You run PCA on the whole dataset, then split into train and test sets and evaluate a classifier on the PCA features. A reviewer objects. Why?

@@options
- PCA must use all components
+ Fitting PCA (mean and components) on the test data leaks information; fit it on training data only and apply it to the test set
- PCA can only be used for visualisation
- The classifier should be trained on the test set
@@explain
Every preprocessing step that learns from data must be fitted on the training split alone.

@@exercise c1 level=challenge lesson=s02-m01-l07 title="Deduplicate near-identical documents"
You receive document embeddings as rows of `E` `(n, d)`. Write `dedupe(E, threshold)` returning the **sorted list of row indices to keep**: go through the rows in order and keep a row only if its cosine similarity with **every previously kept row** is below `threshold`. Zero rows are always dropped. Vectorise the similarity computation for each candidate (no loop over the kept rows).

@@starter
import numpy as np

def dedupe(E, threshold):
    pass
@@check
import numpy as np
E = np.array([[1, 0, 0], [0.99, 0.01, 0], [0, 1, 0], [0, 0, 0], [0, 0.98, 0.05], [0, 0, 1], [-1, 0, 0]], dtype=float)
assert dedupe(E, 0.95) == [0, 2, 5, 6], f"got {dedupe(E, 0.95)}"
assert dedupe(E, 1.01) == [0, 1, 2, 4, 5, 6], "a threshold above 1 keeps every non-zero row"
rng = np.random.default_rng(0)
base = rng.normal(size=(20, 16))
noisy = np.vstack([base, base + 1e-3 * rng.normal(size=base.shape)])
assert dedupe(noisy, 0.999) == list(range(20)), "each noisy copy must be dropped"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s02-m01-l10 title="Polynomial fit with least squares"
Write `poly_fit(x, y, degree)` that fits y ≈ c₀ + c₁x + c₂x² + … + c_degree·x^degree by least squares and returns the coefficients `[c₀, c₁, …]` as a NumPy array. Build the design matrix yourself (columns 1, x, x², …) and use `np.linalg.lstsq`. Then write `poly_eval(coefs, x)`. Do not call `np.polyfit` or `np.polyval`.

@@starter
import numpy as np

def poly_fit(x, y, degree):
    pass


def poly_eval(coefs, x):
    pass
@@check
import numpy as np, inspect
x = np.linspace(-2, 2, 30)
c = poly_fit(x, 1 - 2 * x + 0.5 * x ** 2, 2)
assert np.allclose(c, [1, -2, 0.5]), f"got {c}"
assert np.allclose(poly_eval([1, -2, 0.5], np.array([0.0, 2.0])), [1, -1])
rng = np.random.default_rng(1)
y = 3 + x ** 3 + rng.normal(scale=0.1, size=x.size)
c3 = poly_fit(x, y, 3)
assert abs(c3[0] - 3) < 0.15 and abs(c3[3] - 1) < 0.1
assert np.allclose(c3[::-1], np.polyfit(x, y, 3)), "must match the least-squares solution"
src = inspect.getsource(poly_fit) + inspect.getsource(poly_eval)
assert "polyfit" not in src and "polyval" not in src, "build the design matrix yourself"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s02-m01-l15 title="PCA whitening and projection"
Write `pca_reduce(X_train, X_test, k)` that fits PCA on `X_train` only (centre with the training mean, SVD) and returns `(Z_train, Z_test, ratio)`: both sets projected onto the top `k` components, and the cumulative explained variance ratio of those `k` components (a float). Then write `whiten_train(X_train, k)` returning the projected training data scaled so that every component has variance 1 (divide each column by its standard deviation, using `ddof=1`).

@@starter
import numpy as np

def pca_reduce(X_train, X_test, k):
    pass


def whiten_train(X_train, k):
    pass
@@check
import numpy as np
rng = np.random.default_rng(2)
A = rng.normal(size=(6, 6))
Xtr = rng.normal(size=(300, 6)) @ A + 5
Xte = rng.normal(size=(50, 6)) @ A + 5
Ztr, Zte, ratio = pca_reduce(Xtr, Xte, 3)
assert Ztr.shape == (300, 3) and Zte.shape == (50, 3)
assert np.allclose(Ztr.mean(axis=0), 0), "training projections must be centred (fit on training data)"
assert not np.allclose(Zte.mean(axis=0), 0, atol=1e-3), "test data must use the TRAINING mean, so it is not exactly centred"
s = np.linalg.svd(Xtr - Xtr.mean(0), compute_uv=False)
assert np.isclose(ratio, (s[:3] ** 2).sum() / (s ** 2).sum())
v = np.var(Ztr, axis=0, ddof=1)
assert np.all(np.diff(v) <= 1e-9), "components must be ordered by decreasing variance"
W = whiten_train(Xtr, 3)
assert W.shape == (300, 3) and np.allclose(np.var(W, axis=0, ddof=1), 1)
C = np.cov(W, rowvar=False)
assert np.allclose(C, np.eye(3), atol=1e-8), "whitened components are uncorrelated with unit variance"
print("✓ Challenge 3 passed")
