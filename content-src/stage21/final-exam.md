@@meta
id: stage21-final
title: "Stage 21 Final Exam"

@@section intro
This exam covers the whole of Stage 21: from a wish to numbers and bottlenecks, RAG and agent designs, routing, tenants and caches, storage and distributed work, failures, costs, latency and scaling, availability, and decisions with reasons.

- **Part A:** 40 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=scenario lesson=s21-m01-l01
"We need an assistant for all 12,000 employees." What's your first step?

@@options
+ Estimate how many use it, how often, when, and how fast and how correct it has to be
- Compare vector databases
- Order GPUs
- Draw the architecture of a well-known company
@@explain
12,000 employees may mean 2 questions a second or 0.02. Everything else depends on this.

@@quiz f2 type=predict lesson=s21-m01-l01
```python
people, share, questions, peak = 200_000, 0.05, 2, 10
per_day = people * share * questions
print(int(per_day), per_day / 100_000 * peak)
```

@@options
- `200000 20.0`
+ `20000 2.0`
- `20000 0.2`
- `10000 1.0`
@@explain
A city's worth of people, and two questions a second at the peak. The load isn't the difficult part here.

@@quiz f3 type=mc lesson=s21-m01-l02
The load grows tenfold. What do you look for first?

@@options
- The part with the most lines of code
- The newest part
+ The part that reaches its limit first, for example the token quota
- The part with the lowest price
@@explain
Only the narrowest point limits the whole. After it's been widened, the next one comes.

@@quiz f4 type=mc lesson=s21-m01-l03
When don't you need a vector index at all?

@@options
- With more than a million documents
- When the documents are in several languages
- When users phrase things differently
+ When all the text fits into the prompt and is the same for everyone
@@explain
Then a stable prompt with prompt caching is simpler, and nothing can be missed in the search.

@@quiz f5 type=debug lesson=s21-m01-l04
After switching to a new embedding model, the search returns nonsense for half the documents. What happened?

@@options
+ Old and new vectors are in the same index, but they can't be compared with each other
- The new model is broken
- The documents are too long
- The index is too small
@@explain
Build a second index beside it, compare, then switch.

@@quiz f6 type=mc lesson=s21-m01-l04
A document is withdrawn from a user's rights. When must the assistant no longer quote it to them?

@@options
- After the next nightly index run
- When the cache expires
+ At once: rights are checked with the current state when searching, not with a copy from yesterday
- Never, since it has already been indexed
@@explain
Content may be a few minutes old, but rights may not.

@@quiz f7 type=scenario lesson=s21-m01-l05
Invoices are read, checked against orders and booked. The steps are always the same. Which shape?

@@options
- A free agent with 20 tools
+ A fixed chain with checks, and a person for the unclear cases
- Three agents who discuss
- A chat
@@explain
Freedom is only worth it if the path isn't known beforehand. Here, it is.

@@quiz f8 type=mc lesson=s21-m01-l06
Why should the state of an agent's run be outside its process?

@@options
- So that it takes up less memory
- Because databases are faster
- For the statistics
+ So that another worker can carry on after a crash, a deployment or a wait of days
@@explain
The process may disappear at any time. The history may not.

@@quiz f9 type=mc lesson=s21-m02-l01
What's the advantage of features naming a **task** instead of a model?

@@options
+ Which model serves it can be changed in one place, with its own evaluation per task
- The answers get shorter
- The models get faster
- No evaluation is needed any more
@@explain
The catalogue knows models, conditions and end dates. The features don't need to.

@@quiz f10 type=predict lesson=s21-m02-l02
```python
load, reserved = [20, 80, 120, 60], 70
print(sum(min(x, reserved) for x in load), sum(max(0, x - reserved) for x in load))
```

@@options
- `280 0`
- `210 70`
- `280 60`
+ `220 60`
@@explain
220 run on the reserved capacity, 60 spill over. In the first hour, 50 are left unused.

@@quiz f11 type=scenario lesson=s21-m02-l03
A bank wants to be a customer: its own keys, processing in the EU, deletion with proof. You have 200 small customers on a shared system. What do you suggest?

@@options
- Turn the bank down
- Rebuild everything for all 200
+ The bank gets its own instance, with the same code and the same rollout
- Put the bank on the shared system with a filter
@@explain
The degree of separation is a choice per customer.

