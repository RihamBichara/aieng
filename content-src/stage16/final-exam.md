@@meta
id: stage16-final
title: "Stage 16 Final Exam"

@@section intro
This exam checks whether you can explain what an inference engine does, make models smaller without fooling yourself, choose and adjust an engine, and plan a service that keeps its promises.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s16-m01-l01
A request has just arrived at a server. Which order is right?

@@options
- Prefill, tokenise, wait, choose the first token
+ Tokenise, wait, prefill, choose the first token
- Choose the first token, prefill, tokenise, wait
- Wait, prefill, tokenise, choose the first token
@@explain
Without token IDs, nothing can be planned, and without a prefill, there are no scores to choose from.

@@quiz f2 type=scenario lesson=s16-m01-l01
Users see the first word after 3 seconds, and then the text runs quickly. The GPU is half idle. Where do you look first?

@@options
- At the size of the vocabulary
- At the stop strings
- At the speed of decoding
+ At everything before the first token: waiting line, tokenising, prefill
@@explain
Fast streams rule out the decode. Look at the parts of the time to first token separately.

@@quiz f3 type=predict lesson=s16-m01-l02
```python
weights_gb, bandwidth = 14, 700
one = bandwidth / weights_gb
print(round(one), round(one * 16))
```

@@options
+ `50 800`
- `50 50`
- `9800 156800`
- `20 320`
@@explain
Each step reads all weights once: 50 steps per second. With 16 requests in the batch, the same reading serves 16 tokens.

@@quiz f4 type=mc lesson=s16-m01-l02
A GPU with twice the arithmetic power and the same memory bandwidth is offered. What gets clearly faster?

@@options
- A single chat stream
- Loading the model from disk
+ The prefill of long documents
- Nothing at all
@@explain
Prefill is limited by arithmetic, a single decode by bandwidth.

@@quiz f5 type=debug lesson=s16-m01-l03
Short questions wait for seconds whenever somebody sends a book. The scheduler always finishes a prefill before it does anything else. What's the usual remedy?

@@options
- Reject books
- Two tokenizers
- A higher temperature
+ Process long prefills in pieces, mixed with the decodes
@@explain
Then no single step gets long, and nobody has to wait for the whole book.

@@quiz f6 type=predict lesson=s16-m01-l04
```python
layers, kv_heads, head_dim, bytes_ = 40, 8, 128, 2
per_token = 2 * layers * kv_heads * head_dim * bytes_
print(per_token, round(per_token * 10_000 / 1e9, 2))
```

@@options
- `81920 0.82`
+ `163840 1.64`
- `163840 16.38`
- `327680 3.28`
@@explain
Keys and values, for each layer and each KV head: 164 kB per token, so 1.6 GB for 10,000 tokens.

@@quiz f7 type=mc lesson=s16-m01-l05
Which change destroys the reuse of a long system prompt most thoroughly?

@@options
+ The current time in the first line
- A longer question at the end
- A different `max_tokens`
- A second user
@@explain
Everything after the first different token has to be calculated anew.

@@quiz f8 type=scenario lesson=s16-m01-l05
A chat has 40,000 tokens of history. After a break of an hour, the next answer takes 8 seconds to begin; without a break, half a second. What's the explanation?

@@options
- The model has forgotten how to speak
- The history was shortened
+ The cache was evicted in the meantime and has to be calculated again
- The network goes to sleep
@@explain
A second level in main memory or on disk would bridge the break.

@@quiz f9 type=mc lesson=s16-m02-l01
What can a new request do with continuous batching that it can't with a static batch?

@@options
- Use a different model
- Skip its prefill
- Get more bits
+ Join as soon as a place is free, without waiting for the whole batch
@@explain
The batch is put together anew in each step.

@@quiz f10 type=predict lesson=s16-m02-l01
```python
lengths = [10, 200, 20, 30]
steps = max(lengths)
print(steps * len(lengths), sum(lengths), f"{1 - sum(lengths) / (steps * len(lengths)):.0%}")
```

@@options
- `800 260 32%`
- `260 800 68%`
+ `800 260 68%`
- `200 260 0%`
@@explain
A static batch keeps 800 places busy for 260 tokens. Two thirds are waiting.

@@quiz f11 type=scenario lesson=s16-m02-l02
Paying customers and nightly batch jobs share an engine. At noon, customers wait behind batch jobs. What do you set up?

