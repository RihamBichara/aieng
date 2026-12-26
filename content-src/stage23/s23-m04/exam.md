@@meta
id: s23-m04-exam
title: "Systems, Numbers, Stories Exam"

@@section intro
This exam checks whether you can diagnose ill systems, estimate on a whiteboard, choose the right measure, read reports critically and talk about your own failures.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=scenario lesson=s23-m04-l01
"Our assistant has been answering badly since Monday." What's your first question?

@@options
- "Have you tried a larger model?"
- "How long is the prompt?"
+ "What was changed on Monday: documents, index, prompt or model?"
- "How many users are there?"
@@explain
A sharp beginning in time nearly always has a cause in time.

@@quiz x2 type=predict lesson=s23-m04-l01
```python
index = {"مكتبة": 1}
norm = lambda w: w.replace("ة", "ه")
print(index.get("مكتبه"), index.get(norm("مكتبة")), {norm(k): v for k, v in index.items()}.get(norm("مكتبة")))
```

@@options
+ `None None 1`
- `1 1 1`
- `None 1 1`
- `None None None`
@@explain
Only when the index **and** the question are normalised do the two spellings meet.

@@quiz x3 type=mc lesson=s23-m04-l01
The right passage was among the hits, but not in the prompt. Where do you look?

@@options
- Parsing
- The embedding model
- Ingestion
+ Reranking and the limit on the number of passages
@@explain
It was found and then cut off. Everything before the search is innocent.

@@quiz x4 type=debug lesson=s23-m04-l01
Tables are answered wrongly, running text correctly. The model was exchanged twice, without effect. What should have been done first?

@@options
- Exchange the model a third time
+ Look at the extracted text of a chunk with a table
- Set the temperature to 0
- Use more passages
@@explain
If the columns have slipped in the text, no model can put them back.

@@quiz x5 type=mc lesson=s23-m04-l02
Which step in a trace do you look for?

@@options
- The last one
- The most expensive one
+ The first one that wasn't sensible with what was known at that point
- The one with the longest text
@@explain
After that, usually every step is a sensible consequence of a wrong premise.

@@quiz x6 type=scenario lesson=s23-m04-l02
An agent calls `search(date="tomorrow")` five times; the answer is always `invalid input`. The best repair?

@@options
+ An error message that names the field, the format and an example, plus a stop rule for repetitions
- "Never repeat yourself" in the prompt
- A larger model
- Permit 50 steps
@@explain
The signpost has to say where the path goes.

@@quiz x7 type=predict lesson=s23-m04-l02
```python
p = 0.9
print(round(p ** 3, 2), round(p ** 10, 2))
```

@@options
- `0.9 0.9`
- `0.27 0.09`
- `0.97 0.99`
+ `0.73 0.35`
@@explain
Ten steps with 90% each succeed together only in about a third of the cases.

@@quiz x8 type=mc lesson=s23-m04-l02
"Build this with five agents." The steps are always the same three. What do you suggest?

@@options
- Five agents, as wished
+ A fixed chain first, and an agent only when the path really depends on what's found
- One agent with 40 tools
- Nothing with AI
@@explain
Known steps don't need a decision, and everything you leave out can't fail.

@@quiz x9 type=mc lesson=s23-m04-l03
A model has 14 billion parameters with 4 bits each. How large are the weights?

@@options
- 56 GB
- 14 GB
+ 7 GB
- 3.5 GB
@@explain
4 bits are half a byte: 14 × 0.5.

@@quiz x10 type=predict lesson=s23-m04-l03
```python
bandwidth, weights = 2000, 40
print(bandwidth / weights, 1e6 / 2500 / 3600 * 4.5)
```

@@options
+ `50.0 0.5`
- `80000 0.5`
- `50.0 1800.0`
- `0.02 0.5`
@@explain
At most 50 tokens per second for one conversation. And at 2,500 tokens per second in total and 4.50 per hour, a million costs 50 cents.

@@quiz x11 type=debug lesson=s23-m04-l03
A plan: "Weights 35 GB, card 40 GB, so it fits, 50 simultaneous users with 8,000 tokens each." What was forgotten?

