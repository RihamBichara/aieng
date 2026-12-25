@@meta
id: stage17-final
title: "Stage 17 Final Exam"

@@section intro
This exam covers the whole of Stage 17: a service that behaves, streams, caches and queues, data and jobs, protection, and the architecture of an AI product.

- **Part A:** 40 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s17-m01-l01
In which order should a service act when it receives the stop signal?

@@options
- Close the pool, finish the requests, refuse new ones
+ Refuse new requests, finish the running ones, close resources in reverse order
- End at once, since the platform restarts it
- Close resources in the order in which they were opened
@@explain
Running requests still need the resources. What was opened last depends on what was opened first.

@@quiz f2 type=scenario lesson=s17-m01-l01
You need the ID and duration of **every** request in the log, including those that no route matches. Where do you put that?

@@options
- In each route
- In a dependency
- In the lifespan
+ In a middleware
@@explain
Only the middleware sees requests that never arrive at a route.

@@quiz f3 type=debug lesson=s17-m01-l02
In an `async def` route, `requests.get(...)` is called. Under load, the whole service responds slowly. Why?

@@options
+ The call blocks the event loop, so nobody else gets a turn
- `requests` opens too many connections
- `async def` needs more memory
- The route is executed twice
@@explain
Use an asynchronous client, or a normal `def` route, which runs in a thread.

@@quiz f4 type=predict lesson=s17-m01-l02
```python
threads = 40
print([int(threads / s) for s in (0.05, 2, 20)])
```

@@options
- `[2, 80, 800]`
- `[800, 20, 20]`
+ `[800, 20, 2]`
- `[40, 40, 40]`
@@explain
Threads divided by duration. With answers of 20 seconds, only two requests per second fit.

@@quiz f5 type=mc lesson=s17-m01-l03
What does Flask's `request` refer to when two requests are running at the same time in two threads?

@@options
- To the last one that arrived
+ In each thread, to its own request, through a context variable
- To both, as a list
- To the first one, until it's finished
@@explain
The name is global, the value is separate for each running request.

@@quiz f6 type=scenario lesson=s17-m01-l04
A client's connection broke after a `POST` that creates a paid order. It doesn't know whether the order exists. What makes repeating safe?

@@options
- A shorter timeout
- `PUT` without an ID
- Asking the user
+ An idempotency key that the client sends again with the same request
@@explain
The server recognises the key, and delivers the stored answer instead of carrying it out twice.

@@quiz f7 type=mc lesson=s17-m01-l05
Which change to a **response** can break old clients?

@@options
+ A field that was always there can now be missing
- An additional field
- A faster answer
- An additional header
@@explain
Clients rely on what was promised. New fields are ignored.

@@quiz f8 type=predict lesson=s17-m01-l05
```python
current = 5
def patch(tag):
    global current
    if tag is None: return 428
    if tag != current: return 412
    current += 1; return 200
result = [patch(5), patch(5), patch(None), patch(6)]
print(result)
```

@@options
- `[200, 200, 428, 412]`
- `[200, 412, 412, 200]`
+ `[200, 412, 428, 200]`
- `[412, 200, 428, 200]`
@@explain
The second person has an old version, the third none at all. The fourth has read the new state.

@@quiz f9 type=scenario lesson=s17-m02-l01
A user loses the connection in the middle of an answer, and comes back after 20 seconds. What should happen?

@@options
- The model starts again from the beginning
+ The answer went on being written, and the client receives everything after the last number it has seen
- The answer is lost, and the user has to ask again
- The server had waited without going on writing
@@explain
Production and delivery are separate, with a numbered log in between.

@@quiz f10 type=mc lesson=s17-m02-l01
What are regular comment lines or pings good for in an SSE stream?

@@options
- They encrypt the stream
- They count the readers
- They speed up the model
+ They prevent proxies from closing a connection that's silent for a long time
@@explain
Besides, the server notices sooner that nobody is listening any more.

@@quiz f11 type=mc lesson=s17-m02-l02
Which application really needs a WebSocket?

