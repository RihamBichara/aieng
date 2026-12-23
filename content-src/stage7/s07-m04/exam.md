@@meta
id: s07-m04-exam
title: "Errors, Retries & Rate Limits Exam"

@@section intro
This exam checks whether you can classify failures of LLM calls, retry politely and with an end, handle unknown outcomes, explain how rate limits work, and schedule requests so that you stay below them.

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s07-m04-l01
Which failure should wake up a person at once?

@@options
- A single 503
- A timeout
+ A 401 on every request
- A 429 with `rate_limit_exceeded`
@@explain
The key is invalid. The program can't repair that, and nothing works until somebody acts.

@@quiz x2 type=debug lesson=s07-m04-l01
A client repeats every request that raises an exception. In the log, the same request with a prompt that's too long appears 5 times. What's wrong?

@@options
+ Errors in the request itself must not be repeated
- 5 attempts are too few
- The pauses are too short
- The prompt should be repeated in parts
@@explain
A 400 stays a 400. Shorten the prompt or report the problem.

@@quiz x3 type=mc lesson=s07-m04-l01
Two responses have status 429. How do you tell a rate limit from an empty account?

@@options
- By the time of day
- By the length of the response
- You can't
+ By the error type or code in the body
@@explain
Such as `rate_limit_exceeded` against `insufficient_quota`.

@@quiz x4 type=scenario lesson=s07-m04-l01
A provider's support asks for details of a failed call from yesterday. What do you need?

@@options
- The API key
+ The request ID from your log
- The user's name
- A screenshot of your code
@@explain
Log it for each call, also for successful ones.

@@quiz x5 type=predict lesson=s07-m04-l02
```python
total = sum(min(4, 0.5 * 2 ** n) for n in range(5))
print(total)
```

@@options
- `15.5`
- `7.5`
+ `11.5`
- `20`
@@explain
0.5 + 1 + 2 + 4 + 4. The last pause is capped at 4 (it would be 8).

@@quiz x6 type=mc lesson=s07-m04-l02
What's "full jitter"?

@@options
+ A random pause between 0 and the current maximum
- A pause of exactly the maximum
- A random number of attempts
- A pause that never grows
@@explain
It spreads the returning clients best.

@@quiz x7 type=scenario lesson=s07-m04-l02
A user waits for a chat answer. 3 seconds are left until the deadline, the provider says `retry-after: 10`. What do you do?

@@options
- Wait 10 seconds
- Try again after 3 seconds
- Send five requests at once
+ Give up now, and use another model or an honest message
@@explain
An attempt that can't finish in time is of no use to anybody.

@@quiz x8 type=mc lesson=s07-m04-l02
What does a retry budget prevent?

@@options
- That a single request is repeated
+ That retries multiply the load during an outage
- That a user pays twice
- That the log gets too long
@@explain
Retries are limited to a share of the normal traffic.

@@quiz x9 type=mc lesson=s07-m04-l03
Which of these leaves an unknown outcome?

@@options
- Status 400
- Status 429
+ A connection that breaks after the request was sent
- A name that can't be resolved, before anything was sent
@@explain
The server may have done the work, and only the answer got lost.

@@quiz x10 type=debug lesson=s07-m04-l03
A tool sends an e-mail and creates its idempotency key with `uuid4()` inside the retry loop. Customers get the same mail twice. Why?

@@options
- `uuid4` isn't random enough
- E-mails can't have keys
+ Each attempt gets a new key, so the repetition isn't recognised
- The loop is too short
@@explain
Create the key once, before the loop, and save it.

@@quiz x11 type=predict lesson=s07-m04-l03
```python
state = {"balance": 100, "status": "open"}
for _ in range(2):
    state["balance"] -= 30
    state["status"] = "paid"
print(state["balance"], state["status"])
```

@@options
- `70 paid`
- `40 open`
- `70 open`
+ `40 paid`
@@explain
Setting the status is idempotent. Subtracting isn't.

@@quiz x12 type=scenario lesson=s07-m04-l03
After a crash, the journal says "started: send contract", but not "done". The mail system knows no keys. What's right?

@@options
- Send it again to be safe
- Mark it as done
+ Look in the sent folder, and ask a person if that doesn't settle it
- Delete the entry
@@explain
Don't guess about effects that can't be undone.

