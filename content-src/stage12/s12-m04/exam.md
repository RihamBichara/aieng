@@meta
id: s12-m04-exam
title: "CrewAI & AutoGen Exam"

@@section intro
This exam checks whether you can divide work into roles and tasks, control it with flows, and understand conversations between agents down to single messages.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s12-m04-l01
Which tools does CrewAI give to the manager in the hierarchical process?

@@options
- A search engine and a calculator
+ Delegating work to a coworker, and asking a coworker a question
- Hiring and dismissing agents
- None, it only reads
@@explain
The coworkers only see what the manager writes into the order.

@@quiz x2 type=predict lesson=s12-m04-l01
```python
outputs = ["A", "B"]
def text(context):
    chosen = outputs if context is None else context
    return "+".join(chosen) or "nothing"
print(text(None), text([]), text(["B"]))
```

@@options
- `nothing nothing B`
- `A+B A+B B`
+ `A+B nothing B`
- `A+B B B`
@@explain
No setting means everything, and an empty list means nothing.

@@quiz x3 type=scenario lesson=s12-m04-l01
A crew has three agents: "Senior Analyst", "World-Class Analyst" and "Expert Analyst", with the same model and without tools. The result is no better than with one agent. What's the best next step?

@@options
- Add a fourth analyst
- Write longer backstories
- Add a manager
+ Use one agent, and check separately whether an additional role with other information or tools helps
@@explain
Different titles aren't different abilities. Each role needs a reason that can be measured.

@@quiz x4 type=debug lesson=s12-m04-l01
A crew stops before the first model call with "Missing required template variable 'year'". What happened?

@@options
+ A description contains `{year}`, but `kickoff` got no value for it
- The model doesn't know the year
- The guardrail has failed
- The clock of the computer is wrong
@@explain
It's good that this is noticed early. Literal braces in descriptions can cause it as well.

@@quiz x5 type=predict lesson=s12-m04-l01
```python
tasks, retries = 3, 3
best = tasks * 1
worst = tasks * (1 + retries)
print(best, worst)
```

@@options
- `3 9`
+ `3 12`
- `1 4`
- `3 6`
@@explain
Three repetitions are up to four attempts per task. A budget must be planned with the worst case.

@@quiz x6 type=mc lesson=s12-m04-l01
A guardrail returns `(True, value)`. What's passed on to the next tasks?

@@options
- Only the word True
- The first draft
- Nothing
+ The value, which the guardrail may have cleaned
@@explain
So a guardrail can also bring an output into a fixed form.

@@quiz x7 type=mc lesson=s12-m04-l02
What's the best division between flow and crew?

@@options
- The crew holds the rules, and the flow writes the texts
- Both do the same, so take either
+ The flow holds the fixed process and rules, and a crew does single steps that need judgement
- The flow is only for tests
@@explain
Rules in code always apply, and can be tested without a model.

@@quiz x8 type=predict lesson=s12-m04-l02
```python
log = []
def fire(rule, events):
    seen = set()
    for e in events:
        seen.add(e)
        if rule == "or" or seen == {"a", "b"}:
            log.append(rule + e)
            return
fire("or", ["b", "a"])
fire("and", ["b", "a"])
print(log)
```

@@options
+ `['orb', 'anda']`
- `['ora', 'andb']`
- `['orb', 'ora', 'anda']`
- `['orb', 'andb']`
@@explain
"or" fires with the first event, and "and" with the last one that was missing.

@@quiz x9 type=debug lesson=s12-m04-l02
`kickoff()` sometimes returns the result of `check_price`, and sometimes that of `check_stock`. Both listen to the same method. Why?

@@options
- The model is unstable
- The state is broken
- The flow has two starts
+ They run at the same time, and the return value comes from whichever finishes last
@@explain
Write both results into the state, and join them with `and_`.

@@quiz x10 type=scenario lesson=s12-m04-l02
A flow with `@persist()` books in step 2 and sends an email in step 3, which fails. You start it again with the same `id`. How do you prevent a double booking?

@@options
- By hoping that it goes on at step 3
+ Step 2 checks in the state, or with an idempotency key, whether it has already booked
- By deleting the state
- By swapping steps 2 and 3
@@explain
The state is loaded, but the methods run from the start.

@@quiz x11 type=mc lesson=s12-m04-l02
What happens with a router label that nobody listens to?

@@options
- An exception
- The router is repeated
+ The flow ends there without an error
- All methods start
@@explain
That's why a check before the run is worthwhile.

@@quiz x12 type=mc lesson=s12-m04-l03
How does a `Swarm` decide who speaks next?

@@options
+ The current speaker hands over with a tool call
- A model looks at everybody's description
- Always in the order of the list
- The agent with the shortest answer
@@explain
So no separate call is needed to choose.

