@@meta
id: stage12-final
title: "Stage 12 Final Exam"

@@section intro
This exam checks whether you can use frameworks as an engineer: know the idea and the mechanism behind each one, predict what it does in the background, run workflows on schedule and through crashes, and choose a framework by measurement, without becoming dependent on it.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=debug lesson=s12-m01-l01
A prompt template contains an example in JSON: `{"city": "Rome"}`. Calling it raises a `KeyError`. What's the repair?

@@options
- Pass a variable `city`
- Use single quotes
+ Double the literal braces, so they aren't read as a variable
- Remove the system message
@@explain
`{{` and `}}` stand for real braces.

@@quiz f2 type=predict lesson=s12-m01-l01
```python
def upper(pieces):
    for p in pieces:
        yield p.upper()
def join(pieces):
    yield "".join(pieces)
stream = ["a", "b", "c"]
print(len(list(upper(stream))), len(list(join(upper(stream)))))
```

@@options
- `3 3`
+ `3 1`
- `1 1`
- `1 3`
@@explain
A step that needs everything first turns a stream back into a single piece.

@@quiz f3 type=mc lesson=s12-m01-l02
`middleware=[A, B]` in LangChain. Which layer is the outermost around the model call?

@@options
+ A
- B
- Both at once
- The one that was imported first
@@explain
It's an onion: the first in the list lies outside. After the call, the order is reversed.

@@quiz f4 type=scenario lesson=s12-m01-l02
In `create_agent`, a tool sometimes raises an exception, and the whole run ends. The model should be able to react to it. What do you do?

@@options
- Raise the limit of model calls
- Write "never fail" into the prompt
- Remove the tool
+ Catch the error in the tool or in a layer around it, and return a helpful message
@@explain
Without a layer of its own, the exception stops the run (version 1.7).

@@quiz f5 type=debug lesson=s12-m01-l03
In a graph, a node behind two branches of different length runs twice. Which cause fits?

@@options
- The reducer is missing
+ Two single edges lead to it, instead of one edge that waits for both
- The limit is too high
- The state is a dict
@@explain
The shorter branch arrives one superstep earlier, and triggers it on its own.

@@quiz f6 type=predict lesson=s12-m01-l03
```python
import operator
state = {"log": ["a"], "note": "x"}
rules = {"log": operator.add}
update = {"log": ["a", "b"], "note": "y"}
new = {k: rules[k](v, update[k]) if k in rules else update[k] for k, v in state.items()}
print(new["log"], new["note"])
```

@@options
- `['a', 'b'] y`
- `['a', 'b'] xy`
+ `['a', 'a', 'b'] y`
- `['a'] y`
@@explain
The rule appends. The node should have returned only what's new.

@@quiz f7 type=scenario lesson=s12-m01-l04
A node books a trip, and then pauses for an approval with `interrupt`. After the approval, it continues. What happens to the booking?

@@options
- It's cancelled
- Nothing, since the node goes on behind the pause
- It's in the state
+ It's made a second time, since the node runs again from its beginning
@@explain
Put side effects behind the pause, or in a node of their own before it.

@@quiz f8 type=mc lesson=s12-m01-l05
Users see fragments of an internal rating in the chat. What do you do?

@@options
+ Filter the stream by the node that writes the answer
- Switch off streaming
- Give the rating a higher temperature
- Rename the state
@@explain
The mode `messages` yields pieces from all model calls in the graph.

@@quiz f9 type=mc lesson=s12-m02-l01
How many hits does LlamaIndex use by default in a query engine?

@@options
- 10
+ 2
- 5
- All
@@explain
That's few for most real questions, and a frequent reason for incomplete answers.

@@quiz f10 type=debug lesson=s12-m02-l01
The search quality gets worse after you've added a file path and a hash to each node. Why?

@@options
- The index is full
- Hashes can't be stored
+ By default, metadata is written in front of the text that's embedded
- The number of hits is halved by metadata
@@explain
Exclude such keys from the embedding, and from the model's text as well if it doesn't need them.

