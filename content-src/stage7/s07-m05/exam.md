@@meta
id: s07-m05-exam
title: "Cost, Routing & Fallbacks Exam"

@@section intro
This exam checks whether you can compute and track costs, use prompt caching, work with budgets and batches, fall back safely, route requests to the right model, and put everything together in a gateway that you can test.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s07-m05-l01
OpenAI reports `input_tokens: 10000` with `cached_tokens: 9000`. How many tokens are billed at the full input price (nothing was written to the cache)?

@@options
- 19,000
- 10,000
- 9,000
+ 1,000
@@explain
Here the cached part is included in the total, so it must be subtracted.

@@quiz x2 type=predict lesson=s07-m05-l01
```python
usage = {"input": 2000, "cache_read": 10_000, "output": 300}
price = {"input": 4, "cache_read": 0.2, "output": 20}
print(sum(usage[k] * price[k] for k in usage))
```

@@options
+ `16000.0`
- `14000.0`
- `54000.0`
- `0.016`
@@explain
8,000 + 2,000 + 6,000 micro-dollars, so 1.6 cents.

@@quiz x3 type=debug lesson=s07-m05-l01
A cost report for a thinking model is far too low, compared with the bill. The code counts the tokens of the visible answer. What's missing?

@@options
- The tokens of the file names
- The discount for batches
+ The thinking tokens, which are billed as output
- The time zone
@@explain
Use the usage report of the response instead of counting yourself.

@@quiz x4 type=scenario lesson=s07-m05-l01
Model A costs $0.002 per attempt and succeeds in 25% of the cases. Model B costs $0.006 and succeeds in 96%. Which one is cheaper per solved task?

@@options
- A, since its price is a third
+ B: about $0.0063 against $0.008
- Both cost the same
- That can't be calculated
@@explain
0.002 / 0.25 = 0.008, and 0.006 / 0.96 = 0.00625. Checking the failures costs extra.

@@quiz x5 type=mc lesson=s07-m05-l02
What must be identical for a prompt cache hit?

@@options
- The user
- The length of the prompt
- The last message
+ The beginning of the prompt, token by token
@@explain
All stored values depend on everything before them.

@@quiz x6 type=debug lesson=s07-m05-l02
Tool definitions are generated from a Python `set` of names. The cache hit rate changes with each restart of the server. Why?

@@options
+ The order of a set of strings differs between processes, so the prefix differs
- Sets can't be converted to JSON
- Tools are never cached
- The restart deletes the provider's cache
@@explain
Sort the tools, so that they always appear in the same order.

@@quiz x7 type=predict lesson=s07-m05-l02
```python
write, read, n = 1.25, 0.05, 5
print(round((write + (n - 1) * read) / n, 2))
```

@@options
- `1.25`
- `0.05`
+ `0.29`
- `1.45`
@@explain
Five calls together cost 1.45 instead of 5, so 0.29 per call on average.

@@quiz x8 type=mc lesson=s07-m05-l02
What does a cache write surcharge mean for a prompt that's used only once?

@@options
- It's cheaper than without a cache
+ It's more expensive than without a cache
- There's no difference
- The answer gets worse
@@explain
You pay for storing without ever reading. So mark only what will be used again.

@@quiz x9 type=mc lesson=s07-m05-l03
Which information does **not** belong in a cost log?

@@options
- The feature
- The version of the prompt
- The internal customer ID
+ The user's e-mail address and the text of the prompt
@@explain
Many people read cost logs. IDs and labels are enough.

@@quiz x10 type=scenario lesson=s07-m05-l03
A batch of 1,000 requests is "completed", but 12 results are missing or contain errors. What do you do?

@@options
- Send all 1,000 again
- Ignore the 12
+ Collect these 12 by `custom_id` and send them again
- Fill the gaps with the neighbours' results
@@explain
Single requests can fail while the batch as a whole is finished.

@@quiz x11 type=predict lesson=s07-m05-l03
```python
limit, spent, open_calls = 10, 4, [3, 2]
print(spent + sum(open_calls) + 2 <= limit)
```

@@options
+ `False`
- `True`
- `2`
- `11`
@@explain
4 + 5 + 2 = 11. Without counting the reservations of running calls, the check would wrongly say yes.

@@quiz x12 type=mc lesson=s07-m05-l04
Which failure should **not** lead to a fallback?