@@quiz x13 type=predict lesson=s12-m04-l03
```python
sizes = [100, 50, 50, 50]
read = sum(sum(sizes[:i]) for i in range(1, len(sizes)))
print(read, sum(sizes))
```

@@options
- `250 250`
- `300 250`
- `700 250`
+ `450 250`
@@explain
100 + 150 + 200. Every speaker reads everything said before, so much more is read than was written.

@@quiz x14 type=scenario lesson=s12-m04-l03
Writer and critic should work until the critic is satisfied. Which condition do you choose?

@@options
- Only the word of the critic
- Only a maximum of 100 messages
+ The critic's word, restricted to the critic, or a maximum, whichever comes first
- The critic's word and a maximum, both must be met
@@explain
With "and", it would always run to the maximum. With only the word, perhaps for ever.

@@quiz x15 type=debug lesson=s12-m04-l03
An AutoGen agent with a tool answers a customer only with `{'count': 3}`. The model is good. What's the reason?

@@options
- The tool is broken
+ By default, the raw result of the tool is returned, without another model call
- The customer asked in JSON
- The team has no critic
@@explain
`reflect_on_tool_use=True` lets the model write an answer from it, for one more call.

@@quiz x16 type=debug lesson=s12-m04-l03
In a selector group chat, the first agent in the list speaks conspicuously often. The log is full of warnings about unknown names. What's going on?

@@options
- The first agent is the best
- The list is sorted by quality
- The maximum is too high
+ The selecting model gives invalid names, and the framework falls back to a participant
@@explain
Short, clearly different names help, and rules in code help even more.

@@quiz x17 type=mc lesson=s12-m04-l04
An agent sends a message directly, and the receiver raises an exception. What does the sender see?

@@options
+ The exception
- Nothing
- Always `None`
- The log of the receiver
@@explain
That's the difference from publishing, where nobody waits.

@@quiz x18 type=predict lesson=s12-m04-l04
```python
subscribed = {"orders": ["stock", "billing"]}
sender = "stock/ada"
reached = [f"{a}/{k}" for k in ("ada", "ben") for a in subscribed["orders"]]
print([r for r in reached if r != sender])
```

@@options
- `['billing/ada', 'billing/ben']`
- `['stock/ben', 'billing/ben']`
+ `['billing/ada', 'stock/ben', 'billing/ben']`
- `['stock/ada', 'billing/ada', 'stock/ben', 'billing/ben']`
@@explain
Only the address of the sender is left out. Another instance of the same type is another agent.

@@quiz x19 type=scenario lesson=s12-m04-l04
Two agents answer each other's published messages, and never stop. Which protection works reliably?

@@options
- A more polite system message
- Two different topics
- A larger queue
+ A counter that travels with the message, and a limit in the runtime
@@explain
A system message is a request. The limit in the runtime applies in every case.

@@quiz x20 type=scenario lesson=s12-m04-l04
A new project is to have several agents, and the team knows AutoGen from an old tutorial. What do you recommend?

@@options
- AutoGen, because the team knows it
+ A maintained framework, for example the successor, and carrying over the ideas
- An older version of AutoGen
- Waiting until AutoGen gets new features again
@@explain
Maintenance mode means no new features. Known ideas make the change easier.

@@quiz x21 type=debug lesson=s12-m04-l04
`send_message` returns `None`, although the handler returns a number. There's no exception. Which cause fits?

@@options
- The number was too large
- The key was new
+ The message has a type for which the agent has no handler
- The model has no memory
@@explain
In our test, an unhandled message type gave `None` and a log entry. Look at the type hints of the handlers.

@@exercise c1 level=challenge lesson=s12-m04-l01 title="The timetable of a crew"
Before a crew runs, you want to know time and cost. Write `timetable(tasks, agents, price)`.

- `agents`: dict name → tokens of the system message.
- A task has `name`, `agent`, `prompt` (tokens of the description), `output` (tokens of the answer), `seconds`, perhaps `context` (list of names; missing or `None`: all earlier tasks) and perhaps `parallel` (`True`: may run at the same time as others).
- **Start:** a task starts as soon as (1) all tasks of its context are finished, (2) its agent is free (an agent does one task at a time, in the order of the list: a later task never starts before an earlier one of the same agent has ended), and (3) for a task **without** `parallel`: all earlier tasks in the list are finished. In addition, no task starts before the last earlier task without `parallel` has ended.
- **Input:** system + prompt + outputs of the context (each name once).
- `price` is `(input, output)` per million tokens.

