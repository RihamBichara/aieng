@@meta
id: s17-m03-exam
title: "Data, Jobs, Messages Exam"

@@section intro
This exam checks whether you can store conversations so that they survive changes and simultaneous access, move work into the background without losing it, and pass changes on to other systems reliably.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 130 minutes.

@@quiz x1 type=scenario lesson=s17-m03-l01
A user edits an earlier question and gets a new answer. The old continuation should still be available. How do you store it?

@@options
- Overwrite the old question
- Copy the whole conversation
+ Each message points to its predecessor, so the conversation becomes a tree
- Store all versions as one text
@@explain
What's displayed is a path from a leaf to the root.

@@quiz x2 type=mc lesson=s17-m03-l01
During an update, the old and the new program version run at the same time. When may you delete a column?

@@options
+ When no running version reads or writes it any more
- When the new version no longer needs it
- When the table is empty
- At night
@@explain
The old version would otherwise fail with every request that touches the column.

@@quiz x3 type=debug lesson=s17-m03-l01
A new index is to be created on a large table. With `CREATE INDEX`, nobody can write any more for minutes. What would have been better?

@@options
- A smaller index
- Creating it twice
- Switching off the constraints
+ `CREATE INDEX CONCURRENTLY`
@@explain
It takes longer, but others can go on writing in the meantime.

@@quiz x4 type=predict lesson=s17-m03-l02
```python
per_second, held_before, held_after = 50, 8, 0.02
result = (per_second * held_before, per_second * held_after)
print(result)
```

@@options
- `(6.25, 2500.0)`
+ `(400, 1.0)`
- `(400, 100.0)`
- `(58, 50.02)`
@@explain
Little's law: rate times holding time. Whoever returns the connection during the model call needs one instead of 400.

@@quiz x5 type=mc lesson=s17-m03-l02
You run 10 processes with a pool of up to 15 each. PostgreSQL allows 100 connections. What can happen?

@@options
- Nothing, since each pool is smaller than 100
- The pools share the connections among themselves
+ Under load, the database refuses new connections
- PostgreSQL raises the limit
@@explain
All pools have to be added up: 150 are possible.

@@quiz x6 type=scenario lesson=s17-m03-l02
A page with 30 conversations sends 31 queries. Each takes 1 ms, the network 5 ms per trip. What helps most?

@@options
- Speeding up each query
- A larger pool
- More memory for the database
+ Loading the last messages for all 30 with one query
@@explain
The trips cost most of the time, not the queries.

@@quiz x7 type=debug lesson=s17-m03-l03
```python
row = db.execute("SELECT used FROM budgets WHERE customer = 7").fetchone()
if row[0] + cost <= limit:
    db.execute("UPDATE budgets SET used = ? WHERE customer = 7", (row[0] + cost,))
```
Under load, customers exceed their budget. Why?

@@options
+ Two requests read the same value and overwrite each other
- `fetchone` returns an old copy from the cache
- The `UPDATE` needs an index
- The limit is compared the wrong way round
@@explain
A single `UPDATE … SET used = used + ? WHERE … AND used + ? <= limit` checks and changes at once.

@@quiz x8 type=mc lesson=s17-m03-l03
What do you have to take into account with `SERIALIZABLE`?

@@options
- Transactions wait for minutes
- Only one user can read
+ A transaction can be aborted, and then has to be repeated completely
- `UPDATE` is no longer permitted
@@explain
That's why there must be no side effects inside, such as emails.

@@quiz x9 type=predict lesson=s17-m03-l03
```python
budget, used, reserved = 1000, 600, {}
def reserve(r, n):
    ok = used + sum(reserved.values()) + n <= budget
    if ok: reserved[r] = n
    return ok
first = reserve("a", 300), reserve("b", 300)
used += 120; reserved.pop("a")
result = (first, reserve("b", 300))
print(result)
```

@@options
- `((True, True), True)`
- `((True, False), True)`
- `((False, True), False)`
+ `((True, False), False)`
@@explain
Reserved were 300, used only 120. Afterwards, 720 are used, and 300 more would be 1020.

@@quiz x10 type=mc lesson=s17-m03-l04
What's a heartbeat for in a worker?

@@options
- It measures the load of the computer
+ It extends the lease, so that no one else takes over the job
- It starts the next job
- It wakes the database
@@explain
If it stops, the lease expires, and the job becomes free again.