@@options
- One waiting line, strictly by arrival
+ Priorities, with a rule that batch jobs give way and still make progress in the end
- Random order
- Shorter answers for customers
@@explain
Priority for people, and protection against starving for the rest.

@@quiz f12 type=debug lesson=s16-m02-l02
Throughput falls when more requests are admitted, and the same tokens are calculated several times. What's going on?

@@options
- The model learns
- The temperature is too high
- The batch is too small
+ Too many requests are admitted, and they keep pushing each other out of the cache
@@explain
Pre-empted requests have to do their prefill again.

@@quiz f13 type=predict lesson=s16-m02-l03
```python
block = 16
used = [100, 17, 64]
blocks = [-(-u // block) for u in used]
print(blocks, sum(blocks) * block - sum(used))
```

@@options
+ `[7, 2, 4] 27`
- `[6, 1, 4] 5`
- `[7, 2, 4] 208`
- `[7, 2, 5] 43`
@@explain
Only the last block of each request is partly empty: 12 + 15 + 0.

@@quiz f14 type=mc lesson=s16-m02-l04
Two requests share the blocks of the same beginning. One of them finishes. When does a shared block become free?

@@options
- Immediately
- After one minute
+ When no request uses it any more; and its content may still be reused until it's overwritten
- Never
@@explain
That's what the reference counter is for.

@@quiz f15 type=mc lesson=s16-m02-l05
What guarantees that speculative decoding doesn't change the distribution of the answers?

@@options
- The draft is very good
+ The rule for accepting, and drawing the replacement from the corrected distribution
- The temperature is always 0
- The target model is asked twice
@@explain
A bad draft makes it slow, not wrong.

@@quiz f16 type=scenario lesson=s16-m02-l06
Your server is nearly fully loaded all day. Somebody wants to switch on speculative decoding with a second model. What do you expect?

@@options
- Twice the throughput
- Better answers
- Less memory needed
+ Little or even a loss: extra work and memory, while the batch already uses the GPU well
@@explain
Guessing uses idle arithmetic. On a full server, there's hardly any.

@@quiz f17 type=predict lesson=s16-m03-l01
```python
import numpy as np
x = np.array([0.3, -0.6, 2.1])
s = 2.1 / 7
print(np.round(x / s).astype(int).tolist(), round(s, 1))
```

@@options
- `[0, -1, 2] 1.0`
- `[1, -2, 8] 0.3`
+ `[1, -2, 7] 0.3`
- `[3, -6, 21] 0.1`
@@explain
Four bits, symmetric: marks from −7 to 7, 0.3 apart.

@@quiz f18 type=mc lesson=s16-m03-l02
Two rounded versions of a layer: A has a smaller error in the weights, B a smaller one in the outputs on real inputs. Which one do you take?

@@options
+ B, because what counts is what comes out
- A, because weights are the model
- Both are always equal
- Neither, rounding is forbidden
@@explain
Methods with example data make weights "worse" on purpose, so that errors cancel out.

@@quiz f19 type=debug lesson=s16-m03-l03
int8 activations with one static scale. In the test, everything's fine; with real inputs, single answers are absurd. What do you suspect?

@@options
- The weights are too accurate
- The tokenizer is too fast
- FP8 was switched on
+ Values outside the calibrated range are clipped
@@explain
The example data didn't contain these inputs.

@@quiz f20 type=mc lesson=s16-m03-l03
Why do the unrounded weights have to be kept in quantisation-aware training?

@@options
- For the backup
+ So that many small updates can add up until a weight jumps to the next mark
- Because the GPU can't round
- For the tokenizer
@@explain
If you round after each step, the small updates are lost.

@@quiz f21 type=scenario lesson=s16-m03-l04
200 test cases: the original solves 170, the 4-bit version 168. May it go live?

@@options
- Yes, 1% is nothing
- No, it's worse
+ Look at the flips and the interval first: with 200 cases, a loss of several points can't be ruled out
- Yes, if the file is smaller
@@explain
168 against 170 can hide 20 flips in both directions.

@@quiz f22 type=predict lesson=s16-m03-l05
```python
n, b, kept = 1000, 8, 300
print(n * b, n + kept * b, kept * (b + 16))
```

