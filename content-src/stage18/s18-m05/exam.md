@@meta
id: s18-m05-exam
title: "Changes Without Fear Exam"

@@section intro
This exam checks whether you can check a change automatically, deliver it safely, decide on it honestly, learn from its errors, and keep a system that trains itself under control.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s18-m05-l01
Two jobs in a workflow don't have a `needs`. What does that mean?

@@options
- They run one after the other, in the order of the file
+ They run in parallel, each on a computer of its own
- They share their files
- Only the first one runs
@@explain
Whoever wants to pass something on needs `needs` and an artifact.

@@quiz x2 type=predict lesson=s18-m05-l01
```python
checks = {"lint": (1, .1), "eval": (20, .4), "unit": (3, .1)}      # minutes, share stopped
print(sorted(checks, key=lambda c: checks[c][0] / checks[c][1]))
```

@@options
- `['lint', 'eval', 'unit']`
- `['eval', 'unit', 'lint']`
+ `['lint', 'unit', 'eval']`
- `['unit', 'lint', 'eval']`
@@explain
10, 50 and 30 minutes per change stopped. The evaluation stops the most, but it's expensive.

@@quiz x3 type=debug lesson=s18-m05-l01
A workflow contains: `run: echo "Title: ${{ github.event.pull_request.title }}"`. What's the danger?

@@options
- The title may be too long
- `echo` isn't permitted in CI
- The title is personal data
+ The title is inserted into the command before it runs; a stranger can write commands in it
@@explain
Pass it on through an environment variable, then it's only text.

@@quiz x4 type=scenario lesson=s18-m05-l01
The rule "for changes in `docs/`, no tests run" has saved a lot of time. Then somebody moves a prompt to `docs/examples/`, and the application uses it. How do you notice a mistake there anyway?

@@options
+ Everything runs at night and on `main`, regardless of the paths
- Not at all
- Forbid folders with that name
- By reading every change twice
@@explain
Rules for skipping save time, but need a net.

@@quiz x5 type=mc lesson=s18-m05-l02
What's the advantage of delivering by digest instead of by tag?

@@options
- Digests are easier to remember
- The image becomes smaller
- It starts faster
+ A digest means exactly these contents; a tag can be moved
@@explain
Then what's running is provably what was tested.

@@quiz x6 type=predict lesson=s18-m05-l02
```python
p = 0.02                                  # the new version fails in 2% of the cases
for n in (50, 200):
    print(round((1 - p) ** n, 2), end=" ")
```

@@options
- `0.98 0.98`
+ `0.36 0.02`
- `0.02 0.36`
- `0.64 0.98`
@@explain
With 50 requests, there's no error at all in more than a third of all attempts. Only the number of requests makes a canary meaningful.

@@quiz x7 type=scenario lesson=s18-m05-l02
A cloud accepts identity cards (OIDC) from GitHub Actions for delivery. The condition says only: "the issuer is GitHub". What follows?

@@options
- That's sufficient, the card is signed
- Only your colleagues can deliver
+ A workflow in any repository can get access; repository, branch and environment have to be checked too
- The card is valid for ever
@@explain
A real card alone isn't enough. It has to be the right person's.

@@quiz x8 type=debug lesson=s18-m05-l02
Each environment gets its own image: `docker build --build-arg ENV=production`. Staging was fine, production crashes. What do you change?

@@options
- Test staging for longer
+ Build one image and hand over the settings from outside when it starts
- Build production first
- Use a larger computer
@@explain
What was tested was a different image from the one delivered.

@@quiz x9 type=mc lesson=s18-m05-l03
Which question does a gate "not worse than a margin" ask?

@@options
- Is the new version significantly better?
- Is the average higher?
+ Can we rule out that it's worse by more than the margin?
- Do all the cases pass?
@@explain
So the burden of proof lies with the change. With few cases, it can't be ruled out: "not clear yet".

@@quiz x10 type=predict lesson=s18-m05-l03
```python
low, high, margin = -0.03, 0.01, 0.02
print("pass" if low > -margin else "fail" if high < -margin else "not clear yet")
```

@@options
- `pass`
- `fail`
- `margin`
+ `not clear yet`
@@explain
−3 points are still possible, but so is +1. More cases, or a person.

@@quiz x11 type=debug lesson=s18-m05-l03
In the gate, "not clear yet" is implemented with `pytest.skip()`. The pipeline is green every time. Why?

@@options
+ Skipped tests don't change the exit code: pytest returns 0
- `skip` deletes the test
- The cases are too easy
- pytest doesn't know any gates
@@explain
Then the third result has to be reported separately, or it has to stop the pipeline.