@@quiz f12 type=mc lesson=s21-m02-l04
Capacity 100, customers want 10, 30 and 200. What does each get under max-min fairness?

@@options
- 33, 33, 33
+ 10, 30, 60
- 4, 13, 83
- 10, 30, 200
@@explain
Small wishes are fulfilled in full, and the rest goes to the one who's still hungry.

@@quiz f13 type=debug lesson=s21-m02-l04
One customer's file makes a worker crash. The job is repeated, and soon all of the workers are down. Which two measures belong here?

@@options
- More memory and more workers
- Longer time limits and more repeats
- A new customer number and an email
+ Quarantine after a few attempts, and a small fixed hand of workers per customer
@@explain
The first ends the repeating, the second limits whom it can affect.

@@quiz f14 type=mc lesson=s21-m02-l05
The first cache has a hit rate of 60%, the second one behind it 50%. What share of requests reaches the source?

@@options
+ 20%
- 10%
- 50%
- 30%
@@explain
0.4 × 0.5. Only what the first one doesn't have reaches the second.

@@quiz f15 type=debug lesson=s21-m02-l05
After a restart of the cache, the database collapses. What was missing from the design?

@@options
- A larger cache
- A longer lifetime
+ A limit in front of the database, and preloading of the most popular keys
- Shorter keys
@@explain
With a 95% hit rate, the database suddenly sees 20 times the load.

@@quiz f16 type=scenario lesson=s21-m02-l06
A pharmacy wants a semantic cache for questions about medicines: "It would save 30%." What do you say?

@@options
- Yes, with a threshold of 0.9
+ No: one confused number or "not" is expensive here; rather prompt caching and a checked list of frequent questions
- Yes, but only at night
- Yes, with a longer lifetime
@@explain
The cost of a wrong hit decides, not the hit rate.

@@quiz f17 type=mc lesson=s21-m03-l01
What allows you to rebuild a search index at any time?

@@options
- A daily copy of the index
- Two indexes
- A fast network
+ That the texts, rights and changes are stored completely elsewhere, as the truth
@@explain
Then the index is only a catalogue.

@@quiz f18 type=predict lesson=s21-m03-l02
```python
shards = {0: 900, 1: 100, 2: 80, 3: 120}
print(round(max(shards.values()) / (sum(shards.values()) / 4), 1))
```

@@options
- `1.0`
- `4.0`
+ `3.0`
- `9.0`
@@explain
The fullest shard has three times the average: probably a very large customer that needs a place of its own.

@@quiz f19 type=mc lesson=s21-m03-l03
800,000 documents with 1,500 tokens each, quota 2 million tokens per minute. How long does it take at least?

@@options
+ 10 hours
- 1 hour
- 100 hours
- It depends on the number of workers
@@explain
1.2 billion / 2 million = 600 minutes. No worker changes that.

@@quiz f20 type=debug lesson=s21-m03-l03
A run has been at 99% for three hours. One worker is still working on a file with 9,000 pages. What do you change?

@@options
- More workers
- A longer time limit
- Smaller files first
+ Cut packages by pages, and start with the largest
@@explain
Then no package can hold up everyone at the end.

@@quiz f21 type=scenario lesson=s21-m03-l04
A worker freezes for two minutes, its job is given to another one, then it wakes up and saves its old result. What prevents damage?

@@options
- A faster network
+ The store refuses, because the job now has a higher number
- The worker asks beforehand whether it's still allowed to
- A lock without an end
@@explain
Asking isn't enough, since the next pause can come right after the question.

@@quiz f22 type=mc lesson=s21-m03-l05
Which change usually improves availability at the lowest cost?

@@options
- A second region
- Larger machines
+ Turning a hard dependency into a soft one
- An additional load balancer
@@explain
The answer then comes without the extra, instead of not at all.

@@quiz f23 type=mc lesson=s21-m03-l05
What does "static stability" mean?

@@options
+ If a zone fails, what's already running is enough, without anything having to be started
- The system never changes
- The IP addresses are fixed
- All zones have the same version
@@explain
At the moment of the failure, everybody wants new machines.

@@quiz f24 type=debug lesson=s21-m03-l06
A provider was slow for one minute. The overload in your system lasts two hours. The gateway tries 3 times, the app 4 times. What do you change first?

