@@meta
id: s02-m05-exam
title: "Deep Learning Fundamentals Exam"

@@section intro
This exam checks the foundations of neural networks: neurons and layers, initialisation, backpropagation by hand and in vectorised form, gradient-descent variants, learning rates and optimisers, activation functions, vanishing and exploding gradients, building a network from scratch, and debugging training.

- **Part A:** 22 questions across all 11 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges in NumPy, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s02-m05-l01
A single neuron with a sigmoid activation and cross-entropy loss is equivalent to which model?

@@options
- k-nearest neighbours
+ Logistic regression
- Linear regression
- A decision tree
@@explain
Weighted sum + bias, then sigmoid.

@@quiz x2 type=mc lesson=s02-m05-l01
Why can't a single linear neuron solve XOR?

@@options
- It has too many parameters
+ Its decision boundary is a single straight line, and XOR's classes aren't linearly separable
- XOR needs a softmax
- The learning rate is too small
@@explain
A hidden layer is needed.

@@quiz x3 type=predict lesson=s02-m05-l02
```python norun
import numpy as np
X = np.ones((32, 10)); W = np.ones((10, 4)); b = np.zeros(4)
print((X @ W + b).shape)
```

@@options
+ `(32, 4)`
- `(10, 4)`
- `(32, 10)`
- `(4, 32)`
@@explain
(batch, inputs) @ (inputs, units) → (batch, units).

@@quiz x4 type=mc lesson=s02-m05-l02
What happens if you stack several linear layers with no activation between them?

@@options
- The network becomes more expressive with each layer
+ The stack collapses to a single linear map
- Training becomes impossible
- The output becomes a probability
@@explain
W₂(W₁x) = (W₂W₁)x.

@@quiz x5 type=mc lesson=s02-m05-l03
Why must weights not all be initialised to zero?

@@options
- Zero weights cause NaNs
+ All hidden units then compute the same thing and receive the same gradients, so they never differentiate
- It makes the network too large
- Biases can't be zero either
@@explain
Random initialisation breaks symmetry.

@@quiz x6 type=predict lesson=s02-m05-l03
```python norun
print(64 * 32 + 32 + 32 * 10 + 10)
```

@@options
+ `2410`
- `2400`
- `2048`
- `3082`
@@explain
Parameters of a 64 → 32 → 10 network.

@@quiz x7 type=mc lesson=s02-m05-l04
In backpropagation, how is the gradient at a node with two outgoing branches computed?

@@options
- Take the larger of the two
+ Add the gradients from both branches
- Multiply them
- Use only the first branch
@@explain
The multivariable chain rule sums over paths.

@@quiz x8 type=predict lesson=s02-m05-l04
```python norun
x, w, b = 2.0, 3.0, 1.0
z = w * x + b            # forward
dL_dz = 0.5              # upstream gradient
print(dL_dz * x, dL_dz * w, dL_dz)
```

@@options
+ `1.0 1.5 0.5`
- `1.5 1.0 0.5`
- `0.5 0.5 0.5`
- `2.0 3.0 1.0`
@@explain
∂z/∂w = x, ∂z/∂x = w, ∂z/∂b = 1.

@@quiz x9 type=mc lesson=s02-m05-l05
For a softmax output with cross-entropy loss averaged over n examples, what is the gradient with respect to the logits?

@@options
- P · (1 − P)
+ (P − Y)/n, with Y one-hot
- Y − P
- log P
@@explain
The famous simple form that fused loss functions exploit.

@@quiz x10 type=debug lesson=s02-m05-l05
A dense layer's backward pass computes `dW = dZ @ X.T`. With X of shape (n, d) and dZ of shape (n, k), what's wrong?

@@options
- Nothing
+ The shapes don't match W (d, k); it should be `X.T @ dZ`
- It should be `dZ.T @ X.T`
- dW should be summed over the batch first
@@explain
Gradients have the shape of their parameters.

