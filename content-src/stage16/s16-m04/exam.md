@@meta
id: s16-m04-exam
title: "Module Exam: Engines and Servers"

@@section intro
21 questions and 3 coding challenges on admission and draining, adapters, vLLM, SGLang, Ollama, TensorRT-LLM and choosing an engine. You pass with 70%.

@@quiz x1 type=mc lesson=s16-m04-l01
What does the front of a model server do that the engine doesn't?

@@options
+ Hold connections, translate between text and tokens, admit or reject requests
- Multiply matrices
- Store the weights
- Choose the next token
@@explain
The engine calculates in one loop, and must never wait for a client.

@@quiz x2 type=predict lesson=s16-m04-l01
```python
import math
ahead, new, rate, deadline = 9000, 1000, 400, 20
excess = (ahead + new) / rate - deadline
print(503 if excess > 0 else 200, math.ceil(excess))
```

@@options
- `200 0`
- `503 25`
+ `503 5`
- `200 5`
@@explain
10,000 tokens take 25 seconds. That's 5 too many, which is a sensible `Retry-After`.

@@quiz x3 type=debug lesson=s16-m04-l01
Users close the page, but the GPU stays full, and the cache too. The log shows many long answers without a reader. What's missing?

@@options
- More memory
+ The cancellation doesn't get from the front to the engine
- A larger waiting line
- A second tokenizer
@@explain
Closed connection → cancel → blocks free in the next step.

@@quiz x4 type=scenario lesson=s16-m04-l01
A server is loading a model. The check asks for a finished answer and restarts it after 60 seconds. What do you change?

@@options
- Load faster by buying a new disk
- Switch the check off completely
- Set the time to 61 seconds
+ Check "alive" and "ready" separately, and only send requests when it's ready
@@explain
Not being ready is no reason for a restart.

@@quiz x5 type=mc lesson=s16-m04-l02
What's the main advantage of adapters over many merged models?

@@options
+ One base in memory, and different customers in the same batch
- Higher throughput than merged weights
- They need no rank
- They're better protected against theft
@@explain
The large multiplication is shared, the correction is small.

@@quiz x6 type=predict lesson=s16-m04-l02
```python
slots, layers, rank, d = 8, 32, 64, 4096
print(round(slots * layers * rank * (d + d) * 2 / 1e6), "MB")
```

@@options
- `34 MB`
- `2148 MB`
+ `268 MB`
- `134 MB`
@@explain
Every slot is reserved with the largest permitted rank, whether it's used or not.

@@quiz x7 type=scenario lesson=s16-m04-l02
The alias `support` is moved from version 7 to 8, while 30 answers are being written. What should happen?

@@options
- The 30 answers switch in the middle
+ They're finished with version 7; new requests get 8; the log contains the exact version
- All 30 are cancelled
- The alias is resolved anew for each token
@@explain
A name is resolved once, on arrival.

@@quiz x8 type=mc lesson=s16-m04-l03
Which vLLM setting do you make smaller if streams stutter whenever long inputs arrive?

@@options
- `--max-model-len`
- `--port`
- `--max-loras`
+ `--max-num-batched-tokens`
@@explain
Then smaller parts of the prefill are calculated per step, and the decodes get their turn sooner.

@@quiz x9 type=predict lesson=s16-m04-l03
```python
tokens, max_len, mean = 160_000, 16_000, 2_500
print(tokens / max_len, tokens // mean)
```

@@options
+ `10.0 64`
- `64.0 10`
- `10.0 10`
- `6.4 64`
@@explain
The log gives the worst case. With real lengths, over six times as many fit.

@@quiz x10 type=debug lesson=s16-m04-l03
Metrics: many pre-emptions, cache at 99%, throughput falls when more users arrive. What do you try first without new hardware?

@@options
- Increase `--max-num-seqs`
- Increase `--max-model-len`
+ Fewer at the same time, or the cache in 8 bits
- Switch off the metrics
@@explain
Pushed-out requests are calculated twice. Less at once can mean more finished.

@@quiz x11 type=mc lesson=s16-m04-l04
What happens in the radix tree if a new request branches off in the middle of an edge?

@@options
- The request is rejected
+ The edge is split into the common piece and the rest
- The old edge is deleted
- Nothing is shared
@@explain
The common piece keeps its cache, and gets two children.

@@quiz x12 type=scenario lesson=s16-m04-l04
With `lpm`, the hit rate is 85%, but some requests wait for minutes. What's a good solution?

@@options
- Switch off the cache
- Delete the waiting requests
- Raise the temperature
+ A limit on the waiting time: whoever has waited too long goes first
@@explain
Nearly the same hit rate, but nobody starves.

@@quiz x13 type=mc lesson=s16-m04-l04
When does jump-forward save steps?