@@options
- 5 attempts in the app
- Longer time limits
- More servers
+ Only one layer repeats, with a budget
@@explain
12 calls per request keep the overload alive.

@@quiz f25 type=predict lesson=s21-m04-l01
```python
a, b = (0.01, 0.5), (0.08, 0.9)
human = 2
print([round(c + (1 - s) * human, 2) for c, s in (a, b)])
```

@@options
- `[0.01, 0.08]`
+ `[1.01, 0.28]`
- `[1.0, 0.2]`
- `[0.51, 0.98]`
@@explain
The eight times more expensive call makes the case almost four times cheaper.

@@quiz f26 type=mc lesson=s21-m04-l01
An agent takes 24 steps. Which measure probably saves the most?

@@options
+ Fewer steps, through tools that do more in one go
- Shorter tool names
- A different font
- Asking for a discount of 10%
@@explain
The history is sent at each step, so the costs grow more or less with the square.

@@quiz f27 type=scenario lesson=s21-m04-l02
40% of the bill is a nightly evaluation, 35% is chat input, 25% output. What's first?

@@options
- Train an own model
- Shorten all answers to one sentence
+ Run the evaluation only after changes and as a batch, then the order of the prompt
- Remove the evaluation
@@explain
Both without a risk for the users, and together, they work on 75% of the bill.

@@quiz f28 type=mc lesson=s21-m04-l03
The search takes 200 ms, and in parallel the profile takes 350 ms. The search is made twice as fast. What does that bring?

@@options
- 100 ms
- 200 ms
- 50 ms
+ Nothing, the profile is on the longest path
@@explain
Only shortening the longest path helps.

@@quiz f29 type=mc lesson=s21-m04-l04
Why can't you calculate the p99 of the whole from the average of the p99 of ten servers?

@@options
+ Percentiles can't be added or averaged, only the counts behind them can
- Ten is too few
- Because p99 is secret
- You can, if the servers are the same size
@@explain
One ill server with little traffic distorts it in one direction or the other.

@@quiz f30 type=predict lesson=s21-m04-l04
```python
print(round(1 - 0.98 ** 25, 2))
```

@@options
- `0.02`
- `0.5`
+ `0.4`
- `0.98`
@@explain
With 2% slow calls, four in ten runs with 25 calls meet at least one.

@@quiz f31 type=debug lesson=s21-m04-l05
Throughput: 4 copies 400, 8 copies 720, 16 copies 800, 32 copies 610. What's the diagnosis?

@@options
- Too little memory
+ The copies have to agree with each other, and the effort grows with the number of pairs
- The load test was too short
- The copies are different
@@explain
A curve that falls is the sign. Less agreeing, or several small groups.

@@quiz f32 type=mc lesson=s21-m04-l06
What does a router in front of cells do if the source of its table fails?

@@options
- It stops at once
- It distributes the customers at random
- It deletes the table
+ It carries on with the last known table
@@explain
Customers rarely move. An old table is nearly always right.

@@quiz f33 type=predict lesson=s21-m05-l01
```python
print(round((1 - 0.9995) * 30 * 24 * 60, 1), round(0.9995 * 0.9995, 4))
```

@@options
+ `21.6 0.999`
- `2.2 0.9995`
- `43.2 0.999`
- `21.6 0.9999`
@@explain
Two such parts in a row turn 22 minutes into 43.

@@quiz f34 type=mc lesson=s21-m05-l01
Three copies are calculated to have 99.9999%, but reality shows 99.9%. What's the most likely reason?

@@options
- Three is an odd number
- The calculation has a rounding error
+ They share something: settings, a deployment, a certificate, a region
- The copies are too new
@@explain
The formula assumes independence. The common cause sets the ceiling.

@@quiz f35 type=scenario lesson=s21-m05-l02
The error budget is used up on the 12th of the month. On the 13th, a new feature is to be released. What applies?

@@options
- The one who shouts loudest decides
+ What the policy says that was agreed on beforehand: only repairs, and first the most frequent cause
- The budget is increased
- The feature is released at night
@@explain
That's why it's written down before anyone has a feature in their hands.

@@quiz f36 type=mc lesson=s21-m05-l02
In a sample of 40 answers, 38 are right. Target: 90%. What's known?

