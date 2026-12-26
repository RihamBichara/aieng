@@meta
id: s18-m04-exam
title: "Seeing What Happens Exam"

@@section intro
This exam checks whether you can follow a request through several programs, tell a real alarm from noise, assign and explain costs, and judge a model whose truth arrives late.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s18-m04-l01
A job processes 50 messages from 50 different requests in one go. How do you record that?

@@options
- With the first message as the parent
- With 50 copies of the job
+ With a trace of its own that contains links to the 50 traces
- Not at all
@@explain
A span has at most one parent. Links express "has to do with", any number of times.

@@quiz x2 type=predict lesson=s18-m04-l01
```python
kept = [("error", 1)] * 5 + [("ok", 20)] * 10       # kind, weight
total = sum(w for _, w in kept)
print(total, round(sum(w for k, w in kept if k == "error") / total, 3))
```

@@options
- `15 0.333`
- `205 0.333`
- `15 0.024`
+ `205 0.024`
@@explain
15 stored traces stand for 205 requests. The error rate is 5 out of 205.

@@quiz x3 type=scenario lesson=s18-m04-l01
A foreign website calls your public API and sends a valid `traceparent` with the flag "record". What do you do with it at the border?

@@options
+ Start your own trace, decide yourself whether it's recorded, and note the foreign one as a link
- Adopt it, a standard has to be followed
- Refuse the request
- Write it into the prompt
@@explain
Otherwise, strangers would decide about your IDs and your storage costs.

@@quiz x4 type=debug lesson=s18-m04-l01
A collector runs in three copies behind a load distributor that hands out each span at random. With decisions made at the end, many stored traces are incomplete. Why?

@@options
- Three copies are too few
- The spans are too large
+ The spans of a trace end up at different copies; they have to be distributed by trace ID
- The clocks are wrong
@@explain
Only whoever sees all the spans of a trace can decide about it.

@@quiz x5 type=mc lesson=s18-m04-l02
Why are histograms with fixed boundaries stored instead of ready-made percentiles?

@@options
- They're more accurate than the original values
+ The counts of several copies and periods can be added; percentiles can't
- They need no boundaries
- Percentiles are only defined for normal distributions
@@explain
First add, then read off.

@@quiz x6 type=predict lesson=s18-m04-l02
```python
good, bad, goal = 9_900, 100, 0.999
burn = bad / (good + bad) / (1 - goal)
print(round(burn, 1), round(30 / burn, 1))
```

@@options
- `1.0 30.0`
- `0.1 300.0`
- `10.0 300.0`
+ `10.0 3.0`
@@explain
1% errors with 0.1% permitted: ten times as fast. At this rate, the budget for 30 days lasts three.

@@quiz x7 type=debug lesson=s18-m04-l02
A metric gets the label `question` with the text of the question. After a day, the metrics database is out of memory. Why?

@@options
+ Every different text creates a time series of its own
- Texts can't be labels
- The questions are too short
- The database doesn't support counters
@@explain
Labels need few possible values. Individual questions belong in traces.

@@quiz x8 type=scenario lesson=s18-m04-l02
Between 2 and 5 o'clock, there wasn't a single request. All the error rates look fine. In the morning it turns out that the entrance was broken. Which alarm was missing?

@@options
- One for a higher error rate
- One for the CPU
- One for the bill
+ One for silence: no requests, although there are usually some at this time
@@explain
0 errors out of 0 requests isn't a success.

@@quiz x9 type=mc lesson=s18-m04-l03
Why does the ledger store the quantities and not only the amount in money?

@@options
- Quantities take up less space
+ So that a wrong price can be corrected later and changes can be split into quantity and price
- Because the amount is secret
- Because providers don't publish prices
@@explain
With the validity period of the prices, every amount can be recalculated.

@@quiz x10 type=predict lesson=s18-m04-l03
```python
cents, shares = 100, {"a": 1, "b": 1, "c": 4}
total = sum(shares.values())
down = {k: cents * s // total for k, s in shares.items()}
print(down, cents - sum(down.values()))
```

@@options
- `{'a': 17, 'b': 17, 'c': 67} -1`
- `{'a': 16, 'b': 16, 'c': 68} 0`
+ `{'a': 16, 'b': 16, 'c': 66} 2`
- `{'a': 16, 'b': 16, 'c': 66} 0`
@@explain
Two cents are left over. They go to those with the largest remainders (a, b and c all have 0.67: then a fixed rule decides).