@@options
- `8000 2400 7200`
+ `8000 3400 7200`
- `8000 3400 4800`
- `3400 8000 7200`
@@explain
Dense, bitmap, index: with 70% zeros, the bitmap is best.

@@quiz f23 type=mc lesson=s16-m03-l06
What's the advantage of starting a student with layers of the teacher?

@@options
- The student needs no data at all
- The teacher is deleted
- The vocabulary gets smaller
+ It begins with a usable model, and training mostly repairs
@@explain
Residual connections tolerate that layers are missing.

@@quiz f24 type=scenario lesson=s16-m03-l06
A model has to become 4 times smaller. You have two days. What do you try first?

@@options
+ 4-bit weights with your own example data, and a paired comparison
- Distilling a new model
- Removing 75% of the weights at random
- Writing a new engine
@@explain
Begin with the cheapest method that could be enough.

@@quiz f25 type=mc lesson=s16-m04-l01
What does "drain" mean for a server?

@@options
- Delete the cache
- Reject all requests with 400
+ Accept nothing new, finish what's running, then stop
- Halve the batch
@@explain
With a time limit, so that one endless answer doesn't hold up the change.

@@quiz f26 type=predict lesson=s16-m04-l01
```python
rate, wait_limit = 500, 8
line = [1500, 2000, 1000]
ahead = 0
for tokens in line:
    ok = ahead / rate <= wait_limit
    ahead += tokens if ok else 0
print(ahead, ahead / rate <= wait_limit)
```

@@options
- `3500 True`
- `4500 True`
- `1500 False`
+ `4500 False`
@@explain
All three are accepted (0, 3 and 7 seconds of waiting). The next one would have to wait 9 seconds, and is rejected.

@@quiz f27 type=scenario lesson=s16-m04-l02
150 customers each want a slightly different tone. Each sends about two requests per minute. What do you build?

@@options
- 150 servers
+ One base with adapters, in shared batches
- One merged model per customer, exchanged for each request
- A separate GPU for each tone
@@explain
Many small loads on one base: that's exactly what adapters are for.

@@quiz f28 type=debug lesson=s16-m04-l03
vLLM: 90 requests are waiting, 16 are running, the cache is 20% full. Which setting is the brake?

@@options
+ `--max-num-seqs`
- `--max-model-len`
- `-O2`
- `--served-model-name`
@@explain
There's enough memory; what's missing is places.

@@quiz f29 type=mc lesson=s16-m04-l04
For which load is a cache-aware order (longest shared beginning first) most useful?

@@options
- All requests completely different
- A single user
- Requests without a prompt
+ Several groups of requests with long shared beginnings, more than fit into the cache at once
@@explain
Then the order decides whether a beginning is used many times, or loaded again and again.

@@quiz f30 type=debug lesson=s16-m04-l05
A model on your laptop generates 9 tokens per second. `ollama ps` shows `40%/60% CPU/GPU`. How do you make it faster?

@@options
- More parallel requests
+ A smaller format or context, so that everything fits on the GPU
- A longer system prompt
- `keep_alive` to 0
@@explain
The part in main memory determines the speed.

@@quiz f31 type=mc lesson=s16-m04-l06
Which statement about comparing engines is right?

@@options
- The one with the most functions is the fastest
- Results from last year still apply
+ Same load, same format, same goals; and an advantage must be larger than the cost of changing
- Only the time to load counts
@@explain
Engines overtake each other several times a year.

@@quiz f32 type=scenario lesson=s16-m04-l06
Your NVIDIA server has a monthly report with an extremely long, always identical beginning. It's always evicted by chats. What does TensorRT-LLM offer?

@@options
- A larger tokenizer
- A report as a picture
- An engine without a cache
+ Priorities for blocks: the report's beginning is evicted last
@@explain
The time of last use alone doesn't know what's valuable.

@@quiz f33 type=predict lesson=s16-m05-l01
```python
gpu, reserve = 80, 5
for weights in (70, 35):
    print(gpu - reserve - weights, end=" ")
```

@@options
+ `5 40 `
- `10 45 `
- `5 10 `
- `75 75 `
@@explain
Half the weights give eight times the room for the cache.

@@quiz f34 type=mc lesson=s16-m05-l01
What does "reserved" mean in the memory statistics of PyTorch?

@@options
- Used by another process
- Broken
+ Held by the allocator, partly without being used at the moment
- Stored on disk
@@explain
A large difference between reserved and allocated points to fragmentation.

