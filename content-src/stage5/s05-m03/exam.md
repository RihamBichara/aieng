@@meta
id: s05-m03-exam
title: "GPU Training, Checkpointing & Keras Exam"

@@section intro
This exam checks whether you can train models on real hardware and keep the results: devices, transfers, asynchronous execution and memory budgets; mixed precision and loss scaling; throughput, MFU, profiling and `torch.compile`; full-state checkpoints, safe formats and atomic writes; reproducibility and exact resumption; and building and training models with Keras and `tf.data`.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s05-m03-l01
`x = torch.randn(8, 4); x.to("cuda"); model(x)` fails with a device mismatch although `model` is on the GPU. Why?

@@options
- `torch.randn` can't create GPU tensors
+ `x.to("cuda")` returns a new tensor and the result was discarded; write `x = x.to("cuda")` (or create it with `device="cuda"`)
- The model must be moved after the data
- `model(x)` needs `non_blocking=True`
@@explain
Tensor `.to()` isn't in place; module `.to()` is.

@@quiz x2 type=mc lesson=s05-m03-l01
Roughly how much memory does full fine-tuning of a 2B-parameter model with AdamW need for model state (weights, gradients, optimiser), before activations?

@@options
- 4 GB
- 8 GB
+ 32 GB
- 64 GB
@@explain
About 16 bytes per parameter, in fp32 or in mixed precision with fp32 master weights.

@@quiz x3 type=scenario lesson=s05-m03-l01
A benchmark reports that a 4096×4096 matmul takes 0.02 ms on a GPU, faster than the hardware could possibly compute it. What's the likely flaw?

@@options
- The GPU used TF32
+ The timing didn't synchronise, so it measured kernel launch time; call `torch.cuda.synchronize()` before reading the clock (or use CUDA events) and skip warm-up iterations
- The matrix was cached
- The benchmark ran on the CPU
@@explain
CUDA work is queued asynchronously.

@@quiz x4 type=mc lesson=s05-m03-l02
Which format has fp32's exponent range but only about 3 significant digits?

@@options
- fp16
+ bf16
- TF32
- int8
@@explain
bf16 = 1 sign, 8 exponent, 7 mantissa bits.

@@quiz x5 type=predict lesson=s05-m03-l02
```python norun
import numpy as np
w = np.float16(2048.0)
print(w + np.float16(1.0), np.float32(2048.0) + np.float32(1.0))
```

@@options
+ `2048.0 2049.0`
- `2049.0 2049.0`
- `inf 2049.0`
- `2048.0 2048.0`
@@explain
Near 2048, fp16's spacing is 2, so adding 1 rounds back to 2048: update swamping, the reason master weights stay fp32.

@@quiz x6 type=debug lesson=s05-m03-l02
An fp16 run with `GradScaler` skips almost every optimiser step for the whole of training, and the scale keeps shrinking toward tiny values. What does that indicate?

@@options
- Normal behaviour of dynamic scaling
+ The forward or backward pass genuinely produces inf/NaN regardless of the scale (e.g. overflow in attention logits or a log of 0), so the scaler keeps backing off; find the overflowing op (or switch to bf16)
- The growth interval is too short
- The learning rate is too low
@@explain
A few early skips are normal; persistent skips mean real overflows.

@@quiz x7 type=mc lesson=s05-m03-l03
A 500M-parameter model trains at 60,000 tokens/s on one GPU with a 312 TFLOP/s bf16 peak. What is its MFU?

@@options
- About 10%
+ About 58%
- About 29%
- About 96%
@@explain
6 × 5 × 10⁸ × 6 × 10⁴ = 1.8 × 10¹⁴ FLOP/s, which is 58% of 3.12 × 10¹⁴.

@@quiz x8 type=mc lesson=s05-m03-l03
Which symptom points to host (kernel-launch) overhead rather than a data-loading bottleneck?

