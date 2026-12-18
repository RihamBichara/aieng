@@meta
id: s02-m02-exam
title: "Calculus Exam"

@@section intro
This exam checks whether you can work with derivatives the way training code does: rates of change, derivatives of ML functions, partial derivatives, gradients and Jacobians, gradient descent, gradient checking and the chain rule through a network.

- **Part A:** 20 questions across all 12 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges in NumPy, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=s02-m02-l01
What does the secant slope (f(x + h) − f(x))/h approach as h → 0?

@@options
- f(x)
+ f′(x), the slope of the tangent at x
- 0
- f(x + h)
@@explain
That limit is the definition of the derivative.

@@quiz x2 type=mc lesson=s02-m02-l01
Why does a central difference with h = 1e-14 give a poor derivative in float64?

@@options
- Central differences only work for polynomials
+ f(x + h) and f(x − h) agree in almost every digit, so their difference is mostly rounding noise, which the tiny h then magnifies
- h must be an integer
- float64 can't represent 1e-14
@@explain
Use h ≈ 1e-5 for central differences.

@@quiz x3 type=mc lesson=s02-m02-l02
What is d/dx (x³·eˣ)?

@@options
- 3x²·eˣ
+ eˣ(3x² + x³)
- x³·eˣ
- 3x²
@@explain
Product rule: 3x²eˣ + x³eˣ.

@@quiz x4 type=predict lesson=s02-m02-l02
```python norun
# f(x) = x**3 - 3*x ; f'(x) = 3x² − 3 ; f''(x) = 6x
for x in (-1, 1):
    print(x, "max" if 6 * x < 0 else "min")
```

@@options
+ `-1 max` then `1 min`
- `-1 min` then `1 max`
- `-1 max` then `1 max`
- `-1 min` then `1 min`
@@explain
Both are critical points; negative curvature at −1 makes it a maximum.

@@quiz x5 type=mc lesson=s02-m02-l03
For p = σ(z) and binary cross-entropy loss with label y, what is ∂L/∂z?

@@options
- (p − y)/(p(1 − p))
+ p − y
- σ′(z)
- y − p
@@explain
The p(1 − p) factors cancel.

@@quiz x6 type=scenario lesson=s02-m02-l03
A hidden layer uses sigmoid activations and its pre-activations are mostly around ±8. What happens to its gradients?

@@options
- They become very large
+ They become tiny, because σ is saturated there and σ′ ≈ 0
- They become exactly 1
- Nothing changes
@@explain
σ′(8) ≈ 0.0003.

@@quiz x7 type=predict lesson=s02-m02-l04
```python norun
xs = np.linspace(0, 1, 4)
ys = np.linspace(0, 1, 6)
X, Y = np.meshgrid(xs, ys)
print(X.shape)
```

@@options
- `(4, 6)`
+ `(6, 4)`
- `(24,)`
- `(4, 4)`
@@explain
One row per y value, one column per x value.

@@quiz x8 type=mc lesson=s02-m02-l04
On a contour plot of a loss, long thin ellipses indicate…

@@options
- a saddle point
+ an ill-conditioned valley that makes gradient descent zig-zag
- a perfectly round bowl
- a non-differentiable loss
@@explain
One direction is much steeper than the other.

@@quiz x9 type=mc lesson=s02-m02-l05
For f(x, y) = x²y + eʸ, what is ∂f/∂y?

@@options
- 2xy
+ x² + eʸ
- 2xy + eʸ
- x²
@@explain
Treat x as a constant.

@@quiz x10 type=predict lesson=s02-m02-l05
```python norun
import numpy as np
x = np.array([1.0, 2.0, 3.0]); y = np.array([2.0, 4.0, 6.0])
w, b = 1.0, 0.0
e = w * x + b - y
print(2 * np.mean(e * x))
```

@@options
- -4.0
+ -9.333 (approximately)
- 9.333
- -2.0
@@explain
e = [−1, −2, −3]; e·x = [−1, −4, −9], mean −14/3, times 2 ≈ −9.33: increase w.

@@quiz x11 type=mc lesson=s02-m02-l06
What is the shape of the Jacobian of a layer mapping ℝ¹²⁸ → ℝ⁶⁴?

@@options
- (128, 64)
+ (64, 128)
- (64,)
- (128, 128)
@@explain
Outputs × inputs.

