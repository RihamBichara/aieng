@@meta
id: s05-m05-exam
title: "Accelerate, Distributed Training & CUDA Exam"

@@section intro
This exam checks whether you can scale training and reason about GPU performance: Accelerate and what `prepare()` changes; data parallelism, all-reduce, samplers and ZeRO/FSDP sharding; the CUDA execution model (threads, warps, blocks, SMs, occupancy); memory bandwidth, arithmetic intensity, the roofline, tiling and shape effects; and CUDA as seen from PyTorch (streams, the caching allocator, CUDA errors, fusion and FlashAttention).

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s05-m05-l01
Which statement about `accelerator.prepare()` is true?

@@options
- It only moves the model to the GPU
+ It places the model and batches on the right device, wraps the model for distributed training when needed, shards data loaders across processes and wraps the optimiser and scheduler for mixed precision and accumulation
- It compiles the model with `torch.compile`
- It downloads the model from the Hub
@@explain
That's why the same loop runs on one device or many.

@@quiz x2 type=predict lesson=s05-m05-l01
```python norun
import math
loader_len, num_processes, accum, epochs = 2000, 4, 4, 2
per_process_batches = math.ceil(loader_len / num_processes)
opt_steps = math.ceil(per_process_batches / accum) * epochs
print(opt_steps, math.ceil(loader_len / accum) * epochs)
```

@@options
+ `250 1000`
- `1000 1000`
- `250 250`
- `125 500`
@@explain
Each process does 250 optimiser steps; the schedule should be defined with 1,000 steps (from the unprepared loader), because the prepared scheduler advances 4 times per optimiser step.

@@quiz x3 type=mc lesson=s05-m05-l01
Why use `accelerator.gather_for_metrics` rather than computing metrics on each process?

@@options
- It's faster
+ Each process evaluated a different shard; gathering combines them, and `gather_for_metrics` also drops the samples duplicated to even out the last batches
- Metrics can only be computed on rank 0's GPU
- It computes metrics in fp32
@@explain
Plain `gather` keeps the duplicates.

@@quiz x4 type=scenario lesson=s05-m05-l01
After a multi-GPU Accelerate run, `model.save_pretrained("out")` produces a checkpoint whose keys start with `module.` and loading it into a fresh model fails. What should the script have done?

@@options
- Saved with `torch.save(model)`
+ `accelerator.wait_for_everyone()`, then on the main process `accelerator.unwrap_model(model).save_pretrained("out")`
- Saved from every process
- Used `strict=False` when loading
@@explain
Unwrapping removes the DDP wrapper (and its prefix) before saving.

@@quiz x5 type=mc lesson=s05-m05-l02
In DDP, what is communicated between processes during each training step?

@@options
- The model weights
- The input batches
+ The gradients, averaged with an all-reduce (in buckets, overlapping with the backward pass)
- The optimiser state
@@explain
Identical starting weights + identical averaged gradients keep replicas in sync.

@@quiz x6 type=predict lesson=s05-m05-l02
```python norun
params = 3e9
per_gpu_ddp = 16 * params / 1e9
per_gpu_zero3_8 = 16 * params / 8 / 1e9
per_gpu_zero1_8 = (4 * params + 12 * params / 8) / 1e9
print(per_gpu_ddp, per_gpu_zero3_8, per_gpu_zero1_8)
```

@@options
+ `48.0 6.0 16.5`
- `48.0 6.0 6.0`
- `48.0 48.0 16.5`
- `16.0 2.0 5.5`
@@explain
DDP keeps everything; ZeRO-1 shards only the 12 bytes/param of optimiser state; ZeRO-3 shards all 16.

@@quiz x7 type=debug lesson=s05-m05-l02
A hand-written DDP job hangs forever at the end of the first epoch on 4 GPUs. One rank's data loader produces one batch fewer than the others. Why does it hang?

@@options
- NCCL is broken
+ The other ranks wait in an all-reduce for a rank that has no more batches; use a sampler that pads or drops so all ranks run the same number of steps
- The learning rate is too high
- The model is too large
@@explain
Collective operations require every rank to participate.

@@quiz x8 type=mc lesson=s05-m05-l02
Why does ring all-reduce scale well to many GPUs?

@@options
- It sends nothing between GPUs
+ Each GPU sends about 2(N − 1)/N × the data, which stays near 2× the data size no matter how many GPUs participate
- It uses the CPU for reductions
- It only works with two GPUs
@@explain
Total time is then dominated by bandwidth, not the number of participants.

