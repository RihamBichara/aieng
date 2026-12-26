@@meta
id: s18-m01-exam
title: "Runs You Can Trust Exam"

@@section intro
This exam checks whether you can plan the life of a model or a prompt, keep training and use alike, and record, compare and pack runs so that somebody else can rely on them.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s18-m01-l01
Why does an AI system need attention even if nobody changes it?

@@options
- Its files wear out
+ The world it was built for changes: topics, documents, users, the provider's model
- Its licence runs out every month
- Python gets slower
@@explain
The code stays the same, but the questions don't.

@@quiz x2 type=scenario lesson=s18-m01-l01
A classifier has been running for three years. Nobody knows who built it, or whether anyone still uses it. What was missing?

@@options
- A larger test set
- A newer graphics card
- A second classifier
+ An owner, and a date on which somebody checks whether it's still needed
@@explain
`owner` and `review_by` on the model card cost two lines.

@@quiz x3 type=predict lesson=s18-m01-l01
```python
needs = {"clean": {"data"}, "train": {"clean"}, "evaluate": {"train", "cases"}}
changed = {"cases"}
for step, parts in needs.items():
    if parts & changed: changed.add(step)
print(sorted(changed))
```

@@options
+ `['cases', 'evaluate']`
- `['cases', 'clean', 'evaluate', 'train']`
- `['evaluate']`
- `['cases']`
@@explain
New test cases don't require new training, only a new evaluation.

@@quiz x4 type=mc lesson=s18-m01-l01
Which pair of measures describes how **safely** a team delivers?

@@options
- Number of releases and lead time
- Number of commits and lines of code
+ Share of releases with damage, and time until it's repaired
- Costs and number of people
@@explain
The other two measures of the four, frequency and lead time, are about speed.

@@quiz x5 type=mc lesson=s18-m01-l02
What's training/serving skew?

@@options
- A model that's too large for the server
+ The same feature has different values in training and in use
- A test set that's too small
- A learning rate that's too high
@@explain
Two calculations with the same name. The model gets numbers it has never seen.

@@quiz x6 type=predict lesson=s18-m01-l02
```python
rows = [(2, 2, "A"), (6, 11, "B"), (9, 9, "C")]   # event day, created day, value
print([max(r for r in rows if r[0] <= t and r[1] <= t)[2] for t in (7, 9, 12)])
```

@@options
- `['B', 'C', 'C']`
- `['A', 'B', 'B']`
- `['B', 'B', 'C']`
+ `['A', 'C', 'C']`
@@explain
B only became known on day 11, and by then, C was already newer as an event.

@@quiz x7 type=scenario lesson=s18-m01-l02
At night, the job that updates the online features has failed. The service goes on and uses yesterday's values. What should have been built in?

@@options
+ An age limit: values that are too old are reported and treated as unknown
- A second model
- A larger online store
- Rounding of the values
@@explain
Old values look like good ones. Only their time gives them away.

@@quiz x8 type=debug lesson=s18-m01-l02
If a customer has no entry, the service sends the value 0 for "complaints". In training, missing values were left empty. What's the consequence?

@@options
- An error message
- None, 0 and empty are the same
+ The model takes unknown customers for especially satisfied ones
- The training gets slower
@@explain
"Unknown" and "none" are different statements.

@@quiz x9 type=mc lesson=s18-m01-l03
Which fact about a run is most often missing when somebody can't repeat it?

@@options
- The name of the run
- The learning rate
- The end time
+ Something taken for granted, such as uncommitted changes or a default setting
@@explain
What was considered important was written down. That's why a program should write the record.

@@quiz x10 type=scenario lesson=s18-m01-l03
A run crashed after six hours. The log is a JSONL file, and its last line is torn off. What do you do?

@@options
- Throw the file away
+ Skip the last line; everything before it is valid
- Type in the last line by hand
- Start the file again with the same name
@@explain
That's why each event has a line of its own.

@@quiz x11 type=mc lesson=s18-m01-l03
Your record contains `data: data/train.csv`. What's better?

@@options
- The absolute path
- The size of the file
+ A fingerprint of the content, or a version number that points to one
- The date on which it was opened
@@explain
Tomorrow, something else can be stored at the same path.