@@quiz x12 type=mc lesson=s02-m02-l06
Why do rows of the softmax Jacobian sum to zero?

@@options
- Softmax outputs are all equal
+ The outputs always sum to 1, so increasing one logit can only move probability between outputs
- The Jacobian is diagonal
- Softmax is linear
@@explain
J = diag(p) − ppᵀ, and Σⱼ(pᵢδᵢⱼ − pᵢpⱼ) = pᵢ − pᵢ = 0.

@@quiz x13 type=mc lesson=s02-m02-l07
For f(**x**) = **x**ᵀA**x** with A not symmetric, what is ∇f?

@@options
- 2A**x**
+ (A + Aᵀ)**x**
- A**x**
- Aᵀ**x**
@@explain
2A**x** only holds for symmetric A.

@@quiz x14 type=predict lesson=s02-m02-l07
```python norun
import numpy as np
g = np.array([6.0, 8.0])   # gradient at a point
u = np.array([0.0, 1.0])
print(g @ u, np.linalg.norm(g))
```

@@options
- `6.0 10.0`
+ `8.0 10.0`
- `14.0 10.0`
- `8.0 14.0`
@@explain
The directional derivative along y is 8; the steepest rate is ‖∇f‖ = 10.

@@quiz x15 type=mc lesson=s02-m02-l08
Gradient descent on f(x) = 5x² (curvature f″ = 10) diverges for learning rates above…

@@options
- 1
+ 0.2
- 0.1
- 10
@@explain
Stable only for η < 2/λ = 2/10.

@@quiz x16 type=scenario lesson=s02-m02-l08
Linear regression trained by gradient descent converges extremely slowly. One feature is in euros (thousands), another is a 0/1 flag. What should you do first?

@@options
- Add more training steps only
+ Standardise the features so the loss surface is better conditioned
- Remove the intercept
- Switch the loss to MAE
@@explain
Comparable scales allow one learning rate to work in all directions.

@@quiz x17 type=mc lesson=s02-m02-l09
A gradient check gives an elementwise ratio analytic/numeric of exactly −1. What's the bug?

@@options
- A missing factor of 2
+ A sign error
- A kink in ReLU
- float32 precision
@@explain
Opposite gradients mean the sign is flipped (relative error ≈ 1).

@@quiz x18 type=mc lesson=s02-m02-l10
x reaches L through u = x² and v = 3x, with L = u + uv. What is dL/dx?

@@options
- (1 + v)·2x
+ (1 + v)·2x + u·3
- u·3
- 2x + 3
@@explain
Add the contribution of each path.

@@quiz x19 type=mc lesson=s02-m02-l11
In a computational graph, what does a max(a, b) node do in the backward pass?

@@options
- Sends the gradient to both inputs
+ Routes the upstream gradient to the larger input and sends 0 to the other
- Multiplies by the other input
- Divides the gradient by 2
@@explain
The smaller input had no influence on the output.

@@quiz x20 type=mc lesson=s02-m02-l12
In a batched 2-layer network, which expression gives ∂L/∂W₁ (W₁ stored as (in, out))?

@@options
- δ₁ Xᵀ
+ Xᵀ δ₁
- X δ₁
- W₂ᵀ δ₁
@@explain
(d, n)(n, h) = (d, h), W₁'s shape, summing over the batch.

@@exercise c1 level=challenge lesson=s02-m02-l09 title="Gradient checker with a report"
Write `check_gradients(loss, grads, params, h=1e-5)` where `params` is a dict of NumPy arrays, `loss()` takes no arguments and reads the **current** values in `params` (so you must modify them in place and restore them), and `grads` is a dict of analytic gradients with the same keys. Return a dict mapping each key to its relative error ‖a − n‖ / max(‖a‖ + ‖n‖, 1e-12). The params must be unchanged afterwards.

@@starter
import numpy as np

