@@meta
id: s02-m04-exam
title: "Machine Learning Fundamentals Exam"

@@section intro
This exam checks the core of classic machine learning: framing tasks, honest evaluation (splits, leakage, cross-validation), the bias–variance trade-off and regularisation, losses, linear and logistic regression, and choosing and computing metrics.

- **Part A:** 22 questions across all 19 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges in NumPy/scikit-learn, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s02-m04-l01
Which is a hyperparameter rather than a learned parameter?

@@options
- A logistic regression coefficient
+ The regularisation strength C
- A k-means centroid
- A neuron's bias
@@explain
Hyperparameters are set before training and chosen on validation data.

@@quiz x2 type=mc lesson=s02-m04-l02
Support tickets can be tagged with any of "billing", "bug" and "urgent" simultaneously. What output layer fits?

@@options
- A softmax over the three tags
+ Three independent sigmoids (multi-label)
- A single linear output
- k-means with k = 3
@@explain
Softmax would force tags to compete.

@@quiz x3 type=mc lesson=s02-m04-l03
Why must features be scaled before k-NN?

@@options
- k-NN only accepts values in [0, 1]
+ Distances are dominated by the features with the largest numeric ranges
- Scaling reduces k
- It makes training faster
@@explain
Standardise so each feature contributes comparably.

@@quiz x4 type=predict lesson=s02-m04-l04
```python norun
import numpy as np
X = np.array([[0.0], [2.0], [9.0], [11.0]])
labels = np.array([0, 0, 1, 1])
C = np.array([X[labels == j].mean(0) for j in range(2)])
print(C.ravel(), ((X - C[labels]) ** 2).sum())
```

@@options
+ `[ 1. 10.] 4.0`
- `[ 1. 10.] 2.0`
- `[0. 9.] 8.0`
- `[ 5.5  5.5] 101.0`
@@explain
Centroids are cluster means; each point is 1 away from its centroid, so inertia = 4.

@@quiz x5 type=mc lesson=s02-m04-l05
Where should a PCA step be fitted when evaluating a model with cross-validation?

@@options
- On all the data, once, before CV
+ Inside a pipeline, so it's fitted on each training fold only
- On the test set
- PCA doesn't need fitting
@@explain
Fitting on all rows leaks validation information.

@@quiz x6 type=scenario lesson=s02-m04-l06
A model predicting next quarter's customer churn is evaluated with a random split of historical rows. What split should you use instead?

@@options
- Stratified random split
+ A time-based split: train on earlier periods, test on later ones
- Leave-one-out
- No split; use training accuracy
@@explain
Evaluate the way the model will be used.

@@quiz x7 type=mc lesson=s02-m04-l07
Which feature is target leakage for predicting loan default at application time?

@@options
- Applicant's income
- Loan amount requested
+ Number of late-payment reminders sent
- Employment length
@@explain
Reminders exist only after payments are missed.

@@quiz x8 type=debug lesson=s02-m04-l07
A colleague selects the 20 features most correlated with the label using all the data, then runs 5-fold CV and gets 0.93 accuracy on what turns out to be random labels. What went wrong?

@@options
- Too few folds
+ Feature selection used every fold's labels; it must happen inside the CV training folds (a pipeline)
- Logistic regression overfits random labels
- Accuracy is the wrong metric
@@explain
Selection is a fit and must not see validation labels.

@@quiz x9 type=mc lesson=s02-m04-l08
Why is the best mean CV score from a 200-candidate grid search optimistic?

@@options
- CV always overestimates
+ The maximum of many noisy estimates is biased upward; confirm on a test set or use nested CV
- The grid was too small
- Folds were stratified
@@explain
Selection bias.

@@quiz x10 type=predict lesson=s02-m04-l08
```python norun
from sklearn.model_selection import KFold
import numpy as np
print([len(v) for _, v in KFold(3).split(np.zeros(8))])
```

@@options
+ `[3, 3, 2]`
- `[2, 3, 3]`
- `[3, 2, 3]`
- `[2, 2, 4]`
@@explain
The first 8 mod 3 = 2 folds get an extra row.

@@quiz x11 type=mc lesson=s02-m04-l09
Training error 1%, validation error 15%. Which remedy targets the problem?

@@options
- A more flexible model
+ More training data or stronger regularisation
- Fewer training examples
- Removing the validation set
@@explain
A large gap means high variance.

