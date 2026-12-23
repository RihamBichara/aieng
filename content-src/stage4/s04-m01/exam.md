@@meta
id: s04-m01-exam
title: "Neural Network Foundations Exam"

@@section intro
This exam checks whether you can build neural networks from their parts: perceptrons and their learning rule, multi-layer networks and why they need non-linearities, modular layers with forward and backward passes, parameter and memory budgets, initialisation, computational graphs, backward rules for common operations, gradient checking and a complete training loop.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s04-m01-l01
A perceptron with labels {0, 1} predicts 1 for a training example whose label is 0. What does the learning rule do?

@@options
- Adds the example to the weights
+ Subtracts η·x from the weights and η from the bias
- Leaves the weights unchanged
- Resets the weights to zero
@@explain
`y − ŷ = −1`, so `w += η(−1)x` and `b += η(−1)`.

@@quiz x2 type=predict lesson=s04-m01-l01
```python norun
import numpy as np
w, b = np.zeros(2), 0.0
for x, y in [(np.array([1.0, 1.0]), 0), (np.array([1.0, -1.0]), 1)]:
    y_hat = int(w @ x + b >= 0)
    w, b = w + (y - y_hat) * x, b + (y - y_hat)
print(w.tolist(), b)
```

@@options
+ `[0.0, -2.0] 0.0`
- `[-1.0, -1.0] -1.0`
- `[1.0, -1.0] 1.0`
- `[0.0, 0.0] 0.0`
@@explain
First example: predicted 1, label 0 → w = [−1, −1], b = −1. Second: z = −1 + 1 − 1 = −1 → predicted 0, label 1 → w = [−1, −1] + [1, −1] = [0, −2], b = 0.

@@quiz x3 type=mc lesson=s04-m01-l01
What does the perceptron convergence theorem require?

@@options
- Standardised inputs
- A learning rate below 0.01
+ Linearly separable training data
- At least one hidden layer
@@explain
With a separating hyperplane the number of mistakes is bounded by (R/γ)².

@@quiz x4 type=mc lesson=s04-m01-l02
Why do stacked linear layers without activations add no expressive power?

@@options
- They have too few parameters
+ The composition of affine maps is an affine map, so the stack equals one linear layer
- Gradients can't flow through them
- They only work with sigmoid outputs
@@explain
`(xW1 + b1)W2 + b2 = x(W1W2) + (b1W2 + b2)`.

@@quiz x5 type=predict lesson=s04-m01-l02
```python norun
import numpy as np
step = lambda z: (z >= 0).astype(int)
X = np.array([[0, 1], [1, 1]])
H = step(X @ np.array([[1, 1], [1, 1]]) + np.array([-0.5, -1.5]))
print(H.tolist())
```

@@options
+ `[[1, 0], [1, 1]]`
- `[[0, 0], [1, 1]]`
- `[[1, 1], [1, 1]]`
- `[[1, 0], [0, 1]]`
@@explain
The hidden units compute OR and AND: (0,1) → OR 1, AND 0; (1,1) → both 1.

@@quiz x6 type=mc lesson=s04-m01-l02
Which statement about the universal approximation theorem is correct?

@@options
- It guarantees gradient descent finds the best weights
- It requires at least three hidden layers
+ It says a wide enough one-hidden-layer network *can* approximate any continuous function on a bounded region, but not how to find the weights or how well it generalises
- It only applies to linear activations
@@explain
Existence, not learnability or generalisation.

@@quiz x7 type=mc lesson=s04-m01-l03
In a `Linear` layer with `Y = X W + b`, what is `dX` given `dY`?

@@options
- `X.T @ dY`
+ `dY @ W.T`
- `dY.sum(axis=0)`
- `W @ dY`
@@explain
`dX` has X's shape `(n, d_in)`: `(n, d_out) @ (d_out, d_in)`.

@@quiz x8 type=debug lesson=s04-m01-l03
A `Sequential.backward` loops `for layer in self.layers: dY = layer.backward(dY)`. What is wrong?

