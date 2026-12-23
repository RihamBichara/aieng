@@meta
id: s12-m03-exam
title: "Semantic Kernel, Pydantic AI & DSPy Exam"

@@section intro
This exam checks whether you can control functions through plugins and filters, build typed agents that can be tested, and have prompts improved by measurement.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s12-m03-l01
What's the task of the kernel in Semantic Kernel?

@@options
- It trains the model
- It draws the surface
+ It's the central place through which functions and services are called
- It stores vectors
@@explain
Because everything goes through it, filters can act there.

@@quiz x2 type=predict lesson=s12-m03-l01
```python
def outer(ctx, next):
    next()
    ctx["result"] = f"<{ctx['result']}>"
def inner(ctx, next):
    if ctx["n"] > 1:
        next()
for n in (1, 2):
    ctx = {"n": n, "result": None}
    outer(ctx, lambda: inner(ctx, lambda: ctx.update(result="ok")))
    print(ctx["result"], end=" ")
```

@@options
+ `<None> <ok> `
- `None <ok> `
- `<ok> <ok> `
- `<None> <None> `
@@explain
With n = 1, the inner filter doesn't call next. The outer one doesn't notice, and packs None in brackets.

@@quiz x3 type=scenario lesson=s12-m03-l01
A service class has 30 methods, among them `delete_customer`. You want to make three of them available to the model. How?

@@options
- All 30, with a warning in the prompt
- All 30, and a filter that logs
- A copy of the class for the model
+ Mark only these three as functions
@@explain
What isn't available can't be called.

@@quiz x4 type=debug lesson=s12-m03-l01
A new project with Semantic Kernel fails at import. `pip list` shows a version that's two years old, although nothing was specified. What's the likely cause?

@@options
- The import was written in lower case
+ pip chose an old version because the current one didn't fit or couldn't be loaded
- The model is unavailable
- Python has no classes
@@explain
Pin versions, and look at what was really installed.

@@quiz x5 type=mc lesson=s12-m03-l02
What are `deps` in Pydantic AI?

@@options
- The packages that must be installed
- The model's messages
+ Objects of your program that are handed over for one run, for example database and customer
- Settings of the model
@@explain
Tools and instructions reach them through the context. The model never sees them.

@@quiz x6 type=predict lesson=s12-m03-l02
```python
import inspect
def tool(ctx, city: str, days: int = 3): ...
p = list(inspect.signature(tool).parameters.values())[1:]
print([x.name for x in p if x.default is x.empty], len(p))
```

@@options
- `['ctx', 'city'] 3`
- `['city', 'days'] 2`
- `['city'] 3`
+ `['city'] 2`
@@explain
The context is dropped. Of the two others, only `city` is mandatory.

@@quiz x7 type=scenario lesson=s12-m03-l02
Two tests run at the same time in one process, and both replace the model. Sometimes, one gets the other's answers. What's the clean solution?

@@options
+ Overrides that apply per task, as with `contextvars`
- A pause between the tests
- A global variable with a longer name
- Only one test per day
@@explain
A simple attribute on a shared object applies to everyone.

@@quiz x8 type=debug lesson=s12-m03-l02
After a colleague had shortened docstrings, an agent uses its tools incorrectly. Why can this be connected?

@@options
- Docstrings are slow
- The model reads the whole source code
+ The descriptions of tools and parameters for the model are generated from the docstrings
- The type hints were deleted
@@explain
Here, documentation is part of the prompt. Changes need a test.

@@quiz x9 type=mc lesson=s12-m03-l03
What belongs in a `ModelRetry` message?

@@options
- The stack trace
+ What's wrong, and what a right answer would have to fulfil
- Only "invalid"
- The date
@@explain
It's a message to the model, which is to correct itself with it.

@@quiz x10 type=predict lesson=s12-m03-l03
```python
retries, attempt = 1, 0
for value in (-1, -2, 5):
    attempt += 1
    if value >= 0:
        break
    if attempt > retries:
        value = "error"
        break
print(value, attempt)
```

@@options
- `5 3`
- `error 1`
+ `error 2`
- `-2 2`
@@explain
One repetition means two attempts in total. The third value, which would have been right, isn't reached.

@@quiz x11 type=scenario lesson=s12-m03-l03
An agent extracts invoice data. If the invoice number is missing, it invents one that passes the validation. What do you do?

