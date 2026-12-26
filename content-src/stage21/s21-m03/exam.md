@@meta
id: s21-m03-exam
title: "Data and Work, Spread Out Exam"

@@section intro
This exam checks whether you know where data belongs, can cut it into pieces, plan large runs, cope with workers that come and go, and keep failures small.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s21-m03-l01
Which of these is a truth, and not a copy?

@@options
- The vector index
- The cache of answers
+ The original documents that customers have uploaded
- The daily statistics
@@explain
Everything else can be calculated from them again, but not the other way round.

@@quiz x2 type=debug lesson=s21-m03-l01
A reader follows the log and copies changes to the search index. After a crash, it starts again a little earlier. Then an old version appears in the index. What's missing?

@@options
- A faster reader
- A second log
- More memory
+ A comparison of versions: an older one must never overwrite a newer one
@@explain
Repeating has to be harmless. With the version per object, it is.

@@quiz x3 type=predict lesson=s21-m03-l01
```python
per_day, kb, keep = 50_000, 20, 30
print(per_day * kb * min(365, keep) / 1e6, "GB")
```

@@options
+ `30.0 GB`
- `365.0 GB`
- `1.0 GB`
- `300.0 GB`
@@explain
With 30 days' retention, it stops growing after a month.

@@quiz x4 type=scenario lesson=s21-m03-l01
A new embedding model promises better hits. The original texts were never stored, only the vectors. What now?

@@options
- Convert the vectors with a formula
- Mix both models in one index
+ The texts have to be obtained again, since a vector can't be turned back
- Nothing, the new model reads the old vectors
@@explain
Store the truth, and derive the vectors from it.

@@quiz x5 type=mc lesson=s21-m03-l02
Software for companies, nearly every query concerns one customer. Which key for splitting?

@@options
- The date
+ The customer, with separate places for the few very large ones
- A random number
- The length of the text
@@explain
Then nearly every query needs only one piece.

@@quiz x6 type=predict lesson=s21-m03-l02
```python
moved = sum(k % 4 != k % 5 for k in range(20))
print(moved, 20 // 5)
```

@@options
- `4 4`
- `10 4`
- `20 5`
+ `16 4`
@@explain
With "% number of machines", 16 of 20 move, although 4 would be enough for the new machine.

@@quiz x7 type=mc lesson=s21-m03-l02
A search asks 20 shards and waits for all. What determines its duration?

@@options
- The average of the shards
+ The slowest shard
- The fastest shard
- The number of hits
@@explain
With more shards, it becomes more likely that one of them is slow just now.

@@quiz x8 type=debug lesson=s21-m03-l02
While a partition was being moved, 40 changes were lost. The table was switched while the old place was still accepting writes. What's the right order?

@@options
- Delete first, then copy
- Switch first, then copy
+ Stop writes briefly, apply the rest of the log, compare, then switch with a new version
- Copy twice
@@explain
And whoever comes with an old version of the table is turned away.

@@quiz x9 type=mc lesson=s21-m03-l03
What do you calculate first when planning a run over two million documents?

@@options
- The number of workers
+ Whether the quota is enough for the tokens in the time available
- The colour of the progress bar
- The size of the database
@@explain
If the quota isn't enough, no number of workers will help.

@@quiz x10 type=predict lesson=s21-m03-l03
```python
stages = {"read": 30, "embed": 12, "write": 80}
n = min(stages.values())
print(round(86_400 * n / 1e6, 2), "million a day")
```

@@options
- `6.91 million a day`
- `2.59 million a day`
- `3.51 million a day`
+ `1.04 million a day`
@@explain
The narrowest stage, embedding with 12 per second, determines everything.

@@quiz x11 type=scenario lesson=s21-m03-l03
During the night, the share of errors suddenly jumps from 0.5% to 60%. What should the run do?

@@options
+ Stop and call a person: this is a systematic fault, not bad documents
- Try every document ten times
- Put everything into quarantine and finish
- Start more workers
@@explain
Otherwise, it burns the budget and is "done" in the morning.

@@quiz x12 type=mc lesson=s21-m03-l03
Why should the trial of 1% be drawn at random?

@@options
- It's faster
- Because of data protection
- So that nobody knows the result
+ The first or smallest documents aren't typical, so the time, cost and errors would be wrong
@@explain
The rare giants are what matters, and they're usually not at the beginning.

@@quiz x13 type=mc lesson=s21-m03-l04
What does a fencing number protect against?

@@options
- Against passwords being guessed
+ Against a worker that has been given up for dead coming back and overwriting something
- Against full queues
- Against expired certificates
@@explain
The store only accepts the highest number so far.

@@quiz x14 type=debug lesson=s21-m03-l04
Since the lease was cut from 60 to 8 seconds, many jobs have run twice, especially under load. Why?

@@options
- Eight is an even number
- The queue is too short
+ Under load, workers pause for longer than the lease lasts, and are taken for dead
- The jobs have got longer
@@explain
Choose the lease from the measured pauses, with some room.