@@quiz x12 type=debug lesson=s18-m01-l03
Two runs differ in the learning rate. Looking closer, the version of the tokenizer library was different as well. What does the comparison say about the learning rate?

@@options
- Everything, the library doesn't matter
- That the smaller one is better
- That the library is wrong
+ Nothing certain, since there are two possible causes
@@explain
The comparison is confounded. Repeat one of the two under the same conditions.

@@quiz x13 type=mc lesson=s18-m01-l04
What do you measure first in a new project with experiments?

@@options
+ How much the result of the same configuration fluctuates
- Which optimiser is the best
- How large the model may be
- Which seed is the best
@@explain
Without the noise floor, you don't know which differences mean anything.

@@quiz x14 type=predict lesson=s18-m01-l04
```python
m, out = 0.0, []
for n, x in enumerate([8.0, 4.0], 1):
    m = 0.5 * m + 0.5 * x
    out.append(round(m / (1 - 0.5 ** n), 2))
print(out)
```

@@options
- `[4.0, 4.0]`
- `[8.0, 6.0]`
+ `[8.0, 5.33]`
- `[8.0, 4.0]`
@@explain
m = 4, corrected 8; then m = 4, divided by 0.75: 5.33.

@@quiz x15 type=scenario lesson=s18-m01-l04
Runs with rank 16 are better on average. But they were nearly all made with the better data set. How do you find the effect of the rank?

@@options
- Take the average anyway
- Take the best run with rank 16
- Leave out rank 8
+ Compare only runs that agree in everything else, and average these differences
@@explain
Matched pairs take the influence of the data out of the comparison.

@@quiz x16 type=mc lesson=s18-m01-l05
What does MLflow do if you log `lr` first as 0.1 and then as 0.2 in the same run?

@@options
- It keeps the last value
+ It refuses with an error
- It stores both
- It starts a new run
@@explain
Parameters are fixed. Another value means another run.

@@quiz x17 type=debug lesson=s18-m01-l05
In the overview, a run has `loss = NaN`, although its curve was good for hours. How does that come about?

@@options
- The database is damaged
- NaN means "very good"
+ The overview shows the last value, and at the end, training exploded
- The metric was logged as a parameter
@@explain
Log the best value and its step separately.

@@quiz x18 type=mc lesson=s18-m01-l05
What are parent and child runs good for?

@@options
- To save storage
- So that children inherit the model
- To delete runs faster
+ To show a search with many settings as one line, with the single attempts below it
@@explain
The parent describes the question, the children the attempts.

@@quiz x19 type=mc lesson=s18-m01-l06
What does the signature of a model describe?

@@options
+ Names, types and necessity of the inputs, and the type of the output
- Who signed the model
- The number of layers
- The licence
@@explain
It's the contract with everyone who uses the model.

@@quiz x20 type=scenario lesson=s18-m01-l06
In operation, `age` arrives as the whole number 31, and the strict check refuses it, because the signature says `double`. What's the cleanest solution?

@@options
- Switch off the check
- Round the ages in training
+ Convert to floating point on purpose before calling, or choose the types in the signature deliberately
- Remove the column
@@explain
The check is strict because large whole numbers would lose digits. With ages, the conversion is harmless, but it should be a decision.

@@quiz x21 type=mc lesson=s18-m01-l06
Which file could run foreign code when it's loaded?

@@options
- weights.safetensors
- signature.json
- table.csv
+ model.pkl
@@explain
Pickle is a small programming language. Check origin and fingerprint before loading.

@@exercise c1 level=challenge lesson=s18-m01-l02 title="A training table without a view of the future"
Write `training_table(decisions, features, outcomes, horizon, now)`.

