@@meta
id: s21-m02-exam
title: "Many Models, Many Customers Exam"

@@section intro
This exam checks whether you can choose models by rules, spread load over quotas, separate customers to the right degree, protect them from each other, and use caches where they help.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s21-m02-l01
What's the difference between a condition and a preference when choosing a model?

@@options
- None, both are added up as points
+ A condition removes a model from the list, however good the rest is; a preference orders those that remain
- Preferences come first
- Conditions only apply to cheap models
@@explain
"Processed in the EU" can't be balanced out by a low price.

@@quiz x2 type=scenario lesson=s21-m02-l01
A provider announces that a model will be switched off in three months. In your code, its name occurs in 40 places. What should have been different?

@@options
- Never using models that can be switched off
- Fewer features
+ Features name a task, and one catalogue with versions, properties and end dates decides which model serves it
- A longer contract
@@explain
Then the change is one line, an evaluation per task and a gradual rollout.

@@quiz x3 type=predict lesson=s21-m02-l01
```python
models = [("a", 0.90, 4.0), ("b", 0.86, 1.0), ("c", 0.70, 0.2)]
good = [m for m in models if m[1] >= 0.85]
print(min(good, key=lambda m: m[2])[0])
```

@@options
- `a`
- `c`
- an error
+ `b`
@@explain
First the minimum quality, then the lowest price among those that remain.

@@quiz x4 type=mc lesson=s21-m02-l02
You have reserved throughput and pay-per-use. In which order do you use them?

@@options
+ Reserved first, since it's already paid for, and the rest by use
- By use first, and the reserved one as a reserve
- Always half and half
- At random
@@explain
Every token that goes past the reserved capacity while it's free is paid for twice.

@@quiz x5 type=debug lesson=s21-m02-l02
Requests are spread evenly over four deployments. Since then, the bill for input tokens has risen considerably. Why?

@@options
- Four deployments cost four times the base fee
- The answers have become longer
- The tokeniser is different
+ The follow-up requests of a conversation land on different deployments, and the prompt cache no longer matches
@@explain
Keep a conversation at the same place as long as there's room.

@@quiz x6 type=predict lesson=s21-m02-l02
```python
quotas = {"own": 100, "eu": 300}
used = {"own": 90, "eu": 150}
free = {k: (quotas[k] - used[k]) / quotas[k] for k in quotas}
print(max(free, key=free.get), free["own"])
```

@@options
- `own 0.1`
+ `eu 0.1`
- `eu 0.5`
- `own 0.9`
@@explain
"eu" still has half of its quota, "own" only a tenth.

@@quiz x7 type=mc lesson=s21-m02-l02
Two of your deployments belong to the same account and share a quota. What does that mean for your protection against failures?

@@options
- It's doubled
- It depends on the region's name
+ Against a full quota, the second one doesn't help at all
- It gets worse with every request
@@explain
Independence is a property of what they share, not of the number of entries in the list.

@@quiz x8 type=mc lesson=s21-m02-l03
What's the advantage of "shared, but with partitions per customer" over "everything of their own"?

@@options
- No mistake can lead to a leak
+ One operation for everyone, with good separation of the data and simple deletion
- Every customer can have their own version
- No key is needed
@@explain
It's in the middle: cheaper than separate, safer than a filter that someone can forget.

@@quiz x9 type=scenario lesson=s21-m02-l03
A customer leaves and demands proof that everything has been deleted. What makes that easy?

@@options
- A long backup period
- A list of employees
- An email to all teams
+ A map of all places with their data, a partition per customer, and an own key that is destroyed
@@explain
Indexes, caches, traces, backups and exports are on the map. The destroyed key also reaches the backups.

@@quiz x10 type=debug lesson=s21-m02-l03
Each customer sees only their own documents in search. Yet in a chat, a sentence from another customer's document appears. The search is correct. Where do you look first?

@@options
+ In the cache: is the customer missing from the key?
- In the model's training data
- In the tokeniser
- In the browser
@@explain
Every layer that keeps something needs the customer in its key.

@@quiz x11 type=mc lesson=s21-m02-l03
300 small customers and 3 large ones with special requirements. Which design is sensible?

@@options
- Everything of their own for all 303
- Everything shared by all 303
+ Shared for the small ones, their own for the three, with the same code and the same rollout
- Two different products
@@explain
The degree of separation is chosen per customer and per layer, not once for all.

