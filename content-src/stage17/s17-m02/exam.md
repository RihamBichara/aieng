@@meta
id: s17-m02-exam
title: "Streams, Waiting, Caches Exam"

@@section intro
This exam checks whether you can deliver answers across interruptions, wait for many things without losing control, react to overload, and use caches and Redis without fooling yourself.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s17-m02-l01
What makes it possible to continue a stream after an interruption?

@@options
- A faster connection
- A second model
+ A numbered log that exists independently of the connection
- A longer time limit
@@explain
The client names the last number it has, and the server continues after it.

@@quiz x2 type=predict lesson=s17-m02-l01
```python
log = list(enumerate(["a", "b", "c", "d"], 1))
seen = 2
print("".join(t for n, t in log if n > seen))
```

@@options
+ `cd`
- `bcd`
- `abcd`
- `d`
@@explain
Numbers 3 and 4 are missing on the client's side.

@@quiz x3 type=scenario lesson=s17-m02-l01
A client returns with number 12. The log has kept only 40 to 90. What do you send?

@@options
- 40 to 90, without comment
- 404
- 13, empty
+ A snapshot of the whole text so far, and then new events
@@explain
Otherwise the text would have a hole that nobody notices.

@@quiz x4 type=mc lesson=s17-m02-l02
What's a good reason for a WebSocket instead of SSE?

@@options
- The answers are long
+ The client sends audio continuously while the server is speaking
- There are many users
- The answers are in JSON
@@explain
Both directions are lively. Otherwise, SSE is simpler.

@@quiz x5 type=debug lesson=s17-m02-l02
In a room with 200 people, everyone gets messages seconds late as soon as one person has a bad connection. What's wrong?

@@options
- Too many rooms
- The messages aren't binary
+ The server sends to all one after another, and waits for each
- Ping is missing
@@explain
A queue with a limit and a sending task per connection decouple them.

@@quiz x6 type=mc lesson=s17-m02-l02
How does a browser usually sign in to a WebSocket?

@@options
- With its own `Authorization` header
- With the password in the first frame
- Not at all, since the connection is encrypted
+ With a cookie plus a check of the origin, or with a ticket that's valid once and briefly
@@explain
Browsers can't set headers of their own for WebSockets.

@@quiz x7 type=predict lesson=s17-m02-l03
```python
import asyncio
async def f(x):
    if x == 2: raise ValueError(x)
    return x
async def main(): return [type(r).__name__ for r in await asyncio.gather(f(1), f(2), f(3), return_exceptions=True)]
print(asyncio.run(main()))
```

@@options
- `['int', 'ValueError']`
+ `['int', 'ValueError', 'int']`
- `['ValueError']`
- `['int', 'int', 'int']`
@@explain
Errors come back as values, in the right place.

@@quiz x8 type=scenario lesson=s17-m02-l03
Five sources are searched. An answer is due in 2 seconds, and three sources are usually enough. What do you use?

@@options
+ Wait until a deadline, use what's ready, cancel the rest, and say what's missing
- A `TaskGroup` without a time limit
- One after another, starting with the fastest
- `gather` and hope
@@explain
A `TaskGroup` is right if everything is needed.

@@quiz x9 type=debug lesson=s17-m02-l03
When the service is shut down, it hangs until it's killed. In a worker loop, there's `try: … except BaseException: continue`. What's the problem?

@@options
- `continue` isn't allowed in loops
- The loop is too fast
+ It swallows `CancelledError`, so the task can't be stopped
- A semaphore is missing
@@explain
Cancelling is an exception that must be passed on.

@@quiz x10 type=mc lesson=s17-m02-l04
Which signal shows overload most clearly?

@@options
- Number of open files
- Length of the queue
- Number of workers
+ Age of the oldest entry in the queue
@@explain
The age is the waiting time that users really experience.

@@quiz x11 type=predict lesson=s17-m02-l04
```python
stages = {"load": 80, "embed": 25, "store": 60}
print(min(stages.values()), 25 * 2 if 25 * 2 < 60 else 60)
```

@@options
- `80 60`
+ `25 50`
- `25 60`
- `55 50`
@@explain
If embedding is twice as fast, the whole pipeline reaches 50: it's still the slowest.

@@quiz x12 type=scenario lesson=s17-m02-l04
While someone is typing, the client requests a suggestion after each letter. The service falls behind. What fits?

