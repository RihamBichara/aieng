@@meta
id: s23-m02-exam
title: "Code While Somebody Watches Exam"

@@section intro
This exam checks whether you can solve Python and SQL tasks as in an interview: clarify, recognise, write, test, and read other people's code.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically. Set a clock: 25 minutes each.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s23-m02-l01
What's the first thing you do with a new task?

@@options
- Write the function's first line
+ Say what you've understood, and ask the questions that would change the solution
- Say which pattern it is
- Ask how much time is left
@@explain
Four minutes at the start often save ten at the end.

@@quiz x2 type=scenario lesson=s23-m02-l01
The interviewer says, "Have a look at what happens with an empty list." What's this?

@@options
- An interruption
- A sign that you've failed
- A trick
+ A hint: repeat it, check the case, and say what you find
@@explain
Hints are part of the format. What's noted is what you make of them.

@@quiz x3 type=predict lesson=s23-m02-l01
```python
def best(xs):
    m = xs[0]
    for x in xs[1:]: m = max(m, x)
    return m
for case in ([4], [-3, -1], [2, 2]):
    print(best(case), end=" ")
```

@@options
+ `4 -1 2`
- `4 0 2`
- `4 -3 2`
- An error for `[4]`
@@explain
All three work. The missing case is `[]`, and that's the one to name.

@@quiz x4 type=mc lesson=s23-m02-l01
Which sentence while programming is useful for the person listening?

@@options
- "Now I'm opening a bracket."
- "This is easy."
+ "I only store the index afterwards, so that no number is used twice."
- "I've seen this one before."
@@explain
The reason behind a line can't be seen.

@@quiz x5 type=debug lesson=s23-m02-l01
Somebody writes a fast solution in silence, has 5 minutes left, and says "Finished". What's the most useful thing to do with the 5 minutes?

@@options
- Rename variables
+ Run an empty, a single, an equal and an edge case, and state the cost
- Rewrite it more elegantly
- End early
@@explain
A mistake that you find yourself is a plus. The same mistake found by somebody else is a minus.

@@quiz x6 type=mc lesson=s23-m02-l02
"As many of the most recent messages as fit into 8,000 tokens" is which pattern?

@@options
- Heap
- BFS
- Backtracking
+ A window from the back, with a running sum
@@explain
A contiguous stretch with a limit.

@@quiz x7 type=predict lesson=s23-m02-l02
```python
from collections import deque
q, far = deque(["a"]), {"a": 0}
G = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
while q:
    n = q.popleft()
    for m in G[n]:
        if m not in far: far[m] = far[n] + 1; q.append(m)
print(far)
```

@@options
- `{'a': 0, 'b': 1, 'c': 1, 'd': 3}`
+ `{'a': 0, 'b': 1, 'c': 1, 'd': 2}`
- `{'a': 0, 'b': 1, 'c': 2, 'd': 3}`
- `{'a': 0, 'b': 1, 'd': 2}`
@@explain
BFS goes outwards in rings. The first time a node is reached is the shortest way.

@@quiz x8 type=mc lesson=s23-m02-l02
Why is a sliding window linear, although there's a loop inside the loop?

@@options
- Because Python is fast
- Because the inner loop never runs
+ Because the left edge only ever moves to the right, at most n times in total
- Because the list is sorted
@@explain
Each element enters once and leaves once.

@@quiz x9 type=scenario lesson=s23-m02-l02
You want to find the largest batch that fits into memory. A test takes a minute. Sizes from 1 to 1,024. What do you do?

@@options
+ Binary search: about 10 tests, because everything above a size that doesn't fit doesn't fit either
- Try all sizes
- Take 512
- Take the largest and hope
@@explain
Enough below, not enough above: the property that binary search needs.

@@quiz x10 type=debug lesson=s23-m02-l02
Your BFS takes minutes with 100,000 nodes. You find `queue.pop(0)` on a list. What's happening?

@@options
- BFS is always slow
- The list is too short
- `pop(0)` removes the wrong element
+ Every `pop(0)` moves all the others forward; a `deque` does it in constant time
@@explain
The algorithm is right, the container isn't.

