@@meta
id: s18-m02-exam
title: "Tools for Runs and Traces Exam"

@@section intro
This exam checks whether you understand what Weights & Biases, Langfuse and LangSmith store, send and hide, and whether you can use searches, traces, prompts from outside, scores and experiments sensibly.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s18-m02-l01
What happens with each `run.log({...})` without a `step`?

@@options
- The last row is overwritten
+ A row of its own is created, and the step counter goes up by one
- Nothing until `finish()`
- A new run begins
@@explain
Values that belong together have to go into the same call.

@@quiz x2 type=predict lesson=s18-m02-l01
```python
loss = [.5, .4, 90, .4, .3, .3]
sections = [loss[:3], loss[3:]]
print([(min(s), max(s)) for s in sections], max(sum(s) / 3 for s in sections) > 90)
```

@@options
- `[(0.5, 90), (0.4, 0.3)] False`
- `[(0.4, 90), (0.3, 0.4)] True`
- `[(0.4, 0.5), (0.3, 0.4)] False`
+ `[(0.4, 90), (0.3, 0.4)] False`
@@explain
Smallest and largest values keep the spike; the average waters it down to about 30.

@@quiz x3 type=scenario lesson=s18-m02-l01
Your cluster has no internet connection. You want to use W&B anyway. How?

@@options
+ Offline mode, and later `wandb sync` from a computer with a connection
- Not at all
- Write the metrics down by hand
- Switch off the step counter
@@explain
The rows carry their position, so an interrupted upload can be continued.

@@quiz x4 type=mc lesson=s18-m02-l01
Why must the receiver know the position of each row when uploading?

@@options
- To colour the curves
- To calculate the average
+ To skip repeated rows and notice missing ones
- To encrypt the rows
@@explain
After a broken connection, the sender doesn't know what has arrived.

@@quiz x5 type=mc lesson=s18-m02-l02
You have 12 trials for 4 settings, and presume that only one or two of them matter. What do you choose?

@@options
- A grid
+ Random draws
- 12 times the same setting
- Only the default values
@@explain
Random gives 12 different values of each setting. A grid would test only 2 per setting, and couldn't even do that with 12 trials.

@@quiz x6 type=predict lesson=s18-m02-l02
```python
low, high = 1, 10_000
print([round(low * (high / low) ** u) for u in (0, .25, .5, 1)])
```

@@options
- `[1, 2500, 5000, 10000]`
- `[0, 4, 8, 16]`
+ `[1, 10, 100, 10000]`
- `[1, 100, 1000, 10000]`
@@explain
On a logarithmic scale, equal steps mean equal factors: a quarter of the way is a factor of 10.

@@quiz x7 type=debug lesson=s18-m02-l02
Early stopping always throws out the largest models, which win when trained completely. Why?

@@options
- Large models are always worse
- The metric is wrong
- The seed is missing
+ They learn more slowly at first, and the smallest budget is too short for them
@@explain
Early stopping assumes that the early order resembles the late one.

@@quiz x8 type=mc lesson=s18-m02-l02
In ASHA, a worker is free, and nobody deserves promotion at the moment. What does it do?

@@options
+ It starts a new trial with the smallest budget
- It waits until the round is complete
- It repeats the best trial
- It stops the search
@@explain
Nobody ever waits. That's the difference from successive halving in rounds.

@@quiz x9 type=mc lesson=s18-m02-l03
Where must personal data be masked?

@@options
- In the dashboard
- In the database of the trace store
+ In your own program, before sending
- In the user's browser
@@explain
Afterwards they've already left the building.

@@quiz x10 type=scenario lesson=s18-m02-l03
In your traces, the search appears as a separate trace instead of below "ask". It runs in a thread of its own. What's the reason?

@@options
- Searches never have a parent
+ The new thread starts with an empty context; it has to be copied into it
- The search is too fast
- Threads can't be recorded
@@explain
`contextvars.copy_context().run(...)` takes the current observation along. With asyncio tasks, this happens automatically.

@@quiz x11 type=mc lesson=s18-m02-l03
The queue for observations is full, because the server is gone. What's right?

@@options
- Block the application until there's room
- Let the queue grow without a limit
- Stop the program
+ Throw away observations, count them, and answer the user normally
@@explain
Gaps in the traces are annoying. An application that stands still is worse.

