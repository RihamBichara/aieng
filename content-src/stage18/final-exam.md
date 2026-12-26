@@meta
id: stage18-final
title: "Stage 18 Final Exam"

@@section intro
This exam covers the whole of Stage 18: runs you can trust, tools for runs and traces, versions of everything, seeing what happens, and changes without fear.

- **Part A:** 40 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s18-m01-l01
What belongs to the life of a model **after** its release?

@@options
- Nothing, the work is done
- Only backups
+ Watching, learning from errors, renewing, and at some point switching it off in an orderly way
- Only training it again
@@explain
Most of a model's life takes place after the release, and its end is part of the plan as well.

@@quiz f2 type=scenario lesson=s18-m01-l02
In training, the feature "orders in the last 30 days" is calculated by a nightly SQL query, in the service by a Python function. After a few weeks, the predictions drift apart. What's the most lasting solution?

@@options
- Retrain more often
+ One single definition of the feature, used for both training and service
- A more tolerant model
- Leave the feature out on Mondays
@@explain
Two implementations of the same idea always drift apart in the end: limits of days, time zones, missing values.

@@quiz f3 type=predict lesson=s18-m01-l02
```python
rows = [(1, 10), (5, 20), (9, 30)]              # known since day, value
def as_of(day): return next((v for d, v in reversed(rows) if d <= day), None)
print(as_of(0), as_of(5), as_of(8))
```

@@options
- `10 20 30`
- `None 10 20`
+ `None 20 20`
- `0 20 30`
@@explain
Only what was known on that day counts. Before day 1, there's nothing, and that has to remain visible.

@@quiz f4 type=mc lesson=s18-m01-l03
A run was started with uncommitted changes. What do you have to record so that it can be repeated?

@@options
+ The commit **and** the difference to it (including new files)
- Only the commit
- Only the name of the branch
- The date of the last change
@@explain
The commit alone describes a program that never ran like that.

@@quiz f5 type=scenario lesson=s18-m01-l04
From 50 configurations, the best reaches 84.1%. The same configuration with five other seeds: 81.9% to 83.0%. What do you report?

@@options
- 84.1%, that was measured
- The best of the five new ones
- Nothing, the experiment failed
+ The average of the new runs with their scatter, and that 50 were tried
@@explain
The best of 50 was also the luckiest. Only fresh seeds show what the configuration can really do.

@@quiz f6 type=debug lesson=s18-m01-l05
In MLflow, a program logs the metric `loss` in every step, but the overview shows a run with 0.9, though the curve went down to 0.2. What's the reason?

@@options
- MLflow shows the average
+ The overview shows the **last** value, and at the end the loss went up again
- The run is still going
- The first value counts
@@explain
Log the best value under a name of its own if you want to sort by it.

@@quiz f7 type=mc lesson=s18-m01-l06
A packed model gets a table with an additional, unknown column. What does the signature check in MLflow do?

@@options
- It refuses the request
- It trains the model again
+ It ignores the extra column and puts the known ones in the right order
- It passes everything on unchanged
@@explain
Missing columns and wrong types are refused, additional ones are dropped.

@@quiz f8 type=debug lesson=s18-m01-l06
A model is loaded with `pickle.load(file)`. Then its hash is compared with the expected one. What's wrong with that?

@@options
- Hashes change when loading
- `pickle` can't store models
- Nothing, the order doesn't matter
+ Loading can already have run foreign code; the hash has to be checked first
@@explain
First check, then open. Better still: formats that contain no code.

@@quiz f9 type=mc lesson=s18-m02-l01
A curve in W&B has 10 million points. What does the chart in the browser show?

@@options
- All of them
+ A thinned-out selection; short spikes may only be visible when zooming in, or in minimum and maximum
- Only the first 10,000
- Nothing
@@explain
That's why sensible charts keep the smallest and largest value of each section.

@@quiz f10 type=predict lesson=s18-m02-l02
```python
top, eta, first = 81, 3, 1
rungs = [first]
while rungs[-1] * eta <= top: rungs.append(rungs[-1] * eta)
print(rungs, 81 // eta ** (len(rungs) - 1))
```