@@options
- 529 overloaded
+ 400 because of an invalid schema
- A timeout before the first token
- 503
@@explain
It's a bug in your request. Report it.

@@quiz x13 type=debug lesson=s07-m05-l04
A circuit breaker opens every time one customer sends requests that are too long. All other customers then get the fallback. What's wrong?

@@options
- The pause is too short
- The customer pays too little
- The breaker needs more states
+ Failures caused by the request are counted as failures of the provider
@@explain
Only overload, server errors, timeouts and account problems say something about the provider.

@@quiz x14 type=mc lesson=s07-m05-l04
Why is a silent fallback impossible after half of a streamed answer?

@@options
- The connection can't be closed
- The fallback has no streaming
+ The user has already seen text, and the new model would start from the beginning
- The key is used up
@@explain
You can only fall back before the first visible token, or openly start again.

@@quiz x15 type=mc lesson=s07-m05-l05
What does a cascade need above all?

@@options
- Three providers
+ A cheap and reliable check of the answer
- A very large model as the first step
- Users who like to wait
@@explain
Without it, wrong answers of the small model pass, or right ones are thrown away.

@@quiz x16 type=predict lesson=s07-m05-l05
```python
small, large, share_small, bad_share, bad = 1, 20, 0.7, 0.05, 40
print(round(share_small * small + (1 - share_small) * large + bad_share * bad, 1))
```

@@options
- `6.7`
- `20.0`
- `21.0`
+ `8.7`
@@explain
0.7 + 6 + 2 = 8.7 per request, including the cost of bad answers. Always using the large model costs 20.

@@quiz x17 type=scenario lesson=s07-m05-l05
A bad answer from your medical assistant causes serious harm. What follows for the router's threshold?

@@options
+ The small model may only be used if it's almost certain to succeed
- The threshold should be 0.5
- The small model should get more requests
- Costs per token decide alone
@@explain
The higher the cost of a mistake, the closer the threshold is to 1.

@@quiz x18 type=mc lesson=s07-m05-l05
Why do you use a hash of the user ID to give a new model to 5% of the users?

@@options
- To hide the user's name
- Because random numbers are slow
+ So that each user always gets the same model, without a table
- To make the model better
@@explain
And if you raise the share to 25%, the first 5% stay in.

@@quiz x19 type=mc lesson=s07-m05-l06
Where does the budget check belong?

@@options
- Behind the HTTP call
+ Outside the retries and fallbacks, so that all attempts of a task count together
- In the browser
- In the prompt
@@explain
Otherwise each attempt gets the whole budget again.

@@quiz x20 type=scenario lesson=s07-m05-l06
All tests with your fake provider pass. In production, every request fails with "unknown parameter". Which test was missing?

@@options
- A test with more users
- A test with a faster clock
- A test of the log format
+ A contract test against the real API
@@explain
The fake accepted something that the provider rejects.

@@quiz x21 type=debug lesson=s07-m05-l06
The log of a gateway has no entries for failed calls, although there were many. The code writes the entry after the call, in the last line of the function. What's the fix?

@@options
- Write the log twice
- Catch and ignore all exceptions
+ Write the entry in a `finally` block
- Log only successes on purpose
@@explain
An exception leaves the function before the last line is reached.

@@exercise c1 level=challenge lesson=s07-m05-l01 title="The books must balance"
Write a class `Ledger(price_list)`. `price_list` is a list of `(model, valid_from, prices)`; `valid_from` is a date as text (`"2026-11-01"`), and `prices` has `input`, `cache_read`, `cache_write` and `output` in **micro-dollars per token as text** (such as `"0.10"`). For a call, the entry with the latest `valid_from` ≤ day of the call applies; if there's none, raise `KeyError`.