@@options
- A longer regular expression
- Five repetitions instead of one
- A lower temperature
+ Permit "not present" as a valid result, and check whether the number occurs in the text
@@explain
Give the model an honest way out, and check against the source.

@@quiz x12 type=debug lesson=s12-m03-l03
All tests with `TestModel` are green, but the first real user gets nonsense. What was overlooked?

@@options
- `TestModel` was outdated
+ It only shows that types and tools fit together, not whether a real model answers well
- The tests ran too fast
- Pydantic doesn't check any types
@@explain
For quality, you need examples with real answers, and graders.

@@quiz x13 type=mc lesson=s12-m03-l04
Which part translates a signature into messages for the model in DSPy?

@@options
+ The adapter
- The metric
- The optimiser
- The cache
@@explain
It also takes the answer apart again.

@@quiz x14 type=predict lesson=s12-m03-l04
```python
import re
text = "The tag is <n>. Result: <n>4</n> and <n>7</n>"
found = re.findall(r"<n>(\d+)</n>", text)
print(found[-1], len(found))
```

@@options
- `4 2`
- `7 3`
+ `7 2`
- `4 1`
@@explain
The first mention has no number and no end. Of the two complete ones, the last one counts.

@@quiz x15 type=scenario lesson=s12-m03-l04
You need a sales email in the exact tone of a brand, with twelve rules on style. Is DSPy the first choice?

@@options
- Yes, always
- Yes, since tone is easy to measure
- No, DSPy can't handle texts
+ Rather not: a prompt written by hand gives full control, and a metric for tone is difficult
@@explain
DSPy shows its strength when results can be measured, and there are several steps.

@@quiz x16 type=debug lesson=s12-m03-l04
Ten repetitions of the same question always give exactly the same answer, and take 0 seconds. A colleague concludes: "The model is perfectly stable." What's your answer?

@@options
- That's right
+ The answers come from the cache; without it, the variation would become visible
- The temperature is too high
- Ten repetitions are too many
@@explain
Zero seconds gives it away: no request was made.

@@quiz x17 type=mc lesson=s12-m03-l05
Why does a prompt that leads on only one example stay in the pool with GEPA?

@@options
- Because it's the shortest
- By mistake
+ It may contain knowledge that the others lack
- Because it's cheaper
@@explain
This variety prevents the search from getting stuck too early.

@@quiz x18 type=predict lesson=s12-m03-l05
```python
candidates, examples, requests, batch = 20, 100, 2, 10
print(candidates * examples * requests, candidates * batch * requests + 2 * examples * requests)
```

@@options
- `4000 400`
+ `4000 800`
- `2000 800`
- `4000 4400`
@@explain
Everything on all examples: 4,000 requests. With small samples and two finalists: 400 + 400.

@@quiz x19 type=scenario lesson=s12-m03-l05
You have 60 examples. How do you use them for optimising and judging?

@@options
- All 60 for both
- All for optimising, then ask colleagues for their opinion
- 59 for optimising, one for judging
+ Separate them first, for example 20 to optimise, 20 to select and 20 to judge at the end
@@explain
The last part is looked at only once. Small sets give wide intervals, so collect more.

@@quiz x20 type=debug lesson=s12-m03-l05
An optimised prompt reaches 94% on the validation set, but only 79% on the test set, like the old one. What's the explanation?

@@options
+ It was selected for this validation set; the lead was largely luck and overfitting
- The test set is wrong
- The model was slower during the test
- 79% is a rounding error
@@explain
That's exactly what the test set is for. Larger sets and fewer candidates reduce the effect.

@@quiz x21 type=mc lesson=s12-m03-l05
When is it most worth repeating an optimisation?

@@options
- Every day
- When a new colleague joins
+ When the model, the task or the data have changed
- Never
@@explain
A prompt was optimised for one combination of model and data.

@@exercise c1 level=challenge lesson=s12-m03-l01 title="Rules instead of filters written by hand"
A platform team wants to configure filters as data. Write `make_filter(rules, clock, users)`, which returns one filter `filter(context, next)`.

`context` is a dict with `name` (function), `arguments` (dict), `user`, `result`. `rules` is a list of dicts; each has `match` (a pattern for the name, in which `*` stands for any characters; upper and lower case matter), and exactly one of these keys:

- `"allow_roles": [...]`: if `users[user]` (unknown user: `None`) isn't in it, set `context["result"] = "Not permitted: NAME"`, and don't call `next`.
- `"limit": n, "seconds": s`: at most n calls that got through per user **and rule** within the last s seconds (a call at exactly `now - s` no longer counts). `clock()` returns the time. If exceeded: `"Too many calls: try again in X s"`, X = whole seconds, rounded up, until the oldest counted call drops out. No `next`.
- `"force": {argument: value}`: sets arguments, and overwrites what the model wrote.
- `"mask": [regular expression, replacement]`: applied to the result **after** `next`, if it's a text (also on texts of inner filters, but not on refusals by this filter).

The rules are checked in order before the call; the first refusal counts, and later rules have no effect. A call only counts towards limits if **no** rule refused it. Masks are applied in the order of the rules. `context["arguments"]` mustn't be changed in place (a new dict instead).

@@starter
def make_filter(rules, clock, users):
    pass
@@check
now = [100.0]; U = {"ada": "admin", "ben": "guest"}
R = [{"match": "db-*", "allow_roles": ["admin", None]}, {"match": "*-read", "limit": 2, "seconds": 10}, {"match": "db-re*", "force": {"customer": "ACME", "n": 1}}, {"match": "*", "mask": [r"\d{4}", "####"]}, {"match": "db-read", "mask": ["##", "x"]}, {"match": "db-read", "limit": 3, "seconds": 100}]
f = make_filter(R, lambda: now[0], U); ran = []
def call(name, user="ada", out="card 12345", **a):
    c = {"name": name, "arguments": a, "user": user, "result": None}; before = c["arguments"]
    f(c, lambda: (ran.append(c["arguments"]), c.update(result=out))); assert before == a; return c["result"]
assert call("db-read", customer="Globex", q=1) == "card xx5" and ran == [{"customer": "ACME", "n": 1, "q": 1}] and call("db-read", "ben") == "Not permitted: db-read" and call("web-read", "ben") == "card ####5" and call("db-read", "nobody") == "card xx5"
now[0] = 103.5; assert call("web-read") == "card ####5" and call("db-read") == "Too many calls: try again in 7 s"; now[0] = 110; assert call("db-read") == "card xx5" and call("db-read") == "Too many calls: try again in 4 s"
now[0] = 121; assert call("db-read") == "card xx5"; now[0] = 122; assert call("db-read") == "Too many calls: try again in 78 s" and call("web-read") == "card ####5" and call("DB-read") == "Too many calls: try again in 9 s"
assert call("other", out=None) is None and call("other", out=12345) == 12345 and call("xdb-write", "ben") == "card ####5"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m03-l03 title="Choosing between several kinds of output"
An agent may return one of several output types. Models often write JSON without saying which one they mean. Write `choose(classes, data)`. `classes` is a list of Pydantic classes, `data` a dict.

1. Validate `data` with each class. If exactly one fits, it wins.
2. If several fit: the one in which the most **given** keys are used (keys of `data` that are fields of the class; only the topmost level). If equal: the one with the fewest fields left at their default value. If equal again: the first in the list.
3. If none fits: choose the class whose errors are the "closest", and raise `ValueError` with a text for the model: `"Closest type: NAME. "` + the errors, each `PATH: MESSAGE`, joined with `"; "`. Closest means: the most given keys that are fields; if equal, the fewest errors; if equal again, the first.

If `data` contains the key `"type"`, and its value is the name of one of the classes, then only this class counts, and `"type"` is removed before validating (unless the class itself has a field `type`). Return the object. `data` mustn't be changed. Empty list of classes: `ValueError("no classes")`.

@@starter
def choose(classes, data):
    pass
@@check
from pydantic import BaseModel, Field
from typing import Optional
class Offer(BaseModel): part: str; count: int = Field(ge=1); note: str = ""
class Question(BaseModel): text: str; options: list = []
class Part(BaseModel): part: str
class Wide(BaseModel): part: str; count: int = 1; a: int = 0; b: int = 0
class Typed(BaseModel): type: str; x: int
A = [Part, Offer, Question, Wide]
assert choose(A, {"text": "Which?"}) == Question(text="Which?") and choose(A, {"part": "p", "count": 2}) == Offer(part="p", count=2) and choose(A, {"part": "p"}) == Part(part="p") and choose(A, {"part": "p", "count": 0}) == Wide(part="p", count=0)
D = {"type": "Wide", "part": "p"}; assert choose(A, D) == Wide(part="p") and D == {"type": "Wide", "part": "p"} and choose(A, {"type": "zzz", "part": "p"}) == Part(part="p") and choose([Typed, Part], {"type": "Typed", "x": 1}) == Typed(type="Typed", x=1)
def err(c, d):
    try: choose(c, d)
    except ValueError as e: return str(e)