@@quiz x12 type=predict lesson=s18-m02-l03
```python
stack, tree = [], {}
for what, name in (("start", "ask"), ("start", "search"), ("end", "search"), ("start", "llm"), ("end", "llm"), ("end", "ask")):
    if what == "start": tree[name] = stack[-1] if stack else None; stack.append(name)
    else: stack.pop()
print(tree)
```

@@options
+ `{'ask': None, 'search': 'ask', 'llm': 'ask'}`
- `{'ask': None, 'search': 'ask', 'llm': 'search'}`
- `{'ask': None, 'search': None, 'llm': None}`
- `{'ask': 'ask', 'search': 'ask', 'llm': 'ask'}`
@@explain
The search has ended before the model starts. So both are children of "ask".

@@quiz x13 type=mc lesson=s18-m02-l04
What does your service do if its prompt in memory has passed the age limit?

@@options
- Refuse the question
- Wait for the store
+ Use the old one, and fetch the new one in the background
- Use an empty prompt
@@explain
A prompt that's 61 seconds old is as good as one that's 59 seconds old.

@@quiz x14 type=scenario lesson=s18-m02-l04
The prompt store is gone, and a new copy of your service starts with an empty memory. What saves you?

@@options
- A longer age limit
+ A fallback in the code, marked as such in the trace
- A second label
- Restarting
@@explain
The copy has nothing old that it could go on using. The fallback has to be kept up to date.

@@quiz x15 type=debug lesson=s18-m02-l04
All complaints and 1% of the other conversations are judged. The plain average shows 40% good answers, and everybody is horrified. What's wrong?

@@options
- The judge is too strict
- There are too few complaints
- 40% is normal
+ Without weights, the complaints count far too much
@@explain
Each ordinary conversation in the sample stands for 100. With weights, you get the true rate.

@@quiz x16 type=mc lesson=s18-m02-l04
Which prompt belongs in the code rather than in a store that specialists can change at any time?

@@options
+ One whose output format is read by the program
- One with the tone of the greeting
- One with technical terms of the subject
- One for ideas for headings
@@explain
Format and parser have to change together.

@@quiz x17 type=mc lesson=s18-m02-l05
Why does LangSmith send a run twice?

@@options
- To be on the safe side in case one gets lost
- Once for the user, once for the developer
+ At the start, so that running and crashed ones are visible, and at the end with the outputs
- Because of the two data types
@@explain
A run without an end message shows you where a program crashed.

@@quiz x18 type=predict lesson=s18-m02-l05
```python
before, after = {"a": 1, "b": 0, "c": 1}, {"a": 0, "b": 1, "c": 1}
print(sum(before.values()) == sum(after.values()), sorted(k for k in before if before[k] != after[k]))
```

@@options
- `True []`
+ `True ['a', 'b']`
- `False ['a', 'b']`
- `True ['c']`
@@explain
The same total, but two cases have changed places. Only the comparison case by case shows it.

@@quiz x19 type=scenario lesson=s18-m02-l05
You want to compare today's version with the one from March, but the dataset has grown since. What do you do?

@@options
- Compare the percentages anyway
- Delete the new examples
+ Evaluate both on the same version of the dataset
- Only use the new examples
@@explain
Versions of the dataset exist for exactly this.

@@quiz x20 type=debug lesson=s18-m02-l05
In an experiment, the score "faithful" has fallen from 0.9 to 0.6. The traces show good answers, and for a third of the cases, the judge returned an error message. What's going on?

@@options
- The application has got worse
- The dataset is too easy
- The score should be rounded
+ Crashes of the evaluator were counted as 0
@@explain
Errors of the measuring instrument have to be shown separately.

@@quiz x21 type=mc lesson=s18-m02-l05
What matters most for being able to change the tool later?

@@options
- That it's free of charge
+ That your code calls it in one place only
- That it has the most functions
- That it's written in Python
@@explain
And that your datasets and verdicts can be exported.

@@exercise c1 level=challenge lesson=s18-m02-l02 title="The search as a whole"
Write `search(space_size, curve, workers, first, eta, top, budget)`. It simulates a search with several workers, with the asynchronous rule from Lesson 2.

