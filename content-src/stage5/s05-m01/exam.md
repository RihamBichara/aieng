@@meta
id: s05-m01-exam
title: "Tensors & Autograd Exam"

@@section intro
This exam checks whether you understand what a PyTorch tensor is and how autograd works inside: tensor creation, dtypes, type promotion and memory sharing with NumPy; shapes, strides, views and broadcasting; scalar and tensor autograd engines with broadcasting-aware backward rules; and the tools that control autograd (`no_grad`, `detach`, hooks, in-place operations and custom Functions).

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=s05-m01-l01
Which constructor always shares memory with its NumPy argument?

@@options
- `torch.tensor(arr)`
+ `torch.from_numpy(arr)`
- `torch.as_tensor(arr, dtype=torch.float32)` when `arr` is float64
- `torch.zeros_like(arr)`
@@explain
`from_numpy` never copies. `as_tensor` shares only when no dtype or device change is needed; `torch.tensor` always copies.

@@quiz x2 type=predict lesson=s05-m01-l01
```python norun
import torch, numpy as np
a = torch.from_numpy(np.array([1.0, 2.0]))
b = torch.tensor([1.0, 2.0])
print(a.dtype, b.dtype, (a + b).dtype)
```

@@options
+ `torch.float64 torch.float32 torch.float64`
- `torch.float32 torch.float32 torch.float32`
- `torch.float64 torch.float64 torch.float64`
- `torch.float64 torch.float32 torch.float32`
@@explain
NumPy's float64 is kept by `from_numpy`; Python floats become float32; two tensors of the same category promote to the wider type.

@@quiz x3 type=mc lesson=s05-m01-l01
A model has 1.3 billion parameters. How much memory do its weights need in bfloat16?

@@options
- 1.3 GB
+ 2.6 GB
- 5.2 GB
- 10.4 GB
@@explain
2 bytes per parameter × 1.3 × 10⁹ = 2.6 GB (5.2 GB in float32).

@@quiz x4 type=debug lesson=s05-m01-l01
`loss_fn = nn.CrossEntropyLoss(); loss_fn(logits, torch.tensor([0., 2., 1.]))` gives a confusing error for logits of shape `(3, 5)`. What's wrong?

@@options
- The logits must be probabilities
+ Class-index targets must be int64 (`torch.tensor([0, 2, 1])`); float targets are treated as class probabilities and must then have shape `(3, 5)`
- The targets must be one-hot int64
- The loss needs `reduction="sum"`
@@explain
Index targets: `(N,)` int64. Probability targets: `(N, C)` float.

@@quiz x5 type=mc lesson=s05-m01-l02
A contiguous tensor has shape `(2, 3, 4)`. What are the strides of `x.permute(2, 0, 1)`?

@@options
- `(12, 4, 1)`
+ `(1, 12, 4)`
- `(4, 12, 1)`
- `(6, 2, 1)`
@@explain
Permuting reorders the strides along with the shape: `(12, 4, 1)` → `(1, 12, 4)`.

@@quiz x6 type=predict lesson=s05-m01-l02
```python norun
import torch
x = torch.zeros(4, 1)
print(x.expand(4, 3).stride(), x.repeat(1, 3).stride())
```

@@options
+ `(1, 0) (3, 1)`
- `(3, 1) (3, 1)`
- `(1, 0) (1, 0)`
- `(1, 1) (3, 1)`
@@explain
`expand` reuses the column with stride 0 (no memory); `repeat` materialises a contiguous `(4, 3)` tensor.

@@quiz x7 type=mc lesson=s05-m01-l02
Why does `x.T.view(-1)` raise while `x.T.reshape(-1)` works?

@@options
- `view` only accepts positive sizes
+ After a transpose the elements aren't in row-major order, so no single stride can walk them in the flattened order; `reshape` falls back to copying
- `reshape` is an alias that ignores the transpose
- `view` requires float tensors
@@explain
`view` never copies, so it can only express layouts that the existing strides allow.

@@quiz x8 type=scenario lesson=s05-m01-l02
A teammate's MSE loss stays stuck at roughly the variance of the targets, with predictions of shape `(256, 1)` and targets of shape `(256,)`. Which single line most likely fixes it?

