@@meta
id: s16-m01-exam
title: "How an Answer Is Made Exam"

@@section intro
This exam checks whether you can follow a request through an engine, estimate its speed, tell prefill from decode, and calculate, reuse and evict caches.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s16-m01-l01
Which part of an engine decides who takes part in the next step?

@@options
- The sampler
- The tokenizer
+ The scheduler
- The front end
@@explain
It decides anew before every step, according to waiting requests, budget and memory.

@@quiz x2 type=predict lesson=s16-m01-l01
```python
arrival, tokens = 2.0, [3.0, 3.1, 3.2, 4.2]
gaps = [round(b - a, 1) for a, b in zip(tokens, tokens[1:])]
print(tokens[0] - arrival, round(sum(gaps) / 3, 1), max(gaps))
```

@@options
+ `1.0 0.4 1.0`
- `3.0 0.4 1.0`
- `1.0 0.3 0.4`
- `1.0 0.1 1.0`
@@explain
The average of 0.4 hides that the text stood still for a whole second.

@@quiz x3 type=scenario lesson=s16-m01-l01
A user closes the browser tab after ten words. The answer would have 2,000 tokens. What should happen?

@@options
- The engine finishes the answer, for the statistics
- The server restarts
- The next request gets the rest of the answer
+ The engine notices it, stops calculating and frees the memory
@@explain
Otherwise it calculates 1,990 tokens for nobody, and occupies a place.

@@quiz x4 type=debug lesson=s16-m01-l01
With the stop string `"</answer>"`, users sometimes see `</ans` at the end. What do you change?

@@options
- Use a longer stop string
+ Hold back the end of the text as long as it could be the beginning of the stop string
- Lower the temperature
- Hide the last word every time
@@explain
The string is spread over several tokens.

@@quiz x5 type=predict lesson=s16-m01-l02
```python
bandwidth, weights = 1000, 8 * 2
print(bandwidth / weights, bandwidth / (weights / 4))
```

@@options
- `125.0 500.0`
- `62.5 15.6`
+ `62.5 250.0`
- `16.0 4.0`
@@explain
GB/s divided by GB per token. A quarter of the bits gives four times the ceiling.

@@quiz x6 type=mc lesson=s16-m01-l02
What limits a step with 32 decodes and short contexts?

@@options
+ Reading the weights from memory
- The number of layers of the tokenizer
- Computing power
- The network
@@explain
32 tokens per step are far from what the computing power could handle.

@@quiz x7 type=scenario lesson=s16-m01-l02
A model "nearly" fits: 10% of the weights lie in main memory with 60 GB/s instead of 3,000 GB/s. How does the speed change?

@@options
- It falls by about 10%
+ It falls by a multiple, because the small part takes longer than the large one
- It stays the same
- It doubles
@@explain
0.1 / 60 is more than five times as much as 0.9 / 3,000.

@@quiz x8 type=debug lesson=s16-m01-l02
Somebody calculates: "500 TFLOP/s, 16 GFLOP per token, so 31,000 tokens per second for my chat." What's missing?

@@options
- The length of the prompt
- The price
- The number of parameters
+ The time to read all the weights for each token
@@explain
For one user, this time is a hundred times longer than calculating.

@@quiz x9 type=mc lesson=s16-m01-l03
Which application consists almost entirely of prefill?

@@options
- Writing a novel
+ Sorting long documents into five categories
- Chatting about the weather
- Translating short sentences
@@explain
Thousands of tokens go in, one or two come out.

@@quiz x10 type=predict lesson=s16-m01-l03
```python
import math
budget, running = 2048, 48
print([math.ceil(p / (budget - running)) for p in (100, 2000, 2048, 9000)])
```

@@options
- `[1, 1, 1, 5]`
- `[0, 1, 1, 4]`
+ `[1, 1, 2, 5]`
- `[1, 2, 2, 5]`
@@explain
2,000 places are left per step. 2,048 tokens need a second one.

@@quiz x11 type=debug lesson=s16-m01-l03
Your own chunked prefill gives the right result for prompts up to 512 tokens and nonsense beyond. The chunk size is 512. Where do you look?