@@quiz x13 type=mc lesson=s07-m04-l04
A classification job sends tiny prompts and gets one word back. Which limit will it reach first, typically?

@@options
+ Requests per minute
- Output tokens per minute
- The context window
- Input tokens per minute
@@explain
Several texts per request, or the batch API, help here.

@@quiz x14 type=predict lesson=s07-m04-l04
```python
rpm, tpm, tokens = 600, 90_000, 450
print(min(rpm, tpm // tokens))
```

@@options
- `600`
+ `200`
- `450`
- `90000`
@@explain
90,000 / 450 = 200 per minute. The token limit binds.

@@quiz x15 type=debug lesson=s07-m04-l04
A team creates four API keys in the same project in order to quadruple its rate limit. Nothing changes. Why?

@@options
- The keys need a day to become active
- Four is too few
- Keys must have different names
+ The limits belong to the project or organisation, not to the key
@@explain
All keys draw from the same bucket.

@@quiz x16 type=mc lesson=s07-m04-l04
What do headers such as `x-ratelimit-remaining-tokens` allow you to do?

@@options
- Raise the limit
- Lower the price
+ Slow down before the first 429
- Read the answer sooner
@@explain
They tell you how much is left and when it's refilled.

@@quiz x17 type=predict lesson=s07-m04-l05
```python
import math
per_minute, seconds = 90, 20
print(math.ceil(per_minute / 60 * seconds))
```

@@options
- `2`
+ `30`
- `5`
- `1800`
@@explain
Little's law: 1.5 per second · 20 seconds = 30 requests on the way.

@@quiz x18 type=mc lesson=s07-m04-l05
How does AIMD react to an overload error?

@@options
+ It reduces the parallelism strongly at once, then raises it slowly
- It raises the parallelism
- It stops for good
- It changes the model
@@explain
Additive increase, multiplicative decrease.

@@quiz x19 type=scenario lesson=s07-m04-l05
A nightly report and chat users share one queue. At 9 o'clock, the report is still running, and the chat is slow. What's the best change?

@@options
- Delete the report
- Let the chat retry more often
+ Give the chat a higher priority in the queue
- Double the number of workers above the limit
@@explain
The report has time, and the chat doesn't.

@@quiz x20 type=mc lesson=s07-m04-l05
You limit only the number of parallel requests. When does that fail?

@@options
- When answers get slower
- Never
- When the queue is empty
+ When answers get much faster, so that more requests per minute are sent
@@explain
Parallelism and rate are connected by the duration. If it changes, so does the rate.

@@quiz x21 type=mc lesson=s07-m04-l05
What does a limiter correct after each answer?

@@options
- The number of users
+ The difference between the reserved and the really used tokens
- The temperature
- The price list
@@explain
Only now is the length of the output known.

@@exercise c1 level=challenge lesson=s07-m04-l02 title="The polite client"
Write a class `Client(transport, clock, sleep, rand)` with `post(body, deadline=30.0, attempts=4)`. All times are in seconds. `transport(body, timeout)` returns `(status, headers, data)` (header names in lower case, values are strings) or raises `ConnectionError` or `TimeoutError`.

**Before each attempt:** if the client is blocked until some time T > now (see below), it must wait. If fewer than 1.0 second would remain until the end after that, give up without sending. Otherwise `sleep` once. Then call `transport(body, end − now)`.

**After each response** (of any status): if the headers contain `x-remaining` = `"0"` and `x-reset` (seconds as a number), the client is blocked until now + reset. This is remembered in the **object**, so it also applies to later calls of `post`. A `retry-after` header (seconds) of a 429 or 503 blocks the client in the same way. Several blocks: the latest T counts.

**What to do:**
- status < 400: return `data`;
- 429 with a code in `data["error"]["code"]` that contains `quota` or `credit`, or a status 401, 402 or 403: raise `Stop("account")`, and **every** later `post` raises `Stop("account")` at once without sending;
- 429, 408, 409, all of 500 and more, `ConnectionError`, `TimeoutError`: retry;
- others: raise `Stop("request")`.

**Pause before a retry:** without a `retry-after` in this response, `rand() · min(8, 0.5 · 2ⁿ)` (n = number of the failed attempt from 0); this pause is waited in addition to nothing else: wait until the **later** of now + pause and T. With `retry-after`, only T counts. Always one single `sleep`, and none for 0 seconds.

