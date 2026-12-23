@@meta
id: s04-m04-exam
title: "Attention & Transformers Exam"

@@section intro
This exam checks whether you understand and can implement the Transformer: attention as a learned soft lookup, scaled dot-product attention with masks, multi-head self-attention, causal attention with its gradient, cost and KV cache, positional encodings (sinusoidal, learned, RoPE, ALiBi), the pre-LN block and its parameter count, the encoder/decoder families, and training and sampling from a language model.

- **Part A:** 21 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s04-m04-l01
What limitation of plain encoder–decoder RNNs does attention remove?

@@options
- The need for a decoder
+ The whole input having to pass through one fixed-size context vector; with attention the decoder reads all encoder states at every step
- The need for teacher forcing
- The softmax at the output
@@explain
A fresh weighted average of encoder states per output step.

@@quiz x2 type=predict lesson=s04-m04-l01
```python norun
import numpy as np
H = np.array([[2.0, 0.0], [0.0, 4.0]])
alpha = np.array([0.25, 0.75])
print((alpha @ H).tolist())
```

@@options
+ `[0.5, 3.0]`
- `[2.0, 4.0]`
- `[1.0, 2.0]`
- `[0.25, 0.75]`
@@explain
0.25·[2, 0] + 0.75·[0, 4] = [0.5, 3.0].

@@quiz x3 type=mc lesson=s04-m04-l01
In attention's query/key/value vocabulary, what does the value of an item represent?

@@options
- How well it matches the query
+ What the item contributes to the output if attended to
- Its position in the sequence
- The attention weight
@@explain
Keys are matched against queries; values are what gets mixed.

@@quiz x4 type=mc lesson=s04-m04-l02
Q has shape (4, 10, 32), K (4, 15, 32), V (4, 15, 64). What are the shapes of the attention weights and the output?

@@options
- (4, 15, 10) and (4, 15, 64)
+ (4, 10, 15) and (4, 10, 64)
- (4, 10, 10) and (4, 10, 32)
- (4, 10, 15) and (4, 15, 64)
@@explain
One row of weights over 15 keys per query; one 64-wide output per query.

@@quiz x5 type=mc lesson=s04-m04-l02
What happens to the softmax over attention scores when d is large and the scores are not divided by √d?

@@options
- It becomes uniform
+ Scores spread out (variance ≈ d), the softmax becomes nearly one-hot and its gradients nearly vanish
- It produces negative weights
- Nothing; scaling is cosmetic
@@explain
Scaling keeps the score variance near 1.

@@quiz x6 type=debug lesson=s04-m04-l02
A batched encoder's output for a short sentence changes when a longer sentence is added to the same batch. What's missing?

@@options
- Positional encodings
+ A padding (key) mask, so real tokens don't attend to padding positions
- A causal mask
- Dropout
@@explain
Padding must get zero attention weight.

@@quiz x7 type=mc lesson=s04-m04-l03
How many parameters do the four projection matrices of a multi-head attention layer with d_model = 1024 and 16 heads have (no biases)?

@@options
- 4 · 1024 · 64
+ 4 · 1024² ≈ 4.2M, independent of the number of heads
- 16 · 4 · 1024²
- 1024²
@@explain
W_Q, W_K, W_V, W_O are each D × D.

@@quiz x8 type=predict lesson=s04-m04-l03
```python norun
import numpy as np
X = np.zeros((2, 7, 12))
N, T, D = X.shape; h = 3
print(X.reshape(N, T, h, D // h).transpose(0, 2, 1, 3).shape)
```

@@options
+ `(2, 3, 7, 4)`
- `(2, 7, 3, 4)`
- `(2, 3, 4, 7)`
- `(6, 7, 4)`
@@explain
Split into heads, then move the head axis next to the batch axis.

@@quiz x9 type=scenario lesson=s04-m04-l03
A model configuration lists 32 query heads and 8 key/value heads. What does that tell you?

