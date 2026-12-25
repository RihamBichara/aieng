@@meta
id: s17-m05-exam
title: "The Whole System Exam"

@@section intro
This exam checks whether you can cut a system in sensible places, connect its parts so that a small failure stays small, and plan the path of a question from the browser to the model and back.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s17-m05-l01
What do you lose first when you move a module into a service of its own?

@@options
- The possibility of scaling it
- Its tests
+ The common transaction with the rest
- Its interface
@@explain
What used to be one `COMMIT` now needs an outbox, repetitions and compensation.

@@quiz x2 type=scenario lesson=s17-m05-l01
Reading in foreign PDFs now and then crashes the whole web service. What's the most sensible separation?

@@options
+ Do this work in a separate worker process, isolated and with limits
- Split the whole system into ten services
- One database per PDF
- Restart the web service every hour
@@explain
A different risk is a good reason for a separation, and a role of the same program is often enough.

@@quiz x3 type=debug lesson=s17-m05-l01
After a "separation into services", each change to a feature needs changes in the "interface service", the "logic service" and the "database service". What went wrong?

@@options
- There are too few services
- The network is too slow
- The services use different languages
+ It was cut by technical layers instead of by tasks
@@explain
Things that change together should lie on the same side of a boundary.

@@quiz x4 type=predict lesson=s17-m05-l01
```python
a = 0.99
print(round(a ** 3, 3), round(1 - (1 - a) ** 2, 4))
```

@@options
- `0.99 0.99`
+ `0.97 0.9999`
- `0.97 0.98`
- `0.9999 0.97`
@@explain
Three parts that are all needed make it worse. Two copies of which one is enough make it better.

@@quiz x5 type=mc lesson=s17-m05-l01
What does the comparison mode bring when replacing an old part?

@@options
- Twice the speed
- A shorter development time
+ You see where the new part answers differently, without users being affected
- Automatic repair of the differences
@@explain
The answer still comes from the old part. Only for reading requests, since writing would take effect twice.

@@quiz x6 type=mc lesson=s17-m05-l02
Why pass on the remaining duration instead of the time of day at which the deadline ends?

@@options
- It's shorter
- HTTP doesn't permit times
- It can't be forged
+ Clocks on different computers aren't exactly the same
@@explain
A duration means the same everywhere; only the short time on the way is missing.

@@quiz x7 type=predict lesson=s17-m05-l02
```python
total, spent = 3000, [200, 900, 1200]
left = [total - sum(spent[:i + 1]) for i in range(3)]
print(left, left[-1] >= 800)
```

@@options
+ `[2800, 1900, 700] False`
- `[2800, 2100, 1800] True`
- `[200, 1100, 2300] True`
- `[2800, 1900, 700] True`
@@explain
700 ms are left. A step that usually needs 800 shouldn't even be started.

@@quiz x8 type=scenario lesson=s17-m05-l02
A provider has a disturbance. Your three levels each repeat up to three times. Which change has the greatest effect?

@@options
- Longer pauses on all levels
+ Repeat on only one level, with a budget of about 10%
- Repeat four times on the lowest level as well
- Shorter time limits
@@explain
Then the load rises to 1.1 times instead of up to 27 times.

@@quiz x9 type=mc lesson=s17-m05-l02
What does a separate limit of simultaneous calls per target service protect against?

@@options
- Against wrong answers
- Against double effects
+ Against one slow service occupying all resources
- Against attacks from outside
@@explain
Like the bulkheads of a ship: only one chamber fills up.

@@quiz x10 type=debug lesson=s17-m05-l02
An error occurs in one of six services. The logs of all of them are there, but nobody can say which lines belong to the same request. What's missing?

@@options
- More detailed log lines
- A common clock
- A larger log server
+ A trace ID that's created at the entrance and passed on by everyone
@@explain
With `traceparent`, all the lines and sections of a request can be found together.

@@quiz x11 type=mc lesson=s17-m05-l03
Which work belongs on the path before the first word?