@@quiz x15 type=scenario lesson=s21-m03-l04
Each deployment delays running jobs by the lease of 5 minutes. What's the simplest improvement?

@@options
- Deploy only once a year
- A lease of one hour
- Twice as many workers
+ When stopping: save the state and give the lease back at once
@@explain
An announced end isn't a failure. The next worker can take over immediately.

@@quiz x16 type=mc lesson=s21-m03-l05
Which dependency should stay hard on purpose?

@@options
+ The check of whether somebody may see a document
- The personal greeting
- The suggestions for further questions
- The reranker
@@explain
With protection, "I don't know" means "no".

@@quiz x17 type=predict lesson=s21-m03-l05
```python
need, zones = 80, 5
per_zone = need / (zones - 1)
print(per_zone, per_zone * zones / need)
```

@@options
- `16.0 1.0`
- `20.0 1.0`
+ `20.0 1.25`
- `40.0 2.5`
@@explain
With five zones, 25% extra is enough to survive the loss of one.

@@quiz x18 type=mc lesson=s21-m03-l05
Why's a slow part often worse than one that's failed?

@@options
- It costs more electricity
+ It holds on to connections and places of everyone who's waiting for it
- It can't be restarted
- Nobody likes it
@@explain
An error returns at once. Slowness spreads. Time limits and own pools help.

@@quiz x19 type=mc lesson=s21-m03-l06
What keeps a "metastable" failure going?

@@options
- The original cause, which is still there
- A lack of monitoring
- Too few users
+ A loop: the overload itself produces additional load, such as repeats
@@explain
That's why repairing the trigger isn't enough.

@@quiz x20 type=debug lesson=s21-m03-l06
The SDK repeats twice, your own code three times around it. How many calls can one request cause when everything fails, and what do you do?

@@options
+ 9 (3 × 3): switch the repeating off in one of the two
- 5: nothing
- 6: increase both
- 2: nothing
@@explain
Two repeats are three attempts. Layers multiply.

@@quiz x21 type=scenario lesson=s21-m03-l06
Overload, the queue is 90 seconds long, users wait for 10 seconds. What is the server working on?

@@options
- On the most urgent requests
- On nothing
+ On requests from people who have already given up
- On the newest requests
@@explain
Throw away what's too late, or take the newest first.

@@exercise c1 level=challenge lesson=s21-m03-l02 title="Who lives on which machine?"
`customers`: dict name → `{"gb", "load"}`. Every machine can hold `gb` and `load` (dict `room`).

- `place(customers, room)` → dict machine number (0, 1, …) → sorted list of names: customers in descending order of their **larger share** of `room` (`max(gb / room gb, load / room load)`; tie: by name), each to the first machine with enough space for both. If none is suitable: a new one. A customer that doesn't fit on an empty machine: `ValueError`.
- `fullness(customers, room, plan)` → dict machine → larger share used (3 decimals).
- `grow(customers, room, plan, factor)`: all `gb` and `load` are multiplied by `factor`. Return `(new plan, sorted names of those that moved)`: machines that are now too full give up customers, starting with the one with the **smallest** larger share (tie: by name), until it fits. These are then placed like in `place` (same order), to the first machine with space, otherwise new ones. The input remains unchanged.
- `asks(plan, customer)` → number of machines asked: a name → 1 (unknown: 0); `None` (all customers) → number of all machines.
@@starter
def place(customers, room):
    pass

def fullness(customers, room, plan):
    pass

def grow(customers, room, plan, factor):
    pass

def asks(plan, customer):
    pass
@@check
def fails(f, *a):
    try: f(*a)
    except ValueError: return True
    return False
R = {"gb": 100, "load": 10}; C = {"a": {"gb": 60, "load": 1}, "b": {"gb": 10, "load": 7}, "c": {"gb": 30, "load": 3}, "d": {"gb": 30, "load": 1}, "e": {"gb": 5, "load": 1}}
p = place(C, R); assert p == {0: ["a", "b", "d"], 1: ["c", "e"]}, p
assert fullness(C, R, p) == {0: 1.0, 1: .4} and place({}, R) == {} and fails(place, {"x": {"gb": 1, "load": 11}}, R) and asks(p, "a") == 1 and asks(p, None) == 2 and asks(p, "zz") == 0
n, moved = grow(C, R, p, 1.2); assert n == {0: ["a", "b"], 1: ["c", "d", "e"]} and moved == ["d"] and p == {0: ["a", "b", "d"], 1: ["c", "e"]} and C["a"]["gb"] == 60, (n, moved)
assert grow(C, R, p, 1) == (p, []) and grow(C, R, p, 1.4) == ({0: ["b"], 1: ["c", "d", "e"], 2: ["a"]}, ["a", "d"]) and fails(grow, C, R, p, 2)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m03-l04 title="A long job on machines that vanish"
- `run(work, every, save, stops, restart)` → `(end, repeated work)`: a job needs `work` seconds. After every `every` seconds of work, saving takes `save` seconds (not at the very end). At the times `stops` (ascending, elapsed time), the machine vanishes: work since the last **completed** save is lost, and it continues after `restart` seconds. Stops during a restart begin the restart again. A stop exactly at the end of a save or of the job comes too late to do harm.
- `average(work, every, save, samples, restart)` → mean of the end over several lists of `stops`.
- `best(work, options, save, samples, restart)` → the `every` from `options` with the smallest average (tie: the larger one).
- `price(end, hourly, discount)` → `end / 3600 · hourly · (1 − discount)`; `worth(work, end, discount)` → is the machine that can vanish cheaper than a safe one without saving (`end · (1 − discount) < work`)?
@@starter
def run(work, every, save, stops, restart):
    pass

