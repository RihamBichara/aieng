@@meta
id: s05-m02-exam
title: "Modules, Data & Training Loops Exam"

@@section intro
This exam checks whether you can build and train models the way PyTorch code is written: modules, parameter registration, buffers and state dicts; layer shapes and initialisation; datasets, samplers, collate functions, padding, bucketing and worker processes; optimisers, parameter groups and schedulers; custom training and evaluation loops with gradient accumulation; and a systematic way to debug training runs.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s05-m02-l01
What happens to the parameters of layers stored in a plain Python `list` attribute of an `nn.Module`?

@@options
- They're registered under the names `0`, `1`, …
+ They aren't registered: not returned by `parameters()`, not moved by `.to(device)` and not saved in `state_dict()`
- They're registered but frozen
- PyTorch raises an error at construction
@@explain
Only `Parameter` and `Module` values are registered by `__setattr__`; use `nn.ModuleList`.

@@quiz x2 type=predict lesson=s05-m02-l01
```python norun
import torch, torch.nn as nn
class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.emb = nn.Embedding(10, 4)
        self.head = nn.Linear(4, 10, bias=False)
        self.head.weight = self.emb.weight
print(sum(p.numel() for p in Net().parameters()))
```

@@options
+ `40`
- `80`
- `44`
- `0`
@@explain
The tied weight is one `Parameter` object registered under two names, and `parameters()` yields it once.

@@quiz x3 type=mc lesson=s05-m02-l01
Which tensor should be registered as a buffer rather than a parameter?

@@options
- A classification head's weight
+ Batch norm's running mean, or a precomputed causal mask
- A LoRA adapter matrix
- An embedding table you want to fine-tune
@@explain
Buffers belong to the module's state (moved and, if persistent, saved) but aren't trained.

@@quiz x4 type=mc lesson=s05-m02-l02
How many parameters does `nn.Conv2d(64, 128, kernel_size=3)` have?

@@options
- 1,152
+ 73,856
- 73,728
- 147,584
@@explain
128 × 64 × 3 × 3 = 73,728 weights plus 128 biases.

@@quiz x5 type=debug lesson=s05-m02-l02
You copy Stage 4 NumPy weights `W` of shape `(256, 256)` into an `nn.Linear(256, 256)` with `layer.weight.data[...] = W`. No error, but outputs don't match your NumPy model. Why?

@@options
- PyTorch uses float32
+ `nn.Linear` stores `(out, in)` and computes `x @ W.T`; your NumPy `W` was `(in, out)` used as `x @ W`, so it needs transposing (square matrices load silently wrong)
- The bias must be loaded first
- `.data` copies don't affect the model
@@explain
Always run a parity test after porting weights.

@@quiz x6 type=scenario lesson=s05-m02-l02
`model.load_state_dict(torch.load(path, weights_only=True), strict=False)` returns `missing_keys=['fc.weight', 'fc.bias', 'encoder.0.weight', ...]` (every key) and `unexpected_keys=['_orig_mod.fc.weight', ...]`. What do you conclude?

@@options
- The model loaded fine because `strict=False` didn't raise
+ Nothing was loaded: the checkpoint came from a `torch.compile`d model and every key carries `_orig_mod.`; strip the prefix and load with `strict=True`
- The architecture is different
- The checkpoint is corrupted
@@explain
Non-strict loading hides problems unless you read the returned lists.

@@quiz x7 type=mc lesson=s05-m02-l03
What does `shuffle=True` in a `DataLoader` do across epochs?

@@options
- Shuffles once when the loader is created
+ Draws a new random permutation each time you iterate over the loader (each epoch); seeding the loader's generator makes the sequence reproducible
- Shuffles the examples inside each batch only
- Shuffles only the last batch
@@explain
It uses a `RandomSampler` that permutes indices at the start of every iteration.