@@options
- The electricity
- The price
- The operating system
+ The cache: 400,000 tokens need far more than the remaining 5 GB
@@explain
At 130 KB per token, that's about 52 GB, more than the weights.

@@quiz x12 type=scenario lesson=s23-m04-l04
"The first word takes five seconds, even at night. After that it's fast." What first?

@@options
- More cards
+ Shorten the prompt and reuse its fixed beginning
- Guessing ahead
- Shorter answers
@@explain
Without load, there's no queue. So it's prefill.

@@quiz x13 type=predict lesson=s23-m04-l04
```python
t = lambda queue, prefill, out, tpot: round(queue + prefill + out * tpot, 1)
print(t(.2, .8, 400, .02), t(.2, .8, 150, .02), t(.2, .4, 400, .02))
```

@@options
- `9.0 9.0 8.6`
- `8.0 3.0 8.0`
+ `9.0 4.0 8.6`
- `9.0 8.6 4.0`
@@explain
Writing makes up eight of nine seconds. The shorter answer is worth more than halving the prefill.

@@quiz x14 type=mc lesson=s23-m04-l04
Which side effect does a larger batch have?

@@options
- Worse answers
- A higher price per token
- Fewer simultaneous requests
+ Each individual conversation becomes a little slower
@@explain
Throughput against waiting time: the most frequent trade in inference.

@@quiz x15 type=scenario lesson=s23-m04-l05
A company reports: "Our AI saves 60%." What's missing most?

@@options
+ 60% of what, compared with what, on which cases, and at what price
- A photo of the team
- The name of the model
- The programming language
@@explain
Without before and after, it's a photo of a soufflé.

@@quiz x16 type=mc lesson=s23-m04-l05
A model update passes all the tests, but experienced testers find it "slightly odd". What do you learn from the case in the lesson?

@@options
- Numbers always take precedence
+ Take the feeling as a finding, and look specifically for what isn't being measured
- Dismiss the testers
- Always release without tests
@@explain
The tests only answer the questions that somebody has asked.

@@quiz x17 type=debug lesson=s23-m04-l05
The total quality fell from 92 to 90%. "Noise", says the team. Customers on one platform are complaining loudly. What was left out?

@@options
- A larger model
- A new logo
- More patience
+ Separating the figure by platform
@@explain
A small group with a large decline disappears in the total.

@@quiz x18 type=mc lesson=s23-m04-l05
How do you quote an internal evaluation by a company?

@@options
- As a proven fact
- Not at all
+ With company, date and the note that it's their own evaluation, plus the price if it's stated
- Without a source, so that it isn't advertising
@@explain
Then your listener can judge for themselves how much it weighs.

@@quiz x19 type=scenario lesson=s23-m04-l06
"What was your largest failure?" Which answer is the strongest?

@@options
- "I work too much"
+ "I'd only tested on working days; 300 complaints went astray. Since then, my test sets have covered two full weeks"
- "Our supplier was unreliable"
- "I haven't had one yet"
@@explain
Damage, own share, change, and a sign that it works.

@@quiz x20 type=mc lesson=s23-m04-l06
Which part do most people keep too short?

@@options
- The situation
- The names of those involved
- The technology
+ What's different today
@@explain
And that's what the question is about.

@@quiz x21 type=debug lesson=s23-m04-l06
An applicant says "we" throughout. The interviewer writes "own share unclear". What would have helped?

@@options
+ "We decided it together; I'd measured both variants and recommended A"
- Saying "I" everywhere, including for the work of others
- Naming more colleagues
- Telling another story
@@explain
Truthful on both sides: the team's decision and your part in it.

@@exercise c1 level=challenge lesson=s23-m04-l01 title="The doctor on the telephone"
Suspicions with probabilities, and checks that take time. `prior`: dict cause → probability (sum 1). `checks`: dict name → `(minutes, {cause: probability that the check is positive})`.

