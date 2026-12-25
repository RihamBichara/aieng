@@meta
id: s13-m02-exam
title: "Parameter-Efficient Methods Exam"

@@section intro
This exam checks whether you know the small methods, can set up LoRA sensibly, and understand what happens with a base in 4 bits.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s13-m02-l01
Which of these methods changes no number inside the model?

@@options
- LoRA
- IA³
+ Prompt tuning
- BitFit
@@explain
It only puts learned vectors in front of the input.

@@quiz x2 type=predict lesson=s13-m02-l01
```python
layers, d, mlp = 2, 10, 40
print(layers * (2 * d + mlp), layers * 2 * 2 * (d + d))
```

@@options
+ `120 160`
- `60 80`
- `120 80`
- `100 160`
@@explain
IA³: two layers with 60 factors. LoRA with rank 2 on two square matrices: 2 · 2 · 2 · 20.

@@quiz x3 type=scenario lesson=s13-m02-l01
A service has to be as fast as the base model, and there's only one task. Which method, in which form?

@@options
- Prefix tuning with 200 positions
- Adapters with a wide middle
- LoRA, separate, with rank 256
+ LoRA, merged into the weights
@@explain
After merging, there's neither additional calculation nor additional context.

@@quiz x4 type=debug lesson=s13-m02-l01
IA³ was merged into `up_proj` instead of `down_proj`. With positive factors it worked; with a negative one, the results are wrong. Why?

@@options
- Negative numbers can't be stored
+ A negative factor can't be pulled through the activation function; it must go into the matrix after it
- IA³ only allows factors above 1
- `up_proj` is frozen
@@explain
relu(−2·x) isn't −2·relu(x). Behind the function, it's exact for all factors.

@@quiz x5 type=mc lesson=s13-m02-l02
What has the same effect as double alpha (with Adam)?

@@options
- Double the rank
- Half the batch
+ Double the learning rate for B
- Double the number of epochs
@@explain
Adam cancels the factor in the gradient; in the effect it remains.

@@quiz x6 type=predict lesson=s13-m02-l02
```python
import math
print(64 / 16, 64 / math.sqrt(16))
```

@@options
- `16.0 4.0`
- `4.0 4.0`
- `0.25 4.0`
+ `4.0 16.0`
@@explain
alpha 64, rank 16: usual scale 4, with rsLoRA 16.

@@quiz x7 type=scenario lesson=s13-m02-l02
A colleague switches on rsLoRA at rank 64 and leaves the learning rate unchanged. The loss explodes. What's the explanation?

@@options
+ The scale has become 8 times as large; the learning rate must be searched again
- rsLoRA only works with rank 1
- The data were shuffled
- 64 isn't a prime number
@@explain
alpha/√64 against alpha/64: a factor of 8.

@@quiz x8 type=debug lesson=s13-m02-l02
In someone's own LoRA code, the loss at step 0 is clearly higher than that of the base. What's probably wrong?

@@options
- The batch is too large
- The rank is too small
+ B wasn't initialised with zeros
- A was initialised randomly
@@explain
With B = 0, the first loss is exactly that of the base. This is a good test.

@@quiz x9 type=mc lesson=s13-m02-l03
What does `target_modules="all-linear"` in PEFT leave out?

@@options
- The MLP
+ The output layer
- All layers with even numbers
- `q_proj`
@@explain
The output layer (`lm_head`) stays frozen, unless you name it explicitly.

@@quiz x10 type=predict lesson=s13-m02-l03
```python
import re
names = ["model.layers.1.mlp.up_proj", "model.layers.11.mlp.up_proj", "model.layers.1.attn.q_proj"]
print([n for n in names if re.fullmatch(r".*layers\.1\..*up_proj", n)])
```

@@options
- `['model.layers.1.mlp.up_proj', 'model.layers.11.mlp.up_proj']`
- `['model.layers.1.mlp.up_proj', 'model.layers.1.attn.q_proj']`
- `[]`
+ `['model.layers.1.mlp.up_proj']`
@@explain
The escaped dot after the 1 excludes layer 11.

@@quiz x11 type=scenario lesson=s13-m02-l03
2,500 examples with 150 trained tokens each. Someone fears that rank 16 on all layers of an 8-billion model (about 42 million parameters) "can't store enough". What's right?

@@options
- They're right, at least rank 512
- Capacity can never be estimated
+ 375,000 tokens contain less than a million bits; the capacity is about a hundred times that
- Only full fine-tuning can store examples
@@explain
For small data sets, capacity is practically never the bottleneck.

@@quiz x12 type=debug lesson=s13-m02-l03
A home-made merge for GPT-2 fails at `c_attn`: the shapes (768, 2304) and (2304, 768) don't match. What's the reason?