@@options
- `[1, 3, 9, 27] 3`
- `[1, 3, 9, 27, 81] 3`
+ `[1, 3, 9, 27, 81] 1`
- `[3, 9, 27, 81] 1`
@@explain
Five rungs. If 81 trials begin and each time only a third moves up, a single one is left at the top.

@@quiz f11 type=scenario lesson=s18-m02-l02
A search with 60 trials finds a combination that's 0.3 points better than your default. Repeating the default fluctuates by 0.5 points. What do you do?

@@options
- Adopt it, better is better
- Search with 600 trials
- Reduce the fluctuation by rounding
+ Repeat both several times with new seeds, and only then decide
@@explain
The best of 60 is above average through luck alone.

@@quiz f12 type=mc lesson=s18-m02-l03
Why are observations sent in batches in the background?

@@options
+ So that no user waits for the trace store, and its failure doesn't affect the answer
- Because the store only accepts batches
- So that they can be masked
- To keep the order
@@explain
The price: when a short script ends, the rest has to be sent explicitly (`flush`).

@@quiz f13 type=debug lesson=s18-m02-l04
An application loads its prompt by the label `production`. In the trace, only the label is noted. After three changes in a day, nobody knows which text an answer was based on. What's missing?

@@options
- A fourth label
- A shorter cache
+ The number of the version that was really used, in every trace
- A ban on changes
@@explain
Load by label, record by version. Including for the fallback in the code.

@@quiz f14 type=scenario lesson=s18-m02-l04
The prompt store is reachable, but answers slowly (4 seconds). How do your users notice nothing?

@@options
- By asking twice
+ The version in memory is used immediately and renewed in the background, up to an age limit
- By a longer timeout
- By removing the prompt
@@explain
Stale while revalidate. For the first start, there's a copy in the code.

@@quiz f15 type=mc lesson=s18-m02-l05
Why do you compare two experiments case by case, and not only their averages?

@@options
- Averages can't be calculated
- That's faster
- The dataset is too small for averages
+ The same average can hide that some cases have become better and just as many worse
@@explain
And comparing in pairs needs far fewer cases for the same certainty.

@@quiz f16 type=predict lesson=s18-m02-l05
```python
runs = [("b", "a"), ("c", "b"), ("a", None), ("d", "a")]        # id, parent
def depth(i): p = dict(runs)[i]; return 1 if p is None else 1 + depth(p)
print({i: depth(i) for i, _ in runs})
```

@@options
+ `{'b': 2, 'c': 3, 'a': 1, 'd': 2}`
- `{'b': 1, 'c': 2, 'a': 0, 'd': 1}`
- `{'a': 1, 'b': 2, 'c': 3, 'd': 2}`
- `{'b': 2, 'c': 2, 'a': 1, 'd': 2}`
@@explain
The order of arrival doesn't matter for the tree, but the dict keeps it in the output.

@@quiz f17 type=mc lesson=s18-m03-l01
A prompt now additionally returns the field `tone`. The old code doesn't read it. What kind of change is that?

@@options
- Breaking: major number
- None at all
+ Compatible: minor number
- Only a correction: patch number
@@explain
Additional output doesn't bother old code. A new required **input** would break it.

@@quiz f18 type=scenario lesson=s18-m03-l02
A customer complains about an answer from 3 December. In the trace, there's `release: r-4be1`. What can you do with that?

@@options
- Only see the date
+ Look up code, prompt, model, index and settings of that time in the lock file, and ask the same question again
- Restore the user's browser
- Nothing, releases change
@@explain
That's what the ID made from all the fixed parts is for. The parts must still exist, of course.

@@quiz f19 type=debug lesson=s18-m03-l02
Two computers calculate different IDs for the same release. The contents are the same. What's the likely reason?

@@options
- One computer is slower
- SHA-256 contains chance
- The releases are secret
+ The JSON is written in a different order or with different spaces; the canonical form is missing
@@explain
Sorted keys and fixed separators: the same contents, the same bytes, the same ID.

@@quiz f20 type=mc lesson=s18-m03-l03
What does "move the alias only if it still points to 7" prevent?