**Giving up** (attempts used up, or too little time left): raise `Stop("gave up")`. `Stop` has the attributes `reason` and `attempts` (requests sent in this call of `post`).

@@starter
class Stop(Exception):
    def __init__(self, reason, attempts):
        super().__init__(reason)
        self.reason, self.attempts = reason, attempts


class Client:
    def __init__(self, transport, clock, sleep, rand):
        pass

    def post(self, body, deadline=30.0, attempts=4):
        pass
@@check
class World:
    def __init__(s, *steps, took=1.0): s.now, s.steps, s.took, s.sleeps, s.sent = 50.0, list(steps), took, [], []
    def transport(s, body, timeout):
        s.sent.append((round(s.now, 6), round(timeout, 6))); s.now += s.took; x = s.steps.pop(0)
        if isinstance(x, type): raise x()
        return x
    def sleep(s, x): s.sleeps.append(round(x, 6)); s.now += x
    def client(s): return Client(s.transport, lambda: s.now, s.sleep, lambda: 1.0)
def go(c, **k):
    try: return c.post({"q": 1}, **k)
    except Stop as e: return e.reason, e.attempts
ok = (200, {}, "hi")
w = World(ok); assert go(w.client()) == "hi" and w.sent == [(50, 30)] and w.sleeps == []
w = World((503, {}, {}), ConnectionError, TimeoutError, ok); assert go(w.client()) == "hi" and w.sleeps == [.5, 1, 2] and w.sent[-1] == (56.5, 23.5), (w.sleeps, w.sent)
w = World(*[(500, {}, {})] * 9); assert go(w.client()) == ("gave up", 4) and w.sleeps == [.5, 1, 2] and len(w.sent) == 4
w = World((429, {"retry-after": "7"}, {"error": {"code": "rate_limit_exceeded"}}), ok); assert go(w.client()) == "hi" and w.sleeps == [7]
w = World((429, {"retry-after": "28.5"}, {}), ok); c = w.client(); assert go(c) == ("gave up", 1) and w.sleeps == [], "0.5 s would remain"
assert go(c) == "hi" and w.sleeps == [28.5], "the block is remembered for the next call"
w = World((200, {"x-remaining": "0", "x-reset": "4"}, "a"), ok, ok); c = w.client(); assert go(c) == "a" and w.sleeps == [] and go(c) == "hi" and w.sleeps == [4] and go(c) == "hi" and w.sleeps == [4]
w = World((200, {"x-remaining": "3", "x-reset": "40"}, "a"), ok); c = w.client(); go(c); assert go(c) == "hi" and w.sleeps == []
w = World((500, {"x-remaining": "0", "x-reset": "0.2"}, {}), (500, {"x-remaining": "0", "x-reset": "6"}, {}), ok); assert go(w.client()) == "hi" and w.sleeps == [.5, 6], w.sleeps
w = World((200, {"x-remaining": "0", "x-reset": "40"}, "a"), ok); c = w.client(); go(c); assert go(c) == ("gave up", 0) and len(w.sent) == 1 and w.sleeps == []
w = World((429, {}, {"error": {"code": "insufficient_quota"}}), ok); c = w.client(); assert go(c) == ("account", 1) and go(c) == ("account", 0) and len(w.sent) == 1
w = World((403, {}, None), ok); assert go(w.client()) == ("account", 1)
w = World((400, {}, {}), ok); c = w.client(); assert go(c) == ("request", 1) and go(c) == "hi"
w = World((429, {}, None), ok); assert go(w.client()) == "hi", "the body can be missing"
w = World((503, {"retry-after": "0"}, {}), ok); assert go(w.client()) == "hi" and w.sleeps == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m04-l03 title="A queue that loses nothing"
Build a small message queue with "at least once" delivery and a consumer that makes "exactly one effect" out of it.

`Queue(clock, lease=30, max_tries=3)`:

- `put(id, body)`: adds a message. If the ID was ever used before, do nothing and return `False`, otherwise `True`.
- `get()`: returns `(id, body, receipt)` of the first available message in the order of `put`, or `None`. The message then belongs to this worker for `lease` seconds, and is invisible to others. `receipt` is a new number at each delivery (1, 2, 3, … over the whole queue). If the lease expires (now ≥ time of delivery + lease) without `ack`, the message is available again, at its old position. A message that has already been delivered `max_tries` times isn't delivered again after that; it moves to `dead` (a list of IDs) as soon as `get` comes across it.
- `ack(id, receipt)`: finished: remove it, return `True`. If the receipt isn't the **latest** of this message, or its lease has expired, or the message is gone: return `False` and change nothing.
- `nack(id, receipt, delay=0)`: give it back; it's available again after `delay` seconds. Same rules for the return value.