@@options
- Displaying an answer word by word
- Downloading a file
+ A voice conversation, with audio in both directions at the same time
- Loading a list of conversations
@@explain
For the first case, SSE is enough. It's simpler, and works with ordinary HTTP.

@@quiz f12 type=debug lesson=s17-m02-l02
A WebSocket recognises users by their cookie. A foreign website opens a connection from the user's browser, and reads along. What's missing?

@@options
+ The check of the `Origin` header when opening
- The masking of the frames
- A larger maximum size
- `Sec-WebSocket-Accept`
@@explain
Browsers send cookies along, and CORS doesn't apply to WebSockets.

@@quiz f13 type=mc lesson=s17-m02-l03
What's the advantage of a task group over `create_task` without keeping the result?

@@options
- It's faster
- It uses several processor cores
- It repeats failed tasks
+ No task outlives the block, and no error is lost
@@explain
If one fails, the others are cancelled and waited for.

@@quiz f14 type=predict lesson=s17-m02-l03
```python
import asyncio
async def job(ms, fail=False):
    await asyncio.sleep(ms / 1000)
    if fail: raise ValueError
    return ms
async def main():
    r = await asyncio.gather(job(3), job(1, True), job(2), return_exceptions=True)
    return [x if isinstance(x, int) else "error" for x in r]
result = asyncio.run(main())
print(result)
```

@@options
- `[2, 3]`
+ `[3, 'error', 2]`
- `['error', 2, 3]`
- `['error']`
@@explain
The order follows the call, not the time, and the error takes its place in the list.

@@quiz f15 type=scenario lesson=s17-m02-l04
Your service handles 30 questions per second; at the moment, 45 arrive. An unlimited queue is in front of it. What do users experience after ten minutes?

@@options
- 15 per second get an error, the rest are fast
- Nothing, since the queue compensates for it
+ Everyone waits for minutes, and many have long given up when it's their turn
- The service becomes faster
@@explain
9,000 are waiting, which is five minutes. A limited queue refuses early, and serves the others quickly.

@@quiz f16 type=mc lesson=s17-m02-l05
What's a cache stampede?

@@options
- The cache is too large
+ A popular entry expires, and very many requests calculate it at the same time
- Two entries have the same key
- The cache is deleted by an attacker
@@explain
Remedies: only one calculates, expiry times with jitter, or old values for a transitional period.

@@quiz f17 type=predict lesson=s17-m02-l06
```python
store = {"n": 0}
def get(): return store["n"]
a, b = get(), get()
store["n"] = a + 1
store["n"] = b + 1
lost = store["n"]
for _ in range(2): store["n"] += 1
print(lost, store["n"])
```

@@options
- `2 4`
- `1 2`
- `2 2`
+ `1 3`
@@explain
Reading and writing separately loses one step. `INCR` does both in one command.

@@quiz f18 type=mc lesson=s17-m03-l01
What's the first step when a column is to be replaced without interruption?

@@options
+ Add the new column, which may be empty
- Delete the old column
- Stop all the programs
- Make the new column mandatory
@@explain
At every moment, both the old and the new program version have to work with the table.

@@quiz f19 type=debug lesson=s17-m03-l02
The service has 8 processes with a pool of 5 + 10 each. After doubling the processes, "too many clients" errors occur. The database allows 200 connections. What's the cause?

@@options
- The pools are too small
- The queries are too slow
+ Up to 240 connections are possible, more than permitted
- The processes share a pool
@@explain
16 × 15 = 240. Calculate before scaling, or put a pooler in between.

@@quiz f20 type=mc lesson=s17-m03-l02
When do you return the connection while answering a question with a model?

@@options
- After the end of the stream
+ Before the model call; you fetch another one for saving
- At the end of the session
- Never, since opening one is expensive
@@explain
Otherwise, a connection is occupied for seconds although the database has nothing to do.

@@quiz f21 type=scenario lesson=s17-m03-l03
Two workers move amounts between the same two accounts, in opposite directions. Sometimes, one is aborted with a deadlock. What do you change?

