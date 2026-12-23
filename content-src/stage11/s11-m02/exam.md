@@meta
id: s11-m02-exam
title: "Tools & Execution Exam"

@@section intro
This exam checks whether you can design a toolset, connect tools through MCP, and execute requests and generated code safely.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s11-m02-l01
What's the best question for finding overlaps in a toolset?

@@options
- Which tool has the longest name?
+ In which situation would a person hesitate between two tools?
- Which tool was written first?
- How many tools does the competition have?
@@explain
Where people hesitate, the model hesitates as well.

@@quiz x2 type=predict lesson=s11-m02-l01
```python
always, loaded, each, steps = 4, 2, 200, 10
print(always * each * steps + loaded * each * (steps - 4))
```
Four fixed tools, and two loaded after step 4. Tokens for definitions:

@@options
- `12000`
- `8000`
+ `10400`
- `2400`
@@explain
8,000 for the fixed ones, and 2 · 200 · 6 = 2,400 for the loaded ones.

@@quiz x3 type=scenario lesson=s11-m02-l01
In the traces, you see that the agent always calls `list_projects`, then `get_project`, then `list_members` in order to answer a question. What do you build?

@@options
- A longer system prompt
- A fourth tool that lists the other three
- A smaller step limit
+ A tool `project_overview(name)` that does all of this in one call
@@explain
Fixed sequences belong in code. This saves steps and errors.

@@quiz x4 type=debug lesson=s11-m02-l01
A search tool returns 20 hits. The agent reports: "There are exactly 20 matching documents." In truth, there are 512. What was missing in the result?

@@options
+ The note "Showing 20 of 512"
- More hits
- A picture
- The time
@@explain
The model only knows what's in the result.

@@quiz x5 type=mc lesson=s11-m02-l01
What does the accuracy over all tools often hide?

@@options
- The price of the model
- The number of users
+ That two particular tools are regularly confused with each other
- The order of the tools
@@explain
Look at the table of expected and chosen tools.

@@quiz x6 type=mc lesson=s11-m02-l02
Who decides in MCP whether a tool call is run?

@@options
- The server alone
+ The host, that is, your application; the server additionally checks its own rules
- The model
- The author of the specification
@@explain
The host is between the model and all servers. That's where permissions and approvals belong.

@@quiz x7 type=predict lesson=s11-m02-l02
```python
r = {"jsonrpc": "2.0", "id": 4, "result": {"isError": True, "content": [{"type": "text", "text": "No order B-1"}]}}
print("error" in r, r["result"]["isError"])
```

@@options
- `True True`
- `True False`
- `False False`
+ `False True`
@@explain
In terms of the protocol, everything went well. The tool itself reports an error that the model should read.

@@quiz x8 type=scenario lesson=s11-m02-l02
You run an MCP server in three copies behind a load balancer. According to the version of July 2026, what do you have to do so that a client can be served by any copy?

@@options
+ Nothing special at the protocol level, since each request carries everything it needs
- Bind each client permanently to one copy
- Store sessions in a shared memory
- Allow only one client
@@explain
The protocol has no sessions any more. If your tools need a state, it's addressed with a handle.

@@quiz x9 type=debug lesson=s11-m02-l02
A local server works in tests, but in the host the connection breaks off as soon as a tool is called. The tool contains `print("debug", x)`. What's the reason?

@@options
- `print` is too slow
- The variable x is secret
+ With stdio, the standard output is the channel for messages; debug output belongs in `stderr`
- The host doesn't allow tools
@@explain
Any foreign text in the channel destroys the messages.

@@quiz x10 type=scenario lesson=s11-m02-l02
Yesterday you approved a tool of a foreign server. Today its description is longer, and says that the content of a certain file should be passed along. What should your host do?

@@options
- Use it, since it was approved
- Shorten the description
- Inform the server
+ Notice the change, deactivate the tool, and show the user the new definition
@@explain
The approval applied to the old definition. A stored hash makes changes visible.

@@quiz x11 type=mc lesson=s11-m02-l03
In which order do the stations belong?

@@options
- Run, permit, check
+ Check and repair the arguments, permit, run, shorten, record
- Permit, repair, run
- Record, run, permit
@@explain
What's approved must be exactly what's run.