@@options
+ At positions and mask of the second chunk
- At the sampler
- At the size of the vocabulary
- At the network
@@explain
The second chunk starts at position 512 and has to see the whole cache.

@@quiz x12 type=scenario lesson=s16-m01-l03
The longest gap between tokens is 180 ms; 60 are allowed. The time to first token has reserve. What do you change?

@@options
- Allow more requests per step
+ Reduce the token budget per step to about a third
- Triple the token budget
- Shorten the answers
@@explain
The step time grows with the prompt tokens in it. You pay with a later first token.

@@quiz x13 type=mc lesson=s16-m01-l03
When does a prompt processed in chunks produce its first output token?

@@options
- After each chunk
- After the first chunk
- Before the first chunk
+ After the last chunk
@@explain
Only the scores of the last prompt token say how the text continues.

@@quiz x14 type=predict lesson=s16-m01-l04
```python
cfg = dict(layers=28, kv_heads=4, width=128)
print(2 * cfg["layers"] * cfg["kv_heads"] * cfg["width"] * 2 / 1024)
```

@@options
- `28.0`
- `112.0`
+ `56.0`
- `14.0`
@@explain
Keys and values, 28 layers, 4 heads with 128 numbers of 2 bytes each: 56 KiB per token.

@@quiz x15 type=mc lesson=s16-m01-l04
Your estimate of the cache is exactly four times larger than the engine reports. What's the most likely reason?

@@options
+ You used the query heads instead of the KV heads
- The engine is lying
- You forgot the vocabulary
- The GPU is too warm
@@explain
With GQA, several query heads share one KV head.

@@quiz x16 type=scenario lesson=s16-m01-l04
A model loads without problems, and the test with "Hello" works. With ten real documents at the same time, the memory runs out. What was overlooked?

@@options
- The size of the tokenizer
- The operating system
- The temperature
+ The cache grows with the number and length of the requests
@@explain
Weights are constant, the cache isn't.

@@quiz x17 type=debug lesson=s16-m01-l04
A generation loop needs 1 second for 500 tokens, 4 for 1,000 and 16 for 2,000. What does this pattern suggest?

@@options
- Normal behaviour of every engine
+ In every step, the whole cache is copied or everything is recalculated
- The GPU gets tired
- The sampler is slow
@@explain
Double length, four times the time: the effort per step grows with the length.

@@quiz x18 type=mc lesson=s16-m01-l05
How is a prompt arranged so that much can be reused?

@@options
- Question, tools, system prompt
- In a random order
+ System prompt, tools, documents, history, new question
- Time, session ID, system prompt
@@explain
From constant to changing. The first difference ends the reuse.

@@quiz x19 type=scenario lesson=s16-m01-l05
Two companies share your server. One could measure whether the other has sent a certain document. What prevents that?

@@options
- A faster GPU
+ An additional key per customer in the prefix cache
- Shorter answers
- A second tokenizer
@@explain
Then beginnings are only found within the same customer.

@@quiz x20 type=predict lesson=s16-m01-l05
```python
tokens, per_token, link, params, flops = 10_000, 100_000, 25e9, 5e9, 500e12
print(round(tokens * per_token / link, 3), round(2 * params * tokens / flops, 3))
```

@@options
- `0.4 0.2`
- `0.04 0.02`
- `0.2 0.04`
+ `0.04 0.2`
@@explain
Loading takes 40 ms, recalculating 200. Here, moving to main memory pays.

@@quiz x21 type=mc lesson=s16-m01-l05
Why must a finished conversation's cache be evicted from the end, not from the beginning?

@@options
+ Without its beginning, the later part can't be reused by anybody
- The end is larger
- The beginning is secret
- It makes no difference
@@explain
Reuse always begins at the first token, without gaps.

@@exercise c1 level=challenge lesson=s16-m01-l03 title="A simulated engine with a clock"
Write `simulate(requests, engine)`.

- `requests`: dicts `id`, `arrival` (seconds), `prompt`, `output` (≥ 1 tokens each).
- `engine`: `budget` (tokens per step), `slots` (maximum number of admitted requests), `read` (seconds per step for reading the weights), `think` (seconds per token), `per_context` (seconds per cache token of a decoding request).

