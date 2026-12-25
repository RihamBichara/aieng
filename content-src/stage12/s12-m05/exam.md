@@meta
id: s12-m05-exam
title: "Orchestration & Choice Exam"

@@section intro
This exam checks whether you can run workflows on a schedule and through crashes, keep repetitions and hidden requests under control, and choose a framework that you can leave again.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s12-m05-l01
What does a scheduled run belong to?

@@options
- The moment at which it's executed
- The worker that executes it
+ An interval of data, for example 4 March
- The person who started it
@@explain
So a repetition five days later still processes the right day.

@@quiz x2 type=predict lesson=s12-m05-l01
```python
table = []
def replace(day, rows):
    table[:] = [r for r in table if r[0] != day] + [(day, x) for x in rows]
replace(4, [1, 2])
replace(5, [3])
replace(4, [9])
print(len(table), sum(x for _, x in table))
```

@@options
+ `2 12`
- `4 15`
- `3 15`
- `2 10`
@@explain
Day 4 is replaced, not extended. 3 and 9 are left.

@@quiz x3 type=debug lesson=s12-m05-l01
After a branch, only one of two ways runs. The task behind both is always skipped, although nothing failed. What's the cause?

@@options
- Too few workers
- The task has no repetitions
- The interval is empty
+ With the default rule, all tasks before it must succeed, and a skipped one hasn't
@@explain
For a join behind a branch, `none_failed_min_one_success` fits.

@@quiz x4 type=scenario lesson=s12-m05-l01
A chat application is to start an Airflow workflow for each user's question. What's your objection?

@@options
- Airflow can't call models
+ Schedulers are made for planned work; starting tasks often takes seconds, and a user is waiting
- A workflow may only have one task
- Questions have no interval, so they can't be stored
@@explain
Use an ordinary service for it. The nightly update of the index is a good task for the scheduler.

@@quiz x5 type=mc lesson=s12-m05-l02
Why must workflow code in a durable engine be deterministic?

@@options
- So it runs faster
- Because models are deterministic
+ Because it's run again from the beginning after a crash, and must give the same commands as in the history
- So it needs less memory
@@explain
Everything uncertain belongs in activities, whose results are stored.

@@quiz x6 type=predict lesson=s12-m05-l02
```python
history = ["a", "b"]
code = ["a", "x", "b"]
result = next((i for i, (h, c) in enumerate(zip(history, code)) if h != c), "ok")
print(result, code[len(history):])
```

@@options
- `ok ['b']`
+ `1 ['b']`
- `2 ['b']`
- `1 ['x', 'b']`
@@explain
At position 1, the history says `b`, and the new code says `x`. The replay stops there.

@@quiz x7 type=scenario lesson=s12-m05-l02
500 runs wait for approvals. You want to insert a new step before the approval. How do you do it without breaking them?

@@options
+ With a patch marker: old runs take the old path, new ones the new path
- Restart all 500
- Delete the histories
- Insert the step, since the engine adapts itself
@@explain
The marker may only be removed when no old run is left.

@@quiz x8 type=debug lesson=s12-m05-l02
An activity sends an email. In rare cases, customers get it twice. The engine works without errors. Why?

@@options
- The email server is slow
- The history is too long
- Two workflows have the same name
+ The worker crashed after sending, but before reporting the result, so the activity was repeated
@@explain
At least once is the guarantee. An idempotency key takes care of the rest.

@@quiz x9 type=mc lesson=s12-m05-l03
Three nested layers each make up to 3 attempts. How do you reduce 27 requests to 3 without losing the protection?

@@options
- By a shorter prompt
- By a longer timeout
+ By switching off repetitions in two of the layers
- By a second gateway
@@explain
Exactly one layer repeats, as close to the request as possible.

@@quiz x10 type=predict lesson=s12-m05-l03
```python
account, sent = 2.0, 0
for user in range(5):
    sent += 1
    while account >= 1:
        account -= 1
        sent += 1
print(sent, account)
```

@@options
- `15 0.0`
- `5 2.0`
+ `7 0.0`
- `10 0.0`
@@explain
Nothing succeeds, so nothing is paid in. After two repetitions, the budget is used up, and the other users cause one request each.

@@quiz x11 type=scenario lesson=s12-m05-l03
A user sees an error after 30 seconds. In the log, the gateway goes on sending requests for another 40 seconds. What's missing?