@@quiz x11 type=mc lesson=s23-m02-l03
A stream delivers bytes in any portions. What's the hot pan?

@@options
- The speed
+ A character or a line may be cut in two, and the end may never come
- The colour of the output
- Too many functions
@@explain
So collect, decode incrementally, and notice a missing end.

@@quiz x12 type=predict lesson=s23-m02-l03
```python
import json
text = 'Use {x}: {"a": "}"} ok {"b": 1}'
i = text.find("{")
while True:
    try: print(json.JSONDecoder().raw_decode(text, i)[0]); break
    except ValueError: i = text.find("{", i + 1)
```

@@options
- `{'b': 1}`
- `{'x': None}`
+ `{'a': '}'}`
- An error
@@explain
`{x}` isn't JSON, so on to the next bracket. The one inside the string doesn't disturb a real parser.

@@quiz x13 type=scenario lesson=s23-m02-l03
"Retry three times if the call fails." The call books an appointment. What do you ask?

@@options
- How long the waiting time should be
- Whether five times would be better
- Nothing, retrying is always good
+ Whether it's safe to repeat it, or whether three appointments might be booked
@@explain
Repeating is only harmless with an ID that the other side recognises.

@@quiz x14 type=mc lesson=s23-m02-l03
What's `now=time.monotonic` as a parameter good for?

@@options
+ In a test, you pass in a fake clock and don't have to wait
- It makes the function faster
- It's required
- It saves an import
@@explain
And you can check exactly how long it would have waited.

@@quiz x15 type=debug lesson=s23-m02-l04
The turnover is suddenly twice as high since the table with the delivery addresses was joined in. Some customers have two addresses. What's the cause?

@@options
- The addresses are wrong
+ The join turned one row per order into one row per order and address
- SUM is inaccurate
- An index is missing
@@explain
Sum up first or join only one address per customer.

@@quiz x16 type=predict lesson=s23-m02-l04
```python
import sqlite3
db = sqlite3.connect(":memory:")
print(db.execute("SELECT COUNT(*), COUNT(x), SUM(x) FROM (SELECT NULL AS x UNION ALL SELECT 2 UNION ALL SELECT 3)").fetchone())
```

@@options
- `(3, 3, 5)`
- `(2, 2, 5)`
- `(3, 2, None)`
+ `(3, 2, 5)`
@@explain
`COUNT(*)` counts rows, `COUNT(x)` values, and `SUM` ignores NULL.

@@quiz x17 type=mc lesson=s23-m02-l04
"The latest order per customer". What's the most reliable way?

@@options
- `ORDER BY day LIMIT 1`
- `MAX(day)` in the WHERE without the customer
+ `ROW_NUMBER() OVER (PARTITION BY customer ORDER BY day DESC, id DESC)`, then `= 1`
- `GROUP BY day`
@@explain
The second column in the order decides if there are two on the same day.

@@quiz x18 type=scenario lesson=s23-m02-l04
"What share of new users come back within 30 days?" Who must not be counted?

@@options
+ Those who joined less than 30 days ago
- Those who came back
- Those who joined on a Sunday
- Nobody, everyone counts
@@explain
They haven't had the chance yet, and would make the share look too low.

@@quiz x19 type=mc lesson=s23-m02-l05
In what order do you read unfamiliar code?

@@options
- Names, comments, tests
- From the last line to the first
+ Purpose, edges, state, errors, abuse, cost, and style last
- Only the parts that look strange
@@explain
Code by a model hardly ever looks strange. So you need a list.

@@quiz x20 type=debug lesson=s23-m02-l05
`def log(line, lines=[]): lines.append(line); return lines` returns two lines on the second call. Why?

@@options
- `append` adds twice
+ The default list was created once and lives on between the calls
- `return` is in the wrong place
- The function is called twice
@@explain
Remedy: `lines=None` and create a new list inside.

@@quiz x21 type=scenario lesson=s23-m02-l05
You suspect a mistake in a colleague's function. What convinces most quickly?

@@options
- A long explanation
- A link to an article
- "Trust me"
+ The smallest input with a wrong result: `f([0, 1])` returns 1 instead of 0.5
@@explain
That's a test at the same time, and it stays after the repair.