@@options
+ Checking the rights to the conversation
- Generating the title
- Updating the statistics
- Judging the quality of the answer
@@explain
The other three don't change the answer, and can follow as jobs.

@@quiz x12 type=predict lesson=s17-m05-l03
```python
search, check, history, model = 400, 250, 60, 500
together = max(search, check, history) + model
print(together, search + check + history + model - together)
```

@@options
- `1210 0`
- `900 60`
+ `900 310`
- `560 650`
@@explain
In parallel, only the longest one counts: 400 + 500. The check and the history cost nothing extra.

@@quiz x13 type=scenario lesson=s17-m05-l03
Finding the time to the first word too long, a colleague wants to make loading the history faster (60 ms). The search takes 400 ms in parallel. What do you say?

@@options
- Good idea, every millisecond counts
+ That changes nothing, since the history isn't on the critical path
- Load the history after the answer
- Leave out the history
@@explain
You have to start with the search or the model.

@@quiz x14 type=debug lesson=s17-m05-l03
Answers have become worse, but the error rate is 0%. Nobody can say since when. What was missing?

@@options
- An alarm for status 500
- More servers
- A longer time limit
+ A record per answer with versions, passages and feedback
@@explain
Bad answers are technically successful. Only the record allows you to compare before and after.

@@quiz x15 type=mc lesson=s17-m05-l03
Why does each user get the same prompt version during an experiment?

@@options
+ So that their experience doesn't jump, and effects can be measured
- So that the cache is smaller
- Because the provider demands it
- So that all get the best version
@@explain
A hash of user and experiment gives everyone a fixed place.

@@quiz x16 type=mc lesson=s17-m05-l03
When is it better not to stream an answer?

@@options
- When it's short
- When the user has a slow connection
+ When it has to be checked completely before anyone may read it
- When it contains sources
@@explain
What's been sent can't be taken back.

@@quiz x17 type=scenario lesson=s17-m05-l04
Redis has failed. Your caches were in it, with a hit rate of 95%. What do you have to watch most?

@@options
- The size of the logs
+ The load on the database, which now gets up to 20 times as many queries
- The number of users
- The version of Redis
@@explain
From 5% to 100% is twenty times as many. A limit in front of the database prevents the next failure.

@@quiz x18 type=mc lesson=s17-m05-l04
What does "open" mean in a load test?

@@options
- The test is public
- The service has no authentication
- The number of users is fixed
+ Requests are sent at a fixed rate, regardless of how fast the answers come
@@explain
Real users don't wait for others to be finished.

@@quiz x19 type=predict lesson=s17-m05-l04
```python
import math
simultaneous, places = 240, 40
print([math.ceil(simultaneous / (places * u)) for u in (1.0, 0.75, 0.5)])
```

@@options
- `[6, 7, 9]`
- `[6, 6, 6]`
+ `[6, 8, 12]`
- `[12, 8, 6]`
@@explain
The more reserve per copy, the more copies you need: 240/40, 240/30, 240/20.

@@quiz x20 type=debug lesson=s17-m05-l04
Under load, the service switches off extras at 80%, and on again below 80%. The users see them appear and disappear every few seconds. What's the remedy?

@@options
+ Switch back only at a clearly lower load, and after some time
- Switch off at 79%
- Measure more often
- Never switch the extras back on
@@explain
Two thresholds and a holding time: hysteresis.

@@quiz x21 type=mc lesson=s17-m05-l04
What do you do when the error budget of the month is used up?

@@options
- Raise the target
- Switch off the monitoring
+ Give stability priority over new features
- Nothing, until the end of the month
@@explain
That's the purpose of the budget: it decides about risk, before anyone argues.

@@exercise c1 level=challenge lesson=s17-m05-l02 title="A chamber with a door"
Write a class `Target(places, window, least, share, pause, clock)`: it protects calls to **one** other service with a limit for simultaneous ones and a circuit breaker.

