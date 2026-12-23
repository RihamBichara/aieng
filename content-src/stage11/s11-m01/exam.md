@@meta
id: s11-m01-exam
title: "Agents & Planning Exam"

@@section intro
This exam checks whether you know what an agent is made of, when one is worth it, and how it thinks and plans.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s11-m01-l01
A program calls a language model three times: extract, translate, summarise. Always in this order. What is it?

@@options
- An agent, since it uses a model
- A multi-agent system with three members
+ A workflow, since your code fixes the order
- A router
@@explain
The model fills the steps, but doesn't choose them.

@@quiz x2 type=predict lesson=s11-m01-l01
```python
p = 0.98
print(round(p ** 10, 2), round(p ** 35, 2))
```

@@options
- `0.98 0.98`
+ `0.82 0.49`
- `0.80 0.30`
- `0.20 0.70`
@@explain
Even with 98% per step, a chain of 35 steps without corrections fails in every second case.

@@quiz x3 type=scenario lesson=s11-m01-l01
Which of these tasks is best suited for a rather autonomous agent?

@@options
- Transferring money to new recipients
- Sending a birthday email every day
- Diagnosing patients without a doctor
+ Fixing a bug in a project with many tests and version control
@@explain
Open path, checkable, reversible and valuable.

@@quiz x4 type=debug lesson=s11-m01-l01
An agent processes returns. The analysis shows: in 99% of the cases, it takes the same four steps, but at varying prices and sometimes in the wrong order. What do you suggest?

@@options
+ Program the four steps as a workflow, and give only the unusual cases to the agent
- Use two agents
- Increase the number of permitted steps
- Remove the order from the prompt
@@explain
If the path is known, code is cheaper and more reliable.

@@quiz x5 type=mc lesson=s11-m01-l02
What's the difference between state and context?

@@options
- There is none
- The state is in the prompt, the context in the database
+ The state contains everything that happened; the context is what the model sees in this step
- The context belongs to the user
@@explain
The context is calculated from the state, and may be shorter.

@@quiz x6 type=predict lesson=s11-m01-l02
```python
def controller():
    yield "model"
    print("tool runs", end="; ")
    yield "tool"

events = controller()
print(next(events), end="; ")
print(next(events))
```

@@options
- `tool runs; model; tool`
- `model; tool; tool runs`
- `model; tool`
+ `model; tool runs; tool`
@@explain
A generator only goes on when the next event is requested.

@@quiz x7 type=scenario lesson=s11-m01-l02
You'd like to compare two language models in your agent. In a well-separated architecture, what do you have to change?

@@options
- Controller, tools and state
+ Only the adapter for the model
- Only the user interface
- Everything
@@explain
The controller expects a function with a fixed form. What's behind it doesn't matter to it.

@@quiz x8 type=debug lesson=s11-m01-l02
An agent ends with the message "stopped". Support doesn't know whether it was finished. What do you improve?

@@options
- Let it run longer
- Hide the message
+ Report the reason for stopping: finished, limit, error, or stopped by a person
- Always say "finished"
@@explain
The caller has to react differently in each case.

@@quiz x9 type=mc lesson=s11-m01-l03
A project note says "deploy = yes", but the basic rules forbid deployments. Who decides?

@@options
- The model, depending on the situation
- The note, since it's nearer to the project
- Whoever wrote last
+ The basic rules: limits can't be lifted by weaker sources
@@explain
"Nearer beats more distant" applies to ordinary settings, not to limits.

@@quiz x10 type=predict lesson=s11-m01-l03
```python
import os
a = "RULES TOOLS PROJECT 14:01"
b = "RULES TOOLS PROJECT 14:02"
print(len(os.path.commonprefix([a, b])), len(b))
```

@@options
+ `24 25`
- `0 25`
- `19 25`
- `25 25`
@@explain
Everything except the last character is the same, since the time is at the end.

@@quiz x11 type=scenario lesson=s11-m01-l03
The model never loads the guide for refunds, although it's needed. The entry in the list is: "refund: Document 7, version 3". What do you change?

@@options
- Load the guide three times
- Move the guide to another folder
+ The description: "Use this when a customer wants money back or a payment has to be corrected"
- Remove the list
@@explain
From the list, the model has to recognise **when** it needs the guide.

@@quiz x12 type=mc lesson=s11-m01-l03
What's the advantage of a reason in an instruction?