@@quiz f11 type=predict lesson=s12-m02-l02
```python
hits, per_prompt = 9, 4
prompts = -(-hits // per_prompt)
print(hits, prompts, prompts + 1)
```

@@options
- `9 2 3`
- `9 4 5`
- `9 3 3`
+ `9 3 4`
@@explain
Refining asks 9 times, compact 3 times, and a tree 3 times plus once to summarise the partial answers.

@@quiz f12 type=scenario lesson=s12-m02-l02
Summarising 200 reports with `refine` takes too long. All partial answers count equally. What fits better?

@@options
+ `tree_summarize`, whose requests per level can run at the same time
- `simple_summarize`, because it only needs one request
- `no_text`
- `refine` with smaller hits
@@explain
`simple_summarize` would cut off texts without a message.

@@quiz f13 type=debug lesson=s12-m02-l03
A LlamaIndex workflow waits for four events, but one branch returns without sending anything after an error. What do you see?

@@options
- An error in the branch
- The result with three events
+ Only a timeout after the time limit
- An endless loop with high costs
@@explain
A branch should also report its failure as an event, so that the count is right.

@@quiz f14 type=mc lesson=s12-m02-l04
What does Haystack check when connecting two components?

@@options
- Whether the answer is good
+ Whether the output and the input exist, and their declared types fit
- Whether the model can be reached
- Whether the documents are up to date
@@explain
Contents can't be found out from types. Tests are needed for that.

@@quiz f15 type=predict lesson=s12-m02-l05
```python
routes = [(lambda n: n > 5, "many"), (lambda n: n > 0, "some")]
def route(n):
    return next((name for test, name in routes if test(n)), "nothing")
print(route(9), route(1), route(0))
```

@@options
- `many some some`
- `some some nothing`
- `many many nothing`
+ `many some nothing`
@@explain
The first true condition wins. Without a last route for "everything else", 0 would be an exception in Haystack.

@@quiz f16 type=scenario lesson=s12-m02-l05
You're sent a pipeline as a YAML file by e-mail. What must you be aware of when loading it?

@@options
- YAML files are always harmless
+ It names classes that are created when loading, so it can run foreign code
- It contains the model's weights
- It can only be loaded once
@@explain
Only permit classes from modules that you trust.

@@quiz f17 type=debug lesson=s12-m03-l01
After adding a filter in Semantic Kernel, some functions return `None`. The filter calls `await next(context)` only in the `if` branch. What happens in the other case?

@@options
- The function runs twice
- An exception is raised
- The filter is skipped
+ The function never runs, and nobody reports it
@@explain
Blocking on purpose is fine, but then set a result with a reason.

@@quiz f18 type=mc lesson=s12-m03-l01
What's the relation between Semantic Kernel, AutoGen and the Agent Framework?

@@options
- All three are versions of the same package
- The Agent Framework is a plugin for AutoGen
+ Microsoft presents the Agent Framework as the successor of both
- AutoGen replaces the other two
@@explain
For new projects in Microsoft's world, look there first.

@@quiz f19 type=scenario lesson=s12-m03-l02
A tool needs the number of the signed-in customer. How do you pass it on in Pydantic AI, so that an injected text can't change it?

@@options
+ In `deps`, since the model doesn't see it, and can't choose it
- As a parameter with a good description
- In the user's message
- In the name of the tool
@@explain
What the model fills in can be manipulated. What the program passes can't.

@@quiz f20 type=predict lesson=s12-m03-l03
```python
def run(answers, retries):
    for i, a in enumerate(answers):
        if a > 0:
            return a, i + 1
        if i == retries:
            return None, i + 1
print(run([-1, 4], 1), run([-1, -1, 4], 1))
```

@@options
- `(4, 1) (None, 1)`
+ `(4, 2) (None, 2)`
- `(4, 2) (4, 3)`
- `(4, 2) (None, 3)`
@@explain
One repetition means two attempts. In the second case, the right answer would only have come with the third.