@@options
- Nothing
+ It runs the layers in forward order; backward must use `reversed(self.layers)`
- It should call `forward` again first
- It should return the input instead
@@explain
Gradients flow from the loss back to the first layer.

@@quiz x9 type=mc lesson=s04-m01-l03
Why do layers expose parameters as `(value, grad)` pairs?

@@options
- To save memory
+ So an optimiser can update any network generically without knowing its architecture
- Because NumPy requires pairs
- To make the forward pass faster
@@explain
The optimiser just loops `p -= lr * g`.

@@quiz x10 type=predict lesson=s04-m01-l04
```python norun
sizes = [100, 50, 10]
print(sum(a * b + b for a, b in zip(sizes[:-1], sizes[1:])))
```

@@options
+ `5560`
- `5500`
- `5060`
- `160`
@@explain
100·50 + 50 = 5,050; 50·10 + 10 = 510; total 5,560.

@@quiz x11 type=mc lesson=s04-m01-l04
About how many bytes per parameter does float32 training with Adam need, before activations?

@@options
- 4
- 8
+ 16
- 32
@@explain
Weights, gradients and two moment estimates, 4 bytes each.

@@quiz x12 type=mc lesson=s04-m01-l04
Which initialisation keeps activation scale roughly constant in a deep ReLU network?

@@options
- All zeros
- N(0, 0.01²)
- Xavier with variance 1/n_in
+ He: variance 2/n_in
@@explain
ReLU halves the second moment; He compensates.

@@quiz x13 type=scenario lesson=s04-m01-l04
A model should predict a house price and a probability that the house sells within a month. What outputs and losses fit?

@@options
- One softmax over two units
+ Two heads: a linear output with MSE/Huber for price, and one logit with BCE-with-logits for the sale probability
- Two sigmoid outputs with MSE
- One linear output with cross-entropy
@@explain
Each target gets the output layer and loss for its type.

@@quiz x14 type=mc lesson=s04-m01-l05
In reverse-mode differentiation, what is a node's adjoint?

@@options
- Its value in the forward pass
+ The derivative of the final output with respect to that node
- The derivative of the node with respect to the inputs
- The number of times it is used
@@explain
Adjoints are computed from the output backwards.

@@quiz x15 type=predict lesson=s04-m01-l05
```python norun
x, y = 2.0, 5.0
a = x * y
f = a * x
f_bar = 1.0
a_bar = f_bar * x
x_bar = a_bar * y + f_bar * a
print(x_bar)
```

@@options
+ `20.0`
- `10.0`
- `4.0`
- `25.0`
@@explain
f = x²y so df/dx = 2xy = 20: x contributes through `a` (x·y = 10) and directly (a = 10).

@@quiz x16 type=mc lesson=s04-m01-l05
Why does deep learning use reverse mode?

@@options
- It needs no memory
+ The loss is one scalar depending on millions of parameters; one backward pass gives all their gradients
- Forward mode can't handle non-linear functions
- Reverse mode is exact and forward mode isn't
@@explain
Both are exact; reverse wins when outputs are few and inputs many.

@@quiz x17 type=mc lesson=s04-m01-l06
`Y = X + b` with `X` of shape (64, 8) and `b` of shape (1, 8). What is `db`?

@@options
- `dY[0:1]`
+ `dY.sum(axis=0, keepdims=True)`
- `dY.mean(axis=0, keepdims=True)`
- `dY`
@@explain
Sum over the broadcast axis, keeping the size-1 dimension.

@@quiz x18 type=predict lesson=s04-m01-l06
```python norun
import numpy as np
dE = np.zeros(3)
np.add.at(dE, np.array([1, 1, 2]), np.array([1.0, 2.0, 3.0]))
print(dE.tolist())
```

@@options
+ `[0.0, 3.0, 3.0]`
- `[0.0, 2.0, 3.0]`
- `[1.0, 2.0, 3.0]`
- `[0.0, 1.0, 3.0]`
@@explain
`np.add.at` accumulates both contributions to index 1.

@@quiz x19 type=debug lesson=s04-m01-l06
A gradient check in float32 reports relative errors around 1e-2 everywhere, but in float64 they are 1e-9. What's going on?