@@quiz x11 type=scenario lesson=s17-m03-l04
A report takes four minutes to create. What does the service answer to the request?

@@options
- Nothing until the report is finished
- 200 with an empty report
- 503 with `Retry-After`
+ 202 with an ID with which the state can be queried
@@explain
The job is saved, and the customer can close the browser.

@@quiz x12 type=debug lesson=s17-m03-l04
A slow worker finishes a job whose lease expired long ago, and overwrites the result of its successor. What's missing in the `UPDATE`?

@@options
+ The condition that worker and attempt number still match
- `ORDER BY id`
- A higher priority
- `SKIP LOCKED`
@@explain
Zero changed rows then mean: the job no longer belongs to me.

@@quiz x13 type=mc lesson=s17-m03-l05
Which error should not be repeated?

@@options
- Connection interrupted
- 503 from the provider
+ The file has a format that isn't supported
- 429 with `Retry-After`
@@explain
The file is the same at every attempt.

@@quiz x14 type=predict lesson=s17-m03-l05
```python
base, cap = 5, 60
waits = [min(cap, base * 2 ** (a - 1)) for a in (1, 3, 5)]
print(waits)
```

@@options
- `[5, 15, 25]`
+ `[5, 20, 60]`
- `[10, 40, 60]`
- `[5, 20, 80]`
@@explain
5, 5·4 and 5·16 = 80, which the cap reduces to 60.

@@quiz x15 type=scenario lesson=s17-m03-l05
An evaluation consists of 1,000 parts. Some report twice. How do you find out that all are finished?

@@options
- Count all reports up to 1,000
- Wait for an hour
- Let the last part start the conclusion, by its number
+ Reduce the counter only when a part changes from open to finished, in the same transaction
@@explain
Then a duplicate has no effect, and exactly one part reaches zero.

@@quiz x16 type=mc lesson=s17-m03-l06
What decides on the order of messages in Kafka?

@@options
+ The partition: order exists only within one
- The topic: everything in it is in order
- The consumer group
- The time at which they're read
@@explain
That's why things that belong together get the same key.

@@quiz x17 type=scenario lesson=s17-m03-l06
Three teams want to process each "document changed" independently, one of them also the events of last month. What do you choose?

@@options
- A queue shared by all three
- Direct calls to all three
+ A log with one group per team
- One job per document
@@explain
Each group has its own bookmark, and the log still holds the old events.

@@quiz x18 type=debug lesson=s17-m03-l06
With RabbitMQ, messages that fail repeatedly disappear after a while. The queue is a quorum queue with default settings. Why?

@@options
- They expire after an hour
- RabbitMQ has restarted
- The prefetch is too small
+ The delivery limit has been reached, and there's no dead-letter exchange
@@explain
With a dead-letter exchange, they'd be kept in a separate queue for inspection.

@@quiz x19 type=mc lesson=s17-m03-l07
What does an outbox guarantee?

@@options
- Each message arrives exactly once
+ Each committed change is sent at least once
- Messages always arrive in the right order
- The receiver is always reachable
@@explain
Duplicates are possible. The receiver recognises them by the ID.

@@quiz x20 type=predict lesson=s17-m03-l07
```python
inbox, words = set(), 0
for mid, n in (("m1", 4), ("m2", 3), ("m1", 4), ("m3", 1), ("m2", 3)):
    if mid in inbox: continue
    inbox.add(mid); words += n
print(words, len(inbox))
```

@@options
- `15 3`
- `15 5`
+ `8 3`
- `8 5`
@@explain
m1 and m2 only count once: 4 + 3 + 1.

@@quiz x21 type=scenario lesson=s17-m03-l07
A process creates an account, sets up storage and orders a licence. The licence order fails for good. What now?

@@options
- `ROLLBACK` in all three systems
- Leave everything as it is
- Repeat the licence order forever
+ Undo the storage, then the account, with compensating actions
@@explain
In reverse order, repeatable, and with the state in the database.

@@exercise c1 level=challenge lesson=s17-m03-l05 title="Jobs that depend on each other"
Read in, split, embed, index: some steps need the results of others. Write a class `Plan(max_attempts, base)`:

- `add(job, needs=())`: `needs` are jobs that must be done first. All must have been added already, otherwise `ValueError`; the same goes for a `job` that exists already. If one of them is already `failed` or `skipped`, the new job is `skipped` straight away.
- `claim(now)` → name of a job, or `None`. Eligible are `waiting` jobs whose prerequisites are all `done`, and whose earliest time has come (`≤ now`). The one that was added first goes first. It becomes `running`, and the attempt counts.
- `done(job)`; `failed(job, now)`: only for `running` ones, otherwise `ValueError`.
- After failing: if attempts are left, `waiting` again, earliest at `now + base · 2^(attempt − 1)`. Otherwise `failed`, and everything that depends on it directly or indirectly becomes `skipped`.
- `retry(job)`: a `failed` job gets a new life: `waiting`, attempts 0, at once. Everything that was skipped because of it becomes `waiting` again, unless another of its (direct or indirect) prerequisites is still `failed`. Not `failed` → `ValueError`.
- `status()` → dict job → status.

@@starter
class Plan:
    def __init__(self, max_attempts, base):
        pass

@@check
def bad(f, *a):
    try: f(*a)
    except ValueError: return True
p = Plan(2, 10); p.add("read"); p.add("split", ["read"]); p.add("embed", ["split"]); p.add("stats", ["read"]); p.add("index", ["embed", "stats"]); p.add("mail")
assert bad(p.add, "read") and bad(p.add, "x", ["nope"]) and "x" not in p.status() and p.claim(0) == "read" and p.claim(0) == "mail" and p.claim(0) is None and bad(p.done, "split") and bad(p.failed, "split", 0)
p.failed("read", 5); assert p.status()["read"] == "waiting" and p.claim(14) is None and p.claim(15) == "read"; p.done("read"); p.done("mail"); assert bad(p.done, "read") and p.claim(15) == "split" and p.claim(15) == "stats"
p.failed("stats", 20); p.failed("split", 20); assert p.claim(29) is None and p.claim(30) == "split" and p.claim(30) == "stats"; p.failed("split", 40)
assert p.status() == {"read": "done", "split": "failed", "embed": "skipped", "stats": "running", "index": "skipped", "mail": "done"}; p.failed("stats", 40); p.add("late", ["index"]); assert p.status()["late"] == "skipped" and p.claim(999) is None
assert bad(p.retry, "embed") and bad(p.retry, "read"); p.retry("split"); s = p.status(); assert s["split"] == "waiting" and s["embed"] == "waiting" and s["index"] == "skipped" and s["late"] == "skipped", s
p.retry("stats"); assert set(p.status().values()) == {"done", "waiting"} and p.claim(0) == "split"; p.failed("split", 50); assert p.claim(50) == "stats" and p.claim(59) is None and p.claim(60) == "split"; p.done("split"); p.done("stats")
order = []
while True:
    j = p.claim(99)
    if j is None: break
    order.append(j); p.done(j)
assert order == ["embed", "index", "late"] and set(p.status().values()) == {"done"}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s17-m03-l07 title="A saga that survives a crash"
Write `run_saga(log, steps)`. `steps` is a list of `(name, do, undo)`. `do(key)` and `undo(key)` change other systems; the `key` makes repetitions harmless there. `log` is a list that survives a crash; you may only append to it (texts of your choice).

- The key is `"NAME"` for `do`, and `"undo-NAME"` for `undo`, the same for each attempt.
- Execute `do` in order. A step that according to the log has been completed isn't executed again.
- If `do` raises `Refused`: undo all completed steps in reverse order (not the refused one), then return `"undone"`.
- Any other exception (such as a crash or a failed `undo`) is passed on. After that, `run_saga` is called again with the same `log` and has to continue in the right place: forwards if it was going forwards, **backwards** if it was undoing. An `undo` that has been completed isn't executed again.
- All done → `"done"`. If the saga has finished already, another call returns the same result without calling anything.

After a crash between `do` and the entry in the log, `do` runs again with the same key. That's permitted.

@@starter
class Refused(Exception):
    pass


def run_saga(log, steps):
    pass

@@check
class Crash(BaseException): pass
def world(plan):
    calls = []
    def make(key):
        def f(k):
            assert k == key, k; calls.append(k); what = plan.get(k, [])
            if what:
                e = what.pop(0)
                if e: raise e
        return f
    return calls, [(n, make(n), make("undo-" + n)) for n in ("room", "ticket", "mail")]
