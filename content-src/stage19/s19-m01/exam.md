@@meta
id: s19-m01-exam
title: "Renting Computers and Storage Exam"

@@section intro
This exam checks whether you can store data safely in S3, decide who may do what, choose and buy machines sensibly, and write functions that survive repeated events.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s19-m01-l01
How do you "rename" 5,000 objects with the prefix `tmp/` to `final/` in S3?

@@options
- With one atomic request
+ By copying and deleting each one; readers see all the states in between
- By renaming the folder
- It happens automatically after a day
@@explain
That's why a pointer replaces the renaming.

@@quiz x2 type=predict lesson=s19-m01-l01
```python
keys = ["m/1/a", "m/1/b", "m/12/a", "n"]
print(sorted({k[len("m/"):].split("/")[0] for k in keys if k.startswith("m/")}))
```

@@options
- `['1/a', '1/b', '12/a']`
- `['1', '1', '12']`
- `['1', '12', 'n']`
+ `['1', '12']`
@@explain
This is how a "folder view" arises: the part up to the next slash, each only once.

@@quiz x3 type=debug lesson=s19-m01-l01
A program writes with `If-None-Match: *` to create a lock object. It gets a 412. What does that mean?

@@options
- The network failed
- Its rights are missing
+ The object already exists, so somebody else has the lock
- The object is too large
@@explain
Missing rights would be a 403.

@@quiz x4 type=scenario lesson=s19-m01-l01
A checkpoint consists of 64 files. A crash during the upload mustn't confuse the readers. Which order is right?

@@options
+ Files under new keys, manifest, pointer
- Pointer, manifest, files
- Manifest, pointer, files
- Delete the old files, then upload the new ones
@@explain
Until the pointer moves, nobody knows about the new files.

@@quiz x5 type=mc lesson=s19-m01-l02
Nothing in the policies matches a request. What happens?

@@options
- It's allowed and logged
- The owner is asked
- It depends on the region
+ It's denied
@@explain
Closed unless something opens it.

@@quiz x6 type=predict lesson=s19-m01-l02
```python
gb, stored, minimum = 100, 6, 30          # GB, days stored, minimum days
print(gb * stored / 30 * .024, gb * max(stored, minimum) / 30 * .012)
```

@@options
- `0.48 0.24`
+ `0.48 1.2`
- `2.4 1.2`
- `0.24 0.48`
@@explain
The class at half the price costs two and a half times as much for data that live only six days.

@@quiz x7 type=scenario lesson=s19-m01-l02
A presigned address for a confidential report was sent by e-mail and forwarded. Who can open the report?

@@options
- Only the first recipient
- Only people with an AWS account
+ Everyone who has the address, until it ends
- Nobody, forwarding makes it invalid
@@explain
The address is the permission. Keep it short-lived.

@@quiz x8 type=mc lesson=s19-m01-l02
The bill for a bucket with versioning grows, although the number of visible objects stays the same. Where do you look first?

@@options
+ At old versions and unfinished uploads, for which there's no lifecycle rule
- At the number of buckets
- At the encryption
- At the region's name
@@explain
Both are missing from an ordinary listing.

@@quiz x9 type=mc lesson=s19-m01-l03
A service is limited by memory and uses 10% of its CPU on an `m` machine. Which family do you try?

@@options
- `c`
- `t`
- `g`
+ `r`
@@explain
More memory per CPU, so less that's idle.

@@quiz x10 type=debug lesson=s19-m01-l03
A machine has been "stopped" for three months and still appears on the bill. Why?

@@options
- Stopped machines cost the full price
+ Its EBS volumes still exist and are billed
- The bill is always three months late
- Its security group costs money
@@explain
Take a snapshot if necessary, then terminate.

@@quiz x11 type=scenario lesson=s19-m01-l03
Load: 6 machines all the time, on working days up to 20 for four hours. What do you buy?

@@options
- 20 by contract
- 13 by contract, the average
+ About 6 by contract, the rest on demand or spot
- Nothing by contract, since the load varies
@@explain
The 7th to 20th machine runs about 20 hours of 168. No contract pays off for that.

@@quiz x12 type=mc lesson=s19-m01-l04
What's the only safe assumption about an interruption of a spot machine?