@@options
- Long GPU-idle gaps at the start of each step while CPU workers decode images
+ A trace full of very short kernels with small gaps between them, one CPU core at 100%, and low MFU even though data is ready
- Matmul kernels dominating the profile
- Out-of-memory errors
@@explain
Fixes: bigger batches, `torch.compile`, CUDA graphs, fused optimisers.

@@quiz x9 type=scenario lesson=s05-m03-l03
`torch.compile` made your training 1.6× faster, but evaluation on variable-length documents became much slower and logs show repeated recompilation. What do you do?

@@options
- Stop using `torch.compile` everywhere
+ Pad or bucket evaluation inputs to a few fixed lengths, or compile with `dynamic=True` (or leave evaluation uncompiled)
- Increase the learning rate
- Use `mode="max-autotune"` for evaluation
@@explain
Each new shape can trigger a recompile.

@@quiz x10 type=mc lesson=s05-m03-l04
Why is `torch.load(path, weights_only=True)` (the default since PyTorch 2.6) safer than full unpickling?

@@options
- It loads faster
+ It only reconstructs tensors, primitive types and containers on an allowlist, so a malicious file can't execute arbitrary code through pickle
- It verifies a checksum
- It loads onto the CPU
@@explain
Safetensors goes further: no code at all, just a JSON header and bytes.

@@quiz x11 type=predict lesson=s05-m03-l04
```python norun
import json, struct
header = {"w": {"dtype": "F32", "shape": [2, 2], "data_offsets": [0, 16]},
          "b": {"dtype": "F32", "shape": [2], "data_offsets": [16, 24]}}
h = json.dumps(header).encode()
print(len(struct.pack("<Q", len(h))), max(v["data_offsets"][1] for v in header.values()))
```

@@options
+ `8 24`
- `4 24`
- `8 16`
- `16 24`
@@explain
The length prefix is always 8 bytes (u64); the data section holds 4 + 2 float32 values = 24 bytes.

@@quiz x12 type=debug lesson=s05-m03-l04
A job is pre-empted every few hours. Sometimes after a restart `last.pt` is corrupt and training must restart from scratch. The code calls `torch.save(state, "last.pt")` every 1,000 steps. What's the fix?

@@options
- Save every 10,000 steps instead
+ Save to `last.pt.tmp` in the same directory, flush/fsync, then `os.replace` it onto `last.pt`, and keep a couple of older checkpoints too
- Use `weights_only=True` when saving
- Save to a different disk each time
@@explain
Atomic replacement guarantees the visible checkpoint is always complete.

@@quiz x13 type=mc lesson=s05-m03-l05
What does `torch.use_deterministic_algorithms(True)` do?

@@options
- Fixes all random seeds
+ Makes PyTorch use deterministic implementations of operations (and raise an error for operations that have none), so repeated runs on the same setup match bitwise
- Disables the GPU
- Makes results identical across different GPUs
@@explain
Seeds still need setting; reproducibility across hardware is only statistical.

@@quiz x14 type=predict lesson=s05-m03-l05
```python norun
import numpy as np
a = np.float32(1e8); b = np.float32(-1e8); c = np.float32(1.0)
print(float((a + b) + c), float(a + (b + c)))
```

@@options
+ `1.0 0.0`
- `1.0 1.0`
- `0.0 0.0`
- `0.0 1.0`
@@explain
In float32, `-1e8 + 1` rounds back to `-1e8`. Floating-point addition isn't associative, so reduction order matters.

@@quiz x15 type=scenario lesson=s05-m03-l05
After resuming from a checkpoint, the run's losses differ from an uninterrupted reference run, although model, optimiser and scheduler states were restored and you call `torch.manual_seed(seed)` at start-up. Data shuffling uses the default generator. What's missing?

@@options
- A larger batch size
+ The generator states (torch CPU/CUDA, loader generator, NumPy) and the data position; re-seeding restarts the random streams instead of continuing them
- `cudnn.benchmark = True`
- A new optimiser
@@explain
Save and restore states, then skip the batches already consumed.