@@options
- One worker only
- No transactions
- Longer time limits
+ Always lock the accounts in the same order, such as by ID, and repeat after an abort
@@explain
In the same direction, no circle can arise.

@@quiz f22 type=mc lesson=s17-m03-l04
What happens to a job whose worker crashes, if there's a lease?

@@options
+ After the lease expires, another worker takes it over
- It's lost
- It stays on "running" forever
- It's continued at the same line
@@explain
That's why a job may be executed twice, and its effect has to cope with that.

@@quiz f23 type=mc lesson=s17-m03-l05
Why is a random share added to the waiting time before a repetition?

@@options
- So that attackers can't guess it
- To shorten the average waiting time
+ So that many jobs that failed together don't all come back at the same moment
- Because clocks are inaccurate
@@explain
Without it, the next wave hits the service that's just recovering.

@@quiz f24 type=predict lesson=s17-m03-l05
```python
finished, open_parts, conclusions = set(), 3, 0
for part in ("a", "b", "a", "c", "c"):
    if part in finished: continue
    finished.add(part); open_parts -= 1
    if open_parts == 0: conclusions += 1
print(open_parts, conclusions)
```

@@options
- `-2 1`
+ `0 1`
- `0 2`
- `1 0`
@@explain
Duplicate reports don't count, so the conclusion comes exactly once.

@@quiz f25 type=scenario lesson=s17-m03-l06
Events of a conversation have to be processed in order, by several consumers in parallel. How do you set that up with a log?

@@options
- One partition for everything
- A random key
- One group per conversation
+ The conversation's ID as the key, and several partitions
@@explain
Order within a conversation, parallelism between conversations.

@@quiz f26 type=debug lesson=s17-m03-l06
A worker acknowledges messages directly on receipt. After a crash, some are missing. What do you change?

@@options
+ Acknowledge only after the work is done, and make the effect repeatable
- A larger prefetch
- More exchanges
- Shorter messages
@@explain
Rather twice than never, and recognise the second time by the ID.

@@quiz f27 type=mc lesson=s17-m03-l07
A document is saved in PostgreSQL, and is to be sent to the vector database. What does the outbox contain?

@@options
- A copy of the vector database
- The errors of the last day
+ A row "document changed", written in the same transaction as the document
- The user's password
@@explain
Both are saved, or neither. The sending follows, repeatedly if necessary.

@@quiz f28 type=mc lesson=s17-m04-l01
Why does a short lifetime of the access token make sense?

@@options
- Short tokens are harder to guess
+ It can't be withdrawn, so a stolen one is only useful for a few minutes
- Browsers delete long ones
- It saves memory in the database
@@explain
With the refresh token, the server looks in the database again, and can refuse there.

@@quiz f29 type=mc lesson=s17-m04-l02
What does `state` protect against when signing in with an external provider?

@@options
- Against weak passwords
- Against expired certificates
- Against reading the ID token
+ Against someone foisting a sign-in that they began themselves on another user
@@explain
The callback has to belong to a sign-in that the same browser began.

@@quiz f30 type=scenario lesson=s17-m04-l03
A RAG system answers questions from documents with different access rights. Where do you check the rights?

@@options
- In the system prompt
- After the answer, with a second model
+ In the search, as a filter, before passages reach the model
- When uploading
@@explain
What the model doesn't get, it can't reveal.

@@quiz f31 type=predict lesson=s17-m04-l03
```python
doc = {"org": "n", "owner": "ada"}
def status(user):
    if user is None: return 401
    if user["org"] != doc["org"]: return 404
    return 200 if user["id"] == doc["owner"] else 403
result = [status(u) for u in (None, {"id": "ada", "org": "s"}, {"id": "ben", "org": "n"}, {"id": "ada", "org": "n"})]
print(result)
```

@@options
+ `[401, 404, 403, 200]`
- `[401, 403, 404, 200]`
- `[403, 404, 403, 200]`
- `[401, 200, 403, 200]`
@@explain
Not signed in; another organisation, so "doesn't exist"; may know about it, but not change it; owner.