- `curve(trial, step)` → value (larger is better) after `step` units in total. One unit of work takes one unit of time; a trial that's promoted continues from its checkpoint (only the difference has to be calculated).
- Rungs: `first · eta^i ≤ top`. At time 0, all workers are free. Events are processed in the order of time; if two workers finish at the same time, the one with the smaller number first. Each worker that finishes first reports its result and then **at once** asks for new work (also before the next worker finishing at the same moment reports).
- Work: from the second highest rung downwards, the best `len // eta` of those who have reported there (value, then smaller number); the best one not yet promoted is promoted. Otherwise, a new trial (0, 1, 2 …) if fewer than `space_size` have been started. Otherwise the worker stops for the moment; it asks again whenever another worker has reported (waiting workers ask in the order of their numbers, **after** the one that has just reported has asked).
- A task is only given out if its costs together with everything given out so far don't exceed `budget`; otherwise, there's **no** more work for anybody from then on (tasks already running are finished).
- Return a dict: `best` `(trial, value)` from the highest rung with results (`None` without any), `spent`, `time` (end of the last task), `started` (number of trials), `idle`: sum over all workers of `time − own working time`.

@@starter
import heapq

def search(space_size, curve, workers, first, eta, top, budget):
    pass

@@check
f = lambda t, s: [.1, .9, .5, .3, .7, .2, .8, .4, .6][t % 9] * s / (s + 1)
r = search(9, f, 1, 1, 3, 9, 1000); assert r == {"best": (1, f(1, 9)), "spent": 9 + 3 * 2 + 6, "time": 21, "started": 9, "idle": 0}, r
r = search(9, f, 3, 1, 3, 9, 1000); assert r["best"] == (1, f(1, 9)) and r["spent"] == 21 and r["started"] == 9 and r["idle"] == 3 * r["time"] - 21 and 9 <= r["time"] <= 15, r
r = search(100, f, 2, 1, 3, 9, 10); assert r["spent"] <= 10 and r["started"] < 10 and r["best"][0] == 1, r
assert search(0, f, 2, 1, 3, 9, 10) == {"best": None, "spent": 0, "time": 0, "started": 0, "idle": 0} and search(2, f, 5, 4, 2, 4, 99) == {"best": (1, f(1, 4)), "spent": 8, "time": 4, "started": 2, "idle": 12}
r = search(3, f, 2, 1, 3, 3, 99); assert r == {"best": (1, f(1, 3)), "spent": 5, "time": 4, "started": 3, "idle": 3}, r
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m02-l03 title="Reading what arrived"
A trace store receives messages in any order, some twice, some never: `{"kind": "start", "id", "trace", "parent", "name", "time", "version", "user"}` and `{"kind": "end", "id", "time", "error" (text or None), "tokens"}`. Write `analyse(messages, now, timeout)` → dict:

- `traces`: dict trace ID → dict
  - `status`: `"error"` if the root ended with an error; `"ok"` if it ended without one; `"running"` if its end is missing and `now − start ≤ timeout`; `"crashed"` if it's missing for longer; `"no_root"` if the start of a root (`parent` is `None`) is missing
  - `tokens`: sum over all its observations (each end counts once)
  - `depth`: largest depth (root = 1) of those observations that are connected to the root; 0 without a root
  - `lost`: number of observations whose chain of parents doesn't reach the root
  - `culprit`: name of the **deepest** observation with an error (connected to the root; if equal, the one that ended earliest, then the smaller ID), or `None`
- `by_version`: dict version → `{"n", "failed"}` over all traces with a root; `failed` counts `error` and `crashed`
- `unknown_ends`: number of different IDs for which there's an end but no start

For repeated messages of the same kind with the same ID, the first counts. The tokens of an end without a start belong to nobody.

@@starter
def analyse(messages, now, timeout):
    pass

@@check
S = lambda i, tr, p, n, t, v=1: {"kind": "start", "id": i, "trace": tr, "parent": p, "name": n, "time": t, "version": v, "user": "u"}
E = lambda i, t, e=None, k=0: {"kind": "end", "id": i, "time": t, "error": e, "tokens": k}
M = [E("c", 5, "Boom", 7), S("a", "A", None, "ask", 0), S("b", "A", "a", "search", 1), S("c", "A", "b", "db", 2), E("a", 9, "Boom"), E("a", 99), E("b", 6, "Boom", 1), S("d", "A", "zz", "orphan", 3), E("d", 4, "deep", 100), E("c", 5, None, 7),
     S("r", "B", None, "ask", 50, 2), S("s", "B", "r", "llm", 51, 2), E("s", 52, None, 5), S("q", "C", None, "ask", 90, 2), S("x", "D", "y", "llm", 1), E("k", 1), E("k", 2), S("o", "E", None, "ask", 0, None), E("o", 1, None, 3)]