@@options
- `torch.manual_seed(0)`
+ `pred = pred.squeeze(-1)` before computing the loss (and an assertion that shapes match)
- `loss = loss.sum()`
- `targets = targets.float()`
@@explain
`(256, 1) − (256,)` broadcasts to `(256, 256)`, so the loss compares every prediction with every target.

@@quiz x9 type=mc lesson=s05-m01-l03
In a `Value`-style engine, why does `backward()` build a topological order instead of using the order in which nodes were created?

@@options
- Creation order isn't available in Python
+ It works from the output alone: the depth-first search finds exactly the nodes that affect the output and an order in which every node follows its parents; reversing it guarantees each gradient is complete before it's passed on
- Topological order is faster to compute
- To sort nodes by value
@@explain
The tape in Stage 4 recorded the order explicitly; a graph of objects has to recover it.

@@quiz x10 type=predict lesson=s05-m01-l03
```python norun
import torch
a = torch.tensor(3.0, requires_grad=True)
b = a * a + a
b.backward()
print(a.grad)
```

@@options
+ `tensor(7.)`
- `tensor(6.)`
- `tensor(4.)`
- `tensor(10.)`
@@explain
db/da = 2a + 1 = 7. `a` is used three times; every use contributes.

@@quiz x11 type=mc lesson=s05-m01-l03
What does "define-by-run" mean?

@@options
- The model must be defined before it runs, like a static graph
+ The graph is recorded while the forward code runs, so loops and `if` statements are differentiated along the path actually taken
- Gradients are computed during the forward pass
- Only functions decorated with `@torch.compile` can be differentiated
@@explain
That's PyTorch's eager mode, and it's why ordinary Python control flow works in models.

@@quiz x12 type=debug lesson=s05-m01-l03
A training loop calls `loss.backward()` and `optimizer.step()` every iteration but never `optimizer.zero_grad()`. What do you observe?

@@options
- Nothing: gradients are reset by `step()`
+ Gradients keep accumulating, so updates grow step after step, as if the learning rate kept increasing, and training usually diverges
- An error on the second iteration
- Training is identical but slower
@@explain
`backward()` adds to `.grad`; only `zero_grad()` clears it.

@@quiz x13 type=mc lesson=s05-m01-l04
`h = x @ W + b` with `b` of shape `(1, 64)` and `h` of shape `(32, 64)`. How is `∂L/∂b` computed from `g = ∂L/∂h`?

@@options
- `g` itself
+ `g.sum(axis=0, keepdims=True)`, shape `(1, 64)`
- `g.mean(axis=0, keepdims=True)`
- `g.sum(axis=1)`
@@explain
Sum over the stretched size-1 dimension, keeping it so the gradient has `b`'s exact shape.

@@quiz x14 type=predict lesson=s05-m01-l04
```python norun
import torch
x = torch.ones(2, 3, requires_grad=True)
y = (x * 2).sum(dim=1)
y.backward(torch.tensor([1.0, 10.0]))
print(x.grad.tolist())
```

@@options
+ `[[2.0, 2.0, 2.0], [20.0, 20.0, 20.0]]`
- `[[2.0, 2.0, 2.0], [2.0, 2.0, 2.0]]`
- `[[1.0, 1.0, 1.0], [10.0, 10.0, 10.0]]`
- `[[22.0, 22.0, 22.0], [22.0, 22.0, 22.0]]`
@@explain
The gradient for each row is re-expanded across the summed dimension and multiplied by the local derivative 2.

@@quiz x15 type=mc lesson=s05-m01-l04
Why do `nn.CrossEntropyLoss` and `F.cross_entropy` take logits rather than probabilities?

@@options
- Probabilities use more memory
+ The fused op computes log-softmax stably with log-sum-exp and has the simple backward `(softmax − onehot)/N`; applying softmax first would apply it twice and risk `log(0)`
- Logits are always positive
- Probabilities can't be differentiated
@@explain
Pass raw scores; the loss does the normalisation in log space.