@@quiz x12 type=predict lesson=s21-m02-l04
```python
capacity, wants = 120, {"a": 20, "b": 70, "c": 70}
rest = capacity - wants["a"]
print(rest / 2, capacity / 3)
```

@@options
- `40.0 40.0`
- `60.0 40.0`
- `50.0 60.0`
+ `50.0 40.0`
@@explain
a gets their 20. The remaining 100 are divided between the other two.

@@quiz x13 type=mc lesson=s21-m02-l04
What does a fair queue have to count so that nobody gains an advantage by putting everything into one large request?

@@options
- The number of requests
+ The work, for example tokens, with the difference settled afterwards
- The number of users
- The length of the customer's name
@@explain
60,000 tokens in one request are as much work as 120 requests of 500.

@@quiz x14 type=mc lesson=s21-m02-l04
20 workers, every customer has a fixed random hand of 4. One customer takes all of theirs down. What's true for most of the others?

@@options
+ They lose one worker or none, and carry on with the rest
- They're down completely
- They get the bad customer's workers
- Nothing changes for anybody
@@explain
There are 4,845 hands. The same one is rare, but clients have to switch within their hand.

@@quiz x15 type=scenario lesson=s21-m02-l04
At night, one customer uses 90% of the capacity. Nobody else wants anything. What should a good design do?

@@options
- Slow them down to their fair share
- Send them an error
+ Let them: shares only count when it's tight, up to their limit
- Switch off the rest of the capacity
@@explain
Idle capacity helps no one. If somebody else comes, the share applies.

@@quiz x16 type=predict lesson=s21-m02-l05
```python
t1, h1, t2, h2, source = 1, 0.5, 10, 0.5, 400
print(t1 + (1 - h1) * (t2 + (1 - h2) * source))
```

@@options
- `205.5`
+ `106.0`
- `411.0`
- `101.0`
@@explain
1 + 0.5 × (10 + 200): only a quarter of the requests reach the source.

@@quiz x17 type=mc lesson=s21-m02-l05
How do you find out how large a cache should be?

@@options
- As large as the budget allows
- By the size of the database
- 1 GB is always right
+ Replay a log of the keys for several sizes, and look at where the curve becomes flat
@@explain
The popularity of your keys decides, and it's in the log.

@@quiz x18 type=debug lesson=s21-m02-l05
The provider's prompt cache never matches, although all prompts have the same 5,000 tokens of rules. What's the most likely cause?

@@options
- The rules are too long
- The cache is only for images
+ Something changing, such as the time or the user's name, comes before the rules
- The answers are too short
@@explain
Only identical **beginnings** match. Put everything that changes at the end.

@@quiz x19 type=mc lesson=s21-m02-l06
Which two questions will a semantic cache with only a threshold confuse most easily?

@@options
+ "Return within 14 days?" and "Return within 40 days?"
- "Return within 14 days?" and "How do I change my password?"
- "Opening hours?" and "I'd like a refund"
- "Hello" and "What does shipping cost?"
@@explain
Same topic, almost the same words, a different answer. That's why numbers are compared separately.

@@quiz x20 type=scenario lesson=s21-m02-l06
A hit saves 1 cent, a wrong answer costs 4 dollars. In a test with 200 pairs above the threshold, two were wrong. Your decision?

@@options
- Go live, 1% is little
- Go live, but with a longer lifetime
- Lower the threshold for more hits
+ Don't use it: only 1 in 400 may be wrong, and it's at least four times as many
@@explain
0.01 / 4 = 0.25%. Measured: 1%, and the upper limit is even higher.

@@quiz x21 type=mc lesson=s21-m02-l06
Why do you let the model answer 2% of the cache hits anyway?

@@options
- To keep the model warm
+ To know the running share of wrong hits
- To make the cache larger
- To use up the quota
@@explain
Nobody sees a wrong hit in the hit rate. You need a sample.

@@exercise c1 level=challenge lesson=s21-m02-l02 title="A policy with a place for everyone"
`catalogue`: list of dicts `{"name", "quality": {task: value}, "price", "regions": set, "window", "quota", "ends"}` (`price` per 1,000 tokens, `quota` in tokens per minute, `ends`: day number or `None`).
A request: `{"id", "task", "tokens", "region" (or None), "class"}` with class `"chat"` or `"batch"`.

