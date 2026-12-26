@@meta
id: s21-m01-exam
title: "From a Wish to a Design Exam"

@@section intro
This exam checks whether you can turn wishes into numbers, find what breaks first, size RAG systems, keep an index fresh and replaceable, choose how much freedom an agent gets, and give long runs a home.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s21-m01-l01
What's the best first reaction to "We need an AI assistant that scales"?

@@options
- Choose a vector database
- Draw an architecture with ten boxes
- Ask for the largest budget
+ Ask who uses it, how often, when, how fast it must be, and what a mistake costs
@@explain
Only numbers turn a wish into something that a design can meet or miss.

@@quiz x2 type=predict lesson=s21-m01-l01
```python
users, active, questions = 40_000, 0.1, 5
day = users * active * questions
print(int(day), round(day / 100_000 * 8, 1))
```

@@options
+ `20000 1.6`
- `20000 0.2`
- `200000 16.0`
- `4000 0.3`
@@explain
With the rule of thumb "a day has 100,000 seconds" and a peak factor of 8: fewer than 2 per second.

@@quiz x3 type=mc lesson=s21-m01-l01
Three independent factors have the ranges 1–2, 1–4 and 1–4. Which statement about their product is right?

@@options
- The likely range is 1–32
+ The likely range is narrower than 1–32, since not everything is extreme at the same time
- The likely range is wider than 1–32
- Ranges can only be added
@@explain
In logarithms, the squares of the widths are added, not the widths.

@@quiz x4 type=debug lesson=s21-m01-l01
A requirement says: "Answers of 3,000 words, complete within 4 seconds." The model writes 100 tokens per second. What do you do?

@@options
- Rent more web servers
- Promise it and optimise later
+ Show that about 4,000 tokens take 40 seconds, and offer choices, such as shorter answers or streaming
- Raise the temperature
@@explain
No architecture changes the speed at which one answer is written by a factor of ten.

@@quiz x5 type=predict lesson=s21-m01-l02
```python
parts = {"web": (4, 0.01), "db": (40, 0.25), "quota": (20_000, 100)}
t = {n: c / d for n, (c, d) in parts.items()}
print(sorted(t, key=t.get), min(t.values()))
```

@@options
- `['quota', 'db', 'web'] 200.0`
- `['web', 'quota', 'db'] 400.0`
- `['db', 'web', 'quota'] 10.0`
+ `['db', 'quota', 'web'] 160.0`
@@explain
Supply divided by demand: 400, 160, 200. The smallest one decides.

@@quiz x6 type=scenario lesson=s21-m01-l02
A quota of tokens is used up at the peak. Applying for more takes two weeks. What helps today?

@@options
- More workers
+ A shorter context, a cache, and postponing what isn't urgent
- A faster database
- More connections
@@explain
Lowering demand works immediately, raising supply takes time.

@@quiz x7 type=mc lesson=s21-m01-l02
What belongs in every table from the first day, even with ten customers?

@@options
- A second database
- An index on each column
+ A tenant ID
- A partition for each day
@@explain
Cheap today, and very expensive to add later.

@@quiz x8 type=mc lesson=s21-m01-l02
Load grows by 5% per week. A measure must be finished before 70% is reached, and it takes 4 weeks. At which utilisation is the trigger?

@@options
- 70%
- 65%
+ About 58%
- About 35%
@@explain
0.70 / 1.05⁴ ≈ 0.576.

@@quiz x9 type=mc lesson=s21-m01-l03
A company has 40 pages of rules, identical for everyone. What's the simplest design that suffices?

@@options
+ Everything in the prompt, with prompt caching
- Graph RAG
- One vector database per department
- An agent with a search tool
@@explain
What always fits in the context doesn't have to be searched for.

@@quiz x10 type=predict lesson=s21-m01-l03
```python
n, dims = 2_000_000, 1536
print([round(n * (dims * b + 128) / 1e9, 1) for b in (4, 1)])
```

