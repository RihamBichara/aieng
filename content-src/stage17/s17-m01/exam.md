@@meta
id: s17-m01-exam
title: "A Service That Behaves Exam"

@@section intro
This exam checks whether you can start and stop a service cleanly, choose between loop, threads and processes, look after a Flask application, and design an interface that can grow.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s17-m01-l01
A service has a middleware, a dependency with `yield`, and a route that streams. When is the dependency cleaned up by default in FastAPI?

@@options
- Before the route starts
- As soon as the route returns the response object
+ After the stream has been sent completely
- When the process stops
@@explain
That's why a connection from such a dependency is occupied during the whole stream.

@@quiz x2 type=scenario lesson=s17-m01-l01
Your service needs a pool, a cache and a list of prompts from a file. The file is missing. What should happen?

@@options
+ The service doesn't start, closes what's already open, and names the problem
- It starts and answers with 500 when prompts are needed
- It starts with empty prompts
- It tries again forever without a message
@@explain
A start that fails is noticed by the person who's updating, not by the users.

@@quiz x3 type=predict lesson=s17-m01-l01
```python
def layer(name, inner): return lambda text: name + inner(text) + name
app = layer("a", layer("b", lambda text: text))
print(app("-"))
```

@@options
- `ab-ab`
+ `ab-ba`
- `ba-ab`
- `-abab`
@@explain
The outermost layer is the first and the last.

@@quiz x4 type=debug lesson=s17-m01-l01
With one worker, a limit of 10 requests per minute works. With four workers, about 40 get through. The counter is a global variable. Why?

@@options
- The clock runs four times as fast
- Threads overwrite the counter
- The proxy counts wrongly
+ Each process has its own memory and thus its own counter
@@explain
Shared counters belong in Redis or a database.

@@quiz x5 type=mc lesson=s17-m01-l02
Which of these blocks the event loop?

@@options
- `await client.get(url)`
- `await asyncio.sleep(5)`
+ `requests.get(url)` in an `async def` route
- A plain `def` route that sleeps for 5 seconds
@@explain
The plain route runs in a thread. The synchronous call in the loop stops everybody.

@@quiz x6 type=predict lesson=s17-m01-l02
```python
threads = 40
print([threads / seconds for seconds in (0.1, 4, 10)])
```

@@options
+ `[400.0, 10.0, 4.0]`
- `[4.0, 160.0, 400.0]`
- `[40.0, 40.0, 40.0]`
- `[400.0, 40.0, 10.0]`
@@explain
The longer a request occupies its thread, the fewer fit into a second.

@@quiz x7 type=scenario lesson=s17-m01-l02
Every upload is searched for tables, which takes 20 seconds of calculation in Python. Where does this work belong?

@@options
- In an `async def` route
- In 40 threads
- In a middleware
+ In a worker process that handles it as a job
@@explain
Threads share one core for Python code, and nobody wants to wait 20 seconds for a response.

@@quiz x8 type=mc lesson=s17-m01-l02
A metric shows an event loop lag of 1.5 seconds. What do you look for?

@@options
- Slow clients
+ Code that calculates or blocks for a long time without `await`
- A provider that answers slowly
- Too small a thread pool
@@explain
Waiting with `await` causes no lag, however long it takes.

@@quiz x9 type=mc lesson=s17-m01-l03
What does the function given to a WSGI server receive?

@@options
- A request object from Flask
- A socket
- An event queue
+ A dictionary with the request and a function for status and headers
@@explain
`app(environ, start_response)`: this one agreement connects all servers and frameworks.

@@quiz x10 type=debug lesson=s17-m01-l03
In Flask, a streamed answer fails with "Working outside of request context". Where's the cause?

@@options
+ The generator reads `request` while it's being sent, after the context has been removed
- The blueprint has no prefix
- The client sent no body
- The generator returns `bytes`
@@explain
Read the values before creating the generator, or use `stream_with_context`.

@@quiz x11 type=predict lesson=s17-m01-l03
```python
processes, threads, seconds = 3, 8, 12
print(processes * threads, processes * threads / seconds)
```