@@quiz f35 type=scenario lesson=s16-m05-l02
A colleague's test: 32 users who each wait for their answer. Result: p95 = 2 s. The service will be public. What's missing?

@@options
- More GPUs in the test
+ An open load: public requests don't wait until others are finished
- A shorter test
- The average
@@explain
Only then can you see how the queue grows near the limit.

@@quiz f36 type=predict lesson=s16-m05-l02
```python
total, in_time = 12.0, {8: 1.0, 10: 0.97, 12: 0.55}
print(max(in_time, key=lambda r: r * in_time[r]), [round(r * s, 1) for r, s in in_time.items()])
```

@@options
- `12 [8.0, 9.7, 6.6]`
- `8 [8.0, 10.0, 12.0]`
- `12 [8.0, 10.0, 12.0]`
+ `10 [8.0, 9.7, 6.6]`
@@explain
At 12 requests per second, more is finished, but less is useful.

@@quiz f37 type=predict lesson=s16-m05-l03
```python
rate, seconds, places = 3, 20, 48
print(rate * seconds, rate * seconds <= places)
```

@@options
+ `60 False`
- `60 True`
- `23 True`
- `144 False`
@@explain
On average, 60 requests are in the system, but only 48 have a place: the queue grows without end.

@@quiz f38 type=scenario lesson=s16-m05-l03
Your own GPU would be cheaper than the API from 45% utilisation on. You expect 12%. What do you decide, if data protection isn't an issue?

@@options
- Buy, because owning is always cheaper
- Buy two, so that one can rest
+ Stay with the API, and calculate again when the load grows
- Generate useless tokens until it's 45%
@@explain
Idle hours cost money too.

@@quiz f39 type=mc lesson=s16-m05-l04
Why is a model divided among GPUs by heads, and not in the middle of a head?

@@options
- Heads are sorted by colour
+ Each head calculates independently, so a GPU can keep queries, keys, values and cache of its heads to itself
- Half a head would be faster, but forbidden
- Because of the tokenizer
@@explain
Exchange is only needed when the partial results are added up.

@@quiz f40 type=debug lesson=s16-m05-l05
A router sends each request to the server that has its beginning in the cache. One server has 40 requests waiting, the others none. What's missing?

@@options
- A better hash function
- A larger model
- A second router
+ A limit: above a certain load, the request goes to the next best server
@@explain
A cold cache on a free server is faster than a warm one behind a long queue.

@@exercise c1 level=challenge lesson=s16-m02-l04 title="An engine with everything"
Combine blocks, shared beginnings, continuous batches and pieces of prefill. `requests`: list of `(id, arrival, prompt, new)`; `prompt` is a tuple of tokens, `new` the number of tokens to be produced. `blocks`: size of the cache; `B`: tokens per block; `budget`: tokens per step.

Rules for each step `t = 0, 1, …`:

1. **Admission:** requests with `arrival ≤ t` in the order of the list. The first one waiting is admitted if there's enough room: it needs `ceil((len(prompt) + new) / B)` blocks (reserved for the whole duration). **Whole** blocks of the prompt that are already **in the cache and completely calculated** are shared: they needn't be reserved anew. But at least one prompt token must be calculated: so at most `(len(prompt) − 1) // B` blocks are shared. If the first one doesn't fit, nobody behind it is admitted.
2. **Room:** a block is occupied if at least one running request uses it. Finished blocks of the prompt that nobody uses stay in the cache as long as there's room, and are evicted when needed: least recently released first; if released at the same time, the one further back in the prompt first. Shared blocks don't count as evictable.
3. **Calculate:** every request whose prefill is complete produces one token (cost 1 each; these always take place, even beyond the budget). What's left of the budget goes to open prefills in the order of admission, in pieces. Whoever completes the prefill in this step also produces its first token in the same step.
4. After the step, whole blocks of a prompt count as calculated, as far as the prefill has got (for identical blocks calculated twice, only the first one is kept in the cache under its name; the second one is released completely at the end). Whoever has all tokens is finished with `t`, and releases its blocks.

Return `(finished: {id: t}, calculated prompt tokens in total)`. A request that needs more than `blocks` blocks: `ValueError`.

@@starter
def engine(requests, blocks, B, budget):
    pass