@@options
- The model has 40 heads in total
+ It uses grouped-query attention: each key/value head is shared by 4 query heads, making the KV cache 4× smaller than with 32 KV heads
- Only 8 heads are trained
- The model is an encoder–decoder
@@explain
GQA trades a little quality for much smaller inference memory.

@@quiz x10 type=mc lesson=s04-m04-l04
Why does a causal mask let a Transformer train on every position of a sequence in one pass?

@@options
- It halves the compute
+ Each position can only see earlier positions, so all T next-token predictions are valid training examples computed in parallel
- It removes the need for positional encodings
- It makes attention linear in T
@@explain
Parallel teacher forcing.

@@quiz x11 type=mc lesson=s04-m04-l04
During token-by-token generation with a KV cache, what is stored and reused?

@@options
- The attention weights of all previous steps
+ Each layer's keys and values for all previous tokens
- The queries of previous tokens
- The final logits
@@explain
Past keys and values never change under a causal mask.

@@quiz x12 type=mc lesson=s04-m04-l04
Which statement about FlashAttention is correct?

@@options
- It approximates attention to make it linear time
+ It computes exact attention without storing the T × T matrix, using tiling and an online softmax
- It removes the causal mask
- It only works at inference time
@@explain
Same result and compute, far less memory traffic.

@@quiz x13 type=predict lesson=s04-m04-l05
```python norun
import numpy as np
print([float(np.sin(0.0)), float(np.cos(0.0))] * 2)
```

@@options
+ `[0.0, 1.0, 0.0, 1.0]`
- `[1.0, 0.0, 1.0, 0.0]`
- `[0.0, 2.0]`
- `[0.0, 0.0, 1.0, 1.0]`
@@explain
A sinusoidal encoding at position 0 is (0, 1) in every pair (list * 2 repeats the list).

@@quiz x14 type=mc lesson=s04-m04-l05
What property makes RoPE a relative positional scheme?

@@options
- It adds a learned vector per offset
+ Rotating q by angle mθ and k by nθ makes their dot product depend only on n − m
- It is applied to the values
- It uses a lower-triangular mask
@@explain
rot_m(q) · rot_n(k) = q · rot_{n−m}(k).

@@quiz x15 type=mc lesson=s04-m04-l06
In a pre-LN Transformer block, what is the update for the attention sublayer?

@@options
- x = LN(x + MHA(x))
+ x = x + MHA(LN(x))
- x = MHA(LN(x))
- x = LN(MHA(x))
@@explain
Normalise the sublayer's input, add its output to the untouched residual stream.

@@quiz x16 type=mc lesson=s04-m04-l06
About what fraction of a standard Transformer block's weights are in the MLP (D → 4D → D)?

@@options
- One third
+ Two thirds (8D² of 12D²)
- One half
- Almost none
@@explain
Attention 4D², MLP 8D².

@@quiz x17 type=scenario lesson=s04-m04-l06
You want to load a 7-billion-parameter model for inference on a laptop GPU with 8 GB of memory. Which option fits the weights?

@@options
- bf16 (2 bytes per parameter)
- fp32 (4 bytes per parameter)
+ 4-bit quantisation (about 0.5 bytes per parameter, roughly 3.5–4 GB)
- 8-bit (1 byte per parameter, 7 GB plus overhead)
@@explain
7B × 0.5 bytes ≈ 3.5 GB; bf16 would need 14 GB.

@@quiz x18 type=mc lesson=s04-m04-l07
How does BERT's masked language modelling differ from GPT's training objective?

@@options
- BERT predicts the next token; GPT predicts masked tokens
+ BERT sees the whole (partly masked) input and predicts the masked tokens from both sides; GPT predicts each next token from the left context only
- They are identical apart from the vocabulary
- BERT doesn't use cross-entropy
@@explain
Bidirectional denoising vs causal next-token prediction.

@@quiz x19 type=debug lesson=s04-m04-l07
An encoder–decoder model trains well but translations ignore the end of long source sentences. The code applies a causal mask in the decoder's cross-attention. What's the problem?

