@@meta
id: stage5-final
title: "Level 5 Final Examination: Deep Learning Frameworks"

@@section intro
This exam covers all five modules of Level 5: tensors and autograd; modules, data loading and training loops; GPU training, mixed precision, checkpointing and Keras; the Hugging Face Transformers, Datasets and Tokenizers libraries; and Accelerate, distributed training and CUDA. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (eight per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Level 5 counts as complete when you pass this exam, finish every module and sign off every project. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=mc lesson=s05-m01-l01
`X = torch.from_numpy(df.values)` feeds a float32 model and fails with a dtype error. Why?

@@options
- pandas data can't be converted
+ `from_numpy` keeps NumPy's float64 dtype; convert at the boundary with `.float()` (or `torch.as_tensor(..., dtype=torch.float32)`)
- The model needs int64 inputs
- `from_numpy` always produces float16
@@explain
Converting the model to float64 instead would double memory and slow it down.

@@quiz f2 type=predict lesson=s05-m01-l02
```python norun
import torch
x = torch.arange(12).reshape(3, 4)
print(x.t().is_contiguous(), x.t().contiguous().stride())
```

@@options
+ `False (3, 1)`
- `True (1, 3)`
- `False (1, 3)`
- `True (4, 1)`
@@explain
The transpose has strides `(1, 4)`; `.contiguous()` copies into row-major `(4, 3)` with strides `(3, 1)`.

@@quiz f3 type=mc lesson=s05-m01-l02
`(N, 1)` predictions minus `(N,)` targets gives what shape?

@@options
- `(N,)`
- `(N, 1)`
+ `(N, N)`
- An error
@@explain
Broadcasting aligns `(N, 1)` with `(1, N)`. Squeeze predictions before computing losses.

@@quiz f4 type=mc lesson=s05-m01-l03
Why must backward closures use `+=` rather than `=`?

@@options
- For speed
+ A value used on several paths receives gradient from each; contributions must add (the multivariable chain rule)
- Because gradients are always positive
- To avoid NaNs
@@explain
`a * a`, residual connections and tied weights all depend on it.

@@quiz f5 type=predict lesson=s05-m01-l03
```python norun
import torch
w = torch.tensor(1.0, requires_grad=True)
(w * 3).backward()
(w * 4).backward()
print(w.grad)
```

@@options
+ `tensor(7.)`
- `tensor(4.)`
- `tensor(3.)`
- `tensor(12.)`
@@explain
Gradients accumulate across `backward()` calls until zeroed.

@@quiz f6 type=mc lesson=s05-m01-l04
What is the gradient of a `(64,)` bias that was broadcast over a `(32, 64)` output?

@@options
- The `(32, 64)` upstream gradient
+ The upstream gradient summed over the batch dimension, shape `(64,)`
- The mean over the batch, shape `(32,)`
- Zero
@@explain
Unbroadcasting sums over every dimension that broadcasting added or stretched.

@@quiz f7 type=debug lesson=s05-m01-l05
An evaluation loop runs out of GPU memory, though training with the same batch size works. It calls `model.eval()` and computes `model(x)` for each batch. What's missing?

@@options
- A larger GPU
+ `torch.no_grad()` (or `inference_mode()`): without it every evaluation batch builds an autograd graph and keeps activations
- `model.train()`
- `torch.cuda.empty_cache()` after each batch
@@explain
`eval()` changes layer behaviour; it doesn't stop graph recording.

@@quiz f8 type=mc lesson=s05-m01-l05
What does a straight-through estimator do?

@@options
- Removes gradients from a layer
+ Uses a non-differentiable operation (like rounding) in the forward pass but passes the gradient through unchanged in the backward pass
- Averages gradients across devices
- Clips gradients to a range
@@explain
Common in quantisation-aware training.

@@quiz f9 type=mc lesson=s05-m02-l01
Why does `self.layers = [nn.Linear(8, 8) for _ in range(4)]` break training?

@@options
- Lists are slow
+ Plain lists aren't registered: the layers are missing from `parameters()`, `.to(device)` and `state_dict()`; use `nn.ModuleList`
- `nn.Linear` can't be stored in lists
- It only breaks on GPUs
@@explain
Registration happens in `nn.Module.__setattr__` for Modules and Parameters only.

@@quiz f10 type=predict lesson=s05-m02-l02
```python norun
import torch.nn as nn
m = nn.Sequential(nn.Embedding(100, 16), nn.Linear(16, 4))
print(sum(p.numel() for p in m.parameters()), list(m.state_dict())[1:])
```

@@options
+ `1668 ['1.weight', '1.bias']`
- `1668 ['0.weight', '1.weight']`
- `1600 ['1.weight', '1.bias']`
- `1664 ['1.weight']`
@@explain
1,600 embedding weights + 16 × 4 + 4 = 1,668; state-dict keys use container positions.

@@quiz f11 type=mc lesson=s05-m02-l03
What does `default_collate` do with a batch of `(tensor, int)` examples?

@@options
- Returns a list of tuples
+ Returns a tuple: a stacked tensor of shape `(B, …)` and an int64 tensor of shape `(B,)`
- Concatenates everything into one tensor
- Pads the tensors
@@explain
Variable-length tensors need a custom collate that pads.

@@quiz f12 type=scenario lesson=s05-m02-l04
With `num_workers=8`, an augmentation pipeline that draws from `self.rng = np.random.default_rng(0)` created in `__init__` produces suspiciously correlated augmentations. What's the fix?

@@options
- Use `num_workers=0` permanently
+ Re-create the generator per worker in a `worker_init_fn` using `torch.utils.data.get_worker_info().seed`
- Increase `prefetch_factor`
- Seed NumPy's global RNG once in the main process
@@explain
Each worker gets a copy of the same generator state.

@@quiz f13 type=mc lesson=s05-m02-l05
In which order should a training step call the optimiser and the scheduler?

@@options
- `scheduler.step()` then `optimizer.step()`
+ `optimizer.step()` then `scheduler.step()`
- Only `scheduler.step()`
- Either order is equivalent
@@explain
Reversing them skips the first value of the schedule (and PyTorch warns).

@@quiz f14 type=predict lesson=s05-m02-l06
```python norun
batch_means = [0.2, 0.2, 1.0]
sizes = [100, 100, 10]
print(round(sum(batch_means) / 3, 3), round(sum(m * n for m, n in zip(batch_means, sizes)) / sum(sizes), 3))
```

@@options
+ `0.467 0.238`
- `0.238 0.467`
- `0.467 0.467`
- `0.2 0.238`
@@explain
Averaging batch means over-weights the small last batch.

@@quiz f15 type=debug lesson=s05-m02-l06
With gradient accumulation over 8 micro-batches, the effective learning rate seems 8× too high. What's the likely bug?

@@options
- The scheduler is per epoch
+ Each micro-batch's mean loss isn't divided by 8, so the accumulated gradient is a sum of 8 means
- `zero_grad()` is called every micro-batch
- The batch size is too small
@@explain
Scale each micro-batch loss by its share of the accumulated batch.

@@quiz f16 type=mc lesson=s05-m02-l07
A 1,000-class classifier's first logged loss is 6.9. What does that suggest?

@@options
- A bug in the loss
+ Nothing alarming: ln 1000 ≈ 6.91, the expected loss for near-uniform initial predictions
- The model is already trained
- The learning rate is too low
@@explain
The initial-loss check passes; next, overfit one batch.

@@quiz f17 type=mc lesson=s05-m03-l01
Which call does **not** force a CPU–GPU synchronisation?

@@options
- `loss.item()`
- `print(tensor)`
- `if (x > 0).any():`
+ `y = x @ w` with both tensors on the GPU
@@explain
The matmul is queued asynchronously; the others need values on the CPU.

@@quiz f18 type=mc lesson=s05-m03-l01
What does activation checkpointing trade?

@@options
- Precision for speed
+ Extra computation (recomputing activations during backward) for much less activation memory
- GPU memory for CPU memory
- Accuracy for memory
@@explain
Model state is unaffected; only activations shrink.

@@quiz f19 type=predict lesson=s05-m03-l02
```python norun
import numpy as np
print(np.float16(70000.0), np.float16(3e-8), np.float16(1.0) + np.float16(0.0004))
```

@@options
+ `inf 0.0 1.0`
- `70000.0 3e-08 1.0004`
- `65504.0 0.0 1.0`
- `inf 3e-08 1.0`
@@explain
Overflow above 65,504, underflow below about 6 × 10⁻⁸, and a 10-bit mantissa that can't represent 1.0004.

@@quiz f20 type=debug lesson=s05-m03-l02
An fp16 run clips gradients right after `scaler.scale(loss).backward()` and before `scaler.step()`. Training barely progresses. Fix?

@@options
- Disable clipping
+ Call `scaler.unscale_(optimizer)` before `clip_grad_norm_`, so clipping sees true gradient magnitudes
- Use a larger loss scale
- Clip after `scaler.update()`
@@explain
Scaled gradients are tens of thousands of times too large, so clipping always shrinks them drastically.

@@quiz f21 type=mc lesson=s05-m03-l03
Training a 1B-parameter model at 30,000 tokens/s on one GPU with a 312 TFLOP/s bf16 peak gives what MFU?

@@options
- About 10%
+ About 58%
- About 29%
- About 87%
@@explain
6 × 10⁹ × 3 × 10⁴ = 1.8 × 10¹⁴ FLOP/s ≈ 58% of peak.

@@quiz f22 type=scenario lesson=s05-m03-l04
You download a `.bin` checkpoint from an unfamiliar Hub repo. How do you load it safely?

@@options
- `torch.load(path, weights_only=False)` to make sure it loads
+ Prefer a safetensors version; otherwise `torch.load(path, weights_only=True)`, never full unpickling of untrusted files
- Rename it to `.pt`
- Load it inside `torch.no_grad()`
@@explain
Pickle files can execute code when loaded.

@@quiz f23 type=mc lesson=s05-m03-l05
Why is re-seeding generators on resume wrong?

@@options
- Seeds can only be set once per process
+ It restarts the random streams, replaying the numbers already used; resumption must restore generator **states** (and the data position)
- It makes training non-deterministic
- It changes the model architecture
@@explain
A generator after many draws is in a different state from a freshly seeded one.

@@quiz f24 type=mc lesson=s05-m03-l06
How do you port a Keras `Conv2D` kernel of shape `(3, 3, 32, 64)` to PyTorch?

@@options
- Use it as is
+ Permute to `(64, 32, 3, 3)` (out, in, kh, kw) and feed NCHW inputs
- Transpose to `(3, 3, 64, 32)`
- Flip the kernel spatially
@@explain
Keras is channels_last with `(kh, kw, in, out)` kernels.

@@quiz f25 type=mc lesson=s05-m04-l01
Why pin a commit hash in `from_pretrained`?

@@options
- To download faster
+ So the model and tokenizer files can't change when the repo owner pushes updates to `main`
- To enable `trust_remote_code`
- Because branches aren't supported
@@explain
Reproducible evaluations and stable services depend on it.

@@quiz f26 type=predict lesson=s05-m04-l01
```python norun
V, d, inter, L, heads, kv = 128256, 4096, 14336, 32, 32, 8
hd = d // heads
per_layer = 2 * d * d + 2 * d * kv * hd + 3 * d * inter + 2 * d
total = 2 * V * d + L * per_layer + d
print(round(total / 1e9, 2))
```

@@options
+ `8.03`
- `7.0`
- `6.74`
- `8.49`
@@explain
A Llama-3-8B-shaped config: GQA's 8 KV heads shrink K and V, while the 128k vocabulary adds about 1 billion parameters in the embedding and head.

@@quiz f27 type=debug lesson=s05-m04-l02
Batched generation returns sensible continuations only for the longest prompt. The tokenizer pads on the right. Fix?

@@options
- Increase `temperature`
+ Use `padding_side="left"` (with a pad token set) and pass the attention mask to `generate()`
- Use greedy decoding
- Remove special tokens
@@explain
With right padding, shorter prompts are followed by pad tokens before the generated text.

@@quiz f28 type=mc lesson=s05-m04-l03
What is the effective batch size with `per_device_train_batch_size=2`, `gradient_accumulation_steps=32` on 2 GPUs?

@@options
- 64
+ 128
- 32
- 4
@@explain
2 × 32 × 2 = 128.

@@quiz f29 type=mc lesson=s05-m04-l04
Why can a batched `datasets.map` return more rows than it receives?

@@options
- It can't
+ In batched mode the function maps a dict of lists to a dict of lists, and the output columns only need to agree with each other (remove the original columns when the row count changes)
- Because Arrow duplicates rows
- Only when `num_proc > 1`
@@explain
That's how documents become chunks.

@@quiz f30 type=predict lesson=s05-m04-l05
```python norun
docs = [[5, 6, 7, 8], [9]]
stream = [t for d in docs for t in d + [0]]
print(len(stream), [stream[i:i + 3] for i in range(0, len(stream) // 3 * 3, 3)])
```

@@options
+ `7 [[5, 6, 7], [8, 0, 9]]`
- `7 [[5, 6, 7], [8, 0, 9], [0]]`
- `5 [[5, 6, 7], [8, 9]]`
- `7 [[5, 6, 7, 8], [0, 9, 0]]`
@@explain
`group_texts` drops the remainder (the final EOS here).

@@quiz f31 type=mc lesson=s05-m04-l06
Which tokenizer family never produces an unknown token?

@@options
- WordPiece
+ Byte-level BPE (GPT-2, Llama 3 style), because any text is a sequence of bytes in its base vocabulary
- Word-level tokenizers
- Character tokenizers with a fixed alphabet
@@explain
WordPiece maps unmatched words to `[UNK]`.

@@quiz f32 type=scenario lesson=s05-m04-l07
A QA model must answer from 10-page contracts with a 512-token limit. Answers are at most 50 tokens. Which preprocessing is right?

@@options
- Truncate each contract to 512 tokens
+ Overlapping windows: `truncation="only_second"`, `return_overflowing_tokens=True`, a stride well above 50; score spans in every window and keep the best
- Tokenise the question with stride
- Remove special tokens
@@explain
Overlap guarantees every short answer appears whole in some window.

@@quiz f33 type=mc lesson=s05-m05-l01
Why does Accelerate's prepared scheduler step `num_processes` times per optimiser step by default?

@@options
- It's a bug
+ With `split_batches=False`, each process consumes a full batch, so one optimiser step covers `num_processes` batches of the original loader; stepping that many times keeps schedules defined on the unprepared loader correct
- To warm up faster
- Because each GPU has its own learning rate
@@explain
Define the schedule length before `prepare()`.

@@quiz f34 type=mc lesson=s05-m05-l02
What must a hand-written DDP loop call every epoch?

@@options
- `dist.init_process_group()`
+ `sampler.set_epoch(epoch)` on the DistributedSampler
- `torch.cuda.empty_cache()`
- `model.module.reset_parameters()`
@@explain
Otherwise every epoch has the same order.

@@quiz f35 type=predict lesson=s05-m05-l02
```python norun
for n in (2, 4, 16):
    print(round(2 * (n - 1) / n, 3), end=" ")
```

@@options
+ `1.0 1.5 1.875 `
- `2.0 2.0 2.0 `
- `0.5 0.25 0.062 `
- `1.0 3.0 15.0 `
@@explain
The per-GPU data volume of ring all-reduce, as a multiple of the gradient size, approaches 2.

@@quiz f36 type=mc lesson=s05-m05-l03
Why must CUDA kernels check `if (i < n)`?

@@options
- To avoid warp divergence
+ The grid is a whole number of blocks, so the last block usually contains threads with indices past the end of the data
- Because thread indices can be negative
- For coalesced memory access
@@explain
Without it, those threads read or write out of bounds.

@@quiz f37 type=mc lesson=s05-m05-l04
Which operation is compute-bound on a modern GPU in bf16?

@@options
- LayerNorm over a large activation tensor
- A GELU over a large activation tensor
- A batch-1 decoding matmul
+ A 4096 × 4096 × 4096 matrix multiplication
@@explain
Its intensity (~1,365 FLOP/byte) is far above the ~300 FLOP/byte ridge; the others are memory-bound.

@@quiz f38 type=scenario lesson=s05-m05-l04
Your serving GPU reaches high throughput with 64 concurrent requests but each user's tokens/s barely changes from 1 to 16 concurrent requests. Why?

@@options
- The GPU is broken
+ Decoding is memory-bound: each step reads all weights once regardless of batch size, so up to a point extra requests ride along almost for free and per-step time stays nearly constant
- Requests are processed sequentially
- The KV cache is disabled
@@explain
Throughput rises with batch size until the step becomes compute-bound (or KV-cache reads dominate).

@@quiz f39 type=debug lesson=s05-m05-l05
"CUDA error: device-side assert triggered" appears at a `loss.item()` line. Labels range from 0 to 10 but the classifier has 10 outputs. What happened, and how do you confirm?

@@options
- The loss is NaN; lower the learning rate
+ A label of 10 is out of range for 10 classes; the assert fired in the cross-entropy kernel and surfaced later. Rerun with `CUDA_LAUNCH_BLOCKING=1` or on CPU to see the clear error
- `.item()` can't be called on GPU tensors
- The GPU ran out of memory
@@explain
Asynchronous errors surface at the next synchronisation point.

@@quiz f40 type=mc lesson=s05-m05-l05
What makes FlashAttention exact despite never storing the full score matrix?

@@options
- It drops small scores
+ The online softmax: a running max and sum per row, with previous partial sums and outputs rescaled by `exp(m_old − m_new)` whenever the max grows
- Low-rank approximation
- Computing attention in fp64
@@explain
The final normalisation divides by the exact sum.

@@exercise c1 level=challenge lesson=s05-m02-l06 title="Token-weighted LM loss across micro-batches"
Write `accumulated_lm_grads(logits_list, labels_list)` for causal language modelling over several micro-batches that together form one optimiser step.

- Each `logits_list[i]` has shape `(B_i, T_i, V)`, each `labels_list[i]` shape `(B_i, T_i)` with integer ids or `-100`.
- Like Hugging Face models, shift internally: logits at position `t` predict the label at `t + 1` (positions whose shifted label is `-100` are ignored).
- The step's loss is the **mean over all non-ignored target tokens of all micro-batches together** (not the mean of per-micro-batch means).
- Return `(loss, grads)` where `grads[i]` has the shape of `logits_list[i]` and holds the gradient of that global loss with respect to the logits (zeros at the last position and at ignored positions). Compute log-softmax stably.

@@starter
import numpy as np

def accumulated_lm_grads(logits_list, labels_list):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
V = 7
logits = [rng.normal(size=(2, 5, V)), rng.normal(size=(1, 3, V)), rng.normal(size=(3, 4, V)) * 10]
labels = [rng.integers(0, V, (2, 5)), rng.integers(0, V, (1, 3)), rng.integers(0, V, (3, 4))]
labels[0][1, 3:] = -100; labels[2][0, 1:] = -100
loss, grads = accumulated_lm_grads(logits, labels)
def global_loss(ls):
    tot, cnt = 0.0, 0
    for L, y in zip(ls, labels):
        z = L[:, :-1]; t = y[:, 1:]
        lse = np.log(np.exp(z - z.max(-1, keepdims=True)).sum(-1)) + z.max(-1)
        for b in range(t.shape[0]):
            for j in range(t.shape[1]):
                if t[b, j] != -100:
                    tot += lse[b, j] - z[b, j, t[b, j]]; cnt += 1
    return tot / cnt
assert np.isclose(loss, global_loss(logits)), (loss, global_loss(logits))
for i in range(3):
    assert grads[i].shape == logits[i].shape and np.all(grads[i][:, -1] == 0)
eps = 1e-5
for (i, idx) in [(0, (0, 1, 2)), (0, (1, 3, 4)), (1, (0, 0, 6)), (2, (1, 2, 0)), (2, (0, 1, 3))]:
    up = [l.copy() for l in logits]; dn = [l.copy() for l in logits]
    up[i][idx] += eps; dn[i][idx] -= eps
    num = (global_loss(up) - global_loss(dn)) / (2 * eps)
    assert abs(grads[i][idx] - num) < 1e-6, (i, idx, grads[i][idx], num)
assert np.isclose(sum(g.sum() for g in grads), 0.0, atol=1e-9), "softmax gradients sum to zero per position"
assert np.all(np.isfinite(loss)) and loss > 0
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m03-l05 title="A mixed-precision trainer that resumes exactly"
Write `class AmpTrainer(X, y, seed, batch_size=8, lr=0.05, init_scale=2.0**16, growth_interval=3)` for linear regression (MSE, `pred = X @ w`, `w` starts at zeros, plain SGD) with simulated fp16 gradients and dynamic loss scaling:

- each `step()`: draw `idx = rng.integers(0, n, batch_size)` from `np.random.default_rng(seed)` (created in `__init__`); compute the fp32 gradient `g = 2 X_bᵀ(X_b w − y_b)/batch_size`; simulate fp16: `g16 = (g * scale).astype(np.float16)`; unscale `g16.astype(np.float32) / scale`; if non-finite: skip the update, halve the scale, reset the growth tracker, count a skipped step; else `w -= lr * g` (with the unscaled float32 gradient), increment the tracker and double the scale after `growth_interval` clean steps;
- `step()` returns True if the update was applied;
- attributes `w`, `scale`, `skipped`, `steps` (calls to `step()` so far);
- `state_dict()` / `load_state_dict(state)` capture everything needed to continue **exactly** (weights copied, scale, growth tracker, counters, generator state).

The check runs 30 steps straight through and compares with 12 steps, a save, a load into a fresh trainer (built with a different seed) and 18 steps.

@@starter
import copy
import numpy as np

class AmpTrainer:
    pass
@@check
import numpy as np
rng = np.random.default_rng(3)
X = rng.normal(size=(40, 3)); y = X @ np.array([20.0, -10.0, 5.0])
full = AmpTrainer(X, y, seed=0)
applied = [full.step() for _ in range(30)]
assert full.steps == 30 and full.skipped == applied.count(False) and full.skipped >= 1, "large gradients overflow fp16 at first"
assert full.scale < 2.0 ** 16
a = AmpTrainer(X, y, seed=0)
for _ in range(12):
    a.step()
st = a.state_dict()
a.step()
b = AmpTrainer(X, y, seed=99)
b.load_state_dict(st)
for _ in range(18):
    b.step()
assert np.array_equal(b.w, full.w) and b.scale == full.scale and b.skipped == full.skipped and b.steps == 30
b2 = AmpTrainer(X, y, seed=99); b2.load_state_dict(st)
assert not np.shares_memory(b2.w, a.w)
small = AmpTrainer(X / 1000, y / 1000, seed=1, init_scale=1.0, growth_interval=2)
for _ in range(4):
    small.step()
assert small.scale == 4.0 and small.skipped == 0, "the scale doubles after every 2 clean steps"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m04-l07 title="An end-to-end NER pipeline"
Write `ner_pipeline(text, vocab, model_fn, id2label)`:

1. **Pre-tokenize** like BERT: lowercase each character and strip accents (NFD, drop category `"Mn"`), split on whitespace, and make each punctuation character (category starting with `"P"`) its own word; keep each word's `(start, end)` span in the **original** text.
2. **WordPiece** each word with greedy longest-match (`##` for continuations; if any part fails, the whole word is `"[UNK]"` covering the whole word span). Token offsets: a piece covering characters `s:e` of a word starting at `ws` has span `(ws + s, ws + e)`.
3. Build `ids = [vocab["[CLS]"]] + token ids + [vocab["[SEP]"]]` (unknown tokens map to `vocab["[UNK]"]`), with `word_ids` (`None` for the specials) and offsets (`(0, 0)` for the specials).
4. Call `model_fn(ids)` → logits of shape `(len(ids), C)`. Each word's label is `id2label[argmax]` of its **first** token.
5. Merge words into entities with BIO rules (`B-X` starts, `I-X` continues an `X` entity or starts one, `O` ends). Return a list of `{"type", "start", "end", "text"}` with `text` taken from the original string.

@@starter
import unicodedata
import numpy as np

def ner_pipeline(text, vocab, model_fn, id2label):
    pass
@@check
import numpy as np
tokens = ["[PAD]", "[UNK]", "[CLS]", "[SEP]", "ada", "love", "##lace", "visited", "new", "york", ",", "in", "may", "san", "##tos", "."]
vocab = {t: i for i, t in enumerate(tokens)}
inv = {i: t for t, i in vocab.items()}
id2label = {0: "O", 1: "B-PER", 2: "I-PER", 3: "B-LOC", 4: "I-LOC", 5: "B-DATE"}
lab = {"ada": 1, "love": 2, "##lace": 0, "new": 3, "york": 4, "may": 5, "san": 1, "##tos": 0, "[UNK]": 2}
def model_fn(ids):
    out = np.zeros((len(ids), 6))
    for i, t in enumerate(ids):
        out[i, lab.get(inv[t], 0)] = 5.0
    return out
text = "Ada Lovelace visited New York, in May. Sántos Øyvind"
ents = ner_pipeline(text, vocab, model_fn, id2label)
got = [(e["type"], e["text"], e["start"], e["end"]) for e in ents]
assert got == [("PER", "Ada Lovelace", 0, 12), ("LOC", "New York", 21, 29), ("DATE", "May", 34, 37),
               ("PER", "Sántos Øyvind", 39, 52)], got
seen = {}
def spy(ids):
    seen["ids"] = list(ids)
    return model_fn(ids)
ner_pipeline("Lovelace!", vocab, spy, id2label)
assert seen["ids"] == [2, 5, 6, 1, 3], seen["ids"]
assert ner_pipeline("visited", vocab, model_fn, id2label) == []
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s05-m05-l02 title="Plan a full fine-tuning job"
Write `plan_job(cfg, n_tokens, seq_len, target_tokens_per_step, gpu, n_gpus, mfu)`:

- `cfg` is a LLaMA-style config dict (`vocab_size`, `hidden_size`, `intermediate_size`, `num_hidden_layers`, `num_attention_heads`, optional `num_key_value_heads`, optional `tie_word_embeddings`); compute the parameter count `P` with the formula from Lesson 4.1 (no biases, Q/O `d×d`, K/V `d × kv·head_dim`, SwiGLU `3·d·intermediate`, two norms per layer, final norm, untied head unless tied);
- `gpu` is a dict with `"memory"` (bytes), `"peak_flops"`, `"price_per_hour"` and `"overhead"` (bytes reserved for the CUDA context and buffers);
- model-state memory per GPU for ZeRO stage `s` with mixed-precision Adam: stage 0 `16P`, 1 `4P + 12P/N`, 2 `2P + 14P/N`, 3 `16P/N`; activation memory per sequence (FlashAttention, bf16, no checkpointing): `seq_len × hidden × 34 × layers` bytes;
- choose the **lowest** stage for which at least one sequence fits; the micro-batch is the largest number of sequences that fits on that stage, capped so that `micro × seq_len × n_gpus ≤ target_tokens_per_step`;
- `accum = ceil(target_tokens_per_step / (micro × seq_len × n_gpus))`; `tokens_per_step = micro × seq_len × n_gpus × accum`; `steps = ceil(n_tokens / tokens_per_step)`;
- `hours = 6 × P × n_tokens / (mfu × peak_flops × n_gpus) / 3600`; `cost = hours × n_gpus × price_per_hour`.

Return a dict with `params`, `stage`, `micro_batch`, `accum`, `tokens_per_step`, `steps`, `hours`, `cost`; or `None` if no stage fits even one sequence.

@@starter
import math

def plan_job(cfg, n_tokens, seq_len, target_tokens_per_step, gpu, n_gpus, mfu):
    pass
@@check
import math
cfg8 = dict(vocab_size=128256, hidden_size=4096, intermediate_size=14336, num_hidden_layers=32,
            num_attention_heads=32, num_key_value_heads=8)
h100 = {"memory": 80e9, "peak_flops": 989e12, "price_per_hour": 3.0, "overhead": 4e9}
p = plan_job(cfg8, 2e9, 4096, 1_048_576, h100, 8, 0.4)
assert p["params"] == 8_030_261_248
P8 = 8_030_261_248
assert p["stage"] == 1, "plain DDP (16 bytes/param = 128 GB) can't fit; ZeRO-1 leaves room for one 4k sequence"
act = 4096 * 4096 * 34 * 32
free = 80e9 - 4e9 - (4 * P8 + 12 * P8 / 8)
assert p["micro_batch"] == min(int(free // act), 1_048_576 // (4096 * 8))
assert p["accum"] == math.ceil(1_048_576 / (p["micro_batch"] * 4096 * 8))
assert p["tokens_per_step"] == p["micro_batch"] * 4096 * 8 * p["accum"] and p["steps"] == math.ceil(2e9 / p["tokens_per_step"])
assert math.isclose(p["hours"], 6 * 8_030_261_248 * 2e9 / (0.4 * 989e12 * 8) / 3600)
assert math.isclose(p["cost"], p["hours"] * 8 * 3.0)
small = dict(vocab_size=32000, hidden_size=1024, intermediate_size=2816, num_hidden_layers=12,
             num_attention_heads=16, tie_word_embeddings=True)
q = plan_job(small, 1e8, 1024, 65536, h100, 2, 0.35)
assert q["stage"] == 0 and q["micro_batch"] == 65536 // (1024 * 2) and q["accum"] == 1
tiny_gpu = dict(h100, memory=10e9)
assert plan_job(cfg8, 1e9, 4096, 1_048_576, tiny_gpu, 2, 0.4) is None
print("✓ Challenge 4 passed")