@@options
- An unlimited queue
- Process each request in order
+ Discard old requests, and only answer the newest
- Reject the newest
@@explain
A suggestion for "Hel" is worthless once "Hello wo" is there.

@@quiz x13 type=mc lesson=s17-m02-l04
What does a time window of 50 ms cost in a micro-batcher?

@@options
+ Up to 50 ms more waiting for a request that comes alone
- 50 ms for every item in the batch, one after another
- Nothing
- Half of the throughput
@@explain
It's an exchange: a little waiting for fewer calls.

@@quiz x14 type=debug lesson=s17-m02-l05
Customer A sees a summary of customer B's contract. Both asked "Summarise the contract." What's the cause?

@@options
- The model has a memory
- The TTL is too long
- Two workers use the same port
+ The customer and the document aren't in the cache key
@@explain
Everything that affects the result belongs in the key.

@@quiz x15 type=predict lesson=s17-m02-l05
```python
h = 0.95
print(round(1 / (1 - h)))
```

@@options
- `5`
- `95`
+ `20`
- `2`
@@explain
Only 5% get through at the moment. Without the cache, the database would have 20 times the load.

@@quiz x16 type=mc lesson=s17-m02-l05
After a change, you first write to the database. And then?

@@options
- Write the new value into the cache
+ Delete the entry from the cache
- Do nothing, ever
- Empty the whole cache
@@explain
Two simultaneous changes could write into the cache in the wrong order. Deleting is harmless in any order.

@@quiz x17 type=scenario lesson=s17-m02-l05
A dashboard needs 4 seconds to calculate, and is opened by 300 people every morning at 9. Data from 5 minutes ago are fine. What do you choose?

@@options
- No cache
- A cache with a TTL of one second
- One cache per person
+ Stale while revalidate, with one calculation at a time
@@explain
Everyone gets an answer at once, and it's calculated once instead of 300 times.

@@quiz x18 type=mc lesson=s17-m02-l06
Why is `INCR` safe with 20 processes, but `GET` followed by `SET` isn't?

@@options
- `INCR` is encrypted
+ `INCR` is a single command, and Redis executes commands one after another
- `SET` is slower
- `GET` locks the key
@@explain
Another process can get in between two commands.

@@quiz x19 type=mc lesson=s17-m02-l06
What's a fencing number good for?

@@options
- It makes the lock faster
- It encrypts the token
- It counts the number of processes
+ The place that writes can reject somebody whose lock has long since expired
@@explain
The lock alone can't stop a process that wakes up late.

@@quiz x20 type=debug lesson=s17-m02-l06
Jobs disappear from a Redis list whenever memory gets tight. `maxmemory-policy` is `allkeys-lru`. What do you do?

@@options
+ Move queues to an instance with `noeviction`, separate from the cache
- Shorten the names of the jobs
- Use pub/sub instead
- Increase the TTL
@@explain
With this policy, Redis is allowed to throw out everything, including your jobs.

@@quiz x21 type=predict lesson=s17-m02-l06
```python
import binascii
def slot(k):
    i = k.find("{"); j = k.find("}", i + 1)
    if i >= 0 and j > i + 1: k = k[i + 1:j]
    return binascii.crc_hqx(k.encode(), 0) % 16384
print(slot("{u7}:tokens") == slot("{u7}:requests"), slot("u7:tokens") == slot("u7:requests"))
```

@@options
- `True True`
- `False False`
+ `True False`
- `False True`
@@explain
Only the part in braces counts, so both keys lie on the same server.

@@exercise c1 level=challenge lesson=s17-m02-l01 title="One answer, many windows"
Write a class `Room(keep, limit)` that distributes an answer to several readers, without waiting for anyone. All methods are synchronous.

- `write(text)` → number (from 1). `close(kind)` with `"done"`, `"error"` or `"cancelled"`: ends the answer; further `write` calls raise `RuntimeError`, further `close` calls do nothing.
- The room keeps the last `keep` events and the whole text.
- `join(reader, seen=0)`: signs a reader in (or again). Its outgoing queue is filled anew: with the missing events `(number, "text", text)`, or, if some have already been deleted, with `[(last number, "snapshot", whole text)]`. If the answer has ended, `(last number, kind, "")` follows.
- New events go into the queues of all signed-in readers. If a queue would then contain more than `limit` entries, it's **replaced** by a single snapshot of the current state (the reader is merely slow, not lost). This applies to `join` too. The final event is always added, even beyond `limit`, and never triggers a snapshot by itself.
- `take(reader, n)` → up to `n` entries. When a reader has collected the final event, it's signed out.
- `leave(reader)`. `idle`: `True` if nobody is signed in.
- Unknown readers in `take` → `KeyError`; in `leave`, they're ignored.