def average(work, every, save, samples, restart):
    pass

def best(work, options, save, samples, restart):
    pass

def price(end, hourly, discount):
    pass

def worth(work, end, discount):
    pass
@@check
assert run(100, 30, 5, [], 10) == (115, 0) and run(100, 100, 5, [], 10) == (100, 0) and run(100, 50, 5, [], 10) == (105, 0)
assert run(100, 30, 5, [60], 10) == (150, 25) and run(100, 30, 5, [33], 10) == (158, 30) and run(100, 30, 5, [35], 10) == (125, 0) and run(100, 30, 5, [115], 10) == (115, 0), (run(100, 30, 5, [60], 10), run(100, 30, 5, [33], 10))
assert run(100, 30, 5, [60, 65], 10) == (155, 25) and run(100, 30, 5, [60, 80], 10) == (170, 35) and run(40, 100, 1, [39, 80], 1) == (80, 39), run(100, 30, 5, [60, 80], 10)
S = [[], [60]]; assert average(100, 30, 5, S, 10) == 132.5 and best(100, [10, 30, 100], 5, S, 10) == 30 and best(100, [50, 60], 0, [[]], 10) == 60, [average(100, e, 5, S, 10) for e in (10, 30, 100)]
assert price(7200, 4, .5) == 4 and worth(100, 150, .65) and not worth(100, 300, .65)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m03-l06 title="Does it come back?"
A simulation in seconds. `simulate(load, capacity, patience, tries, drop=False, newest=False)`: `load` and `capacity`: lists of numbers per second (same length).

In each second `t`: (1) `load[t]` new requests come (attempt 1), behind them, the repeats: every request that came at `t − patience`, hasn't been answered and had an attempt `< tries` is sent once more (attempt + 1, came at `t`). Requests on their last attempt that run out this way count as `gave_up`. All of them go to the end of the queue. (2) Up to `capacity[t]` requests are processed, from the front, with `newest=True` from the end. Those with an age `>= patience` are `wasted` and use up capacity; with `drop=True`, they're removed free of charge (and don't count as `wasted`). The others are answered.

- Return: dict `{"good": list per second, "wasted", "gave_up"}`.
- `recovered(result, load, last)` → were at least as many requests answered in each of the last `last` seconds as new ones came?
- `limit(capacity, pause, patience, tries, seconds)` → the largest whole-number constant load (1 … `capacity`) at which the system has recovered (`last=5`) after `seconds` seconds, when the capacity is 0 in the seconds `5 … 5 + pause − 1`; `0` if none.
@@starter
def simulate(load, capacity, patience, tries, drop=False, newest=False):
    pass

def recovered(result, load, last):
    pass

def limit(capacity, pause, patience, tries, seconds):
    pass
@@check
L, C = [1] * 6, [0, 0, 1, 1, 1, 1]
assert simulate(L, C, 2, 2) == {"good": [0] * 6, "wasted": 4, "gave_up": 2}, simulate(L, C, 2, 2)
assert simulate(L, C, 2, 2, drop=True) == {"good": [0, 0, 1, 1, 1, 1], "wasted": 0, "gave_up": 1}, simulate(L, C, 2, 2, drop=True)
assert simulate(L, C, 2, 2, newest=True)["good"] == [0, 0, 1, 1, 1, 1] and simulate([3], [2], 5, 1) == {"good": [2], "wasted": 0, "gave_up": 0} and simulate([], [], 1, 1) == {"good": [], "wasted": 0, "gave_up": 0}
r = simulate([4] * 60, [10] * 5 + [0] * 5 + [10] * 50, 2, 3); assert not recovered(r, [4] * 60, 5) and r["good"][:5] == [4] * 5
a, b, c = (limit(12, 6, 2, n, 150) for n in (1, 2, 4)); assert (a, b, c) == (11, 5, 2), (a, b, c)
assert recovered({"good": [0, 5, 5]}, [5, 5, 5], 2) and not recovered({"good": [0, 5, 5]}, [5, 5, 5], 3)
print("✓ Challenge 3 passed")