@@options
- A larger model
+ A deadline that's passed on to the inner layers
- A faster network
- More fallbacks
@@explain
Work that nobody is waiting for any more costs money, and adds to the load.

@@quiz x12 type=debug lesson=s12-m05-l03
Your gateway package was updated automatically in the night, and in the morning unknown requests appear on your provider account. What do you do first?

@@options
- Restart the gateway
- Write a better prompt
- Raise the budget
+ Replace all keys that the gateway knew, remove the version, and examine what happened
@@explain
A gateway knows all the real keys. Pinned versions with hashes reduce this risk.

@@quiz x13 type=mc lesson=s12-m05-l04
Which way of looking works with nearly every framework and any programming language?

@@options
- Reading its source code
+ A stand-in server to which the `base_url` points
- Its debug mode
- Asking the model for its system prompt
@@explain
It sees exactly what's sent, including repetitions.

@@quiz x14 type=predict lesson=s12-m05-l04
```python
old = {"model": "m", "temperature": 0.1}
new = {"model": "m", "stop": ["\n"]}
print(sorted(k for k in {**old, **new} if old.get(k) != new.get(k)))
```

@@options
- `['stop']`
- `['temperature']`
- `['model', 'stop', 'temperature']`
+ `['stop', 'temperature']`
@@explain
One setting has disappeared, one is new. Both can change the behaviour.

@@quiz x15 type=scenario lesson=s12-m05-l04
Your evaluation gets worse after updating a framework, but your code hasn't changed. What's the quickest way to the cause?

@@options
+ Compare the recorded requests before and after the update
- Train a new model
- Ask more test users
- Read all release notes of the last two years
@@explain
If the prompt or a setting has changed, you see it at once in the difference.

@@quiz x16 type=debug lesson=s12-m05-l04
You've set `HAYSTACK_TELEMETRY_ENABLED` in the middle of your program, after the imports. In the network log, connections to a foreign address still appear. What's the likely reason?

@@options
- The variable is only for servers
- The network log is wrong
+ The library read the switch when it was imported
- Telemetry can't be switched off
@@explain
Set such variables in the environment, before the program starts.

@@quiz x17 type=mc lesson=s12-m05-l05
What's a port in "ports and adapters"?

@@options
- A number between 1 and 65535
+ An interface in the words of your product, behind which a framework can be exchanged
- A tool for copying data
- The entrance of a data centre
@@explain
The adapter translates between the port and the framework.

@@quiz x18 type=predict lesson=s12-m05-l05
```python
must = {"A": True, "B": False, "C": True}
points = {"A": 6, "B": 9, "C": 7}
allowed = [k for k in points if must[k]]
print(max(allowed, key=points.get), len(allowed))
```

@@options
- `B 3`
- `B 2`
- `A 2`
+ `C 2`
@@explain
B is out, however many points it has.

@@quiz x19 type=scenario lesson=s12-m05-l05
In a comparison, framework A is ahead with 7.4 to 7.3 points. If you change one weight from 3 to 4, B is ahead. What do you report?

@@options
- A has won
- B has won
+ Both are practically equal by these criteria; another reason or a trial must decide
- The table is wrong
@@explain
The weights are estimates. A decision that depends on them so strongly isn't firm.

@@quiz x20 type=debug lesson=s12-m05-l05
The boundary around the framework exists, and yet a colleague's change in the core breaks when the framework is updated. How do you find such places automatically?

@@options
+ With a test that looks at the imports of all files outside the adapters
- By reading the code once a year
- With a larger number of adapters
- By renaming the framework
@@explain
A rule that no test watches over is forgotten after a few months.

@@quiz x21 type=mc lesson=s12-m05-l05
What's usually the hardest thing to take along when leaving a framework?

@@options
- Tools written as ordinary functions
- Your evaluation from outside
- Documents in your own database
+ Stored states in the framework's format, and prompts that rely on its hidden templates
@@explain
Keep long-lived data in your own format, and know the complete prompts.

@@exercise c1 level=challenge lesson=s12-m05-l01 title="What has to be calculated again?"
Data has changed, code has changed, and some runs are missing. Write `to_run(tasks, intervals, done, versions, window=None)`.