@@options
+ That two people who promote at the same time overwrite each other without noticing
- That version 7 is deleted
- That the alias is read
- That there are more than 7 versions
@@explain
The comparison was made with 7. If the champion has changed, the comparison is out of date.

@@quiz f21 type=predict lesson=s18-m03-l04
```python
rows = [("a", "a"), ("a", "b"), ("c", "b"), ("b", "b")]      # champion, challenger
truth = ["a", "b", "c", "a"]
d = [(x == t) - (y == t) for (x, y), t in zip(rows, truth) if x != y]
print(d)
```

@@options
- `[0, -1, 1, 0]`
- `[1, -1]`
+ `[-1, 1]`
- `[0, 0]`
@@explain
Only the two rows with a difference count: once the challenger wins (−1), once the champion (+1).

@@quiz f22 type=scenario lesson=s18-m03-l04
The new release is to store conversations in a new format. How do you keep the way back open?

@@options
- Convert all the old conversations immediately
- Make a backup, and go back to it if necessary
+ First release a version that can read both but still writes the old format; write the new one only one release later
- Forbid going back
@@explain
Going back to a backup would lose all the conversations since then.

@@quiz f23 type=debug lesson=s18-m03-l05
After `dvc add` and `git push`, the pipeline reports: "file missing in the remote". What was forgotten?

@@options
- `git add`
- `dvc init`
- `dvc gc`
+ `dvc push`
@@explain
Git has the label; the contents are still only in the local cache.

@@quiz f24 type=mc lesson=s18-m03-l06
A step in a pipeline reads an environment variable that's not declared. What's the danger?

@@options
- The step takes longer
+ If the variable changes, the step is skipped, and the result is out of date without a message
- DVC refuses to run
- The variable is deleted
@@explain
A tool that decides by inputs only knows the declared ones.

@@quiz f25 type=mc lesson=s18-m04-l01
What does a collector allow that a decision at the start of a trace doesn't?

@@options
- Recording without a trace ID
- Doing without storage
+ Keeping all traces with errors, since it decides after the end
- Correcting errors
@@explain
At the start, nobody knows yet how it ends.

@@quiz f26 type=debug lesson=s18-m04-l01
The error rate calculated from the stored traces is 38%, according to the metrics it's 0.9%. The collector keeps all errors and 1% of the rest. What's missing in the calculation?

@@options
- More traces
- A better clock
- The errors from yesterday
+ The weights: every ordinary trace stands for 100
@@explain
Weight = 1 / probability of being kept.

@@quiz f27 type=predict lesson=s18-m04-l02
```python
a, b = {1: 8, 5: 10}, {1: 0, 5: 90}              # at most 1 s, at most 5 s
both = {k: a[k] + b[k] for k in a}
print(both[1] / both[5], (a[1] / a[5] + b[1] / b[5]) / 2)
```

@@options
+ `0.08 0.4`
- `0.4 0.08`
- `0.4 0.4`
- `0.08 0.8`
@@explain
Only 8% of all answers were done within a second. The average of the two shares ignores that copy b has nine times as many.

@@quiz f28 type=scenario lesson=s18-m04-l02
An alarm goes off for each single failed request. The team mutes the channel. What would be a better rule?

@@options
- An alarm for every tenth error
+ An alarm if the error budget is being used up much too quickly, measured over a long and a short window
- No alarms at all
- An email instead of a message
@@explain
Serious (long window) and still going on (short window). Single errors are what the budget is for.

@@quiz f29 type=mc lesson=s18-m04-l03
What do you do with costs that can't be assigned to anyone?

@@options
- Leave them out
- Divide them equally among all
- Count them for the largest customer
+ Show them as a line of their own, and look for the calls without labels
@@explain
Hidden remainders grow. Visible ones get smaller.

@@quiz f30 type=scenario lesson=s18-m04-l04
Costs are up by 40%, the number of calls by 38%, costs per solved request are the same. What do you conclude?

@@options
- A loop in an agent
- The cache is broken
+ Growth: more use at the same price per result; adjust the budget rather than looking for waste
- The provider has raised its prices
@@explain
More grandparents, not a running toilet.

