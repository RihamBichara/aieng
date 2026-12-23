@@meta
id: s12-m02-exam
title: "LlamaIndex & Haystack Exam"

@@section intro
This exam checks whether you know the central ideas of LlamaIndex and Haystack, can calculate what an answer costs, and avoid the typical traps.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s12-m02-l01
Which two readers does a node's metadata have by default?

@@options
- The browser and the server
+ The embedding model and the language model
- The splitter and the user
- Only the database
@@explain
For each of them, fields can be hidden separately.

@@quiz x2 type=predict lesson=s12-m02-l01
```python
scores = [0.9, 0.8, 0.79, 0.4]
relevant = {2}
for k in (2, 3):
    print(len(relevant & set(range(k))), end=" ")
```

@@options
- `1 1 `
- `0 0 `
- `1 0 `
+ `0 1 `
@@explain
The relevant hit is in third place. With `top_k = 2`, LlamaIndex's default, it's missing.

@@quiz x3 type=scenario lesson=s12-m02-l01
You search in summaries, but want to answer from the full tables. Which building block helps?

@@options
+ An `IndexNode` with the summary as its text, pointing to the table
- A smaller chunk size
- A higher overlap
- A second user
@@explain
The short text is found, and the object behind it is used.

@@quiz x4 type=debug lesson=s12-m02-l01
After switching the embedding model, a saved index still loads without an error, but the hits look random. What happened?

@@options
- The file is damaged
- The language model has forgotten something
+ The questions are embedded with the new model, the nodes with the old one
- The metadata is missing
@@explain
Vectors of two models can't be compared. Embed everything again, and store the model's name with the index.

@@quiz x5 type=mc lesson=s12-m02-l02
What's the difference between `compact` and `tree_summarize` if all hits fit into one prompt?

@@options
- `tree_summarize` makes twice as many requests
- `compact` leaves out half of them
- `tree_summarize` makes no request
+ None in the number of requests: both make one
@@explain
The ways differ only when several prompts are necessary.

@@quiz x6 type=predict lesson=s12-m02-l02
```python
answers, requests = 9, 9
while answers > 1:
    answers = -(-answers // 3)
    requests += answers
print(requests)
```

@@options
- `9`
- `12`
+ `13`
- `27`
@@explain
9 answers, then 3 summaries, then 1: 9 + 3 + 1.

@@quiz x7 type=scenario lesson=s12-m02-l02
A user waits for an answer from 12 full prompts. Each request takes 3 seconds. Which mode gives the shortest waiting time if a prompt holds 12 answers?

@@options
- `refine`: 36 seconds
+ `tree_summarize`: 6 seconds
- `compact`: 3 seconds
- All the same
@@explain
Twelve requests at the same time, then one summary: two rounds.

@@quiz x8 type=debug lesson=s12-m02-l02
An application uses `simple_summarize`. For long documents, the end is regularly ignored, without an error in the log. Why?

@@options
- The model reads only the beginning
- The documents are in the wrong order
- The timeout is too short
+ This mode cuts each hit so that all of them fit into one prompt
@@explain
Cheap, but with silent loss. For important questions use another mode, or fewer hits.

@@quiz x9 type=mc lesson=s12-m02-l03
How do you build a branch in LlamaIndex Workflows?

@@options
+ A step can return events of different types
- With a table of edges
- With `if` in the constructor
- With two workflows
@@explain
Which step comes next depends on the type of the event returned.

@@quiz x10 type=predict lesson=s12-m02-l03
```python
class A: pass
class B(A): pass
takes = {A: "read", B: "check"}
print(takes[type(B())], isinstance(B(), A))
```

@@options
- `read True`
- `check False`
+ `check True`
- `read False`
@@explain
The assignment by exact type yields "check", although a B is also an A.

@@quiz x11 type=scenario lesson=s12-m02-l03
Chapters are translated in parallel and collected with `collect_events`. The finished book has its chapters in the wrong order. What's missing?

@@options
- A longer timeout
+ A chapter number in the event, by which it's sorted
- More workers
- A better model
@@explain
Results are collected in the order of their arrival.