@@options
- The rank is wrong
+ GPT-2 stores these weights transposed; the change must be transposed before adding
- GPT-2 can't be tuned
- The adapter is damaged
@@explain
PEFT solves this with `fan_in_fan_out`.

@@quiz x13 type=mc lesson=s13-m02-l03
Which cost does DoRA have compared to LoRA?

@@options
- A larger model after merging
- More context
- It needs twice as much data
+ Slower training; after merging, nothing remains
@@explain
In each step, the lengths of the rows have to be calculated.

@@quiz x14 type=mc lesson=s13-m02-l04
What's stored per block in addition to the codes?

@@options
+ A scale
- The mean loss
- The position in the text
- An activation function
@@explain
The largest absolute value. With it, the levels are stretched to the right size.

@@quiz x15 type=predict lesson=s13-m02-l04
```python
levels = [-1.0, -0.5, 0.0, 0.5, 1.0]
block = [0.2, -2.0, 0.9]
s = max(map(abs, block))
print([min(levels, key=lambda l: abs(l - w / s)) * s for w in block])
```

@@options
- `[0.2, -2.0, 0.9]`
- `[0.0, -1.0, 0.5]`
+ `[0.0, -2.0, 1.0]`
- `[1.0, -2.0, 1.0]`
@@explain
Scaled: 0.1, −1, 0.45. The nearest levels are 0, −1 and 0.5, times 2.

@@quiz x16 type=scenario lesson=s13-m02-l04
Weights of an unusual layer are evenly distributed between −1 and 1. Which 16 levels suit it best?

@@options
- NF4, always
- All close to zero
- Only −1 and 1
+ Evenly spaced ones
@@explain
Levels must fit the distribution. NF4 is made for the normal distribution.

@@quiz x17 type=debug lesson=s13-m02-l04
A quantised matrix is much worse than expected. In it, one row contains values of about 40, and all others about 0.05. The scale was calculated per matrix. What helps?

@@options
- Rounding twice
+ A scale per small block, so that the large row doesn't determine all others
- A larger learning rate
- Removing the zero from the levels
@@explain
With a scale of 40, everything else falls to zero.

@@quiz x18 type=mc lesson=s13-m02-l05
Why can adapters in early layers learn, although the 4-bit weights of later layers are frozen?

@@options
- They can't
- The codes are unfrozen for a short time
+ The gradient is passed on through the restored matrices; only the matrices themselves aren't changed
- Because the loss is calculated per layer
@@explain
Frozen means no update, not "impassable".

@@quiz x19 type=scenario lesson=s13-m02-l05
Which merged model corresponds to what you tested during QLoRA training, up to rounding?

@@options
+ The base restored from 4 bits, plus the adapter
- The original plus the adapter
- Only the adapter
- The original, quantised again
@@explain
The adapter was trained on exactly this restored base.

@@quiz x20 type=predict lesson=s13-m02-l05
```python
P = 8e9
print(P * 2 / 1e9, round(P * 4.127 / 8 / 1e9, 1))
```

@@options
- `16.0 33.0`
- `8.0 4.1`
- `2.0 4.1`
+ `16.0 4.1`
@@explain
16 bits are 2 bytes. With NF4 and double quantisation: 4.127 bits per parameter.

@@quiz x21 type=debug lesson=s13-m02-l05
In someone's own QLoRA loop with gradient checkpointing, all gradients of the adapters are `None`. Without checkpointing, it works. What's missing?

@@options
- A higher rank
- More memory
+ The inputs of the first layer must require gradients (`enable_input_require_grads`)
- The end mark
@@explain
Otherwise checkpointing sees nothing that needs a gradient. `prepare_model_for_kbit_training` takes care of it.

@@exercise c1 level=challenge lesson=s13-m02-l03 title="A network with adapters in every layer"
Write a class `Net(weights, targets, r, alpha, seed=0)`: a chain of linear layers with ReLU in between (not after the last one).

- `weights` is a list of matrices (outputs, inputs), all frozen. `targets` is a set of layer numbers that get an adapter. The adapters are created in ascending order of the layers with **one** generator `rng = np.random.default_rng(seed)`: `A = rng.normal(0, 1/√inputs, (r, inputs))`, `B` zeros; scale `alpha / r`.
- `forward(X, merged=False)`: output. With `merged=True`, the merged matrices are used (same result).
- `gradients(X, G)`: `G` is the gradient at the output. Returns a dict `(layer, "A")`/`(layer, "B")` → gradient.
- `train(X, Y, lr, steps)`: gradient descent on the mean of the squared errors over all numbers. Returns the list of losses before each step.
- `parameters()`: `(trained, frozen)`.
- `export()`: dict with the keys `layers.<i>.lora_A.weight` / `layers.<i>.lora_B.weight`, and `load(state)`, which takes these in again; missing or additional keys, or wrong shapes: `ValueError`, without having changed anything.