@@check
def P(a, n, tail=()): return tuple([a] * n) + tuple(tail)
assert engine([("x", 0, P(1, 10), 3)], 4, 4, 100) == ({"x": 2}, 10) and engine([("x", 0, P(1, 10), 3)], 4, 4, 4) == ({"x": 4}, 10)
r = engine([("a", 0, P(1, 8, [5]), 2), ("b", 5, P(1, 8, [6]), 2)], 4, 4, 100); assert r == ({"a": 1, "b": 6}, 10), r
r = engine([("a", 0, P(1, 8), 2), ("b", 5, P(1, 8), 2)], 4, 4, 100); assert r == ({"a": 1, "b": 6}, 12), r
r = engine([("a", 0, P(1, 8, [5]), 6), ("b", 0, P(1, 8, [6]), 2)], 8, 4, 100); assert r == ({"a": 5, "b": 1}, 18), r
r = engine([("a", 0, P(1, 8, [5]), 6), ("b", 1, P(1, 8, [6]), 2)], 5, 4, 100); assert r == ({"a": 5, "b": 2}, 10), r
r = engine([("a", 0, P(1, 8, [5]), 2), ("c", 3, P(2, 8, [5]), 2), ("b", 6, P(1, 8, [6]), 2)], 4, 4, 100); assert r == ({"a": 1, "c": 4, "b": 7}, 9 + 9 + 5), r
r = engine([("a", 0, P(1, 4), 9), ("big", 1, P(3, 8), 8), ("s", 1, P(4, 2), 1)], 5, 4, 100); assert r[0] == {"a": 8, "big": 16, "s": 9}, r
r = engine([("a", 0, P(1, 4), 5), ("b", 0, P(2, 6), 1), ("c", 0, P(3, 3), 1)], 9, 4, 5); assert r == ({"a": 4, "b": 2, "c": 2}, 13), r
try:
    engine([("x", 0, P(1, 30), 3)], 4, 4, 9); raise SystemExit("ValueError expected")
except ValueError:
    print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m03-l04 title="Half the size, with a promise"
A model is a list of matrices `Ws`, applied one after another: `h = np.tanh(h @ W)`. Find for each layer the number of bits, so that the output error keeps a promise.

Write `quantise(W, bits)`: symmetric, one scale per **column**; 16 bits = unchanged.

Write `error(Ws, Qs, X)`: `mean((out(Q) − out(W))²) / mean(out(W)²)`.

Write `compress(Ws, X_cal, X_test, choices, limit)`:

1. Start: all layers with the smallest number in `choices` (an ascending list that ends in 16).
2. As long as the error on `X_cal` is above `limit`: among all layers not yet at 16, raise **one** by one level. Choose the one with the largest `error reduction / additional bits` (additional bits = size of the matrix · difference in bits; if equal, the front one). The reduction may also be negative, then the least harmful one is taken.
3. Return a dict: `"bits"` (list), `"size"` (share of the size with 16 bits everywhere), `"cal"` and `"test"` (errors), `"kept"` (`test ≤ limit`).

@@starter
import numpy as np

def quantise(W, bits):
    pass


def error(Ws, Qs, X):
    pass


def compress(Ws, X_cal, X_test, choices, limit):
    pass
@@check
import numpy as np
r = np.random.default_rng(0); shapes = [(20, 40), (40, 40), (40, 40), (40, 6)]; Ws = [r.normal(size=s) / s[0] ** .5 * 1.5 for s in shapes]; Ws[2][:, :5] *= 6; X, V = r.normal(size=(300, 20)), r.normal(size=(300, 20)); W0 = [w.copy() for w in Ws]
assert np.array_equal(quantise(Ws[0], 16), Ws[0]) and all(len(np.unique(np.round(c / np.abs(c).max() * 7))) <= 15 for c in quantise(Ws[0], 4).T) and np.abs(quantise(Ws[0], 8) - Ws[0]).max() <= np.abs(Ws[0]).max() / 254 + 1e-12
Q = [quantise(w, 4) for w in Ws]; e4 = error(Ws, Q, X); assert error(Ws, Ws, X) == 0 and .001 < e4 < .1, e4
C = [3, 4, 6, 8, 16]; a, b, c = (compress(Ws, X, V, C, l) for l in (.05, .005, 0.0)); assert c["bits"] == [16] * 4 and c["size"] == 1 and c["cal"] == 0 and c["kept"]
assert a["cal"] <= .05 and b["cal"] <= .005 and a["size"] < b["size"] < .5 and len(set(a["bits"])) > 1 and compress(Ws, X, V, C, 9)["bits"] == [3] * 4, (a, b)
n = [w.size for w in Ws]; assert abs(b["size"] - sum(k * m for k, m in zip(b["bits"], n)) / 16 / sum(n)) < 1e-12 and abs(b["test"] - error(Ws, [quantise(w, k) for w, k in zip(Ws, b["bits"])], V)) < 1e-12 and b["kept"] == (b["test"] <= .005)
assert all(np.array_equal(x, y) for x, y in zip(W0, Ws)); one = compress(Ws, X, V, [4, 16], e4 * .999); assert sorted(one["bits"]) == [4, 4, 4, 16] or sum(k == 16 for k in one["bits"]) >= 1
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m05-l02 title="From a trace to the settings"
`trace`: list of `(arrival, prompt, new)`. Simulate an engine with a clock, then choose settings.