@@quiz x9 type=mc lesson=s05-m05-l03
How is a thread's global index computed in a 1-D CUDA kernel?

@@options
- `threadIdx.x * blockIdx.x`
+ `blockIdx.x * blockDim.x + threadIdx.x`
- `gridDim.x * threadIdx.x`
- `blockDim.x + threadIdx.x`
@@explain
Followed by a bounds check, because the grid is rounded up to whole blocks.

@@quiz x10 type=predict lesson=s05-m05-l03
```python norun
import math
threads_per_block = 96
warps = math.ceil(threads_per_block / 32)
print(warps, warps * 32 - threads_per_block)
```

@@options
+ `3 0`
- `3 32`
- `4 32`
- `2 0`
@@explain
96 is a multiple of 32, so the block fills 3 warps exactly. A block of 100 threads would use 4 warps with 28 idle lanes.

@@quiz x11 type=mc lesson=s05-m05-l03
What is warp divergence?

@@options
- Warps on different SMs
+ Threads of one warp taking different branches, so the warp executes each branch in turn with some threads masked off
- A warp running out of registers
- Two kernels running at once
@@explain
Data-dependent branches on mixed data can halve throughput.

@@quiz x12 type=scenario lesson=s05-m05-l03
A kernel uses 128 registers per thread with 256 threads per block on an SM with 65,536 registers and a limit of 2,048 threads. What limits its occupancy?

@@options
- The thread limit: 8 blocks fit
+ Registers: 128 × 256 = 32,768 registers per block, so only 2 blocks (512 threads, 25% occupancy) fit
- Shared memory
- Nothing; occupancy is 100%
@@explain
Heavy register use reduces resident warps, though matmul kernels often accept that deliberately.

@@quiz x13 type=mc lesson=s05-m05-l04
What does the roofline model's ridge point represent?

@@options
- The maximum batch size
+ The arithmetic intensity (peak FLOP/s ÷ memory bandwidth) above which a kernel can be compute-bound and below which it's memory-bound
- The number of SMs
- The point where the GPU overheats
@@explain
About 295 FLOP/byte for an H100 in bf16.

@@quiz x14 type=predict lesson=s05-m05-l04
```python norun
M, N, K = 4096, 4096, 64
flops = 2 * M * N * K
bytes_moved = 2 * (M * K + K * N + M * N)
print(round(flops / bytes_moved, 1))
```

@@options
+ `62.1`
- `1365.3`
- `21.3`
- `128.0`
@@explain
With a small inner dimension K the output dominates the bytes: intensity ≈ K for large M and N. Attention's `Q @ Kᵀ` with head dimension 64 is like this, far below the ridge.

@@quiz x15 type=mc lesson=s05-m05-l04
Why is generating text one token at a time for a single user memory-bound?

@@options
- Because of the softmax
+ Each step multiplies one activation vector by every weight matrix, about 1 FLOP per byte of weights read, so the time per token is set by reading all the weights from memory
- Because the vocabulary is large
- Because of tokenization
@@explain
Batching requests and quantising weights raise tokens per second (Stage 16).

@@quiz x16 type=debug lesson=s05-m05-l04
A team chooses an MLP width of 11,000 for a new model; a colleague suggests 11,008. Why might 11,008 be faster despite being larger?

@@options
- Even numbers are always faster
+ 11,008 = 86 × 128 fits matmul tiles and tensor-core alignment exactly, while 11,000 leaves partly empty tiles and worse alignment
- 11,000 can't be represented in bf16
- 11,008 uses fewer parameters
@@explain
Tile and wave quantisation waste work on awkward dimensions.

@@quiz x17 type=mc lesson=s05-m05-l05
`torch.cuda.memory_reserved()` is 30 GB larger than `torch.cuda.memory_allocated()`. What is that 30 GB?

@@options
- Leaked tensors
+ Free blocks kept in PyTorch's caching allocator for reuse (possibly fragmented), not occupied by live tensors
- The CUDA context
- Memory used by other processes
@@explain
`nvidia-smi` additionally includes the CUDA context and other processes.

@@quiz x18 type=predict lesson=s05-m05-l05
```python norun
n, b = 10_000_000, 2                 # elements, bytes per element (bf16)
unfused = (2 + 1) * n * b + (1 + 1) * n * b   # bias add: read x and bias, write; GELU: read, write
fused = (1 + 1 + 1) * n * b                  # one kernel: read x and bias once, write once
print(unfused // 10**6, fused // 10**6, round(unfused / fused, 2))
```

