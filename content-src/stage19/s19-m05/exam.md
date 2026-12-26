@@meta
id: s19-m05-exam
title: "GPUs, Load and Failure Exam"

@@section intro
This exam checks whether you can choose and pay for GPUs sensibly, train on machines that vanish, scale with the load, plan for slow starts, and be ready for a failure.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s19-m05-l01
A model with 60 GB of weights is to be served. H100 (80 GB, 3.35 TB/s) or H200 (141 GB, 4.8 TB/s), both with the same computing power. What's the argument for the H200?

@@options
- It computes twice as fast
- It always costs less
+ More room for the cache of many users, and more bandwidth for each token
- It needs no driver
@@explain
80 GB leave barely any room besides the weights. And bandwidth decides the writing speed.

@@quiz x2 type=predict lesson=s19-m05-l01
```python
price, tokens_per_second, use = 3.6, 1000, .25
print(round(price / (tokens_per_second * 3600 * use) * 1e6, 2))
```

@@options
- `1.0`
+ `4.0`
- `0.25`
- `3.6`
@@explain
At full load 1 dollar per million tokens, at a quarter of the load four.

@@quiz x3 type=scenario lesson=s19-m05-l01
A calculation gives 3,000 GPU hours for the main run. How many do you apply for?

@@options
- Exactly 3,000
- 1,500, as it will probably be faster
- 30,000, to be on the safe side
+ Clearly more, for example 6,000 to 9,000, with a reason for trials, evaluations and crashes
@@explain
Hardly any run works at the first attempt. Two to three times as much is a usual experience.

@@quiz x4 type=debug lesson=s19-m05-l01
A team compares: provider A 2 dollars per H100 hour, provider B 4 dollars. It chooses A. The bill is higher than calculated for B. 80 TB of data were read from the old cloud during training. What was overlooked?

@@options
+ The cost of moving the data out, and the slower loading meanwhile
- The number of parameters
- The licence of the model
- The time zone
@@explain
80,000 GB at 0.08 dollars are 6,400 dollars, and the GPUs were waiting for data.

@@quiz x5 type=mc lesson=s19-m05-l02
You halve the time for saving a checkpoint. What happens to the best interval (Young)?

@@options
- It halves
- It stays the same
- It doubles
+ It shrinks by a factor of about 1.4
@@explain
The interval grows with the square root of C. And the total loss falls too.

@@quiz x6 type=predict lesson=s19-m05-l02
```python
from math import sqrt
print(sqrt(2 * 3 * 150))                    # minutes: save 3, interruption every 150
```

@@options
- `900.0`
+ `30.0`
- `450.0`
- `21.2`
@@explain
√900 = 30 minutes.

@@quiz x7 type=scenario lesson=s19-m05-l02
A job on spot machines has a deadline tomorrow evening, and the machines of this type have been unavailable for hours. What do you do?

@@options
- Keep waiting, spot is cheaper
- Shorten the interval between checkpoints
+ Continue from the last checkpoint with on-demand machines, or with another type or in another zone
- Start again from scratch
@@explain
Because the checkpoint is in object storage, the job isn't tied to a place.

@@quiz x8 type=debug lesson=s19-m05-l02
After an interruption, the job starts again, but the loss jumps up and needs hours to come down again. The weights were loaded correctly. What's probably missing in the checkpoint?

@@options
- The name of the machine
- The log
- The price
+ The optimiser's state and the position in the learning-rate schedule
@@explain
Adam starts with empty averages, and perhaps with a warm-up again.

@@quiz x9 type=mc lesson=s19-m05-l03
Which property must a metric for scaling have above all?

@@options
+ Per copy, it falls when copies are added
- It has to be a percentage
- It must never be 0
- It has to come from the CPU
@@explain
Otherwise the autoscaler adds copies, sees no improvement, and adds more.

@@quiz x10 type=predict lesson=s19-m05-l03
```python
from math import ceil
copies, value, target = 10, 21, 20
ratio = value / target
print(copies if abs(ratio - 1) <= .1 else ceil(copies * ratio))
```