@@quiz x12 type=debug lesson=s12-m02-l03
A workflow never ends. A step has the annotation `-> Rated | None`, and returns `None` if the model's answer can't be read. What's the consequence?

@@options
- The run is repeated automatically
- `Rated` is sent empty
- The step gets a new worker
+ No event is sent, so nothing follows until the timeout stops the run
@@explain
Every way through a step needs an event, or must really be waiting for more.

@@quiz x13 type=mc lesson=s12-m02-l03
What does `num_workers=3` mean for a step?

@@options
- The step is repeated three times
- Three events are needed
+ At most three events are processed by this step at the same time
- Three models are asked
@@explain
The others wait. This is how you keep to a provider's limits.

@@quiz x14 type=mc lesson=s12-m02-l04
What makes an input of a Haystack component mandatory?

@@options
- Its name begins with an underscore
- It's of type `str`
- It's listed in `__init__`
+ The parameter of `run` has no default value
@@explain
Such inputs must be connected or given, otherwise the pipeline doesn't start.

@@quiz x15 type=predict lesson=s12-m02-l04
```python
connected = {("a", "text")}
results = {"a": {"text": "x", "n": 1}, "b": {"reply": "y"}}
print({c: {k: v for k, v in r.items() if (c, k) not in connected} for c, r in results.items()})
```

@@options
+ `{'a': {'n': 1}, 'b': {'reply': 'y'}}`
- `{'b': {'reply': 'y'}}`
- `{'a': {'text': 'x', 'n': 1}, 'b': {'reply': 'y'}}`
- `{'a': {}, 'b': {}}`
@@explain
Connected outputs don't appear in the result unless you ask for them.

@@quiz x16 type=scenario lesson=s12-m02-l04
A component is to change the documents for its branch only. How do you write it?

@@options
- `documents.clear()`, and fill it again
- `documents.sort()`
+ It builds a new list with new objects, and returns it
- It returns `None`
@@explain
Several branches can receive the same object.

@@quiz x17 type=debug lesson=s12-m02-l04
All components declare `Any` as the type of their inputs and outputs. An error is only noticed in operation. Why?

@@options
- `Any` is slow
+ With `Any`, everything fits everything, so the check when connecting finds nothing
- `Any` is forbidden in Haystack
- The components run in the wrong order
@@explain
Precise types are what makes the check worthwhile.

@@quiz x18 type=mc lesson=s12-m02-l05
What belongs at the end of a list of routes?

@@options
- The most frequent route
- An empty condition
- A route that calls the model
+ A route that's always true, for everything unforeseen
@@explain
Otherwise a rare value leads to an exception, or is lost.

@@quiz x19 type=predict lesson=s12-m02-l05
```python
attempts, limit = 0, 3
while True:
    attempts += 1
    ok = attempts >= 5
    if ok or attempts == limit:
        break
print("valid" if ok else "gave_up", attempts)
```

@@options
- `valid 5`
- `valid 3`
+ `gave_up 3`
- `gave_up 5`
@@explain
The fifth attempt would have been right, but three are the limit.

@@quiz x20 type=scenario lesson=s12-m02-l05
Customers may upload pipelines as YAML files. What's the most important precaution?

@@options
- A maximum file size
+ Only components from a fixed list may be loaded
- A nice error message
- YAML instead of JSON
@@explain
Class names in a file decide on which code is run. Size limits are useful as well, but don't solve this problem.

@@quiz x21 type=debug lesson=s12-m02-l05
In a repair loop, the model makes exactly the same mistake three times. The loop always sends the original prompt. What's missing?

@@options
+ The validator's error message in the next prompt
- A fourth attempt
- A second validator
- A larger window
@@explain
Without new information, there's no reason for a different answer.

@@exercise c1 level=challenge lesson=s12-m02-l02 title="Citations that survive the tree"
When summarising in a tree, sources are usually lost. Write `tree_with_sources(hits, ask, fan_in=3)`, which carries them along.