@@options
- It makes the prompt longer
+ The model can also apply the rule sensibly in cases that you didn't foresee
- The provider requires it
- It replaces the check in code
@@explain
"Don't use `legacy`, it's deleted in March" also explains why nothing new should refer to it.

@@quiz x13 type=mc lesson=s11-m01-l04
What was the weakness of models that only acted, without thinking in between?

@@options
- They needed no tools
- They were too slow
- They wrote too much text
+ They tried things without a plan, and didn't use results to correct an assumption
@@explain
Only thinking and acting in turn connects results with the next decision.

@@quiz x14 type=predict lesson=s11-m01-l04
```python
prior = {"cache": 0.6, "query": 0.4}
slow_after_clearing = {"cache": 0.1, "query": 0.9}
joint = {c: prior[c] * slow_after_clearing[c] for c in prior}
print(round(joint["query"] / sum(joint.values()), 2))
```
Still slow after clearing the cache. How likely is the query now?

@@options
- `0.4`
+ `0.86`
- `0.9`
- `0.36`
@@explain
0.36 / (0.06 + 0.36). The observation has turned the order around.

@@quiz x15 type=scenario lesson=s11-m01-l04
An agent has eight equally likely causes in front of it. Which check brings the most information?

@@options
- One that proves or rules out a single cause
- One that always says "yes"
+ One that separates four causes from the four others
- One that's especially expensive
@@explain
Halving brings one bit, the maximum for a yes/no result.

@@quiz x16 type=debug lesson=s11-m01-l04
An agent changes the configuration, the library version and the code at once. The error is gone. What's the problem?

@@options
+ Nobody knows which change helped, and which ones are now superfluous or harmful
- Three changes are forbidden
- The error could have been bigger
- Nothing, the main thing is that it's gone
@@explain
When searching for errors: one change, one observation.

@@quiz x17 type=mc lesson=s11-m01-l05
What does `done_when` in a step of a plan say?

@@options
- When the step was created
- Who carries it out
- Which step comes next
+ How to recognise that the step has succeeded
@@explain
Without a check, "finished" is only an opinion of the model.

@@quiz x18 type=predict lesson=s11-m01-l05
```python
needs = {"a": [], "b": ["a"], "c": ["b"], "d": ["a"]}
hit = {"b"}
for s, ns in needs.items():
    if hit & set(ns):
        hit.add(s)
print(sorted(hit))
```
Step b has changed. What has to be done again?

@@options
- `['a', 'b', 'c', 'd']`
- `['b']`
+ `['b', 'c']`
- `['b', 'd']`
@@explain
Only `c` builds on `b`. `a` and `d` remain valid.

@@quiz x19 type=scenario lesson=s11-m01-l05
A plan was approved by a user. In the middle of the work, it turns out that an additional database must be deleted. What should the agent do?

@@options
- Delete it, since the plan was approved
+ Present the change of plan, and wait for a new approval
- Delete it and mention it at the end
- Skip it silently
@@explain
The approval applied to the plan as shown.

@@quiz x20 type=debug lesson=s11-m01-l05
An agent makes a new plan after every single step, and never gets anywhere. What's a better rule?

@@options
- Never replan
- Plan with 100 steps
- Hide the results of the steps
+ Replan only if a check fails, a step has failed several times, or the user changes the goal
@@explain
Replanning needs a reason. Otherwise, the agent wavers.

@@quiz x21 type=scenario lesson=s11-m01-l05
All six steps of a plan are ticked off, and all their checks were successful. What's still missing?

@@options
+ A check of whether the original task has been fulfilled as a whole
- A seventh step without content
- A longer report
- Nothing
@@explain
The plan was only a translation of the task. Something can get lost in translation.

@@exercise c1 level=challenge lesson=s11-m01-l01 title="Which design is worth its price?"
Several designs are possible for a task. Write `compare(designs, value, damage)`.

Each design is a dict with `name`, and:

- `steps`: number of steps, `p`: success probability per step,
- `notice`: probability that a failed step is **noticed** at once,
- `retries`: how often a step can be repeated after a noticed error (0 or more),
- `cost`: cost of **each attempt** at a step.

A step is repeated until it succeeds, an error goes unnoticed, or no retry is left. The attempts are independent of each other. What happens at the end:

- An **unnoticed** error: the run goes on normally to the end, but the result is wrong → damage `damage`.
- A noticed error without any retries left: the run **stops** at once. No benefit, no damage (even if an earlier error went unnoticed).
- All steps right: benefit `value`.