@@quiz x16 type=mc lesson=s05-m03-l06
What is the shape of a Keras `Dense(32)` kernel when its input has 128 features, and of the equivalent PyTorch `nn.Linear(128, 32)` weight?

@@options
- `(32, 128)` and `(128, 32)`
+ `(128, 32)` and `(32, 128)`
- `(128, 32)` and `(128, 32)`
- `(32,)` and `(32,)`
@@explain
Keras computes `x @ kernel`; PyTorch computes `x @ weight.T`.

@@quiz x17 type=mc lesson=s05-m03-l06
Why does `model.summary()` raise for a Keras Sequential model created without an `Input`?

@@options
- Sequential models have no summary
+ Layers build their weights lazily when the input shape is known; until the model is called or given an input shape, there are no weights to count
- Summary requires `compile()` first
- It only works on the TensorFlow backend
@@explain
Pass `keras.Input(shape=...)` as the first element or call the model once.

@@quiz x18 type=scenario lesson=s05-m03-l06
You must port a trained Keras image classifier (default channels_last, Conv2D kernels `(3, 3, 64, 128)`) to PyTorch. Which steps are needed for the convolution layers?

@@options
- None: the layouts are identical
+ Permute kernels to `(128, 64, 3, 3)` (out, in, kh, kw), feed PyTorch NCHW inputs (or transpose NHWC images), and verify with a parity test on real images
- Flip every kernel horizontally
- Transpose only the biases
@@explain
Both frameworks compute cross-correlation, so no flipping is needed.

@@quiz x19 type=mc lesson=s05-m03-l07
What does `validation_split=0.1` in `model.fit` select?

@@options
- A random 10% of the data
+ The last 10% of the arrays, before any shuffling
- The first 10% of the arrays
- A stratified 10% sample
@@explain
On sorted data this produces a biased validation set.

@@quiz x20 type=debug lesson=s05-m03-l07
A Keras model trained with `EarlyStopping(monitor="val_loss", patience=10)` is saved after `fit` returns, and its validation loss is noticeably worse than the best value in the history. Why?

@@options
- The history is wrong
+ Without `restore_best_weights=True`, the model keeps the weights of the last epoch, 10 epochs past the best one
- EarlyStopping ignores `val_loss`
- `fit` returns an untrained copy
@@explain
Set `restore_best_weights=True` or reload the checkpoint saved with `ModelCheckpoint(save_best_only=True)`.

@@quiz x21 type=mc lesson=s05-m03-l07
In a `tf.data` pipeline, where should `cache()` go relative to random augmentation?

@@options
- After augmentation, to cache the augmented images
+ Before augmentation (after deterministic decoding), so each epoch applies fresh random augmentations to the cached data
- It doesn't matter
- Caching can't be combined with augmentation
@@explain
Caching after augmentation freezes one epoch's random choices.

@@exercise c1 level=challenge lesson=s05-m03-l02 title="One mixed-precision optimiser step"
Write `amp_sgd_step(master, scaled_grads16, scaler, lr, max_norm)`:

- `master`: dict of float32 parameter arrays (updated **in place**);
- `scaled_grads16`: dict with the same keys of float16 gradient arrays, computed on the loss multiplied by `scaler["scale"]` (values may be inf/NaN);
- `scaler`: dict `{"scale": float, "growth_tracker": int, "growth_interval": int}` (updated in place).

Steps, in this order: unscale every gradient in **float32** (`g.astype(np.float32) / scale`); if any value is non-finite, **skip** the update, halve the scale, reset `growth_tracker` to 0 and return `{"skipped": True, "grad_norm": None}`. Otherwise compute the **global** L2 norm over all unscaled gradients, clip them by multiplying with `min(1, max_norm / (norm + 1e-6))`, update `master[k] -= lr * clipped[k]`, increment `growth_tracker`, and when it reaches `growth_interval`, double the scale and reset the tracker. Return `{"skipped": False, "grad_norm": norm}` (the norm **before** clipping, as a float).