@@quiz f32 type=mc lesson=s17-m04-l04
A request passes the limit of the user, but not that of the organisation. What may not happen?

@@options
- The answer is 429
- The answer names the limit
- `Retry-After` is sent
+ The user's counter is increased although nothing was carried out
@@explain
Check all levels first, then deduct everywhere, in one atomic step.

@@quiz f33 type=debug lesson=s17-m04-l05
```python
for k, v in request_json.items(): setattr(user, k, v)
db.commit()
```
What can an attacker do?

@@options
- Read the database password
+ Set any field, such as `role` or `credit`
- Execute SQL
- Nothing, since they're signed in
@@explain
Mass assignment. Only take over explicitly permitted fields.

@@quiz f34 type=mc lesson=s17-m04-l06
Why shouldn't you follow redirects automatically when fetching foreign addresses?

@@options
- Because they're slow
- Because they change the method
+ Because a harmless address can redirect to an internal one
- Because they're outdated
@@explain
Each new address has to go through all the checks again.

@@quiz f35 type=mc lesson=s17-m05-l01
What's a good first step before separating a part from a monolith?

@@options
- Order a new server
- Copy the database
- Choose another programming language
+ Draw a clear boundary with an interface inside the program
@@explain
If that doesn't work within the program, it works even less over the network.

@@quiz f36 type=scenario lesson=s17-m05-l02
Your chat gives a question 10 seconds. The search service waits up to 30 seconds for its database. What happens in a disturbance?

@@options
+ The search goes on working for a long time on answers that nobody wants any more, and occupies resources
- The search is faster than the chat
- The chat waits for 30 seconds
- Nothing, since both have limits
@@explain
Pass on the remaining time, so that everyone gives up at the same time.

@@quiz f37 type=predict lesson=s17-m05-l03
```python
steps = {"search": 300, "history": 50, "rewrite": 400, "model": 600}
before = max(steps["search"], steps["history"]) + steps["model"]
after = steps["rewrite"] + max(steps["search"], steps["history"]) + steps["model"]
print(before, after)
```

@@options
- `950 1350`
- `900 1000`
+ `900 1300`
- `600 1000`
@@explain
Rewriting has to come before the search, so its time is added in full.

@@quiz f38 type=mc lesson=s17-m05-l03
What does the model gateway bring together in one place?

@@options
- The users' passwords
+ Keys, limits, costs, fallbacks and the choice of the model
- The interface and the database
- All prompts of the users in plain text
@@explain
Changing the provider then affects one place instead of fourteen.

@@quiz f39 type=mc lesson=s17-m05-l04
Which check should make the platform restart a copy?

@@options
- "Is the database reachable?"
- "Is the provider answering?"
- "Is the cache full?"
+ "Is this process still responding at all?"
@@explain
If a shared part is missing, restarting all copies helps nobody. That belongs in the readiness check, if anywhere.

@@quiz f40 type=scenario lesson=s17-m05-l04
Your main provider is down for two hours. You've configured a second one, but never used it. What's likely?

@@options
+ Something doesn't fit: an expired key, too low a limit, or prompts that behave differently there
- Everything works, since both are compatible
- The users don't notice anything
- The second one takes over the first one's cache
@@explain
A substitute has to be tested regularly, best with a small share of the real load.

@@exercise c1 level=challenge lesson=s17-m03-l07 title="From the webhook to the message"
A partner sends documents by webhook; a worker processes them; other systems find out about the result. Nothing may be lost, and nothing may take effect twice. Write a class `Intake(db, secret, clock)` for `sqlite3` (default settings):