@@quiz x11 type=scenario lesson=s18-m04-l03
A feature has 23% of its costs under "(nobody)". Management wants to know which team should save. What's the first step?

@@options
- Divide the 23% equally among the teams
- Leave out the 23%
- Have the largest team save
+ Find out which programs call without labels, and have the gateway refuse or mark such calls
@@explain
A remainder this large can change every ranking.

@@quiz x12 type=mc lesson=s18-m04-l04
What do you compare Sunday's costs with?

@@options
+ With those of the past Sundays
- With Saturday
- With the average of the month
- With the most expensive day
@@explain
Otherwise every Monday is an alarm, and an expensive Sunday isn't.

@@quiz x13 type=debug lesson=s18-m04-l04
Since the last release, the input costs are four times as high, with the same number of calls and tokens. The new system prompt begins with "Today is 14 December, 09:32:07". What's the matter?

@@options
- The date contains too many digits
- The provider has raised its prices
+ The beginning is different every second, so nothing comes from the cache any more
- The model is thinking about the time
@@explain
Caches compare from the beginning. Move changing things to the end.

@@quiz x14 type=predict lesson=s18-m04-l04
```python
from statistics import median
mondays = [100, 102, 98, 900, 101]
print(median(mondays), sum(mondays) / 5)
```

@@options
- `98 260.2`
+ `101 260.2`
- `101 100.25`
- `900 260.2`
@@explain
The accident with 900 shifts the average by a factor of 2.6, the median hardly at all.

@@quiz x15 type=mc lesson=s18-m04-l05
Which finding do you check **first** if a feature drifts strongly?

@@options
- Whether the model has to be retrained
- Whether the customers have changed
+ Whether a field or a pipeline is broken
- Whether the season has changed
@@explain
It's the most frequent cause and the quickest to repair. Training again would teach the mistake to the model.

@@quiz x16 type=scenario lesson=s18-m04-l05
The overall rate falls by 6 points. Your calculation: mixture −5.8, within the groups −0.2. A colleague wants to go back to the previous version. What do you say?

@@options
- Yes, immediately
- Yes, but only for half
- The calculation must be wrong
+ That won't help: the groups are as good as before, only the difficult one has become larger; it needs to be improved
@@explain
The old version would get the same difficult mixture.

@@quiz x17 type=predict lesson=s18-m04-l05
```python
from math import log
part = lambda a, b: (b - a) * log(b / a)
print(part(.2, .4) > 0, part(.4, .2) > 0, part(.3, .3))
```

@@options
+ `True True 0.0`
- `True False 0.0`
- `False True 1.0`
- `True True 1.0`
@@explain
Growing and shrinking groups both contribute positively to the PSI. They can't cancel each other out.

@@quiz x18 type=mc lesson=s18-m04-l06
Which statement about a fresh week is honest?

@@options
- "The success rate is 97%"
+ "Of the 31% of results known so far, 97% were right, as of 14 December"
- "No complaints, so 100%"
- "There's nothing to say about it"
@@explain
Share known, as-of date, and value. All three belong together.

@@quiz x19 type=debug lesson=s18-m04-l06
A report on October calculated today shows different numbers from the same report calculated in November. Nobody has changed the code. What's the most likely reason?

@@options
- The model has changed
- Somebody deleted October
+ Labels arrived or were corrected in the meantime, and the report has no as-of date
- Rounding
@@explain
With "known up to", both reports can be repeated, and both are right for their date.

@@quiz x20 type=scenario lesson=s18-m04-l06
Your classifier's average confidence is stable at 90%. You have hardly any labels. How do you find out cheaply whether it's still true?

@@options
- Wait for a year
- Ask the classifier again
- Raise the confidence limit
+ Have a small random sample judged by people every week
@@explain
With concept drift, confidence stays high. Only fresh truth shows it, and a random sample is enough for an estimate.

@@quiz x21 type=mc lesson=s18-m04-l02
What belongs on the first page of a dashboard?

@@options
- All the metrics available
+ A few symptoms for users, with a target line and the moments of the releases
- The logs of the last hour
- The names of the servers
@@explain
"Are the users all right?" is answered at the top. The causes come below that.

@@exercise c1 level=challenge lesson=s18-m04-l01 title="A sample that stays honest"
Write two functions.

