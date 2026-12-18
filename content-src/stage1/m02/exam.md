@@meta
id: m02-exam
title: "Module 2 Examination: Functions & Program Structure"

@@section intro
This exam tests whether you can **design** with functions and modules, not just write them.

- **Part A:** 26 questions across all 17 lessons: predict-the-output, debugging, scenarios, code interpretation and multiple choice.
- **Part B:** 4 coding challenges, checked automatically.

Each question is linked to a lesson, so your results report your weak concepts with links for revision. The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 75 minutes.

@@quiz x1 type=predict lesson=m02-l01
What is printed?

```python
def report():
    print("building")
    return "done"

r = report
print("ready")
print(r())
```

@@options
- `building ready done`
+ `ready building done`
- `ready done`
- `building done ready`
@@explain
`r = report` doesn't call the function. The body runs at `r()`, printing "building" before `print` shows "done".

@@quiz x2 type=mc lesson=m02-l01
A teammate's function computes a monthly report and prints it. Another team wants the same numbers in a dashboard API. What change makes reuse easiest?

@@options
- Copy the function into the API
+ Make the function return the data, and print it only in a separate presentation function
- Capture stdout in the API and parse the printed text
- Add a global flag that disables printing
@@explain
Functions that return values compose. Printing belongs at the edges.

@@quiz x3 type=predict lesson=m02-l02
What is printed?

```python
def make(name, *, role="user", active=True):
    return f"{name}:{role}:{active}"

print(make("lina", role="admin"))
try:
    print(make("omar", "admin"))
except TypeError:
    print("TypeError")
```

@@options
- `lina:admin:True` then `omar:admin:True`
+ `lina:admin:True` then `TypeError`
- `TypeError` twice
- `lina:user:True` then `TypeError`
@@explain
`role` is keyword-only, so passing it positionally raises TypeError.

@@quiz x4 type=debug lesson=m02-l02
What does `TypeError: send() got multiple values for argument 'to'` indicate for `send("a@x.com", to="b@x.com")` with `def send(to, subject="")`?

@@options
- `to` must be keyword-only
+ `to` was filled positionally by "a@x.com" and then again by keyword
- `subject` is missing
- Email addresses can't be arguments
@@explain
Each parameter can be filled only once.

@@quiz x5 type=predict lesson=m02-l03
What is printed?

```python
def tag(item, seen=set()):
    seen.add(item)
    return len(seen)

tag("a"); tag("b")
print(tag("a"), tag("c", set()))
```

@@options
- `1 1`
+ `2 1`
- `3 1`
- `2 4`
@@explain
The default set is shared: after "a" and "b" it holds 2 items, and adding "a" again keeps it at 2. Passing a fresh set gives 1.

@@quiz x6 type=scenario lesson=m02-l03
`def fetch(url, timeout=None)` must distinguish "no timeout given" (use 30) from "explicitly wait forever" (None). What is the correct approach?

@@options
- `timeout = timeout or 30`
+ A private sentinel default: `_MISSING = object()`, then `if timeout is _MISSING: timeout = 30`
- `timeout=-1` to mean forever
- Check `if not timeout:`
@@explain
Only a unique sentinel can separate "omitted" from an explicit None.

@@quiz x7 type=predict lesson=m02-l04
What is printed?

```python
def f(a, *args, b=0, **kw):
    return a, args, b, sorted(kw)

print(f(1, 2, 3, b=4, z=5, y=6))
```

@@options
- `(1, [2, 3], 4, ['y', 'z'])`
+ `(1, (2, 3), 4, ['y', 'z'])`
- `(1, (2, 3, 4), 0, ['b', 'y', 'z'])`
- TypeError
@@explain
Extra positionals become a tuple, `b` matches its keyword, and the remaining keywords go into `kw`.

@@quiz x8 type=code lesson=m02-l04
Which wrapper forwards any call unchanged to `func`?

@@options
- `def w(x): return func(x)`
- `def w(*args): return func(args)`
+ `def w(*args, **kwargs): return func(*args, **kwargs)`
- `def w(**kwargs): return func(**kwargs, *args)`
@@explain
Collect with `*args, **kwargs` and spread them back out.

@@quiz x9 type=debug lesson=m02-l05
`total = add_all(prices) * 1.15` raises `TypeError: unsupported operand type(s) for *: 'NoneType' and 'float'`. What is the likely cause?

