@@meta
id: s11-m03-exam
title: "Memory, State & Workflows Exam"

@@section intro
This exam checks whether you can keep long runs within the context, remember across sessions, store and restore the state of an agent, and arrange steps in workflows and graphs.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s11-m03-l01
What should be cleared out of a long history first?

@@options
- The task
- Decisions with reasons
+ Old tool results that can be fetched again
- The tool definitions
@@explain
They take up most of the space, and they're the easiest to get back.

@@quiz x2 type=predict lesson=s11-m03-l01
```python
total, cleared = 0, 0
for size in [30, 30, 30, 30, 30]:
    total += size
    if total > 100:
        total, cleared = 40, cleared + 1
print(total, cleared)
```

@@options
+ `70 1`
- `40 1`
- `150 0`
- `40 2`
@@explain
After the fourth result, the total is 120, so it's cleared down to 40. The fifth one makes 70.

@@quiz x3 type=scenario lesson=s11-m03-l01
A new context begins with the summary of the old one. The agent then writes its result to the wrong path. In the old history the path was right. What do you improve?

@@options
- A larger model for each step
- No summaries any more
- A higher temperature for the summary
+ Fixed sections in the handover, with paths and names taken over literally, and a check in the code
@@explain
After a handover, the agent knows only what's in it.

@@quiz x4 type=mc lesson=s11-m03-l02
"For imports, always check the encoding first; helped in 9 of 10 cases." What is this?

@@options
- An episode
+ A procedure with a success rate
- A fact with a period of validity
- A system prompt
@@explain
It says how something is done, and the rate shows whether it's still worth it.

@@quiz x5 type=debug lesson=s11-m03-l02
A memory stores `contact = Ben` with the date of storing. Yesterday, the agent read an old report from last year, and now the contact is "Ada" again. What's the mistake?

@@options
- The report was too long
- Two contacts aren't permitted
+ The time of storing was used, instead of the time from which the value was true
- The key is too short
@@explain
An old report read today isn't newer than last month's message.

@@quiz x6 type=scenario lesson=s11-m03-l02
An agent for support reads tickets from strangers, and may write to its long-term memory. Which rule is the most important?

@@options
- Store as much as possible
- Shorten each entry to 100 characters
- Only write in the evening
+ Store the origin, and never turn foreign text into procedures automatically
@@explain
Otherwise a single manipulated ticket acts on all future sessions.

@@quiz x7 type=mc lesson=s11-m03-l03
What should a reducer **not** do?

@@options
+ Ask a model for the next step
- Return a new state
- Append a text to a list
- Raise an error if the event doesn't fit
@@explain
It calculates only. The model's answer comes in as an event.

@@quiz x8 type=predict lesson=s11-m03-l03
```python
NEXT = {("open", "pay"): "paid", ("paid", "ship"): "sent", ("open", "cancel"): "cancelled"}
status = "open"
for event in ("ship", "pay", "cancel", "ship"):
    status = NEXT.get((status, event), status)
print(status)
```

@@options
- `cancelled`
- `paid`
+ `sent`
- `open`
@@explain
"ship" doesn't fit "open", and "cancel" doesn't fit "paid". Both are ignored.

@@quiz x9 type=debug lesson=s11-m03-l03
A new view is to show how long each tool took. For old runs this isn't possible, although an event log exists. What was missing?

@@options
- A faster database
+ The times in the events
- A larger model
- A second log
@@explain
You can only calculate what's in the log. That's why times, costs and origins belong in it from the beginning.

@@quiz x10 type=scenario lesson=s11-m03-l03
Two parallel helpers both write to the field `decision`, with different values. What should the merge do?

@@options
- Take the longer text
- Append both decisions
- Take the last one
+ Report a conflict, since only one step may write this field
@@explain
A silent choice would hide that the helpers disagree.

@@quiz x11 type=mc lesson=s11-m03-l04
Why do the results of model calls have to be stored in durable execution?

@@options
+ When replaying, the model could answer differently, and the program would take another path
- Because models only answer once
- So that the model learns
- Because results are secret
@@explain
The replay has to reach the same steps in the same order.

@@quiz x12 type=predict lesson=s11-m03-l04
```python
stored = {"load": 3}
def step(name, fn):
    if name not in stored:
        stored[name] = fn()
    return stored[name]
print(step("load", lambda: 10) + step("add", lambda: 1) + step("load", lambda: 100))
```

@@options
- `111`
- `14`
- `104`
+ `7`
@@explain
3 + 1 + 3. For `load`, the stored value always counts.

@@quiz x13 type=scenario lesson=s11-m03-l04
In the journal, there's an intention "transfer 500 euros, key 81", but no result. The payment service recognises keys. What do you do after the restart?