@@starter
import numpy as np

def amp_sgd_step(master, scaled_grads16, scaler, lr, max_norm):
    pass
@@check
import numpy as np
master = {"w": np.array([1.0, 2.0], dtype=np.float32), "b": np.array([0.5], dtype=np.float32)}
w_arr = master["w"]
scaler = {"scale": 1024.0, "growth_tracker": 0, "growth_interval": 2}
g = {"w": (np.array([3.0, 4.0]) * 1024).astype(np.float16), "b": (np.array([0.0]) * 1024).astype(np.float16)}
r = amp_sgd_step(master, g, scaler, lr=0.1, max_norm=1.0)
assert r["skipped"] is False and abs(r["grad_norm"] - 5.0) < 1e-3, r
assert master["w"] is w_arr and np.allclose(master["w"], [1.0 - 0.1 * 0.6, 2.0 - 0.1 * 0.8], atol=1e-5), master["w"]
assert scaler == {"scale": 1024.0, "growth_tracker": 1, "growth_interval": 2}
bad = {"w": np.array([np.inf, 1.0], dtype=np.float16), "b": np.array([0.0], dtype=np.float16)}
before = {k: v.copy() for k, v in master.items()}
r2 = amp_sgd_step(master, bad, scaler, 0.1, 1.0)
assert r2 == {"skipped": True, "grad_norm": None} and scaler["scale"] == 512.0 and scaler["growth_tracker"] == 0
assert all(np.array_equal(before[k], master[k]) for k in master), "skipped steps don't touch the weights"
small = {"w": (np.array([0.001, 0.0]) * 512).astype(np.float16), "b": (np.array([0.002]) * 512).astype(np.float16)}
amp_sgd_step(master, small, scaler, 1.0, 10.0)
r3 = amp_sgd_step(master, small, scaler, 1.0, 10.0)
assert scaler["scale"] == 1024.0 and scaler["growth_tracker"] == 0, "grow after growth_interval clean steps"
assert abs(r3["grad_norm"] - np.sqrt(0.001 ** 2 + 0.002 ** 2)) < 1e-5, "norm of the unscaled gradients"
assert master["w"].dtype == np.float32
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m03-l05 title="Serialise a resumable training state"
Write `dump_state(arrays, meta)` → `bytes` and `load_state(blob)` → `(arrays, meta)`:

- `arrays`: dict of NumPy arrays with dtypes float32, float64 or int64 (any other dtype: `ValueError`); stored safetensors-style: 8-byte little-endian header length, a JSON header with `dtype` (`"F32"`, `"F64"`, `"I64"`), `shape` and consecutive `data_offsets` (names in sorted order), then raw little-endian bytes;
- `meta`: a JSON-serialisable dict (step, epoch, config, **NumPy generator states** from `rng.bit_generator.state`, …), stored in the header under `"__meta__"`;
- loading returns writable arrays with the original dtypes and shapes and an equal `meta`.

The check saves a training state mid-run, loads it, and verifies that a generator restored from the loaded meta continues the original stream exactly.

@@starter
import json, struct
import numpy as np

def dump_state(arrays, meta):
    pass


def load_state(blob):
    pass
@@check
import numpy as np, json, struct
rng = np.random.default_rng(11)
rng.random(5)
arrays = {"w": np.arange(6, dtype=np.float32).reshape(2, 3), "m": np.ones(3, dtype=np.float64), "perm": np.array([2, 0, 1], dtype=np.int64)}
meta = {"step": 120, "epoch": 3, "batch_in_epoch": 7, "rng": rng.bit_generator.state, "config": {"lr": 0.001}}
blob = dump_state(arrays, meta)
assert isinstance(blob, bytes)
n = struct.unpack("<Q", blob[:8])[0]
hdr = json.loads(blob[8:8 + n])
assert [k for k in hdr if k != "__meta__"] == ["m", "perm", "w"] and hdr["w"]["dtype"] == "F32" and hdr["m"]["data_offsets"] == [0, 24]
expected_next = rng.random(4)
a2, m2 = load_state(blob)
assert m2 == json.loads(json.dumps(meta)), "meta round-trips"
for k in arrays:
    assert a2[k].dtype == arrays[k].dtype and a2[k].shape == arrays[k].shape and np.array_equal(a2[k], arrays[k]), k