- `hits`: list of dicts `{"id", "text"}`. `ask(kind, items)` is the model: `kind` is `"answer"` or `"summarize"`, `items` a list of dicts `{"label", "text"}` with labels `"1"`, `"2"`, … (numbered anew in each request). It returns a list of statements `{"text", "cites": [labels]}`.
- **Level 0:** groups of `fan_in` hits in order, one request `"answer"` per group.
- **Every further level:** as long as there's more than one group, groups of `fan_in` groups are combined: one request `"summarize"`, whose items are **all statements** of the groups in order (without those whose sources are empty). A group of one is passed on without a request.
- After each request, translate the labels: at level 0 into the IDs of the hits, above that into the sources of the cited statements. Each statement then has `sources`: a list of the IDs without duplicates, in the order of first mention.
- Unknown labels are ignored and counted. A statement without a valid source is **dropped** and counted (before the next level).

Return `{"statements": [{"text", "sources"}], "requests", "bad_labels", "dropped"}`. If a combined request has no items, no request is made, and the group is empty. Without hits: everything empty or 0.

@@starter
def tree_with_sources(hits, ask, fan_in=3):
    pass
@@check
H = [{"id": i, "text": i.upper()} for i in "abcdefg"]; log = []
def ask(kind, items):
    log.append((kind, [i["label"] for i in items], [i["text"] for i in items]))
    if kind == "answer": return [{"text": "+".join(i["text"] for i in items), "cites": [i["label"] for i in items]}, {"text": "claim", "cites": ["9"]}]
    return [{"text": "&".join(i["text"] for i in items), "cites": [items[-1]["label"], items[0]["label"], items[0]["label"], "x"]}]
r = tree_with_sources(H, ask); assert r == {"statements": [{"text": "A+B+C&D+E+F&G", "sources": ["g", "a", "b", "c"]}], "requests": 4, "bad_labels": 4, "dropped": 3}, r
assert log[0] == ("answer", ["1", "2", "3"], ["A", "B", "C"]) and log[-1] == ("summarize", ["1", "2", "3"], ["A+B+C", "D+E+F", "G"])
r = tree_with_sources(H[:5], ask, fan_in=2); assert r["requests"] == 5 and r["statements"][0]["sources"] == ["e", "c", "d", "a", "b"], r
assert tree_with_sources([], ask) == {"statements": [], "requests": 0, "bad_labels": 0, "dropped": 0} and tree_with_sources(H[:2], ask)["statements"] == [{"text": "A+B", "sources": ["a", "b"]}]
n = []; r = tree_with_sources(H, lambda k, i: n.append(k) or [{"text": "t", "cites": []}]); assert r == {"statements": [], "requests": 3, "bad_labels": 0, "dropped": 3} and n == ["answer"] * 3
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m02-l04 title="The longest way through the pipeline"
Some components of a pipeline take a long time. Write `schedule(components, connections, workers)`. It calculates how long a run takes when components without mutual dependency run at the same time.

- `components`: dict name → seconds (≥ 0). `connections`: list of `(from, to)`; duplicates are possible.
- At most `workers` components run at the same time. A component is ready when all its predecessors have finished.
- If a slot is free, the ready component with the **longest remaining way** starts: its own time plus the largest sum along a way of successors to the end. If equal, the one that's earliest in `components`. Everything that ends at time `t` is dealt with before something starts at `t`.
- Circle: `ValueError`.

Return `{"start": {name: time}, "total": time, "critical": [names]}`. `critical` is the way with the largest sum from beginning to end, **independent** of the workers; at each branch, if equal, the component earliest in `components`. Without components: total 0 and an empty list.

@@starter
def schedule(components, connections, workers):
    pass