@@options
- `11 0.9`
+ `24 2.0`
- `24 288.0`
- `96 8.0`
@@explain
24 streams at the same time; if each takes 12 seconds, that's two new ones per second.

@@quiz x12 type=scenario lesson=s17-m01-l03
You take over a Flask service. The public server runs with `debug=True`. What do you do first?

@@options
- Add type hints
- Move everything to FastAPI
+ Switch it off immediately: the debugger allows strangers to run code
- Leave it, since it helps with errors
@@explain
Then check whether someone has already used it.

@@quiz x13 type=mc lesson=s17-m01-l04
A client sends `POST /conversations/7/messages`. The answer is generated later by a worker. Which status fits?

@@options
- 200
- 204
- 304
+ 202
@@explain
Accepted, but not finished. The response says where the state can be found.

@@quiz x14 type=predict lesson=s17-m01-l04
```python
ids = [9, 8, 7, 6, 5]
last = 8
ids.remove(9)
print(ids[2:4], [i for i in ids if i < last][:2])
```

@@options
- `[7, 6] [7, 6]`
+ `[6, 5] [7, 6]`
- `[6, 5] [6, 5]`
- `[8, 7] [7, 6]`
@@explain
After a deletion, the offset skips an entry (7). The cursor doesn't.

@@quiz x15 type=debug lesson=s17-m01-l04
Two identical requests with the same idempotency key arrive within a millisecond, and both are carried out. The code first looks for the key and then stores it. What's the repair?

@@options
- A longer key
- A pause between looking and storing
+ Store it first, with a unique key in the database, and check whether that worked
- Keep the key for longer
@@explain
Checking and storing must be one step.

@@quiz x16 type=scenario lesson=s17-m01-l04
A mobile app has to react differently to "quota used up" and "conversation too long". Both have status 422 or 429 depending on the case. What do you offer?

@@options
+ A stable `type` per kind of problem, with extra fields such as `resets_at`
- A sentence that the app searches for the word "quota"
- A new status code, 499
- An empty body
@@explain
Texts change and are translated. A type stays.

@@quiz x17 type=mc lesson=s17-m01-l04
Why isn't sorting by `updated_at` alone enough for a cursor?

@@options
- Times can't be indexed
- Times are texts
- Clients can't read times
+ Several entries can have the same time, and some would be skipped
@@explain
The unique ID as the second key makes the order unambiguous.

@@quiz x18 type=mc lesson=s17-m01-l05
Which change to a **request** is breaking?

@@options
- A new optional field
- Accepting a further value
+ An optional field becomes mandatory
- A mandatory field becomes optional
@@explain
Old clients don't send it.

@@quiz x19 type=debug lesson=s17-m01-l05
After adding the status `"queued"`, an old app shows empty answers. It checks `if status == "failed" … else show`. Who should have done what?

@@options
- Nobody, that can't be avoided
+ The documentation should have announced further values, and the client should plan for unknown ones
- The server should have sent 500
- The app should have used a cursor
@@explain
For responses, additional values are a breaking change unless clients were prepared for them.

@@quiz x20 type=predict lesson=s17-m01-l05
```python
version = 3
def put(tag):
    global version
    if tag != version: return 412
    version += 1; return 200
print(put(3), put(3), put(4))
```

@@options
- `200 200 200`
- `200 200 412`
- `412 200 200`
+ `200 412 200`
@@explain
The second one has the old version, and has to reload first.

@@quiz x21 type=scenario lesson=s17-m01-l05
You want to switch off `/v1`. What do you need before you set a date?

@@options
- A new logo
- A faster server
+ The usage per customer, and a message to those who still use it
- An empty changelog
@@explain
Without measurement, "nobody uses it" is only a hope.

@@exercise c1 level=challenge lesson=s17-m01-l02 title="A service with a drain"
Simulate an asynchronous web service with time in whole milliseconds. Write `serve(requests, limit, stop_at, drain)`.