@@quiz f21 type=debug lesson=s12-m03-l03
An agent has a limit of 10 requests, but the bill shows 45. One of its tools starts a second agent. What was forgotten?

@@options
- The output type
- The docstring
+ Passing on the consumption to the second agent, so that both share one limit
- The name of the second agent
@@explain
Otherwise each run counts for itself.

@@quiz f22 type=mc lesson=s12-m03-l04
Why are field names in a DSPy signature important?

@@options
- They must be in alphabetical order
- They're the names of files
- They decide on the model
+ They're part of the prompt, and tell the model what's meant
@@explain
`complaint_category` says more than `b`.

@@quiz f23 type=scenario lesson=s12-m03-l04
You want to measure how much a DSPy program's answers vary. Ten runs give exactly the same result in no time. What do you do?

@@options
- Report that there's no variation
+ Switch off the cache, and measure again
- Use a larger model
- Change the signature
@@explain
The answers came from the cache. So the measurement says nothing.

@@quiz f24 type=predict lesson=s12-m03-l05
```python
scores = {"p1": [1, 1, 1, 0], "p2": [0, 0, 0, 1], "p3": [1, 0, 1, 0]}
best = [max(s[i] for s in scores.values()) for i in range(4)]
keep = [k for k, s in scores.items() if any(s[i] == best[i] > max(o[i] for n, o in scores.items() if n != k) for i in range(4))]
print(keep)
```

@@options
+ `['p1', 'p2']`
- `['p1']`
- `['p1', 'p2', 'p3']`
- `['p1', 'p3']`
@@explain
p2 is poor on average, but the only one that solves the last example. p3 leads nowhere alone.

@@quiz f25 type=mc lesson=s12-m04-l01
A CrewAI task has no `context`. What does it read in the sequential process?

@@options
- Nothing
- Only the output directly before it
+ The outputs of all earlier tasks
- The backstories of all agents
@@explain
Convenient for three tasks, and expensive for ten.

@@quiz f26 type=predict lesson=s12-m04-l01
```python
tasks = 4
sequential = tasks
with_manager = sum(1 + 1 + 1 for _ in range(tasks))
print(sequential, with_manager)
```

@@options
- `4 5`
- `4 8`
- `4 16`
+ `4 12`
@@explain
Deciding, working, answering: three calls for each delegated task.

@@quiz f27 type=debug lesson=s12-m04-l02
A flow in CrewAI ends after the router, without an error, and the last step never runs. What do you check first?

@@options
- The API key
+ Whether a method listens to exactly the label that the router returns
- The number of agents in the crew
- Whether the state is a Pydantic model
@@explain
A label without a listener ends the flow silently.

@@quiz f28 type=scenario lesson=s12-m04-l02
After a crash, a flow with stored state is continued by its `id`. What must each method with an effect outside do?

@@options
- Nothing, since the position is stored
- Wait ten seconds
+ Check in the state whether its work has already been done
- Delete the state
@@explain
The state is restored, but the flow starts from the beginning.

@@quiz f29 type=mc lesson=s12-m04-l03
Why does twice the number of turns in a group chat cost roughly four times as much input?

@@options
+ Each turn reads the whole conversation so far, which grows with every turn
- The models get slower
- The price rises with the time of day
- Every message is stored twice
@@explain
The sum 1 + 2 + … + n grows quadratically.

@@quiz f30 type=debug lesson=s12-m04-l03
A team of agents ends at once. The task says: "Discuss until everyone says FINISHED." The condition looks for FINISHED. What's the repair?

@@options
- A larger maximum
- Writing the word in lower case in the condition
- A second task
+ Restrict the condition to messages from the agents
@@explain
The task itself contains the word, and is also a message.

@@quiz f31 type=scenario lesson=s12-m04-l04
An agent must know whether its order was carried out. Does it publish the message, or send it directly?