- `receive(id, time, body, signature)` → status. `signature` is the HMAC-SHA-256 (hexadecimal) with `secret` over `f"{id}.{time}."` + `body` (bytes). Wrong, or `|clock() − time| > 300` → 401. `id` already known → 200. Otherwise, save the ID and a job **in one transaction** → 202. `body` is JSON `{"doc": …, "text": …}`; if it isn't valid JSON: 400, without remembering the ID.
- `work(worker, fn, lease)`: takes the oldest available job: `queued` and due, or `running` with an expired lease (`≤ clock()`). The attempt counts when claiming. Then `fn(content)` runs (**outside** any transaction; during that time, other calls can take place). Return:
  - `None`: no job there.
  - `"done"`: in **one** transaction: job finished, result (`text`, JSON value) stored for `doc`, and a message in the outbox. Only if the job still belongs to this worker and attempt; otherwise `"lost"` and no change.
  - On an exception: `"retry"` (due in `10 · 2^(attempt − 1)` seconds), or `"failed"` after the third attempt; also only if it still belongs to this worker, otherwise `"lost"`.
  - A job whose lease has expired after the third attempt isn't handed out again, but set to `failed` when `work` is called.
- `result(doc)` → last result or `None`.
- `relay(send)`: sends messages that haven't been sent as `{"id", "doc", "result"}` in order; each is ticked off after `send`. On an exception: stop. Returns the number sent.
- `states()` → dict status → number of jobs (only those that occur, from `queued`, `running`, `done`, `failed`).

@@starter
import hashlib, hmac, json

class Intake:
    def __init__(self, db, secret, clock):
        pass

@@check
import hashlib, hmac, json, sqlite3
t = [1000]; db = sqlite3.connect(":memory:"); I = Intake(db, b"k", lambda: t[0])
def hook(id, doc="d", text="a b", time=None, body=None, key=b"k"):
    time = t[0] if time is None else time; body = json.dumps({"doc": doc, "text": text}).encode() if body is None else body
    return I.receive(id, time, body, hmac.new(key, f"{id}.{time}.".encode() + body, hashlib.sha256).hexdigest())
words = lambda c: len(c["text"].split()); got = []
def boom(c): raise OSError
assert hook("m1") == 202 and hook("m1") == 200 and hook("m2", key=b"x") == 401 and hook("m2", time=699) == 401 and hook("m2", time=1301) == 401 and hook("m2", body=b"{no") == 400 and hook("m2", "e", "one") == 202 and I.receive("m3", 1000, b"{}", "") == 401 and I.states() == {"queued": 2}
def inside(c): assert not db.in_transaction and I.states() == {"running": 1, "queued": 1}; return words(c)
assert I.work("w", inside, 60) == "done" and I.result("d") == 2 and I.result("zz") is None and I.states() == {"done": 1, "queued": 1} and I.relay(got.append) == 1 and got[0]["doc"] == "d" and got[0]["result"] == 2 and I.relay(got.append) == 0
assert I.work("w", boom, 60) == "retry" and I.work("w", words, 60) is None; t[0] += 10; assert I.work("w", boom, 60) == "retry"; t[0] += 19; assert I.work("w", words, 60) is None; t[0] += 1; assert I.work("w", boom, 60) == "failed" and I.states() == {"done": 1, "failed": 1} and I.result("e") is None and I.relay(got.append) == 0
hook("m4", "f", "x y z")
def slow(c): t[0] += 60; assert I.work("fast", words, 60) == "done"; return "late"
assert I.work("slow", slow, 60) == "lost" and I.result("f") == 3; hook("m5", "f", "x"); hook("m6", "g", "x")
def slow_boom(c): t[0] += 60; assert I.work("fast", words, 60) == "done"; raise OSError
assert I.work("slow", slow_boom, 60) == "lost" and I.result("f") == 1
def down(m): raise ConnectionError
assert I.relay(down) == 0 and I.work("w", words, 60) == "done" and I.relay(got.append) == 3 and [(m["doc"], m["result"]) for m in got] == [("d", 2), ("f", 3), ("f", 1), ("g", 1)] and len({m["id"] for m in got}) == 4
class Crash(BaseException): pass
def crash(c): raise Crash
hook("m7", "h")
for _ in range(3):
    try: I.work("w", crash, 60)
    except Crash: pass
    assert I.states()["running"] == 1; t[0] += 60