@@options
- `11`
- `21`
+ `10`
- `9`
@@explain
5% over the target lies within the tolerance. So the number doesn't jitter.

@@quiz x11 type=debug lesson=s19-m05-l03
After introducing an autoscaler with up to 60 copies, the database reports "too many connections" at peak times. Each copy keeps a pool of 20. What did nobody calculate?

@@options
- The size of the image
+ 60 · 20 = 1,200 connections
- The target value of the CPU
- The time zone of the schedule
@@explain
`maxReplicas` protects what's behind it as well. A smaller pool, a shared pooler in between, or fewer copies.

@@quiz x12 type=scenario lesson=s19-m05-l03
Documents are processed by workers with a queue. What's a sensible number of workers?

@@options
- Always as many as documents
- According to the workers' CPU
- According to the number of users
+ Queue length · duration per document / time within which it should be empty
@@explain
600 documents at 30 seconds, to be finished in 10 minutes: 30 workers.

@@quiz x13 type=mc lesson=s19-m05-l04
Weights take 6 minutes, the image 2, both at the same time. You halve the image. What do you gain?

@@options
- 1 minute
- 2 minutes
+ Nothing
- 3 minutes
@@explain
The image isn't on the critical path. The weights decide.

@@quiz x14 type=predict lesson=s19-m05-l04
```python
gb, streams, per_stream, line = 120, 16, .2, 2.5      # GB, GB/s per stream, GB/s of the line
print(gb / per_stream, gb / min(streams * per_stream, line))
```

@@options
+ `600.0 48.0`
- `600.0 37.5`
- `24.0 48.0`
- `600.0 600.0`
@@explain
16 streams could do 3.2 GB/s, but the line is full at 2.5.

@@quiz x15 type=scenario lesson=s19-m05-l04
40 different fine-tuned models, each used a few times per hour. One GPU each would be 40 GPUs. What's better?

@@options
- 40 GPUs, reserved
- Scaling each one to zero, with a 10-minute start each time
+ A few GPUs with one base model, and the adapters loaded when needed
- Only allowing one model
@@explain
Loading an adapter takes seconds, since the base is already in the memory.

@@quiz x16 type=debug lesson=s19-m05-l04
A service scales to zero after 30 seconds without a request. Starting takes 5 minutes, and requests come every 2 to 3 minutes. Users complain, and the bill is hardly lower. What do you change?

@@options
- Shorten it to 10 seconds
+ A longer cooldown: about as long as a start costs, or longer
- Halve the number of requests
- Use a larger GPU
@@explain
At present, the service is almost only busy starting.

@@quiz x17 type=mc lesson=s19-m05-l05
What does a second region **not** protect from?

@@options
- A failure of the first region
- A failure of a zone
- A burnt-out machine
+ A faulty configuration that you deliver to both at the same time
@@explain
The common cause is you. So: one region after the other.

@@quiz x18 type=predict lesson=s19-m05-l05
```python
n = 5
print([(w, r) for w in range(1, 6) for r in range(1, 6) if w + r == n + 1 and 2 * w > n])
```

@@options
- `[(3, 3)]`
- `[(1, 5), (2, 4), (3, 3)]`
+ `[(3, 3), (4, 2), (5, 1)]`
- `[(5, 5)]`
@@explain
Three possibilities with just enough overlap. (3, 3) copes best with failures when writing and reading.

@@quiz x19 type=scenario lesson=s19-m05-l05
The data are replicated asynchronously, B is 40 seconds behind. Region A fails completely. What do you have to decide consciously before switching over?

@@options
+ Whether losing the last 40 seconds is acceptable, or whether it's better to wait for A
- Which colour the status page gets
- Whether B gets a new domain
- Nothing, B has everything
@@explain
That's the RPO in reality. The decision belongs in the emergency plan, not in the night of the failure.

@@quiz x20 type=debug lesson=s19-m05-l05
After switching over to B, some customers still reach the dead region A hours later. The DNS entry has long been changed. Why?