@@quiz x12 type=mc lesson=s02-m04-l10
Why does L1 regularisation produce exactly-zero weights?

@@options
- It uses a bigger penalty
+ Its constant-size pull toward zero drives small weights all the way to zero (corners of the L1 ball)
- It removes features before training
- It has no gradient
@@explain
Ridge shrinks smoothly instead.

@@quiz x13 type=mc lesson=s02-m04-l10
In scikit-learn's LogisticRegression, which setting regularises most strongly?

@@options
- C = 100
- C = 1
+ C = 0.01
- C has no effect
@@explain
C is the inverse regularisation strength.

@@quiz x14 type=scenario lesson=s02-m04-l11
Training and validation error have converged at 22% as the dataset grows. Will doubling the data help much?

@@options
- Yes, always
+ Probably not: converged curves at high error mean high bias; improve the model or features
- Only with early stopping
- Yes, if the test set also doubles
@@explain
Learning-curve diagnosis.

@@quiz x15 type=mc lesson=s02-m04-l12
You need a latency prediction that is exceeded only 10% of the time. Which loss should you train with?

@@options
- MSE
- MAE
+ Pinball loss with τ = 0.9
- Cross-entropy
@@explain
Quantile regression targets a percentile.

@@quiz x16 type=predict lesson=s02-m04-l13
```python norun
import numpy as np
z = np.array([1.0, 3.0, 0.0])
logp = z - z.max() - np.log(np.exp(z - z.max()).sum())
print(round(-logp[1], 3))
```

@@options
+ `0.17`
- `3.0`
- `0.845`
- `1.17`
@@explain
The true class has the largest logit, so its loss −log p is small: log(e^−2 + 1 + e^−3) ≈ 0.1699, printed as 0.17.

@@quiz x17 type=mc lesson=s02-m04-l14
Gradient descent on unscaled features [area_m2, income_eur] crawls or diverges. Why?

@@options
- Linear regression has no gradient
+ Very different feature scales make the loss bowl elongated, so no single learning rate suits all directions
- The intercept is missing
- MSE is not convex
@@explain
Standardise first, then map weights back.

@@quiz x18 type=mc lesson=s02-m04-l15
A logistic regression coefficient for "number of links" is 0.7. What does it mean?

@@options
- Each link raises spam probability by 0.7
+ Each extra link multiplies the odds of spam by about e^0.7 ≈ 2
- 70% of emails with links are spam
- Links cause spam
@@explain
Coefficients act on the log-odds.

@@quiz x19 type=mc lesson=s02-m04-l16
A moderation classifier flags 400 posts, 300 of which are harmful; there were 600 harmful posts. Precision and recall?

@@options
+ 0.75 and 0.5
- 0.5 and 0.75
- 0.75 and 0.75
- 0.6 and 0.5
@@explain
300/400 and 300/600.

@@quiz x20 type=scenario lesson=s02-m04-l17
A fraud model has ROC-AUC 0.98 with 0.05% fraud, but 95% of flagged transactions are legitimate. What should you report alongside AUC?

@@options
- Nothing; AUC is sufficient
+ Precision at the operating threshold and the precision–recall curve (average precision)
- Training accuracy
- R²
@@explain
ROC ignores the base rate.

@@quiz x21 type=mc lesson=s02-m04-l18
What does a test-set R² of 0 mean?

@@options
- The model is perfect
+ It predicts no better than always predicting the mean of the test targets
- It explains all the variance
- The metric is undefined
@@explain
R² compares with the mean baseline.

@@quiz x22 type=mc lesson=s02-m04-l19
Why compare candidate models on the same CV folds?

@@options
- It is faster
+ So differences reflect the models rather than fold luck, enabling paired per-fold comparison
- scikit-learn requires it
- To avoid stratification
@@explain
Share one splitter with a fixed seed.

@@exercise c1 level=challenge lesson=s02-m04-l08 title="Leak-free cross-validation by hand"
Write `cv_accuracy_no_leak(X, y, k=5, seed=0, C=1.0)` that runs stratified k-fold CV (`StratifiedKFold(k, shuffle=True, random_state=seed)`) for a logistic regression **without using Pipeline**: in each fold compute the mean and standard deviation of the **training fold only**, standardise both the training and validation rows with them (replace any zero std by 1), fit `LogisticRegression(C=C, max_iter=2000)` and record validation accuracy. Return the array of fold accuracies.

