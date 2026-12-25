@@meta
id: s15-m01-exam
title: "Why Evaluate, and Testing the Code Exam"

@@section intro
This exam checks whether you can say what an evaluation has to decide, plan it from the possible damage, and test the code around a model, with and without the model.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s15-m01-l01
A demo with ten questions chosen by the seller is perfect. What does it prove?

@@options
- A failure rate below 26%
- A failure rate below 10%
+ That the system can answer these ten questions
- That the system is ready
@@explain
The formula for "no failure in n tries" needs a random sample.

@@quiz x2 type=predict lesson=s15-m01-l01
```python
requests, share, damage, days = 1000, 0.002, 50, 10
print(round(requests * share * damage * days))
```

@@options
+ `1000`
- `100`
- `10000`
- `500`
@@explain
Two cases a day at $50 make $100 a day, for ten days until somebody notices.

@@quiz x3 type=scenario lesson=s15-m01-l01
In 300 random cases, no failure occurred. What may you write into the report?

@@options
- The system makes no failures
- The failure rate is 0.3%
- The failure rate is at most 0.1%
+ With 95% confidence, the failure rate is below about 1%
@@explain
Rule of three: 3 / 300.

@@quiz x4 type=mc lesson=s15-m01-l01
Which failures need a check of their own instead of a place in a random test set?

@@options
- Frequent and harmless ones
+ Rare and very expensive ones
- All with numbers
- Those that users have already reported twice
@@explain
A random sample hardly ever contains them, but one case is enough to do great damage.

@@quiz x5 type=debug lesson=s15-m01-l01
A team reports for six months: "no complaints, so no failures". Then it turns out that every eighth answer was wrong. What was the error in reasoning?

@@options
- Complaints were counted twice
- Six months are too short
+ Most users don't complain; silence isn't a measurement
- Every eighth is a normal rate
@@explain
A small random sample, judged each week, would have shown it at once.

@@quiz x6 type=mc lesson=s15-m01-l02
In which order do you work when planning?

@@options
+ Goal, criterion, measure, limit
- Measure, limit, goal, criterion
- Tool, measure, chart, goal
- Limit, tool, measure, criterion
@@explain
Otherwise you measure what's easy instead of what matters.

@@quiz x7 type=predict lesson=s15-m01-l02
```python
lo, hi, limit = 0.81, 0.93, 0.80
print("go" if lo >= limit else "stop" if hi < limit else "more")
```

@@options
- `more`
- `stop`
- nothing
+ `go`
@@explain
The whole interval is above the limit, even if only just.

@@quiz x8 type=scenario lesson=s15-m01-l02
Version B is faster and more accurate, but showed foreign data in 1 of 500 cases. "No foreign data" is a hard limit. What now?

@@options
- Release B: the advantages are greater
+ Don't release B, and don't even compare it until the leak is closed
- Subtract 0.1 points
- Test only 100 cases next time
@@explain
Hard limits come first and can't be bought back.

@@quiz x9 type=debug lesson=s15-m01-l02
Since the average length of a conversation became a target, it has halved. Satisfaction has also fallen. What's missing?

@@options
- A longer time limit
- More conversations
+ A counterweight, such as the share of people who had to ask again
- A better average
@@explain
Ending a conversation early raises the number without solving anything (Goodhart).

@@quiz x10 type=mc lesson=s15-m01-l02
What's the fairest comparison for a new assistant?

@@options
- An imagined perfect assistant
- The best system in a public list
- No comparison at all
+ Today's way of working, measured with the same cases
@@explain
The decision is between today and tomorrow, not between tomorrow and perfection.

@@quiz x11 type=mc lesson=s15-m01-l03
Why do you split "build prompt, call, read answer" into three functions?

@@options
- Python requires it
+ So that two of the three can be tested exactly without a model
- So that the model answers faster
- To save tokens
@@explain
Only the middle one needs a fake.

@@quiz x12 type=predict lesson=s15-m01-l03
```python
def clip(x, lo, hi):
    return min(max(x, lo), hi)

inputs = [-5, 0, 3, 99]
print(all(0 <= clip(x, 0, 10) <= 10 for x in inputs), all(clip(clip(x, 0, 10), 0, 10) == clip(x, 0, 10) for x in inputs))
```

@@options
- `True False`
- `False True`
+ `True True`
- `False False`
@@explain
Two typical properties: the result stays in the range, and doing it twice changes nothing.

@@quiz x13 type=scenario lesson=s15-m01-l03
Nobody can say which score an application should get. How do you test the scoring for unfairness anyway?

@@options
+ Change only the name or the gender, and check that the score stays the same
- Not at all, without the truth no test is possible
- Compare the length of the applications
- Ask the model whether it's fair
@@explain
A metamorphic test needs no right answer, only a rule about how it may change.