@@quiz x8 type=predict lesson=s05-m02-l03
```python norun
import torch
from torch.utils.data import default_collate
b = default_collate([(torch.zeros(3), 1, 0.5), (torch.ones(3), 0, 1.5)])
print(b[0].shape, b[1].dtype, b[2].dtype)
```

@@options
+ `torch.Size([2, 3]) torch.int64 torch.float64`
- `torch.Size([2, 3]) torch.int32 torch.float32`
- `torch.Size([6]) torch.int64 torch.float64`
- `torch.Size([2, 3]) torch.int64 torch.float32`
@@explain
Tuples are collated field by field; Python ints become int64 and Python floats become float64.

@@quiz x9 type=mc lesson=s05-m02-l03
Which configuration is right for a validation loader?

@@options
- `shuffle=True, drop_last=True`
+ `shuffle=False, drop_last=False`
- `shuffle=True, drop_last=False`
- `sampler=WeightedRandomSampler(...)`
@@explain
Evaluate every example once, in a fixed order, on the natural class distribution.

@@quiz x10 type=mc lesson=s05-m02-l04
A batch has sequence lengths `[10, 12, 200]`, padded to the batch maximum. What fraction of positions is padding?

@@options
- About 30%
+ About 63%
- About 90%
- 0%
@@explain
3 × 200 = 600 positions, 222 real tokens: 378/600 = 63% padding. Length bucketing would batch the long sequence with other long ones.

@@quiz x11 type=debug lesson=s05-m02-l04
An `IterableDataset` that reads lines from a file is used with `num_workers=4`. Each epoch has 4 times as many batches as expected. What's the fix?

@@options
- Set `drop_last=True`
+ Shard inside `__iter__` using `torch.utils.data.get_worker_info()`, so worker `i` reads only its share of the lines
- Use `shuffle=True`
- Use `persistent_workers=True`
@@explain
Every worker runs the full `__iter__` unless you shard it.

@@quiz x12 type=scenario lesson=s05-m02-l04
GPU utilisation alternates between 0% and 100% during training, and per-batch tokenisation happens in `__getitem__`. Which changes help most?

@@options
- Increase the learning rate
+ Increase `num_workers` (with `pin_memory=True`), and better still tokenise the dataset once offline so `__getitem__` only reads token IDs
- Decrease the batch size to 1
- Turn off shuffling
@@explain
The GPU is waiting for data; parallelise or remove the expensive CPU work.

@@quiz x13 type=mc lesson=s05-m02-l05
What exactly does a learning-rate scheduler change when you call `scheduler.step()`?

@@options
- The gradients
+ The `"lr"` entry in each of the optimiser's `param_groups`
- The optimiser's momentum buffers
- The model's weights
@@explain
It's a small object that writes new learning rates into the groups.

@@quiz x14 type=predict lesson=s05-m02-l05
```python norun
import torch
w = torch.nn.Parameter(torch.zeros(2, 2)); b = torch.nn.Parameter(torch.zeros(2))
opt = torch.optim.AdamW([{"params": [w]}, {"params": [b], "weight_decay": 0.0, "lr": 1e-3}],
                        lr=1e-2, weight_decay=0.1)
print([(g["lr"], g["weight_decay"]) for g in opt.param_groups])
```

@@options
+ `[(0.01, 0.1), (0.001, 0.0)]`
- `[(0.01, 0.1), (0.01, 0.1)]`
- `[(0.001, 0.0), (0.001, 0.0)]`
- `[(0.01, 0.0), (0.001, 0.1)]`
@@explain
Constructor arguments are defaults; values in a group's dict override them for that group.

@@quiz x15 type=mc lesson=s05-m02-l05
How much optimiser state does AdamW keep for a 1-billion-parameter model trained in float32?

@@options
- None
- About 4 GB (one copy)
+ About 8 GB (two moment tensors, `exp_avg` and `exp_avg_sq`)
- About 16 GB
@@explain
Two float32 copies of every parameter, plus a small step counter. Lesson 5.2 shows how ZeRO shards it.

