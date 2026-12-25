@@meta
id: s15-m05-exam
title: "Evaluation in Operation Exam"

@@section intro
This exam checks whether you can find what got worse, run an evaluation with every change, connect offline with online, experiment with users, and learn from traces.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=predict lesson=s15-m05-l01
```python
old, new = [1, 1, 1, 0, 0, 1], [1, 0, 0, 1, 1, 1]
broken = sum(o > n for o, n in zip(old, new))
repaired = sum(n > o for o, n in zip(old, new))
print(sum(new) - sum(old), f"+{repaired} -{broken}")
```

@@options
- `0 +0 -0`
+ `0 +2 -2`
- `2 +2 -0`
- `-2 +0 -2`
@@explain
The same average, and still four of six cases behave differently.

@@quiz x2 type=mc lesson=s15-m05-l01
What's an A/A comparison good for?

@@options
- It finds the better version
- It replaces the test set
+ It shows how many cases flip without any change
- It makes the model deterministic
@@explain
Only what goes beyond this noise deserves a search for the cause.

@@quiz x3 type=debug lesson=s15-m05-l01
A dashboard checks 50 groups at 5% after each change, and always reports some "regressions". The team ignores it by now. What do you change?

@@options
- Check 100 groups
- Set the limit to 50%
- Switch it off
+ Fix fewer groups in advance, and control the share of false discoveries
@@explain
With many comparisons, chance alone produces alarms.

@@quiz x4 type=scenario lesson=s15-m05-l01
Taking back the prompt repairs the regression. So does taking back the new index instead. What do you conclude?

@@options
+ The two changes only do harm together
- The test is broken
- Both have the same mistake
- The model is guilty
@@explain
Perhaps the new prompt just has to be adapted to the new index.

@@quiz x5 type=mc lesson=s15-m05-l02
Where does a comparison that takes six hours belong?

@@options
- Before every change
+ In the nightly run, and before a release
- Nowhere
- In the quick level
@@explain
The right check at the right moment. Before a change, a few minutes are acceptable.

@@quiz x6 type=scenario lesson=s15-m05-l02
Somebody changes the judge's prompt. Which stored results may still be used?

@@options
- All of them
- None
- Only the verdicts
+ The answers of the system, but not the verdicts
@@explain
The answers' key hasn't changed. The verdicts' key contains the judge version.

@@quiz x7 type=predict lesson=s15-m05-l02
```python
looks, limit = 10, 0.05
print(round(1 - (1 - limit) ** looks, 2), limit / looks)
```