@@options
- Publish, because it's faster
+ Send directly: it gets the answer, or the exception
- Both at once
- It makes no difference
@@explain
Whoever publishes doesn't learn of failures.

@@quiz f32 type=mc lesson=s12-m04-l04
Why is the ID of the conversation a good key for an agent's address?

@@options
- It's short
- It makes the agent faster
+ Each conversation gets an instance with a memory of its own
- It's needed for the bill
@@explain
A fixed key for everyone would mix the conversations.

@@quiz f33 type=debug lesson=s12-m05-l01
A repeated run for 4 March wrote the data of 8 March into the table. What's in the code?

@@options
+ `datetime.now()` minus one day, instead of the interval of the run
- An idempotency key
- A wrong trigger rule
- Too many workers
@@explain
A run belongs to its interval, no matter when it's executed.

@@quiz f34 type=predict lesson=s12-m05-l01
```python
before = ["success", "skipped"]
all_success = all(s == "success" for s in before)
none_failed = "failed" not in before
print(all_success, none_failed and "success" in before)
```

@@options
- `True True`
- `False False`
- `True False`
+ `False True`
@@explain
With the default rule, a join behind a branch would be skipped. The second rule runs it.

@@quiz f35 type=mc lesson=s12-m05-l02
Where does a call to a language model belong in a durable engine?

@@options
- In the workflow, since it's important
+ In an activity, whose result is stored in the history
- In the timer
- In the patch
@@explain
Otherwise, the replay would get a different answer.

@@quiz f36 type=scenario lesson=s12-m05-l02
Before a release, you want to know whether waiting runs survive the new workflow code. What do you do?

@@options
- Release it at night
- Read the code once more
+ Replay stored histories with the new code, and look for deviations
- Stop all runs
@@explain
This is exactly what will happen to them after the release.

@@quiz f37 type=predict lesson=s12-m05-l03
```python
sdk, chain, guard = 3, 2, 2
print(sdk * chain * guard, 1 * chain * guard)
```

@@options
+ `12 4`
- `7 5`
- `12 5`
- `7 4`
@@explain
Nested attempts multiply. Without repetitions in the SDK, 4 are left.

@@quiz f38 type=scenario lesson=s12-m05-l04
"The model stubbornly ignores my instruction to name sources", says a colleague who uses a retrieval framework. What do you look at first?

@@options
- The training data of the model
- The size of the index
- The colleague's instruction, for spelling
+ The complete recorded request, since a hidden instruction may contradict it
@@explain
Default templates often contain rules that nobody in the project knows.

@@quiz f39 type=debug lesson=s12-m05-l04
After a framework update, the cost per question has risen by 40%, with the same number of questions. Which two things in the recorded requests do you compare first?

@@options
- Font and colour
+ Number of requests per question, and length of prompts and tool schemas
- Names of the hosts and time of day
- Order of the keys
@@explain
Both can change with an update, without a line of yours being different.

@@quiz f40 type=scenario lesson=s12-m05-l05
Your team chooses a framework for a product that's to live five years. What reduces the risk most?

@@options
- Choosing the one with the most stars
- Using as many of its functions as possible
+ Keeping it in adapters behind your own interfaces, with contract tests
- Never updating it
@@explain
In five years, there will be other frameworks. The rules of your product should survive that.

@@exercise c1 level=challenge lesson=s12-m01-l03 title="From a crew to a graph"
A crew runs its tasks one after the other, although many could run at the same time. Turn it into a graph with supersteps, which gives the same result. Write `run_as_graph(tasks, models, width, retries=1)`.

- `tasks`: list of dicts `name`, `agent`, perhaps `context` (list of earlier names; missing or `None`: all earlier tasks), perhaps `guardrail` (`text` → `(True, value)` or `(False, reason)`).
- `models[agent](name, context, reason)` returns a text. `context` is the list of the outputs, in the order of the task's `context`. `reason` is `None` on the first attempt, then the last reason.
- **Superstep:** all tasks that are ready (their context is finished **before** this superstep) are candidates, in the order of the list. At most `width` of them run. Each makes **one** attempt per superstep. If its guardrail refuses, it stays a candidate for the next superstep, at its place in the list. After `1 + retries` refused attempts, `RuntimeError(name)`, but only after the other tasks of this superstep have also run.
- The outputs of a superstep only become visible after it.