@@quiz x16 type=scenario lesson=s05-m01-l04
You call `loss.backward()` twice on the same loss to "make sure" gradients are computed, and the second call raises. What does the error tell you?

@@options
- The loss is not a scalar
+ The graph's saved tensors were freed after the first backward; a second pass needs a new forward pass (or `retain_graph=True`, which you rarely want)
- The model has no parameters
- `.grad` must be cleared between calls
@@explain
Graphs are single-use by default to save memory.

@@quiz x17 type=mc lesson=s05-m01-l05
Which line correctly builds a distillation target from a teacher model during student training?

@@options
- `target = teacher(x)`
+ `target = teacher(x).detach()` (or compute it under `torch.no_grad()`)
- `target = teacher(x).requires_grad_()`
- `target = teacher.eval()(x).grad`
@@explain
Without detaching, the student's loss would backpropagate into the teacher.

@@quiz x18 type=predict lesson=s05-m01-l05
```python norun
import torch
w = torch.tensor([1.0, -2.0], requires_grad=True)
w.register_hook(lambda g: g * 0)
(w * 3).sum().backward()
print(w.grad.tolist())
```

@@options
+ `[0.0, 0.0]`
- `[3.0, 3.0]`
- `[1.0, -2.0]`
- `[-0.0, 0.0]`
@@explain
The hook replaces the gradient before it's accumulated into `.grad`.

@@quiz x19 type=debug lesson=s05-m01-l05
`y = torch.sigmoid(x); y.mul_(2); y.sum().backward()` raises "one of the variables needed for gradient computation has been modified by an inplace operation". Why?

@@options
- `sigmoid` can't be differentiated
+ Sigmoid's backward uses its output `y` (σ′ = y(1 − y)); the in-place `mul_` changed `y` after it was saved, and the version counter detects it
- `mul_` needs a float argument
- `.sum()` is not allowed after in-place ops
@@explain
Use `y = y * 2`. PyTorch checks saved tensors' versions at backward time.

@@quiz x20 type=mc lesson=s05-m01-l05
Which statement about `torch.inference_mode()` is true?

@@options
- It's identical to `torch.no_grad()`
+ It disables recording like `no_grad` with less overhead, but tensors created inside can never be used in autograd later
- It switches dropout off
- It moves tensors to the GPU
@@explain
Use it for pure serving; use `no_grad` when results might later meet autograd.

@@quiz x21 type=scenario lesson=s05-m01-l05
You train a model with quantised weights `q = round(w / s) * s`. The weights never change during training. What's the standard fix?

@@options
- Use a larger learning rate
+ A straight-through estimator: a custom Function whose forward rounds and whose backward passes the gradient through unchanged
- Remove the rounding during backward only by calling `.detach()` on `q`
- Use `torch.no_grad()` around the rounding
@@explain
`round` has zero gradient almost everywhere; detaching or `no_grad` would make things worse by cutting the path entirely.

@@exercise c1 level=challenge lesson=s05-m01-l02 title="A strided view object"
Write a class `StridedView(storage, shape, strides, offset=0)` over a flat Python list `storage`, reading element `idx` at `offset + Σ idx[d]·strides[d]`. Implement:

- `get(idx)` for a full index tuple;
- `transpose(d0, d1)` returning a **new** view (same storage) with those dimensions swapped;
- `slice(dim, start, stop, step=1)` returning a new view equivalent to `x[..., start:stop:step, ...]` along `dim` (assume `0 ≤ start ≤ stop ≤ size` and `step ≥ 1`; the new size is `ceil((stop - start) / step)`);
- `expand(new_shape)` returning a new view where every dimension of size 1 may become any size (stride 0); other sizes must match, else raise `ValueError`; `new_shape` has the same number of dimensions;
- `is_contiguous()`: True if the strides equal the row-major strides of the shape (dimensions of size 1 may have any stride);
- `tolist_flat()`: all elements in row-major order of the view, as a flat list.

@@starter
class StridedView:
    def __init__(self, storage, shape, strides, offset=0):
        self.storage = storage
        self.shape = tuple(shape)
        self.strides = tuple(strides)
        self.offset = offset