@@options
- `0.05 0.05`
- `0.5 0.5`
+ `0.4 0.005`
- `0.4 0.05`
@@explain
Ten independent looks would give 40% false alarms. (Looks at growing data depend on each other, so it's somewhat less.) A limit of 0.005 per look is safe.

@@quiz x8 type=debug lesson=s15-m05-l02
During an outage, the fallback model took over, and half of the answers couldn't be read by the program. What was missed?

@@options
- To buy more servers
+ To run the same suite regularly with the fallback, too
- To switch off the fallback
- To increase the temperature
@@explain
A fallback nobody has tested is a hope, not a plan.

@@quiz x9 type=mc lesson=s15-m05-l03
What's a counterweight?

@@options
- A second judge
- A weight for rare groups
- The older version
+ A measure that gets worse if the proxy is improved in the wrong way
@@explain
For example "transfers to people" together with "calls again within 7 days".

@@quiz x10 type=predict lesson=s15-m05-l03
```python
share_old, share_new = {"easy": 0.8, "hard": 0.2}, {"easy": 0.6, "hard": 0.4}
rate = {"easy": 0.9, "hard": 0.5}
print(round(sum(share_new[g] * rate[g] for g in rate) - sum(share_old[g] * rate[g] for g in rate), 2))
```

@@options
+ `-0.08`
- `0.0`
- `0.08`
- `-0.2`
@@explain
The quality in each group is the same. The total falls only because of the mixture.

@@quiz x11 type=scenario lesson=s15-m05-l03
Your judge improved in eight of ten releases, but the solution rate online rose in only four of those eight, and in one of the other two. What do you say about the judge?

@@options
- It's reliable
- It's always wrong
+ As a guide it's hardly better than a coin; look for what it rewards that users don't need
- Online values are unimportant
@@explain
Same direction in 4 + 1 = 5 of 10 cases.

@@quiz x12 type=debug lesson=s15-m05-l03
The average length of conversations rises, and the team celebrates "more engagement". What should be checked?

@@options
- Whether the servers can cope
- Whether 20 turns can be reached
- Nothing
+ Whether people need longer to reach their goal
@@explain
Every proxy can rise for a bad reason.

@@quiz x13 type=mc lesson=s15-m05-l04
What does a silent run (shadow) find?

@@options
- Whether users like the new version
+ Errors, cost and speed with real requests, without any effect on users
- The best price
- Whether customers stay
@@explain
Users don't see the new answers, so there's no reaction to them.

@@quiz x14 type=predict lesson=s15-m05-l04
```python
log = [("small", 0.8, 1), ("small", 0.8, 0), ("large", 0.2, 1)]      # choice, probability, result
w = [1 / p if a == "large" else 0 for a, p, _ in log]
print(w, round(sum(x * r for x, (_, _, r) in zip(w, log)) / 3, 2))
```

@@options
- `[0, 0, 0.2] 0.07`
- `[1.25, 1.25, 5.0] 2.08`
+ `[0, 0, 5.0] 1.67`
- `[0, 0, 5.0] 1.0`
@@explain
A mean above 1 for results between 0 and 1: with so few cases, the estimate is useless. Look at the effective number.

@@quiz x15 type=debug lesson=s15-m05-l04
An experiment with 200,000 requests by 900 users reports a tiny interval. A repetition finds the opposite. What was wrong?

@@options
- There were too few requests
+ It was calculated per request instead of per user
- The coin was biased
- The interval was too wide
@@explain
A few heavy users dominate, and their requests aren't independent.

@@quiz x16 type=scenario lesson=s15-m05-l04
You have only few users, and want to know which of two search result lists is preferred. What do you choose?

@@options
- A/B test over a year
- Ask the team
- Canary
+ Interleaving: each person sees a mixture, and their clicks compare both
@@explain
Differences between people cancel out.

@@quiz x17 type=mc lesson=s15-m05-l04
Why is it useful to choose at random in 5% of the cases?

@@options
+ Then you can estimate later what other rules would have brought
- It saves money
- Users like surprises
- It makes the router faster
@@explain
Choices that never occur leave no data.

@@quiz x18 type=mc lesson=s15-m05-l05
Why decide by a hash of the trace ID which traces are judged?

@@options
- It encrypts the content
- It's fairer to users
+ All services reach the same decision, and it can be repeated
- Hashes are shorter
@@explain
A trace is then stored completely, or not at all.

@@quiz x19 type=predict lesson=s15-m05-l05
```python
s = 0.0
for d in (1.0, 1.0, -2.0, 1.5, 1.5):
    s = max(0.0, s + d - 0.5)
print(s)
```

@@options
- `3.0`
- `0.5`
- `0.0`
+ `2.0`
@@explain
0.5, 1.0, then back to 0, then 1.0 and 2.0. Good days delete small worries.

@@quiz x20 type=scenario lesson=s15-m05-l05
Only conversations with thumbs down are judged: 60% bad answers. Management wants to know the rate for all users. What do you do?

@@options
- Report 60%
- Report 40%
+ Also judge a random sample, and calculate with weights
- Remove the button
@@explain
Those who complain aren't a sample of all users.

@@quiz x21 type=debug lesson=s15-m05-l05
From an incident you've written a golden case. It passes at once, with the version that caused the incident. What does this mean?

@@options
- The incident never happened
+ The case doesn't capture the mistake yet: a document, the history or the wording is missing
- The version has repaired itself
- The case is perfect
@@explain
First make it fail, then repair. Otherwise the test protects nothing.

@@exercise c1 level=challenge lesson=s15-m05-l01 title="May this version be released?"
Combine flips, groups and limits. Write `release(rows, limits)`.

`rows`: list of dicts `id`, `group`, `old`, `new` (each a list of 0/1 results of the same number of repetitions r ≥ 1), `damage` (default 1), `untouchable` (default False).
`limits`: dict `drop` (allowed mean loss of the total), `group_drop` (per group), `least` (smallest group size), `flip` (from which fall of a case's rate it's considered broken).

- Rate of a case: mean of its results. Weighted difference: Σ damage · (new − old) / Σ damage.
- `"total"`: this difference over all, `"interval"`: ± 1.96 · √(Σ (damage · (d_i − total))²) / Σ damage.
- **Broken:** cases with old rate − new rate ≥ `flip` (tolerance 1e-9), sorted by damage · loss downwards, then by ID.
- **Reasons** (list in this order):
  1. `"untouchable: ID"` for each broken untouchable case, by ID
  2. `"total"` if the lower limit of the interval < −`drop`
  3. `"group: NAME"` for each group with ≥ `least` cases whose own weighted difference is < −`group_drop` (tolerance 1e-9), alphabetically

Return `{"release": no reasons, "total", "interval": (low, high), "broken": [IDs], "reasons"}`; numbers with 4 places. For empty `rows`: `ValueError`.

@@starter
import math

def release(rows, limits):
    pass
@@check
import math
K = lambda i, g, o, n, **k: {"id": i, "group": g, "old": o, "new": n, **k}
L = {"drop": .05, "group_drop": .1, "least": 2, "flip": .6}
good = [K(i, "en", [1, 1], [1, 1]) for i in range(40)] + [K(100 + i, "pt", [0, 1], [1, 1]) for i in range(10)]
r = release(good, L); assert r["release"] and r["total"] == .1 and r["broken"] == [] and r["reasons"] == [] and r["interval"][0] > .04, r
r = release(good + [K(7000, "en", [1, 1], [0, 0], untouchable=True), K(50, "en", [1, 1], [0, 0], damage=3)], L); assert r["broken"] == [50, 7000] and r["reasons"] == ["untouchable: 7000", "total"], r
d = [0] * 40 + [.5] * 10 + [-1, -1]; w = [1] * 51 + [3]; m = sum(a * b for a, b in zip(d, w)) / 54; h = 1.96 * math.sqrt(sum((b * (a - m)) ** 2 for a, b in zip(d, w))) / 54; assert r["total"] == round(m, 4) and r["interval"] == (round(m - h, 4), round(m + h, 4))
r = release(good + [K(200 + i, "is", [1, 1], [1, 0]) for i in range(3)] + [K(300, "xx", [1], [0])], L); assert r["reasons"] == ["group: is"] and r["broken"] == [300] and not r["release"], r
try: release([], L); assert False
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m05-l02 title="The nightly run"
An evaluation is to be finished by the morning. Write `night(jobs, models, minutes)`.

- `jobs`: list of dicts `id`, `model`, `tokens`, `value` (benefit), `key` (memory key). `models`: dict name → `{"per_minute": tokens per minute, "price": euros per million tokens, "batch": discount as a share or None}`.
- Jobs with the same `key` are calculated only once: the first one counts, the others are `"shared"` (their value is added to that of the first).
- Models work independently of each other. A model with `batch` processes everything as a batch: no time limit, price · (1 − discount). For the others, the capacity is `per_minute · minutes` tokens; its jobs are chosen by value per token downwards (if equal: the order in `jobs`), each one that still fits (tolerance 1e-9); the rest is `"left out"`.
- A job for an unknown model, or whose model name ends with `latest`: `"refused"` (checked first; refused jobs are never the first of a key).

Return `{"status": dict id → "run"/"batch"/"shared"/"left out"/"refused", "cost": euros (4 places), "value": sum of the values of the jobs that were calculated, including shared ones (3 places), "busy": dict model → share of the capacity used (3 places), only for models without batch}`. A `shared` job whose first one was left out is itself `"left out"`.

@@starter
def night(jobs, models, minutes):
    pass
@@check
M = {"fast": {"per_minute": 100, "price": 10, "batch": None}, "slow": {"per_minute": 1, "price": 40, "batch": .5}, "x-latest": {"per_minute": 9, "price": 1, "batch": None}}
J = lambda i, m, t, v, k=None: {"id": i, "model": m, "tokens": t, "value": v, "key": k or i}
X = [J("a", "fast", 500, 5), J("b", "fast", 400, 8, "k"), J("c", "fast", 400, 1, "k"), J("d", "slow", 10 ** 6, 2), J("e", "fast", 200, 1.9), J("f", "fast", 100, .5), J("g", "x-latest", 5, 9, "z"), J("h", "none", 5, 9), J("i", "slow", 10, 1, "z"), J("j", "fast", 300, 1, "e")]
r = night(X, M, 10); assert r["status"] == {"a": "left out", "b": "run", "c": "shared", "d": "batch", "e": "run", "f": "run", "g": "refused", "h": "refused", "i": "batch", "j": "shared"}, r
assert r["cost"] == round((700 * 10 + (10 ** 6 + 10) * 20) / 1e6, 4) and r["value"] == 15.4 and r["busy"] == {"fast": .7, "x-latest": 0.0}, r
assert night([J("a", "fast", 500, 1), J("b", "fast", 500, 1)], M, 5)["status"] == {"a": "run", "b": "left out"} and night([], M, 1)["cost"] == 0
r = night([J("p", "fast", 300, 1, "s"), J("q", "fast", 300, 2), J("r", "fast", 300, 5, "s")], M, 3); assert r["status"] == {"p": "run", "q": "left out", "r": "shared"} and r["value"] == 6, r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m05-l04 title="An experiment, evaluated properly"
Write `evaluate(users, planned, guard, z=1.96)`.

- `users`: list of dicts `group` (`"old"`/`"new"`), `before` (number or `None`), `requests` (list of pairs `(good, cost)`). A user's value = mean of `good`; cost = sum. Users without requests don't count for the measures, but do for the distribution.
- **Health:** chi-square as in the lesson with the planned share of `"new"`; if p < 0.001, return only `{"decision": "broken"}`.
- **CUPED:** users with `before` `None` get the mean of the known ones (0 if there are none). θ = cov(X, Y)/var(X) over all the users together (0 if var(X) = 0), Y' = Y − θ (X − mean(X)).
- Difference d = mean Y'(new) − mean Y'(old); standard error √(s²_new/n_new + s²_old/n_old) with division by n − 1.
- **Guardrail:** mean cost per user, new / old − 1 > `guard` → `"too expensive"`.
- Decision: `"broken"` first, then `"too expensive"`, then `"release"` (lower limit > 0), `"stop"` (upper limit < 0), otherwise `"longer"`.

Return `{"decision", "effect", "low", "high", "cost": relative change, "saved": 1 − variance of all Y' / variance of all Y (0.0 if the latter is 0)}`, with 4 places. Each group has at least 2 users with requests, otherwise `ValueError` (after the health check).

@@starter
import math

def evaluate(users, planned, guard, z=1.96):
    pass
@@check
import random
g = random.Random(7)
def world(n, effect, cost=1.0, lost=0.0):
    U = []
    for i in range(n):
        q = g.gauss(0, 1); new = i % 2
        if new and g.random() < lost: continue
        U.append({"group": "new" if new else "old", "before": None if i % 17 == 0 else q + g.gauss(0, .3), "requests": [(q + effect * new + g.gauss(0, .5), cost if new else 1.0) for _ in range(1 + i % 3)] if i % 11 else []})
    return U
r = evaluate(world(3000, .12), .5, .2); assert r["decision"] == "release" and abs(r["effect"] - .12) < .06 and r["saved"] > .6 and abs(r["cost"]) < .05, r
assert evaluate(world(3000, 0), .5, .2)["decision"] == "longer" and evaluate(world(3000, -.3), .5, .2)["decision"] == "stop" and evaluate(world(3000, .3, cost=1.5), .5, .2)["decision"] == "too expensive" and evaluate(world(3000, .3, lost=.2), .5, .2) == {"decision": "broken"}
S = [{"group": h, "before": None, "requests": [(v, 2), (v, 2)]} for h, v in (("old", 0), ("old", 1), ("new", 1), ("new", 2))]
r = evaluate(S, .5, 0); assert r == {"decision": "longer", "effect": 1.0, "low": round(1 - 1.96 * .5 ** .5, 4), "high": round(1 + 1.96 * .5 ** .5, 4), "cost": 0.0, "saved": 0.0}, r
r = evaluate([{**s, "before": b} for s, b in zip(S, (0, 1, 1, 2))], .5, 0); assert r["effect"] == 0.0 and r["saved"] == 1.0, r
try: evaluate(S[:3] + [{**S[3], "requests": []}], .5, 0); assert False
except ValueError: pass
print("✓ Challenge 3 passed")