@@quiz x11 type=mc lesson=s02-m05-l06
Compared with full-batch gradient descent, what does mini-batch gradient descent give you?

@@options
- Exact gradients
+ Many cheaper, noisier updates per epoch that use hardware efficiently
- No need for a learning rate
- Guaranteed convergence to the global minimum
@@explain
The standard choice for deep learning.

@@quiz x12 type=predict lesson=s02-m05-l06
```python norun
import math
print(math.ceil(10_000 / 64))
```

@@options
+ `157`
- `156`
- `64`
- `10000`
@@explain
The last batch is partial.

@@quiz x13 type=mc lesson=s02-m05-l07
On L = ½λθ² with λ = 8, which learning rate diverges?

@@options
- 0.05
- 0.2
+ 0.3
- 0.01
@@explain
Stability needs lr < 2/λ = 0.25.

@@quiz x14 type=mc lesson=s02-m05-l07
Why is AdamW preferred over Adam with an L2 penalty in the loss?

@@options
- AdamW needs no learning rate
+ It applies weight decay directly to the weights, unaffected by Adam's per-parameter scaling
- It uses less memory
- It has no momentum
@@explain
Decoupled weight decay.

@@quiz x15 type=scenario lesson=s02-m05-l07
A transformer's loss spikes in the first 50 steps of training at lr = 3e-4 with AdamW. What's the standard fix?

@@options
- Switch to SGD
+ Add a learning-rate warm-up (and gradient clipping)
- Remove weight decay
- Increase the learning rate
@@explain
Early Adam statistics are noisy; warm-up eases in.

@@quiz x16 type=mc lesson=s02-m05-l08
What is the maximum derivative of the sigmoid function?

@@options
- 1
+ 0.25
- 0.5
- It's unbounded
@@explain
At z = 0: σ(0)(1 − σ(0)) = 0.25.

@@quiz x17 type=mc lesson=s02-m05-l08
Which activation is typical in modern LLM feed-forward layers?

@@options
- Sigmoid
- Step function
+ GELU or SiLU (often gated, as SwiGLU)
- Softmax
@@explain
Smooth ReLU-like activations.

@@quiz x18 type=predict lesson=s02-m05-l09
```python norun
import numpy as np
g = np.array([0.0, 12.0, 5.0])
n = np.linalg.norm(g)
print(np.round(g * min(1.0, 1.3 / n), 2))
```

@@options
+ `[0.  1.2 0.5]`
- `[ 0. 12.  5.]`
- `[0.  1.3 1.3]`
- `[0.   0.92 0.38]`
@@explain
‖g‖ = 13, clipped to 1.3: everything is scaled by 0.1.

@@quiz x19 type=mc lesson=s02-m05-l09
Why do residual connections help train very deep networks?

@@options
- They reduce the number of parameters
+ The identity path lets gradients reach early layers even when the branch's gradients are small
- They replace activation functions
- They normalise the inputs
@@explain
h + F(h) has gradient 1 + ∂F/∂h.

@@quiz x20 type=mc lesson=s02-m05-l10
What is a good sanity check of the initial loss for a 5-class softmax classifier with small output weights?

@@options
- 0
+ About ln 5 ≈ 1.61
- About 5
- About 0.2
@@explain
Uniform predictions give −ln(1/5).

@@quiz x21 type=scenario lesson=s02-m05-l11
A network trained for an hour reaches 11% accuracy on a 10-class task, and it also can't memorise 20 training examples. What's the next step?

@@options
- Train for a day instead
+ Hunt for a bug: check label alignment, gradients (gradient check) and that parameters actually update
- Add more layers
- Collect more data
@@explain
A working network memorises a tiny batch.

@@quiz x22 type=debug lesson=s02-m05-l11
```python norun
perm_x = rng.permutation(n); perm_y = rng.permutation(n)
X, y = X[perm_x], y[perm_y]
```
What does this shuffling code break?