Return a list of dicts, sorted by `profit` in descending order (if equal, by name): `name`, `right`, `wrong`, `stopped` (probabilities), `cost` (expected cost) and `profit` (= right · value − wrong · damage − cost).

@@starter
def compare(designs, value, damage):
    pass
@@check
import random
near = lambda a, b, e=1e-9: abs(a - b) < e
D = lambda name, steps, p, notice, retries, cost: dict(name=name, steps=steps, p=p, notice=notice, retries=retries, cost=cost)
r = compare([D("chain", 2, .9, 0, 0, 1)], 10, 5)[0]; assert near(r["right"], .81) and near(r["wrong"], .19) and near(r["stopped"], 0) and near(r["cost"], 2) and near(r["profit"], 8.1 - .95 - 2), r
r = compare([D("strict", 2, .9, 1, 0, 1)], 10, 5)[0]; assert near(r["right"], .81) and near(r["wrong"], 0) and near(r["stopped"], .19) and near(r["cost"], 1.9), r
r = compare([D("agent", 1, .5, .8, 2, 3)], 1, 1)[0]; assert near(r["right"], .5 + .4 * .5 + .16 * .5) and near(r["stopped"], .064) and near(r["wrong"], 1 - .78 - .064) and near(r["cost"], 3 * (1 + .4 + .16)), r
g = random.Random(1)
for d in (D("m", 4, .8, .6, 1, 2), D("n", 3, .7, .9, 3, 1)):
    n = 60000; c = {"right": 0, "wrong": 0, "stopped": 0}; cost = 0
    for _ in range(n):
        bad = stop = False
        for _ in range(d["steps"]):
            for a in range(d["retries"] + 1):
                cost += d["cost"]
                if g.random() < d["p"]: break
                if g.random() >= d["notice"]: bad = True; break
            else: stop = True; break
        c["stopped" if stop else "wrong" if bad else "right"] += 1
    r = compare([d], 1, 1)[0]; assert all(near(r[k], c[k] / n, .012) for k in c) and near(r["cost"], cost / n, .05), (r, c, cost / n)
r = compare([D("b", 1, 1, 0, 0, 1), D("a", 1, 1, 1, 5, 1), D("best", 1, 1, 0, 0, 0)], 5, 5); assert [x["name"] for x in r] == ["best", "a", "b"] and set(r[0]) == {"name", "right", "wrong", "stopped", "cost", "profit"} and compare([], 1, 1) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s11-m01-l02 title="Repeat a run from its events"
An agent has stored all events. Afterwards, you want to know what would have been different with other limits, **without** calling a model again.

Write `replay(events, limits)`. The events are dicts in the order in which they happened:

- `{"kind": "model", "tokens": n, "seconds": s, "calls": [names]}`: a completed model call. `calls` are the tools it asked for; empty: the run was finished.
- `{"kind": "tool", "name": …, "seconds": s, "ok": truth value}`: a completed tool call. The tools belong to the last model call, in the order of `calls`, one after another.

`limits` is a dict with any of the keys `steps`, `tokens`, `seconds`, `errors` and `blocked` (set of tool names).

Rules of the simulated controller:

- **Before each model call**, check in this order: `steps` (model calls so far ≥ limit), `tokens` (≥ limit), `seconds` (≥ limit), `errors` (failed tool calls **in a row** ≥ limit). The first violated limit stops the run, and is the reason.
- If the model asks for a blocked tool, the run stops **before the first** of the tools of this model call is run. Reason: `"blocked"`.
- If the recording ends without a final model call, the reason is `"recording over"`. Otherwise `"finished"`.

Return a dict: `reason`, `steps`, `tokens`, `seconds`, `tools` (list of the tools that were run), `saved` (tokens of the recorded model calls that no longer took place).

@@starter
def replay(events, limits):
    pass