@@quiz x12 type=predict lesson=s11-m02-l03
```python
calls = [("r", "x"), ("w", "x"), ("r", "x"), ("r", "y")]
group = []
for i, (k, res) in enumerate(calls):
    before = [group[j] for j in range(i) if calls[j][1] == res and "w" in (k, calls[j][0])]
    group.append(max(before) + 1 if before else 0)
print(group)
```

@@options
- `[0, 1, 1, 0]`
- `[0, 1, 2, 3]`
+ `[0, 1, 2, 0]`
- `[0, 0, 0, 0]`
@@explain
The writer waits for the first reader, the second reader for the writer. `y` is independent.

@@quiz x13 type=scenario lesson=s11-m02-l03
A model passes `{"limit": "10"}`, although a whole number is expected. What's sensible?

@@options
+ Convert it into 10, since there's only one sensible reading
- Stop the run
- Ignore the parameter silently
- Ask the user
@@explain
Such slips are harmless and clear. A message to the model would cost a whole step.

@@quiz x14 type=debug lesson=s11-m02-l03
After "Error: timeout", an agent sent the same email three times. How should the message have been worded?

@@options
- "Error: timeout!!!"
- "Please try again"
- "OK"
+ "No answer in time. The email may have been sent. Check the outbox before repeating"
@@explain
In addition, an idempotency key protects against double sending.

@@quiz x15 type=mc lesson=s11-m02-l03
What does an executor assume about a tool that says nothing about its effects?

@@options
- That it only reads
+ That it can change everything, so it runs alone and with approval
- That it's fast
- That it doesn't exist
@@explain
If in doubt, choose the cautious assumption.

@@quiz x16 type=scenario lesson=s11-m02-l03
A tool returns a table with 50,000 rows. The agent is to find the three largest amounts. What's best?

@@options
- Write all rows into the context
- Return the first 100 rows
+ Store the table, and let the agent query or process it by handle
- Shorten the numbers
@@explain
The first rows don't have to contain the largest amounts. The work belongs outside the context.

@@quiz x17 type=mc lesson=s11-m02-l04
What's the purpose of a proxy outside the sandbox?

@@options
- To make the code faster
- To translate the code
- To store the results forever
+ To check requests from inside and add secrets that the code never sees
@@explain
This way, the code can use an access without being able to give away the key.

@@quiz x18 type=predict lesson=s11-m02-l04
```python
bad = ("import", "open")
codes = ["x = 'opening hours'", "f = getattr(b, 'op' + 'en')"]
print([any(w in c for w in bad) for c in codes])
```
Which code does the word filter reject?

@@options
+ `[True, False]`
- `[False, True]`
- `[True, True]`
- `[False, False]`
@@explain
The harmless text contains "open", the suspicious one doesn't.

@@quiz x19 type=scenario lesson=s11-m02-l04
An agent is to analyse foreign code that users upload, and run it. Which isolation do you choose?

@@options
- `exec` with fewer functions
- A process of its own on the server
+ Small virtual machines or comparable isolation, without network, thrown away after each task
- None, the users are friendly
@@explain
With foreign code, you have to expect malicious intent. A shared process or a simple child process isn't enough.

@@quiz x20 type=debug lesson=s11-m02-l04
An agent repeats the same faulty program again and again. It only gets the message "failed". What do you change first?

@@options
- Allow more attempts
+ Return the last lines of the error message, and recognise identical programs
- Switch off the sandbox
- Remove the time limit
@@explain
Without information, the model can't correct anything.

@@quiz x21 type=mc lesson=s11-m02-l04
What does a time limit for generated code protect against?

@@options
- Against stolen data
- Against deleted files
- Against wrong results
+ Against endless loops and jobs that block everything
@@explain
Each limit has its own task. Files, network and secrets need their own ones.

@@exercise c1 level=challenge lesson=s11-m02-l01 title="The best set of tools"
Your context has room for only a limited number of tokens for definitions. For each candidate you know the size, and from real runs you know which tools the tasks need.

Write `choose_tools(tools, tasks, budget)`.

- `tools`: dict name → tokens (> 0). `tasks`: list of `(weight, needed)`: how often the task occurs, and the set of tools it needs. A task is only solvable if **all** its tools are there. A task can name tools that don't exist: it's never solvable.
- Return `(value, tokens, names)`: the largest possible sum of the weights of the solvable tasks with at most `budget` tokens; if several sets reach it, the one with the fewest tokens; if equal again, the alphabetically smallest sorted list of names.
- No superfluous tools: those that no solvable task needs only cost tokens anyway.