assert I.work("w", words, 60) is None and I.states() == {"done": 4, "failed": 2}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s17-m02-l01 title="Answers with a budget"
Write a class `Answers(model, budgets)`. `model(question)` is an asynchronous generator that delivers words; each costs one unit. `budgets`: dict user → budget.

- `start(user, key, question, most)` → ID of the answer (synchronous, called while the event loop is running). The same `(user, key)` again → the same ID, without a second answer. If `used + reserved + most > budget` → raise the given `Refused`. Otherwise reserve `most`, and have the answer written in the background, regardless of whether anyone is reading.
- `events(id, after=0)`: asynchronous generator of `(number, kind, content)`: `("delta", word)`, and finally `("end", status)`. Numbers from 1 without gaps. It delivers everything after `after`, then live, and ends after `"end"`. Any number of readers; if one leaves, nothing changes for the answer.
- Status: `"done"`; `"length"` if `most` words have been written and the model wanted to deliver another one (which is discarded); `"failed"` on an exception; `"cancelled"`.
- `await cancel(id)`: ends a running answer; when it returns, the end is recorded. No effect if it has finished.
- At the end, before the event `"end"` can be read: `used` rises by the number of words, and the reservation is released.
- `usage(user)` → `(used, reserved)`.
- `await close()`: like `cancel` for all; afterwards `start` → `Refused`. The generators of the model must be closed in every case.

@@starter
import asyncio

class Refused(Exception):
    pass


class Answers:
    def __init__(self, model, budgets):
        pass

@@check
import asyncio
opened, closed = [], []
async def model(q):
    opened.append(q)
    try:
        for w in q.split():
            await asyncio.sleep(9 if w == "WAIT" else .001)
            if w == "BOOM": raise OSError
            yield w
    finally: closed.append(q)
def refused(f, *a):
    try: f(*a)
    except Refused: return True
async def read(A, i, after=0, stop=None):
    out = []; g = A.events(i, after)
    async for e in g:
        out.append(e)
        if len(out) == stop: break
    await g.aclose(); return out
async def main():
    A = Answers(model, {"ada": 10, "ben": 3}); i = A.start("ada", "k1", "a b c", 5); assert A.start("ada", "k1", "other", 9) == i and A.usage("ada") == (0, 5) and refused(A.start, "ada", "k2", "x", 6) and refused(A.start, "zoe", "k", "x", 1)
    r = await asyncio.gather(read(A, i), read(A, i, 2), read(A, i, 0, 1)); full = [(1, "delta", "a"), (2, "delta", "b"), (3, "delta", "c"), (4, "end", "done")]; assert r == [full, full[2:], full[:1]] and A.usage("ada") == (3, 0) and await read(A, i, 1) == full[1:] and await read(A, i, 4) == [] and A.start("ada", "k1", "a", 1) == i
    j = A.start("ben", "k1", "a b c d", 3); assert j != i and (await read(A, j))[-2:] == [(3, "delta", "c"), (4, "end", "length")] and A.usage("ben") == (3, 0) and refused(A.start, "ben", "k2", "x", 1)
    e = A.start("ada", "k3", "a b", 2); assert (await read(A, e))[-1] == (3, "end", "done"); f = A.start("ada", "k4", "a BOOM", 5); assert await read(A, f) == [(1, "delta", "a"), (2, "end", "failed")] and A.usage("ada") == (6, 0)
    g = A.start("ada", "k5", "a WAIT", 4); assert await read(A, g, 0, 1) == [(1, "delta", "a")]; waiting = asyncio.ensure_future(read(A, g, 1)); await asyncio.sleep(.005); assert A.usage("ada") == (6, 4); await A.cancel(g); assert A.usage("ada") == (7, 0) and await waiting == [(2, "end", "cancelled")]; await A.cancel(g); await A.cancel(i); assert (await read(A, g))[-1] == (2, "end", "cancelled") and (await read(A, i))[-1][2] == "done"
    h = A.start("ada", "k6", "WAIT", 1); n = A.start("ada", "k7", "WAIT x", 1); await A.close(); assert await read(A, h) == [(1, "end", "cancelled")] == await read(A, n) and A.usage("ada") == (7, 0) and refused(A.start, "ada", "k8", "x", 1)
    await asyncio.sleep(0); assert len(asyncio.all_tasks()) == 1, "something is still running"