- `decisions`: list of `(key, t)`. `features`: dict name → `(rows, max_age)`, rows as tuples `(event, created, key, value)`. `outcomes`: list of `(key, time)`: when something happened (for example a cancellation).
- **Feature value:** the row of this key with `event ≤ t` and `created ≤ t`, latest event (then latest creation); if `t − event > max_age` (`max_age` can be `None`) or there's no row: `None`.
- **Label:** 1 if there's an outcome of this key with `t < time ≤ t + horizon`. Otherwise 0, but only if the period is completely over (`t + horizon ≤ now`). Otherwise the label isn't known yet: the decision is left out. (A 1 is known as soon as `time ≤ now`; later outcomes don't exist yet.)
- Decisions of a key which already had an outcome with `time ≤ t` are left out.
- Decisions with `t > now` are left out.

Return `(table, left_out)`: `table`: list of dicts with `key`, `t`, all the features and `label`, in the original order; `left_out`: dict with the counts `"future"`, `"already"`, `"open"` (always all three; checked in this order).

@@starter
def training_table(decisions, features, outcomes, horizon, now):
    pass

@@check
F = {"n": ([(1, 1, "a", 2), (5, 9, "a", 4), (5, 7, "a", 3), (2, 2, "b", 8)], None), "m": ([(4, 4, "a", .5)], 3)}
O = [("a", 20), ("b", 10), ("c", 95)]
T, L = training_table([("a", 6), ("a", 7), ("a", 9), ("a", 15), ("a", 20), ("b", 9), ("b", 11), ("c", 89), ("c", 90), ("c", 101), ("d", 90), ("d", 91), ("a", 3)], F, O, 10, 100)
assert L == {"future": 1, "already": 2, "open": 1}, L
assert [(r["key"], r["t"], r["n"], r["m"], r["label"]) for r in T] == [("a", 6, 2, .5, 0), ("a", 7, 3, .5, 0), ("a", 9, 4, None, 0), ("a", 15, 4, None, 1), ("b", 9, 8, None, 1), ("c", 89, None, None, 1), ("c", 90, None, None, 1), ("d", 90, None, None, 0), ("a", 3, 2, None, 0)], T
T, L = training_table([("a", 10), ("a", 9), ("b", 5)], {}, O, 10, 15); assert T == [{"key": "b", "t": 5, "label": 1}] and L == {"future": 0, "already": 0, "open": 2}
assert training_table([], F, O, 1, 1) == ([], {"future": 0, "already": 0, "open": 0})
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m01-l04 title="The same budget for all"
Runs with different batch sizes and speeds are to be compared fairly. `runs`: list of dicts with `config` (text), `seed`, `price` (per second), `points`: list of `(seconds, examples, value)`, all ascending; larger values are better.

Write `leaderboard(runs, budget, unit)` with `unit` in `"seconds"`, `"examples"`, `"money"` (= seconds · price):

- **Value of a run at the budget:** the best `value` of all points whose consumption is `≤ budget`. A run without a single point up to there is left out. A run that ended before the budget was used up counts with its best value.
- **Per config:** `mean` over the runs that count, `n`, `short`: number of runs whose last point lies below the budget.
- **Order:** higher mean first; if equal, the smaller mean of the `money` at which the best value was reached (the first point with this value); then by name.
- Return a list of dicts `{"config", "mean", "n", "short", "spent"}`, where `spent` is this mean of money. Unknown `unit`: `ValueError`.

@@starter
def leaderboard(runs, budget, unit):
    pass

@@check
from math import isclose
P = lambda c, s, price, *pts: {"config": c, "seed": s, "price": price, "points": list(pts)}
R = [P("big", 0, 2, (10, 640, .5), (20, 1280, .75), (30, 1920, .9)), P("big", 1, 2, (10, 640, .5), (20, 1280, .75)), P("small", 0, 1, (10, 160, .7), (20, 320, .75), (60, 960, .74)), P("late", 0, 1, (100, 10, 1.0))]
r = leaderboard(R, 20, "seconds"); assert [(x["config"], round(x["mean"], 6), x["n"], x["short"], x["spent"]) for x in r] == [("small", .75, 1, 0, 20), ("big", .75, 2, 0, 40)], r
r = leaderboard(R, 25, "money"); assert [(x["config"], round(x["mean"], 6), x["n"], x["short"], x["spent"]) for x in r] == [("small", .75, 1, 0, 20), ("big", .5, 2, 0, 20)], r
r = leaderboard(R, 1500, "examples"); assert [(x["config"], round(x["mean"], 6), x["n"], x["short"]) for x in r] == [("late", 1.0, 1, 1), ("small", .75, 1, 1), ("big", .75, 2, 1)], r
r = leaderboard([P("b", 0, 1, (1, 1, .5), (2, 2, .5)), P("a", 0, 1, (1, 1, .5))], 9, "seconds"); assert [(x["config"], x["spent"], x["short"]) for x in r] == [("a", 1, 1), ("b", 1, 1)] and leaderboard([], 1, "money") == []
try: leaderboard(R, 1, "steps"); raise AssertionError("must raise ValueError")
except ValueError: pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m01-l03 title="Can it be repeated?"
Write `reproduce(record, world, train, tolerance)`. It tries to repeat a run from its record.

`record`: `{"commit", "diff": text or None, "dirty": bool, "data": {name: fingerprint}, "packages": {name: version}, "params": {…}, "seeds": [..], "results": {seed: value}}`. `world` offers what's still there: `{"commits": set, "files": {fingerprint: content}, "packages": {name: version}}`.

1. **Obstacles** are collected (as a sorted list of texts): `"commit"` (doesn't exist any more), `"diff"` (`dirty` is true, but `diff` is `None`), `"data:<name>"` (fingerprint not in `files`), `"package:<name>"` (missing or a different version), `"seeds"` (empty list, or a seed without a result). If there are any: return `{"status": "impossible", "obstacles": […]}`, without calling `train`.
2. Otherwise, call `train(commit, diff, data, params, seed)` for each seed, with `data` = dict name → content, and `params` as a **new copy** each time (`train` may change it).
3. `status`: `"exact"` if all values are equal; `"close"` if every deviation is ≤ `tolerance`; `"same_on_average"` if at least one deviates by more, but the means of all seeds differ by at most `tolerance`; otherwise `"different"`. If the same seed gives another value when called **a second time** (each seed is always called twice), the status is `"unstable"`, whatever the others are.
4. Return `{"status", "worst": largest deviation (0 at "exact"), "obstacles": []}`; for `"unstable"`, `worst` is the largest difference between the two calls.

@@starter
def reproduce(record, world, train, tolerance):
    pass

@@check
from math import isclose
W = {"commits": {"c1"}, "files": {"f1": [1, 2, 3]}, "packages": {"np": "2.4"}}
def rec(**k): return {**{"commit": "c1", "diff": None, "dirty": False, "data": {"train": "f1"}, "packages": {"np": "2.4"}, "params": {"lr": [1]}, "seeds": [0, 1], "results": {0: 6.0, 1: 7.0}}, **k}
log = []
def train(commit, diff, data, params, seed): log.append(seed); params["lr"].append(5) if len(params["lr"]) == 1 else 1 / 0; return float(sum(data["train"]) + seed)
assert reproduce(rec(), W, train, .1) == {"status": "exact", "worst": 0, "obstacles": []} and sorted(log) == [0, 0, 1, 1]; log.clear()
r = reproduce(rec(commit="zz", dirty=True, data={"train": "f1", "test": "f9"}, packages={"np": "2.3", "sk": "1"}, seeds=[0, 7]), W, train, .1); assert r == {"status": "impossible", "obstacles": ["commit", "data:test", "diff", "package:np", "package:sk", "seeds"]} and log == [], r
assert reproduce(rec(seeds=[]), W, train, 1)["obstacles"] == ["seeds"] and reproduce(rec(dirty=True, diff="+x"), W, train, 1)["status"] == "exact"
s = lambda a, b: (lambda r: (r["status"], round(r["worst"], 9)))(reproduce(rec(results={0: a, 1: b}), W, train, .5))
assert s(6.5, 7) == ("close", .5) and s(5, 8.2) == ("same_on_average", 1.2) and s(5, 6.9) == ("different", 1.0)
n = [0]
def shaky(commit, diff, data, params, seed): n[0] += 1; return 6.0 + seed + (n[0] == 2) * .25
assert reproduce(rec(), W, shaky, 5) == {"status": "unstable", "worst": .25, "obstacles": []}
print("✓ Challenge 3 passed")