`simulate(trace, places, budget, cost)`: `cost = (a, b, c)`. The clock starts at 0.

- At the beginning of a step, all requests with `arrival ≤ clock` get into the waiting line. If nothing is waiting or running: the clock jumps to the next arrival.
- Fill free places in the order of arrival. Requests in a place first have an open prefill, then they decode.
- A step contains: 1 token for each decoding request; then open prefills in the order of admission, in pieces, as far as `budget − number of decoding ones` is enough (at least 0).
- Duration = `a + b · prefill tokens in this step + c · number of decoding requests`. Then the clock moves on. Whoever completed the prefill gets the **first token at this new time**; whoever decoded gets one more token.
- When all `new` tokens have been produced, the place becomes free.
- Return a list in the order of the trace: `(ttft, tpot)`; `tpot` = 0.0 with a single token.

`best(trace, cost, goals, options, share)`: `options` is a list of `(places, budget)`; `goals = (ttft, tpot)`. Return the option with the largest share of good requests (≤ both goals) as `(option, share)`; if equal, the first; if the largest share is below `share`: `(None, largest share)`.

If a step can't do anything (no decoding request, budget 0): `ValueError`.

@@starter
def simulate(trace, places, budget, cost):
    pass


def best(trace, cost, goals, options, share):
    pass
@@check
near = lambda a, b: all(abs(x - y) < 1e-9 for p, q in zip(a, b) for x, y in zip(p, q)) and len(a) == len(b)
C = (1, .1, .5)
assert near(simulate([(0, 10, 3)], 4, 100, C), [(2.0, 1.5)]) and near(simulate([(5, 10, 1)], 4, 5, C), [(3.0, 0.0)])
r = simulate([(0, 10, 3), (0, 20, 2)], 4, 100, C); assert near(r, [(4.0, 1.75), (4.0, 2.0)]), r
r = simulate([(0, 10, 3), (0, 20, 2)], 4, 10, C); assert near(r, [(2.0, 2.4), (8.0, 1.5)]), r
r = simulate([(0, 10, 3), (0, 20, 2)], 1, 100, C); assert near(r, [(2.0, 1.5), (8.0, 1.5)]), r
r = simulate([(0, 10, 2), (2.5, 10, 1)], 1, 100, C); assert near(r, [(2.0, 1.5), (3.0, 0.0)]), r
import random
q = random.Random(0); t, T = 0, []
for i in range(120): t += q.expovariate(1.6); T.append((t, 6000 if i % 12 == 5 else q.randint(50, 400), q.randint(20, 80)))
K = (.01, .0001, .0005); O = [(2, 8000), (32, 64), (32, 512), (32, 8000)]; share = lambda o, g: sum(a <= g[0] and b <= g[1] for a, b in simulate(T, *o, K)) / 120
G = (1.0, .03); o, s = best(T, K, G, O, .9); assert s == max(share(x, G) for x in O) and o == (32, 512), (o, s, [share(x, G) for x in O])
assert best(T, K, (.001, .001), O, .5)[0] is None and best(T, K, (1e9, 1e9), O, 1) == ((2, 8000), 1.0)
try:
    simulate([(0, 5, 1)], 1, 0, C); raise SystemExit("ValueError expected")
except ValueError:
    print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s16-m05-l03 title="The cheapest plan that holds"