@@quiz x16 type=mc lesson=s05-m02-l06
Why does a correct training loop accumulate `loss.item() * batch_size` and divide by the number of examples, instead of averaging batch losses?

@@options
- To make the numbers look smaller
+ Batches can have different sizes (the last one especially); weighting by size gives the true per-example mean
- `loss.item()` is already a sum
- To avoid GPU synchronisation
@@explain
For token-level losses, weight by the number of real tokens.

@@quiz x17 type=debug lesson=s05-m02-l06
With gradient accumulation of 4 micro-batches, a scheduler configured with `num_training_steps = len(loader) * epochs` decays far too slowly. What's wrong?

@@options
- The scheduler should be stepped per micro-batch
+ The scheduler counts optimiser steps, which are 4× fewer than micro-batches; use `ceil(len(loader) / 4) * epochs`
- Accumulation disables schedulers
- The warmup is too short
@@explain
Warmup and decay are measured in optimiser steps.

@@quiz x18 type=scenario lesson=s05-m02-l06
You implement early stopping and restore `best = model.state_dict()` at the end, but the restored model performs like the final, overfit one. What's the fix?

@@options
- Use a larger `patience`
+ Store a copy (`copy.deepcopy(model.state_dict())` or save to disk); a state dict holds references to the live tensors
- Call `model.eval()` before restoring
- Restore the optimiser too
@@explain
Without a copy, "best" keeps changing with every update.

@@quiz x19 type=mc lesson=s05-m02-l07
A 10-class classifier's first logged loss (before any update) is 0.0. What should you suspect?

@@options
- A great initialisation
+ A bug in the loss or labels (for example labels leaking into the input, or a loss that ignores every example); the expected value is about ln 10 ≈ 2.3
- The learning rate is too high
- Normal behaviour for cross-entropy
@@explain
Initial loss far from ln C is one of the fastest bug detectors.

@@quiz x20 type=predict lesson=s05-m02-l07
```python norun
import torch
p = torch.softmax(torch.tensor([[10.0, 0.0, 0.0]]), dim=-1)          # probabilities passed as "logits"
loss = torch.nn.functional.cross_entropy(p, torch.tensor([0]))
print(round(loss.item(), 3))
```

@@options
+ `0.552`
- `0.0`
- `1.099`
- `9.999`
@@explain
Even a near-perfect prediction gives a loss of about 0.55 when probabilities are fed in as logits, because softmax of values in [0, 1] can't be confident. That plateau is the double-softmax bug's signature.

@@quiz x21 type=scenario lesson=s05-m02-l07
A model fails to overfit a single batch of 16 examples after 500 steps with regularisation off. Where should you look first?

@@options
- More data and longer training
+ The model, loss and optimiser: parameters missing from the optimiser, a detached path, a wrong loss (e.g. double softmax), a learning rate that's far too low
- The validation split
- The number of data-loader workers
@@explain
Memorising a tiny batch only needs a working model, loss and optimiser.

@@exercise c1 level=challenge lesson=s05-m02-l02 title="A Module with buffers and state dicts"
Write `Parameter(data)` (stores a float NumPy array in `.data`) and a `Module` base class with:

- registration of `Parameter`s and `Module`s through `__setattr__` (after `super().__init__()`);
- `register_buffer(name, array, persistent=True)`: stores the array as a buffer (also accessible as `self.name`);
- `state_dict()`: an ordered dict from dotted names to arrays (**copies**), containing, for each module, its own parameters (in registration order), then its own **persistent** buffers, then each submodule's entries recursively; a shared Parameter appears only under its first name;
- `load_state_dict(sd, strict=True)`: the set of expected keys is exactly the keys `state_dict()` would produce; raise `RuntimeError` on any shape mismatch (whatever `strict`), and when `strict` and there are missing or unexpected keys; otherwise copy values **in place** into the existing arrays and return `(missing, unexpected)` as sorted lists. Nothing may be modified if loading raises.

