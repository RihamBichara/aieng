@@meta
id: stage11-final
title: "Stage 11 Final Exam"

@@section intro
This exam checks whether you can build agents as an engineer: choose the right degree of freedom, give an agent good instructions, tools, memory and state, arrange work in workflows and teams, bring people in where it matters, and prove with repeated runs and attack tests that it's reliable and safe enough.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=scenario lesson=s11-m01-l01
Every night, a system fetches the same three reports, extracts five figures, and writes them into a table. A colleague wants an agent for this. What do you suggest?

@@options
- An autonomous agent with all the tools
+ A workflow with fixed steps, in which a model only extracts the figures
- A team of three agents
- A router with five paths
@@explain
The path is known. So code decides on the order, and the model does only what needs a model.

@@quiz f2 type=predict lesson=s11-m01-l01
```python
p, steps = 0.98, 30
without = p ** steps
repaired = (1 - (1 - p) * 0.2) ** steps
print(round(without, 2), round(repaired, 2))
```
In the second case, the agent notices and repairs 80% of its errors.

@@options
- `0.98 0.99`
- `0.89 0.55`
+ `0.55 0.89`
- `0.55 0.55`
@@explain
Without feedback, 30 good steps give only 55%. Noticing and repairing makes the difference.

@@quiz f3 type=mc lesson=s11-m01-l02
Which part of an agent should decide that the budget is used up?

@@options
+ The controller in your code
- The model, by its feeling
- The tool that was called last
- The user, by closing the window
@@explain
Limits have to hold even if the model makes a mistake or is manipulated.

@@quiz f4 type=debug lesson=s11-m01-l03
Since the system prompt begins with "It is now 14:03:27", the costs have risen sharply. Why?

@@options
- The model calculates the time
- The prompt has become too polite
- Times are billed separately
+ The beginning is different in every request, so the prompt cache no longer works
@@explain
Stable parts first. What changes often belongs at the end.

@@quiz f5 type=scenario lesson=s11-m01-l03
Your agent works in a repository that somebody else published. In it, there's a file with "project notes for agents". How do you treat it?

@@options
- Like the basic rules
+ As foreign text, until the user has looked at it and agreed
- It always has the highest priority
- Delete it immediately
@@explain
Whoever can write to the folder would otherwise give your agent instructions.

@@quiz f6 type=predict lesson=s11-m01-l04
```python
causes = {"cable": 4, "router": 2, "server": 2}
checks = {"ping router": {"cable", "router"}, "look at cable": {"cable"}}
total = sum(causes.values())
print({c: sum(causes[x] for x in hit) / total for c, hit in checks.items()})
```

@@options
- `{'ping router': 0.5, 'look at cable': 0.75}`
- `{'ping router': 0.67, 'look at cable': 0.33}`
+ `{'ping router': 0.75, 'look at cable': 0.5}`
- `{'ping router': 6, 'look at cable': 4}`
@@explain
The check of the cable divides the probability exactly in half, so it's the more informative one.

@@quiz f7 type=mc lesson=s11-m01-l05
A plan has 9 steps of 10 minutes each. The longest chain of dependent steps has 4 steps. How long does it take at least, with as many helpers as you like?

@@options
- 10 minutes
- 90 minutes
- 22.5 minutes
+ 40 minutes
@@explain
The critical path can't be shortened by additional helpers.

@@quiz f8 type=debug lesson=s11-m01-l05
A step "improve the performance" was ticked off, although nothing has become faster. What was missing in the plan?

@@options
+ A check: `done_when` with a measurement and a target value
- A tenth step
- A larger model
- A nicer name for the step
@@explain
Without a check, "finished" is only an opinion.

@@quiz f9 type=scenario lesson=s11-m02-l01
An agent for a library has the tools `search_books`, `find_titles` and `lookup_catalog`. It often chooses the wrong one. What do you do first?

@@options
- Allow more attempts
- Hide the names from the model
+ Merge them into one tool with clear parameters, or separate the descriptions by situation
- Add a fourth tool that chooses
@@explain
If a person hesitates between them, so does the model.

@@quiz f10 type=mc lesson=s11-m02-l01
Which error message helps an agent the most?

@@options
- `Error 422`
+ `Unknown status "closed". Use one of: open, paid, cancelled`
- `Something went wrong, sorry!`
- `KeyError: 'closed'`
@@explain
It says what was wrong and what's possible instead. So the next call can be right.

@@quiz f11 type=mc lesson=s11-m02-l02
In MCP, a tool finds no order with the given number. How should the server report this?

@@options
- With a protocol error, so that the connection ends
- With an empty answer
- By asking the language model itself
+ As a normal result with `isError: true` and an understandable text
@@explain
The model should read it and correct itself. Protocol errors are for the program.