@@options
- Nothing; shuffling is good
+ Inputs and labels are shuffled with different permutations, so labels no longer match their inputs
- It runs too slowly
- It shuffles only the first epoch
@@explain
Use one permutation for both.

@@exercise c1 level=challenge lesson=s02-m05-l05 title="A Dense layer with a correct backward pass"
Implement `class Dense` with `__init__(self, d_in, d_out, seed=0)` (weights `self.W` from `np.random.default_rng(seed)` with He std √(2/d_in), biases `self.b` zeros), `forward(self, X)` (cache X, return XW + b), and `backward(self, dout)` which stores `self.dW` and `self.db` and returns the gradient with respect to X. Also write `relu_forward(Z)` returning `(A, cache)` and `relu_backward(dA, cache)`. Finally write `softmax_ce(Z, y)` returning `(loss, dZ)` for the mean cross-entropy of integer labels y (numerically stable for large logits). Everything is checked against finite differences.

@@starter
import numpy as np

class Dense:
    def __init__(self, d_in, d_out, seed=0):
        pass

    def forward(self, X):
        pass

    def backward(self, dout):
        pass


def relu_forward(Z):
    pass


def relu_backward(dA, cache):
    pass


def softmax_ce(Z, y):
    pass
@@check
import numpy as np
rng = np.random.default_rng(5)
l1, l2 = Dense(6, 8, seed=1), Dense(8, 4, seed=2)
assert l1.W.shape == (6, 8) and np.allclose(l1.b, 0) and abs(l1.W.std() - np.sqrt(2 / 6)) < 0.25
X = rng.normal(size=(10, 6)); y = rng.integers(0, 4, 10)
def loss_fn():
    A, _ = relu_forward(l1.forward(X)); return softmax_ce(l2.forward(A), y)[0]
A, cache = relu_forward(l1.forward(X)); loss, dZ = softmax_ce(l2.forward(A), y)
dX = l1.backward(relu_backward(l2.backward(dZ), cache))
for layer in (l1, l2):
    for P, G in ((layer.W, layer.dW), (layer.b, layer.db)):
        num = np.zeros_like(P)
        for idx in np.ndindex(P.shape):
            old = P[idx]; P[idx] = old + 1e-6; lp = loss_fn(); P[idx] = old - 1e-6; lm = loss_fn(); P[idx] = old
            num[idx] = (lp - lm) / 2e-6
        assert np.allclose(G, num, atol=1e-6), "parameter gradients must match finite differences"
numX = np.zeros_like(X)
for idx in np.ndindex(X.shape):
    old = X[idx]; X[idx] = old + 1e-6; lp = loss_fn(); X[idx] = old - 1e-6; lm = loss_fn(); X[idx] = old
    numX[idx] = (lp - lm) / 2e-6
assert np.allclose(dX, numX, atol=1e-6), "input gradient must match finite differences"
big, dbig = softmax_ce(np.array([[1000.0, 0.0], [0.0, 1000.0]]), np.array([0, 0]))
assert np.isfinite(big) and np.isclose(big, 500.0) and np.all(np.isfinite(dbig))
print(f"✓ Challenge 1 passed: loss {loss:.4f}")

@@exercise c2 level=challenge lesson=s02-m05-l07 title="Adam with warm-up, cosine decay and clipping"
Write `lr_at(t, peak, warmup, total, floor=0.0)` (linear warm-up peak·(t + 1)/warmup for t < warmup, then cosine decay to floor with progress clipped to [0, 1]) and `class AdamW` with `__init__(self, lr_fn, b1=0.9, b2=0.999, eps=1e-8, weight_decay=0.0, max_norm=None)` and `step(self, params, grads)`. Each `step` must: increment its counter t (starting at 1 for the first step), clip the grads by **global norm** to `max_norm` when given, update the Adam moments with bias correction, and apply `p -= lr·(m̂/(√ŝ + eps) + weight_decay·p)` **in place** with lr = `lr_fn(t - 1)`. It returns the global gradient norm before clipping.