@@options
- It's announced two minutes before
- It comes only at night
- It's announced by e-mail
+ It can happen at any time, even without a notice
@@explain
The notice is sent as well as possible, not guaranteed.

@@quiz x13 type=predict lesson=s19-m01-l04
```python
want, share, pools = 10, .3, 3
from math import ceil
print(min(want, ceil(share * want) * pools))      # spot machines you can place
```

@@options
+ `9`
- `10`
- `3`
- `12`
@@explain
At most three per pool, times three pools. The tenth runs on demand, or you need a fourth pool.

@@quiz x14 type=scenario lesson=s19-m01-l04
40 workers on spot embed texts. All of them are `g5.xlarge` in one zone. On Tuesday they all vanished at once, and nothing ran for five hours. What do you change first?

@@options
- Write longer jobs
- Save the model in the image
+ Allow several types and all zones
- Switch the notice off
@@explain
One pool, one fate.

@@quiz x15 type=mc lesson=s19-m01-l05
What does provisioned concurrency buy?

@@options
- A GPU
+ Environments that are already warm, for a constant price
- Unlimited calls
- A longer duration
@@explain
And with it, the advantage "costs nothing when idle" is gone.

@@quiz x16 type=predict lesson=s19-m01-l05
```python
calls, seconds, gb = 1_000_000, 2, 0.5
print(calls * seconds * gb, "GB-seconds")
```

@@options
- `2000000.0 GB-seconds`
- `500000.0 GB-seconds`
- `4000000.0 GB-seconds`
+ `1000000.0 GB-seconds`
@@explain
Duration times memory. What the function does during that time plays no role.

@@quiz x17 type=debug lesson=s19-m01-l05
```python
messages = []
def handler(event, context):
    messages.append(event["text"])
    return ask_model(messages)
```
Users report answers that refer to other people's questions. Why?

@@options
+ `messages` survives between calls, as the environment is reused
- The model has a memory
- Two users have the same number
- Lambda mixes up the answers
@@explain
Whatever belongs to a request must be created inside the handler.

@@quiz x18 type=scenario lesson=s19-m01-l05
Chat with a language model: 100 questions per second, 12 seconds each. How many classic environments are needed at once, and what does it suggest?

@@options
- 100, no problem
- 12, very cheap
+ 1,200, more than the default limit; an asynchronous container service is a better fit
- 8, one per second
@@explain
All of them do nothing but wait, and all of them are paid for.

@@quiz x19 type=mc lesson=s19-m01-l06
What makes the handler "in/7.pdf → text/7.txt" safe against repeated events?

@@options
- It's fast
+ The result has a name derived from the input; a second run writes the same thing again
- S3 never repeats events
- It uses a queue
@@explain
The simplest form of idempotency.

@@quiz x20 type=debug lesson=s19-m01-l06
The handler stores "done" first and then sends the e-mail. After a crash in between, a customer never got theirs. What was wrong?

@@options
- The queue lost the message
- The visibility timeout was too long
- The key was the message number
+ "Done" was recorded before the work; the repetition believed it
@@explain
First "in progress, until …", then work, then "done". For an e-mail, a small risk of sending it twice remains.

@@quiz x21 type=scenario lesson=s19-m01-l06
One faulty message in a batch has been making the other nine run again for hours. Which two settings are missing?

@@options
- More memory and a longer duration
- FIFO and encryption
+ Reporting partial failures, and a dead-letter queue with a maximum number of attempts
- Provisioned concurrency and a role
@@explain
The first protects the nine, the second takes the tenth out of circulation.

