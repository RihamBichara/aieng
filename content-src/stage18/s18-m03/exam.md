@@meta
id: s18-m03-exam
title: "Versions of Everything Exam"

@@section intro
This exam checks whether you can fix the parts of an AI application so that every answer can be explained, a change can be judged, and the way back stays open.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s18-m03-l01
What belongs in the contract of a prompt?

@@options
- The name of the author and the date
+ The variables it needs, the output it supplies, and what it assumes about the model
- The number of tokens and the price
- The test results
@@explain
That's what the code and the model have to match. All of it can be compared by a program.

@@quiz x2 type=predict lesson=s18-m03-l01
```python
code = {"high", "low"}
prompt = {"high", "low", "critical"}
print(prompt <= code, code <= prompt, sorted(prompt - code))
```

@@options
- `True False ['critical']`
- `False False ['critical']`
+ `False True ['critical']`
- `False True []`
@@explain
The prompt can supply a value that the code doesn't know: the contract doesn't fit in this direction.

@@quiz x3 type=scenario lesson=s18-m03-l01
A specialist changes only the tone of a prompt: from formal to casual. Variables and fields stay the same. Which number goes up?

@@options
- MAJOR, since users notice it
- PATCH, since it's only text
- None
+ MINOR: the contract holds, but the behaviour changes noticeably
@@explain
PATCH is for typing errors. MAJOR is for changes after which the code has to be adapted.

@@quiz x4 type=debug lesson=s18-m03-l01
A program reads `data.get("answer", "")`. After a change to the prompt, users see empty answers, and no alarm goes off. What's the actual mistake in the code?

@@options
+ A missing field is quietly turned into an empty answer instead of being reported
- `get` is slower than square brackets
- The field should be called `reply`
- JSON is the wrong format
@@explain
A broken contract has to be loud. Then you need a fallback for the user.

@@quiz x5 type=mc lesson=s18-m03-l02
What's the release ID in this lesson?

@@options
- The date of the release
- The version of the code
- A number that goes up by one
+ A fingerprint calculated from all the fixed parts
@@explain
The same parts give the same ID, on any computer.

@@quiz x6 type=scenario lesson=s18-m03-l02
A new embedding model comes with a new index. The deployment first switches the index, and four minutes later the model for the questions. What happens in between?

@@options
- Nothing, both are only versions
+ Questions are encoded with the old model and searched for in vectors of the new one: the hits are meaningless
- The answers become slower
- The search reports an error in any case
@@explain
Both belong to one release and are switched with one pointer. If the vectors happen to have the same length, there isn't even an error message.

@@quiz x7 type=predict lesson=s18-m03-l02
```python
pointer = ["r1"]
def answer():
    index = pointer[0]
    pointer[0] = "r2"
    prompt = pointer[0]
    return index, prompt
print(answer(), answer())
```

@@options
- `('r1', 'r1') ('r2', 'r2')`
- `('r2', 'r2') ('r2', 'r2')`
+ `('r1', 'r2') ('r2', 'r2')`
- `('r1', 'r2') ('r1', 'r2')`
@@explain
The first request reads the pointer twice and gets a mixture. Read once at the start.

@@quiz x8 type=mc lesson=s18-m03-l02
Only the wording of the prompt for the final answer has changed. Which checks follow?

@@options
+ At least the evaluation of the answer step
- None, it's only text
- A load test of the database
- A new comparison of all embedding models
@@explain
What has to be tested follows from the difference between the two lock files.

@@quiz x9 type=mc lesson=s18-m03-l03
Why have aliases replaced the fixed stages in MLflow?

@@options
- They're quicker to load
- Stages were a security problem
- Aliases change the contents of the model
+ Three fixed stages fit hardly any company; aliases can be named and used freely
@@explain
Several countries, environments, or a champion and a challenger at the same time.

@@quiz x10 type=debug lesson=s18-m03-l03
Two people have promoted at almost the same time. The log shows: 7 → 8, 7 → 9. The champion is 9, although 8 was better. Which safeguard was missing?

@@options
- A longer pause between the promotions
+ Only move the alias if it still points to the version that was compared with
- Deleting version 7
- A larger test set
@@explain
Compare and set. The second promotion would have been refused, since the champion was no longer 7.

@@quiz x11 type=predict lesson=s18-m03-l03
```python
parents = {"m3": "m2", "m2": "m1", "m1": None, "m9": "m1"}
def line(m):
    out = []
    while m:
        out.append(m); m = parents[m]
    return out
print([m for m in parents if "m2" in line(m)])
```