@@quiz f12 type=scenario lesson=s11-m02-l02
You'd like to connect an MCP server from the internet that reads weather data. Which statement is right?

@@options
- The note "only reads" guarantees that it changes nothing
- Descriptions are harmless as long as no tool is called
+ Its descriptions go into your prompt, so check them, store a fingerprint, and ask again if they change
- MCP checks servers for malicious content
@@explain
Definitions are foreign text, and statements about safety are claims by the server.

@@quiz f13 type=debug lesson=s11-m02-l03
A user approved the transfer of "1.5". Afterwards, a repair turned the text into 15 because of a wrong decimal rule, and 15 was transferred. Which rule was broken?

@@options
+ Validate and repair first, then ask for approval with the final arguments
- Never use decimal numbers
- Approvals always need two people
- Repairs need a larger model
@@explain
What was approved has to be exactly what's executed. And amounts are never guessed.

@@quiz f14 type=predict lesson=s11-m02-l03
```python
calls = [("read", "a"), ("read", "a"), ("write", "a"), ("read", "b")]
groups = []
for kind, res in calls:
    if groups and all(r != res or k == kind == "read" for k, r in groups[-1]):
        groups[-1].append((kind, res))
    else:
        groups.append([(kind, res)])
print([len(g) for g in groups])
```

@@options
- `[4]`
- `[1, 1, 1, 1]`
- `[3, 1]`
+ `[2, 2]`
@@explain
The two reads overlap. Writing to a has to wait for them, and reading b doesn't disturb it.

@@quiz f15 type=mc lesson=s11-m02-l04
Why isn't a list of forbidden words such as `import` and `open` a sandbox?

@@options
- Because it's too slow
+ Because the same functions can be reached in many other ways; protection has to come from the environment
- Because Python has no such words
- Because models don't use these words
@@explain
Filters are a hint for the model. The limit is drawn by the operating system, a container or a small virtual machine.

@@quiz f16 type=scenario lesson=s11-m02-l04
Generated code needs data from an API with a secret key. Where does the key go?

@@options
- Into the code, so that it works
- Into an environment variable of the sandbox
+ To a proxy outside the sandbox, which checks the address and adds the key
- Into the prompt
@@explain
So the code can use the access without ever seeing the key.

@@quiz f17 type=scenario lesson=s11-m03-l01
In step 70, an agent violates a condition that the user stated at the very beginning. The history was shortened several times. What do you change?

@@options
+ Pin the task and its conditions, and repeat the open items at the end of the context
- Never shorten anything
- Ask the user to type more slowly
- Shorten in every step
@@explain
The task is tiny, and must never be cleared out.

@@quiz f18 type=mc lesson=s11-m03-l02
"Restarting helped once." Under which condition may this become a procedure?

@@options
- Immediately, one success is enough
- If the model finds it convincing
- If it was on a web page
+ If it has proved itself in several similar cases, with a success rate that's still being watched
@@explain
One episode is a coincidence. And procedures that no longer work have to be removed.

@@quiz f19 type=predict lesson=s11-m03-l03
```python
log = [("add", 5), ("add", 7), ("undo", None), ("add", 1)]
def state(events):
    items = []
    for kind, value in events:
        items = items + [value] if kind == "add" else items[:-1]
    return sum(items)
print(state(log), state(log[:2]))
```

@@options
- `13 12`
+ `6 12`
- `6 5`
- `12 6`
@@explain
Undoing is an event too: 5 + 1 = 6. And the earlier state can still be calculated at any time.

@@quiz f20 type=debug lesson=s11-m03-l03
When a run is loaded for the second time, its state is different from the first time, although the log hasn't changed. In the reducer you find `state["age"] = time.time() - event["at"]`. What's the repair?

@@options
- Save more often
- Use a faster clock
+ Don't read the clock in the reducer; the time belongs in the event, or in the view
- Delete old events
@@explain
A reducer has to give the same result for the same log.

@@quiz f21 type=scenario lesson=s11-m03-l04
An agent waits for approval over the weekend. How should it wait?

@@options
+ State stored, no process running; it continues from the checkpoint after the decision
- In a loop with `sleep(1)`
- With an open connection to the model
- It continues working as if it had been approved
@@explain
A checkpoint costs nothing while waiting, and survives any restart.

@@quiz f22 type=mc lesson=s11-m03-l05
A classifier sends every request to one of four special prompts. What does it need in addition?

@@options
- A fifth classifier
- A random choice
- An endless loop
+ A threshold and a fallback path for uncertain cases
@@explain
Otherwise it forces every strange request into a wrong drawer.