@@starter
import numpy as np

class Parameter:
    pass


class Module:
    pass
@@check
import numpy as np
class Norm(Module):
    def __init__(self, d):
        super().__init__()
        self.weight = Parameter(np.ones(d))
        self.register_buffer("running", np.zeros(d))
        self.register_buffer("cache", np.zeros(2), persistent=False)
class Net(Module):
    def __init__(self):
        super().__init__()
        self.emb = Parameter(np.arange(6.0).reshape(3, 2))
        self.norm = Norm(2)
        self.register_buffer("pos", np.arange(3.0))
        self.out = Parameter(np.zeros((2, 2)))
        self.tied = self.emb
net = Net()
sd = net.state_dict()
assert list(sd.keys()) == ["emb", "out", "pos", "norm.weight", "norm.running"], list(sd.keys())
assert net.pos is net._buffers["pos"] if hasattr(net, "_buffers") else True
assert net.norm.running.shape == (2,), "buffers are attributes too"
sd["emb"][0, 0] = 99
assert net.emb.data[0, 0] == 0, "state_dict holds copies"
other = Net()
other.emb.data[...] = 7; other.norm.running[...] = 3
w_obj = net.emb.data
assert net.load_state_dict(other.state_dict()) == ([], [])
assert net.emb.data is w_obj and net.emb.data[0, 0] == 7 and net.norm.running[0] == 3
bad = other.state_dict(); bad["out"] = np.zeros((3, 3))
before = net.state_dict()
try:
    net.load_state_dict(bad, strict=False)
    raise AssertionError("shape mismatch must raise RuntimeError")
except RuntimeError:
    pass
assert all(np.array_equal(before[k], v) for k, v in net.state_dict().items()), "nothing modified on failure"
partial = {"emb": np.ones((3, 2)), "extra": np.ones(1)}
try:
    net.load_state_dict(partial)
    raise AssertionError("strict load with missing keys must raise RuntimeError")
except RuntimeError:
    pass
assert net.emb.data[0, 0] == 7
m, u = net.load_state_dict(partial, strict=False)
assert m == ["norm.running", "norm.weight", "out", "pos"] and u == ["extra"] and net.emb.data[0, 0] == 1
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m02-l04 title="Token-budget batching and an LM collate function"
Write two functions.

`token_budget_batches(lengths, max_tokens, sort=False)`: walk the indices (in order `0..n-1`, or sorted by length with a stable sort when `sort=True`) and greedily build batches such that `len(batch) * max(lengths in batch) <= max_tokens`. Start a new batch when adding the next index would break the budget. A single sequence longer than `max_tokens` forms a batch on its own. Return a list of index lists.

`collate_lm(seqs, pad_id, max_length=None)`: for token-ID lists, truncate to `max_length` if given, right-pad to the longest, and return a dict of int64 arrays: `input_ids`, `attention_mask` (1 for real tokens), and `labels` (a copy of `input_ids` with padding positions set to `-100`; **no shifting**, the model shifts internally, Lesson 4.3).

@@starter
import numpy as np

def token_budget_batches(lengths, max_tokens, sort=False):
    pass


def collate_lm(seqs, pad_id, max_length=None):
    pass
@@check
import numpy as np
L = [5, 3, 8, 2, 2, 7, 1]
b = token_budget_batches(L, 16)
assert b == [[0, 1], [2, 3], [4, 5], [6]], b
assert all(len(x) * max(L[i] for i in x) <= 16 for x in b)
bs = token_budget_batches(L, 16, sort=True)
assert sorted(i for x in bs for i in x) == list(range(7))
assert bs == [[6, 3, 4, 1], [0, 5], [2]], bs
assert token_budget_batches([20, 3, 3], 10) == [[0], [1, 2]], "an over-long sequence gets its own batch"
assert token_budget_batches([], 10) == []
rng = np.random.default_rng(0)
LL = rng.integers(1, 100, 500).tolist()
for srt in (False, True):
    bb = token_budget_batches(LL, 512, sort=srt)
    assert sorted(i for x in bb for i in x) == list(range(500))
    assert all(len(x) * max(LL[i] for i in x) <= 512 for x in bb)