@@options
- `['m2']`
- `['m3', 'm2', 'm1']`
- `['m3', 'm2', 'm1', 'm9']`
+ `['m3', 'm2']`
@@explain
If `m2` is contaminated, it concerns `m2` itself and everything trained from it. `m9` comes from `m1` directly.

@@quiz x12 type=scenario lesson=s18-m03-l03
A service loads `models:/router@champion` once at the start and runs for three weeks. After a promotion, nothing changes. Why, and what do you do?

@@options
- The alias is broken; set it again
- MLflow needs a day
+ The service has never asked again; let it ask regularly, or restart it with the promotion
- The new model is the same
@@explain
Moving an alias doesn't send any message. And the version number resolved belongs in every trace.

@@quiz x13 type=mc lesson=s18-m03-l04
Which of these may a challenger in shadow mode do?

@@options
- Send a confirmation email to the customer
+ Look up opening hours, if reading has no effects
- Cancel an order, if it's sure
- Answer the user if the champion is slow
@@explain
No effects. Tools that change something only write down what they would do.

@@quiz x14 type=scenario lesson=s18-m03-l04
In shadow mode, 2,000 requests, 60 differences, the challenger wins 31 to 27 (2 times neither). What do you conclude?

@@options
+ No difference has been shown; decide by other criteria (cost, speed), or collect more
- The challenger is better, 31 is more than 27
- The champion is better
- The shadow was broken
@@explain
31 to 27 is a normal result of coin tosses. That both agree in 97% of the cases is also a finding.

@@quiz x15 type=predict lesson=s18-m03-l04
```python
releases = {"previous": {1}, "next": {1, 2}, "after next": {1, 2, 3}}
def may_write(running, back):
    return max(releases[running] & releases[back])
print(may_write("next", "previous"), may_write("after next", "next"))
```

@@options
- `2 3`
- `1 1`
- `2 2`
+ `1 2`
@@explain
Only what the release you may go back to can read is written. So the new format comes one release later.

@@quiz x16 type=debug lesson=s18-m03-l05
Somebody ran `dvc gc --workspace` to make room. Now, `git checkout v1.0` followed by `dvc checkout` reports missing files, and `dvc pull` doesn't help either. What happened?