@@check
C = {"clean": 1, "bm25": 2, "vector": 5, "join": 1, "rank": 4, "log": 3}; K = [("clean", "bm25"), ("clean", "vector"), ("bm25", "join"), ("vector", "join"), ("join", "rank"), ("clean", "log"), ("clean", "log")]
r = schedule(C, K, 9); assert r == {"start": {"clean": 0, "bm25": 1, "vector": 1, "join": 6, "rank": 7, "log": 1}, "total": 11, "critical": ["clean", "vector", "join", "rank"]}, r
r = schedule(C, K, 2); assert r["total"] == 11 and r["start"]["log"] == 3 and r["start"]["bm25"] == 1; r = schedule(C, K, 1); assert r["total"] == 16 and r["start"] == {"clean": 0, "vector": 1, "bm25": 6, "join": 8, "rank": 9, "log": 13}, r
assert schedule({}, [], 3) == {"start": {}, "total": 0, "critical": []} and schedule({"a": 2, "b": 2, "c": 2}, [], 2) == {"start": {"a": 0, "b": 0, "c": 2}, "total": 4, "critical": ["a"]} and schedule({"b": 1, "a": 0, "c": 1}, [("a", "b"), ("a", "c")], 5)["critical"] == ["a", "b"]
for bad in ([("a", "b"), ("b", "a")], [("a", "a")]):
    try: schedule({"a": 1, "b": 1}, bad, 1); assert False
    except ValueError: pass
r = schedule({"x": 0, "y": 0, "z": 3}, [("x", "y"), ("y", "z")], 1); assert r == {"start": {"x": 0, "y": 0, "z": 0}, "total": 3, "critical": ["x", "y", "z"]}, r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m02-l03 title="Can this workflow get stuck?"
Write `analyse(steps)`. It examines a workflow with events without running it. `steps` is a dict name → dict with `takes` (list of event names; the step runs as soon as **one** of them arrives) and `ways`: a list of the possible results of a run. Each one is a list of the events that are sent on this way (possibly empty). `collect` (optional): dict event → number; the step then waits until this many events of each kind have arrived, instead of running with each one.

A run has a set of events "on the way" (with their number). At the beginning: one `"Start"`. In each round, choose any step that can run: one event from `takes` (or the complete collection) is consumed, and one of its `ways` is sent. If `"Stop"` is among them, the run has ended well. If no step can run and `"Stop"` wasn't sent, it's **stuck**.

Each event is taken by at most one step (guaranteed). Return `{"can_stop": bool, "stuck": …}`:

- `can_stop`: is there a sequence that reaches `"Stop"`?
- `stuck`: the remaining events of a stuck state as a dict event → number, for the stuck run with the **fewest** rounds (if equal: the smallest sorted list of `(event, number)`). `None` if no run gets stuck.

At most 12 events are on the way at the same time; states with more aren't followed further.

@@starter
def analyse(steps):
    pass
@@check
S = lambda t, *w, **c: {"takes": t, "ways": [list(x) for x in w], **({"collect": c} if c else {})}
assert analyse({"a": S(["Start"], ["F"]), "b": S(["F"], ["Stop"])}) == {"can_stop": True, "stuck": None} and analyse({}) == {"can_stop": False, "stuck": {"Start": 1}} and analyse({"a": S(["Start"], ["X"])}) == {"can_stop": False, "stuck": {"X": 1}}
W = {"split": S(["Start"], ["T", "T", "T"]), "read": S(["T"], ["R"], []), "join": S(["R"], ["Stop"], R=3)}; assert analyse(W) == {"can_stop": True, "stuck": {}}, analyse(W)
assert analyse({**W, "read": S(["T"], ["R"])}) == {"can_stop": True, "stuck": None} and analyse({**W, "split": S(["Start"], ["T", "T"]), "read": S(["T"], ["R"])}) == {"can_stop": False, "stuck": {"R": 2}}
assert analyse({"w": S(["Start", "Again"], ["D"]), "r": S(["D"], ["Again"], ["Stop"])}) == {"can_stop": True, "stuck": None} and analyse({"w": S(["Start", "Again"], ["Again"])}) == {"can_stop": False, "stuck": None} and analyse({"a": S(["Start"], ["Start", "X"])}) == {"can_stop": False, "stuck": None}
r = analyse({"a": S(["Start"], ["B", "Q"], ["A", "Q"], ["L"]), "l": S(["L"], [])}); assert r["stuck"] == {"A": 1, "Q": 1}, r
r = analyse({"s": S(["Start"], ["A", "B"]), "a": S(["A"], ["X"]), "b": S(["B"], ["Y"], []), "j": S(["X", "Y"], ["Stop"], X=1, Y=1)}); assert r == {"can_stop": True, "stuck": {"X": 1}}, r
print("✓ Challenge 3 passed")