`consume(queue, handler, results)` handles **one** message: `results` is a dict that survives crashes. Get a message; return `"empty"` if there's none. If its ID is in `results`, don't call the handler, just `ack` → `"duplicate"`. Otherwise call `handler(body)`: with a result, store it in `results` and **then** `ack` → `"done"`; for a `ValueError` (the message is broken), store `{"error": text of the exception}` and `ack` → `"broken"`; for a `ConnectionError`, `nack` with a delay of 5 · 2^(tries − 1) seconds, where `tries` is the number of deliveries of this message so far → `"later"`. Other exceptions pass through (a crash). `queue.tries(id)` returns the number of deliveries.

@@starter
class Queue:
    def __init__(self, clock, lease=30, max_tries=3):
        self.dead = []

    def put(self, id, body):
        pass

    def get(self):
        pass

    def ack(self, id, receipt):
        pass

    def nack(self, id, receipt, delay=0):
        pass

    def tries(self, id):
        pass


def consume(queue, handler, results):
    pass
@@check
now = [0]
Q = lambda **k: Queue(lambda: now[0], **k)
q = Q(); assert q.get() is None and q.put("a", 1) and q.put("b", 2) and not q.put("a", 9) and q.get() == ("a", 1, 1) and q.get() == ("b", 2, 2) and q.get() is None
now[0] = 29; assert q.get() is None; now[0] = 30; assert q.get() == ("a", 1, 3) and not q.ack("a", 1), "the old receipt is worthless"
assert not q.ack("b", 2), "the lease has expired"
assert q.ack("a", 3) and not q.ack("a", 3) and not q.put("a", 1) and q.get() == ("b", 2, 4) and q.tries("b") == 2
assert q.nack("b", 4, delay=10) and not q.nack("b", 4) and q.get() is None; now[0] = 40; assert q.get() == ("b", 2, 5); now[0] = 70; q.put("c", 3); assert q.dead == [] and q.get() == ("c", 3, 6) and q.dead == ["b"] and not q.ack("b", 5) and not q.ack("zz", 1)
now[0] = 0; q = Q(max_tries=9); q.put("a", 1); q.put("b", 2); r = q.get()[2]; q.nack("a", r); assert q.get()[0] == "a", "it keeps its position"
log, res = [], {}
def h(body):
    log.append(body)
    if body == "bad": raise ValueError("no name")
    if body == "net" and log.count("net") < 3: raise ConnectionError
    if body == "crash" and log.count("crash") < 2: raise RuntimeError
    return body.upper()
q = Q(); assert consume(q, h, res) == "empty"; q.put("1", "hi"); q.put("2", "bad"); q.put("3", "net"); assert [consume(q, h, res) for _ in range(4)] == ["done", "broken", "later", "empty"] and res == {"1": "HI", "2": {"error": "no name"}}, res
now[0] = 5; assert consume(q, h, res) == "later"; now[0] = 14; assert consume(q, h, res) == "empty"; now[0] = 15; assert consume(q, h, res) == "done" and res["3"] == "NET"
q.put("4", "crash")
try: consume(q, h, res); raise AssertionError("must pass through")
except RuntimeError: pass
assert consume(q, h, res) == "empty"; now[0] = 45; assert consume(q, h, res) == "done"
class Lossy(dict):
    crash = True
    def __setitem__(s, k, v):
        super().__setitem__(k, v)
        if s.crash: s.crash = False; raise RuntimeError
L = Lossy(); q = Q(); q.put("5", "x"); n = len(log)
try: consume(q, h, L)
except RuntimeError: pass
now[0] += 30; assert consume(q, h, L) == "duplicate" and len(log) == n + 1 and consume(q, h, L) == "empty", "the effect happened once"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m04-l05 title="Finding the speed"
Write a class `Adaptive(clock, start=4, low=1, high=64, factor=0.5)` that controls the number of parallel requests.