asyncio.run(main()); assert sorted(opened) == sorted(closed) and {"a b c", "a b c d", "a BOOM", "a WAIT"} <= set(closed), (opened, closed)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s17-m04-l03 title="A list for many customers"
Write a class `Library(db, key)` for `sqlite3` (default settings). A user is a dict `{"id", "tenant"}`.

- `save(id, tenant, owner, public, changed)`: creates or replaces a document (`public`: `True`/`False`, visible to everyone **of the tenant**; `changed`: number).
- `page(user, limit, cursor=None)` → `(ids, next cursor or None)`: documents of the user's tenant that are public or belong to them, newest first (`changed` descending, then `id` descending). The next cursor is `None` if nothing follows.
- The cursor is a text that contains the position, and is signed (HMAC-SHA-256 with `key`), **bound to the user and tenant**: changed, invented or belonging to somebody else → `ValueError`. It continues after the last entry, even if this one has been changed in the meantime or new ones have been added.
- **Cache:** the same call (user, `limit`, cursor) doesn't query the table of documents a second time as long as nothing has been saved in this tenant. After `save` in the tenant, fresh data must be delivered immediately; other tenants keep their cache. If a document moves from one tenant to another by `save`, both are affected.
- `queries`: the number of queries of the table of documents by `page` so far.
- Mistakes in the result of the caller (such as `ids.append`) mustn't damage the cache.

@@starter
class Library:
    def __init__(self, db, key):
        pass

@@check
import sqlite3, random
L = Library(sqlite3.connect(":memory:"), b"secret"); A, B, Z = {"id": "ada", "tenant": "n"}, {"id": "ben", "tenant": "n"}, {"id": "ada", "tenant": "s"}
for i, (te, o, p, c) in enumerate([("n", "ada", True, 5), ("n", "ada", False, 9), ("n", "ben", False, 7), ("n", "ben", True, 5), ("s", "ada", False, 1), ("n", "x' OR 1=1 --", True, 2)], 1): L.save(i, te, o, p, c)
assert L.page(A, 9) == ([2, 4, 1, 6], None) and L.page(B, 9) == ([3, 4, 1, 6], None) and L.page(Z, 9) == ([5], None) and L.page({"id": "x' OR 1=1 --", "tenant": "n"}, 9)[0] == [4, 1, 6] and L.queries == 4
ids, c = L.page(A, 2); assert ids == [2, 4] and isinstance(c, str) and L.page(A, 2, c) == ([1, 6], None) and L.page(A, 4)[1] is None; q = L.queries; r = L.page(A, 2); r[0].append(99); assert L.page(A, 2) == ([2, 4], c) and L.page(A, 2, c)[0] == [1, 6] and L.queries == q
def bad(u, c):
    try: L.page(u, 2, c)
    except ValueError: return True
assert all(bad(A, x) for x in ("", "x", c[:-1], c + "A", "." + c, ("A" if c[0] != "A" else "B") + c[1:], "ü.ü")) and bad(B, c) and bad(Z, c)
L.page(Z, 9); L.save(4, "n", "ben", True, 99); L.save(7, "n", "ada", True, 50); q = L.queries; assert L.page(Z, 9) == ([5], None) and L.queries == q and L.page(A, 2, c) == ([1, 6], None) and L.page(A, 9)[0] == [4, 7, 2, 1, 6] and L.queries == q + 2
L.save(7, "s", "ada", True, 50); assert L.page(A, 9)[0] == [4, 2, 1, 6] and L.page(Z, 9)[0] == [7, 5]; L.save(1, "n", "ada", False, 5); assert L.page(B, 9)[0] == [4, 3, 6]
r = random.Random(2); D = {i: ("t", r.choice("ab"), r.random() < .5, r.randint(1, 9)) for i in range(100, 160)}; [L.save(i, *d) for i, d in D.items()]; want = sorted((i for i, d in D.items() if d[1] == "a" or d[2]), key=lambda i: (-D[i][3], -i)); got, c = [], None
while True:
    ids, c = L.page({"id": "a", "tenant": "t"}, 7, c); got += ids
    if c is None: break