@@options
- The backward pass has a bug that only shows in float32
+ float32 rounding error divided by ε swamps the finite difference; check in float64
- The learning rate is too high
- Gradient checks don't work for matrices
@@explain
Always gradient-check in float64.

@@quiz x20 type=mc lesson=s04-m01-l07
A 5-class classifier's loss at initialisation is 9.7. What does that suggest?

@@options
- The model is already well trained
+ Something is wrong with the output scale or initialisation (or softmax is applied twice); it should start near ln 5 ≈ 1.61
- The batch size is too small
- That is the expected starting loss
@@explain
Small random output weights give near-uniform predictions and loss ≈ ln k.

@@quiz x21 type=scenario lesson=s04-m01-l07
Your new model can't drive the loss on a single batch of 32 examples below 1.0, even after 2,000 steps. What should you do next?

@@options
- Train on the full dataset for longer
- Add more data
+ Look for a bug in the model, loss or backward pass (gradient-check each layer) before any full training run
- Increase the validation set
@@explain
A correct model and loop can memorise a small batch.

@@exercise c1 level=challenge lesson=s04-m01-l01 title="A multi-class perceptron"
Write `train_multiclass(X, y, k, epochs)` for integer labels `0..k-1`. Keep a weight matrix `W` of shape `(k, d)` and bias vector `b` of shape `(k,)`, both starting at zero. For each example **in order**, predict `pred = argmax(W @ x + b)` (ties go to the lowest class index, which is what `np.argmax` does). If `pred != y`: `W[y] += x`, `b[y] += 1`, `W[pred] -= x`, `b[pred] -= 1`. Run exactly `epochs` passes, but stop early after an epoch with no mistakes.

Return `(W, b, mistakes_per_epoch)`.

@@starter
import numpy as np

def train_multiclass(X, y, k, epochs):
    pass
@@check
import numpy as np
X = np.array([[1.0, 0.0], [0.0, 1.0], [-1.0, -1.0]])
y = np.array([0, 1, 2])
W, b, h = train_multiclass(X, y, 3, 10)
assert W.shape == (3, 2) and b.shape == (3,)
assert h == [2, 1, 0], h
assert np.allclose(W, [[2.0, 0.0], [-1.0, 1.0], [-1.0, -1.0]]) and np.allclose(b, [-1.0, 0.0, 1.0]), (W, b)
rng = np.random.default_rng(0)
C = np.array([[3.0, 0.0], [-3.0, 3.0], [-3.0, -3.0], [3.0, 4.0]])
yy = rng.integers(0, 4, 200)
XX = C[yy] + rng.normal(0, 0.5, (200, 2))
W, b, h = train_multiclass(XX, yy, 4, 100)
assert h[-1] == 0 and np.all(np.argmax(XX @ W.T + b, axis=1) == yy)
W2, b2, h2 = train_multiclass(XX, yy, 4, 1)
assert len(h2) == 1
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m01-l06 title="Residual and sigmoid layers"
Write three layer classes with `forward(X)`, `backward(dY)` and `params()` (a list of `(value, grad)` pairs):

- `Linear(W, b)`: stores float copies of `W` and `b`, gradients `dW`, `db` updated **in place** (`self.dW[...] = ...`) in backward.
- `Sigmoid()`: no parameters; `backward` returns `dY * s * (1 − s)`.
- `Residual(inner)`: wraps any layer whose input and output shapes match; forward returns `X + inner.forward(X)`; backward must account for **both** paths; `params()` returns the inner layer's params.

@@starter
import numpy as np

class Linear:
    def __init__(self, W, b):
        pass


class Sigmoid:
    pass


class Residual:
    def __init__(self, inner):
        self.inner = inner
@@check
import numpy as np
rng = np.random.default_rng(3)
W, b = rng.normal(size=(4, 4)), rng.normal(size=4)
lin = Linear(W, b)
W[0, 0] = 99.0
assert lin.W[0, 0] != 99.0, "store copies of W and b"
class _Seq:
    def __init__(self, *ls): self.ls = ls
    def forward(self, X):
        for l in self.ls: X = l.forward(X)
        return X
    def backward(self, d):
        for l in reversed(self.ls): d = l.backward(d)
        return d
    def params(self): return [p for l in self.ls for p in l.params()]