Return a dict: `"times"` (name → `(start, end)`), `"total"` (end of the last; 0 without tasks), `"input"`, `"output"` (sums), `"cost"` (rounded to 6 places), and `"critical"`: a chain of names that determines the total time. It ends with the task that ends last (if equal, the first in the list). The one before it is always the first task in the list whose end is equal to the start of its successor and which comes before it in the list. The chain ends when a task starts at 0.

A context that names an unknown or later task: `ValueError(name of the task)`.

@@starter
def timetable(tasks, agents, price):
    pass
@@check
A = {"r": 100, "w": 50}; t = lambda n, a, s, **k: {"name": n, "agent": a, "prompt": 10, "output": 1000, "seconds": s, **k}
T = [t("a", "r", 5, parallel=True), t("b", "w", 7, parallel=True, context=[]), t("c", "r", 1, parallel=True, context=[]), t("d", "w", 2, context=["a", "a"]), t("e", "r", 3, parallel=True, context=["b"]), t("f", "w", 4, parallel=True, context=["e"]), t("g", "w", 1)]
r = timetable(T, A, (1, 2)); assert r["times"] == {"a": (0, 5), "b": (0, 7), "c": (5, 6), "d": (7, 9), "e": (9, 12), "f": (12, 16), "g": (16, 17)}, r["times"]
assert r["total"] == 17 and r["output"] == 7000 and r["input"] == 3 * 110 + 4 * 60 + 1000 * (0 + 0 + 0 + 1 + 1 + 1 + 6) and r["cost"] == round((r["input"] + 14000) / 1e6, 6) and r["critical"] == ["b", "d", "e", "f", "g"], r
s = timetable([t("a", "r", 5), t("b", "w", 5, parallel=True, context=[]), t("c", "r", 5, parallel=True, context=[])], A, (0, 0)); assert s["times"] == {"a": (0, 5), "b": (5, 10), "c": (5, 10)} and s["critical"] == ["a", "b"] and s["cost"] == 0
assert timetable([], A, (1, 1)) == {"times": {}, "total": 0, "input": 0, "output": 0, "cost": 0, "critical": []}
for bad in ("zz", "b", "c"):
    try: timetable([t("a", "r", 1), t("b", "r", 1, context=[bad]), t("c", "r", 1)], A, (1, 1)); assert False
    except ValueError as e: assert str(e) == "b"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m04-l03 title="A view that fits the budget"
In long group chats, not everything can be read again on each turn. Write `view(talk, name, budget, count, summarise)`. It returns the messages for the agent `name` as a list of `(role, text)`.

- `talk`: list of `(source, text)`. The first is the task.
- **View:** own messages: `("assistant", text)`. The user's: `("user", text)`. Those of others: `("user", "SOURCE: text")`.
- `count(text)` returns the tokens. The sum over the texts of the finished view mustn't exceed `budget`.
- If everything fits, return everything.
- Otherwise: the task always stays. From the back, take as many messages as possible **without a gap**, but the last message must always be among them. The messages left out between the task and the kept ones are replaced by **one** message `("user", "Summary: " + summarise(left_out))`, where `left_out` is the list of `(source, text)`. The view with the summary must fit into the budget. Find the largest number of kept messages for which it does.
- If it doesn't fit even with only the last message kept: try the same without a summary, with as many messages as possible (at least the last). If that doesn't fit either: `ValueError`.
- Neighbouring messages of the same role are joined **at the very end** with `"\n"` (some providers demand alternation). The joining characters don't count towards the budget.

`summarise` is expensive: call it at most once for each number of kept messages, and never if everything fits. `talk` isn't changed.

@@starter
def view(talk, name, budget, count, summarise):
    pass
@@check
count = lambda s: len(s.split()); calls = []
def summ(left): calls.append(len(left)); return "x " * len(left) + "end"
T = [("user", "do it now"), ("a", "one two three"), ("b", "four five"), ("a", "six"), ("c", "seven eight nine ten"), ("b", "eleven")]
full = view(T, "a", 100, count, summ); assert full == [("user", "do it now"), ("assistant", "one two three"), ("user", "b: four five"), ("assistant", "six"), ("user", "c: seven eight nine ten\nb: eleven")] and calls == [] and view(T, "a", 17, count, summ) == full
r = view(T, "a", 16, count, summ); assert r == [("user", "do it now\nSummary: x x end"), ("assistant", "six"), ("user", "c: seven eight nine ten\nb: eleven")] and len(calls) == len(set(calls)), (r, calls)
assert view(T, "b", 11, count, summ) == [("user", "do it now\nSummary: x x x x end"), ("assistant", "eleven")] and view(T, "z", 10, count, summ) == [("user", "do it now\nc: seven eight nine ten\nb: eleven")] and view(T, "z", 9, count, summ) == [("user", "do it now\nb: eleven")] and view(T, "b", 4, count, summ) == [("user", "do it now"), ("assistant", "eleven")]
long = lambda left: "y " * 50; assert view(T, "a", 11, count, long) == [("user", "do it now"), ("assistant", "six"), ("user", "c: seven eight nine ten\nb: eleven")]
for tight in (4, 0):
    try: view(T, "a", tight, count, summ); assert False
    except ValueError: pass