@@options
- `prices` is empty
+ `add_all` prints its result (or misses a return on some path), so it returns None
- Floats can't be multiplied
- `1.15` must be an int
@@explain
A function without a `return` gives back None.

@@quiz x10 type=predict lesson=m02-l05
What is printed?

```python
def first_long(words, n):
    for w in words:
        if len(w) > n:
            return w
        return None

print(first_long(["hi", "hello"], 3))
```

@@options
- `hello`
+ `None`
- `hi`
- An empty string
@@explain
The `return None` sits inside the loop, so the function exits after checking only the first word. It belongs after the loop.

@@quiz x11 type=predict lesson=m02-l06
What is printed?

```python
count = 10
def bump():
    count = 0
    count += 1
    return count
print(bump(), count)
```

@@options
- `11 11`
+ `1 10`
- UnboundLocalError
- `1 1`
@@explain
`count` is assigned in `bump` before use, so it is a separate local variable. The global is untouched.

@@quiz x12 type=scenario lesson=m02-l06
A web service stores `current_request_id` in a module-level global that every handler sets with `global`. Logs under load show mismatched IDs. What is the root cause?

@@options
- Python globals are read-only
+ Module globals are shared by all concurrent requests in the process, so handlers overwrite each other's value
- `global` only works in the main thread
- The variable name is too long
@@explain
Per-request data must be passed explicitly or kept in request-scoped context, never in module globals.

@@quiz x13 type=predict lesson=m02-l07
What is printed?

```python
x = "G"
def a():
    x = "A"
    def b():
        def c():
            return x
        return c()
    return b()
print(a())
```

@@options
- `G`
+ `A`
- NameError
- UnboundLocalError
@@explain
`c` has no local `x`. The enclosing scopes are searched outwards: `b` has none, and `a` has `"A"`.

@@quiz x14 type=debug lesson=m02-l07
Which line fixes this?

```python
def make_total():
    total = 0
    def add(x):
        total += x      # UnboundLocalError
        return total
    return add
```

@@options
- `global total` inside add
+ `nonlocal total` inside add
- `total = 0` inside add
- `return make_total.total`
@@explain
`nonlocal` rebinds the enclosing function's variable.

@@quiz x15 type=predict lesson=m02-l08
What is printed?

```python
def up(s): return s.upper()
def rev(s): return s[::-1]
pipeline = [up, rev, up]
text = "ab"
for step in pipeline:
    text = step(text)
print(text, len({up, rev, up}))
```

@@options
- `ab 3`
+ `BA 2`
- `BA 3`
- `ba 2`
@@explain
"ab" → "AB" → "BA" → "BA". The set holds the two distinct function objects.

@@quiz x16 type=predict lesson=m02-l09
What is printed?

```python
data = [("b", 3), ("a", 3), ("c", 1)]
print([k for k, _ in sorted(data, key=lambda p: (-p[1], p[0]))])
```

@@options
- `['b', 'a', 'c']`
+ `['a', 'b', 'c']`
- `['c', 'a', 'b']`
- `['c', 'b', 'a']`
@@explain
Sorting by count descending, then by name ascending: a and b (3), then c (1).

@@quiz x17 type=predict lesson=m02-l09
What is printed?

```python
ops = {name: (lambda x: x + n) for n, name in [(1, "inc"), (10, "big")]}
print(ops["inc"](0), ops["big"](0))
```

@@options
- `1 10`
+ `10 10`
- `1 1`
- NameError
@@explain
Late binding: both lambdas read `n` when called, after the comprehension has finished with n = 10. The fix is `lambda x, n=n: x + n`.

@@quiz x18 type=code lesson=m02-l10
Which expression is equivalent to `list(map(str.strip, filter(None, lines)))`?

@@options
- `[line.strip() for line in lines]`
+ `[line.strip() for line in lines if line]`
- `[line for line in lines if line.strip()]`
- `[line.strip() for line in lines if line.strip()]`
@@explain
`filter(None, ...)` keeps the truthy (non-empty) lines **before** stripping. A line of spaces is truthy, so it stays and becomes "". That differs from the last option, which tests the stripped line.

@@quiz x19 type=predict lesson=m02-l11
What is printed?

```python
def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc

a = counter(); b = a; c = counter()
a(); b()
print(a(), c())
```