@@starter
import numpy as np

def lr_at(t, peak, warmup, total, floor=0.0):
    pass


class AdamW:
    def __init__(self, lr_fn, b1=0.9, b2=0.999, eps=1e-8, weight_decay=0.0, max_norm=None):
        pass

    def step(self, params, grads):
        pass
@@check
import numpy as np
assert np.isclose(lr_at(0, 1.0, 10, 110), 0.1) and np.isclose(lr_at(9, 1.0, 10, 110), 1.0)
assert np.isclose(lr_at(60, 1.0, 10, 110), 0.5) and np.isclose(lr_at(500, 1.0, 10, 110, 0.05), 0.05)
p = np.array([2.0, -1.0]); opt = AdamW(lambda t: 0.1)
n = opt.step([p], [np.array([0.3, -0.4])])
assert np.isclose(n, 0.5) and np.allclose(p, [1.9, -0.9]), "first bias-corrected Adam step has size lr per coordinate"
q = np.array([1.0]); AdamW(lambda t: 0.1, weight_decay=0.5).step([q], [np.array([0.0])])
assert np.isclose(q[0], 0.95), "decoupled weight decay: p -= lr * wd * p"
r = np.array([0.0, 0.0]); o2 = AdamW(lambda t: 0.01, max_norm=1.0)
n2 = o2.step([r], [np.array([30.0, 40.0])])
assert np.isclose(n2, 50.0)
assert np.isclose(o2.m[0][0], 0.1 * 0.6) and np.isclose(o2.m[0][1], 0.1 * 0.8), "moments must use the clipped gradient"
seen = []
o3 = AdamW(lambda t: (seen.append(t), 0.05)[1])
x = np.array([3.0, -2.0]); A = np.diag([1.0, 20.0])
for _ in range(400):
    o3.step([x], [A @ x])
assert seen[:3] == [0, 1, 2] and o3.t == 400
assert 0.5 * x @ A @ x < 1e-3, "Adam should minimise this quadratic"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s02-m05-l10 title="Train a two-layer network on digits"
Write `train_mlp(X_tr, y_tr, X_va, y_va, hidden=64, lr=1e-3, lam=1e-4, batch=32, epochs=60, patience=8, seed=0)`. Standardise inputs with the **training** mean and std (replace zero stds by 1), initialise a ReLU → softmax network from `np.random.default_rng(seed)` (W1 He-initialised, W2 with std 0.01, zero biases), and train it with mini-batch Adam on mean cross-entropy + (lam/2)(‖W1‖² + ‖W2‖²), shuffling with the same generator each epoch. Track the validation loss each epoch, keep a **copy** of the best parameters and stop after `patience` epochs without improvement. Return a function `predict(X)` that standardises raw inputs with the training statistics and returns class indices using the best parameters. It must reach at least 0.96 accuracy on held-out digits.

@@starter
import numpy as np

def train_mlp(X_tr, y_tr, X_va, y_va, hidden=64, lr=1e-3, lam=1e-4, batch=32, epochs=60, patience=8, seed=0):
    pass
@@check
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
X, y = load_digits(return_X_y=True)
X_tmp, X_te, y_tmp, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=1)
X_tr, X_va, y_tr, y_va = train_test_split(X_tmp, y_tmp, test_size=0.2, stratify=y_tmp, random_state=1)
predict = train_mlp(X_tr, y_tr, X_va, y_va)
pred = predict(X_te)
assert pred.shape == y_te.shape
acc = np.mean(pred == y_te)
assert acc >= 0.96, f"held-out accuracy {acc:.3f}"
assert np.mean(predict(X_tr) == y_tr) > 0.98
print(f"✓ Challenge 3 passed: test accuracy {acc:.3f}")