@@options
- Assume that the transfer took place
- Transfer again with a new key
+ Send the same transfer again with the same key
- Delete the intention
@@explain
If it has already taken place, the service recognises the key. With a new key, the money could be transferred twice.

@@quiz x14 type=debug lesson=s11-m03-l04
After "back to step 5", a coding agent reports that a function doesn't exist, although it wrote it itself in step 3. The files are from step 20, where it was renamed. What was forgotten?

@@options
- A longer context
+ To reset the files together with the conversation
- A second agent
- More frequent model calls
@@explain
Conversation and world have to match.

@@quiz x15 type=mc lesson=s11-m03-l05
In the evaluator–optimiser pattern: which three rules make the loop safe?

@@options
- Large model, long prompt, high temperature
- Two raters, three writers, no limit
+ Limit for the rounds, keep the best version, stop without progress
- Always five rounds, return the last version, ignore the rating
@@explain
So it ends reliably, and never returns something worse.

@@quiz x16 type=predict lesson=s11-m03-l05
```python
first, second = 0.9, 0.5
retried = 1 - (1 - second) ** 2
print(round(first * second, 3), round(first * retried, 3))
```

@@options
- `0.45 0.9`
+ `0.45 0.675`
- `0.4 0.75`
- `1.4 0.675`
@@explain
With a second attempt, the step rises from 0.5 to 0.75, and the chain from 0.45 to 0.675.

@@quiz x17 type=scenario lesson=s11-m03-l05
An orchestrator splits a task into 60 subtasks, although 5 would be enough. How do you protect yourself?

@@options
- Start all 60, since the model knows best
- Do without structured output
- Let the workers decide
+ Check the plan in the code before starting: number, permitted kinds, size
@@explain
The plan is a model output, like any other. After it come the expensive calls.

@@quiz x18 type=mc lesson=s11-m03-l06
Which nodes of a superstep see the changes of the other nodes in the same superstep?

@@options
+ None: they all read the same state
- All of them, immediately
- Only the last one
- Only those with a higher number
@@explain
This way, the result doesn't depend on who finishes first.

@@quiz x19 type=debug lesson=s11-m03-l06
A graph runs through its nodes `write → check → write → check → …` 400 times until the money is used up. The conditional edge reads: `"end" if s["score"] > 9 else "write"`. What's missing?

@@options
- A third node
- A parallel branch
+ A counter in the state with a way out, and a total limit in the executor
- A join
@@explain
A score above 9 may never come. Each loop needs a way out that's certain.

@@quiz x20 type=predict lesson=s11-m03-l06
```python
sources, ran = {"a", "b", "c"}, set()
for step in ({"a"}, {"b", "x"}, {"a"}, {"c"}):
    ran |= step & sources
    print(len(ran), ran == sources, end=" | ")
```

@@options
- `1 False | 3 True | 3 True | 3 True | `
+ `1 False | 2 False | 2 False | 3 True | `
- `1 False | 2 False | 3 True | 4 True | `
- `1 False | 2 False | 3 False | 3 True | `
@@explain
The join fires only when a, b and c have all run. x isn't one of its sources, and the second a adds nothing new.

@@quiz x21 type=scenario lesson=s11-m03-l06
A payment has to be approved by a person, often only on the next day. How do you build this into a graph?

@@options
- The node waits in memory until the answer comes
- The node asks every second
- The approval is left out at night
+ Stop before the node, save the state, and continue from there after the decision
@@explain
Between two supersteps the state is complete, and nothing has to keep running.

@@exercise c1 level=challenge lesson=s11-m03-l02 title="What did the agent know back then?"
An agent sent a parcel to an old address. Was that its mistake, or could it not have known? To answer this, a memory needs **two** times per entry: from when a value was true (`since`), and when the memory learned about it (`recorded`).

Write a class `Knowledge()`. All days are texts `YYYY-MM-DD`.