@@starter
import numpy as np

class Net:
    def __init__(self, weights, targets, r, alpha, seed=0):
        pass
@@check
import numpy as np
g = np.random.default_rng(0); Ws = [g.normal(size=(12, 6)) / 2, g.normal(size=(8, 12)) / 3, g.normal(size=(3, 8)) / 2]; keep = [w.copy() for w in Ws]; X = g.normal(size=(50, 6)); plain = np.maximum(np.maximum(X @ Ws[0].T, 0) @ Ws[1].T, 0) @ Ws[2].T
n = Net(Ws, {2, 0}, 2, 4, seed=7); assert np.allclose(n.forward(X), plain) and n.parameters() == (2 * 18 + 2 * 11, 72 + 96 + 24); h = np.random.default_rng(7); s0 = n.export(); assert np.allclose(s0["layers.0.lora_A.weight"], h.normal(0, 6 ** -0.5, (2, 6))) and np.allclose(s0["layers.2.lora_A.weight"], h.normal(0, 8 ** -0.5, (2, 8))) and len(s0) == 4
st = {k: g.normal(size=v.shape) * 0.3 for k, v in s0.items()}; n.load(st); G = g.normal(size=(50, 3)); gr = n.gradients(X, G); assert set(gr) == {(0, "A"), (0, "B"), (2, "A"), (2, "B")}
for (i, p), v in gr.items():
    k = f"layers.{i}.lora_{p}.weight"; out = []
    for e in (1e-5, -1e-5): t = {a: b.copy() for a, b in st.items()}; t[k][1, 1] += e; n.load(t); out.append(float((G * n.forward(X)).sum()))
    assert v.shape == st[k].shape and np.isclose((out[0] - out[1]) / 2e-5, v[1, 1], rtol=1e-3, atol=1e-4), (i, p)
n.load(st); assert np.allclose(n.forward(X), n.forward(X, merged=True)) and not np.allclose(n.forward(X), plain)
for bad in ({}, {**st, "layers.1.lora_A.weight": np.zeros((2, 12))}, {**{k: v * 0 for k, v in st.items()}, "layers.2.lora_B.weight": np.zeros((3, 3))}):
    try: n.load(bad); assert False
    except ValueError: pass
assert all(np.allclose(n.export()[k], st[k]) for k in st), "a rejected state changes nothing"
m = Net(Ws, {0, 1, 2}, 4, 8, seed=1); Y = np.maximum(np.maximum(X @ (Ws[0] + 0.3).T, 0) @ Ws[1].T, 0) @ Ws[2].T; l = m.train(X, Y, 0.02, 1500); assert len(l) == 1500 and np.isclose(l[0], ((plain - Y) ** 2).mean()) and l[-1] < 0.1 * l[0] and all(np.array_equal(a, b) for a, b in zip(Ws, keep)), (l[0], l[-1])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m02-l04 title="Mixed bits within a budget"
Not all layers are equally sensitive. Write `assign(layers, budget_bits, options)`.

- `layers` is a dict name → `(number of parameters, {bits: damage})`: the measured increase in the loss if **this** layer is stored with so many bits. Assume the damages add up. `options` is a list of permitted bits, for example `[4, 8, 16]`.
- `budget_bits`: maximum of bits per parameter on average over all layers (weighted by size).
- Find the assignment with the **lowest total damage** that keeps to the budget (exactly, not only approximately). If equal: fewer bits in total; if still equal: the lexicographically smallest list of bits in the order of `layers`.
- Return `{"bits": {name: bits}, "damage": sum (rounded to 9 places), "average": bits per parameter (rounded to 4 places)}`. If even the smallest option for all layers exceeds the budget: `None`.
- It must be finished for 40 layers and 3 options in under 5 seconds. Trying out all 3⁴⁰ combinations isn't possible. The sizes of the layers are multiples of a common large number.

@@starter
def assign(layers, budget_bits, options):
    pass
@@check
import itertools, random, time
r = assign({"a": (100, {4: 5.0, 8: 1.0, 16: 0.0}), "b": (100, {4: 0.1, 8: 0.05, 16: 0.0}), "c": (200, {4: 1.0, 8: 0.2, 16: 0.0})}, 8, [4, 8, 16]); assert r == {"bits": {"a": 16, "b": 8, "c": 4}, "damage": 1.05, "average": 8.0}, r
def slow(L, budget, options):
    best = None; tot = sum(n for n, _ in L.values())
    for c in itertools.product(sorted(options), repeat=len(L)):
        bits = sum(b * n for b, (n, _) in zip(c, L.values()))
        if bits <= budget * tot + 1e-9:
            k = (round(sum(d[b] for b, (_, d) in zip(c, L.values())), 9), bits, c)
            if best is None or k < best: best = k
    return best and {"bits": dict(zip(L, best[2])), "damage": best[0], "average": round(best[1] / tot, 4)}