@@quiz f31 type=debug lesson=s18-m04-l05
An alarm "PSI over 0.25" for the field `channel` goes off. 30% of the values are suddenly the empty text. What do you do first?

@@options
- Train the model again
- Raise the limit
- Renew the reference
+ Look at which release or pipeline has stopped filling in the field
@@explain
A sudden jump to "empty" is nearly always a defect and not a change in the world.

@@quiz f32 type=mc lesson=s18-m04-l06
How do you compare a version that's two weeks old with one that's a year old, if damage is reported with a delay?

@@options
- By the number of reports up to today
+ By the share of damage within the same age, such as the first 14 days after use
- Not at all
- By the average confidence
@@explain
Otherwise the younger one always wins, since its reports haven't arrived yet.

@@quiz f33 type=mc lesson=s18-m05-l01
Which jobs may see the key for delivery?

@@options
- All, that's the simplest
- The tests of pull requests from strangers
+ Only the job that delivers, from the main branch, if possible with a short-lived proof instead of a key
- None, delivery is done by hand
@@explain
The fewer places know it, the fewer can lose it.

@@quiz f34 type=predict lesson=s18-m05-l01
```python
jobs = {"a": (2, []), "b": (6, ["a"]), "c": (3, ["a"]), "d": (1, ["b", "c"])}
end = {}
for j, (m, needs) in jobs.items(): end[j] = m + max([end[n] for n in needs], default=0)
print(end["d"], sum(m for m, _ in jobs.values()))
```

@@options
- `12 12`
+ `9 12`
- `6 12`
- `9 9`
@@explain
In parallel, only the longest chain counts: a, b, d. One after the other, it would be 12.

@@quiz f35 type=debug lesson=s18-m05-l02
The canary shows 1.4% errors. "Yesterday it was 0.9%, so stop!" But the old version also has 1.4% today. What was wrong with the comparison?

@@options
- The canary was too large
- 1.4% is always too much
- Yesterday was a holiday
+ It has to be compared with a control group at the same time, not with yesterday
@@explain
Today, something is worse for everybody, such as the provider.

@@quiz f36 type=scenario lesson=s18-m05-l02
After a failed delivery, somebody builds the previous commit again and delivers this new image. What's the risk?

@@options
+ The new image may contain other library versions than the one that ran before; go back to the old digest instead
- None, the same commit is the same image
- Git doesn't allow it
- The image becomes larger
@@explain
Going back means what has already been proved, not something built anew.

@@quiz f37 type=mc lesson=s18-m05-l03
A gate has returned "not clear yet" twice. A third run by itself shows "pass". May it be delivered?

@@options
- Yes, the last result counts
- Yes, if the author agrees
+ Only if all three together show it: the results are added up, not replaced
- No, never again
@@explain
Whoever repeats until it's green always wins in the end, even with a bad change.

@@quiz f38 type=mc lesson=s18-m05-l04
Why does a case from operation contain the passages found at that time?

@@options
- To save the search
- To make it longer
- Because of data protection
+ So that it shows the same mistake tomorrow, even if the index has changed
@@explain
Freeze everything the answer depended on. Then only what you repair is variable.

@@quiz f39 type=debug lesson=s18-m05-l04
Every month, 20 cases from complaints are added to the only test set. The pass rate falls from 91% to 80%. Management asks what's going on. What do you explain?

@@options
- The application is getting worse
+ The set is getting harder, since only errors are added; a separate random sample shows how good the application is
- The tests are broken
- Complaints don't belong in tests
@@explain
Regression set and random sample answer two different questions.

@@quiz f40 type=scenario lesson=s18-m05-l05
A model suggests categories, and employees usually confirm them with one click. The confirmations are to become training data. What do you make sure of?

@@options
- That they click quickly
- That there are as many as possible
+ That a random part is labelled without seeing the suggestion, for training and above all for the test
- That the model is certain
@@explain
Otherwise the model learns its own suggestions, and the test measures how willingly people click "yes".

@@exercise c1 level=challenge lesson=s18-m03-l03 title="From the answer back to the data"
All events of a company are in one list. Write a class `Trail(events)`.