block = Residual(_Seq(Linear(rng.normal(size=(4, 4)), rng.normal(size=4)), Sigmoid()))
X = rng.normal(size=(5, 4)); R = rng.normal(size=(5, 4))
out = block.forward(X)
inner = block.inner
assert np.allclose(out, X + 1 / (1 + np.exp(-(X @ inner.ls[0].W + inner.ls[0].b))))
dX = block.backward(R)
ps = block.params()
assert len(ps) == 2 and ps[0][0] is inner.ls[0].W
gW = ps[0][1].copy(); dW_ref = ps[0][1]
L = lambda: float(np.sum(block.forward(X) * R))
def num(A):
    g = np.zeros_like(A)
    for i in range(A.size):
        o = A.flat[i]; A.flat[i] = o + 1e-6; u = L(); A.flat[i] = o - 1e-6; d = L(); A.flat[i] = o; g.flat[i] = (u - d) / 2e-6
    return g
assert np.allclose(dX, num(X), atol=1e-6), "the skip path must add dY to dX"
assert np.allclose(gW, num(inner.ls[0].W), atol=1e-6)
block.forward(X); block.backward(2 * R)
assert ps[0][1] is dW_ref and np.allclose(ps[0][1], 2 * gW), "update gradients in place"
assert Sigmoid().params() == []
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m01-l07 title="Train an MLP classifier end to end"
Write `train_mlp(Xtr, ytr, Xva, yva, hidden, epochs, lr, batch_size=32, seed=0)` for integer labels. Build a one-hidden-layer ReLU network with `k = max(ytr) + 1` outputs: `W1` He-initialised (std `sqrt(2/d)`), `W2` with std 0.01, zero biases, all drawn from `rng = np.random.default_rng(seed)`. Train with softmax cross-entropy and plain SGD on shuffled mini-batches (a new permutation each epoch from the same `rng`). After each epoch compute validation loss and accuracy.

Return a dict with `"initial_val_loss"` (before any training), `"val_loss"` and `"val_acc"` (lists, one entry per epoch), and `"best_params"`: copies of `[W1, b1, W2, b2]` from the epoch with the lowest validation loss.

@@starter
import numpy as np

def train_mlp(Xtr, ytr, Xva, yva, hidden, epochs, lr, batch_size=32, seed=0):
    pass
@@check
import numpy as np
rng = np.random.default_rng(10)
n = 800
X = rng.uniform(-1.5, 1.5, (n, 2))
r = np.sqrt((X ** 2).sum(1))
y = np.where(r < 0.7, 0, np.where(r < 1.2, 1, 2)).astype(np.intp)
res = train_mlp(X[:600], y[:600], X[600:], y[600:], hidden=32, epochs=60, lr=0.5)
assert abs(res["initial_val_loss"] - np.log(3)) < 0.05, res["initial_val_loss"]
assert len(res["val_loss"]) == 60 and len(res["val_acc"]) == 60
assert max(res["val_acc"]) > 0.9, max(res["val_acc"])
W1, b1, W2, b2 = res["best_params"]
assert W1.shape == (2, 32) and W2.shape == (32, 3) and b1.shape == (32,) and b2.shape == (3,)
H = np.maximum(0, X[600:] @ W1 + b1); z = H @ W2 + b2
z = z - z.max(1, keepdims=True); p = np.exp(z) / np.exp(z).sum(1, keepdims=True)
best_loss = -np.mean(np.log(p[np.arange(200), y[600:]]))
assert np.isclose(best_loss, min(res["val_loss"])), "best_params must be copies from the best epoch"
again = train_mlp(X[:600], y[:600], X[600:], y[600:], hidden=32, epochs=3, lr=0.5)
assert np.allclose(again["val_loss"], res["val_loss"][:3]), "runs must be reproducible from the seed"
print("✓ Challenge 3 passed")
