@@meta
id: s04-m02-exam
title: "Losses, Optimizers & Regularisation Exam"

@@section intro
This exam checks whether you can train deep networks well: choosing and implementing stable losses (including imbalance, smoothing and contrastive objectives), optimising with momentum, Adam and AdamW under learning-rate schedules and clipping, and controlling overfitting and instability with dropout, early stopping, augmentation, batch normalisation and layer normalisation.

- **Part A:** 21 questions across all 9 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s04-m02-l01
Why is `logsumexp(z) − z_y` preferred to `−log(softmax(z)[y])` for cross-entropy?

@@options
- It is a different loss with better accuracy
+ It is the same quantity computed without overflow in exp or log(0), because the maximum logit is subtracted first
- It avoids computing gradients
- It only works for binary classification
@@explain
The log-sum-exp trick keeps every exponent ≤ 0.

@@quiz x2 type=predict lesson=s04-m02-l01
```python norun
import numpy as np
z, y = np.array([0.0, 50.0]), np.array([1.0, 1.0])
print((np.maximum(z, 0) - z * y + np.log1p(np.exp(-np.abs(z)))).round(4).tolist())
```

@@options
+ `[0.6931, 0.0]`
- `[0.0, 0.6931]`
- `[0.6931, 50.0]`
- `[1.0, 0.0]`
@@explain
A logit of 0 means p = 0.5 (loss ln 2); a logit of 50 with label 1 is essentially perfect.

@@quiz x3 type=mc lesson=s04-m02-l01
What is the gradient of Huber loss (δ = 1) with respect to the prediction for a residual of 5?

@@options
- 5
- 10
+ 1
- 0
@@explain
Beyond δ the gradient is clipped to ±δ.

@@quiz x4 type=mc lesson=s04-m02-l02
What does label smoothing with ε = 0.1 change about training?

@@options
- It removes 10% of the labels
+ The targets become (1 − ε)·one-hot + ε/k, so the model stops pushing the correct logit once its probability reaches that target, reducing overconfidence
- It multiplies the learning rate by 0.9
- It only affects the validation set
@@explain
The gradient becomes p − q instead of p − onehot.

@@quiz x5 type=scenario lesson=s04-m02-l02
A spam filter must output calibrated probabilities for a cost model. Spam is 2% of mail. Which approach is best?

@@options
- pos_weight = 49 and use the outputs as probabilities
+ Train unweighted (or recalibrate afterwards) and pick the threshold from validation data
- Oversample spam to 50% and use the outputs directly
- Focal loss with γ = 5
@@explain
Reweighting and resampling distort probabilities.

@@quiz x6 type=predict lesson=s04-m02-l02
```python norun
import numpy as np
p_t = np.array([0.95, 0.2])
print(np.round((1 - p_t) ** 2 * -np.log(p_t), 4).tolist())
```

@@options
+ `[0.0001, 1.03]`
- `[0.0513, 1.6094]`
- `[0.0025, 0.64]`
- `[0.0, 1.6094]`
@@explain
Focal loss (γ = 2, α = 1): the easy example's loss 0.0513 is multiplied by 0.0025; the hard one's 1.609 by 0.64.

@@quiz x7 type=mc lesson=s04-m02-l03
In InfoNCE, what plays the role of the "classes" for each query?

@@options
- The true labels of the dataset
+ The keys in the batch; the matching key is the correct class and the others are negatives
- Random noise vectors
- The query's own features
@@explain
InfoNCE is cross-entropy over a row of the similarity matrix.

@@quiz x8 type=debug lesson=s04-m02-l03
An embedding model trained with InfoNCE on L2-normalised vectors and no temperature (τ = 1) learns very slowly. Why?

@@options
- InfoNCE requires unnormalised vectors
+ Cosine logits lie in [−1, 1], so the softmax is nearly uniform and gradients are weak; divide by a small temperature (≈ 0.05)
- The batch is too large
- Normalisation removes all gradients
@@explain
The temperature sharpens the distribution over negatives.