`events`: unsorted list of dicts with `"time"` and `"kind"`; at the same time, the order of the list counts.
- `"run"`: `run`, `data` (list of names), `base` (another run whose model it continued training from, or `None`)
- `"version"`: `model`, `run` → gets the next number (1, 2 …) for this model
- `"alias"`: `model`, `alias`, `version` (moves it)
- `"release"`: `release`, `prompt`, `model` as text: `"name@alias"` or `"name/number"`. An alias is resolved **at this moment** and is then fixed for the release.
- `"live"`: `release` goes into operation (possibly for the second time)
- `"answer"`: `answer`, `lag`: the copy that answered had last looked at which release is valid `lag` time units earlier (all `live` events with a time ≤ time − lag count)

If something is unknown when it's needed (run, model, version number, alias, release, or no live release): `ValueError` in the constructor.

- `explain(answer)` → `{"release", "prompt", "model", "version", "runs": [the run and its bases, newest first], "data": sorted list of all data of these runs}`
- `tainted(data, since)` → sorted list of the answers with a time ≥ `since` whose model saw these data
- `exposed(data)` → dict with `"live"`: is the release now valid affected? and `"aliases"`: sorted list of the affected `"model@alias"` in their present state

@@starter
class Trail:
    def __init__(self, events):
        pass

@@check
E = lambda time, kind, **k: {"time": time, "kind": kind, **k}
L = [E(9, "answer", answer="q1", lag=0), E(1, "run", run="r1", data=["d1"], base=None), E(2, "version", model="m", run="r1"), E(2, "alias", model="m", alias="champ", version=1), E(3, "release", release="A", prompt="p1", model="m@champ"), E(3, "live", release="A"),
     E(4, "run", run="r2", data=["d3", "d2"], base="r1"), E(4, "run", run="r9", data=["d9"], base=None), E(5, "version", model="m", run="r2"), E(5, "version", model="m", run="r9"), E(6, "alias", model="m", alias="champ", version=2), E(6, "alias", model="m", alias="next", version=3),
     E(8, "release", release="B", prompt="p2", model="m@champ"), E(8, "live", release="B"), E(9, "answer", answer="q2", lag=2), E(9, "answer", answer="q3", lag=1), E(20, "release", release="C", prompt="p2", model="m/3"), E(20, "live", release="C"), E(21, "answer", answer="q4", lag=0), E(30, "live", release="A"), E(31, "answer", answer="q5", lag=0)]
T = Trail(L); assert T.explain("q3") == T.explain("q1") == {"release": "B", "prompt": "p2", "model": "m", "version": 2, "runs": ["r2", "r1"], "data": ["d1", "d2", "d3"]}, T.explain("q3")
assert T.explain("q2") == {"release": "A", "prompt": "p1", "model": "m", "version": 1, "runs": ["r1"], "data": ["d1"]} and T.explain("q5")["release"] == "A" and T.explain("q4")["runs"] == ["r9"]
assert T.tainted("d1", 0) == ["q1", "q2", "q3", "q5"] and T.tainted("d1", 10) == ["q5"] and T.tainted("d2", 0) == ["q1", "q3"] and T.tainted("zz", 0) == [] and T.exposed("d1") == {"live": True, "aliases": ["m@champ"]} and T.exposed("d9") == {"live": False, "aliases": ["m@next"]} and T.exposed("d2") == {"live": False, "aliases": ["m@champ"]}
for bad in ([E(1, "answer", answer="x", lag=0)], L[:6] + [E(3, "answer", answer="x", lag=1)], [E(1, "version", model="m", run="r")], [E(1, "run", run="r", data=[], base="no")], L[1:3] + [E(3, "alias", model="m", alias="a", version=2)], L[1:3] + [E(3, "release", release="A", prompt="", model="m@champ")], [E(1, "live", release="A")]):
    try: Trail(bad); raise AssertionError("must raise")
    except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m04-l02 title="The night report"
At three in the morning, an alarm goes off. Write `night(traces, goal, windows, burn, least, usual)`, which says since when, what's suspicious, and what it costs.