@@quiz x12 type=scenario lesson=s18-m05-l03
Eight releases in a row have passed, each "0.8 points worse, within the margin of 1". What do you notice after half a year, and how do you prevent it?

@@options
- Nothing, all of them passed
- The margin has to be larger
- The judge has become tired
+ Together, that's more than 6 points; additionally compare with a fixed old release regularly
@@explain
A comparison only with the predecessor doesn't notice slow decline.

@@quiz x13 type=mc lesson=s18-m05-l03
What does valid evidence for a delivery have to be tied to?

@@options
- The person who started it
+ The ID of the release, the release it was compared with, and the version of the cases
- The day of the week
- The name of the branch
@@explain
Otherwise a green result can be used for something that was never tested.

@@quiz x14 type=mc lesson=s18-m05-l04
Where do you put a test for an error whose cause was in the search?

@@options
- Only in a test of the whole application
- In the prompt
+ In a test of the search, plus at most one for the whole
- In the load test
@@explain
The lowest level at which it shows is the fastest and most stable.

@@quiz x15 type=debug lesson=s18-m05-l04
A new test case for a mistake was green immediately, on the old release too. The author writes: "Fine, it's already repaired." What's more likely?

@@options
- The mistake repaired itself
+ The case doesn't trigger the mistake; something is missing in it, such as the frozen passages
- The test is too strict
- The old release was the new one
@@explain
First red, then repair, then green.

@@quiz x16 type=scenario lesson=s18-m05-l04
80 complaints in one week turn out to have three causes. How many new cases do you add?

@@options
- 80
- One with all the texts
- None, they're repaired anyway
+ A few per cause, including variants that aren't looked at during the repair
@@explain
Otherwise this one week outweighs everything else, and the suite becomes slow.

@@quiz x17 type=predict lesson=s18-m05-l04
```python
results = {"r7": [True, False], "r8": [False, False], "r9": [True, True]}
print([r for r, x in results.items() if len(set(x)) > 1], [r for r, x in results.items() if not any(x)])
```

@@options
+ `['r7'] ['r8']`
- `['r8'] ['r7']`
- `['r7'] ['r7', 'r8']`
- `[] ['r8']`
@@explain
Both results on the same release: unstable. Red both times: a real mistake in r8.

@@quiz x18 type=mc lesson=s18-m05-l05
What's a feedback loop in a system that trains itself?

@@options
- A repetition after a crash
- Feedback from users
+ The model influences which data arise, and learns from these
- A circle in the pipeline's graph
@@explain
A filter that rejects something never learns that it was wrong.

@@quiz x19 type=scenario lesson=s18-m05-l05
The success rate falls by 5 points. The cause: since Monday, the search has been supplying only the first of six passages. The automatic retraining starts. What should have prevented it?

@@options
- A larger model
+ A check of the inputs before the training, which stops it if the data aren't healthy
- More labels
- A shorter waiting time
@@explain
The search has to be repaired. A model that has learned to manage with one passage is worse afterwards.

@@quiz x20 type=predict lesson=s18-m05-l05
```python
people, own, allowed = 60, 90, .25         # own labels: at most a quarter of the total
m = int(allowed * people / (1 - allowed))
print(m, m / (people + m))
```

@@options
- `22 0.268`
- `15 0.2`
+ `20 0.25`
- `90 0.6`
@@explain
20 of 80 are a quarter. Not a quarter of the 60.

@@quiz x21 type=mc lesson=s18-m05-l05
Which step is the last one you'd automate completely?

@@options
- Collecting data
- Evaluating
- Building the image
+ Approving a release if errors are expensive or can hardly be undone
@@explain
Level 2: the machine prepares everything, with evidence, and a person says yes.

@@exercise c1 level=challenge lesson=s18-m05-l02 title="Is this plan safe?"
A release changes code and database in several steps. Write `check_plan(versions, schema, start, plan)`.

- `versions`: dict name → `{"needs": set of columns, "fills": set of columns}`. `schema`: dict column → `"optional"` or `"required"`. `start`: the version running at the beginning.
- A version **works** with a schema if all columns in `needs` and `fills` exist, and if it fills all the `"required"` columns.
- A column is **full** if there's a value in every row. At the beginning, the required ones are full, and those that `start` fills.
- Steps:
  - `("deploy", name)`: for a while the old and the new version run at the same time, then only the new one. The new one has to work with the current schema (otherwise `"<name> breaks"`). Afterwards, all optional columns that it doesn't fill are no longer full. The old one is now the **previous** version.
  - `("add", column, kind)`: a new, empty column. If `kind` is `"required"`: error `"not filled"`.
  - `("backfill", column)`: fills the old rows. Afterwards the column is full, if the version running fills it (otherwise it isn't, since new gaps arise all the time).
  - `("require", column)`: turns it into `"required"`; if it isn't full: error `"not filled"`.
  - `("drop", column)`.
  - `backfill`, `require`, `drop` for a column that doesn't exist: error `"unknown column"`.
- After every step that changed the schema, the running version has to work: otherwise the error `"<name> breaks"`.
- At the first error: stop. Return a dict: `ok`, `step` (index of the wrong step or `None`), `reason` (or `None`), `no_way_back`: list of the indexes of all steps carried out without an error after which the **previous** version wouldn't work with the schema (without a previous one: doesn't count).
- `schema` and `versions` remain unchanged.