@@check
import numpy as np
from itertools import product
st = list(range(24))
v = StridedView(st, (2, 3, 4), (12, 4, 1))
a = np.arange(24).reshape(2, 3, 4)
assert v.is_contiguous() and v.get((1, 2, 3)) == 23
t = v.transpose(0, 2)
assert t.shape == (4, 3, 2) and t.storage is st and not t.is_contiguous()
assert t.tolist_flat() == a.transpose(2, 1, 0).ravel().tolist()
s = v.slice(2, 1, 4, 2)
assert s.shape == (2, 3, 2) and s.tolist_flat() == a[:, :, 1:4:2].ravel().tolist(), s.tolist_flat()
s2 = t.slice(0, 1, 3).slice(1, 0, 3, 2)
assert s2.tolist_flat() == a.transpose(2, 1, 0)[1:3, 0:3:2].ravel().tolist()
assert s2.storage is st
e = StridedView(list(range(3)), (3, 1), (1, 1)).expand((3, 4))
assert e.shape == (3, 4) and e.strides[1] == 0 and e.tolist_flat() == np.broadcast_to(np.arange(3)[:, None], (3, 4)).ravel().tolist()
try:
    v.expand((2, 5, 4))
    raise AssertionError("expanding a size-3 dim to 5 must raise ValueError")
except ValueError:
    pass
assert StridedView(st, (1, 4), (99, 1)).is_contiguous(), "size-1 dims may have any stride"
assert not v.slice(2, 0, 4, 2).is_contiguous()
assert v.slice(0, 1, 2).is_contiguous() and v.slice(0, 1, 2).offset == 12
for idx in product(range(4), range(3), range(2)):
    assert t.get(idx) == a.transpose(2, 1, 0)[idx]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m01-l04 title="A tensor engine with embedding lookups"
Write a `Tensor` class (NumPy data, float64) with gradients that support everything below, and a `backward()` that seeds a **scalar** output with 1 (raise `RuntimeError` for a non-scalar output):

- `a + b` and `a * b` with broadcasting (either operand may be a `Tensor` or a plain number/array);
- `a @ b` for 2-D tensors;
- `relu()`, `sum()` (over all elements), `mean()` (over all elements);
- `take(idx)`: rows of a 2-D tensor selected by an integer array `idx` of shape `(n,)`, returning an `(n, d)` tensor, like an embedding lookup. Repeated indices must **accumulate** their gradients into the same row.

Every `Tensor` has `.data` and `.grad` (same shape as `.data`, zeros initially).

@@starter
import numpy as np

class Tensor:
    def __init__(self, data, _prev=()):
        self.data = np.asarray(data, dtype=float)
        self.grad = np.zeros_like(self.data)
        self._prev = tuple(_prev)
        self._backward = lambda: None
@@check
import numpy as np
rng = np.random.default_rng(0)
def gradcheck(f, arrays, eps=1e-6):
    ts = [Tensor(a.copy()) for a in arrays]
    out = f(*ts); out.backward()
    for k, a in enumerate(arrays):
        assert ts[k].grad.shape == a.shape, (k, ts[k].grad.shape, a.shape)
        num = np.zeros_like(a)
        for idx in np.ndindex(a.shape):
            up = [x.copy() for x in arrays]; dn = [x.copy() for x in arrays]
            up[k][idx] += eps; dn[k][idx] -= eps
            num[idx] = (float(f(*[Tensor(x) for x in up]).data) - float(f(*[Tensor(x) for x in dn]).data)) / (2 * eps)
        assert np.allclose(ts[k].grad, num, rtol=1e-5, atol=1e-6), (k, ts[k].grad, num)