g = random.Random(3)
for t in range(40):
    L = {f"l{i}": (1000 * g.randint(1, 6), {4: g.randint(2, 9) / 4, 8: g.randint(0, 4) / 4, 16: 0.0}) for i in range(6)}; B = g.choice([3.9, 4, 5.5, 7, 9.3, 16]); assert assign(L, B, [16, 4, 8]) == slow(L, B, [4, 8, 16]), (t, assign(L, B, [16, 4, 8]), slow(L, B, [4, 8, 16]))
L = {f"l{i}": (10**6 * g.choice([1, 2, 4, 14]), {4: g.random(), 8: g.random() / 9, 16: 0.0}) for i in range(40)}; t = time.time(); r = assign(L, 6.0, [4, 8, 16]); assert time.time() - t < 5 and r["average"] <= 6.0 and len(r["bits"]) == 40
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m02-l05 title="A 4-bit layer from storage to training"
Write a class `Linear4(W, levels, block, r, alpha, seed=0)`, which really holds the frozen weights packed.

- `W` (outputs, inputs) is quantised row by row in blocks of `block` (flattened over the whole matrix, the last block possibly shorter): scale = largest absolute value, code = nearest level (if equal, the smaller index; for a scale of 0, the code of the level 0). Two codes per byte, the first one in the upper four bits. The scales are stored as `float32`. `levels` has 16 entries. The object may not keep `W` or a restored matrix.
- `A = rng.normal(0, 1/√inputs, (r, inputs))` with `np.random.default_rng(seed)`, `B` zeros, `s = alpha / r`.
- `bytes()`: bytes of the packed codes + bytes of the scales (without the adapter).
- `forward(X, chunk=None)`: output. With `chunk`, at most `chunk` output rows may be restored at the same time; the result is the same.
- `backward(X, G)`: `(gA, gB, gX)`.
- `merge(original=None)`: without an argument, the restored base + change; with one, `original` + change.
- `requantise(levels=None)`: a new `Linear4` with the merged weights (without an argument) as its base, the same `block`, `r`, `alpha`, seed 0, possibly new levels, and fresh adapters.

@@starter
import numpy as np

class Linear4:
    def __init__(self, W, levels, block, r, alpha, seed=0):
        pass
@@check
import numpy as np
N = np.array([-1, -.69619, -.52507, -.39492, -.28444, -.18477, -.09105, 0, .07958, .16093, .24611, .33792, .44071, .56262, .72296, 1]); g = np.random.default_rng(0); W = g.normal(size=(7, 9)); W[2] = 0
def ref(W, L, b):
    w = W.ravel(); out = np.zeros_like(w)
    for i in range(0, len(w), b):
        s = np.abs(w[i:i + b]).max(); out[i:i + b] = 0 if s == 0 else L[np.abs(w[i:i + b, None] / s - L).argmin(1)] * np.float32(s)
    return out.reshape(W.shape)
l = Linear4(W, N, 8, 3, 6, seed=2); R = ref(W, N, 8); X, G = g.normal(size=(5, 9)), g.normal(size=(5, 7)); assert np.allclose(l.forward(X), X @ R.T, atol=1e-6) and l.bytes() == 32 + 4 * 8 and np.allclose(l.merge(), R, atol=1e-6)
assert not any(isinstance(v, np.ndarray) and v.size == 63 for v in vars(l).values()), "neither W nor a restored matrix may be kept"
l.B = g.normal(size=(7, 3)); D = 2 * l.B @ l.A; assert np.allclose(l.A, np.random.default_rng(2).normal(0, 1 / 3, (3, 9))) and np.allclose(l.forward(X), X @ (R + D).T, atol=1e-6)
for c in (1, 2, 5, 100): assert np.allclose(l.forward(X, chunk=c), l.forward(X))
a, b, x = l.backward(X, G); assert np.allclose(x, G @ (R + D), atol=1e-6) and np.allclose(b, 2 * (G.T @ X) @ l.A.T) and np.allclose(a, 2 * l.B.T @ (G.T @ X))
assert np.allclose(l.merge(W), W + D) and np.allclose(l.merge(), R + D, atol=1e-6)
q = l.requantise(); assert np.allclose(q.forward(X), X @ ref(R + D, N, 8).T, atol=1e-5) and not q.B.any() and q.A.shape == (3, 9); E = np.linspace(-1, 1, 17)[1:]; assert np.allclose(l.requantise(E).merge(), ref(R + D, E, 8), atol=1e-5)
print("✓ Challenge 3 passed")