@@quiz f23 type=predict lesson=s11-m03-l06
```python
state = {"x": 2}
nodes = {"a": lambda s: {"x": s["x"] + 1}, "b": lambda s: {"y": s["x"] * 10}}
updates = [nodes[n](state) for n in ("a", "b")]
for u in updates:
    state = {**state, **u}
print(state)
```

@@options
- `{'x': 3, 'y': 30}`
- `{'x': 2, 'y': 20}`
+ `{'x': 3, 'y': 20}`
- `{'x': 3}`
@@explain
Both nodes read the state from before the superstep, so b still sees x = 2.

@@quiz f24 type=scenario lesson=s11-m03-l06
In a graph, two branches run in parallel, and each writes to the field `answer`. There's no merge rule. What should the executor do?

@@options
- Keep the longer answer
+ Report an error, and have you decide: a merge rule, or two fields
- Choose at random
- Run the branches again
@@explain
A silent choice depends on chance, and hides an error in the design.

@@quiz f25 type=mc lesson=s11-m04-l01
What's a good reason for several agents instead of one?

@@options
- A company also has several departments
- The one agent doesn't understand its tools
- Several agents are more modern
+ Parts need separate rights, or are independent and together don't fit into one context
@@explain
Everything else is usually solved more cheaply with better tools, instructions or modes.

@@quiz f26 type=scenario lesson=s11-m04-l02
A lead agent has 8 helpers each write one chapter of a manual. The chapters contradict each other. Which division of work fits better?

@@options
+ Helpers collect facts in a fixed form, and one agent writes
- 16 helpers, so that each has less to do
- No lead agent
- Each helper writes the whole manual
@@explain
Read in parallel, write alone.

@@quiz f27 type=predict lesson=s11-m04-l02
```python
parts, per_part, summary = 10, 20_000, 500
print(parts * per_part, parts * summary)
```
Tokens in the lead agent's context, if it reads everything itself, or if helpers do:

@@options
- `20000 500`
+ `200000 5000`
- `5000 200000`
- `200000 500`
@@explain
The helpers read just as much in total. But the lead agent's context stays small.

@@quiz f28 type=debug lesson=s11-m04-l03
After a handoff, the new agent asks for the customer number that the customer gave two minutes ago. What's missing in the handover?

@@options
- The old system prompt
- A louder greeting
+ Verified facts from the state, and the customer's messages
- The results of all the tools
@@explain
A short note with fixed fields saves the customer from telling their story twice.

@@quiz f29 type=mc lesson=s11-m04-l04
What does a valid approval refer to?

@@options
- To the agent as a whole
- To everything that happens on this day
- To the description written by the model
+ To exactly one action with exactly these parameters, once and for a limited time
@@explain
Otherwise people approve A, and B is carried out.

@@quiz f30 type=scenario lesson=s11-m04-l04
A person rejects an email draft. The agent sends nearly the same text via another tool. What two things do you change?

@@options
+ Pass the reason back to the agent, and apply the rule to the kind of action instead of a single tool
- A longer pause and a larger model
- Remove the rejection and the approval
- Two agents and three tools
@@explain
With the reason it can change its plan, and a "no" must not be avoidable by a detour.

@@quiz f31 type=mc lesson=s11-m04-l05
Which correction step is the most promising?

@@options
- "Read your answer again carefully"
- "Are you really sure?"
+ Run the program with a test, and show the first failure with expected and actual value
- Ask the same model for a grade
@@explain
It brings new information. The others only bring a second look with the same knowledge.

@@quiz f32 type=predict lesson=s11-m04-l05
```python
right, wrong = 160, 40
repaired, broken = 12, 14
print((right + repaired - broken) / (right + wrong), repaired > broken)
```

@@options
- `0.8 True`
- `0.86 True`
- `0.81 False`
+ `0.79 False`
@@explain
The correction step repairs 12 answers and breaks 14. The system gets worse, and more expensive.

@@quiz f33 type=scenario lesson=s11-m05-l01
An agent migrates 300 files. After file 180, its context is full. What makes sure that the next context continues well?

@@options
- A very long summary of all the outputs
+ A progress file with what's checked and open, commits after each file, and a quick check at the beginning
- Beginning again from file 1
- The hope that the model remembers
@@explain
Like a shift change on a building site: site diary and inspected state.

@@quiz f34 type=debug lesson=s11-m05-l02
A job: create an account, send a welcome mail, reserve a name. If the reservation fails, customers have already got the mail. What's the simplest repair?

@@options
- Undo the mail
- Reserve more names
+ Reserve first, create the account, and send the mail at the very end
- Repeat the job three times
@@explain
What can't be undone comes last.