def check_gradients(loss, grads, params, h=1e-5):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
p = {"w": rng.normal(size=(3, 2)), "b": rng.normal(size=2)}
X = rng.normal(size=(5, 3))
loss = lambda: float(np.sum(np.tanh(X @ p["w"] + p["b"]) ** 2))
T = np.tanh(X @ p["w"] + p["b"]); G = 2 * T * (1 - T ** 2)
good = {"w": X.T @ G, "b": G.sum(0)}
before = {k: v.copy() for k, v in p.items()}
r = check_gradients(loss, good, p)
assert set(r) == {"w", "b"} and all(v < 1e-7 for v in r.values()), f"correct gradients should pass: {r}"
assert all(np.array_equal(p[k], before[k]) for k in p), "params must be restored"
bad = {"w": good["w"], "b": -good["b"]}
r2 = check_gradients(loss, bad, p)
assert r2["w"] < 1e-7 and abs(r2["b"] - 1) < 1e-6, "a sign error gives relative error 1 for that key only"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s02-m02-l08 title="Gradient descent with backtracking"
Write `gd_backtracking(f, grad, x0, lr0=1.0, max_steps=500, tol=1e-8)` that does gradient descent where each step starts with learning rate `lr0` and halves it until the step decreases f (accept the step when `f(x - lr * g) < f(x)`; give up halving below `1e-12`). Stop when ‖g‖ < tol. Return `(x, n_steps)`, where `n_steps` counts accepted steps.

@@starter
import numpy as np

def gd_backtracking(f, grad, x0, lr0=1.0, max_steps=500, tol=1e-8):
    pass
@@check
import numpy as np
f = lambda v: v[0] ** 2 + 50 * v[1] ** 2
grad = lambda v: np.array([2 * v[0], 100 * v[1]])
x, n = gd_backtracking(f, grad, [3.0, 1.0])
assert np.allclose(x, 0, atol=1e-6), f"should reach the minimum, got {x}"
assert 0 < n <= 500
r = lambda v: (1 - v[0]) ** 2 + 10 * (v[1] - v[0] ** 2) ** 2
rg = lambda v: np.array([-2 * (1 - v[0]) - 40 * v[0] * (v[1] - v[0] ** 2), 20 * (v[1] - v[0] ** 2)])
x2, _ = gd_backtracking(r, rg, [-1.0, 1.0], max_steps=5000)
assert np.allclose(x2, [1, 1], atol=1e-3), f"should solve the banana function, got {x2}"
x3, n3 = gd_backtracking(f, grad, [0.0, 0.0])
assert n3 == 0, "no steps at a zero gradient"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s02-m02-l12 title="Backprop through a ReLU network with softmax output"
For a 2-layer classifier with ReLU hidden units and softmax cross-entropy output, write `grads(params, X, y)` returning `(loss, g)` where `loss` is the mean cross-entropy and `g` a dict of gradients for `"W1"`, `"b1"`, `"W2"`, `"b2"`. Forward: H = relu(X W1 + b1), Z = H W2 + b2, P = softmax(Z) row-wise (stable), loss = mean(−log P[i, y[i]]). `y` holds integer class labels. Use the shortcut ∂loss/∂Z = (P − onehot(y))/n.

@@starter
import numpy as np

def grads(params, X, y):
    pass
@@check
import numpy as np
rng = np.random.default_rng(1)
X = rng.normal(size=(8, 4)); y = rng.integers(0, 3, size=8)
p = {"W1": rng.normal(size=(4, 5)), "b1": rng.normal(size=5) + 0.3, "W2": rng.normal(size=(5, 3)), "b2": rng.normal(size=3)}
loss, g = grads(p, X, y)
H = np.maximum(0, X @ p["W1"] + p["b1"]); Z = H @ p["W2"] + p["b2"]
Pm = np.exp(Z - Z.max(1, keepdims=True)); Pm /= Pm.sum(1, keepdims=True)
assert np.isclose(loss, -np.mean(np.log(Pm[np.arange(8), y])))
for k, P in p.items():
    assert g[k].shape == P.shape, f"{k} gradient has the wrong shape"
    num = np.zeros_like(P)
    for idx in np.ndindex(P.shape):
        old = P[idx]
        P[idx] = old + 1e-6; lp = grads(p, X, y)[0]
        P[idx] = old - 1e-6; lm = grads(p, X, y)[0]
        P[idx] = old
        num[idx] = (lp - lm) / 2e-6
    assert np.allclose(g[k], num, atol=1e-6), f"{k} gradient disagrees with finite differences"
big = {k: v * 100 for k, v in p.items()}
lb, _ = grads(big, X, y)
assert np.isfinite(lb), "softmax must be stable for large logits"
print("✓ Challenge 3 passed")