- `learn(key, value, since, recorded)`: stores an entry. Entries can arrive in any order.
- `ask(key, day, known_on=None)`: which value applied on `day`, according to the knowledge of the day `known_on`? Only entries with `recorded <= known_on` count (`None`: all entries). Among those with `since <= day`, the one with the latest `since` wins; if equal, the one with the latest `recorded`; if equal again, the one stored last. Without a match: `None`.
- `judge(decision)`: `decision` is a dict with `key`, `day` (the day it's about), `made_on` and `used` (the value used). Return
  - `"right"`: `used` is what's right according to today's knowledge, and it was also known at that time
  - `"lucky"`: right according to today's knowledge, but the knowledge at that time said something else
  - `"unlucky"`: `used` corresponds to the knowledge at that time, but is wrong according to today's
  - `"mistake"`: neither
- `changed(key, day, first, second)`: `(value according to the knowledge of the day first, value according to that of second)` if they differ, otherwise `None`.

@@starter
class Knowledge:
    def __init__(self):
        pass

    def learn(self, key, value, since, recorded):
        pass

    def ask(self, key, day, known_on=None):
        pass

    def judge(self, decision):
        pass

    def changed(self, key, day, first, second):
        pass
@@check
k = Knowledge(); k.learn("address", "Oslo", "2026-01-01", "2026-01-05"); k.learn("address", "Rome", "2026-06-01", "2026-06-20"); k.learn("tax", 19, "2026-01-01", "2026-01-01")
assert k.ask("address", "2026-06-10") == "Rome" and k.ask("address", "2026-06-10", "2026-06-12") == "Oslo" and k.ask("address", "2026-06-10", "2026-06-20") == "Rome" and k.ask("address", "2025-12-31") is None and k.ask("address", "2026-02-01", "2026-01-04") is None and k.ask("nope", "2026-01-01") is None
D = lambda used, made, day="2026-06-10", key="address": k.judge({"key": key, "day": day, "made_on": made, "used": used})
assert D("Rome", "2026-06-25") == "right" and D("Oslo", "2026-06-12") == "unlucky" and D("Rome", "2026-06-12") == "lucky" and D("Oslo", "2026-06-25") == "mistake" and D("Bern", "2026-06-12") == "mistake"
assert k.changed("address", "2026-06-10", "2026-06-12", "2026-07-01") == ("Oslo", "Rome") and k.changed("address", "2026-05-01", "2026-06-12", "2026-07-01") is None and k.changed("address", "2026-02-01", "2026-01-01", "2026-01-05") == (None, "Oslo")
k.learn("address", "Turin", "2026-06-01", "2026-06-22"); assert k.ask("address", "2026-06-10") == "Turin" and k.ask("address", "2026-06-10", "2026-06-21") == "Rome" and D("Rome", "2026-06-21") == "unlucky"
k.learn("address", "Milan", "2026-06-01", "2026-06-22"); assert k.ask("address", "2026-07-01") == "Milan"; k.learn("address", "Lyon", "2026-06-01", "2026-06-21"); assert k.ask("address", "2026-07-01") == "Milan" and k.ask("address", "2026-07-01", "2026-06-21") == "Lyon"
k.learn("address", "Bonn", "2026-03-01", "2026-12-01"); assert k.ask("address", "2026-04-01") == "Bonn" and k.ask("address", "2026-04-01", "2026-11-30") == "Oslo" and k.ask("address", "2026-07-01") == "Milan" and k.ask("tax", "2026-07-01") == 19 and Knowledge().ask("tax", "2026-07-01") is None
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s11-m03-l03 title="Bringing two branches together"
From a checkpoint `base`, two runs were forked. Both changed the state, and now the results are to be brought together. Write `merge3(base, ours, theirs)`. The states are dicts with texts, numbers, `None`, lists and nested dicts.

Decide for each key (a missing key counts as its own value, so that deletions are recognised too):

1. Both sides are equal → take it over.
2. Only one side differs from `base` → take over that side (possibly the deletion).
3. Both sides differ, and both are dicts → bring them together recursively. If the value in `base` isn't a dict or is missing, use `{}` as the base.
4. Both sides are lists, `base` has a list there, and both begin with this complete list → `base` + the new elements of `ours` + the new elements of `theirs`.
5. Otherwise it's a **conflict**: keep the value of `ours` (if the key is missing there, it stays missing).

Return `(result, conflicts)`. `conflicts` is a sorted list of the paths, with the keys joined by `/`, for example `"plan/steps/3"`. All keys are texts. The inputs must not be changed, and the result must not share any lists or dicts with them.

@@starter
def merge3(base, ours, theirs):
    pass
@@check
import copy
B = {"title": "T", "cost": 5, "log": ["a"], "plan": {"s1": "open", "s2": "open", "deep": {"x": 1}}, "old": 1, "gone": 2, "both": 3}
O = {"title": "T1", "cost": 7, "log": ["a", "b"], "plan": {"s1": "done", "s2": "open", "deep": {"x": 1, "y": 2}}, "gone": 2, "both": 4, "new": {"p": 1, "q": 1}}
T = {"title": "T", "cost": 9, "log": ["a", "c", "d"], "plan": {"s1": "open", "s2": "failed", "deep": {"x": 1, "z": 3}}, "old": 1, "both": 4, "new": {"p": 2, "r": 1}}
C = copy.deepcopy((B, O, T)); r, c = merge3(B, O, T)
assert r == {"title": "T1", "cost": 7, "log": ["a", "b", "c", "d"], "plan": {"s1": "done", "s2": "failed", "deep": {"x": 1, "y": 2, "z": 3}}, "both": 4, "new": {"p": 1, "q": 1, "r": 1}} and c == ["cost", "new/p"], (r, c)
assert (B, O, T) == C; r["log"].append("z"); r["plan"]["deep"]["x"] = 9; r["new"]["q"] = 5; assert (B, O, T) == C
r, c = merge3({"a": 1, "l": [1, 2], "n": None}, {"l": [2], "n": 0}, {"a": 2, "l": [1, 2, 3], "n": None}); assert r == {"l": [2], "n": 0} and c == ["a", "l"], (r, c)
assert merge3({"a": 1}, {"a": 2}, {}) == ({"a": 2}, ["a"]) and merge3({}, {"a": None}, {}) == ({"a": None}, []) and merge3({"a": {"b": 1}}, {"a": {}}, {"a": {"b": 1, "c": 2}}) == ({"a": {"c": 2}}, []) and merge3({"a": 1}, {"a": {"x": 1}}, {"a": {"y": 2}}) == ({"a": {"x": 1, "y": 2}}, [])
assert merge3({}, {"l": [1]}, {"l": [2]}) == ({"l": [1]}, ["l"]) and merge3({"l": []}, {"l": [1]}, {"l": [2]}) == ({"l": [1, 2]}, []) and merge3({}, {}, {}) == ({}, []) and merge3({"a": 1}, {}, {}) == ({}, [])
s = {"k": [{"v": 1}]}; r, _ = merge3({}, s, {}); r["k"][0]["v"] = 2; assert s == {"k": [{"v": 1}]}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s11-m03-l04 title="Where should it be saved?"
Write `best_checkpoints(steps, limit)`. `steps` is a list of dicts: `seconds` (> 0, whole number), `save` (cost of saving **after** this step, ≥ 0, or `None` if saving isn't possible there), `effect` (truth value: the step has consequences outside).

Choose the positions (indexes of the steps after which it's saved) so that:

- After a crash, at most `limit` seconds have to be repeated: between two consecutive saves, there may be steps with at most `limit` seconds in total. The start and the end of the run count as saved (so after the last step, nothing ever needs to be saved, and its index never appears).
- Directly **before** and directly **after** each step with `effect`, it must be saved (before step 0 and after the last step it already is).

Return `(cost, positions)` with the lowest total cost; if equal, the fewest saves; if equal again, the smallest list of positions in comparison from front to back. If it isn't possible: `None`. An empty list of steps gives `(0, [])`.

There are up to 1,500 steps.

@@starter
def best_checkpoints(steps, limit):
    pass
@@check
import random, time
from itertools import combinations
S = lambda sec, save=1, effect=False: {"seconds": sec, "save": save, "effect": effect}
assert best_checkpoints([S(5), S(5), S(5)], 10) == (1, [0]) and best_checkpoints([S(5, 3), S(5, 1), S(5)], 10) == (1, [1]) and best_checkpoints([S(5, None), S(5, None), S(5)], 10) is None and best_checkpoints([S(11)], 10) is None and best_checkpoints([], 5) == (0, [])
assert best_checkpoints([S(1), S(1), S(1, 4, True), S(1)], 99) == (5, [1, 2]) and best_checkpoints([S(1, 1, True)], 99) == (0, []) and best_checkpoints([S(1, None), S(1, 1, True)], 99) is None and best_checkpoints([S(1, 1, True), S(1, 1, True), S(1)], 9) == (2, [0, 1]) and best_checkpoints([S(4, 0), S(4, 0), S(4, 0)], 8) == (0, [0])
g = random.Random(3)
def brute(steps, limit):
    n, best = len(steps), None
    need = {j for i, s in enumerate(steps) if s["effect"] for j in (i - 1, i) if 0 <= j < n - 1}
    for k in range(n):
        for c in combinations(range(n - 1), k):
            if not need <= set(c) or any(steps[i]["save"] is None for i in c): continue
            cuts = [0] + [i + 1 for i in c] + [n]
            if all(sum(s["seconds"] for s in steps[a:b]) <= limit for a, b in zip(cuts, cuts[1:])):
                r = (sum(steps[i]["save"] for i in c), k, list(c))
                if best is None or r < best: best = r
    return best and (best[0], best[2])
for _ in range(300):
    st = [S(g.randint(1, 6), g.choice([None, 0, 1, 2, 3, 3]), g.random() < 0.12) for _ in range(g.randint(1, 8))]; lim = g.randint(4, 16); assert best_checkpoints(st, lim) == brute(st, lim), (st, lim, brute(st, lim))
big = [S(g.randint(1, 9), g.randint(1, 50), g.random() < 0.005) for _ in range(1500)]; t = time.time(); r = best_checkpoints(big, 400); assert time.time() - t < 4 and r and r[0] == sum(big[i]["save"] for i in r[1]) and r[1] == sorted(set(r[1])); assert best_checkpoints([S(1, 1)] * 1500, 1500) == (0, []) and best_checkpoints([S(1, 1)] * 1500, 100) == (14, [99 + 100 * i for i in range(14)])
print("✓ Challenge 3 passed")