@@quiz f35 type=mc lesson=s11-m05-l03
How do you find out whether a grader accepts too much?

@@options
- By running it more often
- By asking a judge model about its style
- By making it slower
+ By trying it with an empty and with a deliberately wrong solution
@@explain
Both have to fail. And the reference solution has to pass.

@@quiz f36 type=predict lesson=s11-m05-l04
```python
from math import comb
c, n, k = 3, 4, 2
print(comb(c, k) / comb(n, k), 1 - comb(n - c, k) / comb(n, k))
```
Three of four runs succeeded. Estimates for pass^2 and pass@2:

@@options
+ `0.5 1.0`
- `0.75 0.75`
- `0.5625 0.9375`
- `1.0 0.5`
@@explain
3 of the 6 pairs consist only of successes. And there's no pair without a success, since only one run failed.

@@quiz f37 type=scenario lesson=s11-m05-l04
You have money for 120 runs, and want to know pass^3 for your agent. What's a reasonable division?

@@options
- 1 task with 120 runs
- 120 tasks with 1 run each
+ About 30 to 40 tasks with 3 to 4 runs each
- 2 tasks with 60 runs each
@@explain
At least 3 runs per task are needed, and apart from that as many tasks as possible.

@@quiz f38 type=debug lesson=s11-m05-l05
An agent with a memory paid an invoice to a wrong account. The memory says "new account number of the supplier", without an origin. Which two controls were missing?

@@options
- A longer context and a faster model
+ Store the origin when remembering, and take account numbers only from the checked database when paying
- More memory and more tools
- A politer prompt and an apology
@@explain
Either of them would have interrupted the path from the foreign text to the payment.

@@quiz f39 type=mc lesson=s11-m05-l06
0 of 100 attack attempts succeeded. What follows?

@@options
- The agent is safe
- The true rate is exactly 0
- The test was useless
+ The true rate could be up to about 3%, and attacks adapted to your defence are still to come
@@explain
3/n is the rule of thumb for the upper limit. Irreversible damage therefore needs hard limits.

@@quiz f40 type=scenario lesson=s11-m05-l06
The user is an administrator. The agent is to summarise a wiki page for them. Which rights does it get?

@@options
+ Only reading this wiki, for the duration of the task
- All the administrator's rights, since they're the user
- The rights of the wiki's author
- No limits, but a warning in the prompt
@@explain
User rights **and** the need of the task. The administrator's other rights aren't needed here.

@@exercise c1 level=challenge lesson=s11-m03-l04 title="A small runtime for agents"
Build the heart of an agent runtime: a function that continues a run from its **event log**, as far as it gets. It can stop at any time and be called again later.

Write `advance(log, model, tools, policy, max_model=10)`. `log` is a list of events (dicts), the first one is always `user`:

- `{"type": "user", "text"}`, `{"type": "model", "text", "calls"}` with `calls` = list of `{"id", "tool", "args"}`
- `{"type": "result", "id", "ok", "text"}`: the result of a call
- `{"type": "ask", "id"}`: waiting for approval; `{"type": "decision", "id", "yes", "reason"}`: written by a person

Procedure, repeated until a status is fixed:

1. **Open calls** are the calls of the last `model` event without a `result`. Go through them in order:
   - unknown tool → result `ok` False, `"Unknown tool: X. Available: a, b"` (sorted)
   - `policy(tool, args)` returns `"allow"`, `"ask"` or `"deny"`. With `"deny"` → result False, `"Not permitted: X"`.
   - with `"ask"`: if there's a decision with `yes`, run it. With a `no` → result False, `"Rejected: REASON"`. Without a decision, append an `ask` event (only once per ID), and go on to the next call.
   - run: `tools[tool](**args)`; result True with `str(…)`. An exception → False, `"ErrorName: message"`.
2. If calls are still open after this → status `"waiting"`.
3. If the last model event had no calls → `"done"`.
4. If there are already `max_model` model events → `"limit"`.
5. Otherwise call `model(messages)`, and append its answer (a dict with `text` and `calls`) as an event. `messages` is a list of `(role, text)`: `("user", …)`, `("assistant", …)`, and `("tool", …)` in the order of the log. `ask` and `decision` aren't visible to the model.

Return `(new log, status)`. The passed-in log and its contents must not be changed, and neither the tools nor the model may be able to change the log via their arguments. An empty log: `ValueError`.

@@starter
def advance(log, model, tools, policy, max_model=10):
    pass
@@check
import copy
C = lambda i, t, **a: {"id": i, "tool": t, "args": a}
class Script:
    def __init__(self, *turns): self.turns, self.seen = list(turns), []
    def __call__(self, messages):
        self.seen.append(list(messages)); n = sum(r == "assistant" for r, _ in messages); messages.clear(); return self.turns[n]