@@exercise c1 level=challenge lesson=s19-m01-l01 title="A lock made of one object"
Several programs share a `store` with `get(key)` → `(body, etag)` (or `KeyError`) and `put(key, body, if_match=None, if_none_match=None)` → etag (or `PermissionError` if the condition isn't met). Bodies are bytes.

Write a class `Lock(store, key, clock, ttl)`:

- The object contains JSON: `{"owner", "token", "until"}`.
- `acquire(who)` → a **token** (whole number) or `None`. Free means: there's no object, or `until <= clock()`. The first token is 1, each later one is larger by 1 than the one in the object, also after a release. Exactly one attempt to write; if the condition fails, somebody else was faster: `None`. Whoever holds the lock and calls `acquire` again also gets `None`.
- `renew(who, token)` → `True` if the object still contains exactly this owner and token **and** hasn't ended: `until = now + ttl`. Otherwise, or if the condition fails: `False`.
- `release(who, token)` → `True` under the same conditions; sets `until` to the present time. The object stays (otherwise the tokens would begin again at 1).

And a class `Guarded()` with `write(token, value)`: stores `value` in `self.value` and returns `True`, unless a **larger** token has already written: then `False`. (So a holder that was asleep and doesn't know that its time is over can't destroy anything.)

@@starter
import json

class Lock:
    def __init__(self, store, key, clock, ttl):
        pass

class Guarded:
    def __init__(self):
        self.value = None

@@check
import hashlib, json
class S:
    def __init__(self): self.o, self.hook = {}, None
    def get(self, k): b = self.o[k]; return b, hashlib.md5(b).hexdigest()
    def put(self, k, b, if_match=None, if_none_match=None):
        if self.hook: h, self.hook = self.hook, None; h()
        old = self.get(k)[1] if k in self.o else None
        if (if_none_match == "*" and old) or (if_match is not None and old != if_match): raise PermissionError(412)
        self.o[k] = b; return self.get(k)[1]
now = [100]; s = S(); A, B = Lock(s, "l", lambda: now[0], 10), Lock(s, "l", lambda: now[0], 10)
s.hook = lambda: s.o.update(l=json.dumps({"owner": "b", "token": 1, "until": 105}).encode()); assert A.acquire("a") is None and json.loads(s.o["l"])["owner"] == "b"
now[0] = 104; assert A.acquire("a") is None; now[0] = 105; assert A.acquire("a") == 2 and json.loads(s.o["l"]) == {"owner": "a", "token": 2, "until": 115} and A.acquire("a") is None and B.acquire("b") is None
now[0] = 114; assert A.renew("a", 1) is False and B.renew("b", 2) is False and A.renew("a", 2) is True and json.loads(s.o["l"])["until"] == 124; now[0] = 124; assert A.renew("a", 2) is False and A.release("a", 2) is False
s.hook = lambda: B.acquire("b"); assert A.acquire("a") is None and json.loads(s.o["l"])["token"] == 3 and A.release("a", 3) is False and B.release("b", 3) is True and A.acquire("a") == 4
s.hook = lambda: s.o.update(l=json.dumps({"owner": "z", "token": 9, "until": 999}).encode()); assert A.renew("a", 4) is False and json.loads(s.o["l"])["token"] == 9
G = Guarded(); assert G.write(2, "x") is True and G.write(2, "y") is True and G.write(4, "z") is True and G.write(3, "old") is False and G.value == "z"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s19-m01-l02 title="Through the back door"
Somebody who may not read a file may perhaps take on a role that may. Write `path_to(identities, start, action, resource)` → list of names from `start` to the first identity that's allowed `action` on `resource`, or `None`.

- `identities`: dict name → `{"policies": [...], "trusts": [...]}`. A policy: `{"Effect", "Action", "Resource"}` with single texts as patterns: `*` for any number of characters, everything else stands for itself. A matching `Deny` beats every `Allow`; without an `Allow`, it's a no.
- `X` can take on `Y` if **both** hold: X's policies allow the action `sts:AssumeRole` on the resource `role/Y`, and `Y`'s `trusts` contains `X` or `"*"`.
- After taking on `Y`, only `Y`'s policies count.
- Shortest path; if several are equally short, the alphabetically first (compared as lists). If `start` itself is allowed: `[start]`.

And `exposed(identities, action, resource)` → sorted list of all identities that get there in some way.

@@starter
def path_to(identities, start, action, resource):
    pass

def exposed(identities, action, resource):
    pass

@@check
p = lambda e, a, r: {"Effect": e, "Action": a, "Resource": r}; I = lambda pol, *t: {"policies": pol, "trusts": list(t)}
N = {"ann": I([p("Allow", "sts:AssumeRole", "role/*"), p("Deny", "sts:AssumeRole", "role/admin")]), "bob": I([p("Allow", "s3:Get*", "gold/*"), p("Deny", "*", "gold/secret*")]), "ci": I([p("Allow", "sts:AssumeRole", "role/admin")], "ann", "dev"), "dev": I([p("Allow", "sts:*", "role/ci")], "*"), "ops": I([p("Allow", "sts:AssumeRole", "role/ci")], "ann"), "admin": I([p("Allow", "*", "*")], "ci"), "zoe": I([p("Allow", "sts:AssumeRole", "role/admin")])}
f = lambda who, r="gold/1", a="s3:GetObject": path_to(N, who, a, r)
assert f("bob") == ["bob"] and f("bob", "gold/secret/1") is None and f("ann") == ["ann", "ci", "admin"] and f("dev") == ["dev", "ci", "admin"] and f("ops") is None and f("zoe") is None and f("admin", "x", "y:z") == ["admin"], f("ann")
assert exposed(N, "s3:GetObject", "gold/1") == ["admin", "ann", "bob", "ci", "dev"] and exposed(N, "s3:GetObject", "gold/secret") == ["admin", "ann", "ci", "dev"] and exposed({}, "a", "b") == []
C = {"a": I([p("Allow", "sts:AssumeRole", "*")], "*"), "b": I([p("Allow", "sts:AssumeRole", "*")], "*"), "c": I([p("Allow", "sts:AssumeRole", "*")], "*"), "x+": I([p("Allow", "r.d", "q")], "c", "b")}
assert path_to(C, "a", "r.d", "q") == ["a", "b", "x+"] and path_to(C, "a", "rxd", "q") is None and exposed(C, "r.d", "q") == ["a", "b", "c", "x+"]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s19-m01-l04 title="Cheap, but by Friday"
A job needs `work` hours and has to be finished at hour `deadline`. Spot machines are cheap but unreliable, on-demand ones are expensive and safe. Write `run(work, deadline, spot, save, prices)`.

- `spot[t]` says what would happen to a spot machine in hour `t`: `"ok"` (one hour of progress), `"cut"` (interrupted: the progress **since the last save** is lost, this hour included) or `"none"` (no machine available). After the end of the list: `"none"`.
- Progress on spot is saved whenever the total progress is a multiple of `save`. Every on-demand hour gives one hour of progress and is saved at once (together with everything not saved so far).
- Decide at the beginning of each hour `t`, without knowing `spot[t]`'s danger: spot (or waiting for it, if `"none"`) is only permitted if even after a lost hour, the rest **from the last saved state** could still be finished on demand: `deadline − (t + 1) >= work − saved`. Otherwise: on demand.
- `prices`: `(spot, demand)` per hour. An interrupted hour costs half the spot price, waiting nothing.
- If `work > deadline`: `ValueError`. Return `(modes, finished, cost)`: `modes` as text with one letter per hour (`S` ok, `X` cut, `-` waited, `D` on demand), `finished`: number of hours until the end, `cost`: rounded to 2 places.

@@starter
def run(work, deadline, spot, save, prices):
    pass

@@check
P = (.3, 1.0); ok = ["ok"] * 50
assert run(5, 10, ok, 2, P) == ("SSSSS", 5, 1.5) and run(5, 5, ok, 1, P) == ("DDDDD", 5, 5.0) and run(3, 5, [], 1, P) == ("--DDD", 5, 3.0) and run(0, 0, [], 1, P) == ("", 0, 0)
assert run(4, 8, ["ok", "ok", "ok", "cut", "ok", "ok", "ok"], 2, P) == ("SSSXSS", 6, 1.65), run(4, 8, ["ok", "ok", "ok", "cut", "ok", "ok", "ok"], 2, P)
assert run(4, 6, ["ok", "ok", "cut", "ok", "ok", "ok"], 4, P) == ("SSDS", 4, 1.9), run(4, 6, ["ok", "ok", "cut", "ok", "ok", "ok"], 4, P)
assert run(4, 6, ["ok", "cut", "none", "ok", "ok", "ok"], 1, P) == ("SX-DDD", 6, 3.45), run(4, 6, ["ok", "cut", "none", "ok", "ok", "ok"], 1, P)
import random; g = random.Random(5)
for _ in range(300):
    w, extra, s = g.randint(1, 12), g.randint(0, 8), g.randint(1, 5); m, f, c = run(w, w + extra, [g.choice(["ok", "cut", "none"]) for _ in range(9)], s, P); assert f <= w + extra and len(m) == f and c == round(.3 * m.count("S") + .15 * m.count("X") + m.count("D"), 2)
try: run(5, 4, ok, 1, P); raise AssertionError("must raise")
except ValueError: pass
print("✓ Challenge 3 passed")