@@starter
class Room:
    def __init__(self, keep, limit):
        pass

@@check
r = Room(3, 4); assert r.idle; r.join("a"); assert not r.idle and [r.write(x) for x in "hey"] == [1, 2, 3] and r.take("a", 2) == [(1, "text", "h"), (2, "text", "e")]
r.join("b", 1); r.write("!"); assert r.take("b", 9) == [(2, "text", "e"), (3, "text", "y"), (4, "text", "!")] and r.take("b", 9) == []
r.join("c"); assert r.take("c", 9) == [(4, "snapshot", "hey!")]
for x in "123": r.write(x)
assert r.take("a", 9) == [(7, "snapshot", "hey!123")], "the queue had 3, 4, 5, 6 and then 7"
assert r.take("b", 1) == [(5, "text", "1")]; r.close("done"); r.close("error"); assert r.take("b", 9) == [(6, "text", "2"), (7, "text", "3"), (7, "done", "")]
for f, e in ((lambda: r.write("x"), RuntimeError), (lambda: r.take("b", 1), KeyError)):
    try: f()
    except e: continue
    raise AssertionError(e)
r.join("d", 7); assert r.take("d", 1) == [(7, "done", "")]; r.join("d", 5); assert r.take("d", 1) == [(6, "text", "2")]; r.leave("d"); r.leave("d")
assert not r.idle and r.take("a", 9) == [(7, "done", "")] and r.take("c", 9)[-1] == (7, "done", "") and r.idle
s = Room(9, 2); s.join("x"); [s.write(c) for c in "ab"]; s.close("cancelled"); assert s.take("x", 9) == [(1, "text", "a"), (2, "text", "b"), (2, "cancelled", "")]
s.join("y"); assert len(s.take("y", 9)) == 3; t = Room(9, 2); [t.write(c) for c in "abc"]; t.join("z"); assert t.take("z", 9) == [(3, "snapshot", "abc")]; e = Room(2, 2); e.join("q"); e.close("error"); assert e.take("q", 5) == [(0, "error", "")]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s17-m02-l03 title="A plan with a deadline"
Write `async def run_plan(steps, deadline, clock)`. `steps`: dict name → `{"needs": [names], "run": fn, "estimate": seconds, "default": value (optional)}`. `fn(results)` is asynchronous and receives a dict with the results of its `needs`.

- Each step starts as soon as everything it needs is ready; independent steps run at the same time.
- A step with `default` is **optional**. If it fails, or if at its start `clock() + estimate > deadline`, or if it's still running at `deadline`, its default is the result. (The remaining time for waiting is `deadline − clock()`.)
- If a step without `default` fails: cancel everything, wait for the clean-up, and raise the exception. If it's still running at the deadline: the same with `asyncio.TimeoutError`. A required step is started even if its estimate is too long, unless the deadline has already been reached (`TimeoutError`).
- Missing or circular dependencies: `ValueError` before anything starts.
- Return `(results, set of names for which the default was used)`.

`clock()` runs at the same speed as real time.

@@starter
import asyncio

async def run_plan(steps, deadline, clock):
    pass

@@check
import asyncio, time
def go(steps, limit):
    log = []
    def wrap(name, seconds, value=None, error=None):
        async def run(results):
            log.append("+" + name)
            try: await asyncio.sleep(seconds)
            except asyncio.CancelledError: await asyncio.sleep(.001); log.append("x" + name); raise
            if error: raise error
            log.append("-" + name); return value(results) if callable(value) else value
        return run
    S = {n: {"needs": s[0], "run": wrap(n, *s[1]), "estimate": s[2], **({"default": s[3]} if len(s) > 3 else {})} for n, s in steps.items()}
    async def main():
        t = time.monotonic()
        try: r = await run_plan(S, t + limit, time.monotonic)
        except Exception as e: r = type(e).__name__
        return r, time.monotonic() - t
    r, t = asyncio.run(main()); return r, log, t