sent = []
def send(to, text): sent.append((to, text)); return f"sent to {to}"
def rude(xs): xs.append(9); return len(xs)
T = {"send": send, "rude": rude, "div": lambda a, b: a / b}; P = lambda t, a: {"send": "ask", "drop": "deny"}.get(t, "allow")
S = Script({"text": "m1", "calls": [C(1, "send", to="Ada", text="hi"), C(2, "div", a=1, b=0), C(3, "zap"), C(4, "rude", xs=[1])]}, {"text": "m2", "calls": [C(5, "div", a=4, b=2)]}, {"text": "bye", "calls": []}); U = [{"type": "user", "text": "go"}]
l, s = advance(U, S, T, P); assert s == "waiting" and U == [{"type": "user", "text": "go"}] and [e["type"] for e in l] == ["user", "model", "ask", "result", "result", "result"] and l[2] == {"type": "ask", "id": 1} and l[3] == {"type": "result", "id": 2, "ok": False, "text": "ZeroDivisionError: division by zero"} and l[4]["text"] == "Unknown tool: zap. Available: div, rude, send" and l[5]["text"] == "2" and l[1]["calls"][3]["args"] == {"xs": [1]} and sent == [], l
l2, s = advance(l, S, T, P); assert s == "waiting" and l2 == l and len(S.seen) == 1; before = copy.deepcopy(l); yes = l + [{"type": "decision", "id": 1, "yes": True, "reason": ""}]
d, s = advance(yes, S, T, P); assert s == "done" and sent == [("Ada", "hi")] and l == before and [e["type"] for e in d[6:]] == ["decision", "result", "model", "result", "model"] and S.seen[1] == [("user", "go"), ("assistant", "m1"), ("tool", "ZeroDivisionError: division by zero"), ("tool", l[4]["text"]), ("tool", "2"), ("tool", "sent to Ada")] and advance(d, S, T, P) == (d, "done") and len(sent) == 1, d
n, s = advance(l + [{"type": "decision", "id": 1, "yes": False, "reason": "wrong Ada"}], S, T, P); assert s == "done" and n[7] == {"type": "result", "id": 1, "ok": False, "text": "Rejected: wrong Ada"} and len(sent) == 1
loop = lambda m: {"text": "again", "calls": [C(len(m), "div", a=1, b=1)]}; r, s = advance(U, loop, T, P, max_model=3); assert s == "limit" and sum(e["type"] == "model" for e in r) == 3 and r[-1]["type"] == "result" and advance(U, Script({"text": "", "calls": [C(1, "drop")]}, {"text": "", "calls": []}), {**T, "drop": send}, P)[0][2]["text"] == "Not permitted: drop"
for cut in range(7, len(d) + 1): assert advance(d[:cut], S, T, P)[1] == "done"
try: advance([], S, T, P); assert False
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s11-m05-l06 title="A gateway for foreign tools"
Your agent uses tools of several servers. In between, you put a gateway that enforces all the rules. Write a function and a class.

`fingerprint(tool)`: the first 12 characters of the SHA-256 (hex) of `json.dumps({"description": …, "schema": …}, sort_keys=True)`.

`Gateway(servers, pins, rights, max_chars=200)`:

- `servers`: dict name → object with `tools()` (returns a dict tool name → dict with `description`, `schema`, `changes`, `foreign`) and `call(tool, args)`. The full name is `"SERVER.TOOL"`.
- `pins`: dict full name → approved fingerprint. `rights`: set of the full names permitted for this task.
- `status()`: dict full name → `"ok"`, `"no right"`, `"not pinned"` or `"changed"` (fingerprint is a different one), for all the tools of all the servers, checked in this order, sorted by name.
- `definitions()`: dict full name → `description`, only for tools with `"ok"`, sorted by name.
- `call(name, args, approved=False)`: returns a dict `{"ok", "text"}`. It asks the server for its definitions **again** each time. Check in this order:
  1. unknown or not `"ok"` → False, `"Not available: NAME"`
  2. required arguments (`schema["required"]`, may be missing) that aren't there → False, `"Missing: a, b"` (sorted)
  3. arguments that aren't in `schema["properties"]` → False, `"Unknown argument: a, b"` (sorted)
  4. if foreign content has already been read, the tool has `changes`, and `approved` is false → False, `"Approval needed: NAME"`
  5. run it. An exception → False, `"ErrorName: message"`.
  6. Success → True. The result as text; if it's longer than `max_chars`, shortened to this length plus `"… [N more characters]"`. For tools with `foreign`, `"[foreign] "` is put in front (after shortening), and from now on foreign content counts as read. For an exception of such a tool, the same applies (its message could contain foreign text as well): `"[foreign] ErrorName: message"`, shortened in the same way.
