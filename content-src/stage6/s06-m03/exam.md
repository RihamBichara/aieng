@@meta
id: s06-m03-exam
title: "Context, Positions & Attention Exam"

@@section intro
This exam checks whether you can plan and test long contexts, work with rotary positions and their scaling, and compare attention variants, caches and heads.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s06-m03-l01
Which items share the context window of a request?

@@options
- Only the user's messages
- The input, but not the output
+ System prompt, tools, history, documents, reasoning and output
- The training data and the prompt
@@explain
Everything the model reads or writes in this request counts.

@@quiz x2 type=predict lesson=s06-m03-l01
```python
layers, kv, D = 24, 4, 64
per_token = 2 * layers * kv * D * 2
print(per_token, per_token * 32768 // 2**20)
```

@@options
- `12288 384`
+ `24576 768`
- `24576 96`
- `49152 1536`
@@explain
24 KiB per token × 32,768 tokens = 768 MiB.

@@quiz x3 type=scenario lesson=s06-m03-l01
Your prompts consist of 6,000 tokens of fixed rules, a user name, and a question. Where should the user name go to benefit from prefix caching?

@@options
- At the very start, for a personal touch
- In the middle of the rules
- Its place doesn't matter
+ After the fixed rules
@@explain
Only an identical prefix from the first token on can be reused.

@@quiz x4 type=mc lesson=s06-m03-l01
Beyond a certain position, attention costs more than all dense layers together. Why?

@@options
- The dense layers get faster
+ Work per token in the dense layers is constant, whereas attention grows with the number of earlier tokens
- The vocabulary grows
- The KV cache is recomputed for each token
@@explain
2·N versus 4·layers·d·t.

@@quiz x5 type=mc lesson=s06-m03-l02
A needle test passes 12 of 12 trials. What can you say about the true pass rate?

@@options
- It's 100%
- It's at least 99%
+ With 95% confidence it's above roughly 76%
- Nothing at all
@@explain
Wilson lower bound for n of n: n/(n + 3.84) = 12/15.84 ≈ 0.76.

@@quiz x6 type=scenario lesson=s06-m03-l02
A model finds a single odd sentence at every depth, but fails when nine similar sentences surround it. What have you learned?

@@options
- The context window is too short
+ It can reach the text, but it doesn't match precisely among distractors
- The filler text was too long
- The tokenizer is broken
@@explain
Real documents are full of near-matches.

@@quiz x7 type=mc lesson=s06-m03-l02
Which test reveals that a model makes up an answer when the information is missing?

@@options
- A longer haystack
- A needle at depth 0
- Two needles
+ A haystack without the needle, where the right answer is "not in the text"
@@explain
Without this case, inventing answers goes unnoticed.

@@quiz x8 type=predict lesson=s06-m03-l03
```python
import math
print(round(2 * math.pi * 10000 ** (0 / 64), 2), round(2 * math.pi * 10000 ** (32 / 64), 1))
```

@@options
+ `6.28 628.3`
- `6.28 62831.9`
- `1.0 100.0`
- `628.3 6.28`
@@explain
Pair 0 has a wavelength of 2π, the middle one of 2π·√10,000.

@@quiz x9 type=mc lesson=s06-m03-l03
You shift all position ids of a RoPE model by 500. What happens to the attention scores?

@@options
- They become 0
- They get smaller
+ Nothing, because only differences between positions matter
- They change only for the first token
@@explain
With learned position embeddings, the shift would matter.

@@quiz x10 type=debug lesson=s06-m03-l03
Cached generation gives a correct first new token and nonsense after that. Without the cache, all is well. The decode step uses `position_ids = 0`. What's the fix?

@@options
- Clear the cache at each step
+ Use the number of cached tokens as the position of the new token
- Use position −1
- Rotate the values as well
@@explain
Otherwise all distances to earlier tokens are wrong.

@@quiz x11 type=mc lesson=s06-m03-l03
Why must `q_proj` and `k_proj` be permuted when converting between interleaved and half-split RoPE?

@@options
- Because the matrices have different shapes
- To save memory
- Because the base differs
+ Because the two layouts rotate different pairs of numbers together
@@explain
The permutation places the numbers that belong together where the other code expects them.

@@quiz x12 type=mc lesson=s06-m03-l04
Which statement about the scaling methods is correct?

@@options
- Linear interpolation leaves fast pairs unchanged
- YaRN divides all pairs by the factor
+ YaRN and the Llama 3 rule leave fast pairs unchanged and scale slow pairs fully
- NTK-aware scaling lowers the base
@@explain
Linear divides everything; NTK raises the base.

@@quiz x13 type=scenario lesson=s06-m03-l04
Someone applies linear scaling with factor 8, without any training. Short prompts now give worse results than before. Why?

@@options
- The KV cache got larger
+ Neighbouring tokens are now an eighth of the usual step apart, which the model has never seen
- The slow pairs rotate faster
- The tokenizer changed
@@explain
The scaling applies to all inputs, including short ones.

@@quiz x14 type=mc lesson=s06-m03-l04
What does YaRN's attention factor compensate for?