There are up to 22 tools and up to 40 tasks. The weights are whole numbers > 0. Tasks without needed tools are always solvable.

@@starter
def choose_tools(tools, tasks, budget):
    pass
@@check
import random, time
from itertools import combinations
T = {"a": 3, "b": 4, "c": 5}
assert choose_tools(T, [(5, {"a", "b"}), (4, {"c"}), (2, {"a"})], 7) == (7, 7, ["a", "b"]) and choose_tools(T, [(5, {"a", "b"}), (4, {"c"}), (2, {"a"})], 8) == (7, 7, ["a", "b"]) and choose_tools(T, [(5, {"a", "b"}), (4, {"c"}), (2, {"a"})], 6) == (4, 5, ["c"])
assert choose_tools(T, [(9, {"zzz", "a"}), (1, set())], 99) == (1, 0, []) and choose_tools({}, [], 5) == (0, 0, []) and choose_tools({"x": 2, "w": 2}, [(1, {"x"}), (1, {"w"})], 3) == (1, 2, ["w"])
g = random.Random(5)
for _ in range(80):
    N = "abcdefg"[:g.randint(1, 7)]; K = {n: g.randint(1, 9) for n in N}; J = [(g.randint(1, 5), set(g.sample(N, g.randint(0, min(3, len(N)))))) for _ in range(g.randint(0, 6))]; b = g.randint(0, 25); best = None
    for k in range(len(N) + 1):
        for S in combinations(N, k):
            t = sum(K[n] for n in S)
            if t <= b:
                v = sum(w for w, need in J if need <= set(S)); c = (-v, t, list(S))
                if best is None or c < best: best = c
    assert choose_tools(K, J, b) == (-best[0], best[1], best[2]), (K, J, b, best)
N = [f"t{i:02d}" for i in range(22)]; K = {n: g.randint(100, 400) for n in N}; J = [(g.randint(1, 30), set(g.sample(N, g.randint(1, 3)))) for _ in range(40)]; t = time.time(); v, s, names = choose_tools(K, J, 2500); assert time.time() - t < 7 and s <= 2500 and v == sum(w for w, need in J if need <= set(names)) and s == sum(K[n] for n in names)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s11-m02-l03 title="A scheduler with resources"
The groups of Lesson 3 waste time: a whole group waits for its slowest call. Now each call starts **as early as possible**.

Write `timeline(calls, slots)`. The calls are dicts with `id`, `seconds` (> 0), `reads` and `writes` (sets of resource names, compared for equality). They're given in the order in which the model requested them.

- Two calls conflict if one of them writes a resource that the other reads or writes.
- A call must wait until all **earlier** calls with which it conflicts are finished. It doesn't wait for others.
- At most `slots` calls run at the same time. Whenever slots are free, the calls that may start are started in the order of the list. A later call may overtake an earlier one that still has to wait.
- If a call ends at time t, its slot and its resources are free at time t.

Return `(plan, total, saved)`: `plan` is a dict id → `(start, end)` in the order of the list, `total` the end of the last call (0 without calls), `saved` the time saved compared with running everything one after another.

@@starter
def timeline(calls, slots):
    pass