@@options
- `1 1`
+ `3 1`
- `3 3`
- `2 1`
@@explain
`b` is the same function object as `a` (and the same closure cell), so a, b and a give 1, 2 and 3. `c` has its own cell.

@@quiz x20 type=predict lesson=m02-l12
What is printed?

```python
def f(items):
    if not items:
        return 0
    head, *rest = items
    return (head if head % 2 else 0) + f(rest)

print(f([1, 2, 3, 4, 5]))
```

@@options
- `15`
+ `9`
- `6`
- RecursionError
@@explain
The function sums the odd numbers recursively: 1 + 3 + 5 = 9.

@@quiz x21 type=scenario lesson=m02-l12
You must compute the total size of a directory tree with nested folders, about 15 levels deep, containing 2 million files. Recursion or iteration?

@@options
- Iteration only, because recursion can't handle 2 million files
+ Recursion over folders is fine: the depth is ~15 levels, and the files in each folder are handled by a loop
- Recursion, but only with sys.setrecursionlimit(10**7)
- Neither: use a while True loop
@@explain
Stack depth depends on nesting depth, not on the total count.

@@quiz x22 type=debug lesson=m02-l13
After adding a file named `random.py` to a project, `random.choice(items)` raises `AttributeError: module 'random' has no attribute 'choice'`. What is the fix?

@@options
- Reinstall Python
+ Rename the project file (and delete its `__pycache__` entry); it shadows the standard library module
- Use `from random import *`
- Add `import random` twice
@@explain
The script's directory comes first on sys.path.

@@quiz x23 type=predict lesson=m02-l15
`tool.py` contains `print(__name__ == "__main__")`. Another file runs `import tool`. What is printed during that import?

@@options
- `True`
+ `False`
- `__main__`
- Nothing
@@explain
When imported, the module's `__name__` is `"tool"`.

@@quiz x24 type=mc lesson=m02-l17
In a layered app (`cli → service → rules`), where should the code that reads a JSON file live?

@@options
- In `rules.py`, next to the logic that uses the data
+ In a storage/adapter module that the service (or the CLI) uses; the rules stay pure
- In `__init__.py`
- In every function that needs the data
@@explain
I/O at the edges, pure logic in the core.

@@quiz x25 type=mc lesson=m02-l14
Running `python src/app/main.py` fails with "attempted relative import with no known parent package". Which command runs it correctly?

@@options
- `python -m src/app/main.py`
+ `cd src && python -m app.main`
- `python app/main.py --relative`
- `import app.main` in the shell
@@explain
`-m` with the dotted module name, from the directory that contains the package.

@@quiz x26 type=code lesson=m02-l16
Which standard-library tool should produce a stable cache key for a document's text that is stored in a database?

@@options
- `hash(text)`
- `id(text)`
+ `hashlib.sha256(text.encode()).hexdigest()`
- `random.random()`
@@explain
`hash` and `id` vary between processes. SHA-256 is deterministic.

@@exercise c1 level=challenge lesson=m02-l10 title="A configurable pipeline builder"
Write `make_pipeline(*steps, skip_errors=False)` returning a function `run(items)` that passes **each item** through all the steps in order and returns the list of results.

- Each step is a function of one argument.
- If a step raises an exception: with `skip_errors=False`, re-raise it; with `skip_errors=True`, drop that item and continue with the next.
- `run` must also record the number of skipped items in an attribute `run.skipped` (reset to 0 at the start of each call).

@@starter
def make_pipeline(*steps, skip_errors=False):
    pass


p = make_pipeline(str.strip, int, lambda n: n * 2, skip_errors=True)
print(p([" 1", "x", "3 "]), p.skipped)   # [2, 6] 1
@@check
p = make_pipeline(str.strip, int, lambda n: n * 2, skip_errors=True)
assert p([" 1", "x", "3 "]) == [2, 6] and p.skipped == 1
assert p(["4"]) == [8] and p.skipped == 0, "skipped must reset per call"
strict = make_pipeline(int)
try:
    strict(["1", "x"]); raise AssertionError("must re-raise when skip_errors=False")
except ValueError:
    pass