- `allowed(catalogue, request, minimum, day)` → list of names, cheapest first (tie: by name): region fits (`None`: any), `tokens <= window`, `quality.get(task, 0) >= minimum[task]`, and not ended (`day < ends`).
- `assign(catalogue, requests, minimum, day, reserve)` → dict id → name, `"later"` or `"impossible"`. All requests are from the same minute. First the `chat` requests, then `batch`, each in the given order. Each goes to the first allowed model that has enough of its quota left; `batch` has to leave the share `reserve` of each quota free. Nothing allowed: `"impossible"`; allowed, but full: `"later"`.
- `bill(catalogue, requests, result)` → costs of those that were assigned.
- `ending(catalogue, requests, minimum, day, days)` → sorted list of the tasks of requests that have an allowed model today, but none in `days` days.
@@starter
def allowed(catalogue, request, minimum, day):
    pass

def assign(catalogue, requests, minimum, day, reserve):
    pass

def bill(catalogue, requests, result):
    pass

def ending(catalogue, requests, minimum, day, days):
    pass
@@check
C = [{"name": "big", "quality": {"chat": .9, "sort": .95}, "price": 5, "regions": {"eu", "us"}, "window": 100_000, "quota": 10_000, "ends": None}, {"name": "small", "quality": {"chat": .7, "sort": .9}, "price": 1, "regions": {"us"}, "window": 8_000, "quota": 5_000, "ends": 100}, {"name": "old", "quality": {"law": .8}, "price": 1, "regions": {"eu"}, "window": 8_000, "quota": 9_000, "ends": 50}]
M = {"chat": .85, "sort": .85, "law": .75}; Q = lambda i, task, tokens, region=None, k="chat": {"id": i, "task": task, "tokens": tokens, "region": region, "class": k}
assert allowed(C, Q(1, "sort", 10), M, 1) == ["small", "big"] and allowed(C, Q(1, "sort", 10, "eu"), M, 1) == ["big"] and allowed(C, Q(1, "sort", 9000), M, 1) == ["big"] and allowed(C, Q(1, "sort", 10), M, 100) == ["big"] and allowed(C, Q(1, "chat", 10), M, 1) == ["big"]
R = [Q("b1", "sort", 4000, k="batch"), Q("c1", "sort", 2000), Q("b2", "sort", 2000, k="batch"), Q("c2", "chat", 3000), Q("x", "law", 10, "us"), Q("b3", "sort", 3000, k="batch"), Q("c3", "sort", 3500)]
a = assign(C, R, M, 1, .2); assert a == {"c1": "small", "c2": "big", "x": "impossible", "c3": "big", "b1": "later", "b2": "small", "b3": "later"}, a
assert abs(bill(C, R, a) - 36.5) < 1e-9 and assign(C, R, M, 1, 0)["b1"] == "later" and assign(C, R, M, 1, 0)["b3"] == "big" and bill(C, [], {}) == 0
assert ending(C, [Q(1, "law", 5), Q(2, "sort", 5), Q(3, "chat", 5), Q(4, "law", 9)], M, 40, 10) == ["law"] and ending(C, [Q(1, "law", 5)], M, 40, 9) == [] and ending(C, [Q(1, "law", 5)], M, 50, 9) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m02-l04 title="Who disturbed whom?"
A log of finished jobs: list of dicts `{"customer", "came", "start", "end", "tokens"}`, processed at `places` places.

- `suffered(log)` → dict customer → total waiting time (`start − came`).
- `blame(log, customer)` → dict other customer → seconds of the places that they occupied **while** jobs of `customer` were waiting. (For each waiting job, the overlap of `[came, start)` with `[start, end)` of each job of another customer; added up over all.)
- `noisy(log, share)` → sorted customers who used more than `share` of all tokens and for whom somebody else has waited because of them (some `blame` > 0).
- `replay(log, places, most)` → the same log with a new `start`/`end` (list in the order of the log): at each moment, the next free place takes the waiting job with the earliest `came` (tie: order in the log) whose customer currently occupies fewer than `most` places. The duration (`end − start`) remains. If nobody may start, wait until the next event.
@@starter
def suffered(log):
    pass

def blame(log, customer):
    pass

def noisy(log, share):
    pass

def replay(log, places, most):
    pass