@@exercise c1 level=challenge lesson=s23-m02-l02 title="Messages in the window"
`messages`: list of dicts `{"id", "tokens", "pinned"}`, oldest first; `id`s are unique.

- `fit(messages, limit)` → list of the IDs that are sent, in the original order: all pinned ones, plus as long a **contiguous** stretch as possible **from the end** (pinned ones in it cost nothing extra, because they're already in). `ValueError` if the pinned ones alone don't fit.
- `best_stretch(messages, limit)` → `(first ID, last ID)` of the longest contiguous stretch anywhere with a token sum ≤ `limit` (tie: the later one), `None` if not even one message fits. Pinning plays no role here.
- `smallest_limit(messages, parts)` → the smallest limit with which the messages can be divided, in order, into at most `parts` contiguous stretches (`0` without messages).

With 100,000 messages, each function has to finish in about a second.
@@starter
def fit(messages, limit):
    pass

def best_stretch(messages, limit):
    pass

def smallest_limit(messages, parts):
    pass
@@check
def fails(f, *a):
    try: f(*a)
    except ValueError: return True
    return False
m = lambda *xs: [{"id": f"m{i}", "tokens": abs(x), "pinned": x < 0} for i, x in enumerate(xs)]
A = m(-10, 40, 20, -5, 30, 10)
assert fit(A, 55) == ["m0", "m3", "m4", "m5"] and fit(A, 75) == ["m0", "m2", "m3", "m4", "m5"] and fit(A, 15) == ["m0", "m3"] and fit(A, 115) == ["m0", "m1", "m2", "m3", "m4", "m5"] and fails(fit, A, 14) and fit([], 0) == [], fit(A, 55)
assert fit(m(5, 50, 5), 20) == ["m2"], "contiguous from the end: don't jump over the large one"
assert best_stretch(A, 65) == ("m2", "m5") and best_stretch(m(5, 5, 90, 5, 5), 10) == ("m3", "m4") and best_stretch(m(9), 5) is None and best_stretch([], 5) is None and best_stretch(m(50, 3, 50), 10) == ("m1", "m1"), best_stretch(A, 65)
assert smallest_limit(m(7, 2, 5, 10, 8), 2) == 18 and smallest_limit(m(7, 2, 5, 10, 8), 9) == 10 and smallest_limit([], 3) == 0 and smallest_limit(m(4, 4), 1) == 8
import time; B = m(*([3, 1, 4, 1, 5] * 20000)); t = time.perf_counter(); fit(B, 10 ** 5); best_stretch(B, 10 ** 5); smallest_limit(B, 100); assert time.perf_counter() - t < 8, "too slow"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m02-l04 title="Costs and quality in SQL"
Tables: `team(id, name, budget)`, `call(id, team_id, day, model, tokens)`, `price(model, from_day, per_1000)` (a price applies from `from_day` on until the next one of the same model), `rating(call_id, good)` (0 or 1; a call can have several ratings or none). `team_id` can be `NULL`.

- `Q1`: per team: `name`, cost (2 decimals; `tokens / 1000 · price of that day`; `0` without calls), and `1` if the cost is above the budget, otherwise `0`. **All** teams, by `name`.
- `Q2`: per model: `model`, number of calls, number of rated calls, share of good ones among the rated calls (2 decimals). A call counts as good if **more than half** of its ratings are good. Share `NULL` if nothing was rated. All models that occur in `call`, by `model`.
- `Q3`: per team, the day on which the running total of its **tokens** first reached or exceeded 1,000: `name`, `day`; only teams in which this happened, by `name`.
@@starter
Q1 = """
"""
Q2 = """
"""
Q3 = """
"""
@@check
import sqlite3
db = sqlite3.connect(":memory:"); db.executescript("""CREATE TABLE team(id INTEGER, name TEXT, budget REAL); CREATE TABLE call(id INTEGER, team_id INTEGER, day INTEGER, model TEXT, tokens INTEGER);
CREATE TABLE price(model TEXT, from_day INTEGER, per_1000 REAL); CREATE TABLE rating(call_id INTEGER, good INTEGER);""")
db.executemany("INSERT INTO team VALUES (?,?,?)", [(1, "Shop", 3), (2, "Bank", 1), (3, "Club", 5)])
db.executemany("INSERT INTO price VALUES (?,?,?)", [("big", 0, 4), ("big", 10, 2), ("small", 0, .5), ("small", 99, 7)])
db.executemany("INSERT INTO call VALUES (?,?,?,?,?)", [(1, 1, 5, "big", 500), (2, 1, 10, "big", 500), (3, 2, 9, "small", 400), (4, 2, 11, "small", 500), (5, None, 3, "big", 900), (6, 1, 12, "tiny", 0)])
db.execute("INSERT INTO price VALUES ('tiny', 0, 1)")
db.executemany("INSERT INTO rating VALUES (?,?)", [(1, 1), (1, 0), (1, 1), (2, 1), (2, 0), (3, 1), (5, 0)])
r = [[tuple(x) for x in db.execute(q)] for q in (Q1, Q2, Q3)]
assert r[0] == [("Bank", .45, 0), ("Club", 0, 0), ("Shop", 3.0, 0)], r[0]
assert r[1] == [("big", 3, 3, .33), ("small", 2, 1, 1.0), ("tiny", 1, 0, None)], r[1]
assert r[2] == [("Shop", 10)], r[2]
db.execute("INSERT INTO call VALUES (7, 2, 10, 'small', 2000)"); db.execute("INSERT INTO call VALUES (8, 1, 1, 'big', 1)")
r = [[tuple(x) for x in db.execute(q)] for q in (Q1, Q3)]
assert r[0][0] == ("Bank", 1.45, 1) and r[0][2][2] == 1 and r[1] == [("Bank", 10), ("Shop", 10)], r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m02-l03 title="A cache with everything"
Write a class `Cache(size, life, now)`; `now()` returns the time.

- `get(key, make)` → stored value if it's younger than `life`; otherwise call `make()`, store the result and return it. If `make` raises an exception, pass it on and store **nothing**; an expired value is kept in this case (see `stale`).
- At most `size` entries: if a new key needs room, first remove all expired ones; if that isn't enough, the one that hasn't been **used** for the longest time (`get` with a hit or storing counts as use).
- `stale(key, make)` → like `get`, but if `make` raises an exception and there's an expired value, return the expired one.
- `drop(prefix)` → removes all keys that start with this, returns the number.
- `stats()` → `(hits, misses, removed for lack of room)`; every call of `get` or `stale` is a hit (served from memory while still fresh) or a miss. Entries that expired aren't counted under "removed".
- `len(cache)` → number of entries stored (including expired ones that haven't been removed yet).
@@starter
class Cache:
    def __init__(self, size, life, now):
        pass
@@check
class T: t = 0
c = Cache(2, 10, lambda: T.t); calls = []
def make(v):
    def f():
        calls.append(v)
        if isinstance(v, Exception): raise v
        return v
    return f
def error(f, *a):
    try: f(*a)
    except KeyError: return True
    return False
assert c.get("a:1", make(None)) is None and c.get("a:1", make(5)) is None and calls == [None], "None is a value too"
T.t = 3; c.get("b", make(2)); T.t = 5; c.get("a:1", make(9)); c.get("d", make(4)); assert len(c) == 2 and c.stats() == (2, 3, 1), c.stats()
assert c.get("b", make(7)) == 7 and c.stats() == (2, 4, 2) and len(c) == 2, "b had been removed; then a:1 was the oldest one used"
T.t = 15; assert error(c.get, "d", make(KeyError())) and len(c) == 2 and c.stale("d", make(KeyError())) == 4 and error(c.stale, "zz", make(KeyError())), "expired at exactly 10"
assert c.stale("d", make(6)) == 6 and c.get("d", make(0)) == 6
T.t = 16; c.get("e", make(1)); assert len(c) == 2 and c.stats()[2] == 2, "the expired b makes room, nothing fresh is removed"
assert c.drop("d") == 1 and c.drop("x") == 0 and len(c) == 1 and c.get("e", make(8)) == 1
print("✓ Challenge 3 passed")