Choose format, division and number of servers. 

- `formats`: name → `{"gb": weights, "quality": share, "speed": factor for prefill}`.
- `model`: `{"heads", "kv_heads", "per_token": cache bytes}`.
- `gpu`: `{"gb", "fixed", "bw": GB/s, "prefill": tokens/s with factor 1, "price": per hour, "exchange": seconds per step for tp > 1}`.
- `load`: `{"rate", "input", "cached": share, "output"}` (peak, means).
- `goals`: `{"quality", "gap": seconds per token, "slack": e.g. 0.7, "spare": servers in reserve}`.

A server has `tp` GPUs (1, 2, 4 or 8), which must divide both head numbers. For each format with enough quality and each `tp`:

1. step time `gap = gb / tp / bw + (exchange if tp > 1 else 0)`; must be ≤ `goals["gap"]`.
2. places = `floor(tokens in the cache / (input + output))`, tokens in the cache = `floor((gb_gpu − fixed − gb / tp) · tp · 10⁹ / per_token)`; at least 1.
3. time in the system = prefill time + `output · gap`; prefill time = `input · (1 − cached) / (prefill · speed · tp)`.
4. largest rate per server = the smaller of `places / time in the system` (Little) and `1 / prefill time` (unlimited if everything is cached), times `slack`.
5. servers = `ceil(rate / largest rate) + spare`; price = servers · tp · `price`.

Return the cheapest plan as a dict `{"format", "tp", "servers", "price"}` (if equal: higher quality, then smaller `tp`, then alphabetically) or `None`. Also write `why(…)` with the same arguments: dict format → reason, for all formats without a permitted plan: `"quality"`, `"memory"` (no `tp` gives a place), or `"gap"` (places would be there, but the step is always too slow).

@@starter
import math

def plan(formats, model, gpu, load, goals):
    pass


def why(formats, model, gpu, load, goals):
    pass
@@check
F = {"bf16": {"gb": 140, "quality": .90, "speed": 1}, "fp8": {"gb": 71, "quality": .895, "speed": 1.8}, "int4": {"gb": 40, "quality": .87, "speed": 1}, "int2": {"gb": 20, "quality": .6, "speed": 1}}
M = {"heads": 64, "kv_heads": 8, "per_token": 327680}; G = {"gb": 80, "fixed": 4, "bw": 2000, "prefill": 3000, "price": 2, "exchange": .002}; L = {"rate": 5, "input": 3000, "cached": .5, "output": 400}
goal = {"quality": .89, "gap": .05, "slack": .7, "spare": 1}
def brute(q):
    out = []
    for n, f in F.items():
        for tp in (1, 2, 4, 8):
            gap = f["gb"] / tp / 2000 + (.002 if tp > 1 else 0); k = math.floor(math.floor((76 - f["gb"] / tp) * tp * 1e9 / 327680) / 3400) if f["gb"] / tp < 76 else 0
            if f["quality"] >= q["quality"] and gap <= q["gap"] and k >= 1: pre = 1500 / (3000 * f["speed"] * tp); s = math.ceil(5 / (min(k / (pre + 400 * gap), 1 / pre) * q["slack"]) - 1e-9) + q["spare"]; out.append((s * tp * 2, -f["quality"], tp, n, s))
    return min(out)
import math
for g in (goal, {**goal, "quality": .85}, {**goal, "gap": .012}, {**goal, "quality": .9, "spare": 0}, {**goal, "quality": 0, "slack": .3}): b = brute(g); assert plan(F, M, G, L, g) == {"format": b[3], "tp": b[2], "servers": b[4], "price": b[0]}, (g, b, plan(F, M, G, L, g))
assert plan(F, M, G, L, {**goal, "gap": .001}) is None and why(F, M, G, L, goal) == {"int4": "quality", "int2": "quality"} and why(F, M, G, L, {**goal, "gap": .009}) == {"bf16": "gap", "int4": "quality", "int2": "quality"}
assert why(F, {**M, "kv_heads": 1}, G, L, goal) == {"bf16": "memory", "int4": "quality", "int2": "quality"} and plan(F, {**M, "kv_heads": 1}, G, L, goal)["tp"] == 1
assert plan(F, M, G, {**L, "cached": 1}, goal)["price"] <= plan(F, M, G, L, goal)["price"]
print("✓ Challenge 4 passed")