base = {"user": ([], (.03, "ada"), .03), "docs": ([], (.03, [1, 2]), .03), "rank": (["docs"], (.03, lambda r: r["docs"][::-1]), .03, "unsorted"), "answer": (["user", "rank"], (.01, lambda r: (r["user"], r["rank"])), .01)}
r, log, t = go(base, 1); assert r[0]["answer"] == ("ada", [2, 1]) and r[1] == set() and t < .3 and log[:2] == ["+user", "+docs"], (r, log)
r, log, t = go({**base, "rank": (["docs"], (9, 0), 5, "unsorted")}, 1); assert r[0]["answer"] == ("ada", "unsorted") and r[1] == {"rank"} and "+rank" not in log and t < .3
r, log, t = go({**base, "rank": (["docs"], (.001, 0, OSError()), .01, "unsorted")}, 1); assert r[1] == {"rank"} and r[0]["rank"] == "unsorted"
r, log, t = go({"slow": ([], (9, 0), .01, None), "a": ([], (.001, 5), .01)}, .1); assert r == ({"a": 5, "slow": None}, {"slow"}) and "xslow" in log and .09 < t < .5, (r, log, t)
r, log, t = go({**base, "user": ([], (.001, 0, KeyError("u")), .01)}, 1); assert r == "KeyError" and "xdocs" in log and "+answer" not in log
r, log, t = go({"a": ([], (9, 0), 9)}, .05); assert r in ("TimeoutError",) and log == ["+a", "xa"]
assert go({"a": (["b"], (0, 0), 0), "b": (["a"], (0, 0), 0)}, 1)[:2] == ("ValueError", []) and go({"a": (["zz"], (0, 0), 0), "c": ([], (0, 0), 0)}, 1)[:2] == ("ValueError", []) and go({}, 1)[0] == ({}, set())
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s17-m02-l06 title="Two levels of cache"
Several processes each have a small memory of their own (level 1), and share a Redis (level 2). Write `Shared()` and `Process(shared, load, ttl1, ttl2, clock)`. Everything is synchronous.

`Shared`: `get(key)`, `set(key, value, version, end)`, and whatever you need. It also holds a **version** per key (starting at 0) and the list of processes.

`Process`:
- `get(key)`: level 1, then level 2, then `load(key)`. Level 1 is valid while `clock() < stored + ttl1`, level 2 while `clock() < stored + ttl2`. What's found in level 2 is copied to level 1, but there never lives longer than the entry in level 2.
- `load(key)` can trigger changes by others while it's running (the test does this). So: read the version **before** loading. If it's different afterwards, return the value but store it nowhere.
- `changed(key)`: after a change in the database: increases the version, deletes level 2, and tells all processes that are `online` to delete level 1.
- `online`: attribute, initially `True`. A process that's offline misses messages. When it's switched on again through `reconnect()`, it empties its level 1 completely.
- `None` is a valid value.
- `counts`: dict with `"l1"`, `"l2"`, `"load"`: where the results came from.

@@starter
class Shared:
    pass


class Process:
    def __init__(self, shared, load, ttl1, ttl2, clock):
        pass

@@check
t = [0]; db = {"a": 1, "n": None}; hook = []; shared = Shared()
def load(k):
    v = db[k]
    if hook: hook.pop()()
    return v
p, q = (Process(shared, load, 5, 100, lambda: t[0]) for _ in range(2))
assert p.get("a") == 1 and p.get("a") == 1 and q.get("a") == 1 and p.counts == {"l1": 1, "l2": 0, "load": 1} and q.counts == {"l1": 0, "l2": 1, "load": 0}, (p.counts, q.counts)
t[0] = 5; assert p.get("a") == 1 and p.counts["l2"] == 1; db["a"] = 2; q.changed("a"); assert p.get("a") == 2 and q.get("a") == 2 and p.counts["load"] == 2 and q.counts["load"] == 0
q.online = False; db["a"] = 3; p.changed("a"); assert q.get("a") == 2 and p.get("a") == 3; q.reconnect(); assert q.online and q.get("a") == 3 and q.counts["load"] == 0
t[0] = 104; assert p.get("a") == 3 and p.counts["load"] == 3; t[0] = 105; assert p.get("a") == 3 and p.counts["load"] == 4, "level 1 must not outlive level 2"
assert p.get("n") is None and p.get("n") is None and q.get("n") is None and p.counts["load"] == 5 and q.counts["load"] == 0
def change(): db["a"] = 9; q.changed("a")
p.changed("a"); hook.append(change); assert p.get("a") == 3 and p.get("a") == 9 and q.get("a") == 9 and p.counts["load"] == 7 and q.counts["load"] == 0
print("✓ Challenge 3 passed")