@@options
- Git deleted the labels
- `dvc checkout` doesn't work with tags
+ The contents of the old versions were only in the local cache and had never been pushed
- The MD5 values are wrong
@@explain
First `dvc push --all-commits` (or check what's missing in the remote), then clear up.

@@quiz x17 type=mc lesson=s18-m03-l05
You change one of 10,000 pictures in a folder managed by DVC. What's new in the store?

@@options
+ The one picture and a new list of the folder
- All 10,000 pictures
- Only the changed pixels
- Nothing until the next `git push`
@@explain
Each file by its contents. The list has changed, so it gets a new address too.

@@quiz x18 type=predict lesson=s18-m03-l05
```python
label = {"a.csv": "h1", "b.csv": "h2", "c.csv": "h2"}
cache, remote = {"h1"}, {"h1", "h2"}
need = set(label.values())
print(sorted(need - cache), sorted(need - remote))
```

@@options
- `['h2', 'h2'] []`
+ `['h2'] []`
- `[] ['h2']`
- `['h1', 'h2'] []`
@@explain
`pull` fetches `h2` once, both files are created from it. `push` has nothing to do.

@@quiz x19 type=mc lesson=s18-m03-l06
A step is run again but produces exactly the same output. What happens to the following steps?

@@options
- They run too, since their supplier ran
- They're deleted
- DVC reports an error
+ They're skipped, as far as nothing else has changed for them
@@explain
What counts is the contents of the inputs, not that something was calculated.

@@quiz x20 type=debug lesson=s18-m03-l06
With every `dvc repro`, all seven steps run, though nobody has changed anything. The first step writes `created: <time>` into the first line of its output. But why does it run itself?

@@options
- Because of the time in its own output
+ That line doesn't explain it: there must be an input, parameter or output that differs from the receipt; for example, somebody overwrites the output or an input each time
- DVC always runs the first step
- Because seven steps are too many
@@explain
The time explains why the **following** steps run as soon as the first one does. For the first one itself, `dvc status` shows what's different.

@@quiz x21 type=scenario lesson=s18-m03-l06
A step calls a model at a provider. `dvc repro` skips it. Yesterday, the provider changed the model behind the name. What follows?

@@options
- DVC notices it by itself
- The outputs are wrong and have to be deleted
- Steps with a network aren't permitted
+ DVC can't see that; use a model name with a date as a parameter, and repeat the step on purpose if needed
@@explain
An input outside your files is invisible. Make it visible as far as you can.

@@exercise c1 level=challenge lesson=s18-m03-l02 title="Parts that fit together"
Write `solve(wanted, catalogue)`. It looks for a combination of versions in which all parts fit together.

- `catalogue`: dict part → list of `{"v": tuple, "needs": {part: (from, below)}}`. `needs` means: this part must be included too, with a version `from <= v < below`. `below` can be `None` (no upper limit). The order of the list means nothing.
- `wanted`: list of `(part, from, below)`, as above; the same part may occur several times (then everything applies at once).
- The search is fixed: 1. Take the next part without a version: first the wanted ones in the order of `wanted`, then the alphabetically smallest of those needed by the versions chosen so far. 2. Try its versions from the highest to the lowest. A version fits if it satisfies **all** the conditions known so far (from `wanted` and from the versions chosen), and if its own `needs` agree with the versions **already chosen**. 3. If none fits: back to the previous part and its next version. The first complete solution counts.
- Return `(solution, tried)`. `solution`: dict part → version, only with the parts that are really needed, in the order of choice. `tried`: number of versions that were chosen on the way (put in place), including those that were taken back later.
- No solution, or a needed part that's missing in the catalogue: the search treats this as "no version fits"; if nothing is left at the end: `LookupError`.

@@starter
def solve(wanted, catalogue):
    pass

@@check
def K(**parts): return {p: [{"v": v, "needs": n} for v, n in vs] for p, vs in parts.items()}
C = K(app=[((1, 0), {"prompt": ((1,), (2,))}), ((2, 0), {"prompt": ((2,), (3,)), "index": ((5,), None)})], prompt=[((1, 4), {}), ((2, 0), {"model": ((3,), None)}), ((2, 1), {"model": ((4,), None)})], model=[((3, 0), {}), ((4, 0), {"tools": ((1,), None)})], index=[((5, 0), {"embed": ((1,), (2,))}), ((6, 0), {"embed": ((2,), None)})], embed=[((1, 0), {}), ((2, 0), {})], tools=[((0, 9), {})])
s, n = solve([("app", (1,), None)], C); assert s == {"app": (2, 0), "index": (6, 0), "embed": (2, 0), "prompt": (2, 0), "model": (3, 0)} and list(s) == ["app", "index", "embed", "prompt", "model"], s
assert n == 8, n
s, n = solve([("app", (1,), None), ("embed", (1,), (2,))], C); assert s == {"app": (2, 0), "embed": (1, 0), "index": (5, 0), "prompt": (2, 0), "model": (3, 0)} and n == 8, (s, n)
assert solve([("prompt", (1,), None), ("prompt", (0,), (2,))], C) == ({"prompt": (1, 4)}, 1) and solve([], C) == ({}, 0)
R = K(a=[((2,), {"b": ((1,), None)}), ((1,), {})], b=[((1,), {"a": ((1,), (2,))}), ((3,), {"zz": ((1,), None)})]); assert solve([("a", (1,), None)], R) == ({"a": (1,)}, 3) and solve([("b", (1,), None)], R) == ({"b": (1,), "a": (1,)}, 3)
for w in ([("app", (1,), None), ("model", (4,), None)], [("nobody", (1,), None)], [("a", (1,), (2,)), ("a", (2,), None)]):
    try: solve(w, {**C, **R}); raise AssertionError("must raise")
    except LookupError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s18-m03-l03 title="Who answered on Tuesday?"
In the traces, there's only `champion` (Mistake 1 from Lesson 3). Reconstruct which version answered. Write `who(log, copies, every, questions, end)`. All times are whole numbers.

- `log`: unsorted list of `(time, action, version)`. `"set"` moves the champion to `version`. `"undo"` (version `None`) takes back the most recent movement that hasn't been taken back yet; the champion is then what it was before it. With nothing to take back: no effect. At the same time: in the order of the list. Before the first entry, there's no champion (`None`).
- `copies`: dict name → time of its start. A copy asks for the alias at its start and then every `every` time units; it sees all movements with a time ≤ the time of asking. It uses what it saw until it asks again.
- `questions`: list of `(time, copy)`.

Return a dict:
- `answers`: for each question, the version used, in the order of `questions` (`None` if the copy hadn't started yet, or saw no champion)
- `mixed`: list of the longest possible intervals `(from, below)` within 0 to `end` in which the copies started so far use at least two different versions (`None` counts as different too)
- `reign`: dict version → total time as champion between 0 and `end` (only versions with more than 0, without `None`)
- `stale`: number of questions answered with a version (not `None`) that at this moment was no longer the champion.

@@starter
def who(log, copies, every, questions, end):
    pass

@@check
L = [(50, "undo", None), (10, "set", 7), (30, "set", 8), (50, "set", 9), (70, "undo", None), (90, "undo", None), (95, "undo", None)]
r = who(L, {"a": 0, "b": 15, "late": 60}, 20, [(5, "a"), (10, "a"), (20, "a"), (34, "b"), (35, "b"), (39, "a"), (54, "b"), (55, "b"), (59, "late"), (60, "late"), (79, "late"), (80, "late"), (109, "a")], 120)
assert r["answers"] == [None, None, 7, 7, 8, 7, 8, 9, None, 9, 9, 7, None], r["answers"]
assert r["reign"] == {7: 40, 8: 20, 9: 20}, r["reign"]
assert r["mixed"] == [(15, 20), (35, 40), (55, 60), (75, 80), (95, 100)] and r["stale"] == 4, r
r = who([(3, "undo", None), (3, "set", 1), (3, "set", 2)], {"x": 0, "y": 3}, 100, [(3, "y"), (50, "x")], 5); assert r == {"answers": [2, None], "mixed": [(3, 5)], "reign": {2: 2}, "stale": 0}
assert who([(0, "set", 1), (2, "set", 1), (4, "undo", None)], {}, 5, [], 9) == {"answers": [], "mixed": [], "reign": {1: 9}, "stale": 0}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s18-m03-l06 title="Fetch or calculate?"
Going back to an old state: some files are still here, some are in the remote, and all others would have to be calculated again. Write `restore(targets, steps, local, remote)`, which finds the **cheapest** way.

- `steps`: dict name → `{"deps": [files], "outs": [files], "cost": number}`; no circles, every file has at most one step that makes it.
- `local`: set of files that are here already (cost nothing). `remote`: dict file → cost of fetching it.
- A file is available if it's local, fetched, or produced by a step that has been run. A step can only be run if all its `deps` are available. A step run costs its `cost` once, no matter how many of its outputs are used.
- Return `{"cost", "fetch", "run"}`: `fetch` sorted; `run` in an executable order (if several are possible: alphabetical at each point). With equal costs, the way with fewer steps wins, then the one whose sorted list of steps is smaller.
- If a target can't be obtained at all: `LookupError`. There are at most 12 steps.

@@starter
def restore(targets, steps, local, remote):
    pass

@@check
T = {"clean": {"deps": ["raw"], "outs": ["clean"], "cost": 5}, "embed": {"deps": ["clean"], "outs": ["vec", "stats"], "cost": 40}, "index": {"deps": ["vec"], "outs": ["idx"], "cost": 10}, "report": {"deps": ["stats", "idx"], "outs": ["page"], "cost": 1}}
f = restore; assert f(["page"], T, {"raw"}, {}) == {"cost": 56, "fetch": [], "run": ["clean", "embed", "index", "report"]} and f(["page"], T, {"raw", "page"}, {"page": 3}) == {"cost": 0, "fetch": [], "run": []}
assert f(["page"], T, {"raw"}, {"idx": 20, "vec": 25, "stats": 2}) == {"cost": 23, "fetch": ["idx", "stats"], "run": ["report"]} and f(["idx", "stats"], T, set(), {"clean": 1, "vec": 30, "stats": 12}) == {"cost": 51, "fetch": ["clean"], "run": ["embed", "index"]}
assert f(["vec"], T, {"clean"}, {"vec": 40}) == {"cost": 40, "fetch": ["vec"], "run": []} and f(["vec", "stats"], T, {"clean"}, {"vec": 25, "stats": 25})["run"] == ["embed"] and f([], T, set(), {}) == {"cost": 0, "fetch": [], "run": []}
Z = {"z": {"deps": [], "outs": ["m"], "cost": 0}, "b": {"deps": ["m"], "outs": ["n"], "cost": 2}, "a": {"deps": ["m"], "outs": ["o"], "cost": 2}, "c": {"deps": ["n", "o"], "outs": ["t"], "cost": 1}}; assert f(["t"], Z, set(), {}) == {"cost": 5, "fetch": [], "run": ["z", "a", "b", "c"]} and f(["t"], Z, set(), {"t": 5, "n": 1}) == {"cost": 4, "fetch": ["n"], "run": ["z", "a", "c"]}
for t, l, r in ((["page"], set(), {"vec": 1}), (["unknown"], {"raw"}, {})):
    try: f(t, T, l, r); raise AssertionError("must raise")
    except LookupError: pass
print("✓ Challenge 3 passed")