- `try_start(user)`: returns a ticket (any object that isn't `None`) if the user may send now, otherwise `None`. Conditions: the number of requests on the way is below `int(limit)`; **and** the user is below their fair share: `max(1, int(limit) // number of active users)`, where active users are those with requests on the way, plus this user; **and** no pause is active (see below).
- `finish(ticket, ok, pause=0)`: the request has ended. A ticket that was already finished raises `ValueError`.
  - `ok=True`: if the limit was **used** while this request was on the way (at its own start or at a later start of another request, the number of requests on the way reached `int(limit)`), raise the limit by `1 / limit` (so by about 1 after a whole round), at most to `high`. If the limit wasn't used, leave it: success says nothing about a limit that you don't reach.
  - `ok=False` (429 or overload): multiply the limit by `factor`, at least to `low`. But only **once per round**: if the request was started **before** the last reduction (start time < time of the last reduction, or equal), don't reduce again, since it still belongs to the old speed. `pause` > 0: until now + pause, nobody may start (the latest end counts). The pause applies in any case.
- `limit` is an attribute (float), `running` the number of requests on the way.

Then write `drive(controller, clock, server, seconds)`: a simulation of a program that always has work. `clock` is a list with one number (the current time). `server(n)` returns `True` if the server can bear `n` requests at the same time. Each step takes 1 second: start as many requests of the user `"u"` as possible; look at `n = controller.running`; add 1 to the time; finish all of them in the order of their start with `ok = server(n)`. Return the list of `n` for each step.

@@starter
class Adaptive:
    def __init__(self, clock, start=4, low=1, high=64, factor=0.5):
        pass

    def try_start(self, user):
        pass

    def finish(self, ticket, ok, pause=0):
        pass


def drive(controller, clock, server, seconds):
    pass
@@check
import math
now = [0.0]
new = lambda **k: Adaptive(lambda: now[0], **k)
c = new(); t = [c.try_start("a") for _ in range(5)]; assert t[4] is None and None not in t[:4] and c.running == 4 and c.limit == 4
c.finish(t[0], True); assert c.running == 3 and math.isclose(c.limit, 4.25), "a later start reached the limit"
c.finish(t[3], True); L = 4.25 + 1 / 4.25; assert math.isclose(c.limit, L)
z = new(); y = [z.try_start("a") for _ in range(2)]; [z.finish(x, True) for x in y]; assert z.limit == 4 and z.running == 0, "a limit that isn't reached stays"
try: c.finish(t[3], True); raise AssertionError("must raise ValueError")
except ValueError: assert c.running == 2
now[0] = 1; c.finish(t[1], False); assert math.isclose(c.limit, L / 2); c.finish(t[2], False); assert math.isclose(c.limit, L / 2), "once per round"
a, b = c.try_start("a"), c.try_start("a"); assert b is not None and c.try_start("a") is None; c.finish(a, False); assert math.isclose(c.limit, L / 2), "started at the same time as the reduction"
now[0] = 2; d = c.try_start("a"); assert d is not None; now[0] = 3; c.finish(d, False); assert math.isclose(c.limit, L / 4); c.finish(b, False)
now[0] = 4; e = c.try_start("a"); now[0] = 5; c.finish(e, False, pause=10); assert c.limit == 1 and c.try_start("a") is None; now[0] = 14.9; assert c.try_start("a") is None; now[0] = 15; assert c.try_start("a") is not None
now[0] = 0; c = new(start=6); A = [c.try_start("a") for _ in range(6)]; assert None not in A and c.try_start("b") is None; [c.finish(x, True) for x in A[:4]]; assert c.try_start("b") is not None and c.try_start("a") is not None and c.try_start("a") is None and c.try_start("b") is not None and c.try_start("b") is not None and c.try_start("b") is None, "3 each"
c = new(start=2); xs = [c.try_start(u) for u in "abc"]; assert xs[2] is None and None not in xs[:2]
now[0] = 0; c = new(start=1, high=3); r = drive(c, now, lambda n: True, 12); assert r[0] == 1 and r[-1] == 3 and c.limit == 3 and sorted(r) == r and now[0] == 12, r
now[0] = 0; c = new(start=1); r = drive(c, now, lambda n: n <= (20 if now[0] <= 100 else 8), 200); assert max(r) <= 21 and 12 < sum(r[50:100]) / 50 < 20 and max(r[110:]) <= 9 and sum(r[120:]) / 80 > 4.5 and min(r) >= 1, r
print("✓ Challenge 3 passed")
