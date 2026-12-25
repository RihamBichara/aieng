@@meta
id: s16-m05-exam
title: "Module Exam: Memory, Speed, Scale"

@@section intro
21 questions and 3 coding challenges on memory budgets, measuring under load, planning capacity, several GPUs per model and distributing among copies. You pass with 70%.

@@quiz x1 type=mc lesson=s16-m05-l01
Why do 4-bit weights allow more simultaneous requests than 8-bit weights on the same GPU?

@@options
- Requests become shorter
- The cache is quantised with them automatically
- The driver needs less memory
+ The memory saved goes to the cache
@@explain
The cache gets the rest of the budget.

@@quiz x2 type=predict lesson=s16-m05-l01
```python
gpu, fixed, weights, per_token = 48, 4, 24, 200_000
print(int((gpu - fixed - weights) * 1e9 // per_token))
```

@@options
+ `100000`
- `240000`
- `120000`
- `20`
@@explain
20 GB remain. At 200 kB per token, that's 100,000 tokens.

@@quiz x3 type=debug lesson=s16-m05-l01
An engine starts perfectly. Hours later: "out of memory", exactly when many long inputs arrive at once. What was planned too tightly?

@@options
- The weights
- The disk
+ The reserve for the working memory of a large step
- The number of adapters
@@explain
The cache was reserved, and pre-empts when full. What grows with the step is the working memory.

@@quiz x4 type=scenario lesson=s16-m05-l01
A conversation with 20,000 tokens continues. Its cache (2.6 GB) lies in main memory, the link manages 25 GB/s, the prefill 5000 tokens/s. What's faster?

@@options
- Calculating again, 0.1 against 4 seconds
+ Fetching, about 0.1 against 4 seconds
- Both the same
- That can't be estimated
@@explain
2.6 / 25 = 0.1 s, and 20,000 / 5000 = 4 s.

@@quiz x5 type=mc lesson=s16-m05-l02
Which test shows how long the queue gets if more requests arrive than are served?

@@options
- A closed load with 10 users
- One single request
- A test with identical texts
+ An open load with a fixed rate of arrivals
@@explain
In the closed test, users wait for each other, and the queue can't grow.

@@quiz x6 type=predict lesson=s16-m05-l02
```python
records = [(0.4, 30), (0.9, 35), (0.5, 120), (2.0, 30)]
ok = sum(ttft <= 1 and tpot <= 50 for ttft, tpot in records)
print(ok / len(records), ok / 2)
```

@@options
- `0.75 1.5`
+ `0.5 1.0`
- `1.0 2.0`
- `0.25 0.5`
@@explain
Only two meet both goals. In 2 seconds of measurement, the goodput is 1 request per second.

@@quiz x7 type=scenario lesson=s16-m05-l02
A table shows "engine X: 25,000 tokens/s". What do you ask first?

@@options
+ Input or output, which lengths, how many at once, and which latency each user had
- What colour the server has
- Whether the number is rounded
- Whether there's a logo
@@explain
Without these details, the number can't be compared with anything.

@@quiz x8 type=debug lesson=s16-m05-l02
The load test reports p95 = 0.6 s. Users report 5 s. The test program has 20 connections, and measures from sending. What's hidden?

@@options
- The temperature
- The answers of the model
+ The time in which requests waited for a free connection in the test program
- The size of the GPU
@@explain
Measure from the planned start.

@@quiz x9 type=mc lesson=s16-m05-l03
100 requests per minute, each taking 30 seconds. How many are in the system at the same time?