r = analyse(M, 100, 20); T = r["traces"]
assert T["A"] == {"status": "error", "tokens": 108, "depth": 3, "lost": 1, "culprit": "db"}, T["A"]
assert T["B"] == {"status": "crashed", "tokens": 5, "depth": 2, "lost": 0, "culprit": None} and T["C"]["status"] == "running" and T["D"] == {"status": "no_root", "tokens": 0, "depth": 0, "lost": 1, "culprit": None} and T["E"] == {"status": "ok", "tokens": 3, "depth": 1, "lost": 0, "culprit": None}
assert r["by_version"] == {1: {"n": 1, "failed": 1}, 2: {"n": 2, "failed": 1}, None: {"n": 1, "failed": 0}} and r["unknown_ends"] == 1 and analyse(M[::-1], 70, 20)["traces"]["B"]["status"] == "running"
r = analyse([S("a", "A", None, "ask", 0), E("a", 5), S("b", "A", "a", "x", 1), E("b", 3, "e"), S("c", "A", "a", "y", 1), E("c", 2, "e"), S("m", "A", "n", "loop", 1), S("n", "A", "m", "loop", 1)], 9, 1); assert r["traces"]["A"] == {"status": "ok", "tokens": 0, "depth": 2, "lost": 2, "culprit": "y"} and analyse([], 0, 0) == {"traces": {}, "by_version": {}, "unknown_ends": 0}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m02-l05 title="From traces to a dataset"
Write `harvest(traces, dataset, per_group, similar, clean)`. New examples for the dataset are to be chosen from traces.

- `traces`: list of dicts `{"id", "question", "group", "scores": {name: value}, "correction": text or None}`. `dataset`: list of dicts `{"question", …}`.
- **Priority:** 3 with a correction; 2 with `scores["user"] == 0`; 1 with `scores["judge"] < 0.5`; all the others aren't considered. (A missing score is not a bad one.)
- `clean(question)` returns the question without personal data, or `None` if it can't be used: count it in `rejected`.
- Go through the traces in the order: higher priority first, then smaller `id`. Leave a trace out if its cleaned question is `similar(q1, q2)` to a question already in the dataset **or** one already chosen (count it in `duplicates`), or if its group already has `per_group` chosen ones (count it in `full`). Check in the order: `clean`, similar, full.
- Return `{"chosen": [...], "rejected": n, "duplicates": n, "full": n}`. `chosen`: dicts `{"question": cleaned, "reference": correction or None, "group", "source": id, "split"}` in the order of choice; `split` is `"ready"` with a correction, `"needs_review"` without one.
- `traces` with the same `id` twice: only the first one counts.

@@starter
def harvest(traces, dataset, per_group, similar, clean):
    pass

@@check
T = lambda i, q, g="g", c=None, **s: {"id": i, "question": q, "group": g, "scores": s, "correction": c}
same = lambda a, b: set(a.lower().split()) == set(b.lower().split()); clean = lambda q: None if "secret" in q else q.replace("Ada", "[NAME]")
X = [T(1, "reset key", judge=.4), T(2, "key reset", c="Press R", judge=.9), T(3, "Ada wants out", user=0), T(4, "fine", user=1, judge=.5), T(5, "secret x", user=0), T(6, "old one", judge=0), T(7, "late parcel", user=0), T(8, "wrong bill", "money", judge=.1), T(9, "parcel LATE", "money", user=0), T(3, "again", user=0), T(10, "new", user=1, c=""), T(11, "last", judge=.2)]
r = harvest(X, [{"question": "One old", "reference": "x"}], 3, same, clean)
assert [(c["source"], c["question"], c["reference"], c["group"], c["split"]) for c in r["chosen"]] == [(2, "key reset", "Press R", "g", "ready"), (3, "[NAME] wants out", None, "g", "needs_review"), (7, "late parcel", None, "g", "needs_review"), (8, "wrong bill", None, "money", "needs_review")], r
assert (r["rejected"], r["duplicates"], r["full"]) == (1, 3, 1) and harvest([], [], 1, same, clean) == {"chosen": [], "rejected": 0, "duplicates": 0, "full": 0}
r = harvest(X, [], 1, same, clean); assert [c["source"] for c in r["chosen"]] == [2, 9] and (r["rejected"], r["duplicates"], r["full"]) == (1, 1, 5), r
print("✓ Challenge 3 passed")