@@options
- B is overloaded
+ Some clients and resolvers keep the old answer longer than its lifetime allows
- The quorum was too small
- The health check is still running
@@explain
Short lifetimes help, but not with everybody. An address that stays the same in front of both regions avoids it.

@@quiz x21 type=mc lesson=s19-m05-l05
What's the only proof that a backup is any good?

@@options
- Its size
- The green tick in the console
- The provider's certificate
+ A successful restore, with a stopwatch and a check of the contents
@@explain
And at regular intervals, because the system changes.

@@exercise c1 level=challenge lesson=s19-m05-l02 title="Cheap enough, and in time"
Write `cheapest(work, save, pools, deadline)` → `(pool, machines, hours, cost)` or `None`.

- `work`: machine hours of pure computing. `save`: hours per checkpoint. `deadline`: hours.
- `pools`: dict name → `{"price": per machine hour, "count": available, "mtbf": hours between two interruptions of one machine or None (never), "restart": hours}`.
- The job runs on `m` machines (1 … `count`) of **one** pool. Pure computing time `work / m`. With interruptions: mean time of the job `M = mtbf / m`, best interval `T = √(2 · save · M)`, extra = `save/T + T/(2M) + restart/M`. Without interruptions (`None`) or with `save == 0`: with `None`, extra = 0; with `save == 0`, only `restart/M`.
- Duration = computing time · (1 + extra), cost = duration · m · price.
- Among all possibilities with duration ≤ `deadline`: the lowest cost (rounded to 2 decimals), then the shortest duration (rounded to 2 decimals), then the name, then the fewest machines. Return the rounded values.

@@starter
def cheapest(work, save, pools, deadline):
    pass

@@check
P = {"spot": dict(price=1, count=20, mtbf=100, restart=.5), "od": dict(price=3, count=10, mtbf=None, restart=.5)}
assert cheapest(100, .08, P, 1e9) == ("spot", 1, 104.5, 104.5) and cheapest(100, .08, P, 60) == ("spot", 2, 53.33, 106.66), (cheapest(100, .08, P, 1e9), cheapest(100, .08, P, 60))
assert cheapest(100, .08, {"od": P["od"]}, 1e9) == ("od", 10, 10.0, 300.0) and cheapest(100, .08, P, 1) is None and cheapest(100, 0, {"spot": {**P["spot"], "count": 1}}, 200) == ("spot", 1, 100.5, 100.5) and cheapest(100, 1, {}, 9) is None
bad = {**P, "spot": dict(price=2.5, count=20, mtbf=1, restart=1)}; assert cheapest(100, .08, bad, 1e9)[0] == "od" and cheapest(100, .08, {"b": P["od"], "a": P["od"]}, 50)[:2] == ("a", 10)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s19-m05-l04 title="Many models, one GPU"
A GPU can only hold a few models at the same time. Write `host(requests, sizes, memory, rate)` → dict.

- `requests`: list of `(t, model, work)`, ascending by `t`; processed one after the other in this order. `sizes`: dict model → GB, `memory`: GB, `rate`: GB per second when loading.
- A request begins at `max(t, end of the previous one)`. If its model isn't loaded, first the models **used the longest ago** are thrown out, until there's room (as few as necessary in this order), then loading takes `size / rate`. "Used" = beginning of processing its last request.
- **Look ahead:** if requests are waiting at the beginning (arrival ≤ beginning) whose model is loaded, while the first waiting one's isn't, the first of **those** goes first, but every waiting request may be overtaken at most 2 times.
- A model larger than `memory`: the request is refused when it's its turn; it takes no time, latency `None`, and changes nothing.
- Return `{"latency": per request (end − t), rounded to 3 decimals, in the order of the input, "loads": number, "evicted": names in order}`.

@@starter
def host(requests, sizes, memory, rate):
    pass