@@options
- The target has been kept with certainty
- The target has been broken
- 95% is the true value
+ It looks good, but the true value could also be under 90%
@@explain
With 40, the interval goes from about 83 to 99%.

@@quiz f37 type=mc lesson=s21-m05-l03
When does a trial have no value?

@@options
+ When every possible result would lead to the same decision
- When it's cheap
- When it only takes a day
- When it could give a surprising result
@@explain
Surprises are precisely what makes it valuable, provided that you act on them.

@@quiz f38 type=debug lesson=s21-m05-l03
"Data processed abroad" got 2 of 10 points, but the option won because of its price, although the contract forbids it. What was done wrong?

@@options
- The price had too few points
- 10 points are too many
+ A condition was treated as a preference
- Too few options
@@explain
Conditions are checked first, with yes or no.

@@quiz f39 type=scenario lesson=s21-m05-l04
You have ten minutes to check a 30-page design. What do you do?

@@options
- Read the summary and nod
+ Recalculate three things: times added up, peak against quota, availabilities multiplied
- Look for spelling mistakes
- Count the diagrams
@@explain
In most designs, at least one of these doesn't fit with the promise.

@@quiz f40 type=mc lesson=s21-m05-l04
What do you do with a good idea that isn't needed yet, such as a second region?

@@options
- Build it as a precaution
- Forget it
- Promise it to all customers
+ Record it as a decision "not now", with a figure that reports when it's time
@@explain
That way, it costs nothing, and nobody has to remember it.

@@exercise c1 level=challenge lesson=s21-m03-l02 title="An index in pieces that lags behind"
Combines truth and copies, shards, tenants and honest gaps. Write a class `Index(shards, copies)`. Document `doc` (number) belongs to shard `doc % shards`. Every shard has a log and `copies` copies (0 …), each with its own position.

- `write(doc, tenant, score)` appends to the shard's log (`score = None`: deleted).
- `sync(shard, copy, n)` → applies up to `n` entries, returns the number (0 if this copy is down). `lag(shard, copy)` → entries not yet applied.
- `fail(shard, copy)`, `back(shard, copy)`: a failed copy keeps its state.
- `search(tenant, k, max_lag)` → `{"hits", "answered", "of"}`: for each shard, the running copy with the smallest lag (tie: lower number), if this is `<= max_lag`; otherwise, the shard is missing. `hits`: the best `k` as `(score, doc)` of this tenant only, score descending, then `doc` ascending.
- `rebuild(shard, copy)`: brings a copy to the current state from the latest entry per document (not entry by entry), and makes it run again. → number of documents stored.
- `behind(max_lag)` → sorted list `(shard, copy)` of the running copies with a larger lag.
@@starter
class Index:
    def __init__(self, shards, copies):
        pass
@@check
x = Index(2, 2); x.write(2, "a", .9); x.write(3, "a", .8); x.write(4, "b", .99); assert x.lag(0, 0) == 2 and x.sync(0, 0, 9) == 2 and x.sync(1, 0, 9) == 1 and x.search("a", 5, 0) == {"hits": [(.9, 2), (.8, 3)], "answered": 2, "of": 2}
x.fail(0, 0); assert x.search("a", 5, 0) == {"hits": [(.8, 3)], "answered": 1, "of": 2} and x.sync(0, 0, 9) == 0 and x.sync(0, 1, 1) == 1 and x.search("a", 5, 1) == {"hits": [(.9, 2), (.8, 3)], "answered": 2, "of": 2} and x.search("a", 1, 1)["hits"] == [(.9, 2)] and x.search("b", 5, 1)["hits"] == []
x.write(2, "a", None); assert x.lag(0, 1) == 2 and x.sync(0, 1, 9) == 2 and x.search("a", 5, 1)["hits"] == [(.8, 3)] and x.search("b", 5, 0)["hits"] == [(.99, 4)]; x.back(0, 0); assert x.lag(0, 0) == 1 and x.behind(0) == [(0, 0), (1, 1)] and x.search("a", 5, 5)["hits"] == [(.8, 3)]
x.write(5, "a", .8); x.write(3, "b", .1); x.fail(1, 1); assert x.rebuild(1, 1) == 2 and x.lag(1, 1) == 0 and x.search("a", 5, 0)["hits"] == [(.8, 5)] and x.search("b", 5, 0) == {"hits": [(.99, 4), (.1, 3)], "answered": 2, "of": 2}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m03-l03 title="The night run next to the chat"
Combines quotas, classes of urgency, fairness and forecasts. `chat`: tokens per minute that the chat uses; `quota`: tokens per minute; `keep`: reserve that always remains free; `size`: tokens per package. In minute `t`, `max(0, (quota − chat[t] − keep) // size)` packages can run.