The clock starts at the first arrival. Repeat:

1. **Admit:** requests that have arrived (`arrival ≤ now`), in the order (arrival, id), as long as fewer than `slots` are admitted and unfinished.
2. **Fill the step:** first one token for each admitted request whose prefill is finished, in the order of admission (at most `budget`); then prefills in the order of admission, as many tokens as fit.
3. **Time of the step:** `max(read + per_context · Σ context, think · tokens)`. The sum covers only the requests that decode in this step; context = prompt + output tokens produced so far. `tokens` = all tokens of the step.
4. At the **end** of the step, the tokens appear: one per decode; and the first one for each prefill that has been finished. Finished requests leave.
5. If nothing was admitted, the clock jumps to the next arrival.

Return a dict ID → list of the times of its output tokens (rounded to 6 places).

@@starter
def simulate(requests, engine):
    pass

@@check
E = dict(budget=100, slots=2, read=.01, think=.001, per_context=0)
r = simulate([dict(id="a", arrival=1, prompt=50, output=3)], E); assert r == {"a": [1.05, 1.06, 1.07]}, r
r = simulate([dict(id="a", arrival=0, prompt=10, output=4), dict(id="b", arrival=.005, prompt=150, output=2)], E)
assert r == {"a": [.01, .11, .162, .172], "b": [.162, .172]}, r
r = simulate([dict(id=i, arrival=0, prompt=5, output=2) for i in range(3)], E); assert r == {0: [.01, .02], 1: [.01, .02], 2: [.03, .04]}, r
r = simulate([dict(id="a", arrival=0, prompt=100, output=3), dict(id="b", arrival=9, prompt=1, output=1)], {**E, "per_context": 1e-4}); assert r == {"a": [.1, .1201, .1403], "b": [9.01]}, r
import random
R = random.Random(1); q = [dict(id=i, arrival=R.random() * 2, prompt=R.randint(1, 900), output=R.randint(1, 30)) for i in range(40)]
small, large = (simulate(q, {**E, "budget": b, "slots": 16}) for b in (64, 1024))
gap = lambda r: max(y - x for t in r.values() for x, y in zip(t, t[1:]))
assert all(len(small[x["id"]]) == x["output"] and small[x["id"]][0] > x["arrival"] for x in q) and gap(small) < .07 < .3 < gap(large)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m01-l04 title="Read a configuration, plan a GPU"
Write `plan(config, gpu, bits, traffic, slo)`.

- `config`: `num_hidden_layers`, `num_attention_heads`, `hidden_size`, `params` (absolute), optionally `num_key_value_heads`, `head_dim`, and `sliding_window` with `full_layers` (number of layers that see everything; the others only `sliding_window` tokens). Without `sliding_window`, all layers see everything.
- `gpu`: `memory`, `bandwidth`, `flops`. `bits`: for the weights; the cache has 16 bits.
- `traffic`: `prompt`, `output` (tokens per request). `slo`: `tpot` (seconds).

Calculate:

- `weights` = `params · bits / 8`; `request` = cache bytes of a request with `prompt + output` tokens.
- `by_memory` = how many requests fit into `0.9 · memory − weights`.
- `by_speed` = largest number `b` for which a step with `b` decodes stays within `tpot`: `max((weights + b · request) / bandwidth, 2 · params · b / flops) ≤ tpot`.
- `slots` = the smaller of the two; `limit` = `"memory"` or `"speed"` (memory if equal).
- `requests_per_hour` = how many requests the GPU completes per hour, if all slots are always busy: a request needs its prefill `2 · params · prompt / flops`, during which the GPU does nothing else, and its decode steps `(output − 1) · step`, which are shared by all slots; `step` is the step time for `slots` requests. GPU time per request = prefill + decode steps / slots.

Return a dict with these keys (`weights`, `request` as whole numbers; `requests_per_hour` rounded down). If `slots` is 0, `requests_per_hour` is 0. Add 1e-9 before rounding down; no negative numbers.