- `add(call)`: `call` has `id`, `day`, `model`, `provider`, `usage` (the raw report in the provider's dialect, see below). If the ID is already known, ignore it (return `False`), otherwise `True`. Dialects:
  - `"openai"`: `input_tokens` (includes both others), `cached_tokens`, `cache_write_tokens`, `output_tokens`;
  - `"anthropic"`: `input_tokens` (only the rest), `cache_read_input_tokens`, `cache_creation_input_tokens`, `output_tokens`;
  - `"gemini"`: `total_input_tokens` (includes cached), `total_cached_tokens`, `total_output_tokens`, `total_thought_tokens` (billed as output, not included in the output).

  Details can be missing or `None` (= 0).
- `total(model, start, end)`: exact cost (`Decimal`, micro-dollars) of the calls of this model with start ≤ day ≤ end.
- `explain(model, first, second)`: `first` and `second` are `(start, end)`. Compare two periods: n = number of calls, q = mean number of tokens per call for each of the four kinds, p = mean price per token for each kind (cost of this kind / tokens of this kind; if there are no tokens of a kind in a period, take the price of the other period, or 0 if there are none in both). Return a dict of `Fraction`s whose sum is exactly the change of the cost:
  - `"volume"` = (n₂ − n₁) · Σ q₁ · p₁
  - `"size"` = n₂ · Σ (q₂ − q₁) · p₁
  - `"price"` = n₂ · Σ q₂ · (p₂ − p₁)

  Both periods have at least one call.

@@starter
from decimal import Decimal
from fractions import Fraction

class Ledger:
    def __init__(self, price_list):
        pass

    def add(self, call):
        pass

    def total(self, model, start, end):
        pass

    def explain(self, model, first, second):
        pass
@@check
from decimal import Decimal as D
from fractions import Fraction as F
P = lambda i, r, w, o: {"input": i, "cache_read": r, "cache_write": w, "output": o}
PL = [("m", "2026-11-01", P("2", "0.10", "2.50", "10")), ("m", "2026-12-01", P("1", "0.05", "1.25", "5")), ("k", "2026-01-01", P("0.10", "0.01", "0.125", "0.50"))]
C = lambda i, day, prov, m="m", **u: {"id": i, "day": day, "model": m, "provider": prov, "usage": u}
L = Ledger(PL)
assert L.add(C("a", "2026-11-30", "openai", input_tokens=12000, cached_tokens=4000, cache_write_tokens=7000, output_tokens=600)) and L.total("m", "2026-11-01", "2026-11-30") == D("25900")
assert L.add(C("b", "2026-11-30", "anthropic", input_tokens=1000, cache_read_input_tokens=4000, cache_creation_input_tokens=7000, output_tokens=600)) and L.total("m", "2026-11-30", "2026-11-30") == 51800
assert not L.add(C("a", "2026-12-01", "openai", input_tokens=1, output_tokens=1)) and L.total("m", "2026-12-01", "2026-12-31") == 0
L.add(C("c", "2026-12-01", "gemini", total_input_tokens=12000, total_cached_tokens=4000, total_output_tokens=100, total_thought_tokens=500)); assert L.total("m", "2026-12-01", "2026-12-01") == 8000 + 200 + 3000
L.add(C("d", "2026-12-05", "anthropic", "k", input_tokens=3, output_tokens=0, cache_read_input_tokens=None)); assert L.total("k", "2026-01-01", "2026-12-31") == D("0.30") and L.total("m", "2026-11-01", "2026-12-31") == 63000
try: L.add(C("e", "2026-10-31", "openai", input_tokens=1, output_tokens=1)); raise AssertionError("must raise KeyError")
except KeyError: pass
L = Ledger(PL)
for i in range(2): L.add(C(f"o{i}", "2026-11-10", "anthropic", input_tokens=1000, output_tokens=100))
for i in range(3): L.add(C(f"n{i}", "2026-12-10", "anthropic", input_tokens=2000, output_tokens=100))
e = L.explain("m", ("2026-11-01", "2026-11-30"), ("2026-12-01", "2026-12-31")); assert e == {"volume": 3000, "size": 6000, "price": -7500}, e
import random
R = random.Random(1); L = Ledger(PL)
for i in range(60): L.add(C(i, R.choice(["2026-11-05", "2026-11-28", "2026-12-02"]), "openai", input_tokens=5000 + R.randint(0, 999), cached_tokens=R.randint(0, 2000) if i % 3 else None, output_tokens=R.randint(1, 500)))
a, b = ("2026-11-01", "2026-11-15"), ("2026-11-16", "2026-12-31"); e = L.explain("m", a, b); assert sum(e.values()) == F(L.total("m", *b)) - F(L.total("m", *a)) and all(isinstance(v, (F, int)) for v in e.values()) and e["price"] < 0
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m05-l02 title="The best place for the breakpoint"
You have a recorded series of requests, and want to know how it should have been cached. Write `simulate(trace, k, option, minimum=1024)` and `best_plan(trace, options, minimum=1024)`.

`trace` is a list of `(t, blocks)` in the order of time; `blocks` is a list of `(id, tokens)`. A plan marks **one** breakpoint in each request: after the first `k` blocks (in requests with fewer blocks: after the last one). `option` is a dict `{"write", "read", "ttl"}`.

`simulate` returns the total cost in units of normal input tokens:
- `k = 0`: no caching, all tokens cost 1.
- If the marked prefix has fewer than `minimum` tokens, this request is calculated without caching.
- If exactly this prefix (the list of blocks) is stored and not expired (t < expiry): its tokens cost `read`, and the expiry becomes t + ttl. Otherwise they cost `write`, and it's stored with expiry t + ttl.
- **Partial hit:** if the marked prefix isn't stored, but shorter stored prefixes that haven't expired are its beginning, use the longest one: its tokens cost `read` (and its expiry is renewed), and only the rest of the marked prefix costs `write`. The whole marked prefix is stored.
- All tokens after the breakpoint cost 1.

`best_plan` tries all k from 0 to the largest number of blocks, with all `options` (name → option), and returns `{"k", "option", "cost", "saved"}`: the plan with the lowest cost (if equal up to 1e-9: smaller k, then alphabetical name). For k = 0, `option` is `None`. `saved` is the saved share compared with k = 0. It must handle 2,000 requests with 6 blocks in about a second.

@@starter
def simulate(trace, k, option, minimum=1024):
    pass


def best_plan(trace, options, minimum=1024):
    pass
@@check
import math, time
eq = lambda a, b: math.isclose(a, b, rel_tol=1e-9)
M5, H1 = {"write": 1.25, "read": .1, "ttl": 300}, {"write": 2.0, "read": .1, "ttl": 3600}
S, D_ = ("sys", 2000), ("doc", 3000); T = [(i * 60, [S, D_, (f"q{i}", 100)]) for i in range(10)]
assert simulate(T, 0, M5) == 51000 and eq(simulate(T, 1, M5), 2500 + 9 * 200 + 31000) and eq(simulate(T, 2, M5), 6250 + 9 * 500 + 1000) and eq(simulate(T, 3, M5), 10 * 5100 * 1.25), simulate(T, 2, M5)
assert eq(simulate(T, 9, M5), simulate(T, 3, M5)) and eq(simulate([(0, [("a", 1023)]), (1, [("a", 1023)])], 1, M5), 2046)
assert eq(simulate([(0, [S]), (299, [S]), (598, [S]), (898, [S])], 1, M5), 2500 + 200 + 200 + 2500), "renewed by a hit, expired exactly at t + ttl"
chat = [(i * 10, [S] + [(f"m{j}", 500) for j in range(2 * i + 1)]) for i in range(4)]
assert eq(simulate(chat, 99, M5), 2500 * 1.25 + 2500 * .1 + 1000 * 1.25 + 3500 * .1 + 1000 * 1.25 + 4500 * .1 + 1000 * 1.25), "a growing conversation reads the previous prefix"
r = best_plan(T, {"5m": M5, "1h": H1}); assert r["k"] == 2 and r["option"] == "5m" and eq(r["cost"], 11750) and eq(r["saved"], 1 - 11750 / 51000), r
slow = [(i * 1200, b) for i, (_, b) in enumerate(T)]; assert best_plan(slow, {"5m": M5, "1h": H1})["option"] == "1h"
r = best_plan([(i * 9999, b) for i, (_, b) in enumerate(T)], {"5m": M5, "1h": H1}); assert r == {"k": 0, "option": None, "cost": 51000, "saved": 0}, r
clock = [(i, [(f"time{i}", 5), S, D_]) for i in range(5)]; assert best_plan(clock, {"5m": M5})["k"] == 0
assert best_plan(T, {"b": M5, "a": M5})["option"] == "a"
big = [(i, [S, D_, (f"u{i % 50}", 800), (f"h{i % 200}", 900), (f"x{i}", 50), ("end", 10)]) for i in range(2000)]; t0 = time.time(); r = best_plan(big, {"5m": M5, "1h": H1}); assert r["k"] == 4 and time.time() - t0 < 4, r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m05-l05 title="A cascade that learns where to start"
A cascade always starts with the smallest model. That's a waste for features where it nearly always fails. Write a class `Cascade(models, check, bad)` that learns the best starting point.

`models` is a list of `(name, cost, call)` from small to large; `call(request)` returns an answer or raises `ConnectionError`. `check(request, answer)` → bool. `bad` is the cost of ending without a good answer.

- For each pair of feature and model, count the checked answers n and the successes s. The estimated success rate is `(s + 1) / (n + 2)`.
- `expected(feature)`: a list with the expected cost when starting at model i: `E[i] = cost[i] + (1 − p[i]) · E[i + 1]`, and for the last model `E = cost + (1 − p) · bad`.
- `start(feature)`: the index with the lowest E (if equal: the smaller index).
- `ask(feature, request, budget=inf)`: begin at `start(feature)` and go up until the check succeeds. Before each call, check whether spent + cost ≤ `budget`; if not, stop. After each checked answer, update the counters. A `ConnectionError` costs nothing, doesn't count as an attempt for the statistics, and leads to the next model. If the last model has failed with a `ConnectionError`, and models **below** the start haven't been asked yet, try these, from large to small, until one succeeds. Return `{"answer", "model", "cost", "ok", "path"}`: `path` lists the names of all models asked, including those with a `ConnectionError`. Without success, `ok` is `False`, and `answer` and `model` come from the last checked answer (`None` if there was none).
- `savings()`: sum over all calls of `ask` that ended with `ok`: cost of the largest model − real cost.

@@starter
class Cascade:
    def __init__(self, models, check, bad):
        pass

    def expected(self, feature):
        pass

    def start(self, feature):
        pass

    def ask(self, feature, request, budget=float("inf")):
        pass

    def savings(self):
        pass
@@check
import math
eq = lambda a, b: math.isclose(a, b, abs_tol=1e-9)
down, log = set(), []
def M(name, cost, power):
    def call(r):
        log.append(name)
        if name in down: raise ConnectionError
        return f"{name}:{'good' if power >= r else 'poor'}"
    return name, cost, call
def new(bad=100): log.clear(); down.clear(); return Cascade([M("s", 1, 1), M("m", 5, 2), M("l", 20, 3)], lambda r, a: a.endswith("good"), bad)
c = new(); e = c.expected("x"); assert eq(e[2], 70) and eq(e[1], 40) and eq(e[0], 21) and c.start("x") == 0
r = c.ask("x", 2); assert r == {"answer": "m:good", "model": "m", "cost": 6, "ok": True, "path": ["s", "m"]}, r
e = c.expected("x"); assert eq(e[2], 70) and eq(e[1], 5 + 70 / 3) and eq(e[0], 1 + 2 / 3 * e[1]) and c.savings() == 14
for _ in range(10): c.ask("x", 2)
assert c.start("x") == 1 or c.expected("x")[0] <= c.expected("x")[1]
for _ in range(60): c.ask("x", 2)
assert c.start("x") == 1 and c.ask("x", 2)["path"] == ["m"] and c.start("new") == 0, "it learns per feature"
c = new(); r = c.ask("x", 9); assert r == {"answer": "l:poor", "model": "l", "cost": 26, "ok": False, "path": ["s", "m", "l"]} and c.savings() == 0
c = new(); r = c.ask("x", 3, budget=25); assert r == {"answer": "m:poor", "model": "m", "cost": 6, "ok": False, "path": ["s", "m"]}
assert new().ask("x", 1, budget=0.5) == {"answer": None, "model": None, "cost": 0, "ok": False, "path": []}
c = new(); down.add("s"); r = c.ask("x", 1); assert r["path"] == ["s", "m"] and r["cost"] == 5 and eq(c.expected("x")[0], 1 + .5 * c.expected("x")[1]), "a failed connection isn't counted"
def trained(*broken):
    c = new(); [c.ask("h", 3) for _ in range(30)]; assert c.start("h") == 2, c.expected("h"); down.update(broken); return c
c = trained("l"); r = c.ask("h", 1); assert r == {"answer": "m:good", "model": "m", "cost": 5, "ok": True, "path": ["l", "m"]}, r
r = trained("l", "m").ask("h", 1); assert r["path"] == ["l", "m", "s"] and r["ok"] and r["cost"] == 1
assert trained("l", "m", "s").ask("h", 1) == {"answer": None, "model": None, "cost": 0, "ok": False, "path": ["l", "m", "s"]}
c = new(); down.add("l"); r = c.ask("x", 3); assert r == {"answer": "m:poor", "model": "m", "cost": 6, "ok": False, "path": ["s", "m", "l"]}, "nothing below the start is left"
print("✓ Challenge 3 passed")