- `requests`: list of `(arrival, [segments])`, sorted by arrival. A segment is `("cpu", ms)` or `("wait", ms)`, with ms ≥ 1.
- `cpu` segments run on the loop, one at a time, without interruption. Whoever became ready first goes first (if equal: lower index). `wait` segments all run at the same time and need no loop.
- At most `limit` requests are in progress at once. Whoever arrives when `limit` are in progress gets `(arrival, 503)`. A request that finishes in the same millisecond has already made room.
- From `stop_at` on (`arrival ≥ stop_at`), new ones get `(arrival, 503)`.
- Requests that haven't finished by `stop_at + drain` get `(stop_at + drain, 499)` (finishing exactly then counts as finished).

Return a list with `(time, status)` per request; finished ones have status 200.

@@starter
def serve(requests, limit, stop_at, drain):
    pass

@@check
assert serve([(0, [("cpu", 2), ("wait", 10), ("cpu", 1)])], 1, 100, 0) == [(13, 200)]
r = serve([(0, [("cpu", 1), ("wait", 10), ("cpu", 1)])] * 3, 5, 100, 0); assert r == [(12, 200), (13, 200), (14, 200)], r
r = serve([(0, [("cpu", 50)]), (5, [("cpu", 1)]), (6, [("wait", 3)])], 3, 100, 0); assert r == [(50, 200), (51, 200), (9, 200)], r
r = serve([(0, [("wait", 10)]), (3, [("wait", 1)]), (10, [("wait", 1)])], 1, 100, 0); assert r == [(10, 200), (3, 503), (11, 200)], r
r = serve([(0, [("wait", 30)]), (5, [("wait", 100)]), (20, [("wait", 1)])], 9, 20, 10); assert r == [(30, 200), (30, 499), (20, 503)], r
r = serve([(0, [("cpu", 5), ("wait", 5), ("cpu", 5)]), (0, [("cpu", 9)]), (0, [("cpu", 1)])], 9, 99, 0); assert r == [(20, 200), (14, 200), (15, 200)], r
assert serve([], 1, 0, 0) == [] and serve([(0, [("wait", 5)])], 1, 0, 9) == [(0, 503)]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s17-m01-l04 title="Two-way pages"
An application wants to page forwards **and** backwards. Write `window(rows, size, after=None, before=None)`.

- `rows`: list of `(time, id)` in any order; displayed newest first (time descending, then ID descending).
- Without `after`/`before`: the first page. `after=(time, id)`: the `size` entries directly **following** this position in the display. `before=(time, id)`: the `size` entries directly **preceding** it, also in display order. Both at once → `ValueError`.
- The entry of the cursor itself may have been deleted meanwhile; the position still counts.
- Return a dict: `items` (list), `next` (cursor for `after`, or `None` if nothing follows), `previous` (cursor for `before`, or `None` if nothing precedes). If `items` is empty: with `after`, `previous` is the given cursor if anything precedes or equals it, otherwise `None`; with `before`, correspondingly `next`: the given cursor if anything follows or equals it; the other one is `None`. Without a cursor, both are `None`.

If an empty page is asked for with the cursor position itself still existing, "precedes or equals" makes sure that you can get back.

@@starter
def window(rows, size, after=None, before=None):
    pass