@@options
+ `100 60 1.67`
- `100 100 1.0`
- `160 60 2.67`
- `60 100 0.6`
@@explain
Fusing the two ops removes one write and one read of the intermediate tensor: 100 MB of traffic becomes 60 MB. Longer chains gain more.

@@quiz x19 type=mc lesson=s05-m05-l05
What does `CUDA_LAUNCH_BLOCKING=1` do?

@@options
- Disables the GPU
+ Makes every kernel launch synchronous, so errors are reported at the operation that caused them (at a large speed cost)
- Prevents out-of-memory errors
- Blocks other processes from using the GPU
@@explain
Use it only to locate errors.

@@quiz x20 type=scenario lesson=s05-m05-l05
Training a model with 32k-token sequences runs out of memory in the attention layer, which is implemented as `softmax(q @ k.transpose(-2, -1) / d**0.5) @ v`. What's the first fix?

@@options
- Reduce the vocabulary
+ Use `F.scaled_dot_product_attention` (FlashAttention-style kernels), which never materialises the T × T matrix
- Increase `empty_cache()` calls
- Use fp32
@@explain
The explicit version stores a 32k × 32k matrix per head.

@@quiz x21 type=mc lesson=s05-m05-l05
Why do CUDA streams matter for input pipelines?

@@options
- They compress data
+ Work in different streams can overlap, so copying the next batch (from pinned memory, non-blocking) can run while the current batch is being computed
- They make kernels run in parallel on the CPU
- They're required for mixed precision
@@explain
Operations within one stream still run in order.

@@exercise c1 level=challenge lesson=s05-m05-l02 title="A ZeRO-style sharded optimiser step"
Simulate one optimiser step of ZeRO-2-style data parallelism with SGD + momentum. Write `sharded_step(params, rank_grads, bufs, lr, momentum)`:

- `params`: a 1-D float array (the full parameter vector, identical on every rank before the step);
- `rank_grads`: a list of `N` gradient arrays (one per rank, same shape as `params`);
- `bufs`: a list of `N` momentum buffers, where rank `r` owns **only** shard `r` of `np.array_split(np.arange(len(params)), N)` (its buffer has that shard's length);
- step 1 (**reduce-scatter**): rank `r` receives the **average** over ranks of the gradient entries in its shard;
- step 2: rank `r` updates its shard: `buf = momentum * buf + g_shard`, `p_shard -= lr * buf`;
- step 3 (**all-gather**): assemble the updated full parameter vector from all shards.

Return `(new_params, new_bufs)` without modifying the inputs.

@@starter
import numpy as np

def sharded_step(params, rank_grads, bufs, lr, momentum):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
P, N = 11, 3
params = rng.normal(size=P)
shards = np.array_split(np.arange(P), N)
bufs = [np.zeros(len(s)) for s in shards]
ref_p, ref_buf = params.copy(), np.zeros(P)
cur_p, cur_bufs = params.copy(), bufs
for step in range(5):
    grads = [rng.normal(size=P) for _ in range(N)]
    g_avg = sum(grads) / N
    ref_buf = 0.9 * ref_buf + g_avg
    ref_p = ref_p - 0.1 * ref_buf
    before = cur_p.copy()
    cur_p, cur_bufs = sharded_step(cur_p, grads, cur_bufs, 0.1, 0.9)
    assert np.array_equal(before, cur_p) is False
assert np.allclose(cur_p, ref_p), "sharded training must equal unsharded DDP with momentum"
assert [len(b) for b in cur_bufs] == [4, 4, 3], "each rank keeps momentum only for its own shard"
assert np.allclose(np.concatenate(cur_bufs), ref_buf)
p0 = np.ones(4); g = [np.ones(4), np.ones(4)]; b0 = [np.zeros(2), np.zeros(2)]
new_p, new_b = sharded_step(p0, g, b0, 0.5, 0.0)
assert np.allclose(new_p, 0.5) and np.all(p0 == 1) and np.all(b0[0] == 0), "don't modify inputs"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m05-l04 title="Decode throughput on the roofline"
Model the time of one batched decoding step of an LLM. Write `decode_step(batch, n_params, kv_bytes_per_token, context_len, peak_flops, bandwidth, weight_bytes=2)` returning a dict:

- `"flops"`: `2 × n_params × batch` (matmul FLOPs for one token per sequence; ignore attention FLOPs);
- `"bytes"`: weights read once per step (`n_params × weight_bytes`) plus every sequence's KV cache read once (`batch × context_len × kv_bytes_per_token`);
- `"time_s"`: `max(flops / peak, bytes / bandwidth)`;
- `"tokens_per_s"`: `batch / time_s`;
- `"bound"`: `"compute"` if `flops / peak >= bytes / bandwidth` else `"memory"`.

Then write `best_batch(max_batch, latency_budget_s, **kwargs)` returning the batch size in `1..max_batch` with the highest `tokens_per_s` whose `time_s` is within `latency_budget_s` (ties: the smaller batch), or `None` if even batch 1 is too slow; `kwargs` are passed to `decode_step`.

@@starter
def decode_step(batch, n_params, kv_bytes_per_token, context_len, peak_flops, bandwidth, weight_bytes=2):
    pass


def best_batch(max_batch, latency_budget_s, **kwargs):
    pass
@@check
import math
cfg = dict(n_params=8e9, kv_bytes_per_token=131072, context_len=4096, peak_flops=989e12, bandwidth=3.35e12)
r1 = decode_step(1, **cfg)
assert r1["bound"] == "memory" and math.isclose(r1["bytes"], 16e9 + 4096 * 131072)
assert math.isclose(r1["time_s"], r1["bytes"] / 3.35e12) and math.isclose(r1["tokens_per_s"], 1 / r1["time_s"])
r64 = decode_step(64, **cfg)
assert r64["tokens_per_s"] > 20 * r1["tokens_per_s"], "batching amortises the weight reads"
no_kv = dict(cfg, kv_bytes_per_token=0)
assert decode_step(512, **no_kv)["bound"] == "compute" and decode_step(8, **no_kv)["bound"] == "memory"
b = best_batch(256, 0.05, **cfg)
assert b is not None and decode_step(b, **cfg)["time_s"] <= 0.05
assert all(decode_step(x, **cfg)["tokens_per_s"] <= decode_step(b, **cfg)["tokens_per_s"] + 1e-9
           for x in range(1, 257) if decode_step(x, **cfg)["time_s"] <= 0.05)
assert best_batch(16, 1e-4, **cfg) is None
assert best_batch(4, 10.0, **cfg) == 4
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m05-l05 title="Blockwise causal attention"
Write `flash_attention(Q, K, V, block_q, block_k)` computing causal attention `softmax(QKᵀ/√d + causal_mask) V` for `Q, K, V` of shape `(T, d)` **without ever forming a T × T matrix**: loop over query blocks of `block_q` rows and, inside, over key blocks of `block_k` rows, keeping per-row running maxima, running sums and partial outputs (online softmax with rescaling). Apply the causal mask inside partially masked blocks (query position i may attend to key positions ≤ i), and **skip** key blocks that lie entirely in the future of the whole query block.

Return `(O, stats)` where `O` has shape `(T, d)` and `stats = {"blocks_computed": int, "blocks_skipped": int, "max_score_elems": int}` (`max_score_elems` = the largest number of score entries held at once, i.e. the biggest `rows × cols` block you computed).

@@starter
import numpy as np

def flash_attention(Q, K, V, block_q, block_k):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
T, d = 50, 8
Q, K, V = rng.normal(size=(T, d)), rng.normal(size=(T, d)), rng.normal(size=(T, d))
S = Q @ K.T / np.sqrt(d)
S[np.triu_indices(T, 1)] = -np.inf
P = np.exp(S - S.max(1, keepdims=True)); P /= P.sum(1, keepdims=True)
ref = P @ V
O, st = flash_attention(Q, K, V, block_q=16, block_k=8)
assert O.shape == (T, d) and np.allclose(O, ref), "must equal naive causal attention"
assert st["max_score_elems"] <= 16 * 8, "never hold more than one block of scores"
nq, nk = -(-T // 16), -(-T // 8)
assert st["blocks_computed"] + st["blocks_skipped"] == nq * nk
expected_skipped = sum(1 for qi in range(nq) for kj in range(nk) if kj * 8 > min((qi + 1) * 16, T) - 1)
assert st["blocks_skipped"] == expected_skipped and st["blocks_skipped"] > 0
O2, _ = flash_attention(Q, K, V, block_q=50, block_k=50)
assert np.allclose(O2, ref)
O3, _ = flash_attention(Q * 30, K, V, block_q=7, block_k=5)
S3 = (Q * 30) @ K.T / np.sqrt(d); S3[np.triu_indices(T, 1)] = -np.inf
P3 = np.exp(S3 - S3.max(1, keepdims=True)); P3 /= P3.sum(1, keepdims=True)
assert np.allclose(O3, P3 @ V) and np.all(np.isfinite(O3)), "stable for large scores"
print("✓ Challenge 3 passed")