assert len(token_budget_batches(LL, 512, sort=True)) < len(token_budget_batches(LL, 512))
out = collate_lm([[5, 6, 7, 8], [9, 10]], pad_id=0, max_length=3)
assert out["input_ids"].tolist() == [[5, 6, 7], [9, 10, 0]]
assert out["attention_mask"].tolist() == [[1, 1, 1], [1, 1, 0]]
assert out["labels"].tolist() == [[5, 6, 7], [9, 10, -100]]
assert all(v.dtype == np.int64 for v in out.values())
o2 = collate_lm([[0, 4], [3]], pad_id=0)
assert o2["labels"].tolist() == [[0, 4], [3, -100]], "a real token equal to pad_id is not masked"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m02-l06 title="A training loop with accumulation, clipping and a schedule"
Write `train(w, X, y, micro_bs, accum, lr_fn, clip, epochs)` for linear regression with mean squared error, `pred = X @ w`, updating the NumPy array `w` **in place** with plain SGD.

- Micro-batches are consecutive slices of `micro_bs` rows (no shuffling; the last may be smaller). Groups are `accum` consecutive micro-batches (the last group may be smaller).
- Within a group, accumulate gradients so that the group's gradient equals the gradient of the **mean** squared error over all rows in the group (weight each micro-batch's mean-loss gradient by its share of the group's rows).
- After each group: compute the gradient's L2 norm, record it, scale the gradient by `min(1, clip / (norm + 1e-12))`, then update `w -= lr * grad` with `lr = lr_fn(step)` where `step` counts optimiser steps from 0 across all epochs.
- Return `(lrs_used, grad_norms)` as lists, one entry per optimiser step.

@@starter
import numpy as np

def train(w, X, y, micro_bs, accum, lr_fn, clip, epochs):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
X = rng.normal(size=(50, 4)); y = X @ np.array([1.0, -2.0, 0.5, 3.0]) + rng.normal(0, 0.1, 50)
lr_fn = lambda s: 0.05 * min(1.0, (s + 1) / 5)
w1 = np.zeros(4); arr = w1
lrs, norms = train(w1, X, y, micro_bs=8, accum=3, lr_fn=lr_fn, clip=1e9, epochs=4)
assert w1 is arr, "update w in place"
assert len(lrs) == len(norms) == 3 * 4, "ceil(7 micro-batches / 3) = 3 optimiser steps per epoch"
assert np.allclose(lrs, [lr_fn(s) for s in range(12)])
w2 = np.zeros(4); ref_norms = []
for e in range(4):
    for s0 in (0, 24, 48):
        Xb, yb = X[s0:s0 + 24], y[s0:s0 + 24]
        g = 2 * Xb.T @ (Xb @ w2 - yb) / len(yb)
        ref_norms.append(np.linalg.norm(g))
        w2 -= lr_fn(len(ref_norms) - 1) * g
assert np.allclose(w1, w2) and np.allclose(norms, ref_norms), "accumulation must equal big-batch training"
w3 = np.zeros(4)
before = w3.copy()
lrs3, n3 = train(w3, X, y, 10, 1, lambda s: 0.1, clip=0.5, epochs=1)
assert len(lrs3) == 5
assert np.linalg.norm(w3 - before) <= 5 * 0.1 * 0.5 + 1e-9, "each clipped update has norm at most lr * clip"
assert all(n > 0.5 for n in n3[:1]), "norms are recorded before clipping"
print("✓ Challenge 3 passed")