a2["w"][0, 0] = 5.0
r2 = np.random.default_rng(); r2.bit_generator.state = m2["rng"]
assert np.array_equal(r2.random(4), expected_next), "the restored generator continues the stream"
try:
    dump_state({"x": np.zeros(2, dtype=np.int32)}, {})
    raise AssertionError("unsupported dtypes must raise ValueError")
except ValueError:
    pass
assert load_state(dump_state({}, {"a": 1})) == ({}, {"a": 1})
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m03-l07 title="Bucketing by sequence length"
Write `bucket_by_length(stream, boundaries, batch_sizes, pad_value=0)`, a generator like `tf.data`'s `bucket_by_sequence_length`:

- `boundaries` is an increasing list `[b1, b2, …, bk]` defining `k + 1` buckets: bucket 0 holds sequences with `len < b1`, bucket `i` holds `b_i ≤ len < b_{i+1}`, the last holds `len ≥ bk`; `batch_sizes` has `k + 1` entries;
- read sequences (lists of ints) in order; append each to its bucket; as soon as a bucket holds `batch_sizes[i]` sequences, **yield** that batch and empty the bucket;
- when the stream ends, yield the remaining non-empty buckets in bucket order (partial batches);
- every yielded batch is a tuple `(ids, lengths)`: `ids` an int64 array of shape `(batch, max_len_in_batch)` right-padded with `pad_value`, `lengths` an int64 array of the original lengths.

Raise `ValueError` if `len(batch_sizes) != len(boundaries) + 1` or boundaries aren't strictly increasing.

@@starter
import numpy as np

def bucket_by_length(stream, boundaries, batch_sizes, pad_value=0):
    pass
@@check
import numpy as np
seqs = [[1] * 3, [2] * 8, [3] * 2, [4] * 12, [5] * 4, [6] * 9, [7] * 1, [8] * 15]
out = list(bucket_by_length(seqs, [5, 10], [2, 2, 2]))
lens = [b[1].tolist() for b in out]
assert lens == [[3, 2], [8, 9], [4, 1], [12, 15]], lens
ids0, l0 = out[0]
assert ids0.dtype == np.int64 and ids0.tolist() == [[1, 1, 1], [3, 3, 0]] and l0.dtype == np.int64
assert out[3][0].shape == (2, 15)
pv = list(bucket_by_length([[9, 9], [7]], [5], [3, 3], pad_value=-1))
assert len(pv) == 1 and pv[0][0].tolist() == [[9, 9], [7, -1]], "partial buckets flushed at the end"
assert list(bucket_by_length([], [5], [2, 2])) == []
gen = bucket_by_length(iter(seqs), [5, 10], [2, 2, 2])
first = next(gen)
assert first[1].tolist() == [3, 2], "it's a generator: batches are yielded as soon as they fill"
for bad in [([5, 10], [2, 2]), ([10, 5], [2, 2, 2]), ([5, 5], [1, 1, 1])]:
    try:
        list(bucket_by_length(seqs, *bad))
        raise AssertionError(f"{bad} must raise ValueError")
    except ValueError:
        pass
rng = np.random.default_rng(0)
many = [[1] * int(n) for n in rng.integers(1, 40, 500)]
batches = list(bucket_by_length(many, [8, 16, 24], [16, 8, 8, 4]))
assert sum(len(b[1]) for b in batches) == 500
for ids, ln in batches:
    assert ids.shape[1] == ln.max()
print("✓ Challenge 3 passed")