- `room(chat, quota, keep, size)` → list of the packages possible per minute.
- `night(chat, quota, keep, size, work, start=0)` → `(end, used)`: `work` packages from minute `start` on; `used`: packages run per minute from `start` until the end (or until the end of `chat`); `end` = number of the minute after which everything is finished + 1, `None` if it isn't enough.
- `latest(chat, quota, keep, size, work, deadline)` → latest start minute with `end <= deadline`, `None` if none.
- `finished(chat, quota, keep, size, backlog)`: `backlog`: dict customer → packages. The places are handed out one by one in turn (order of the customers by name; the next minute carries on after the last one served; whoever has nothing left is skipped). → dict customer → minute in which its last package runs (`None` if not finished; customers with 0 packages are left out).
- `keep_for(chats, quota, share)`: `chats`: list of past nights (each a list). → smallest reserve so that in at least the share `share` of all changes from one minute to the next, the chat's increase is covered (`max(0, increase)`; position `ceil(share · n)` of the ascending list).
@@starter
def room(chat, quota, keep, size):
    pass

def night(chat, quota, keep, size, work, start=0):
    pass

def latest(chat, quota, keep, size, work, deadline):
    pass

def finished(chat, quota, keep, size, backlog):
    pass

def keep_for(chats, quota, share):
    pass
@@check
C = [50, 90, 20, 0, 100]; assert room(C, 100, 10, 20) == [2, 0, 3, 4, 0]
assert night(C, 100, 10, 20, 6) == (4, [2, 0, 3, 1]) and night(C, 100, 10, 20, 9) == (4, [2, 0, 3, 4]) and night(C, 100, 10, 20, 10) == (None, [2, 0, 3, 4, 0]) and night(C, 100, 10, 20, 3, 2) == (3, [3]) and night(C, 100, 0, 20, 2) == (1, [2])
assert latest(C, 100, 10, 20, 6, 4) == 2 and latest(C, 100, 10, 20, 4, 5) == 3 and latest(C, 100, 10, 20, 9, 3) is None
assert finished(C, 100, 10, 20, {"b": 1, "a": 3, "c": 2, "z": 0}) == {"a": 3, "b": 0, "c": 2} and finished(C, 100, 10, 20, {"a": 9, "b": 1}) == {"a": None, "b": 0}, finished(C, 100, 10, 20, {"b": 1, "a": 3, "c": 2, "z": 0})
assert keep_for([[0, 10, 5, 45], [7, 7]], 100, .5) == 0 and keep_for([[0, 10, 5, 45], [7, 7]], 100, .75) == 10 and keep_for([[0, 10, 5, 45], [7, 7]], 100, 1) == 40
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m03-l05 title="Levels, deadline and budget in one"
Combines levels of service, time budgets and targets. Write a class `Service(levels, calm, limit, target)`; `levels`: list `(name, dict step → usual ms)`, best first; the last one has no steps. `limit`: ms for the whole request. `target`: share of the requests that should get the best level.

- `report(step, ok, now)`: a step is **healthy** if it has never been reported as bad, or has been good without interruption for at least `calm` seconds.
- `explain(now, spent)` → list `(level, reason)` for the levels in order up to the one that's possible: reason = the first step (by name) that isn't healthy; otherwise `"time"` if the sum of its steps is greater than `limit − spent`; `None` for the possible one (the last level is always possible).
- `choose(now, spent)` → name of the possible level; counts it.
- `counts` → dict level → number (only those chosen); `left()` → remaining budget: `1 − (not the best) / ((1 − target) · all)` (3 decimals; without requests 1.0).
- `culprit()` → the most frequent reason why the **best** level wasn't possible, over all `choose` calls (tie: by name), `None` if there was none.
@@starter
class Service:
    def __init__(self, levels, calm, limit, target):
        pass