assert make_pipeline()([1, 2]) == [1, 2]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m02-l11 title="Memoise with statistics"
Write `memoize(func)` returning a wrapper that caches results by **positional arguments** (they will be hashable) and exposes `wrapper.stats()`, which returns `{"hits": h, "misses": m, "size": number_of_cached_entries}`, plus `wrapper.clear()`, which empties the cache and resets the stats. Different memoised functions must have independent caches. Keep `__name__` equal to the original's.

@@starter
def memoize(func):
    pass


@memoize
def slow_square(n):
    return n * n

[slow_square(x) for x in [2, 3, 2, 2]]
print(slow_square.stats())   # {'hits': 2, 'misses': 2, 'size': 2}
@@check
calls = []
def sq(n):
    calls.append(n); return n * n
m = memoize(sq)
assert [m(2), m(3), m(2), m(2)] == [4, 9, 4, 4]
assert calls == [2, 3], "each distinct argument computed once"
assert m.stats() == {"hits": 2, "misses": 2, "size": 2}
assert m.__name__ == "sq"
m.clear()
assert m.stats() == {"hits": 0, "misses": 0, "size": 0}
m(2); assert calls == [2, 3, 2]
other = memoize(lambda a, b: a + b)
assert other(1, 2) == 3 and other.stats()["size"] == 1 and m.stats()["size"] == 1, "caches must be independent"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m02-l12 title="Flatten a nested config into dotted keys"
Write `flatten_config(cfg)` that turns a nested dict into a flat dict with **dotted** keys, recursively. Lists are kept as values (not flattened); empty dicts are kept as `{}` values. Then write `unflatten_config(flat)`, which reverses it. `unflatten_config(flatten_config(c)) == c` must hold for dicts whose keys contain no dots.

@@starter
def flatten_config(cfg):
    pass

def unflatten_config(flat):
    pass


cfg = {"db": {"host": "x", "pool": {"size": 5}}, "debug": False, "tags": ["a"], "extra": {}}
print(flatten_config(cfg))
# {'db.host': 'x', 'db.pool.size': 5, 'debug': False, 'tags': ['a'], 'extra': {}}
@@check
cfg = {"db": {"host": "x", "pool": {"size": 5}}, "debug": False, "tags": ["a"], "extra": {}}
flat = flatten_config(cfg)
assert flat == {"db.host": "x", "db.pool.size": 5, "debug": False, "tags": ["a"], "extra": {}}, flat
assert unflatten_config(flat) == cfg
assert flatten_config({}) == {} and unflatten_config({}) == {}
deep = {"a": {"b": {"c": {"d": 1}}}}
assert flatten_config(deep) == {"a.b.c.d": 1} and unflatten_config({"a.b.c.d": 1}) == deep
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m02-l17 title="Refactor into a testable service"
`checkout` below mixes rules, time and output. Rewrite it as:

- `compute_total(items, coupon=None)`: pure. The subtotal is the sum of price × qty. Coupon `"SAVE10"` gives 10% off subtotals ≥ 100; `"FLAT20"` gives 20 off if the subtotal ≥ 50 (never below 0). Unknown coupons raise `ValueError`. Return the total rounded to 2 decimals.
- `checkout(items, coupon=None, now=None)`: returns (doesn't print) a dict `{"total": ..., "timestamp": now()}`, where `now` defaults to `time.time`.

@@starter
import time

def checkout(items, coupon=None):
    subtotal = 0
    for it in items:
        subtotal += it["price"] * it["qty"]
    if coupon == "SAVE10" and subtotal >= 100:
        subtotal *= 0.9
    elif coupon == "FLAT20" and subtotal >= 50:
        subtotal -= 20
    print("total", round(subtotal, 2), "at", time.time())
@@check
items = [{"price": 40, "qty": 2}, {"price": 30, "qty": 1}]
assert compute_total(items) == 110
assert compute_total(items, "SAVE10") == 99.0
assert compute_total(items, "FLAT20") == 90
assert compute_total([{"price": 10, "qty": 3}], "SAVE10") == 30
assert compute_total([{"price": 10, "qty": 3}], "FLAT20") == 30
try:
    compute_total(items, "BOGUS"); raise AssertionError("unknown coupon must raise ValueError")
except ValueError:
    pass
r = checkout(items, "SAVE10", now=lambda: 123.0)
assert r == {"total": 99.0, "timestamp": 123.0}, r
assert isinstance(checkout(items)["timestamp"], float)
print("✓ Challenge 4 passed")