assert got == want
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s17-m03-l01 title="Does the plan hold?"
During a rolling update, the old and the new program run at the same time. Write `check_plan(columns, program, steps)`, which finds mistakes in a plan **before** it's carried out. `columns`: dict column → mandatory (`True`/`False`); at the beginning, all are filled. `program`: `{"reads": set, "writes": set}`.

Steps:
- `("add", c, mandatory)`: new column; it's **not filled** at first.
- `("fill", c)`: fills in the old rows. After that, the column is filled if **every** running program writes it; otherwise it isn't, since new gaps arise at once.
- `("require", c)`: the column becomes mandatory.
- `("drop", c)`.
- `("deploy", new program)`: at first, the old and the new one run at the same time, and then only the new one. A column that's filled loses this property as soon as a program runs that doesn't write it.

After every step (with `deploy`: while **both** are running, and that's enough), check for every running program:
- a column that it reads or writes doesn't exist → `"c missing"`,
- it reads a column that isn't filled → `"c has gaps"`,
- a mandatory column isn't written by it → `"c not written"`.

In addition: `add` as mandatory, or `require`, if the column isn't filled → `"c has gaps"`. `fill`, `require` or `drop` for a column that doesn't exist → `"c missing"`; `add` for one that exists → `"c exists"` (without any other effect in each case).

Return a sorted list of `(number of the step from 0, reason)` without duplicates. After a mistake, continue as if the step had been carried out. The arguments mustn't be changed.

@@starter
def check_plan(columns, program, steps):
    pass

@@check
P = lambda r, w: {"reads": set(r.split()), "writes": set(w.split())}; C = {"id": True, "text": True}; old = P("id text", "id text")
both, new, last = P("id text", "id text parts"), P("id parts", "id text parts"), P("id parts", "id parts"); good = [("add", "parts", False), ("deploy", both), ("fill", "parts"), ("require", "parts"), ("deploy", new)]
assert check_plan(C, old, good) == [] and C == {"id": True, "text": True} and old == P("id text", "id text") and check_plan(C, old, []) == []
assert check_plan(C, old, good + [("deploy", last), ("drop", "text")]) == [(5, "text not written")] and check_plan(C, old, [("add", "parts", True)]) == [(0, "parts has gaps"), (0, "parts not written")]
assert check_plan({"id": True, "text": False}, old, good + [("deploy", last), ("drop", "text")]) == []
between = P("id parts", "id parts text"); C2 = {"id": True, "text": False}; assert check_plan(C2, between, [("add", "parts", False)])[0] == (0, "parts has gaps") and check_plan({**C2, "parts": True}, between, [("deploy", last), ("drop", "text")]) == [] and check_plan({**C2, "parts": True}, between, [("drop", "text")]) == [(0, "text missing")]
assert check_plan(C, old, [("add", "parts", False), ("fill", "parts"), ("deploy", new)]) == [(2, "parts has gaps")] and check_plan(C, old, [("add", "parts", False), ("deploy", both), ("deploy", new)]) == [(2, "parts has gaps")] and check_plan(C, old, [("deploy", both)]) == [(0, "parts missing")]
assert check_plan(C, old, [("fill", "x"), ("require", "y"), ("drop", "z"), ("add", "id", False)]) == [(0, "x missing"), (1, "y missing"), (2, "z missing"), (3, "id exists")] and check_plan(C, old, good[:3] + [("deploy", old), ("deploy", both), ("deploy", new)]) == [(5, "parts has gaps")]
print("✓ Challenge 4 passed")