E = rng.normal(size=(5, 3)); W = rng.normal(size=(3, 2)); b = rng.normal(size=(2,))
ids = np.array([1, 3, 1, 1, 0], dtype=np.intp)
gradcheck(lambda E, W, b: ((E.take(ids) @ W + b).relu() * 2 + 1).mean(), [E, W, b])
t = Tensor(E); out = t.take(ids).sum(); out.backward()
assert np.allclose(t.grad[:, 0], [1, 3, 0, 1, 0]), "row 1 appears three times: its gradient is 3"
X = rng.normal(size=(4, 3)); c = rng.normal(size=(4, 1))
gradcheck(lambda X, c: (X * c + c * 0.5).sum(), [X, c])
gradcheck(lambda X: (X * X * X).mean(), [X])
try:
    Tensor(np.ones(3)).relu().backward()
    raise AssertionError("backward() on a non-scalar must raise RuntimeError")
except RuntimeError:
    pass
z = Tensor(np.array([-1.0, 2.0])); (z.relu() * Tensor(np.array([5.0, 7.0]))).sum().backward()
assert z.grad.tolist() == [0.0, 7.0]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m01-l03 title="Functional gradients with create_graph"
The starter has a scalar `Value` engine whose operations store a `_vjp` function: given the output's gradient `g` (itself a `Value`), it returns the parents' gradients **as Values built with Value operations**. That design lets gradients be differentiated again.

Write `grad(output, inputs, create_graph=False)` that returns the gradients of `output` with respect to each `Value` in `inputs`, like `torch.autograd.grad`:

- don't use or modify any `.grad` attribute (the engine has none): accumulate gradients in a dict keyed by `id(node)`;
- seed with `Value(1.0)` and walk the graph in reverse topological order, adding each `_vjp` result into the parents' entries (use `+` on Values);
- inputs that don't affect the output get gradient 0;
- with `create_graph=False` return a list of **floats**; with `create_graph=True` return a list of **Values** that can be passed to `grad` again (second and third derivatives).

@@starter
import math

class Value:
    def __init__(self, data, _prev=(), _vjp=None):
        self.data, self._prev = float(data), tuple(_prev)
        self._vjp = _vjp or (lambda g: [])

    @staticmethod
    def wrap(x):
        return x if isinstance(x, Value) else Value(x)

    def __add__(self, o):
        o = Value.wrap(o)
        return Value(self.data + o.data, (self, o), lambda g: [g, g])

    def __mul__(self, o):
        o = Value.wrap(o)
        return Value(self.data * o.data, (self, o), lambda g: [g * o, g * self])

    __radd__, __rmul__ = __add__, __mul__

    def __neg__(self):
        return self * -1.0

    def __sub__(self, o):
        return self + (-Value.wrap(o))

    def __rsub__(self, o):
        return Value.wrap(o) + (-self)

    def tanh(self):
        out = Value(math.tanh(self.data), (self,))
        out._vjp = lambda g: [g * (1 - out * out)]
        return out


def grad(output, inputs, create_graph=False):
    pass
@@check
import math
x = Value(0.7)
y = x * x * x
(g1,) = grad(y, [x])
assert isinstance(g1, float) and math.isclose(g1, 3 * 0.49), g1
(g1v,) = grad(y, [x], create_graph=True)
assert isinstance(g1v, Value) and math.isclose(g1v.data, 3 * 0.49)
(g2v,) = grad(g1v, [x], create_graph=True)
assert math.isclose(g2v.data, 6 * 0.7), g2v.data
(g3,) = grad(g2v, [x])
assert math.isclose(g3, 6.0), g3
a = Value(0.3)
f = (a * a).tanh()
(da,) = grad(f, [a], create_graph=True)
t = math.tanh(0.09)
assert math.isclose(da.data, (1 - t * t) * 0.6, rel_tol=1e-12)
(dda,) = grad(da, [a])
num = ((1 - math.tanh(0.3001 ** 2) ** 2) * 0.6002 - (1 - math.tanh(0.2999 ** 2) ** 2) * 0.5998) / 0.0002
assert math.isclose(dda, num, rel_tol=1e-5), (dda, num)
p, q, unused = Value(2.0), Value(-1.0), Value(5.0)
out = p * q + p
assert grad(out, [p, q, unused]) == [0.0, 2.0, 0.0], grad(out, [p, q, unused])
assert grad(out, [q]) == [2.0], "calling grad twice on the same graph works"
assert not hasattr(p, "grad"), "don't add .grad attributes"
print("✓ Challenge 3 passed")