@@starter
def plan(config, gpu, bits, traffic, slo):
    pass

@@check
C = dict(num_hidden_layers=32, num_attention_heads=32, hidden_size=4096, num_key_value_heads=8, params=8e9)
G = dict(memory=80e9, bandwidth=2.5e12, flops=500e12); T = dict(prompt=3500, output=500)
r = plan(C, G, 16, T, dict(tpot=.02)); assert r == {"weights": 16000000000, "request": 524288000, "by_memory": 106, "by_speed": 64, "slots": 64, "limit": "speed", "requests_per_hour": 13506}, r
r = plan(C, G, 4, T, dict(tpot=.05)); assert (r["by_memory"], r["by_speed"], r["limit"]) == (129, 230, "memory"), r
r = plan({**C, "sliding_window": 1024, "full_layers": 8}, G, 16, T, dict(tpot=.02)); assert r["request"] == 231735296 and r["slots"] == 146, r
r = plan({**C, "num_key_value_heads": None, "head_dim": 64}, G, 16, T, dict(tpot=.02)); assert r["request"] == 1048576000 and r["slots"] == 32, r
r = plan({**C, "params": 70e9}, G, 16, T, dict(tpot=.02)); assert r["slots"] == 0 and r["requests_per_hour"] == 0 and r["by_memory"] == 0
r = plan(C, {**G, "flops": 20e12}, 16, T, dict(tpot=.02)); assert r["by_speed"] == 25
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m01-l05 title="Conversations on two shelves"
Write `replay(events, gpu, ram, block, costs)`: conversations whose caches lie in GPU memory or main memory.

- `events`: list of `(conversation, new_tokens, answer_tokens)` in time order. The prompt of a turn is the entire history of this conversation (prompts and answers so far) plus `new_tokens`.
- A conversation's cache is kept as **one unit** of whole blocks. `gpu` and `ram`: capacity in blocks. `costs`: `calculate` (per token), `load` (per block, from main memory).

For each turn:

1. If the conversation lies on the GPU: its stored tokens are reused, at most `prompt − 1`, rounded down to full blocks. If it lies in main memory: the same, plus `load` for each reused block; it's removed from there. Otherwise nothing is reused.
2. The rest of the prompt costs `calculate` per token.
3. Afterwards, the history has `prompt + answer_tokens` tokens, and its full blocks are to be stored on the GPU (replacing its old entry). If they exceed `gpu` alone, nothing is stored. Otherwise, as long as there isn't enough room, the conversation used the longest time ago moves to main memory; there, too, the one that arrived the longest time ago is thrown away until there's room (a conversation larger than `ram` is dropped at once, without evicting others).

Return `(cost rounded to 6 places, reused tokens, list of conversations on the GPU from old to new, the same for main memory)`.

@@starter
def replay(events, gpu, ram, block, costs):
    pass

@@check
K = dict(calculate=1.0, load=2.0)
assert replay([("a", 10, 6)], 10, 10, 4, K) == (10.0, 0, ["a"], [])
assert replay([("a", 10, 6), ("a", 5, 3)], 10, 10, 4, K) == (15.0, 16, ["a"], [])
r = replay([("a", 10, 6), ("b", 20, 4), ("a", 4, 4)], 8, 10, 4, K); assert r == (42.0, 16, ["a"], ["b"]), r
r = replay([("a", 10, 6), ("b", 20, 4), ("a", 4, 4)], 8, 3, 4, K); assert r == (50.0, 0, ["a"], []), r
r = replay([("a", 50, 0), ("a", 1, 0)], 5, 99, 4, K); assert r == (101.0, 0, [], []), r
r = replay([("a", 8, 0), ("b", 8, 0), ("c", 8, 0), ("d", 8, 0), ("a", 1, 0), ("b", 1, 0)], 4, 2, 4, K); assert r == (50.0, 0, ["a", "b"], ["d"]), r
r = replay([("a", 7, 1), ("a", 0, 1)], 4, 2, 4, K); assert r == (11.0, 4, ["a"], []), r
print("✓ Challenge 3 passed")