@@quiz x9 type=mc lesson=s04-m02-l04
With momentum β = 0.9 (v = βv + g), how large does the velocity become under a constant gradient g?

@@options
- g
- 0.9 g
+ 10 g
- 100 g
@@explain
v → g/(1 − β).

@@quiz x10 type=mc lesson=s04-m02-l04
Why does plain SGD struggle on ill-conditioned problems?

@@options
+ The learning rate is limited by the steepest direction, so progress along flat directions is very slow and the iterate zig-zags
- SGD can't compute gradients in flat directions
- The batch size is always too small
- SGD has no learning rate
@@explain
Momentum and adaptive methods both help.

@@quiz x11 type=predict lesson=s04-m02-l05
```python norun
b2, t, g = 0.999, 1, 2.0
v = (1 - b2) * g * g
print(round(v, 4), round(v / (1 - b2 ** t), 4))
```

@@options
+ `0.004 4.0`
- `4.0 4.0`
- `0.004 0.004`
- `0.002 2.0`
@@explain
After one step the raw second moment is 0.001·g²; bias correction recovers g² = 4.

@@quiz x12 type=mc lesson=s04-m02-l05
In AdamW, how does the weight-decay term enter the update?

@@options
- It is added to the gradient before the moments are computed
+ It is applied directly to the parameters (θ −= η λ θ), outside the adaptive scaling
- It is divided by √v̂
- It replaces the learning rate
@@explain
Decoupled decay gives every weight the same decay rate.

@@quiz x13 type=scenario lesson=s04-m02-l05
You fine-tune a transformer with AdamW and weight decay 0.1 on all parameters. Training is a little worse than expected. Which change is most standard?

@@options
+ Exclude biases and LayerNorm/RMSNorm gains from weight decay using parameter groups
- Raise weight decay to 1.0
- Switch to AdaGrad
- Remove bias correction
@@explain
Normalisation gains and biases are conventionally not decayed.

@@quiz x14 type=mc lesson=s04-m02-l06
What is the main reason for learning-rate warmup with Adam?

@@options
- To make the final learning rate higher
+ Early second-moment estimates are unreliable and weights random, so full-size early steps can diverge
- To reduce memory use
- To replace gradient clipping
@@explain
Warmup ramps the learning rate from near zero.

@@quiz x15 type=predict lesson=s04-m02-l06
```python norun
import numpy as np
grads = [np.array([6.0]), np.array([8.0])]
norm = np.sqrt(sum((g ** 2).sum() for g in grads))
print(norm, [round(float(g[0] * 2.0 / norm), 2) for g in grads])
```

@@options
+ `10.0 [1.2, 1.6]`
- `14.0 [0.86, 1.14]`
- `10.0 [2.0, 2.0]`
- `10.0 [0.6, 0.8]`
@@explain
The global norm is 10; clipping to 2 scales both gradients by 0.2.

@@quiz x16 type=mc lesson=s04-m02-l07
With inverted dropout (p = 0.2), what happens to kept activations during training?

@@options
- They are unchanged
+ They are multiplied by 1/0.8 = 1.25, so the expected activation is unchanged
- They are multiplied by 0.8
- They are set to 1
@@explain
Scaling during training means inference needs no change.

@@quiz x17 type=scenario lesson=s04-m02-l07
Training loss keeps falling while validation loss has risen for 15 epochs since its minimum at epoch 22. What should your training loop have done?

@@options
- Continue to the planned 100 epochs
+ Early stopping (with patience) would have stopped and restored the weights from epoch 22
- Reset the optimiser
- Increase the learning rate
@@explain
Restore the best checkpoint, not the last one.

@@quiz x18 type=mc lesson=s04-m02-l08
What does BatchNorm use at inference time?

@@options
- The current batch's statistics
+ Running averages of the mean and variance collected during training
- No normalisation
- The statistics of the first training batch
@@explain
Eval mode makes each prediction independent of the batch.

@@quiz x19 type=debug lesson=s04-m02-l08
A model with BatchNorm trains fine with batch size 64, but when fine-tuned with batch size 2, accuracy collapses. Why?