def until_finished(log, steps, most=9):
    for _ in range(most):
        try: return run_saga(log, steps)
        except (Crash, OSError): continue
    raise AssertionError("never finishes")
calls, steps = world({}); log = []; assert run_saga(log, steps) == "done" and calls == ["room", "ticket", "mail"] and run_saga(log, steps) == "done" and len(calls) == 3
calls, steps = world({"mail": [Refused()]}); log = []; assert run_saga(log, steps) == "undone" and calls == ["room", "ticket", "mail", "undo-ticket", "undo-room"] and run_saga(log, steps) == "undone" and len(calls) == 5
calls, steps = world({"ticket": [Crash(), OSError()]}); log = []; assert until_finished(log, steps) == "done" and calls == ["room", "ticket", "ticket", "ticket", "mail"]
calls, steps = world({"mail": [Refused()], "undo-ticket": [OSError()], "undo-room": [Crash()]}); log = []; assert until_finished(log, steps) == "undone" and calls == ["room", "ticket", "mail", "undo-ticket", "undo-ticket", "undo-room", "undo-room"], calls
calls, steps = world({"room": [Refused()]}); log = []; assert run_saga(log, steps) == "undone" and calls == ["room"] and run_saga(log, steps) == "undone" and calls == ["room"]
class Weak(list):
    left = 2
    def append(self, x):
        if Weak.left == 0: Weak.left = 99; raise Crash
        Weak.left -= 1; list.append(self, x)
calls, steps = world({}); assert until_finished(Weak(), steps) == "done" and set(calls) == {"room", "ticket", "mail"} and len(calls) <= 4
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s17-m03-l06 title="Working in parallel within a partition"
A consumer reads one partition, but wants to process several messages at once, without losing any after a crash. Write a class `Parallel(start, most)`. `start` is the next offset, `most` the maximum number of messages being worked on.

- `offer(offset, key)`: the next message has been read. Offsets come without gaps from `start`, otherwise `ValueError`.
- `take()` → offset, or `None`. The smallest offset not yet started, whose key isn't being worked on at present, and which has no earlier unfinished message with the same key (`None` as a key means: no order necessary). At most `most` at once.
- `done(offset)` → the offset up to which it may now be saved (the **next** one to be read after a crash): everything before it is finished. Only for messages being worked on, otherwise `ValueError`.
- `failed(offset)`: it goes back, and can be taken again at once.
- `crash()` → offset at which a new consumer must begin.
- `unfinished()` → number of messages offered but not finished.

@@starter
class Parallel:
    def __init__(self, start, most):
        pass

@@check
def bad(f, *a):
    try: f(*a)
    except ValueError: return True
p = Parallel(10, 3)
for o, k in zip(range(10, 17), ["a", "b", "a", None, None, "b", "c"]): p.offer(o, k)
assert bad(p.offer, 18, "x") and bad(p.offer, 16, "x") and [p.take() for _ in range(4)] == [10, 11, 13, None] and p.unfinished() == 7 and p.crash() == 10
assert p.done(11) == 10 and p.take() == 14 and p.done(13) == 10 and p.take() == 15 and p.take() is None and bad(p.done, 12) and bad(p.done, 11) and bad(p.failed, 16)
assert p.done(10) == 12 and p.take() == 12 and p.done(14) == 12 and p.crash() == 12; p.failed(12); assert p.take() == 12 and p.take() == 16 and p.take() is None and p.done(12) == 15 and p.done(16) == 15 and p.done(15) == 17 and p.crash() == 17 and p.unfinished() == 0 and p.take() is None
p.offer(17, "a"); p.offer(18, "a"); assert p.take() == 17 and p.take() is None; p.failed(17); assert p.take() == 17 and p.done(17) == 18 and p.take() == 18 and p.crash() == 18
q = Parallel(0, 2); q.offer(0, "k"); q.offer(1, "k"); q.offer(2, "z"); assert q.take() == 0; q.failed(0); assert q.take() == 0 and q.take() == 2 and q.done(2) == 0 and q.done(0) == 1 and q.take() == 1 and q.done(1) == 3
print("✓ Challenge 3 passed")