Return a dict: `"outputs"` (in the order of `tasks`), `"steps"` (list of lists of the names that ran), and `"edges"`: sorted list of `(from, to)` of the graph **without superfluous edges**: an edge is superfluous if there's also a longer way from `from` to `to`.

@@starter
def run_as_graph(tasks, models, width, retries=1):
    pass
@@check
seen = []
def m(name, ctx, why): seen.append((name, tuple(ctx), why)); return name + ("!" if why else "") + "(" + ",".join(ctx) + ")"
loud = lambda t: (True, t.upper()) if "!" in t else (False, "louder")
T = [{"name": "a", "agent": "m"}, {"name": "b", "agent": "m", "context": []}, {"name": "c", "agent": "m", "context": ["b"], "guardrail": loud}, {"name": "d", "agent": "m", "context": ["b", "a"]}, {"name": "e", "agent": "m", "context": ["d", "a"]}, {"name": "f", "agent": "m"}]
r = run_as_graph(T, {"m": m}, 9); assert r["steps"] == [["a", "b"], ["c", "d"], ["c", "e"], ["f"]], r["steps"]
assert r["outputs"] == {"a": "a()", "b": "b()", "c": "C!(B())", "d": "d(b(),a())", "e": "e(d(b(),a()),a())", "f": "f(a(),b(),C!(B()),d(b(),a()),e(d(b(),a()),a()))"} and list(r["outputs"]) == list("abcdef") and ("c", ("b()",), "louder") in seen
assert r["edges"] == [("a", "d"), ("b", "c"), ("b", "d"), ("c", "f"), ("d", "e"), ("e", "f")], r["edges"]
w = run_as_graph(T, {"m": m}, 1); assert w["steps"] == [["a"], ["b"], ["c"], ["c"], ["d"], ["e"], ["f"]] and w["outputs"] == r["outputs"] and run_as_graph(T, {"m": m}, 2)["steps"] == [["a", "b"], ["c", "d"], ["c", "e"], ["f"]]
seen.clear()
try: run_as_graph([{"name": "x", "agent": "m", "context": [], "guardrail": lambda t: (False, "no")}, {"name": "y", "agent": "m", "context": []}, {"name": "z", "agent": "m", "context": ["y"]}], {"m": m}, 5); assert False
except RuntimeError as e: assert str(e) == "x" and [s[0] for s in seen] == ["x", "y", "x", "z"]
assert run_as_graph([], {}, 3) == {"outputs": {}, "steps": [], "edges": []}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m03-l03 title="Typed facts with a source"
Facts are to be extracted from the hits of a search, typed and proven. Write `extract(nodes, model, cls, window, count, retries=1, limit=50)`.

- `nodes`: list of `(id, text)`. Pack them into prompts in their order: as many as fit, so that the sum of `count(text)` is at most `window`. A node is never divided. If a single one is too large: `ValueError(id)`, before the first request.
- `model(batch, feedback)` gets the list of nodes of this prompt and `None` or an error text. It returns a list of dicts `{"value": {...}, "source": id}`; an empty list means "nothing found", and is valid.
- **Check** of an answer, for each fact in order; all errors are collected and joined with `"; "`. `i` is the number of the fact in this answer, from 0:
  - `source` isn't in this prompt: `"fact i: unknown source"` (then nothing more is checked for this fact)
  - `value` doesn't fit the Pydantic class `cls`: for each error, `"fact i: PATH: MESSAGE"` (path joined with `.`; then nothing more is checked for this fact)
  - otherwise, for each field of the validated object in the order of the class whose value is a text: if it isn't contained in the source's text (ignoring upper and lower case): `"fact i: FIELD not in source"`