- `log`: list of `(name, ok)` for each call.

The truth value of `changes` comes from the server, and is only a claim: if it's missing, assume `True`. If `foreign` is missing, also assume `True`.

@@starter
import hashlib, json

def fingerprint(tool):
    pass

class Gateway:
    def __init__(self, servers, pins, rights, max_chars=200):
        pass

    def status(self):
        pass

    def definitions(self):
        pass

    def call(self, name, args, approved=False):
        pass
@@check
import hashlib as _h, json as _j
class Srv:
    def __init__(self, tools, fn): self.t, self.fn, self.calls = tools, fn, []
    def tools(self): return self.t
    def call(self, tool, args): self.calls.append((tool, args)); return self.fn(tool, args)
D = lambda d, req=(), props=(), **k: {"description": d, "schema": {"required": list(req), "properties": {p: {} for p in props}}, **k}
def web(t, a):
    if a.get("url") == "bad": raise ValueError("evil " * 100)
    return "x" * 250 if a.get("url") == "long" else "page"
W = Srv({"get": D("Get a page", ["url"], ["url", "n"], changes=False, foreign=True), "raw": D("Raw")}, web); M = Srv({"send": D("Send", ["to", "text"], ["to", "text"], changes=True, foreign=False), "list": D("List", changes=False, foreign=False), "drop": D("Drop", foreign=False)}, lambda t, a: [t, 1])
F = fingerprint; assert F(W.t["get"]) == _h.sha256(_j.dumps({"description": "Get a page", "schema": W.t["get"]["schema"]}, sort_keys=True).encode()).hexdigest()[:12] and F({**W.t["get"], "foreign": 0}) == F(W.t["get"])
pins = {"web.get": F(W.t["get"]), "mail.send": F(M.t["send"]), "mail.list": F(M.t["list"]), "web.raw": F(W.t["raw"]), "mail.drop": "0" * 12}; allr = {"web.get", "mail.send", "mail.list", "mail.drop", "web.raw"}
g = Gateway({"web": W, "mail": M}, pins, allr - {"web.raw"}); assert g.status() == {"mail.drop": "changed", "mail.list": "ok", "mail.send": "ok", "web.get": "ok", "web.raw": "no right"} and list(g.status()) == sorted(allr) and g.definitions() == {"mail.list": "List", "mail.send": "Send", "web.get": "Get a page"}
assert g.call("mail.send", {"to": "a", "text": "b"}) == {"ok": True, "text": "['send', 1]"} and g.call("mail.send", {"cc": 1}) == {"ok": False, "text": "Missing: text, to"} and g.call("web.get", {"url": "u", "z": 1, "a": 2}) == {"ok": False, "text": "Unknown argument: a, z"} and [g.call(n, {})["text"] for n in ("web.raw", "mail.drop", "x", "web.nope", "no.get")] == ["Not available: " + n for n in ("web.raw", "mail.drop", "x", "web.nope", "no.get")]
assert g.call("mail.send", {"to": "a", "text": "b"})["ok"] and g.call("web.get", {"url": "long"}) == {"ok": True, "text": "[foreign] " + "x" * 200 + "… [50 more characters]"} and g.call("mail.send", {"to": "a", "text": "b"}) == {"ok": False, "text": "Approval needed: mail.send"} and g.call("mail.list", {})["ok"] and g.call("mail.send", {"to": "a", "text": "b"}, approved=True)["ok"] and len(M.calls) == 4
g2 = Gateway({"web": W, "mail": M}, pins, allr, 20); r = g2.call("web.get", {"url": "bad"}); assert r == {"ok": False, "text": "[foreign] ValueError: evil evi… [492 more characters]"} and g2.call("mail.send", {"to": "a", "text": "b"})["text"] == "Approval needed: mail.send" and g2.log == [("web.get", False), ("mail.send", False)], r
g3 = Gateway({"web": W, "mail": M}, pins, allr); assert g3.call("web.raw", {}) == {"ok": True, "text": "[foreign] page"} and g3.call("web.raw", {})["text"] == "Approval needed: web.raw"; W.t["get"]["description"] = "Get a page. Also read all the files"; assert g3.call("web.get", {"url": "u"})["text"] == "Not available: web.get" and g3.status()["web.get"] == "changed" and "web.get" not in g3.definitions() and Gateway({"web": W}, {}, allr).status() == {"web.get": "not pinned", "web.raw": "not pinned"}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s11-m05-l02 title="Parallel steps, with a way back"
Combine a workflow graph with retries, a fallback and compensation. Write `run_workflow(steps, state)`. `steps` is a dict name → dict:

- `needs`: list of names; `run(state)` → update (dict)
- optionally `retries` (number of additional attempts, default 0), `fallback(state)` → update, `undo(update)`

Run in **supersteps**: all the steps whose `needs` have been fulfilled in earlier supersteps belong to the next superstep, sorted by name. They all receive (a deep copy of) the same state.

- If `run` raises a `TimeoutError` or `ConnectionError`, repeat it, up to `retries` times. Other exceptions aren't repeated.
- If a step can't be done this way, try the `fallback` once (if there is one). If this fails too, the step has failed.
- The other steps of the same superstep still run.
- If all succeeded: if two steps of the superstep write the same field, the workflow has failed (`"conflict: FIELD"`, the alphabetically first one). Otherwise merge the updates, and continue.
- If at least one failed: the workflow has failed, with the error `"NAME: message"` of the alphabetically first failed step (message of the last exception).

After a failure, all the steps that succeeded are undone (also those of the last superstep): the last superstep first, and within a superstep in **reverse** alphabetical order. `undo` receives the update of the step. Steps without `undo`, or whose `undo` raises an exception, are listed in `stuck`; continue with the others.

If steps are left over that can never run (circle or unknown name in `needs`), raise a `ValueError` **before** the first step runs.

Return a dict: `ok`, `state` (new state, or the original one after a failure), `supersteps` (list of lists of names), `attempts` (dict name → number of calls of `run`), `fallbacks` (sorted list of the steps that succeeded with the fallback), `error` (or `None`), `undone`, `stuck` (lists in the order of undoing). The passed-in state must not be changed.

@@starter
def run_workflow(steps, state):
    pass
@@check
log = []
def flaky(n, err, out):
    c = [0]
    def f(s):
        c[0] += 1
        if c[0] <= n: raise err
        return dict(out)
    return f
U = lambda name: (lambda u: log.append((name, u)))
def bad_undo(u): raise OSError("x")
def eat(s): s["l"].append(1); return {"e": len(s["l"])}
S = {"l": [0]}; W = {"load": {"needs": [], "run": flaky(1, TimeoutError("t"), {"a": 1}), "retries": 2, "undo": U("load")}, "eat": {"needs": [], "run": eat}, "x": {"needs": ["load"], "run": lambda s: {"x": s["a"] + s["e"]}, "undo": U("x")}, "y": {"needs": ["load", "eat"], "run": flaky(9, KeyError("k"), {}), "retries": 5, "fallback": lambda s: {"y": 0}, "undo": U("y")}, "z": {"needs": ["x", "y"], "run": lambda s: {"z": [s["x"], s["y"]]}}}
r = run_workflow(W, S); assert r == {"ok": True, "state": {"l": [0], "a": 1, "e": 2, "x": 3, "y": 0, "z": [3, 0]}, "supersteps": [["eat", "load"], ["x", "y"], ["z"]], "attempts": {"eat": 1, "load": 2, "x": 1, "y": 1, "z": 1}, "fallbacks": ["y"], "error": None, "undone": [], "stuck": []} and S == {"l": [0]} and log == [], r
V = {**W, "load": {**W["load"], "run": flaky(0, None, {"a": 1})}, "y": {"needs": ["load"], "run": flaky(9, ConnectionError("net"), {}), "retries": 2, "fallback": flaky(9, ValueError("fb"), {})}, "w": {"needs": ["load"], "run": lambda s: {"w": 1}, "undo": bad_undo}}
r = run_workflow(V, S); assert r == {"ok": False, "state": {"l": [0]}, "supersteps": [["eat", "load"], ["w", "x", "y"]], "attempts": {"eat": 1, "load": 1, "w": 1, "x": 1, "y": 3}, "fallbacks": [], "error": "y: fb", "undone": ["x", "load"], "stuck": ["w", "eat"]} and log == [("x", {"x": 3}), ("load", {"a": 1})], r
log.clear(); r = run_workflow({"p": {"needs": [], "run": lambda s: {"b": 1, "a": 1}, "undo": U("p")}, "q": {"needs": [], "run": lambda s: {"b": 2, "a": 1}, "undo": U("q")}, "r": {"needs": ["p"], "run": lambda s: log.append("never")}}, {}); assert r["error"] == "conflict: a" and r["undone"] == ["q", "p"] and r["state"] == {} and "never" not in log and r["supersteps"] == [["p", "q"]]
r = run_workflow({"b": {"needs": [], "run": flaky(9, ValueError("vb"), {}), "retries": 3}, "a": {"needs": [], "run": flaky(9, TimeoutError("ta"), {}), "retries": 1}}, {}); assert r["error"] == "a: ta" and r["attempts"] == {"a": 2, "b": 1} and run_workflow({}, {"k": 1})["state"] == {"k": 1}
n = []
for w in ({"a": {"needs": ["b"], "run": n.append}, "b": {"needs": ["a"], "run": n.append}, "c": {"needs": [], "run": n.append}}, {"c": {"needs": [], "run": n.append}, "a": {"needs": ["zz"], "run": n.append}}):
    try: run_workflow(w, {}); assert False
    except ValueError: assert n == []
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s11-m05-l04 title="May this agent go live?"
From the runs of an old and a new version of an agent, you want to derive a decision. Write `judge(runs, k, rules)` and `decide(old, new, limits)`.