@@starter
def check_plan(versions, schema, start, plan):
    pass

@@check
V = {"v1": {"needs": {"text"}, "fills": {"text"}}, "v2": {"needs": {"text"}, "fills": {"text", "parts"}}, "v3": {"needs": {"parts"}, "fills": {"text", "parts"}}, "v4": {"needs": {"parts"}, "fills": {"parts"}}}
S0 = {"id": "optional", "text": "required"}; f = lambda *p, start="v1", s=S0: check_plan(V, s, start, list(p)); add, d = ("add", "parts", "optional"), lambda v: ("deploy", v)
good = [add, d("v2"), ("backfill", "parts"), d("v3"), ("require", "parts"), ("drop", "id")]; assert f(*good) == {"ok": True, "step": None, "reason": None, "no_way_back": []}
assert f(d("v2")) == {"ok": False, "step": 0, "reason": "v2 breaks", "no_way_back": []} and f(add, d("v2"), ("require", "parts"))["reason"] == "not filled" and f(add, ("backfill", "parts"), d("v2"), ("require", "parts"))["step"] == 3 and f(("add", "x", "required"))["reason"] == "not filled"
assert f(*good[:3], ("require", "parts")) == {"ok": True, "step": None, "reason": None, "no_way_back": [3]} and f(*good, d("v4"))["reason"] == "v4 breaks" and f(("drop", "text")) == {"ok": False, "step": 0, "reason": "v1 breaks", "no_way_back": []}
r = f(add, d("v2"), ("backfill", "parts"), d("v1"), ("require", "parts")); assert r["step"] == 4 and r["reason"] == "not filled" and S0 == {"id": "optional", "text": "required"}
s = {"text": "optional", "parts": "required"}; r = f(d("v4"), ("drop", "text"), ("drop", "nope"), start="v3", s=s); assert r == {"ok": False, "step": 2, "reason": "unknown column", "no_way_back": [1]} and f()["ok"] is True
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m05-l03 title="A gate that saves money"
Write `staged_gate(must, groups, run, looks, batch, budget)`.