@@options
- The decoder self-attention should be bidirectional
+ Cross-attention must see the whole source; a causal mask there hides later source tokens from early target positions
- The encoder needs a causal mask too
- The vocabulary is too small
@@explain
Only the decoder's self-attention is causal.

@@quiz x20 type=mc lesson=s04-m04-l08
A model's mean cross-entropy on held-out text is ln(16) ≈ 2.77. What is its perplexity?

@@options
+ 16
- 2.77
- 0.0625
- 7.7
@@explain
Perplexity = exp(loss).

@@quiz x21 type=scenario lesson=s04-m04-l08
You need an assistant to extract invoice fields reliably and identically every time. Which decoding setting fits best?

@@options
- Temperature 1.5 with top-p 0.95
+ Temperature 0 (greedy) or very low temperature
- Top-k 1000
- Temperature 1.0 with no filtering
@@explain
Deterministic decoding for extraction; sampling is for variety.

@@exercise c1 level=challenge lesson=s04-m04-l02 title="Padded self-attention with mean pooling"
Write `pooled_embeddings(X, lens, Wq, Wk, Wv)` for a padded batch `X` `(N, T, D)` with real lengths `lens`. Compute single-head self-attention `O = softmax(Q Kᵀ / √d) V` with `Q = X Wqᵀ`, `K = X Wkᵀ`, `V = X Wvᵀ` (d = number of rows of Wq), where padded keys get zero weight, add a residual if shapes allow it (`O + X` when `V` has width D, otherwise just `O`), and return the **mean over real positions only** for each sequence: shape `(N, width)`. The result must not depend on anything in padded positions, and a sequence's embedding must not depend on the rest of the batch.

@@starter
import numpy as np

def pooled_embeddings(X, lens, Wq, Wk, Wv):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
N, T, D, d = 3, 6, 4, 5
X = rng.normal(size=(N, T, D))
Wq, Wk = rng.normal(size=(d, D)), rng.normal(size=(d, D))
Wv_same, Wv_diff = rng.normal(size=(D, D)), rng.normal(size=(3, D))
lens = np.array([6, 2, 4])
E = pooled_embeddings(X, lens, Wq, Wk, Wv_same)
assert E.shape == (N, D)
def single(x, Wv, residual):
    Q, K, V = x @ Wq.T, x @ Wk.T, x @ Wv.T
    S = Q @ K.T / np.sqrt(d); A = np.exp(S - S.max(1, keepdims=True)); A /= A.sum(1, keepdims=True)
    O = A @ V
    return (O + x if residual else O).mean(0)
for n in range(N):
    assert np.allclose(E[n], single(X[n, :lens[n]], Wv_same, True)), n
E2 = pooled_embeddings(X, lens, Wq, Wk, Wv_diff)
assert E2.shape == (N, 3) and np.allclose(E2[1], single(X[1, :2], Wv_diff, False))
Xj = X.copy(); Xj[1, 2:] = 1e3; Xj[2, 4:] = -7.0
assert np.allclose(pooled_embeddings(Xj, lens, Wq, Wk, Wv_same), E), "padding must not matter"
assert np.allclose(pooled_embeddings(X[1:2, :2], lens[1:2], Wq, Wk, Wv_same), E[1:2]), "independent of the batch"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m04-l04 title="Multi-head attention with a KV cache"
Write a class `CachedMHA(Wq, Wk, Wv, Wo, n_heads)` (all `(D, D)`, projections `x @ W.T`, no biases) for one sequence. `step(x)` takes the newest token's vector `x` `(D,)`, appends its key and value to per-head caches, attends with its query (per head, scaled by √(D/n_heads)) over all cached positions, and returns the output `(D,)` after the output projection. `reset()` clears the cache, and `cache_len()` returns the number of cached positions. Feeding a sequence token by token must reproduce full causal multi-head self-attention.

@@starter
import numpy as np

class CachedMHA:
    def __init__(self, Wq, Wk, Wv, Wo, n_heads):
        pass