`shares(classes, room)`: how large a share of each class of traces should be stored? `classes`: dict name → `(number of traces, spans per trace, always)`. `room`: how many spans may be stored in total.
- Classes with `always=True` are kept completely (share 1). If they alone need more than `room`: all of them get the same share `room / their need`, all others 0.
- The remaining room is divided so that every other class keeps **the same number `k` of traces**, but at most as many as it has: `min(number, k)`. `k` is as large as possible (it doesn't have to be whole). If everything fits, all shares are 1.
- Return: dict name → share as a `Fraction` (classes with 0 traces: 1).

`summary(kept, by, least)`: `kept` is a list of dicts `{"weight", "error": bool, "ms", "labels": {…}}`. For each value of the label `by` (missing: `"?"`), a dict:
- `requests`: sum of the weights; `error_rate`: weighted share
- `p95`: the smallest `ms` of a stored trace at which the sum of the weights of all with `<= ms` reaches at least 95% of the total
- `effective`: `(Σ w)² / Σ w²`; `enough`: `effective >= least`

@@starter
from fractions import Fraction

def shares(classes, room):
    pass

def summary(kept, by, least):
    pass

@@check
from fractions import Fraction as F
C = {"error": (10, 5, True), "slow": (20, 10, False), "health": (10_000, 1, False), "rest": (1000, 4, False), "none": (0, 3, False)}
assert shares(C, 550) == {"error": 1, "slow": 1, "health": F(60, 10_000), "rest": F(60, 1000), "none": 1}, shares(C, 550)
assert shares(C, 125) == {"error": 1, "slow": F(1, 4), "health": F(5, 10_000), "rest": F(5, 1000), "none": 1} and shares(C, 50) == {"error": 1, "slow": 0, "health": 0, "rest": 0, "none": 1}
assert shares(C, 20) == {"error": F(2, 5), "slow": 0, "health": 0, "rest": 0, "none": 1} and set(shares(C, 10 ** 6).values()) == {1} and shares({}, 5) == {} and all(isinstance(v, F) for v in shares(C, 125).values())
K = lambda w, e, ms, **l: {"weight": w, "error": e, "ms": ms, "labels": l}
r = summary([K(1, True, 900, v="a"), K(20, False, 100, v="a"), K(20, False, 300, v="a"), K(1, True, 5000, v="a"), K(4, False, 7)], "v", 3)
assert r["a"] == {"requests": 42, "error_rate": 2 / 42, "p95": 300, "effective": 42 ** 2 / 802, "enough": False} and r["?"] == {"requests": 4, "error_rate": 0, "p95": 7, "effective": 1, "enough": False}
assert summary([K(1, False, i) for i in range(1, 21)], "x", 20)["?"]["p95"] == 19 and summary([K(1, False, i) for i in range(1, 21)], "x", 20)["?"]["enough"] is True and summary([], "x", 1) == {}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m04-l04 title="What happened that night?"
Write `incident(calls, usual, factor)`. `calls`: list of dicts `{"hour", "who", "run", "tokens", "price"}` (costs = tokens × price, whole numbers). `usual`: dict who → usual costs per hour.

1. For each `who` in `usual`: an hour is **hot** if its costs are `> factor · usual`. An incident is a sequence of at least **two** successive hot hours. For each `who`, look at the one with the largest `excess` (if equal, the earliest), with `excess` = costs in this period − usual costs · number of hours.
2. Overall, choose the `who` with the largest excess (if equal, alphabetical). None: return `None`.
3. For the one chosen, compare its calls **in** the incident with those in all hours **before** it (hours `<` beginning): three figures each as a `Fraction`: `calls per run` (calls / different runs), `tokens per call`, `price per token` (costs / tokens). And `runs per hour` (different runs in the period / length of the period; beforehand: length = beginning − first hour of this `who` in `calls`). `cause` is the name of the figure with the largest ratio in / before; if equal, the first in the order `"runs per hour"`, `"calls per run"`, `"tokens per call"`, `"price per token"`. Without calls beforehand: `cause` = `"new"`.
4. `runs`: the smallest number of runs that together cause at least half of the costs in the incident, as a list, most expensive first (if equal, by name).

Return: `{"who", "from", "to" (last hot hour), "excess", "cause", "ratio" (Fraction or None), "runs"}`.

@@starter
from fractions import Fraction

def incident(calls, usual, factor):
    pass

@@check
from fractions import Fraction as F
K = lambda h, who, run, tokens, price=1, n=1: [{"hour": h, "who": who, "run": run, "tokens": tokens, "price": price}] * n
quiet = sum((K(h, "acme", f"a{h}{i}", 10, n=2) for h in range(5) for i in range(2)), []) + sum((K(h, "bolt", f"b{h}", 10) for h in range(9)), [])
loop = quiet + K(5, "acme", "a50", 10, n=30) + K(6, "acme", "a50", 10, n=40) + K(6, "acme", "a61", 10, n=2) + K(7, "acme", "a7", 10) + K(8, "acme", "a8", 500)
r = incident(loop, {"acme": 40, "bolt": 10}, 3); assert r == {"who": "acme", "from": 5, "to": 6, "excess": 640, "cause": "calls per run", "ratio": F(18), "runs": ["a50"]}, r
length = quiet + K(9, "bolt", "x", 90) + K(10, "bolt", "y", 90) + K(11, "bolt", "z", 80); r = incident(length, {"acme": 40, "bolt": 10}, 3); assert r == {"who": "bolt", "from": 9, "to": 11, "excess": 230, "cause": "tokens per call", "ratio": F(260, 30), "runs": ["x", "y"]}, r
crowd = quiet + sum((K(h, "bolt", f"n{h}{i}", 10, 1 + (i == 0)) for h in (9, 10) for i in range(6)), []); r = incident(crowd, {"bolt": 10}, 3); assert r["cause"] == "runs per hour" and r["ratio"] == 6 and r["excess"] == 120 and r["runs"] == ["n100", "n90", "n101", "n102", "n103"], r
r = incident(K(3, "new", "r", 50) + K(4, "new", "r", 60) + K(9, "new", "s", 45, 1) + K(10, "new", "s", 65), {"new": 1}, 2); assert (r["from"], r["cause"], r["ratio"], r["excess"]) == (3, "new", None, 108)
assert incident(quiet + K(20, "bolt", "one", 999), {"acme": 40, "bolt": 10}, 3) is None and incident([], {"a": 1}, 2) is None
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m04-l06 title="Two versions of different ages"
Version 8 has been running for two weeks, version 7 for a year. Cases of damage are reported with a delay. Write `fair(uses, reports, a, b, now, least)`, which compares both at the **same age**.

- `uses`: list `(id, time, version)`; `reports`: list `(id, time)` (several per ID possible: the earliest counts; unknown IDs and reports after `now` are ignored). Uses after `now` don't count.
- The **age** of a use is `now − time`. Look for the largest age `x` (whole number from 0) at which **both** versions have at least `least` uses with an age `>= x`. None: return `None`.
- Compare only uses with an age `>= x`. A use counts as damage if its earliest report came at the latest `x` after the use (`report − time <= x`).
- Return a dict: `age`: x; for each of the two versions under its name `(n, k)`: number, number with damage; `z` = `(k_b/n_b − k_a/n_a) / sqrt(p(1−p)(1/n_a + 1/n_b))` with the joint `p` (0.0 if p is 0 or 1); `verdict`: `"b worse"` if z ≥ 2, `"b better"` if z ≤ −2, otherwise `"open"`.
- Additionally `naive`: `(rate a, rate b)`: all uses, all reports known up to now, without considering the age. (As it's often done.)

@@starter
from math import sqrt

def fair(uses, reports, a, b, now, least):
    pass

@@check
U = [(i, i % 50, 7) for i in range(200)] + [(1000 + i, 90 + i % 10, 8) for i in range(100)]
R = [(i, i % 50 + (3 if i % 2 else 40)) for i in range(0, 40)] + [(1000 + i, 90 + i % 10 + 2) for i in range(30)] + [(1000, 99), (5, 90), (9999, 1), (1050, 101), (1051, 500)]
r = fair(U, R, 7, 8, 100, 50); assert (r["age"], r[7], r[8], r["verdict"]) == (6, (200, 20), (50, 15), "b worse"), r
assert abs(r["z"] - (.3 - .1) / (.14 * .86 * (1 / 200 + 1 / 50)) ** .5) < 1e-12 and r["naive"] == (.2, .27)
r = fair(U, R, 7, 8, 100, 100); assert r["age"] == 1 and r[7] == (200, 0) and r[8] == (100, 0) and r["z"] == 0.0 and r["verdict"] == "open"
assert fair(U, R, 7, 8, 100, 101) is None and fair(U, R, 7, 9, 100, 1) is None and fair([(1, 0, "x"), (2, 0, "y"), (3, 9, "y")], [(2, 4)], "x", "y", 5, 1) == {"age": 5, "x": (1, 0), "y": (1, 1), "z": (1 / (.25 * 2) ** .5), "verdict": "open", "naive": (0, 1)}
print("✓ Challenge 3 passed")