- With errors: ask again, with the error text as `feedback`; at most `1 + retries` attempts per prompt. After that, the prompt is lost, including its valid facts.
- In total at most `limit` requests. If another one would be needed, stop completely; the facts found until then count, and the current prompt and all the following ones are reported as lost.

Return `{"facts", "lost", "requests"}`: `facts` is a list of `(object, [sources])`. Equal objects are listed once, at the first place, with all sources in the order found, each once. `lost` is the list of the numbers of the lost prompts (from 0).

@@starter
def extract(nodes, model, cls, window, count, retries=1, limit=50):
    pass
@@check
from pydantic import BaseModel
from typing import Optional
class Part(BaseModel): name: str; count: int; place: Optional[str] = None
N = [("n1", "Three Pumps in hall A"), ("n2", "5 valves"), ("n3", "pumps again and again and again"), ("n4", "seals")]
F = lambda s, **v: {"value": v, "source": s}; asked = []
def script(*x):
    it = iter(x); asked.clear()
    def f(batch, fb): asked.append(([i for i, _ in batch], fb)); return next(it)
    return f
cnt = lambda t: len(t.split())
r = extract(N, script([F("n1", name="pumps", count=3, place="hall a"), F("n2", name="valves", count="5")], [F("n3", name="pumps", count=3, place=None), F("n4", name="seals", count=1), F("n3", name="pumps", count=3)], [F("n4", name="pumps", count=3)], [F("n4", name="seals", count=1), F("n4", name="seals", count=1)]), Part, 7, cnt)
assert asked == [(["n1", "n2"], None), (["n3", "n4"], None)] and r == {"facts": [(Part(name="pumps", count=3, place="hall a"), ["n1"]), (Part(name="valves", count=5), ["n2"]), (Part(name="pumps", count=3), ["n3"]), (Part(name="seals", count=1), ["n4"])], "lost": [], "requests": 2}, (asked, r)
bad = [F("n9", name=1), F("n1", name="gears", count="x"), F("n1", name="gears", count=1, place="hall B"), F("n1", name="pumps", count=1)]
r = extract(N, script(bad, bad, [F("n4", name="seals", count=2)]), Part, 7, cnt); assert r["lost"] == [0] and r["requests"] == 3 and r["facts"] == [(Part(name="seals", count=2), ["n4"])]
assert asked[1] == (["n1", "n2"], "fact 0: unknown source; fact 1: count: Input should be a valid integer, unable to parse string as an integer; fact 2: name not in source; fact 2: place not in source"), asked[1]
one = lambda s: [F(s, name="s", count=1)]
r = extract(N, script(one("n1"), one("n2"), one("n3"), one("n4")), Part, 6, cnt); assert [a[0] for a in asked] == [["n1"], ["n2"], ["n3"], ["n4"]] and r["facts"] == [(Part(name="s", count=1), ["n1", "n2", "n3", "n4"])] and r["lost"] == [], r
r = extract(N, script([], bad, one("n4")), Part, 7, cnt, limit=2); assert r == {"facts": [], "lost": [1], "requests": 2} and extract(N, script(bad), Part, 7, cnt, limit=1)["lost"] == [0, 1] and extract([], script(), Part, 1, cnt) == {"facts": [], "lost": [], "requests": 0}
try: extract(N, script(), Part, 5, cnt); assert False
except ValueError as e: assert str(e) == "n3" and asked == []
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m05-l05 title="Changing the framework while running"
An old adapter is replaced by a new one, step by step. Write a class `Rollout(old, new, same, shares, need, max_bad)`.