@@options
- `[3.1, 3.1]`
- `[12.3, 3.1]`
- `[49.4, 12.5]`
+ `[12.5, 3.3]`
@@explain
Numbers plus 128 bytes for the graph per vector.

@@quiz x11 type=debug lesson=s21-m01-l03
The answers are wrong in 30% of cases. The team replaces the model with a more expensive one: 29%. What would have been the right first step?

@@options
- An even more expensive model
+ Measure each link: is the passage in the collection, was it parsed, found, kept, used?
- Doubling k
- A longer system prompt
@@explain
The last link can't repair what was lost before.

@@quiz x12 type=scenario lesson=s21-m01-l03
"List all suppliers whose contract contains a price adjustment clause." What suits this?

@@options
- Top 5 chunks and a good prompt
- A higher temperature
+ Extract the clause from every contract when it's imported, and query a table
- A larger embedding model
@@explain
"All" is a question for complete data, not for the most similar chunks.

@@quiz x13 type=mc lesson=s21-m01-l04
In which order do you replace an index while it's in use?

@@options
- Delete the old one, backfill, write twice, switch
- Backfill, switch, write twice, compare
+ Write twice, backfill, compare, switch, delete the old one later
- Switch, backfill, compare, write twice
@@explain
Writing twice first, so that no change falls into the gap.

@@quiz x14 type=predict lesson=s21-m01-l04
```python
index = {"a": 5}
for doc, version in [("a", 3), ("b", 1), ("a", 6), ("b", 1)]:
    if version > index.get(doc, 0):
        index[doc] = version
print(index)
```

@@options
+ `{'a': 6, 'b': 1}`
- `{'a': 3, 'b': 1}`
- `{'a': 5, 'b': 1}`
- `{'a': 6, 'b': 2}`
@@explain
The late version 3 is ignored. This rule makes the order of arrival irrelevant.

@@quiz x15 type=scenario lesson=s21-m01-l04
An employee loses access to a project. The index is updated within 10 minutes. How do you make sure nothing from the project appears during that time?

@@options
- Ask the employee not to search
- Update the index every 9 minutes
- An instruction in the system prompt
+ Check the hits against the current rights in the main database before the model sees them
@@explain
Checking when reading takes effect at once, however old the index is.

@@quiz x16 type=mc lesson=s21-m01-l05
A task always consists of the same three steps. Which design?

@@options
- One agent with three tools
- Three agents and a manager
+ A chain in code
- A person
@@explain
If the path is known, the model doesn't have to find it.

@@quiz x17 type=predict lesson=s21-m01-l05
```python
print(round(0.95 ** 10, 2), round(0.99 ** 10, 2), round(0.95 ** 30, 2))
```

@@options
- `0.95 0.99 0.95`
+ `0.6 0.9 0.21`
- `0.5 0.9 0.15`
- `0.6 0.99 0.6`
@@explain
Small error rates multiply over many steps.

@@quiz x18 type=mc lesson=s21-m01-l05
Design A costs 2 cents per run with 75% success, design B 40 cents with 95%. After a failure, a person needs 5 dollars' worth of time. Which is cheaper per case?

@@options
- A, since 2 cents is less than 40
- Both cost the same
- It can't be calculated
+ B: 0.40 + 0.05 × 5 = 0.65 against 0.02 + 0.25 × 5 = 1.27
@@explain
What counts is the cost per solved case.

@@quiz x19 type=debug lesson=s21-m01-l06
With each release, about 200 agent runs disappear. What's the cause in the design?

@@options
- Releases are too frequent
- The runs are too long
+ Their state only exists in the memory of the processes that are replaced
- The queue has the wrong length
@@explain
With all events in a store, another worker carries on.

@@quiz x20 type=mc lesson=s21-m01-l06
What does a number that increases with each lease ("fence") protect against?

@@options
- Against a full disk
- Against slow models
- Against wrong prompts
+ Against a worker that was thought to be dead waking up and continuing to write
@@explain
Its number is old, so the store rejects it.