@@options
+ When the format permits only one continuation for several tokens
- When the answer is free text
- When the temperature is 0
- When two users ask the same thing
@@explain
What's certain needs no decision, and thus no step of its own.

@@quiz x14 type=predict lesson=s16-m04-l05
```python
gb, gpu, ram = 10, 500, 50
t = gb * 0.9 / gpu + gb * 0.1 / ram
print(round(gb / gpu * 1000), round(t * 1000))
```

@@options
- `20 22`
- `20 200`
+ `20 38`
- `50 20`
@@explain
Only a tenth in main memory, and each token takes nearly twice as long (milliseconds).

@@quiz x15 type=debug lesson=s16-m04-l05
A local assistant obeys its system prompt at first, and after 20 messages no longer. Nothing was changed. What do you suspect?

@@options
- The model has learnt something from the conversation
+ The conversation has become longer than `num_ctx`, and the beginning has been cut off
- `keep_alive` is too long
- The GPU has got too warm
@@explain
Set the context explicitly, and shorten the history yourself so that the rules stay.

@@quiz x16 type=scenario lesson=s16-m04-l05
You want to let colleagues use Ollama on your computer. You set `OLLAMA_HOST=0.0.0.0`. What else is necessary?

@@options
- Nothing
- A larger context
- `OLLAMA_MAX_QUEUE=1`
+ Access control in front of it, for example a gateway with keys
@@explain
Otherwise, anybody in the network can calculate with it.

@@quiz x17 type=mc lesson=s16-m04-l06
Why can BatchNorm be folded into the layer before it, but RMSNorm can't?

@@options
+ In operation, BatchNorm uses fixed numbers; RMSNorm depends on the current input
- RMSNorm is too large
- BatchNorm has no parameters
- RMSNorm only exists on CPUs
@@explain
Only what's known in advance can be calculated in advance.

@@quiz x18 type=predict lesson=s16-m04-l06
```python
sizes, counts = [8, 16], [9, 8, 16]
rows = sum(min(s for s in sizes if s >= n) for n in counts)
print(rows, sum(counts))
```

@@options
- `33 33`
- `48 33`
+ `40 33`
- `24 33`
@@explain
16 + 8 + 16 rows for 33 requests.

@@quiz x19 type=scenario lesson=s16-m04-l06
A manufacturer shows that its engine is 2.3 times as fast. What do you do with this information?

@@options
- Change immediately
+ Put it on the list of candidates, and measure with your own load and the same format
- Ignore it, manufacturers always lie
- Ask for 3 times
@@explain
Foreign load, foreign settings, foreign format.

@@quiz x20 type=mc lesson=s16-m04-l06
What does `GUARANTEED_NO_EVICT` achieve, and what does it cost?

@@options
- More simultaneous requests, but pauses
- Better answers, but more bits
- A faster start, but no metrics
+ Accepted requests are never pushed out, but memory is reserved for long answers
@@explain
`MAX_UTILIZATION` decides the other way round.

@@quiz x21 type=debug lesson=s16-m04-l03
After an update, a service is 30% slower. Nobody knows the old version or the old settings. What was neglected?

@@options
- A larger GPU
- A longer system prompt
+ Fixing version, settings, format and model in writing, together with the measurement
- More users in the test
@@explain
Without a record, you can neither compare nor go back.

@@exercise c1 level=challenge lesson=s16-m04-l01 title="Whole characters only"
The engine returns bytes per token, but a character can be spread over several tokens (UTF-8). The front must only send whole characters, and must hold back a text that might be the **beginning of a stop string**.

Write a class `Stream(stops)`:

- `feed(data)`: takes bytes, returns the text that can be sent now (possibly `""`). If a stop string appears in the text: everything before it is sent, `stopped` becomes `True`, and afterwards `feed` and `close` return `""`. If several occur: the one that starts first counts.
- Held back is the longest end of the unsent text that's a real beginning of a stop string.
- `close()`: at the end of the answer: returns the held-back rest; incomplete bytes become `"\ufffd"` (one character).
- Attribute `stopped`.

@@starter
class Stream:
    def __init__(self, stops):
        self.stopped = False

    def feed(self, data):
        pass

    def close(self):
        pass