@@options
- Missing layers
- Rounding errors
+ The dilution of softmax over many more tokens
- A larger vocabulary
@@explain
It sharpens the scores slightly, growing with ln s.

@@quiz x15 type=mc lesson=s06-m03-l05
A model has 64 query heads, 8 KV heads and head dimension 64. By what factor is its cache smaller than with MHA?

@@options
- 2
- 64
- 4
+ 8
@@explain
The cache is proportional to the number of KV heads.

@@quiz x16 type=debug lesson=s06-m03-l05
A capacity plan for a model with latent attention uses `2 · num_key_value_heads · head_dim`. The estimate is over 50 times too high. What's the correct quantity?

@@options
- `num_heads · hidden_size`
+ `kv_lora_rank + qk_rope_head_dim` per token and layer
- `2 · kv_lora_rank · heads`
- `hidden_size` per token and layer
@@explain
Only the latent vector and the small positional key are cached.

@@quiz x17 type=mc lesson=s06-m03-l05
Why do models combine sliding-window layers with a few full-attention layers?

@@options
- Because windows can't be trained
- To use more memory
+ Local layers keep the cache small, and global ones preserve direct access to distant tokens
- To avoid a causal mask
@@explain
gpt-oss alternates the two kinds.

@@quiz x18 type=predict lesson=s06-m03-l05
```python
window, stored = 4, [None] * 4
for t in range(6):
    stored[t % window] = t
print(stored)
```

@@options
- `[2, 3, 4, 5]`
- `[0, 1, 2, 3]`
+ `[4, 5, 2, 3]`
- `[5, 4, 3, 2]`
@@explain
Tokens 4 and 5 overwrite slots 0 and 1. The order doesn't matter to attention.

@@quiz x19 type=mc lesson=s06-m03-l06
The text is `K P R … K`. Which token does an induction head favour next?

@@options
- `K`
+ `P`
- `R`
- The first token
@@explain
It looks for the token after the earlier K.

@@quiz x20 type=scenario lesson=s06-m03-l06
In a visualisation, most heads put 60% of their weight on the first token, whatever the text. A colleague wants to retrain the model. What do you say?

@@options
- Correct, it's a serious training error
- Remove the first token from all prompts
+ These are attention sinks, a learned way of doing nothing; there's no need to act, but caches should keep the first tokens
- Raise the base of RoPE
@@explain
Removing the sink is what causes damage.

@@quiz x21 type=mc lesson=s06-m03-l06
How do you find out whether a certain head matters for your task?

@@options
- Look at its attention map
- Compare the size of its weights
- Count its attention sinks
+ Replace its output by its average and measure how the task score changes
@@explain
Only an intervention shows an effect.

@@exercise c1 level=challenge lesson=s06-m03-l01 title="How many users fit?"
Write `simulate(requests, capacity)` for a server whose KV memory holds `capacity` tokens. `requests` is a list of `(arrival, prompt, output)` in order of arrival.