@@starter
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold

def cv_accuracy_no_leak(X, y, k=5, seed=0, C=1.0):
    pass
@@check
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_breast_cancer(return_X_y=True)
ours = cv_accuracy_no_leak(X, y)
ref = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)), X, y,
                      cv=StratifiedKFold(5, shuffle=True, random_state=0))
assert ours.shape == (5,) and np.allclose(ours, ref), "must match a scaler fitted inside each fold"
Xc = np.column_stack([X[:, :3], np.ones(len(X))])
assert np.all(np.isfinite(cv_accuracy_no_leak(Xc, y, k=3))), "a constant column must not produce NaNs"
print(f"✓ Challenge 1 passed: {ours.mean():.3f}")

@@exercise c2 level=challenge lesson=s02-m04-l15 title="Regularised logistic regression with a validation-chosen threshold"
Write `train_and_threshold(X_train, y_train, X_val, y_val, lam=1.0, lr=0.5, steps=4000)`. Train binary logistic regression by full-batch gradient descent from zeros on the mean cross-entropy plus (lam / (2n))·‖**w**‖² (gradient Xᵀ(p − y)/n + lam·**w**/n; the bias is not penalised), using a numerically stable sigmoid. Then, on the validation set, choose the threshold among the distinct validation probabilities that maximises F1 (predict 1 when p ≥ t; ties → the lowest threshold). Return `(w, b, threshold, val_f1)`.

@@starter
import numpy as np

def train_and_threshold(X_train, y_train, X_val, y_val, lam=1.0, lr=0.5, steps=4000):
    pass
@@check
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score
rng = np.random.default_rng(0)
X = rng.normal(size=(1500, 6)); true_w = np.array([2.0, -1.0, 0.5, 0.0, 0.0, 1.0])
y = (rng.random(1500) < 1 / (1 + np.exp(-(X @ true_w - 2.5)))).astype(int)
Xtr, ytr, Xva, yva = X[:1000], y[:1000], X[1000:], y[1000:]
w, b, t, f1 = train_and_threshold(Xtr, ytr, Xva, yva, lam=1.0)
ref = LogisticRegression(C=1.0, max_iter=5000, tol=1e-10).fit(Xtr, ytr)
assert np.allclose(w, ref.coef_[0], atol=1e-3) and np.isclose(b, ref.intercept_[0], atol=1e-3)
p = 1 / (1 + np.exp(-(Xva @ w + b)))
best = max(f1_score(yva, (p >= u).astype(int)) for u in np.unique(p))
assert np.isclose(f1, best) and np.isclose(f1_score(yva, (p >= t).astype(int)), f1)
assert t < 0.5, "with rare positives the F1-optimal threshold is below 0.5"
print(f"✓ Challenge 2 passed: threshold {t:.3f}, F1 {f1:.3f}")

@@exercise c3 level=challenge lesson=s02-m04-l16 title="Average precision from scratch"
Write `average_precision(y, scores)` computing the area under the precision–recall curve the way scikit-learn does: sort the distinct scores in decreasing order; for each threshold t (predict 1 when score ≥ t) compute precision Pₜ and recall Rₜ; then AP = Σ (Rₜ − R_previous)·Pₜ with R_previous starting at 0. Also write `precision_at_k(y, scores, k)` returning the fraction of positives among the k highest-scoring items (ties broken by original order: use a stable sort on −scores).

@@starter
import numpy as np

def average_precision(y, scores):
    pass


def precision_at_k(y, scores, k):
    pass
@@check
import numpy as np
from sklearn.metrics import average_precision_score
rng = np.random.default_rng(1)
for _ in range(5):
    y = (rng.random(400) < 0.1).astype(int); s = np.round(y * 1.2 + rng.normal(0, 1, 400), 1)
    assert np.isclose(average_precision(y, s), average_precision_score(y, s))
assert np.isclose(average_precision([1, 0, 1, 0], [0.9, 0.8, 0.7, 0.1]), (0.5 * 1.0 + 0.5 * 2 / 3))
assert precision_at_k([1, 0, 1, 0, 1], [0.9, 0.8, 0.7, 0.6, 0.5], 3) == 2 / 3
assert precision_at_k([0, 1, 1], [0.5, 0.5, 0.1], 1) == 0.0, "ties keep the original order"
print("✓ Challenge 3 passed")