@@quiz x14 type=debug lesson=s15-m01-l03
The fake always returns `{"category": "invoice"}`. All tests are green. In operation, the program crashes on ```` ```json {"category": … ````. What was wrong with the tests?

@@options
- They were too slow
- The model should have been larger
- JSON can't be tested
+ The fake was too kind; awkward answers were missing
@@explain
Code blocks, cut-off texts, refusals, empty answers: these are what the reading function exists for.

@@quiz x15 type=mc lesson=s15-m01-l03
What does a surviving mutant tell you?

@@options
- The program is wrong
+ There's a change to the code that no test notices
- The test is too strict
- The coverage is 0%
@@explain
It points to the place where a check is missing.

@@quiz x16 type=scenario lesson=s15-m01-l03
A property breaks with a history of 60 messages. What helps most to understand it?

@@options
- Printing the whole history
- Trying another seed
+ Shrinking the input automatically as long as the property stays broken
- Raising the budget
@@explain
Two or three messages usually remain, and show the cause.

@@quiz x17 type=predict lesson=s15-m01-l04
```python
p = 0.5
print(round(1 - (1 - p) ** 3, 3), round(p ** 3, 3))
```

@@options
- `0.125 0.875`
+ `0.875 0.125`
- `0.5 0.5`
- `1.5 0.125`
@@explain
"One of three" lets even a coin pass in 7 of 8 cases. "All three" only in 1 of 8.

@@quiz x18 type=mc lesson=s15-m01-l04
What's the purpose of a contract test?

@@options
- To check a legal text
- To measure quality with hundreds of cases
- To compare two prompts
+ To check that fake and real service follow the same rules
@@explain
The same small test runs against both.

@@quiz x19 type=scenario lesson=s15-m01-l04
A suite of 80 model tests is red nearly every day, although the system is fine. Each test runs once. What's the best remedy?

@@options
+ Rules with calculated error rates, or judging the sum over all cases
- Accepting red as normal
- Repeating each red test until it's green
- Deleting 79 tests
@@explain
False alarms of 80 single tests add up. Repeating until green would hide real faults.

@@quiz x20 type=debug lesson=s15-m01-l04
A changed prompt has no recording. The test tool uses the "most similar" recording and stays green. What's the danger?

@@options
- The recording is too long
- There's none
+ The new prompt is never tested; the test must fail with "recording missing"
- The key is too exact
@@explain
A recorder must never guess, and never quietly call the service.

@@quiz x21 type=mc lesson=s15-m01-l04
In which order should the levels run?

@@options
- Evaluation, smoke, unit
+ Unit, recordings, smoke, evaluation
- All only once a year
- In random order
@@explain
Cheap and exact first. Stop at the first red level.

@@exercise c1 level=challenge lesson=s15-m01-l01 title="How many answers a day should somebody read?"
A person reads `m` random answers per day. More reading costs more, but finds a fault sooner. Write `best_sample(faults, price, most)`.

- `faults`: list of dicts `per_year` (how often such a fault arises), `share` (of the answers that are wrong then), `damage` (per day), `anyway` (after so many days it's noticed even without reading).
- With `m` answers per day, the chance to notice it on one day is `q = 1 − (1 − share)^m`. The number of days until it's noticed is 1 with probability q, 2 with (1 − q)·q, and so on, but **at most** `anyway`. So the expected number is `Σ (1 − q)^(d − 1)` for d = 1 … `anyway`.
- Cost per year: `365 · m · price + Σ per_year · damage · expected days`.

Return `{"m": …, "cost": rounded to 2 places, "days": [expected days per fault, rounded to 2 places]}` for the `m` from 0 to `most` with the smallest cost; if equal, the smallest `m`.

@@starter
def best_sample(faults, price, most):
    pass
@@check
F = lambda y, s, d, a: {"per_year": y, "share": s, "damage": d, "anyway": a}
r = best_sample([F(2, .05, 300, 30)], .5, 200); f = lambda m: 365 * m * .5 + 600 * sum((.95 ** m) ** d for d in range(30))
w = min(range(201), key=f); assert r["m"] == w and abs(r["cost"] - f(w)) < .01 and 5 < w < 40, (r, w)
assert best_sample([F(2, .05, 300, 30)], 0, 5)["m"] == 5 and best_sample([F(2, .05, 300, 30)], 100, 50) == {"m": 0, "cost": 18000, "days": [30]}
r = best_sample([F(1, 1.0, 1000, 10), F(4, .01, 100, 60)], 1, 100); g = lambda m: 365 * m + 1000 * (10 if m == 0 else 1) + 400 * sum((.99 ** m) ** d for d in range(60)); w = min(range(101), key=g); assert r["m"] == w and abs(r["cost"] - g(w)) < .01 and r["days"][0] == 1.0 and len(r["days"]) == 2
assert best_sample([], 1, 10) == {"m": 0, "cost": 0, "days": []}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m01-l03 title="A tester without the truth"
Write `relations(f, inputs, rules)`: test a function `f` whose right results nobody knows.

`rules` is a list of tuples `(name, change, relation)`. `change(x)` returns a changed input, or `None` if the rule doesn't fit this input. With `a = f(x)` and `b = f(change(x))`, the relations are:
- `"same"`: a == b (for two floats: difference at most 1e-9)
- `"not more"`: b ≤ a; `"not less"`: b ≥ a
- `"different"`: a ≠ b

Any other relation: `ValueError`. If `f` raises an `Exception` for **one** of the two inputs, the rule is violated; if for both, only `"same"` counts as kept, and the others as violated.

Call `f` **only once per different input** in the whole run (inputs are hashable). Return a dict name → `{"tested": number, "broken": number, "example": (x, changed x) or None}`, with the **shortest** broken example, measured by `len(str(x))`; if equal, the first.

@@starter
def relations(f, inputs, rules):
    pass
@@check
calls = []
def f(t):
    calls.append(t)
    if not t: raise ZeroDivisionError
    return round(sum(w in ("good", "fine") for w in t.split()) / len(t.split()) + (0.1 if "Ann" in t else 0), 6)
X = ["Ann is good", "good", "Ann fine good", "", "bad bad"]
R = [("name", lambda t: t.replace("Ann", "Bob") if "Ann" in t else None, "same"), ("add bad", lambda t: t + " bad", "not more"), ("add good", lambda t: (t + " good").strip(), "not less"), ("nothing", lambda t: t, "different")]
r = relations(f, X, R)
assert r["name"] == {"tested": 2, "broken": 2, "example": ("Ann is good", "Bob is good")}, r
assert r["add bad"] == {"tested": 5, "broken": 1, "example": ("", " bad")} and r["add good"]["broken"] == 1 and r["add good"]["example"][0] == "", r
assert r["nothing"] == {"tested": 5, "broken": 5, "example": ("", "")} and len(calls) == len(set(calls)), calls
assert relations(f, [""], [("id", lambda t: t, "same")])["id"] == {"tested": 1, "broken": 0, "example": None}
assert relations(lambda x: x / 3, [0.3], [("eps", lambda x: x + 1e-12, "same")])["eps"]["broken"] == 0
try: relations(f, X, [("x", lambda t: t, "equal")]); assert False
except ValueError: pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m01-l04 title="The cheapest order of levels"
A change runs through several levels of tests and stops at the first red one. Write `best_order(levels, needs)`:

- `levels`: dict name → `(cost, p)`, where `p` is the chance that the level is red (independent of the others).
- `needs`: list of pairs `(first, later)`: `first` has to run before `later`.
- Expected cost of an order: each level's cost times the chance that all levels before it were green.

Return `(order as a list, expected cost rounded to 4 places)` with the smallest expected cost; if equal (difference below 1e-9), the alphabetically first order (compared as lists). There are up to 9 levels. If the conditions contradict each other: `ValueError`.

@@starter
def best_order(levels, needs):
    pass
@@check
L = {"unit": (1, .3), "record": (2, .2), "smoke": (10, .1), "eval": (400, .2)}
assert best_order(L, []) == (["unit", "record", "smoke", "eval"], round(1 + .7 * 2 + .56 * 10 + .504 * 400, 4)), best_order(L, [])
o, c = best_order(L, [("smoke", "unit")]); assert o == ["record", "smoke", "unit", "eval"] and abs(c - (2 + 8 + .72 + .504 * 400)) < 1e-3, (o, c)
assert best_order({"b": (1, .5), "a": (1, .5)}, []) == (["a", "b"], 1.5) and best_order({}, []) == ([], 0)
import random, itertools
g = random.Random(3)
for _ in range(15):
    n = 6; V = {c: (g.randint(1, 30), g.choice([0, .1, .4, .9, 1.0])) for c in "abcdef"}; N = [tuple(sorted(g.sample("abcdef", 2))) for _ in range(3)]
    def cost(o):
        t, q = 0, 1
        for x in o: t += q * V[x][0]; q *= 1 - V[x][1]
        return t
    best = min(cost(o) for o in itertools.permutations("abcdef") if all(o.index(a) < o.index(b) for a, b in N)); o, c = best_order(V, N); assert abs(c - best) < 1e-3 and abs(cost(o) - best) < 1e-8 and all(o.index(a) < o.index(b) for a, b in N)
import time
t = time.time(); best_order({str(i): (i + 1, i / 20) for i in range(9)}, []); assert time.time() - t < 6
try: best_order(L, [("unit", "eval"), ("eval", "unit")]); assert False
except ValueError: pass
print("✓ Challenge 3 passed")