@@quiz x21 type=scenario lesson=s21-m01-l06
A customer starts 5,000 runs at once, everyone else waits. What's the best rule?

@@options
+ A limit of simultaneous runs per customer, and free places handed out in turn
- First come, first served
- Block the customer
- Twice as many workers
@@explain
More workers would only move the problem to the quota.

@@exercise c1 level=challenge lesson=s21-m01-l02 title="A year of growth"
Simulate months 0 to `months − 1`. `parts`: dict name → `{"supply", "demand", "step": factor per expansion, "cost": per month for one unit of expansion, "lead": months}`. `rate`: list of the rates per month (length ≥ `months`).

In each month, in this order: (1) Expansions ordered `lead` months ago take effect (`supply × step`; with `lead` 0: at once in step 3). (2) Calculate the utilisation `rate · demand / supply`; > 1: outage of this part. (3) If the utilisation is ≥ `trigger` and no expansion for this part is on its way: order one. With `lead` 0, it takes effect immediately, for the following months (this month's utilisation remains as calculated).

- `year(parts, rate, months, trigger)` → `{"outages": [(month, name)], "orders": [(month, name)], "cost"}`; lists by month, then name. Cost: for each month, the sum over all the parts of `cost × number of expansions that have taken effect` (at the end of the month).
- `best_trigger(parts, rate, months, triggers)` → the **highest** trigger from the list without outages, or `None`.
@@starter
def year(parts, rate, months, trigger):
    pass

def best_trigger(parts, rate, months, triggers):
    pass
@@check
P = {"quota": {"supply": 100, "demand": 10, "step": 2, "cost": 5, "lead": 2}, "db": {"supply": 50, "demand": 1, "step": 4, "cost": 7, "lead": 0}}
R = [2, 4, 6, 8, 12, 16, 24, 32]; r = year(P, R, 8, .6)
assert r == {"outages": [], "orders": [(2, "quota"), (4, "quota"), (6, "quota"), (7, "db")], "cost": 37}, r
r = year(P, R, 8, .9); assert r == {"outages": [(m, "quota") for m in (4, 5, 6, 7)], "orders": [(4, "quota"), (6, "quota")], "cost": 10}, r
assert year(P, [1] * 5, 5, .5) == {"outages": [], "orders": [], "cost": 0} and year(P, [11], 1, .5) == {"outages": [(0, "quota")], "orders": [(0, "quota")], "cost": 0}
assert best_trigger(P, R, 8, [.9, .6, .3]) == .6 and best_trigger(P, [30], 1, [.1]) is None and P["db"]["supply"] == 50, [year(P, R, 8, t)["outages"] for t in (.9, .6, .3)]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m01-l04 title="Backfill in the gaps"
A rebuild may only use what the running operation leaves over. `live`: list of 24 values, tokens per hour (repeats every day). `quota`: tokens per hour. The backfill may use up to `quota · share − live[h]` in hour `h` (at least 0).

- `finish(tokens, live, quota, share, start)` → `(hours, last)`: `start`: hour of the day at the beginning; `hours`: number of hours begun until everything's done; `last`: share of the last hour that's used (rounded to 3 digits; tokens left / possible in this hour). `tokens == 0`: `(0, 0.0)`. If a whole day leaves nothing over: `None`.
- `best_start(tokens, live, quota, share)` → the start hour with the shortest exact duration (`hours − 1 + last`, rounded to 3 digits), tie: the smallest hour; `None` if impossible.
- `changes(tokens_per_change, per_hour, live, quota, share, start, tokens)` → as `finish`, but in every hour, `per_hour` changes arrive that have to be written twice: they take `per_hour · tokens_per_change` **in addition** to `live` in every hour.
@@starter
def finish(tokens, live, quota, share, start):
    pass

def best_start(tokens, live, quota, share):
    pass

def changes(tokens_per_change, per_hour, live, quota, share, start, tokens):
    pass
@@check
L = [10] * 8 + [90] * 10 + [50] * 6
assert finish(0, L, 100, .8, 0) == (0, 0.0) and finish(70, L, 100, .8, 0) == (1, 1.0) and finish(105, L, 100, .8, 0) == (2, .5) and finish(600, L, 100, .8, 0) == (20, .333), finish(600, L, 100, .8, 0)
assert finish(70, L, 100, .8, 8) == (13, .333) and finish(5, [100] * 24, 100, 1, 3) is None and finish(1480, L, 100, .8, 0) == (48, 1.0)
assert best_start(105, L, 100, .8) == 0 and best_start(700, L, 100, .8) == 19 and best_start(1, [100] * 24, 100, 1) is None, best_start(700, L, 100, .8)
assert changes(2, 5, L, 100, .8, 0, 120) == (2, 1.0) and changes(2, 40, L, 100, .8, 0, 1) is None and changes(0, 9, L, 100, .8, 0, 105) == (2, .5)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m01-l06 title="Reading the ward's logbook"
A log for many runs: list of dicts in order of time: `{"t", "run", "kind", …}` with `kind`:
`queue`; `claim {worker, fence}`; `write {worker, fence, what}` (`what`: `"think"`, `"call"`, `"result"`; for calls and results also `id`, and for calls `effect`); `wait`; `wake`; `end {status}`.

- `accepted(log)` → the `write` events that a correct store would have accepted: those whose `fence` equals the highest `fence` that has been claimed for this run up to that point, and which come neither while waiting (after `wait` until the next `claim`) nor after the `end`.
- `times(log, now)` → dict run → `{"queued", "active", "waiting"}` in seconds: `queue` and `wake` begin "queued", `claim` begins "active", `wait` begins "waiting", `end` stops the clock; runs without an end count up to `now`. A second `claim` during "active" changes nothing in the state.
- `doubtful(log)` → sorted list of `(run, id)` of the calls with `effect` that were accepted, but have no accepted `result`, and after which another worker has claimed the run.
- `stuck(log, now, silence)` → sorted runs that are "active" at the end and have had no accepted `write` and no `claim` for more than `silence` seconds.
@@starter
def accepted(log):
    pass

def times(log, now):
    pass

def doubtful(log):
    pass

def stuck(log, now, silence):
    pass
@@check
E = lambda t, run, kind, **o: {"t": t, "run": run, "kind": kind, **o}; W = lambda t, run, w, f, what, **o: E(t, run, "write", worker=w, fence=f, what=what, **o)
G = [E(0, 1, "queue"), E(0, 2, "queue"), E(5, 1, "claim", worker="a", fence=1), W(6, 1, "a", 1, "think"), W(7, 1, "a", 1, "call", id="mail", effect=True), E(8, 2, "claim", worker="b", fence=1), W(9, 2, "b", 1, "call", id="pay", effect=True), W(10, 2, "b", 1, "result", id="pay"), E(12, 2, "wait"), W(13, 2, "b", 1, "think"),
     E(40, 1, "claim", worker="c", fence=2), W(41, 1, "a", 1, "result", id="mail"), W(42, 1, "c", 2, "call", id="look", effect=False), E(50, 2, "wake"), E(55, 2, "claim", worker="c", fence=2), W(56, 2, "c", 2, "think"), E(60, 2, "end", status="done"), W(61, 2, "c", 2, "think")]
a = accepted(G); assert [(e["t"], e["run"]) for e in a] == [(6, 1), (7, 1), (9, 2), (10, 2), (42, 1), (56, 2)], a
assert times(G, 100) == {1: {"queued": 5, "active": 95, "waiting": 0}, 2: {"queued": 13, "active": 9, "waiting": 38}}, times(G, 100)
assert doubtful(G) == [(1, "mail")] and doubtful(G[:10]) == [] and stuck(G, 100, 30) == [1] and stuck(G, 100, 58) == [] and stuck(G[:10], 13, 2) == [1] and stuck([], 5, 0) == []
print("✓ Challenge 3 passed")