@@check
Z = {"a": 10, "b": 10, "c": 20, "x": 99}
assert host([(0, "a", 1), (1, "b", 1), (20, "a", 1), (30, "c", 1), (60, "a", 1)], Z, 30, 2) == {"latency": [6.0, 11.0, 1, 11.0, 1], "loads": 3, "evicted": ["b"]}
assert host([(0, "a", 1), (0, "c", 1), (1, "a", 1), (2, "a", 1), (3, "a", 1), (4, "a", 1)], Z, 20, 2) == {"latency": [6.0, 19.0, 6.0, 6.0, 22.0, 22.0], "loads": 3, "evicted": ["a", "c"]}, host([(0, "a", 1), (0, "c", 1), (1, "a", 1), (2, "a", 1), (3, "a", 1), (4, "a", 1)], Z, 20, 2)
assert host([(0, "x", 5), (0, "a", 1), (9, "b", 1), (30, "c", 2)], Z, 20, 10) == {"latency": [None, 2.0, 2.0, 4.0], "loads": 3, "evicted": ["a", "b"]} and host([], Z, 1, 1) == {"latency": [], "loads": 0, "evicted": []}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s19-m05-l05 title="The recovery plan"
Write `recover(parts, crews, capacity)` → dict.

- `parts`: dict name → `{"needs": [parts], "minutes": duration of restoring, "behind": age of the last copy of the data in minutes, "rpo": minutes, "rto": minutes, "gpus": number}`. Everything has failed at time 0.
- `crews`: so many parts can be restored at the same time. A part can be started when all its `needs` are finished. As soon as a crew is free: the startable part with the smallest **remaining slack**: `rto − minutes − longest chain of durations after it` (the longest path through parts that depend on it directly or indirectly, without itself), calculated once at the beginning; on a tie by name.
- **GPUs:** parts with `gpus` need them **for good** from their beginning on. `capacity` GPUs exist in the second region. If there aren't enough left for a part when it's its turn: it's `"degraded"`: it runs without GPUs, takes half the time (`minutes / 2`), and uses none.
- Return `{"finish": dict part → minute, "late": sorted list of the parts with finish > rto, "lost": sorted list of the parts with behind > rpo, "degraded": sorted list, "total": latest finish (0 without parts)}`.
- A circle or an unknown part in `needs`: `ValueError`.

@@starter
def recover(parts, crews, capacity):
    pass

@@check
P = lambda needs, minutes, rto, behind=0, rpo=0, gpus=0: {"needs": needs.split(), "minutes": minutes, "behind": behind, "rpo": rpo, "rto": rto, "gpus": gpus}
S = {"net": P("", 10, 30), "db": P("net", 40, 60, 5, 1), "index": P("net", 100, 600, 900, 1440), "model": P("net", 20, 90, gpus=8), "api": P("db model", 10, 65), "mail": P("", 5, 500)}
assert recover(S, 2, 8) == {"finish": {"net": 10, "mail": 5, "db": 50, "model": 30, "index": 130, "api": 60}, "late": [], "lost": ["db"], "degraded": [], "total": 130}, recover(S, 2, 8)
assert recover(S, 1, 0) == {"finish": {"net": 10, "db": 50, "model": 60, "api": 70, "mail": 75, "index": 175}, "late": ["api"], "lost": ["db"], "degraded": ["model"], "total": 175}, recover(S, 1, 0)
two = {"a": P("", 10, 50, gpus=4), "b": P("", 10, 40, gpus=4), "c": P("", 10, 60, gpus=2)}; assert recover(two, 3, 6) == {"finish": {"a": 5.0, "b": 10, "c": 10}, "late": [], "lost": [], "degraded": ["a"], "total": 10} and recover({}, 1, 1) == {"finish": {}, "late": [], "lost": [], "degraded": [], "total": 0}
for bad in ({"a": P("b", 1, 1), "b": P("a", 1, 1)}, {"a": P("z", 1, 1)}):
    try: recover(bad, 1, 1); raise AssertionError("must raise")
    except ValueError: pass
print("✓ Challenge 3 passed")