@@options
- 3000
- 100
- 200
+ 50
@@explain
100 / 60 · 30 = 50 (Little's law).

@@quiz x10 type=predict lesson=s16-m05-l03
```python
work = 1.5
print([round(work / (1 - u), 1) for u in (0.4, 0.7, 0.9)])
```

@@options
- `[2.1, 2.6, 2.9]`
+ `[2.5, 5.0, 15.0]`
- `[3.8, 2.1, 1.7]`
- `[1.5, 1.5, 1.5]`
@@explain
From 70% to 90% utilisation, the time in the system triples.

@@quiz x11 type=scenario lesson=s16-m05-l03
Your GPUs are bored at night, and at noon they're just enough. Every day, 100,000 documents have to be labelled. What do you suggest?

@@options
+ Label them on the same GPUs, with low priority, mainly at night
- Buy additional GPUs for the labelling
- Label them at noon
- Give up labelling
@@explain
This fills the valleys, and lowers the price of all tokens.

@@quiz x12 type=debug lesson=s16-m05-l03
The bill is 9 times as high as "price per hour / tokens per second" promised. The measurement was right. What was forgotten?

@@options
- The tokenizer
- The number of layers
+ The real utilisation: the GPU was busy only a ninth of the time
- The prefix cache
@@explain
You pay for idle hours too.

@@quiz x13 type=mc lesson=s16-m05-l03
Why add a further server to the number that's needed for the peak load?

@@options
- For even numbers
- To save electricity
- Because the first one is always slower
+ So that the peak load is still carried if one fails
@@explain
Otherwise, a failure at the worst moment overloads the others too.

@@quiz x14 type=mc lesson=s16-m05-l04
What does each GPU store with tensor parallelism?

@@options
+ A part of each layer, and the cache of its own heads
- Whole layers
- Everything, twice
- Only the cache
@@explain
Whole layers per GPU would be pipeline parallelism.

@@quiz x15 type=predict lesson=s16-m05-l04
```python
heads, kv = 40, 8
print([n for n in range(1, 9) if heads % n == 0 and kv % n == 0])
```

@@options
- `[1, 2, 4, 5, 8]`
+ `[1, 2, 4, 8]`
- `[1, 2, 4]`
- `[1, 5, 8]`
@@explain
5 divides the 40 heads, but not the 8 key-value heads.

@@quiz x16 type=scenario lesson=s16-m05-l04
A 2B model is divided among 8 GPUs, "for speed". It's hardly faster than on 2. Why?

@@options
- 8 GPUs are always slower
- The model has too many heads
+ The exchange after each part of a layer takes longer than the shortened calculation
- The cache is missing
@@explain
Small models get copies, not divisions.

@@quiz x17 type=debug lesson=s16-m05-l04
With four pipeline stages, throughput is only a quarter of what was expected. There's always only one batch on the way. What's happening?

@@options
- The stages calculate the same thing four times
- The network is encrypted
- The layers are in the wrong order
+ Three of the four stages are always waiting (bubbles)
@@explain
As many batches as stages have to be on the way at the same time.

@@quiz x18 type=mc lesson=s16-m05-l05
What's the advantage of rendezvous hashing over `hash % number`?

@@options
- It's random
+ When a server is added or fails, only the necessary beginnings move
- It needs no hash
- It distributes by load
@@explain
All others keep their warm cache.

@@quiz x19 type=predict lesson=s16-m05-l05
```python
rate, inp, out, prefill, decode = 6, 4000, 400, 8000, 1600
print(rate * inp / prefill, rate * out / decode)
```

@@options
+ `3.0 1.5`
- `1.5 3.0`
- `3.0 3.0`
- `0.5 0.25`
@@explain
Three GPUs' worth of prefill, and one and a half of decode: a ratio of 2 : 1, without slack.

@@quiz x20 type=scenario lesson=s16-m05-l05
A newly started server immediately gets all new requests, because its load is 0, and it's overloaded within seconds. What helps?

@@options
- Never start new servers
- Give it double the load
+ Increase its share gradually, and take cost in tokens into account
- Distribute in turn, by the alphabet
@@explain
Its cache is still empty, and each request costs it the whole prefill.

@@quiz x21 type=debug lesson=s16-m05-l05
After separating prefill and decode, streams are perfectly even, but the total throughput is lower than before. Is that an error?

@@options
- Yes, throughput must double
- Yes, the cache is being lost
- No, because streams don't count
+ No: the work stays the same, transfer and an uneven split are added
@@explain
Separating is a means for even streams, not for throughput.

@@exercise c1 level=challenge lesson=s16-m05-l03 title="Where's the limit?"
`gpu`: `{"gb", "fixed", "prefill", "decode"}` (GB, GB, tokens/s, tokens/s). `model`: `{"gb", "per_token"}`. `traffic`: `{"input", "cached", "output", "seconds"}` (means per request; `cached` is a share).

Write `limits(gpu, model, traffic, slack)` → dict with the largest rate (requests per second) that each resource allows, each multiplied by `slack`:

- `"prefill"`: speed / tokens not cached, `"decode"`: speed / output,
- `"cache"`: requests that fit at the same time (whole number, `input + output` tokens each) / `seconds` (Little).

Write `servers(gpu, model, traffic, slack, rate, spare)` → `(number, bottleneck)`: number = `ceil(rate / smallest limit) + spare`; if equal, the bottleneck first in the order above. If a limit is 0: `ValueError`. If everything is cached, `"prefill"` is unlimited (`float("inf")`).

@@starter
import math

def limits(gpu, model, traffic, slack):
    pass


def servers(gpu, model, traffic, slack, rate, spare):
    pass
@@check
G = {"gb": 24, "fixed": 3.5, "prefill": 9000, "decode": 2400}; M = {"gb": 8.5, "per_token": 131072}; T = {"input": 2700, "cached": 0, "output": 300, "seconds": 10}
l = limits(G, M, T, .5); assert abs(l["prefill"] - 5 / 3) < 1e-9 and l["decode"] == 4.0 and l["cache"] == 1.5, l
assert servers(G, M, T, .5, 6, 1) == (5, "cache") and servers(G, M, {**T, "seconds": 2}, .5, 6, 0) == (4, "prefill") and servers(G, M, {**T, "seconds": 2, "cached": 1}, .5, 9, 0) == (3, "decode")
assert limits(G, M, {**T, "cached": 1}, 1)["prefill"] == float("inf")
try:
    servers(G, {**M, "gb": 21}, T, 1, 1, 0); raise SystemExit("ValueError expected")
except ValueError:
    print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m05-l02 title="Goodput over time"
`records`: list of `(planned, ttft, tpot)`; `ttft` is `None` for failed ones. `goals`: `(ttft, tpot)`. Write `report(records, goals, window, warmup, share)`:

- Ignore requests with `planned < warmup`. Windows: number `int((planned − warmup) // window)`.
- A request is good if it was successful and both goals are met (≤).
- Return a dict: `"goodput"` (list: good requests per second for each window from 0 to the last one that occurs; empty windows: 0.0), `"broken"` (numbers of the windows with at least one request in which the share of good ones is below `share`), `"streak"` (longest run of consecutive broken windows; a window without requests **interrupts** it), and `"overall"` (share of good ones over everything, `None` if nothing is left).

@@starter
def report(records, goals, window, warmup, share):
    pass
@@check
R = [(0, 9, 9), (10, .5, .02), (12, 2, .02), (14, .5, .02), (20, None, None), (25, .5, .09), (31, None, 1), (45, 3, 1), (46, .5, .01), (59, 1.0, .05), (55, .1, .1), (57, .1, .1)]
r = report(R, (1.0, .05), 10, 10, .5); assert r == {"goodput": [.2, 0.0, 0.0, .1, .1], "broken": [1, 2, 4], "streak": 2, "overall": 4 / 11}, r
assert report(R, (1.0, .05), 10, 10, .9)["streak"] == 5 and report(R, (1.0, .05), 100, 0, .1)["broken"] == [] and report(R, (1, 1), 10, 1000, .5) == {"goodput": [], "broken": [], "streak": 0, "overall": None}
g = report([(0, 9, 9), (1, .1, .1), (31, 9, 9), (12, 9, 9)], (1, 1), 10, 0, .9); assert g["broken"] == [0, 1, 3] and g["streak"] == 2 and g["goodput"] == [.1, 0.0, 0.0, 0.0]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m05-l05 title="A fleet with a failure"
Simulate several servers. `requests`: list of `(time, key, tokens)`, sorted. `servers`: list of names. Each server works through its requests **one after another** with `speed` tokens per second. A request whose key has already been **completed** on this server costs only `warm` · tokens (0 < warm ≤ 1; it's determined when the work on it starts).

- Distribution on arrival: among the living servers, the first in `ranking(key, living)` whose **waiting time** (time until it has worked through everything accepted so far, at the known costs) is ≤ `max_wait`; if none: the one with the smallest waiting time (if equal, by ranking).
- `failure`: `(time, name)` or `None`. At this moment, the server dies for good. All its requests that aren't finished yet (finished: end ≤ time of the failure) are redistributed **at this moment**, in the order of their original arrival, before requests with the same or a later arrival time. If no server is alive: result `None` for the requests concerned.
- Since each server works in order, the start and end are known immediately on acceptance: start = max(now, end of the last one).

Return `(ends, moved)`: list of the end times in the order of the requests (rounded to 6 places, or `None`), and the number of requests that were redistributed. "Completed on this server" means: an earlier request with the same key has end ≤ this start on this server.

@@starter
import hashlib

def ranking(key, servers):
    return sorted(servers, key=lambda s: hashlib.sha256(f"{key}|{s}".encode()).digest(), reverse=True)


def fleet(requests, servers, speed, warm, max_wait, failure=None):
    pass
@@check
S = ["a", "b", "c"]; o = ranking("k", S)
assert fleet([(0, "k", 100), (0, "k", 100), (5, "k", 100)], S, 10, .1, 99) == ([10.0, 11.0, 12.0], 0)
assert fleet([(0, "k", 100), (0, "k", 100), (0, "k", 100), (0, "k", 100)], S, 10, .5, 5) == ([10.0, 10.0, 10.0, 15.0], 0)
R = [(0, "k", 100), (1, "k", 100), (30, "k", 100)]
assert fleet(R, S, 10, .1, 99, (5, o[0])) == ([15.0, 16.0, 31.0], 2) and fleet(R, S, 10, .1, 99, (10, o[0])) == ([10.0, 20.0, 31.0], 1) and fleet(R, S, 10, .1, 99, (5, o[1])) == ([10.0, 11.0, 31.0], 0)
assert fleet(R, ["a"], 10, .1, 99, (5, "a")) == ([None, None, None], 2) and fleet(R, ["a"], 10, .1, 99, (99, "a")) == ([10.0, 11.0, 31.0], 0) and fleet([], S, 1, 1, 1) == ([], 0)
assert fleet([(0, "k", 100), (5, "k", 100)], S, 10, .1, 0, (5, o[0])) == ([15.0, 15.0], 1)
print("✓ Challenge 3 passed")