@@check
import numpy as np
rng = np.random.default_rng(1)
T, D, h = 7, 8, 2
X = rng.normal(size=(T, D)); Ws = [rng.normal(size=(D, D)) * 0.5 for _ in range(4)]
def full(X):
    dh = D // h
    sp = lambda Y: Y.reshape(T, h, dh).transpose(1, 0, 2)
    Q, K, V = sp(X @ Ws[0].T), sp(X @ Ws[1].T), sp(X @ Ws[2].T)
    S = np.where(np.tril(np.ones((T, T), dtype=bool)), Q @ K.transpose(0, 2, 1) / np.sqrt(dh), -np.inf)
    A = np.exp(S - S.max(-1, keepdims=True)); A /= A.sum(-1, keepdims=True)
    return (A @ V).transpose(1, 0, 2).reshape(T, D) @ Ws[3].T
ref = full(X)
m = CachedMHA(*Ws, h)
outs = [m.step(X[t]) for t in range(T)]
assert m.cache_len() == T
assert np.allclose(np.array(outs), ref)
m.reset()
assert m.cache_len() == 0
assert np.allclose(m.step(X[0]), ref[0])
m2 = CachedMHA(*Ws, h)
o1 = [m2.step(X[t]) for t in range(3)]
m2.reset()
o2 = [m2.step(X[t]) for t in range(3)]
assert np.allclose(o1, o2) and np.allclose(o1, ref[:3])
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m04-l05 title="Causal multi-head attention with half-split RoPE"
Write `rope_mha(X, positions, Wq, Wk, Wv, Wo, n_heads, base=10000.0)` for one sequence `X` `(T, D)`. Project and split into heads (`d_head = D // n_heads`). Apply RoPE to every head's queries and keys using the **half-split** layout: dimension i is paired with dimension `i + d_head/2` for `i < d_head/2`, rotated by angle `positions[t] · base^(−2i/d_head)`, i.e. `x'_i = x_i cos − x_{i+h} sin` and `x'_{i+h} = x_i sin + x_{i+h} cos` with `h = d_head/2`. Then apply causal attention (scaled by √d_head), merge the heads and apply `Wo`. Return `(T, D)`. Shifting all positions by the same constant must not change the output.

@@starter
import numpy as np

def rope_mha(X, positions, Wq, Wk, Wv, Wo, n_heads, base=10000.0):
    pass
@@check
import numpy as np
rng = np.random.default_rng(2)
T, D, H = 6, 8, 2
dh = D // H; half = dh // 2
X = rng.normal(size=(T, D)); Ws = [rng.normal(size=(D, D)) * 0.5 for _ in range(4)]
pos = np.arange(T)
out = rope_mha(X, pos, *Ws, H)
assert out.shape == (T, D)
def rot(v, p):
    theta = 10000.0 ** (-2 * np.arange(half) / dh); a = p * theta
    return np.concatenate([v[:half] * np.cos(a) - v[half:] * np.sin(a), v[:half] * np.sin(a) + v[half:] * np.cos(a)])
t = 4; heads = []
for i in range(H):
    c = slice(i * dh, (i + 1) * dh)
    q = rot(X[t] @ Ws[0][c].T, t)
    K = np.array([rot(X[s] @ Ws[1][c].T, s) for s in range(t + 1)])
    Vv = X[:t + 1] @ Ws[2][c].T
    w = np.exp(K @ q / np.sqrt(dh)); w /= w.sum(); heads.append(w @ Vv)
assert np.allclose(out[t], np.concatenate(heads) @ Ws[3].T), "half-split pairing, causal, per head"
assert np.allclose(rope_mha(X, pos + 37, *Ws, H), out), "only relative positions matter"
assert not np.allclose(rope_mha(X, pos[::-1].copy(), *Ws, H), out)
X2 = X.copy(); X2[-1] += 2
assert np.allclose(rope_mha(X2, pos, *Ws, H)[:-1], out[:-1]), "causal"
print("✓ Challenge 3 passed")