assert err(A, {"text": 5, "part": 1, "count": "x"}) == "Closest type: Offer. part: Input should be a valid string; count: Input should be a valid integer, unable to parse string as an integer", err(A, {"text": 5, "part": 1, "count": "x"})
assert err(A, {"type": "Offer", "part": "p"}) == "Closest type: Offer. count: Field required" and err(A, {}) == "Closest type: Part. part: Field required" and err([], {}) == "no classes" and err([Question, Part], {"z": 1}) == "Closest type: Question. text: Field required"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m03-l05 title="Is the winner really better?"
An optimiser delivers scores of several candidates on the same validation examples. Write `select(scores, baseline, rounds=2000, seed=0, keep=0.9)`, which takes the luck of selecting into account.

- `scores` is a dict name → list of scores (all of equal length), `baseline` one of the names.
- **Winner:** the highest mean; if equal, the first in the dict.
- **Optimism by bootstrap:** `rng = random.Random(seed)`. In each round, draw `n` indexes with `rng.randrange(n)` (n = number of examples, one after another). Determine the winner of this draw (highest mean on the drawn indexes, if equal the first in the dict), and calculate: its mean on the **drawn** minus its mean on the indexes that were **not** drawn. If all were drawn, the round is skipped. The optimism is the mean of these differences (0 if there's no round).
- `corrected` = mean of the winner on all examples − optimism.
- `stability`: share of the rounds counted in which the winner of the draw is the overall winner.
- `accept`: `True` if the winner isn't the baseline, `corrected` is above the baseline's mean, and `stability >= keep`.

Return `{"winner", "apparent", "corrected", "stability", "accept"}`; numbers rounded to 4 places (after the decision). 30 candidates with 100 examples must take less than 5 seconds.

@@starter
def select(scores, baseline, rounds=2000, seed=0, keep=0.9):
    pass
@@check
import random, time
g = random.Random(5); same = {f"c{i}": [float(g.random() < 0.7) for _ in range(40)] for i in range(12)}
r = select(same, "c0"); assert set(r) == {"winner", "apparent", "corrected", "stability", "accept"} and r["winner"] == max(same, key=lambda k: sum(same[k])) and r["apparent"] == round(sum(same[r["winner"]]) / 40, 4) and r["corrected"] < r["apparent"] - 0.03 and not r["accept"], r
g = random.Random(6); clear = {"base": [float(g.random() < 0.5) for _ in range(120)], "new": [float(g.random() < 0.85) for _ in range(120)]}; r = select(clear, "base"); assert r["winner"] == "new" and r["accept"] and r["stability"] == 1.0 and abs(r["corrected"] - r["apparent"]) < 0.02, r
def slow(scores, baseline, rounds, seed):
    n = len(scores[baseline]); m = lambda k, idx: sum(scores[k][i] for i in idx) / len(idx); w = max(scores, key=lambda k: m(k, range(n))); rng = random.Random(seed); d, hit = [], 0
    for _ in range(rounds):
        idx = [rng.randrange(n) for _ in range(n)]; out = [i for i in range(n) if i not in idx]
        if out: b = max(scores, key=lambda k: m(k, idx)); d.append(m(b, idx) - m(b, out)); hit += b == w
    return round(m(w, range(n)) - (sum(d) / len(d) if d else 0), 4), round(hit / len(d), 4) if d else None
small = {"a": [1, 0, 1, 0, 1], "b": [1, 1, 0, 0, 1], "c": [0, 0, 1, 1, 0]}
for s in (1, 2): r = select(small, "c", 150, s); assert (r["corrected"], r["stability"]) == slow(small, "c", 150, s) and r["winner"] == "a", (r, slow(small, "c", 150, s))
r = select({"a": [1.0] * 9, "b": [0.0] * 9}, "a", 50); assert r == {"winner": "a", "apparent": 1.0, "corrected": 1.0, "stability": 1.0, "accept": False}
t = time.time(); select({str(i): [g.random() for _ in range(100)] for i in range(30)}, "0"); assert time.time() - t < 5
print("✓ Challenge 3 passed")