- `update(prior, table, positive)` → new probabilities by Bayes (`table`: the inner dict of a check; not rounded). If the observation is impossible under all causes: `prior` unchanged (as a new dict).
- `entropy(p)` → in bits (causes with probability 0 don't count).
- `best(prior, checks)` → name of the check with the largest **expected reduction in entropy per minute**, tie: alphabetical; `None` if no check reduces it by more than `1e-9`.
- `diagnose(prior, checks, truth, sure)` → `(cause, minutes, names)`: repeatedly carries out `best` with the remaining checks (each at most once), until a cause has at least probability `sure` or no useful check is left. `truth`: dict name → bool, the results. The cause is the most probable one (tie: alphabetical).
@@starter
def update(prior, table, positive):
    pass

def entropy(p):
    pass

def best(prior, checks):
    pass

def diagnose(prior, checks, truth, sure):
    pass
@@check
from math import isclose
P = {"parsing": .2, "search": .4, "prompt": .2, "model": .2}
K = {"in hits?": (5, {"parsing": 0, "search": 0, "prompt": 1, "model": 1}), "in index?": (5, {"parsing": 0, "search": 1, "prompt": 1, "model": 1}), "rebuild": (600, {"parsing": 0, "search": 1, "prompt": .5, "model": .5}), "new prompt": (30, {"parsing": 0, "search": 0, "prompt": .9, "model": .1}), "coin": (1, dict.fromkeys(P, .5))}
u = update(P, K["in hits?"][1], False); assert isclose(u["search"], 2 / 3) and u["model"] == 0 and isclose(sum(u.values()), 1)
assert update({"a": 1.0, "b": 0.0}, {"a": 0, "b": 1}, True) == {"a": 1.0, "b": 0.0} and entropy({"a": .5, "b": .5, "c": 0}) == 1 and entropy({"a": 1.0}) == 0
assert best(P, K) == "in hits?" and best(P, {"coin": K["coin"]}) is None and best({"search": 1.0, "parsing": 0.0, "prompt": 0.0, "model": 0.0}, K) is None and best(P, {}) is None
T = {"in hits?": False, "in index?": True, "rebuild": True, "new prompt": False, "coin": True}
assert diagnose(P, K, T, .95) == ("search", 10, ["in hits?", "in index?"]), diagnose(P, K, T, .95)
c, m, n = diagnose(P, K, {**T, "in hits?": True, "new prompt": True}, .85); assert (c, m, n) == ("prompt", 35, ["in hits?", "new prompt"])
assert diagnose(P, K, T, .3) == ("search", 0, []) and diagnose({"b": .5, "a": .5}, {}, {}, .9) == ("a", 0, [])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m04-l03 title="The plan on the whiteboard"
`model`: `{"billions", "layers", "kv_heads", "head"}`; `load`: `{"rps", "tokens_in", "tokens_out"}`; `gpu`: `{"name", "gb", "bandwidth" (GB/s), "price" (per hour)}`. GB = 10⁹ bytes; the cache always has 16 bits.

- `fit(model, bits, gpu, context, use=0.9)` → number of conversations with `context` tokens that fit in at the same time next to the weights (at least 0).
- `speed(model, bits, gpu, batch, eff=0.5)` → `(tokens per second per conversation, in total)`: per conversation `bandwidth / GB of weights · eff`; the batch shares the reading, so in total `batch` times that. Not rounded.
- `need(model, bits, gpu, load, min_speed)` → number of cards, `None` if it's impossible: context = in + out; batch per card = `fit`, at most 64; per conversation at least `min_speed` tokens per second. In operation at the same time: `rps · tokens_out / speed per conversation` conversations (prefill is ignored). Rounded up, at least 1, plus one spare card.
- `offers(model, gpus, load, min_speed, loss)` → all possible `(monthly price, card, bits, number)` for 16, 8 and 4 bits, sorted; monthly price = number · price · 730, rounded to whole numbers. `loss`: dict bits → loss of quality; only variants with at most 0.02.
@@starter
def fit(model, bits, gpu, context, use=0.9):
    pass

def speed(model, bits, gpu, batch, eff=0.5):
    pass

def need(model, bits, gpu, load, min_speed):
    pass

def offers(model, gpus, load, min_speed, loss):
    pass
@@check
M = {"billions": 8, "layers": 32, "kv_heads": 8, "head": 128}; S = {"name": "S", "gb": 24, "bandwidth": 1000, "price": 1.0}; L = {"name": "L", "gb": 80, "bandwidth": 2000, "price": 2.5}
W = {"rps": 3, "tokens_in": 3000, "tokens_out": 300}
assert fit(M, 16, S, 4000) == 10 and fit(M, 4, S, 4000) == 33 and fit({**M, "billions": 70}, 16, L, 100) == 0
a, b = speed(M, 16, S, 10); assert (a, b) == (31.25, 312.5) and speed(M, 8, L, 2, 1) == (250, 500)
assert need(M, 16, S, W, 20) == 4 and need(M, 16, S, W, 40) is None and need(M, 4, S, W, 20) == 2 and need({**M, "billions": 70}, 16, L, W, 1) is None and need(M, 16, S, {**W, "rps": 0}, 20) == 2, need(M, 16, S, W, 20)
o = offers(M, [S, L], W, 20, {16: 0, 8: .005, 4: .03}); assert all(x[2] != 4 for x in o) and o == sorted(o) and o[0] == (1460, "S", 8, 2) and (2920, "S", 16, 4) in o and (3650, "L", 16, 2) in o and len(o) == 4, o
assert offers(M, [S], W, 1000, {16: 0, 8: 0, 4: 0}) == []
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m04-l02 title="A report from traces"
`runs`: list of dicts `{"task", "ok" (bool), "steps": [{"tool", "args" (dict), "result" (str), "tokens" (int)}]}`. Several runs per task.

- `first_problem(steps)` → `(index, kind)` of the first step with a problem, otherwise `None`. Kinds, checked in this order per step: `"repeat"` (same tool and same arguments as in **any** earlier step), `"error"` (result starts with `"error"`), `"empty"` (result is `""`, `"[]"` or `"{}"`).
- `reliability(runs)` → dict: `"rate"` (mean of the success rates **per task**), `"always"` (share of tasks in which all runs succeed), `"ever"` (share with at least one success); 3 decimals each.
- `blame(runs)` → list `(tool, kind, number)` over the **failed** runs, by their first problem, most frequent first, then alphabetical. Runs without a detectable problem count as `("model", "unexplained")`.
- `cost_per_success(runs, price)` → all tokens · `price` / 1,000,000 / number of successful runs, 4 decimals; `None` without a success.
- `cap(runs, share)` → the smallest number of steps with which at least `share` of the **successful** runs would still have finished; `None` without a success.
@@starter
def first_problem(steps):
    pass

def reliability(runs):
    pass

def blame(runs):
    pass

def cost_per_success(runs, price):
    pass

def cap(runs, share):
    pass
@@check
s = lambda tool, result="ok", tokens=100, **a: {"tool": tool, "args": a, "result": result, "tokens": tokens}
r = lambda task, ok, *steps: {"task": task, "ok": ok, "steps": list(steps)}
R = [r("a", True, s("f", x=1), s("g")), r("a", False, s("f", "[]", x=1), s("f", "[]", x=1)), r("b", False, s("f", x=1), s("g", "error: no"), s("g", "error: no")), r("b", False, s("f", "[]")), r("c", True, *[s("f", x=i) for i in range(6)]), r("c", True, s("g")), r("c", False, s("g"))]
assert first_problem(R[0]["steps"]) is None and first_problem(R[1]["steps"]) == (0, "empty") and first_problem(R[2]["steps"]) == (1, "error") and first_problem([s("f", x=1, y=2), s("g"), s("f", "error", y=2, x=1)]) == (2, "repeat")
assert reliability(R) == {"rate": .389, "always": 0.0, "ever": .667} and reliability([R[0]]) == {"rate": 1.0, "always": 1.0, "ever": 1.0}, reliability(R)
assert blame(R) == [("f", "empty", 2), ("g", "error", 1), ("model", "unexplained", 1)] and blame([R[0]]) == []
assert cost_per_success(R, 10) == .0053 and cost_per_success([R[1]], 10) is None and cap(R, 1) == 6 and cap(R, .6) == 2 and cap(R, .3) == 1 and cap([R[1]], .5) is None, cost_per_success(R, 10)
print("✓ Challenge 3 passed")