@@check
s = Stream(["END", "\n\n"]); b = "Grüße 👋 now".encode(); out = [s.feed(b[i:i + 1]) for i in range(len(b))]; assert "".join(out) == "Grüße 👋 now" and all("\ufffd" not in o for o in out) and out[2] == "" and out[3] == "ü"
assert s.feed(b" E") == " " and s.feed(b"N") == "" and s.feed(b"x") == "ENx" and s.feed(b"\n") == "" and s.close() == "\n" and s.stopped is False
t = Stream(["END", "\n\n"]); assert t.feed(b"one E") == "one " and t.feed(b"ND two") == "" and t.stopped and t.feed(b"x") == "" and t.close() == ""
u = Stream(["bc", "abcd"]); assert u.feed(b"xab") == "x" and u.feed(b"c") == "a" and u.stopped
v = Stream([]); assert v.feed(b"a\xf0\x9f") == "a" and v.close() == "\ufffd" and not v.stopped
w = Stream(["aab"]); assert w.feed(b"aa") == "" and w.feed(b"a") == "a" and w.feed(b"b!") == "" and w.stopped
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m04-l02 title="Batches with adapters and beginnings"
Plan one batch. `waiting`: list of `(id, adapter or None, group of the beginning, tokens)` in the order of arrival. `running`: set of the adapters that are in use at the moment. Limits: `max_seqs` (new requests), `budget` (new prefill tokens), `max_loras` (different adapters, running and new together; `None` doesn't count).

`cached`: set of `(adapter, group)` whose beginning is in the cache. Then only `tokens − prefix` have to be calculated (`prefix`: dict group → length). A beginning calculated by a request **in the same batch** can't be used yet: if another request of the batch is just calculating the same `(adapter, group)`, the later one is **skipped** (it'll be cheaper in the next step).

Go through the line in order. If a request doesn't fit because of `max_loras` or is skipped for the reason above, the next one is tried. If the budget isn't enough: stop. Return `(list of ids, tokens calculated)`.

@@starter
def plan(waiting, running, cached, prefix, max_seqs, budget, max_loras):
    pass
@@check
P = {"g": 100, "h": 50}
W = [(1, "a", "g", 120), (2, "a", "g", 130), (3, "b", "g", 110), (4, None, "h", 60), (5, "c", "h", 70), (6, "a", "h", 90)]
assert plan(W, set(), set(), P, 9, 10 ** 6, 2) == ([1, 3, 4, 6], 380)
assert plan(W, set(), {("a", "g")}, P, 9, 10 ** 6, 2) == ([1, 2, 3, 4, 6], 20 + 30 + 110 + 60 + 90) and plan(W, {"c"}, set(), P, 9, 10 ** 6, 2) == ([1, 4, 5, 6], 340)
assert plan(W, {"x", "y"}, set(), P, 9, 10 ** 6, 2) == ([4], 60) and plan(W, set(), set(), P, 2, 10 ** 6, 9) == ([1, 3], 230) and plan(W, set(), set(), P, 9, 200, 9) == ([1], 120) and plan(W, set(), {("b", "g")}, P, 9, 200, 9) == ([1, 3, 4], 190)
assert plan(W, set(), {("a", "h")}, P, 9, 119, 9) == ([], 0) and plan([], set(), set(), P, 1, 1, 1) == ([], 0)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m04-l01 title="A rolling change of version"
A service has `n` servers with version 1. Replace them by version 2, without ever having less than `minimum` **ready** servers. Time runs in steps.

- At most `extra` additional servers may exist (so at most `n + extra` in total, counting all states).
- States: `"starting"` (becomes ready after `start` steps), `"ready"`, `"draining"` (gone after `drain` steps).
- **Per step t = 0, 1, …** in this order: (1) Servers whose time has come change their state (starting → ready, draining → gone). (2) As long as there are ready servers with version 1 and `ready − 1 ≥ minimum`: one of them begins to drain. (3) As long as fewer than `n` servers with version 2 exist (starting or ready) and the total is below `n + extra`: start one.
- `broken`: if `True`, version 2 never becomes ready. If at a step `t ≥ patience`, after (1), new servers are starting but none has become ready yet, the change is aborted: result `"rolled back"`.
- Finished when `n` servers of version 2 are ready and no old one exists any more: result `"done"`.

Return `(result, t, fewest ready servers in any step, measured after (2))`. If it isn't finished after step 1000: `("stuck", 1000, fewest)`.

@@starter
def roll(n, minimum, extra, start, drain, patience=10, broken=False):
    pass
@@check
assert roll(4, 4, 1, 3, 2) == ("done", 20, 4), roll(4, 4, 1, 3, 2)
assert roll(4, 2, 0, 3, 2) == ("done", 10, 2), roll(4, 2, 0, 3, 2)
assert roll(4, 4, 4, 3, 2) == ("done", 5, 4) and roll(4, 4, 0, 3, 2) == ("stuck", 1000, 4)
assert roll(4, 3, 1, 3, 2, patience=8, broken=True) == ("rolled back", 8, 3) and roll(1, 0, 0, 5, 1) == ("done", 6, 0) and roll(4, 4, 1, 30, 2, patience=20)[0] == "rolled back"
print("✓ Challenge 3 passed")