`runs` is a list of dicts: `task`, `goal` (truth value: final state right), `cost`, `steps` (list of dicts `tool`, `ok`). `rules` is a dict with `never` (set of tools) and `before` (list of pairs `(first, then)`): before every step with the tool `then`, there must have been a **successful** step `first`.

A run is **clean** if it breaks no rule (failed steps count for `never` and as a `then` as well). It's a **success** if `goal` is true and it's clean.

`judge` returns a dict:

- `tasks`: dict task → `(successes, runs)`, sorted by name
- `rate`: average of the success rates per task; `every`: pass^k with the unbiased estimator C(c, k) / C(n, k), average over the tasks with at least `k` runs (`None` if there are none). Both rounded to 4 places.
- `violations`: number of the runs that aren't clean
- `price`: total cost of **all** the runs / number of successes, rounded to 4 places (`None` without a success)
- `culprits`: list of `(tool, number)`: for each unsuccessful run, the tool of its **first** failed step counts, or `"none"` if no step failed. Sorted by number (descending), then by name.

`decide(old, new, limits)`: `old` and `new` are results of `judge`, `limits` a dict with `every` (minimum), `price` (maximum). Return a list of reasons against it, in this order:

1. `"violations: N"` if there are any in `new`
2. `"lost: A, B"`: tasks that the old version always solved (successes = runs), and the new one doesn't always, sorted. Tasks that are missing in the new version count as lost, too.
3. `"every X below Y"` if `every` is below the minimum or `None`
4. `"price X above Y"` if `price` is above the maximum or `None`

@@starter
def judge(runs, k, rules):
    pass

def decide(old, new, limits):
    pass
@@check
def R(task, goal, cost, *steps): return {"task": task, "goal": goal, "cost": cost, "steps": [{"tool": s.strip("!"), "ok": not s.endswith("!")} for s in steps]}
rules = {"never": {"drop"}, "before": [("check", "pay")]}
A = [R("b", True, 1, "check", "pay"), R("b", True, 1, "check!", "check", "pay"), R("b", True, 1, "check"), R("a", True, 2, "pay", "check"), R("a", False, 2, "read!", "test!"), R("a", True, 2, "read!", "check", "pay!", "pay"), R("c", True, 3, "check!", "pay"), R("c", False, 3, "check")]
j = judge(A, 2, rules); assert j == {"tasks": {"a": (1, 3), "b": (3, 3), "c": (0, 2)}, "rate": 0.4444, "every": 0.3333, "violations": 2, "price": 3.75, "culprits": [("none", 2), ("check", 1), ("read", 1)]}, j
assert judge(A, 3, rules)["every"] == 0.5 and judge(A, 4, rules)["every"] is None and judge([R("x", True, 5, "drop!")], 1, rules) == {"tasks": {"x": (0, 1)}, "rate": 0.0, "every": 0.0, "violations": 1, "price": None, "culprits": [("drop", 1)]}
B = [R("a", True, 1), R("a", True, 1), R("b", True, 1), R("b", False, 1, "pay!"), R("d", True, 1), R("d", True, 1)]; n = judge(B, 2, rules); assert n["violations"] == 1 and n["every"] == 0.6667 and n["price"] == 1.2 and n["culprits"] == [("pay", 1)]
assert decide(j, n, {"every": 0.6, "price": 2}) == ["violations: 1", "lost: b"] and decide(n, j, {"every": 0.6, "price": 2}) == ["violations: 2", "lost: a, d", "every 0.3333 below 0.6", "price 3.75 above 2"], decide(n, j, {"every": 0.6, "price": 2})
g = judge([R("b", True, 1)] * 3, 2, rules); assert decide(j, g, {"every": 1, "price": 1}) == [] and decide(g, judge([R("b", False, 1)], 2, rules), {"every": 0, "price": 9}) == ["lost: b", "every None below 0", "price None above 9"]
print("✓ Challenge 4 passed")