- `run(case)` → `(old, new)`, each a number from 0 to 1. Every call costs 1; at most `budget` in total.
- **First the mandatory cases** (`must`, list) in their order: `new` has to be 1. At the first failure, stop: decision `"fail"`, reason `"must <case>"`. If the budget runs out before that: `"not clear yet"`, reason `"budget"`.
- **Then rounds.** `groups`: dict name → `{"cases": [...], "margin": m}`. All groups are **open** at first. `looks` is a list of z-values: in round `i`, `looks[i]` applies (large at first, so that repeated looking doesn't cause false decisions). After the last look, it's over.
  - A round takes the next `batch` cases (or what's left) from each open group, in alphabetical order of the groups. A round only begins if the budget is enough for **all** these cases and if there's at least one case.
  - Then for each open group, calculate over **all its results so far**: `d = new − old`, mean `m`, `s = sqrt(Σ(d−m)²/(n−1)/n)` (with fewer than 2 values, it remains open), `low = m − z·s`, `high = m + z·s`. `low > −margin`: the group has passed and is closed. `high < −margin`: failed.
  - If at least one group has failed in this round: decision `"fail"`, reason `"group <name>"` (the alphabetically first).
  - If all have passed: `"pass"`, reason `None`.
- Otherwise at the end: `"not clear yet"`, reason `"groups <a>, <b>"` with the open groups, alphabetically.
- Return `(decision, reason, calls)`.

@@starter
from math import sqrt

def staged_gate(must, groups, run, looks, batch, budget):
    pass

@@check
def world(table):
    seen = []
    def run(c): seen.append(c); return table[c]
    return run, seen
T = {**{f"e{i}": (1, 1) for i in range(100)}, **{f"p{i}": ((1, 0) if i % 2 else (1, 1)) for i in range(100)}, **{f"u{i}": ((1, 0) if i % 10 == 3 else (0, 1) if i % 10 == 6 else (1, 1)) for i in range(100)}, "m1": (0, 1), "m2": (1, .9)}
G = lambda **k: {n: {"cases": [f"{n}{i}" for i in range(c)], "margin": m} for n, (c, m) in k.items()}
run, seen = world(T); assert staged_gate(["m1", "m2", "e1"], G(e=(9, .1)), run, [3], 5, 99) == ("fail", "must m2", 2) and seen == ["m1", "m2"] and staged_gate(["m1", "e1"], {}, run, [3], 5, 1) == ("not clear yet", "budget", 1)
run, seen = world(T); assert staged_gate(["m1"], G(e=(100, .02), u=(100, .2)), run, [3, 2.5, 2], 20, 500) == ("pass", None, 61) and seen[1:3] == ["e0", "e1"] and seen[21] == "u0" and seen[41] == "u20" and len(seen) == 61, len(seen)
run, seen = world(T); assert staged_gate([], G(p=(100, .05), u=(100, .02)), run, [3, 2.5], 20, 500) == ("fail", "group p", 40)
run, seen = world(T); assert staged_gate([], G(e=(1, .1), u=(30, .02)), run, [3, 2.5, 2, 2], 20, 500) == ("not clear yet", "groups e, u", 31) and staged_gate([], G(u=(100, .02)), world(T)[0], [2] * 9, 20, 59) == ("not clear yet", "groups u", 40) and staged_gate([], {}, run, [2], 5, 5) == ("pass", None, 0)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m05-l05 title="How much of it is a mirror?"
Labels come from people or from models that were themselves trained on labels. Write `mirror(datasets, models, fade, tests)`.

- `datasets`: dict name → list of the sources of its labels: `"person"` or the name of a model. `models`: dict model → name of the data set on which it was trained, or `None` (bought in, origin unknown).
- `human` per data set: the mean over its labels, as a `Fraction`: a label from a person counts 1, one from a model `fade · human(its training data)`; with `None`: 0. An empty data set: 0.
- `generation` per data set: 0 if all the labels come from people (or it's empty). Otherwise 1 + the largest `generation` of the training data of the models involved (`None` counts as 0).
- `tests`: list of `(model, data set)`: with this data set, the model was tested. The test is **worthless** if the data set contains a label from a model that's related to the one tested: the model itself, one from which it learned directly or indirectly, or one that learned from it directly or indirectly. Also worthless: the test set is one of the data sets on which the model or one of those from which it learned was trained.
- Return `{"human": {…}, "generation": {…}, "worthless": [the pairs from tests, in this order]}`. A circle (a data set depends on itself): `ValueError`.

@@starter
from fractions import Fraction

def mirror(datasets, models, fade, tests):
    pass

@@check
from fractions import Fraction as F
D = {"d0": ["person"] * 4, "d1": ["person"] * 2 + ["m0"] * 2, "d2": ["m1", "m1", "m1", "person"], "d3": ["bought"], "empty": [], "t1": ["person", "m0"], "t2": ["person"], "t3": ["m2", "person"], "t4": ["bought", "person"], "t5": ["m9"]}
M = {"m0": "d0", "m1": "d1", "m2": "d2", "bought": None, "m9": "d0"}
r = mirror(D, M, F(1, 2), [("m1", "t1"), ("m1", "t2"), ("m0", "t3"), ("m1", "t4"), ("m2", "d0"), ("m9", "t1"), ("m0", "t5"), ("m0", "d1"), ("bought", "t4"), ("m9", "d1"), ("m2", "d2")])
assert r["human"] == {"d0": 1, "d1": F(3, 4), "d2": F(17, 32), "d3": 0, "empty": 0, "t1": F(3, 4), "t2": 1, "t3": F(81, 128), "t4": F(1, 2), "t5": F(1, 2)}, r["human"]
assert r["generation"] == {"d0": 0, "d1": 1, "d2": 2, "d3": 1, "empty": 0, "t1": 1, "t2": 0, "t3": 3, "t4": 1, "t5": 1} and r["worthless"] == [("m1", "t1"), ("m0", "t3"), ("m2", "d0"), ("m0", "d1"), ("bought", "t4"), ("m2", "d2")], r["worthless"]
assert mirror({}, {}, F(1), []) == {"human": {}, "generation": {}, "worthless": []} and all(isinstance(v, F) for v in r["human"].values())
for d, m in (({"a": ["x"]}, {"x": "a"}), ({"a": ["x"], "b": ["y"]}, {"x": "b", "y": "a"})):
    try: mirror(d, m, F(1), []); raise AssertionError("must raise")
    except ValueError: pass
print("✓ Challenge 3 passed")