assert view(T[:1], "a", 3, count, summ) == [("user", "do it now")] and view(T[:2], "a", 6, count, summ) == [("user", "do it now"), ("assistant", "one two three")] and T[0] == ("user", "do it now")
grow = lambda left: "w " * (12 if len(left) == 2 else 0); assert view(T, "a", 14, count, grow) == [("user", "do it now\nSummary: \nc: seven eight nine ten\nb: eleven")]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m04-l04 title="A runtime that doesn't lose messages"
Write a class `Runtime(handlers, retries=3, wait=10)` with a simulated clock.

- `handlers`: dict type → function `(state, message, now)`. `state` is a dict per address `(type, key)`, which survives between messages. A handler may raise an exception; then its changes to `state` must be undone completely (also nested ones).
- `publish(id, types, key, message, at=0)`: a delivery to `(type, key)` for each type in the list. If `id` was already published, nothing happens; return `False`, otherwise `True`.
- **Order:** for each address, messages are processed strictly in the order of publishing. If the first one fails, the ones behind it wait. Other addresses aren't held up.
- **Repetition:** after failed attempt number n (from 1), the next attempt is due at `now + wait * 2 ** (n - 1)`. After `1 + retries` failed attempts, the message goes to `dead` as `(type, key, id, class name of the error)`, and the next one of this address is due at the same time.
- A message isn't due before its `at`.
- `run(until)`: processes everything due up to and including `until`, in the order of time. At the same time: the address whose first message was published earlier comes first (publications are numbered; within one, the order of `types`). An address processes one message at a time, but several can be due at the same moment; each takes no time. Handlers get the time at which the delivery was **due** (but never earlier than the preceding event of the same address).
- `run` returns the list of `(time, type, key, id, "ok" or "error")`, in the order in which it happened. A later `run` continues.
- `state(type, key)` returns a copy of the state (`{}`, if there's none).

@@starter
class Runtime:
    def __init__(self, handlers, retries=3, wait=10):
        self.dead = []

    def publish(self, id, types, key, message, at=0):
        pass

    def run(self, until):
        pass

    def state(self, type, key):
        pass
@@check
bad = {}
def h(state, m, now):
    state.setdefault("log", []).append((m, now))
    if bad.get(m, 0): bad[m] -= 1; raise KeyError(m)
    state["n"] = state.get("n", 0) + 1
R = Runtime({"a": h, "b": h}, 2, 10); bad.update(x=1, z=9)
assert R.publish(1, ["b", "a"], "k", "x", 5) and R.publish(2, ["a"], "k", "y") and R.publish(3, ["a"], "q", "w", 5) and not R.publish(1, ["a"], "k", "x")
assert R.run(4) == [] and R.run(5) == [(5, "b", "k", 1, "error"), (5, "a", "k", 1, "ok"), (5, "a", "k", 2, "ok"), (5, "a", "q", 3, "ok")], R.state("a", "k")
assert R.state("b", "k") == {} and R.state("a", "k") == {"log": [("x", 5), ("y", 5)], "n": 2} and R.run(14) == [] and R.run(99) == [(15, "b", "k", 1, "ok")] and R.state("b", "k")["log"] == [("x", 15)] and R.state("a", "zz") == {}
R.publish(4, ["a"], "k", "z", 100); R.publish(5, ["a"], "k", "after", 101); R.publish(6, ["b"], "k", "free", 120)
assert R.run(200) == [(100, "a", "k", 4, "error"), (110, "a", "k", 4, "error"), (120, "b", "k", 6, "ok"), (130, "a", "k", 4, "error"), (130, "a", "k", 5, "ok")] and R.dead == [("a", "k", 4, "KeyError")], R.dead
s = R.state("a", "k"); assert s["n"] == 3 and s["log"][-1] == ("after", 130); s["log"].clear(); assert len(R.state("a", "k")["log"]) == 3
Q = Runtime({"a": h}, 0); bad["p"] = 1; Q.publish("i", ["a"], 1, "p", 3); Q.publish("j", ["a"], 1, "r", 1); Q.publish("l", ["a"], 2, "r", 3); assert Q.run(9) == [(3, "a", 1, "i", "error"), (3, "a", 1, "j", "ok"), (3, "a", 2, "l", "ok")] and Q.dead == [("a", 1, "i", "KeyError")]
print("✓ Challenge 3 passed")