- `enter()` → ticket (running number from 1), or raises the given `Refused` with `reason` `"open"` (breaker) or `"full"`. The breaker is checked first.
- `leave(ticket, ok)`: the call has ended. Unknown or already returned: no effect.
- The breaker looks at the last `window` results (`ok` or not). If there are at least `least` of them, and the share of failures is ≥ `share`, it opens: for `pause` seconds, everything is refused.
- After that (at `>=`), it's **half open**: exactly **one** trial call is let through; until its result is there, others get `"open"`. Success: closed, all old results forgotten. Failure: open again, with twice the pause as the last time (at most `16 · pause`). After a success, the pause is the original one again.
- Results of calls that had been let in before the breaker opened (stragglers) free their place, but no longer have any influence on the breaker.
- `state` → `"closed"`, `"open"`, `"half"` (also when the pause is over and no trial call has started yet).

@@starter
class Refused(Exception):
    def __init__(self, reason):
        self.reason = reason


class Target:
    def __init__(self, places, window, least, share, pause, clock):
        pass

@@check
t = [0]; T = Target(3, 4, 3, .5, 10, lambda: t[0])
def go():
    try: return T.enter()
    except Refused as e: return e.reason
def one(ok): T.leave(go(), ok)
assert [go() for _ in range(4)] == [1, 2, 3, "full"] and T.state == "closed"; T.leave(1, True); T.leave(1, False); T.leave(99, False); assert go() == 4; T.leave(2, False); assert T.state == "closed"; T.leave(3, False); assert T.state == "open" and go() == "open"
T.leave(4, True); assert T.state == "open"; t[0] = 9; assert go() == "open"; t[0] = 10; assert T.state == "half" and go() == 5 and go() == "open" and T.state == "half"; T.leave(5, False); assert T.state == "open"; t[0] = 29; assert go() == "open"; t[0] = 30; assert go() == 6
T.leave(6, True); assert T.state == "closed"; one(False); one(False); assert T.state == "closed"; one(True); assert T.state == "open"; t[0] = 40; assert T.state == "half"
for k in range(1, 8): one(False); assert T.state == "open"; w = 10 * min(16, 2 ** k); t[0] += w - 1; assert go() == "open", k; t[0] += 1; assert T.state == "half", k
one(True); [one(x) for x in (True, True, True, False)]; assert T.state == "closed"; one(False); assert T.state == "open", "only the last 4 results count"
t[0] += 10; one(True); a, b = go(), go(); [one(False) for _ in range(3)]; assert T.state == "open"; t[0] += 10; c = go(); T.leave(a, False); assert T.state == "half"; T.leave(c, True); T.leave(b, False); assert T.state == "closed"; one(True); one(True); one(False); assert T.state == "closed"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s17-m05-l04 title="Growing and shrinking"
Write a class `Scaler(places, target, least, most, hold, max_age, clock)`, which decides how many copies should run. It begins with `least`.

`update(busy, oldest)` → number of copies. `busy`: simultaneous answers; `oldest`: age of the oldest waiting question in seconds.

- Wish: `ceil(busy / (places · target))` (with protection against rounding errors: subtract `1e-9` before rounding up).
- If `oldest > max_age`: at least the current number + 50% (rounded up) as the wish.
- Limit the wish to `least … most`.
- **Up:** immediately, but at most to twice the current number per call.
- **Down:** only to the **largest** wish of the last `hold` seconds (`now − time < hold`, including the current one), and only by at most one copy per call.
- `events`: list of `(time, from, to, reason)` with `"load"`, `"age"` (the age made the wish larger than the load alone would have) or `"calm"` (down).

@@starter
import math

class Scaler:
    def __init__(self, places, target, least, most, hold, max_age, clock):
        pass