- Time runs in steps 0, 1, 2, … At the start of a step, finished requests have already freed their memory. Then waiting requests are admitted strictly in order (first come, first served; if the first in line doesn't fit, nobody behind it may overtake). A request that arrived at step a can be admitted from step a on.
- Admission reserves `prompt + output` tokens until the request finishes.
- An admitted request generates one token per step, starting in the step of its admission, so it finishes at the end of step `start + output − 1`, and its memory is free from the next step.

Return a list of `(start, finish)` per request, where `finish` is that last step. A request that could never fit gets `None` and doesn't block the queue. The simulation must also be fast when there are long gaps between arrivals (up to 10⁹ steps).

@@starter
def simulate(requests, capacity):
    pass
@@check
import random, time
r = simulate([(0, 50, 10), (0, 30, 5), (0, 40, 5)], 100); assert r == [(0, 9), (0, 4), (10, 14)], ("only 40 tokens are free at step 5, but 45 are needed", r)
assert simulate([(0, 50, 10), (0, 25, 5), (0, 30, 5)], 95) == [(0, 9), (0, 4), (5, 9)]
assert simulate([(0, 60, 10), (1, 60, 10), (2, 5, 1)], 100) == [(0, 9), (10, 19), (10, 10)], "no overtaking"
assert simulate([(0, 200, 1), (0, 10, 2)], 100) == [None, (0, 1)] and simulate([], 5) == []
t = time.perf_counter(); assert simulate([(0, 5, 5), (10**9, 5, 5), (10**9 + 1, 5, 10**8)], 10**9)[1:] == [(10**9, 10**9 + 4), (10**9 + 1, 10**9 + 10**8)] and time.perf_counter() - t < 1
def slow(req, cap):
    out, wait, act, t = [None] * len(req), [i for i, (a, p, o) in enumerate(req) if p + o <= cap], [], 0
    while wait or act:
        act = [i for i in act if out[i][1] >= t]
        while wait and req[wait[0]][0] <= t and sum(req[i][1] + req[i][2] for i in act + [wait[0]]) <= cap:
            i = wait.pop(0); out[i] = (t, t + req[i][2] - 1); act.append(i)
        t += 1
    return out
rng = random.Random(0)
for _ in range(60):
    arr = sorted(rng.randint(0, 30) for _ in range(10)); q = [(a, rng.randint(1, 40), rng.randint(1, 15)) for a in arr]
    assert simulate(q, 60) == slow(q, 60), q
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s06-m03-l04 title="Which position scheme does this model use?"
You have unrotated queries `q` and keys `k` of one head, both (T, D), and the reference scores `ref` = rotated q · rotated k (T, T) at positions 0 … T − 1. A runtime offers several schemes. Write `diagnose(q, k, ref, bases, factors)`, which returns the only matching `(layout, base, kind, factor)`:

- `layout`: `"interleaved"` or `"half"`;
- `base`: one of `bases`;
- `kind` and `factor`: `("default", 1)`, `("linear", s)` (all frequencies ÷ s) or `("ntk", s)` (base · s^(D/(D−2))) for s in `factors`.

A scheme matches if all scores agree to an absolute error below 1e-6. Return `None` if there's no match. If several match, return the first in this order: layouts as listed above, then bases, then default, linear for each factor, ntk for each factor.

@@starter
import numpy as np

def diagnose(q, k, ref, bases, factors):
    pass
@@check
import numpy as np
rng = np.random.default_rng(3); T, D = 40, 16; q, k = rng.normal(size=(T, D)), rng.normal(size=(T, D))
def make(layout, base, kind, s, q=q, k=k):
    b = base * s ** (D / (D - 2)) if kind == "ntk" else base
    th = b ** (-np.arange(0, D, 2) / D) / (s if kind == "linear" else 1); a = np.arange(len(q))[:, None] * th; z = np.exp(1j * a)
    c = (lambda x: x[:, 0::2] + 1j * x[:, 1::2]) if layout == "interleaved" else (lambda x: x[:, :D // 2] + 1j * x[:, D // 2:])
    return ((c(q) * z) @ (c(k) * z).conj().T).real
B, F = [1e4, 5e5, 1e6], [2, 4, 8]
for case in [("interleaved", 1e4, "default", 1), ("half", 1e6, "default", 1), ("half", 1e4, "linear", 4), ("interleaved", 5e5, "ntk", 8), ("half", 5e5, "ntk", 2), ("interleaved", 1e6, "linear", 2)]:
    assert diagnose(q, k, make(*case), B, F) == case, (case, diagnose(q, k, make(*case), B, F))
assert diagnose(q, k, make("half", 12345.0, "default", 1), B, F) is None and diagnose(q, k, make("half", 1e4, "linear", 3), B, F) is None
assert diagnose(q[:1], k[:1], make("half", 1e6, "ntk", 4, q[:1], k[:1]), B, F) == ("interleaved", 1e4, "default", 1), "one token can't tell the schemes apart"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s06-m03-l05 title="GQA with sinks, a window and RoPE, step by step"
Write a class `StreamGQA(heads, kv_heads, dim, window, sinks, base=10000.0)` with a method `step(q, k, v)`: `q` has shape (heads, dim), `k` and `v` (kv_heads, dim), all **unrotated**, for the next token. It returns the output (heads, dim).

- Token t sees the first `sinks` tokens and the `window − sinks` most recent ones (including itself); while t < window, it sees everything.
- RoPE uses absolute positions and the half-split layout; values aren't rotated. The scale is 1/√dim. Query head h uses KV head `h // (heads / kv_heads)`.
- At most `window` keys and values per KV head may be stored; the attribute `stored` must return the number of tokens currently stored.

@@starter
import numpy as np

class StreamGQA:
    def __init__(self, heads, kv_heads, dim, window, sinks, base=10000.0):
        pass

    def step(self, q, k, v):
        pass
@@check
import numpy as np
def rot(x, t, base):
    D = x.shape[-1]; a = t * base ** (-np.arange(0, D, 2) / D); u, w = x[..., :D // 2], x[..., D // 2:]
    return np.concatenate([u * np.cos(a) - w * np.sin(a), u * np.sin(a) + w * np.cos(a)], -1)
rng = np.random.default_rng(0)
for H, G, W, S, base in [(4, 2, 6, 2, 1e4), (6, 1, 5, 0, 1e4), (4, 4, 3, 2, 1e6)]:
    T, D = 17, 8; Q, K, V = rng.normal(size=(T, H, D)), rng.normal(size=(T, G, D)), rng.normal(size=(T, G, D)); m = StreamGQA(H, G, D, W, S, base)
    for t in range(T):
        out = m.step(Q[t], K[t], V[t]); assert out.shape == (H, D)
        keep = list(range(t + 1)) if t < W else list(range(S)) + list(range(t + 1 - (W - S), t + 1))
        for h in range(H):
            g = h // (H // G); s = np.array([rot(K[j, g], j, base) @ rot(Q[t, h], t, base) for j in keep]) / np.sqrt(D); p = np.exp(s - s.max()); p /= p.sum()
            assert np.allclose(out[h], p @ V[keep, g]), (H, G, W, S, t, h)
        assert m.stored == min(t + 1, W), "never more than `window` tokens"
print("✓ Challenge 3 passed")