`traces`: list of kept traces `{"minute", "weight", "error": bool, "cost", "labels": {name: value}}`; each one stands for `weight` requests **and** `weight` times its costs.

1. **Alarm:** the burn rate over a window of `w` minutes at minute `t` = weighted error rate of the traces with `t − w < minute <= t`, divided by `(1 − goal)`; without traces: 0. The alarm goes off at the first minute `t` (whole numbers from the smallest to the largest `minute`) at which it's `>= burn` in **both** windows `windows = (long, short)`. None: return `None`.
2. **Suspicion:** look at the traces of the long window at minute `t`. For every pair `(label, value)`: `inside` = weighted error rate of the traces with this value, `outside` = that of all others (including those without this label). Only pairs count for which both sides have an **effective sample size** `(Σw)² / Σw²` of at least `least`. The suspect is the pair with the largest `inside − outside` (if equal within 1e-9: the smaller pair), but only if this difference is at least 0.05. Otherwise `None`.
3. **Share explained:** if the suspect group had only the error rate `outside`, by which share would the weighted number of errors in the window fall? `(inside − outside) · W_inside / all weighted errors`. Without a suspect: 0.
4. **Costs:** `extra` = weighted costs in the long window − `usual · long` (`usual` = usual costs per minute).

Return: `{"minute", "suspect", "inside", "outside", "explains", "extra"}` (`inside` and `outside` are `None` without a suspect).

@@starter
def night(traces, goal, windows, burn, least, usual):
    pass

@@check
def tr(m, n, w, err, cost=1, **l): return [{"minute": m, "weight": w, "error": err, "cost": cost, "labels": l}] * n
base = sum((tr(m, 10, 10, False, rel="r1", who="a") + tr(m, 10, 10, False, rel="r1", who="b") for m in range(20)), [])
bad = base + sum((tr(m, 40, 1, True, 5, rel="r2", who="a") + tr(m, 6, 10, False, rel="r2", who="b") + tr(m, 4, 10, False, rel="r1", who="a") for m in (12, 13, 14)), []) + tr(5, 30, 1, True, rel="r1", who="b")
r = night(bad, .99, (6, 2), 5, 10, 150); assert r["minute"] == 13 and r["suspect"] == ("rel", "r2") and abs(r["inside"] - .4) < 1e-9 and r["outside"] == 0 and abs(r["explains"] - 1) < 1e-9 and r["extra"] == 900, r
assert night(base, .99, (6, 2), 5, 10, 150) is None and night(bad, .99, (6, 2), 6, 10, 150)["minute"] == 14 and night(bad, .99, (6, 2), 8, 10, 150) is None; r = night(bad, .99, (6, 2), 5, 500, 150); assert r["suspect"] is None and r["explains"] == 0 and night([], .9, (5, 1), 1, 1, 1) is None
same = sum((tr(m, 5, 1, True, rel="x", who="a") + tr(m, 5, 1, False, rel="x", who="a") + tr(m, 5, 1, True, rel="y") + tr(m, 5, 1, False, rel="y") for m in range(3)), []); r = night(same, .9, (3, 1), 5, 5, 0); assert (r["minute"], r["suspect"], r["inside"], r["explains"], r["extra"]) == (0, None, None, 0, 20), r
r = night(tr(0, 9, 1, False, k="p") + tr(1, 10, 1, True, k="p", z="q") + tr(1, 10, 1, False, k="o"), .9, (2, 1), 3, 5, 0); assert r["suspect"] == ("z", "q") and r["outside"] == 0 and r["inside"] == 1
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m05-l03 title="The keeper of the releases"
Write a class `Keeper(margin, cases, pick)`. It keeps lock files, evidence, canary and conversations together.