@@check
t = [0]; s = Scaler(10, .7, 2, 20, 60, 5, lambda: t[0]); at = lambda time, busy, oldest=0: (t.__setitem__(0, time), s.update(busy, oldest))[1]
assert at(0, 0) == 2 and at(1, 14) == 2 and at(2, 15) == 3 and at(3, 100) == 6 and at(4, 100) == 12 and at(5, 100) == 15 and at(6, 1000) == 20 and at(7, 1000) == 20
assert at(8, 7) == 20 and at(65, 7) == 20 and at(66, 7) == 20 and at(67, 7) == 19 and at(68, 7) == 18 and at(69, 63) == 17 and [at(70 + i, 7) for i in range(9)] == [16, 15, 14, 13, 12, 11, 10, 9, 9]
assert at(128, 7) == 9 and at(129, 7) == 8 and at(130, 7, 5) == 7 and at(131, 7, 5.1) == 11 and at(132, 7) == 11 and at(190, 7) == 11 and at(191, 7) == 10
assert s.events[:3] == [(2, 2, 3, "load"), (3, 3, 6, "load"), (4, 6, 12, "load")] and (67, 20, 19, "calm") in s.events and (131, 7, 11, "age") in s.events and len(s.events) == 5 + 11 + 4, len(s.events)
m = Scaler(10, .7, 1, 8, 10, 5, lambda: t[0]); assert m.update(0, 9) == 2 and m.update(0, 9) == 3 and m.update(0, 9) == 5 and m.update(0, 9) == 8 and m.update(0, 9) == 8 and [e[3] for e in m.events] == ["age"] * 4
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s17-m05-l03 title="What a trace tells you"
Each service reports **sections**: dicts with `id`, `parent` (ID or `None`), `name`, `start`, `end` (milliseconds). They arrive in any order, sometimes twice, and some are missing.

Write `explain(spans)` → dict:

- `total`: duration from the smallest `start` to the largest `end` (0 if empty).
- `own`: dict name → the time in which a section of this name was running, but none of **its direct children** (sum over all sections of this name). Children can overlap each other, and stick out beyond the parent (only what lies within the parent counts).
- `lost`: sorted list of the names of sections whose `parent` is missing from the data.
- `blocking`: list of the names on the critical path, from the beginning to the end: start with the root (`parent` is `None`; if there are several, the one with the latest `end`, then the smallest `id`), and proceed like this within a section: go backwards from the end; of the direct children with `end ≤ point in time` (at the beginning: the `end` of the section), take the one with the latest `end` (if equal, the smallest `id`), insert its path, continue at its `start`, until there's none left. A section stands before its children in the list. (A child that ends later than its parent counts as if it ended with it. Children with the duration 0 are left out.) Without a root: `[]`.
- Sections with the same `id`: the first one counts.

@@starter
def explain(spans):
    pass

@@check
S = lambda i, p, n, a, b: {"id": i, "parent": p, "name": n, "start": a, "end": b}
T = [S(1, None, "ask", 0, 100), S(2, 1, "search", 10, 40), S(3, 1, "history", 10, 20), S(4, 1, "model", 45, 95), S(5, 2, "db", 12, 22), S(6, 2, "db", 20, 38), S(3, 1, "twice", 0, 99)]
r = explain(T); assert r == {"total": 100, "own": {"ask": 20, "search": 4, "history": 10, "model": 50, "db": 28}, "lost": [], "blocking": ["ask", "search", "db", "model"]}, r
assert explain(T[:6][::-1])["blocking"] == ["ask", "search", "db", "model"] and explain([]) == {"total": 0, "own": {}, "lost": [], "blocking": []}
r = explain([S(1, None, "a", 0, 50), S(2, 1, "b", 40, 80), S(3, 9, "z", 5, 6), S(4, 8, "y", 5, 7), S(5, 4, "x", 5, 6), S(6, 1, "zero", 30, 30)]); assert r == {"total": 80, "own": {"a": 40, "b": 40, "z": 1, "y": 1, "x": 1, "zero": 0}, "lost": ["y", "z"], "blocking": ["a", "b"]}, r
r = explain([S(1, None, "r", 0, 10), S(2, None, "s", 0, 12), S(3, 2, "q", 0, 5), S(4, 2, "p", 5, 12), S(5, 2, "o", 5, 12)]); assert r["blocking"] == ["s", "q", "p"] and r["own"]["s"] == 0 and explain([S(1, 7, "l", 0, 5)])["blocking"] == []
print("✓ Challenge 3 passed")