- `tasks`: dict task → list of the tasks before it (no cycles).
- `intervals`: list of intervals in chronological order.
- `done`: dict `(task, interval)` → `{"at": time, "version": v}` for successful runs.
- `versions`: dict task → current version of its code.
- `window`: dict task → number of intervals that this task reads from each task before it: 1 means only the same one, 7 the same one and the 6 before it. Missing: 1. Intervals before the first in the list don't count.

A pair (task, interval) must run, with the first reason that applies:

1. `"missing"`: not in `done`
2. `"version"`: it ran with another version
3. `"input runs"`: one of the pairs it reads must run itself
4. `"input newer"`: one of the pairs it reads has a later `at` than itself

Return a list of `(task, interval, reason)` in an order in which it can be executed: by interval; within an interval, always the alphabetically first task whose predecessors in `tasks` have all had their turn in this interval already (no matter whether they must run).

@@starter
def to_run(tasks, intervals, done, versions, window=None):
    pass
@@check
T = {"report": ["clean", "avg"], "clean": ["load"], "avg": ["clean"], "load": [], "aside": []}; V = {t: 1 for t in T}; D = ["d1", "d2", "d3", "d4"]
full = lambda: {(t, d): {"at": 10 * i + k, "version": 1} for i, d in enumerate(D) for k, t in enumerate(["load", "aside", "clean", "avg", "report"])}
assert to_run(T, D, full(), V) == [] and to_run(T, D, full(), V, {"avg": 3}) == []
x = full(); del x["clean", "d2"]; assert to_run(T, D, x, V) == [("clean", "d2", "missing"), ("avg", "d2", "input runs"), ("report", "d2", "input runs")]
assert to_run(T, D, x, V, {"avg": 2}) == [("clean", "d2", "missing"), ("avg", "d2", "input runs"), ("report", "d2", "input runs"), ("avg", "d3", "input runs"), ("report", "d3", "input runs")]
y = full(); y["load", "d3"]["at"] = 99; assert to_run(T, D, y, V) == [("clean", "d3", "input newer"), ("avg", "d3", "input runs"), ("report", "d3", "input runs")]
z = full(); z["clean", "d1"]["at"] = 15; assert to_run(T, D, z, V, {"avg": 9}) == [("avg", "d1", "input newer"), ("report", "d1", "input runs"), ("avg", "d2", "input newer"), ("report", "d2", "input runs")], to_run(T, D, z, V, {"avg": 9})
assert to_run(T, ["d1"], {}, V) == [(t, "d1", "missing") for t in ("aside", "load", "clean", "avg", "report")] and to_run(T, D, full(), {**V, "report": 2}) == [("report", d, "version") for d in D] and to_run({}, D, {}, {}) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m05-l02 title="Durable: several things at once, deadlines, a fresh start"
Write `advance(run, workflow, activities, now)`. `run` is a dict that only contains what JSON can represent: `{"input", "history", "signals"}`; `history` starts as a list `[]`, and `signals` is a dict name → list of values. You change `run`, but it must remain usable after `json.loads(json.dumps(run))` at any time.

`workflow(input)` returns a generator. It yields commands, and receives results with `send`:

- `("all", [[name, arg], …])`: run all these activities (`activities[name](arg)`), in this order. If one raises an exception, the others are still run. Only failed ones are repeated the next time. The result is the list of results.
- `("wait", signal, seconds)`: result is the first value from `signals[signal]` (it's removed), or `None` if the time is over. The deadline is counted from the first time this command was reached. A value that's there counts even if the deadline has passed.

The workflow ends with `return value`. If `value` is a list `["again", x]`, then the run starts afresh: `input` becomes `x`, `history` is emptied, the signals remain, and it goes on at once.

Finished commands aren't executed again. If the command at a position is different from the one in the history (compare as JSON), raise `ValueError(position)`.

Return: `("done", value)`; `("waiting", signal, deadline)`; or `("failed", [names])` with the names of the activities that failed this time, in order.

@@starter
def advance(run, workflow, activities, now):
    pass
@@check
import json
ran, bad = [], set()
def act(n):
    def f(a):
        ran.append(n + str(a))
        if n in bad: raise OSError(n)
        return None if a == 0 else n * a
    return f
A = {n: act(n) for n in "xyz"}
def wf(i):
    a = yield ("all", [["x", i], ["y", 1], ["z", 0]])
    s = yield ("wait", "ok", 60)
    b = yield ("all", [])
    if s == "more": return ["again", i + 1]
    t = yield ("wait", "ok", 5)
    return [a, s, b, t]
def go(r, now, w=wf):
    out = advance(r, w, A, now); r2 = json.loads(json.dumps(r)); r.clear(); r.update(r2); return out
R = {"input": 1, "history": [], "signals": {}}; bad.update("xz")
assert go(R, 0) == ("failed", ["x", "z"]) and ran == ["x1", "y1", "z0"]; bad.clear(); bad.add("x"); assert go(R, 1) == ("failed", ["x"]) and ran[3:] == ["x1", "z0"]; bad.clear(); ran.clear()
assert go(R, 10) == ("waiting", "ok", 70) and ran == ["x1"] and go(R, 69) == ("waiting", "ok", 70); R["signals"]["ok"] = ["more", "yes"]
assert go(R, 75) == ("waiting", "ok", 80) and ran == ["x1", "x2", "y1", "z0"] and R["input"] == 2 and R["signals"] == {"ok": []}, R
assert go(R, 80) == ("done", [["xx", "y", None], "yes", [], None]) and go(R, 999) == ("done", [["xx", "y", None], "yes", [], None]) and len(ran) == 4
def other(i):
    a = yield ("all", [["x", i], ["y", 1], ["z", 0]])
    s = yield ("wait", "ok", 61)
try: go(R, 0, other); assert False
except ValueError as e: assert e.args[0] == 1
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m05-l03 title="What did the outage cost?"
You've recorded all requests at the edge. Write `analyse(log, deadlines, slots)`.

`log` is a list (in any order) of dicts `question`, `body` (text), `start`, `end`, `ok` (truth value), `cost`. `deadlines` is a dict question → point in time (missing: none).

For each request, find **one** class; the first that applies counts, in the order of `start` (if equal, order of the list):

1. `"late"`: starts at or after the deadline of its question
2. `"duplicate"`: for the same question and the same body, an earlier request succeeded that had ended by the time this one starts (`end <= start`)
3. `"overlap"`: for the same question and the same body, another request that started earlier (or at the same time, but before it in this order) is still running (`end > start`)
4. `"retry"`: there was an earlier request with the same question and body
5. `"first"`: all others

Return a dict:

- `"classes"`: dict class → number (all five)
- `"wasted"`: cost of all requests that are late, duplicate or overlapping, plus those of the classes first and retry that failed; rounded to 6 places
- `"factor"`: requests per different pair (question, body), rounded to 2 places (0 for an empty log)
- `"peak"`: the largest number of requests running at the same time (one that ends at `t` no longer counts at `t`; one with `start == end` never counts)
- `"over"`: total time during which more than `slots` were running
- `"worst"`: the question with the most requests (if equal, the alphabetically first), `None` for an empty log

@@starter
def analyse(log, deadlines, slots):
    pass
@@check
r = lambda q, b, s, e, ok=True, c=1.0: {"question": q, "body": b, "start": s, "end": e, "ok": ok, "cost": c}
L = [r("q1", "a", 0, 2, False, 0.5), r("q1", "a", 3, 8), r("q1", "a", 5, 6, False, 0.1), r("q1", "a", 8, 9, True, 2.0), r("q1", "b", 5, 7, True, 4.0), r("q1", "a", 10, 12, False, 0.25), r("q2", "a", 5, 9, True, 8.0), r("q2", "a", 9, 9, False, 0.0)]
a = analyse(L, {"q1": 10}, 2); assert a == {"classes": {"late": 1, "duplicate": 2, "overlap": 1, "retry": 1, "first": 3}, "wasted": round(0.5 + 0.1 + 2 + 0.25, 6), "factor": 2.67, "peak": 4, "over": 2, "worst": "q1"}, a
assert analyse(L[::-1], {"q1": 10}, 2) == a and analyse([], {}, 1) == {"classes": {"late": 0, "duplicate": 0, "overlap": 0, "retry": 0, "first": 0}, "wasted": 0, "factor": 0, "peak": 0, "over": 0, "worst": None}
b = analyse([r("z", "a", 0, 4), r("z", "a", 0, 4), r("a", "a", 4, 5), r("a", "a", 4, 4)], {"a": 4}, 1); assert b["classes"] == {"late": 2, "duplicate": 0, "overlap": 1, "retry": 0, "first": 1} and b["peak"] == 2 and b["over"] == 4 and b["worst"] == "a" and b["wasted"] == 3
print("✓ Challenge 3 passed")