- `add(parts)` → ID: `"r-"` + the first 8 hex characters of the SHA-256 of `json.dumps(parts, sort_keys=True, separators=(",", ":"))`. The same parts, the same ID. The first release added goes into operation immediately (`live`).
- `evidence(id, wins, losses, same)`: result of a comparison of `id` with the release **now live**, with the present version of the cases (`cases`). Several results for the same pair and the same cases are **added up**. Return `decision(id)`.
- `decision(id)` → from the sums for (id, live, cases): `n = wins + losses + same`; `m = (wins − losses)/n`, `s = sqrt(((wins + losses)/n − m²)/(n − 1))`; `m − 1.96 s > −margin`: `"pass"`; `m + 1.96 s < −margin`: `"fail"`; otherwise, or with `n < 30`: `"not clear yet"`.
- `new_cases(name)`: a new version of the test cases; old evidence no longer counts for them.
- `start(id, share)`: begins a canary. `RuntimeError` with a reason, in this order: `"busy"` (one is already running), `"live"` (it's already in operation), `"blocked"` (it was stopped before), or the `decision`, if it isn't `"pass"`.
- `serve(conversation)` → ID of the release: a new conversation gets the canary if one is running and `pick(conversation) < share`, otherwise live. A known one keeps its release, as long as this hasn't been blocked; then it moves to live.
- `finish(ok)`: ends the canary (none: `RuntimeError("none")`). `ok`: it becomes live; the old one becomes `previous`. Not `ok`: it's blocked.
- `back()`: the live release is blocked, `previous` becomes live again; if a canary is running, it ends without being blocked (its evidence was against another release). Without `previous`: `RuntimeError("no way back")`. Afterwards there's no `previous`.
- `live`, `previous`, `canary` can be read (IDs or `None`). Unknown IDs: `KeyError` in `evidence`, `decision`, `start`.

@@starter
import hashlib, json
from math import sqrt

class Keeper:
    def __init__(self, margin, cases, pick):
        pass

@@check
import hashlib, json
K = Keeper(.02, "c1", lambda c: int(c[1:]) / 10); A = K.add({"prompt": 1, "model": "x"}); assert A == "r-" + hashlib.sha256(b'{"model":"x","prompt":1}').hexdigest()[:8] and K.live == A and K.add({"model": "x", "prompt": 1}) == A; B, C = K.add({"prompt": 2}), K.add({"prompt": 3}); assert K.live == A and K.previous is None
def no(f, *a):
    try: f(*a)
    except RuntimeError as e: return e.args[0]
    raise AssertionError("must raise")
assert no(K.start, B, .3) == "not clear yet" and no(K.start, A, .3) == "live" and K.evidence(B, 0, 0, 29) == "not clear yet" and K.evidence(B, 10, 10, 351) == "not clear yet" and K.evidence(B, 20, 20, 960) == "pass" and K.evidence(C, 1, 99, 900) == "fail" and no(K.start, C, 1) == "fail"
K.new_cases("c2"); assert no(K.start, B, .3) == "not clear yet"; K.evidence(B, 5, 5, 990); assert K.serve("k1") == A; K.start(B, .3); assert K.canary == B and no(K.start, C, .5) == "busy" and [K.serve(f"k{i}") for i in range(5)] == [B, A, B, A, A] and K.serve("k9") == A
K.finish(True); assert (K.live, K.previous, K.canary) == (B, A, None) and K.serve("k1") == A and K.serve("k5") == B and no(K.finish, True) == "none" and K.decision(C) == "not clear yet"; K.evidence(C, 50, 5, 945); K.start(C, 1); assert K.serve("k6") == C
K.back(); assert (K.live, K.previous, K.canary) == (A, None, None) and K.serve("k5") == A and K.serve("k6") == C and K.serve("k1") == A and no(K.back) == "no way back" and no(K.start, B, 1) == "blocked" and no(K.start, C, 1) == "not clear yet"
K.evidence(C, 50, 5, 945); K.start(C, 1); K.finish(False); assert K.serve("k6") == A and K.live == A and no(K.start, C, 1) == "blocked" and K.previous is None
for f in (K.start, K.evidence):
    try: f("r-zz", *([1] if f == K.start else [1, 1, 1])); raise AssertionError("must raise")
    except KeyError: pass
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s18-m05-l05 title="The weekly meeting, automated"
Every Monday, a program decides what happens with a classifier. Write a class `Meeting(rules, reference)`.

`rules`: `{"mature": days, "drop": d, "far": f, "enough": n, "pause": days, "least": m}`. `reference`: dict group → share in normal operation (the sum is 1).

- `saw(id, day, group)`: a prediction. `told(id, day, right, source)`: a label (`right`: was the prediction right?), `source` `"person"` or `"model"`. The latest label by `day` counts (if equal, the one reported later); labels from `"model"` are ignored **completely**. Labels for unknown IDs: `KeyError`.
- `monday(day)` → dict. It considers only predictions with `prediction day <= day` and labels with `label day <= day`:
  - `rate`: of the predictions with an age `>= mature` and `< 2 · mature` (age = day − prediction day), the share right among those labelled; `None` with fewer than `least` labelled ones. `before`: the same for the ages `>= 2 · mature` and `< 3 · mature`, but with only those labels that arrived within `2 · mature` days after the prediction, so that both have had a similar time to arrive (for `rate`, that's always the case).
  - `far`: distance of the groups in the last `mature` days (age `< mature`) from the reference: `½ · Σ |share − reference|` over all groups; 0.0 without predictions. `strange`: sorted groups that aren't in the reference.
  - `fresh`: number of the predictions with a valid label from a person that hadn't been counted before the last retraining: label day `>` day of the last `"retrain"` (at the beginning: all).
  - `action`: the first that applies:
    1. `"repair"`: a strange group makes up at least 10% of the last `mature` days
    2. `"retrain"`: both rates are known, `before − rate >= drop − 1e-9`, `fresh >= enough`, and the last retraining was at least `pause` days ago (at the beginning: always the case)
    3. `"label"`: the rates have fallen like this, but one of the other conditions is missing
    4. `"look"`: `far > ` the rule `far`
    5. `"nothing"`
  - With `"retrain"`, `day` is remembered as the last retraining.
- Return: `{"rate", "before", "far", "strange", "fresh", "action"}`.

@@starter
class Meeting:
    def __init__(self, rules, reference):
        pass

@@check
RU = {"mature": 10, "drop": .1, "far": .2, "enough": 15, "pause": 30, "least": 5}
def filled(old, new, late=0, source="person", groups="aabb"):
    M = Meeting(RU, {"a": .5, "b": .5}); i = 0
    for start, right in ((0, old), (10, new)):
        for k in range(10):
            M.saw(i, start + k, groups[k % len(groups)]); M.told(i, start + k + 3 + late, k < right, source); i += 1
    return M
r = filled(9, 7).monday(29); assert r == {"rate": .7, "before": .9, "far": 0.0, "strange": [], "fresh": 20, "action": "retrain"}, r
M = filled(9, 7); M.monday(29); r = M.monday(29); assert r["action"] == "label" and r["fresh"] == 0 and filled(9, 9).monday(29)["action"] == "nothing" and filled(9, 7, source="model").monday(29) == {"rate": None, "before": None, "far": 0.0, "strange": [], "fresh": 0, "action": "nothing"}
r = filled(9, 7, late=20).monday(29); assert r["before"] is None and r["rate"] is None and r["fresh"] == 7 and r["action"] == "nothing", r
M = filled(9, 7); [M.saw(100 + k, 25, g) for k, g in enumerate("aaaaaaaa?b")]; r = M.monday(29); assert r["strange"] == ["?"] and abs(r["far"] - .4) < 1e-9 and r["action"] == "repair" and M.monday(29)["fresh"] == 20
M = filled(9, 9); [M.saw(100 + k, 25, "a") for k in range(9)]; M.saw(200, 30, "?"); assert M.monday(29)["action"] == "look" and M.monday(30)["action"] == "repair"
M = filled(9, 7); M.told(19, 28, True, "person"); M.told(19, 27, False, "person"); M.told(0, 12, False, "model"); r = M.monday(29); assert r["rate"] == .8 and r["before"] == .9 and r["action"] == "retrain"; r = filled(9, 7).monday(20); assert r["before"] is None and r["rate"] == .9 and r["action"] == "nothing"
try: M.told("zz", 1, True, "person"); raise AssertionError("must raise")
except KeyError: pass
print("✓ Challenge 4 passed")