@@check
M = lambda t, s, *c: {"kind": "model", "tokens": t, "seconds": s, "calls": list(c)}; T = lambda n, s, ok=True: {"kind": "tool", "name": n, "seconds": s, "ok": ok}
E = [M(100, 1, "read", "grep"), T("read", 2, False), T("grep", 1, False), M(200, 1, "read"), T("read", 1), M(300, 2, "send"), T("send", 1, False), M(400, 1)]
R = lambda reason, steps, tokens, seconds, tools, saved: dict(reason=reason, steps=steps, tokens=tokens, seconds=seconds, tools=tools, saved=saved)
assert replay(E, {}) == R("finished", 4, 1000, 10, ["read", "grep", "read", "send"], 0), replay(E, {})
assert replay(E, {"steps": 2}) == R("steps", 2, 300, 6, ["read", "grep", "read"], 700) and replay(E, {"tokens": 300, "seconds": 6}) == R("tokens", 2, 300, 6, ["read", "grep", "read"], 700)
assert replay(E, {"seconds": 5}) == R("seconds", 2, 300, 6, ["read", "grep", "read"], 700) and replay(E, {"errors": 2}) == R("errors", 1, 100, 4, ["read", "grep"], 900) and replay(E, {"errors": 3})["reason"] == "finished"
assert replay(E, {"blocked": {"send"}}) == R("blocked", 3, 600, 8, ["read", "grep", "read"], 400) and replay(E, {"blocked": {"grep"}}) == R("blocked", 1, 100, 1, [], 900) and replay(E, {"steps": 0}) == R("steps", 0, 0, 0, [], 1000)
assert replay(E[:5], {}) == R("recording over", 2, 300, 6, ["read", "grep", "read"], 0) and replay(E[:5], {"steps": 2})["reason"] == "recording over" and replay([], {})["reason"] == "recording over" and replay(E, {"steps": 1, "tokens": 1, "errors": 1})["reason"] == "steps"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s11-m01-l05 title="A plan with risks"
In a plan, each step takes a certain time and succeeds only with a certain probability. You can **secure** some steps: then they certainly succeed, but take longer.

Write `secure_plan(steps, deadline)`. `steps` is a dict id → dict with `time`, `p` (probability of success, > 0), `secure` (additional time for securing, > 0), and `needs`. All independent steps run at the same time, with any number of helpers. The plan succeeds if all steps succeed.

Choose the steps to be secured so that the total duration (critical path) is ≤ `deadline` and the probability of success is as large as possible. If there are several solutions (difference < 1e-12), take the one with the shortest duration, then the one with the fewest secured steps, then the alphabetically smallest list.

Return `(success, duration, secured)` with a sorted list, or `None` if the deadline can't be met even without securing. There are at most 16 steps, no circles, and all times are whole numbers.

@@starter
def secure_plan(steps, deadline):
    pass
@@check
import random, time
from itertools import combinations
near = lambda a, b: abs(a - b) < 1e-9
s = lambda t, p, x, *n: {"time": t, "p": p, "secure": x, "needs": list(n)}
S = {"a": s(3, .5, 2), "b": s(1, .5, 3), "c": s(2, .8, 1, "a", "b")}
r = secure_plan(S, 5); assert near(r[0], .2) and r[1:] == (5, []), r
r = secure_plan(S, 6); assert near(r[0], .4) and r[1:] == (6, ["b"]), r
r = secure_plan(S, 7); assert near(r[0], .8) and r[1:] == (7, ["a", "b"]), r
r = secure_plan(S, 99); assert near(r[0], 1) and r[1:] == (8, ["a", "b", "c"]) and secure_plan(S, 4) is None and secure_plan({}, 0) == (1, 0, [])
def length(S, X):
    memo = {}
    def end(i):
        if i not in memo: memo[i] = S[i]["time"] + S[i]["secure"] * (i in X) + max((end(n) for n in S[i]["needs"]), default=0)
        return memo[i]
    return max(map(end, S), default=0)
g = random.Random(4)
for _ in range(60):
    n = g.randint(1, 7); N = "abcdefg"[:n]; S = {c: s(g.randint(1, 5), g.choice([.5, .5, .8, .9, 1]), g.randint(1, 4), *[d for d in N[:i] if g.random() < .4]) for i, c in enumerate(N)}; lim = g.randint(3, 18); best = None
    for k in range(n + 1):
        for X in combinations(N, k):
            d = length(S, X); p = 1
            for i in N: p *= 1 if i in X else S[i]["p"]
            if d <= lim and (best is None or (-round(p, 10), d, k, list(X)) < best): best = (-round(p, 10), d, k, list(X))
    r = secure_plan(S, lim); assert (r is None) == (best is None) and (r is None or near(r[0], -best[0]) and r[1] == best[1] and r[2] == best[3]), (S, lim, r, best)
N = "abcdefghijklmnop"; S = {c: s(g.randint(1, 9), .5 + g.random() / 2, g.randint(1, 9), *g.sample(N[:i], min(i, 2))) for i, c in enumerate(N)}; t = time.time(); r = secure_plan(S, 45); assert time.time() - t < 7 and (r is None or r[1] <= 45)
print("✓ Challenge 3 passed")