- `old` and `new` are functions `question → answer`, which may raise exceptions. `same(a, b)` says whether two answers mean the same.
- `shares`: list of percentages, for example `[0, 10, 50, 100]`. The stage begins at the first.
- `ask(user, question)` returns the answer:
  - The user's bucket is `int(hashlib.sha256(user.encode()).hexdigest(), 16) % 100`. The new adapter answers if `bucket < share` of the current stage. So a user who has it keeps it in later stages.
  - **New answers:** if it raises an exception, the old one answers instead, and it's counted as **bad**; otherwise as **good**.
  - **Old answers:** then in a stage with share 0, the new one is also asked (shadow), but only after the old one has succeeded. Good, if it raises nothing and `same(old, new)` is true, otherwise bad. The user never notices anything. In stages above 0, only the old one is asked, and nothing is counted.
  - If the old adapter raises an exception, it's passed on. If it was only asked because the new one failed, "bad" is still counted.
- **After each counted request:** if `bad > max_bad` in this stage, `status` becomes `"stopped"`, and from now on only the old one is asked. Otherwise, if `good + bad == need`: next stage, and both counters begin at 0. After the last stage, `status` becomes `"done"`, and from now on only the new one is asked, without fallback.
- Attributes: `status` (`"running"`, `"stopped"`, `"done"`), `stage` (index; stays where it was when stopped or done), `log`: list of `(stage, good, bad)`, one entry each time a stage is finished or stopped.

@@starter
class Rollout:
    def __init__(self, old, new, same, shares, need, max_bad):
        pass

    def ask(self, user, question):
        pass
@@check
import hashlib
B = lambda u: int(hashlib.sha256(u.encode()).hexdigest(), 16) % 100
users = [f"u{i}" for i in range(400)]; low = [u for u in users if B(u) < 10]; high = [u for u in users if B(u) >= 50]; mid = [u for u in users if 10 <= B(u) < 50]
calls, fail = [], {}
def make(n):
    def f(q):
        calls.append(n)
        if fail.get(n) in (q, "all"): raise OSError(n)
        return n + q.lower()
    return f
new_run = lambda **k: Rollout(make("o"), make("n"), lambda a, b: a[1:] == b[1:], **{"shares": [0, 10, 50, 100], "need": 3, "max_bad": 1, **k})
R = new_run(); assert [R.ask(u, "A") for u in (low[0], high[0])] == ["oa", "oa"] and calls == ["o", "n"] * 2 and (R.stage, R.log) == (0, [])
fail["n"] = "x"; assert R.ask(low[0], "x") == "ox" and R.stage == 1 and R.log == [(0, 2, 1)]; calls.clear()
assert R.ask(high[0], "x") == "ox" and R.ask(mid[0], "x") == "ox" and calls == ["o", "o"] and R.ask(low[0], "x") == "ox" and calls[2:] == ["n", "o"] and R.ask(low[1], "b") == "nb" == R.ask(low[2], "B") and R.stage == 2 and R.log[-1] == (1, 2, 1)
assert R.ask(mid[0], "a") == "na" and R.ask(low[0], "a") == "na" and R.ask(high[0], "a") == "oa" and R.ask(mid[1], "a") == "na" and R.stage == 3 and [R.ask(high[i], "c") for i in range(3)] == ["nc"] * 3 and R.status == "done" and R.stage == 3 and R.log[-1] == (3, 3, 0)
try: R.ask(low[0], "x"); assert False
except OSError as e: assert str(e) == "n" and len(R.log) == 4
S = new_run(shares=[10, 100]); fail["n"] = "all"; assert S.ask(low[0], "a") == "oa" and S.status == "running"; fail["o"] = "all"
try: S.ask(low[0], "a"); assert False
except OSError as e: assert str(e) == "o"
assert S.status == "stopped" and S.log == [(0, 0, 2)] and S.stage == 0; fail.clear(); calls.clear(); assert S.ask(low[0], "a") == "oa" and calls == ["o"]
W = Rollout(make("o"), make("n"), lambda a, b: False, [0], 2, 0); fail["o"] = "x"; calls.clear()
try: W.ask("u", "x"); assert False
except OSError: assert calls == ["o"] and W.log == []
assert W.ask("u", "a") == "oa" and W.status == "stopped" and W.log == [(0, 0, 1)]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s12-m05-l03 title="The bill before the first request"
An application consists of nested parts from several frameworks. Before it runs, you want to know its limits. A part is a dict with `kind`:

| kind | Fields | Meaning |
|---|---|---|
| `call` | `seconds` | one request |
| `seq` | `parts` | one after the other |
| `par` | `parts`, `width` | in the order of the list, at most `width` at the same time |
| `retry` | `part`, `attempts`, `wait` | up to `attempts` times, with the pause `wait` in between |
| `choice` | `parts` | exactly one of them |
| `fallback` | `parts` | the next one only if the one before has failed |
| `loop` | `part`, `rounds` as `[min, max]` | several rounds, one after the other |

Write `bounds(part)`. It returns a dict:

- `"min"`, `"max"`: smallest and largest number of requests. Smallest: `retry` succeeds at the first attempt, and `fallback` with the first part.
- `"seconds"`: longest time. In `par`, each part starts as soon as one of the `width` places is free, and takes its longest time.
- `"flight"`: an upper limit for the requests running at the same time: in `par`, the sum of the `width` largest values of its parts, and otherwise the largest value of the parts.

Empty `parts` give 0 everywhere, but with `choice` and `fallback` a `ValueError`.

Also write `cheapest_fix(part, limit)`: at which `retry` parts must `attempts` be set to 1, so that `max <= limit`? Choose as few as possible; if there are several ways, the one whose sorted list of paths is the smallest. A path is a tuple of indexes from the outside to the inside (index in `parts`; for a single `part`: 0); the outermost part has the path `()`. Return the sorted list of paths, or `None` if it's impossible. The input isn't changed. (There are at most 12 `retry` parts.)

@@starter
def bounds(part):
    pass

def cheapest_fix(part, limit):
    pass
@@check
import copy
C = lambda s=1: {"kind": "call", "seconds": s}; S = lambda *p: {"kind": "seq", "parts": list(p)}; P = lambda w, *p: {"kind": "par", "width": w, "parts": list(p)}
Re = lambda n, p, w=0: {"kind": "retry", "attempts": n, "wait": w, "part": p}; X = lambda k, *p: {"kind": k, "parts": list(p)}; L = lambda a, b, p: {"kind": "loop", "rounds": [a, b], "part": p}
v = lambda p: tuple(bounds(p)[k] for k in ("min", "max", "seconds", "flight"))
assert v(C(5)) == (1, 1, 5, 1) and v(S(C(), C(2))) == (2, 2, 3, 1) and v(P(2, C(4), C(1), C(2), C(5))) == (4, 4, 8, 2) and v(Re(3, C(10), 2)) == (1, 3, 34, 1) and v(X("choice", S(), C(3), S(C(), C()))) == (0, 2, 3, 1)
assert v(X("fallback", Re(2, C()), C(7))) == (1, 3, 9, 1) and v(L(0, 4, S(C(), Re(3, C())))) == (0, 16, 16, 1) and v(S()) == (0, 0, 0, 0) == v(P(3)) and v(P(2, P(3, C(), C(), C()), C(), P(2, C(), C()))) == (6, 6, 2, 5)
A = L(1, 5, S(Re(3, Re(3, C())), P(2, Re(2, C()), C()))); keep = copy.deepcopy(A); assert bounds(A)["max"] == 60 and cheapest_fix(A, 60) == [] and cheapest_fix(A, 59) == [(0, 0)] and cheapest_fix(A, 30) == [(0, 0)] and cheapest_fix(A, 29) == [(0, 0), (0, 0, 0)] and cheapest_fix(A, 15) == [(0, 0), (0, 0, 0), (0, 1, 0)] and cheapest_fix(A, 14) is None and A == keep
assert cheapest_fix(Re(4, C()), 1) == [()] and cheapest_fix(S(Re(2, C()), Re(5, C())), 4) == [(1,)] and cheapest_fix(C(), 0) is None
for k in ("choice", "fallback"):
    try: bounds(X(k)); assert False
    except ValueError: pass
print("✓ Challenge 4 passed")