@@check
J = lambda c, came, start, end, tokens=1: {"customer": c, "came": came, "start": start, "end": end, "tokens": tokens}
L = [J("big", 0, 0, 10, 50), J("big", 0, 0, 10, 50), J("small", 2, 10, 11, 5), J("big", 1, 10, 20, 50), J("mid", 3, 11, 13, 10)]
assert suffered(L) == {"big": 9, "small": 8, "mid": 8} and blame(L, "small") == {"big": 16} and blame(L, "mid") == {"big": 15, "small": 1} and blame(L, "big") == {}, (blame(L, "small"), blame(L, "mid"))
assert noisy(L, .5) == ["big"] and noisy(L, .95) == [] and noisy(L, .02) == ["big", "small"] and noisy([], .5) == []
r = replay(L, 2, 1); assert [(j["start"], j["end"]) for j in r] == [(0, 10), (10, 20), (2, 3), (20, 30), (3, 5)] and suffered(r) == {"big": 29, "small": 0, "mid": 0}, r
f = replay(L, 2, 2); assert [(j["start"], j["end"]) for j in f] == [(0, 10), (0, 10), (10, 11), (10, 20), (11, 13)] and L[1]["start"] == 0 and replay([], 1, 1) == []
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m02-l05 title="An answer from the right layer"
Write a class `Layers(clock, normal, similar, facts, threshold, sizes)` with three layers: `"exact"` (key: normalised question), `"near"` (similar question), and the model. `normal(q)`, `similar(a, b)` and `facts(q)` are functions; `sizes`: entries per tenant that are kept in the shared store.

- `ask(tenant, version, question, model, lifetime)` → `(answer, layer)` with layer `"exact"`, `"near"` or `"model"`. Only entries of the same tenant and the same version whose age is `< lifetime they were stored with` count. `"near"`: `similar(question, stored original question) >= threshold` and the same `facts`; the most similar (tie: the more recent). `model(question)` → answer or `None` (error: nothing is stored, return `(None, "model")`).
- Only answers from the model are stored. An entry that has already been stored for the same tenant, version and normalised question is replaced. Afterwards: if the tenant has more than `sizes` entries, the one unused for longest is removed (storing and every hit count as use).
- `rates()` → dict layer → share of all calls to `ask` (3 decimals; without calls: `{}`).
- `purge(tenant)` → number of entries removed (all of the tenant's, all versions).
@@starter
class Layers:
    def __init__(self, clock, normal, similar, facts, threshold, sizes):
        pass
@@check
import re
t = [0]; norm = lambda q: " ".join(re.findall(r"\w+", q.lower())); sim = lambda a, b: len(set(norm(a).split()) & set(norm(b).split())) / len(set(norm(a).split()) | set(norm(b).split())); num = lambda q: re.findall(r"\d+", q)
calls = []; model = lambda q: calls.append(q) or f"A{len(calls)}"; L = Layers(lambda: t[0], norm, sim, num, .6, 2); assert L.rates() == {}
ask = lambda q, who="ada", v=1, m=model, life=100: L.ask(who, v, q, m, life)
assert ask("Return in 14 days?") == ("A1", "model") and ask("return in 14 days") == ("A1", "exact") and ask("return shoes in 14 days") == ("A1", "near") and ask("Return in 40 days?") == ("A2", "model") and ask("Return in 14 days?", "bob") == ("A3", "model") and ask("Return in 14 days?", v=2)[1] == "model"
assert ask("return in 40 days") == ("A2", "exact") and ask("return in 14 days") == ("A5", "model"), calls
assert ask("x y z", m=lambda q: None) == (None, "model") and ask("return in 40 days")[1] == "exact" and L.rates() == {"exact": .3, "near": .1, "model": .6}, L.rates()
t[0] = 100; assert ask("return in 14 days") == ("A6", "model") and L.purge("ada") == 2 and L.purge("ada") == 0 and L.purge("bob") == 1
u = Layers(lambda: 0, norm, sim, num, .5, 9); u.ask("a", 1, "one two three", lambda q: "first", 9); u.ask("a", 1, "seven two three four", lambda q: "second", 9); assert u.ask("a", 1, "two three", lambda q: "no", 9) == ("first", "near") and u.ask("a", 1, "one two three four five", lambda q: "third", 9) == ("first", "near")
print("✓ Challenge 3 passed")