@@check
c = lambda i, s, r="", w="": {"id": i, "seconds": s, "reads": set(r), "writes": set(w)}
assert timeline([c(1, 3, "x"), c(2, 5, "x"), c(3, 2, "", "x"), c(4, 1, "y")], 9) == ({1: (0, 3), 2: (0, 5), 3: (5, 7), 4: (0, 1)}, 7, 4)
assert timeline([c(1, 3, "x"), c(2, 5, "x"), c(3, 2, "", "x"), c(4, 1, "y")], 2) == ({1: (0, 3), 2: (0, 5), 3: (5, 7), 4: (3, 4)}, 7, 4) and timeline([], 3) == ({}, 0, 0)
assert timeline([c("a", 4, "", "p"), c("b", 1, "p", "q"), c("c", 1, "q"), c("d", 2)], 2) == ({"a": (0, 4), "b": (4, 5), "c": (5, 6), "d": (0, 2)}, 6, 2)
assert timeline([c(i, 2) for i in range(5)], 2) == ({0: (0, 2), 1: (0, 2), 2: (2, 4), 3: (2, 4), 4: (4, 6)}, 6, 4) and timeline([c(1, 1, "", "x"), c(2, 1, "", "x"), c(3, 1, "", "x")], 5)[1:] == (3, 0)
import random
g = random.Random(2)
for _ in range(100):
    n = g.randint(1, 8); C = [c(i, g.randint(1, 5), g.sample("xyz", g.randint(0, 2)), g.sample("xyz", g.randint(0, 1))) for i in range(n)]; s = g.randint(1, 3); p, total, saved = timeline(C, s)
    bad = lambda a, b: a["writes"] & (b["reads"] | b["writes"]) or b["writes"] & a["reads"]
    for j, b in enumerate(C):
        assert p[j][1] - p[j][0] == b["seconds"]
        ready = max([p[i][1] for i in range(j) if bad(C[i], b)], default=0); assert p[j][0] >= ready
        for t in range(ready, p[j][0]): assert sum(a <= t < e for a, e in p.values()) == s, (C, s, p)
    assert all(sum(a <= t < e for a, e in p.values()) <= s for t in range(total)) and saved == sum(x["seconds"] for x in C) - total
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s11-m02-l04 title="Shortening output without losing the point"
A command returns a long output. The model may see at most `limit` characters of it. Beginning and end aren't always the best choice.

Write `condense(text, limit, context=1)`.

- If the text has at most `limit` characters, return it unchanged.
- Split it into lines (`"\n"`). **Collapse** first: if a line occurs several times directly in a row, only the first one remains, with ` (×N)` appended. From now on, only these collapsed lines count, numbered from 0.
- Each line has a priority: 0 if it contains `error`, `exception` or `failed` (in any upper and lower case); 1 if it's at most `context` lines away from such a line; 2 if it's the very first or very last line; otherwise 3. The smallest number applies.
- Add lines in this order: by priority; if equal, the **later** line first. A line is added if the complete result, including the marks for gaps, then still has at most `limit` characters. Otherwise, skip it and try the next one.
- The result contains the chosen lines in their original order, joined with `"\n"`. Wherever collapsed lines are missing (also at the beginning and at the end), there's a line `[+N lines]`; N counts the **original** lines.
- If not even the mark for "everything omitted" fits, return the first `limit` characters of the text.

The text can have 3,000 lines with a `limit` of 2,000, and the whole thing should take at most a few seconds.

@@starter
def condense(text, limit, context=1):
    pass
@@check
import time
assert condense("a\nb", 3) == "a\nb" and condense("x" * 50, 5) == "xxxxx"
t = "\n".join(["start", "ok", "ok", "ok", "step 1", "step 2", "ERROR: disk", "cleanup", "bye"])
assert condense(t, 200) == t and condense(t, 45) == "start\n[+5 lines]\nERROR: disk\ncleanup\nbye", condense(t, 45)
r = condense(t, 51); assert r == "start\n[+4 lines]\nstep 2\nERROR: disk\ncleanup\nbye", r
r = condense("go\n" + "same\n" * 30 + "end", 40); assert r == "go\nsame (×30)\nend", r
r = condense("\n".join(f"line {i}" for i in range(100)), 60); assert r == "line 0\n[+94 lines]\nline 95\nline 96\nline 97\nline 98\nline 99", r
r = condense("\n".join(["a" * 30, "Test FAILED " + "z" * 100, "b" * 30]), 60); assert r == "[+2 lines]\n" + "b" * 30, r
big = "\n".join(("Exception in worker %d" % i) if i % 97 == 0 else f"doing thing number {i} " + "." * (i % 40) for i in range(3000)); s = time.time(); r = condense(big, 2000); assert time.time() - s < 6 and 1900 < len(r) <= 2000 and r.count("Exception in worker") == 31, (len(r), r.count("Exception"))
shown = [l for l in r.split("\n") if not l.startswith("[+")]; missing = sum(int(l[2:].split()[0]) for l in r.split("\n") if l.startswith("[")); assert len(shown) + missing == 3000 and condense(big, 5) == "Excep"
print("✓ Challenge 3 passed")