@@options
- The learning rate must be doubled
+ Statistics from two examples are extremely noisy (and overwrite good running statistics); freeze BN statistics or use a batch-independent norm
- BatchNorm can't be fine-tuned
- Batch size must be odd
@@explain
Small batches are BatchNorm's main weakness.

@@quiz x20 type=mc lesson=s04-m02-l09
Which statement about LayerNorm is true?

@@options
- It keeps running statistics like BatchNorm
+ It normalises each example's (or token's) features independently, so it behaves identically in training and evaluation
- It normalises over the batch axis
- It has no learnable parameters
@@explain
That's why transformers use it.

@@quiz x21 type=predict lesson=s04-m02-l09
```python norun
import numpy as np
x = np.array([[2.0, 2.0, 2.0, 2.0]])
r = np.sqrt(np.mean(x ** 2, axis=-1, keepdims=True))
print((x / r).tolist())
```

@@options
+ `[[1.0, 1.0, 1.0, 1.0]]`
- `[[0.0, 0.0, 0.0, 0.0]]`
- `[[0.5, 0.5, 0.5, 0.5]]`
- `[[2.0, 2.0, 2.0, 2.0]]`
@@explain
RMSNorm divides by the RMS (2) without subtracting the mean; LayerNorm would give zeros here.

@@exercise c1 level=challenge lesson=s04-m02-l02 title="Weighted, label-smoothed cross-entropy"
Write `weighted_smoothed_ce(logits, y, class_w, eps)` returning `(loss, dlogits)` for logits `(n, k)`, integer labels `y` and class weights `class_w` (length k). Per example, the loss is the cross-entropy between `softmax(logits)` and the smoothed target `q = (1 − eps)·onehot(y) + eps/k`. The batch loss is the **weighted mean** `Σ_i w_{y_i} L_i / Σ_i w_{y_i}`. Return its exact gradient. Compute everything stably (finite for logits of ±1000).

@@starter
import numpy as np

def weighted_smoothed_ce(logits, y, class_w, eps):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
z = rng.normal(size=(6, 3)); y = np.array([0, 1, 2, 0, 0, 1]); w = np.array([0.5, 1.0, 3.0])
l, g = weighted_smoothed_ce(z, y, w, 0.1)
lp = z - np.log(np.exp(z).sum(1, keepdims=True))
q = np.full((6, 3), 0.1 / 3); q[np.arange(6), y] += 0.9
per = -(q * lp).sum(1)
assert np.isclose(l, np.sum(w[y] * per) / np.sum(w[y]))
assert g.shape == z.shape
for (i, j) in [(0, 0), (2, 2), (5, 1), (3, 2)]:
    zp = z.copy(); zp[i, j] += 1e-6; zm = z.copy(); zm[i, j] -= 1e-6
    num = (weighted_smoothed_ce(zp, y, w, 0.1)[0] - weighted_smoothed_ce(zm, y, w, 0.1)[0]) / 2e-6
    assert np.isclose(g[i, j], num, atol=1e-7), (i, j)
l1, _ = weighted_smoothed_ce(z, y, np.ones(3), 0.0)
assert np.isclose(l1, np.mean(np.log(np.exp(z).sum(1)) - z[np.arange(6), y])), "unit weights, eps=0: plain CE"
lb, gb = weighted_smoothed_ce(z * 1000, y, w, 0.1)
assert np.isfinite(lb) and np.all(np.isfinite(gb))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m02-l06 title="AdamW with warmup, cosine decay and clipping"
Write a class `Trainer(params, base_lr, warmup, total, max_norm, betas=(0.9, 0.999), eps=1e-8, weight_decay=0.0)` where `params` is a list of `(value, grad)` array pairs. Each call to `step()`:

1. sets the learning rate for the current 0-based step t: `base_lr·(t+1)/warmup` while `t < warmup`, then cosine decay from `base_lr` to 0 with `progress = min(1, (t − warmup)/max(1, total − warmup))`;
2. computes the global gradient norm over all grads; if it exceeds `max_norm`, scales **a copy** of each gradient by `max_norm / norm` (the caller's gradient arrays must not change);
3. applies AdamW (bias-corrected moments on the clipped gradients, decoupled decay `lr·weight_decay·θ`) in place;
4. returns `(lr, norm)` with the pre-clip norm, then increments t.

@@starter
import numpy as np

class Trainer:
    def __init__(self, params, base_lr, warmup, total, max_norm, betas=(0.9, 0.999), eps=1e-8, weight_decay=0.0):
        pass
@@check
import math
import numpy as np
w = np.array([1.0, -1.0]); g = np.array([3.0, 4.0])
tr = Trainer([(w, g)], base_lr=0.1, warmup=2, total=6, max_norm=1.0, weight_decay=0.5)
lr, norm = tr.step()
assert math.isclose(lr, 0.05) and math.isclose(norm, 5.0)
assert np.allclose(g, [3.0, 4.0]), "don't modify the caller's gradients"
gc = np.array([0.6, 0.8])
m = 0.1 * gc; v = 0.001 * gc ** 2
exp_w = np.array([1.0, -1.0]) - 0.05 * ((m / 0.1) / (np.sqrt(v / 0.001) + 1e-8) + 0.5 * np.array([1.0, -1.0]))
assert np.allclose(w, exp_w)
lr2, _ = tr.step(); assert math.isclose(lr2, 0.1)
lrs = [tr.step()[0] for _ in range(5)]
assert math.isclose(lrs[0], 0.1) and math.isclose(lrs[2], 0.05) and math.isclose(lrs[4], 0.0, abs_tol=1e-12), lrs
w2 = np.array([0.0]); g2 = np.array([0.1])
t2 = Trainer([(w2, g2)], base_lr=0.01, warmup=1, total=10, max_norm=1.0)
lr, n = t2.step()
assert math.isclose(n, 0.1) and np.allclose(w2, [-0.01]), "below max_norm: no clipping"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m02-l09 title="One normalisation layer, two axes"
Write a class `Norm(d, mode, eps=1e-5)` where `mode` is `"batch"` (statistics over every axis except the last, i.e. per feature, training mode only) or `"layer"` (statistics over the last axis, per example/token). It has parameters `gamma` (ones, shape `(d,)`) and `beta` (zeros), `forward(x)` for inputs of shape `(..., d)`, and `backward(dy)` returning `dx` and storing `self.dgamma`, `self.dbeta`. Use population variance. Raise `ValueError` for an unknown mode.

@@starter
import numpy as np

class Norm:
    def __init__(self, d, mode, eps=1e-5):
        pass
@@check
import numpy as np
rng = np.random.default_rng(1)
for mode in ["batch", "layer"]:
    nl = Norm(4, mode)
    nl.gamma = rng.normal(size=4); nl.beta = rng.normal(size=4)
    x = rng.normal(size=(3, 5, 4)) * 2 + 1; R = rng.normal(size=(3, 5, 4))
    y = nl.forward(x)
    xh = (y - nl.beta) / nl.gamma
    if mode == "batch":
        assert np.allclose(xh.reshape(-1, 4).mean(0), 0, atol=1e-8) and np.allclose(xh.reshape(-1, 4).std(0), 1, atol=1e-4)
    else:
        assert np.allclose(xh.mean(-1), 0, atol=1e-8) and np.allclose(xh.std(-1), 1, atol=1e-3)
    dx = nl.backward(R); dg, db = nl.dgamma.copy(), nl.dbeta.copy()
    L = lambda: float(np.sum(nl.forward(x) * R))
    for A, G in [(x, dx), (nl.gamma, dg), (nl.beta, db)]:
        for i in range(0, A.size, max(1, A.size // 12)):
            o = A.flat[i]; A.flat[i] = o + 1e-6; u = L(); A.flat[i] = o - 1e-6; d = L(); A.flat[i] = o
            assert np.isclose(G.flat[i], (u - d) / 2e-6, atol=1e-6), (mode, i)
try:
    Norm(4, "group"); raise AssertionError("unknown mode must raise")
except ValueError:
    pass
print("✓ Challenge 3 passed")