@@check
R = [(5, 1), (9, 2), (5, 3), (5, 4), (1, 5), (7, 6)]; D = [(9, 2), (7, 6), (5, 4), (5, 3), (5, 1), (1, 5)]
p = window(R, 2); assert p == {"items": D[:2], "next": (7, 6), "previous": None}, p
q = window(R, 2, after=p["next"]); assert q == {"items": D[2:4], "next": (5, 3), "previous": (5, 4)}, q
b = window(R, 2, before=q["previous"]); assert b == p, b
assert window(R, 2, before=(5, 1)) == q and window(R, 9) == {"items": D, "next": None, "previous": None}
z = window(R, 2, after=(5, 3)); assert z == {"items": D[4:], "next": None, "previous": (5, 1)}
e = window(R, 2, after=(1, 5)); assert e == {"items": [], "next": None, "previous": (1, 5)}, e
e = window(R, 2, before=(9, 2)); assert e == {"items": [], "next": (9, 2), "previous": None}, e
R.remove((5, 3)); R.append((99, 9)); assert window(R, 2, after=(5, 3))["items"] == [(5, 1), (1, 5)] and window(R, 2, before=(5, 3))["items"] == [(7, 6), (5, 4)] and window(R, 1, before=(7, 6)) == {"items": [(9, 2)], "next": (9, 2), "previous": (9, 2)}
assert window([], 3) == {"items": [], "next": None, "previous": None} and window([], 3, after=(1, 1)) == {"items": [], "next": None, "previous": None}
try: window(R, 1, (1, 1), (2, 2)); raise AssertionError("must raise ValueError")
except ValueError: pass
import random
r = random.Random(3); X = list({(r.randint(0, 9), i) for i in range(60)}); seen, c = [], None
while True:
    p = window(X, 7, after=c); seen += p["items"]; c = p["next"]
    if c is None: break
assert seen == sorted(X, reverse=True)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s17-m01-l05 title="Merge instead of refuse"
A 412 is honest, but often unnecessary: two people have changed different fields. Write a class `Document(value)` for a flat dict.

- `read()` → `(copy of the value, version)`; the first version is 1.
- `patch(base, changes, clock)`: `changes` is a dict; the value `None` deletes the field. `base` is the version that the client had seen.
  - `base` unknown (less than 1 or larger than the current one) → `(428, None)`.
  - If the current version is newer: every field in `changes` whose value now differs from the value at `base` was changed by somebody else. If the client wants the same as the current value there, that's no conflict. Otherwise it is: → `(409, {field: current value or None})` with all conflicts, and nothing is changed.
  - If the changes would alter nothing → `(200, current version)`, without a new version.
  - Otherwise a new version → `(200, new version)`.
- `history()` → list of `(version, clock, {field: (old, new)})` for all versions from 2 on; missing values are `None`.
- `restore(version, clock)`: makes the value of that version the current one, as a **new** version (or none if nothing changes); returns the version now in force. Unknown → `ValueError`.

Values are never `None`.

@@starter
class Document:
    def __init__(self, value):
        pass

    def read(self):
        pass

    def patch(self, base, changes, clock):
        pass

    def history(self):
        pass

    def restore(self, version, clock):
        pass

@@check
d = Document({"title": "Chat", "model": "small", "lang": "en"}); v, n = d.read(); v["title"] = "x"; assert d.read() == ({"title": "Chat", "model": "small", "lang": "en"}, 1)
assert d.patch(1, {"title": "Trip"}, 10) == (200, 2) and d.patch(1, {"model": "large", "lang": None}, 20) == (200, 3)
assert d.read() == ({"title": "Trip", "model": "large"}, 3) and d.patch(1, {"title": "Work", "lang": "de", "new": 1}, 30) == (409, {"title": "Trip", "lang": None}) and d.read()[1] == 3
assert d.patch(1, {"title": "Trip", "lang": None}, 30) == (200, 3) and d.patch(2, {"title": "Work"}, 40) == (200, 4) and d.patch(9, {}, 1) == (428, None) and d.patch(0, {}, 1) == (428, None)
assert d.history() == [(2, 10, {"title": ("Chat", "Trip")}), (3, 20, {"model": ("small", "large"), "lang": ("en", None)}), (4, 40, {"title": ("Trip", "Work")})], d.history()
assert d.restore(1, 50) == 5 and d.read() == ({"title": "Chat", "model": "small", "lang": "en"}, 5) and d.restore(1, 60) == 5 and d.history()[-1] == (5, 50, {"title": ("Work", "Chat"), "model": ("large", "small"), "lang": (None, "en")})
assert d.patch(1, {"title": "Late"}, 70) == (200, 6), "the value is the same as at version 1 again"
for bad in (0, 7):
    try: d.restore(bad, 1)
    except ValueError: continue
    raise AssertionError("must raise ValueError")
print("✓ Challenge 3 passed")