@@check
s = Service([("full", {"search": 150, "rerank": 200, "big": 700}), ("plain", {"search": 150, "big": 700}), ("small", {"search": 150, "tiny": 300}), ("rest", {})], 60, 1200, .5)
assert s.left() == 1 and s.culprit() is None and [s.choose(0, x) for x in (0, 150, 200, 400, 900)] == ["full", "full", "plain", "small", "rest"] and s.explain(0, 400) == [("full", "time"), ("plain", "time"), ("small", None)] and s.left() == -.2, s.left()
s.report("rerank", False, 10); assert s.explain(10, 400) == [("full", "rerank"), ("plain", "time"), ("small", None)] and s.choose(10, 0) == "plain" and s.culprit() == "time"
s.report("rerank", True, 20); s.report("rerank", True, 70); assert s.choose(79, 0) == "plain" and s.choose(80, 0) == "full"; s.report("search", False, 90); s.report("big", False, 90); assert s.explain(90, 0) == [("full", "big"), ("plain", "big"), ("small", "search"), ("rest", None)] and s.choose(90, 0) == "rest"
assert s.counts == {"full": 3, "plain": 3, "small": 1, "rest": 2} and s.left() == -.333 and s.culprit() == "time", (s.counts, s.left())
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s21-m05-l04 title="The cheapest design that keeps its promises"
Combines times, availability, limits, costs and trade-offs. `parts`: dict part → list of options `{"name", "ms", "up", "cost", "limit", "fixed"}` (cost per request, limit in requests per second, fixed costs per month). All parts run one after the other, and all are needed. `promise`: dict `{"ms", "up", "peak", "requests"}` (requests per month).

- `check(parts, chosen, promise)`: `chosen`: dict part → index. → sorted list of the broken promises from `"ms"`, `"peak"`, `"up"`.
- `price(parts, chosen, promise)` → costs per month (2 decimals).
- `best(parts, promise)` → `chosen` of the cheapest design that breaks nothing (tie: the first one by the tuple of the indexes in the order of the part names); `None` if there's none.
- `lasts(parts, chosen, promise, growth)` → how many whole months the peak can grow by the factor `growth` per month until the smallest limit is exceeded (`None` if `growth <= 1`).
- `fragile(parts, promise, factor)` → sorted keys of the promise for which tightening **alone** changes the best design: `ms / factor`, `peak · factor`, `requests · factor`, `up → 1 − (1 − up) / factor`.
@@starter
def check(parts, chosen, promise):
    pass

def price(parts, chosen, promise):
    pass

def best(parts, promise):
    pass

def lasts(parts, chosen, promise, growth):
    pass

def fragile(parts, promise, factor):
    pass
@@check
o = lambda name, ms, up, cost, limit, fixed: {"name": name, "ms": ms, "up": up, "cost": cost, "limit": limit, "fixed": fixed}
P = {"search": [o("s1", 200, .999, .001, 20, 0), o("s2", 100, .9995, .0005, 100, 300)], "model": [o("m1", 900, .995, .004, 10, 0), o("m2", 700, .999, .008, 50, 0), o("m3", 400, .998, .002, 30, 900)]}; W = {"ms": 1100, "up": .99, "peak": 8, "requests": 100_000}; D = lambda s, m: {"search": s, "model": m}
assert check(P, D(0, 0), W) == [] and check(P, D(0, 0), {**W, "ms": 1099, "up": .995, "peak": 11}) == ["ms", "peak", "up"] and price(P, D(0, 0), W) == 500 and price(P, D(0, 2), W) == 1200
assert best(P, W) == D(0, 0) and best(P, {**W, "peak": 15}) == D(0, 1) and best(P, {**W, "ms": 1000}) == D(1, 0) and best(P, {**W, "requests": 1_000_000}) == D(1, 2) and best(P, {**W, "up": .996}) == D(0, 1) and best(P, {**W, "up": .9999}) is None
assert lasts(P, D(0, 0), W, 1.1) == 2 and lasts(P, D(0, 0), W, 1) is None and lasts(P, D(0, 0), W, 2) == 0 and lasts(P, D(1, 1), W, 2) == 2
assert fragile(P, W, 2) == ["ms", "peak", "up"] and fragile(P, W, 1.25) == ["ms"], fragile(P, W, 1.25)
print("✓ Challenge 4 passed")
