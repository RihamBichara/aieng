@@meta
id: m01-exam
title: "Module 1 Examination: Python Fundamentals"

@@section intro
This exam checks whether you can **use** Module 1's ideas together, not just recall them. It has two parts:

- **Part A:** 28 questions covering all 16 lessons: multiple choice, predict-the-output, debugging, scenarios and code interpretation. The questions are new; none are copied from the lesson quizzes.
- **Part B:** 4 coding and debugging challenges, checked automatically in your browser.

**How to take it:** no notes and no running the Part A code until you have submitted. Then use the explanations. Each question is linked to a lesson, so after submitting you get a list of **weak concepts** with links to the exact lessons to revise. You need **80%** across both parts to pass, and you can retake the exam as often as you like. Missed questions go to your Revision Center.

Suggested time: 60–75 minutes.

@@quiz x1 type=mc lesson=m01-l01
A script has a typo on line 200 inside a function that is only called when a rare condition holds: `retun result` instead of `return result`. When is this error reported?

@@options
+ Before any line of the script runs, because `retun result` is invalid syntax
- Only when that function is called
- Never: Python ignores lines it doesn't understand
- When the script finishes
@@explain
`retun result` is two names side by side, which is not valid grammar, so the **parser** rejects the whole file with a `SyntaxError` before execution starts. Compare this with a misspelled *name* such as `prnt(x)`, which is valid syntax and only fails at run time when executed.

@@quiz x2 type=predict lesson=m01-l01
What is printed?

```python
def a():
    return b() + 1

def b():
    return 10

print(a())
```

@@options
- NameError: name 'b' is not defined
+ `11`
- `1`
- SyntaxError
@@explain
When `a()` is **called** (on the last line), both `def` statements have already executed, so `b` exists. Name lookups happen when the function body runs, not when it is defined.

@@quiz x3 type=predict lesson=m01-l02
What is printed?

```python
x = 1
y = x
x = x + 1
z = [x, y]
x = 100
print(z)
```

@@options
- `[100, 1]`
+ `[2, 1]`
- `[2, 2]`
- `[100, 100]`
@@explain
The list was built from the objects that `x` (2) and `y` (1) referred to at that moment. Rebinding `x` to 100 later changes only the name, not the list's contents.

@@quiz x4 type=debug lesson=m01-l02
Why does the second line fail?

```python
max = 0.9
best = max([0.2, 0.7, 0.4])
```

@@options
- `max` only works on tuples
+ The first line rebinds the name `max` to a float, shadowing the built-in function, so the call tries to call a float
- Floats can't be compared
- `best` is a reserved word
@@explain
Assigning to `max` hides the built-in for the rest of the scope, and the error is `TypeError: 'float' object is not callable`. Use a descriptive name such as `max_threshold`.

@@quiz x5 type=predict lesson=m01-l03
What is printed?

```python
a = [1, 2]
b = [a, a]
c = list(b)
c[0].append(3)
c[1] = "new"
print(b)
```

@@options
- `[[1, 2], [1, 2]]`
+ `[[1, 2, 3], [1, 2, 3]]`
- `[[1, 2, 3], 'new']`
- `[[1, 2, 3], [1, 2]]`
@@explain
`list(b)` is a shallow copy: a new outer list holding the **same** inner list twice. `c[0].append(3)` mutates that shared list, which `b` sees in both positions. `c[1] = "new"` only changes `c`'s own slot.

@@quiz x6 type=scenario lesson=m01-l03
A function signature is `def fetch(url, timeout=None)`. Inside, the code must distinguish "the caller passed nothing" from "the caller explicitly passed a timeout of 0". Which check is correct?

@@options
- `if not timeout:`
- `if timeout == False:`
+ `if timeout is None:`
- `if timeout is 0:`
@@explain
`is None` tests for the `None` singleton specifically, while a timeout of `0` is a legitimate value that is falsy. `is 0` compares identity with a literal, which is a bug (and Python warns about it).

@@quiz x7 type=predict lesson=m01-l04
What is printed?

```python
print(9 // 4, 9 % 4, -9 // 4, 2 ** 10 // 1000)
```

@@options
- `2 1 -2 1`
+ `2 1 -3 1`
- `2.25 1 -3 1`
- `2 1 -3 1.024`
@@explain
`9 // 4` = 2 and `9 % 4` = 1. Floor division rounds towards −∞, so `-9 // 4` = −3. `1024 // 1000` = 1, and both operands are ints, so the result is an int.

@@quiz x8 type=mc lesson=m01-l04
Which value is **truthy**?

@@options
- `0.0`
- `""`
+ `[[]]`
- `set()`
@@explain
`[[]]` is a list containing one element (an empty list), so it is non-empty and truthy. The other three are a numeric zero and empty containers, all falsy.

@@quiz x9 type=scenario lesson=m01-l04
A model's confidence must be compared with a threshold computed as `0.1 * 7`, which evaluates to `0.7000000000000001`. A confidence of exactly `0.7` is meant to pass the threshold. Which condition is safe?

@@options
- `confidence == 0.1 * 7`
- `confidence >= 0.1 * 7`
+ `confidence >= THRESHOLD - 1e-9`, or define `THRESHOLD = 0.7` directly
- `round(confidence) >= round(0.1 * 7)`
@@explain
Computing thresholds with float arithmetic can push them slightly above the intended value, so `0.7 >= 0.7000000000000001` is False. Define constants directly or compare with a small tolerance. Rounding to integers destroys the comparison entirely.

@@quiz x10 type=predict lesson=m01-l05
What is printed?

```python
values = ["7", " 8 ", "9.0", "ten"]
total = 0
for v in values:
    try:
        total += int(v)
    except ValueError:
        total += 100
print(total)
```

@@options
- `24`
- `115`
+ `215`
- ValueError
@@explain
`int("7")` = 7 and `int(" 8 ")` = 8 (whitespace is allowed). `int("9.0")` fails: integer parsing rejects a decimal point, so it adds 100. `int("ten")` fails, adding 100. Total: 7 + 8 + 100 + 100 = 215.

@@quiz x11 type=code lesson=m01-l05
Which function reliably rejects booleans while accepting real integers, such as a JSON field `"quantity"`?

@@options
- `def ok(x): return type(x) in (int, bool)`
- `def ok(x): return isinstance(x, int)`
+ `def ok(x): return isinstance(x, int) and not isinstance(x, bool)`
- `def ok(x): return int(x) == x`
@@explain
`bool` is a subclass of `int`, so `isinstance(True, int)` is True. You must exclude `bool` explicitly. `int(x) == x` would also accept `True` (and `2.0`).

@@quiz x12 type=predict lesson=m01-l06
What is printed?

```python
def add_all(base, extra):
    base += extra
    return base

nums = [1]
word = "a"
add_all(nums, [2])
add_all(word, "b")
print(nums, word)
```

@@options
- `[1] a`
+ `[1, 2] a`
- `[1, 2] ab`
- `[1] ab`
@@explain
For a list, `+=` mutates the object in place, so the caller's list changes. For a str (immutable), `+=` creates a new string and rebinds only the local `base`, leaving the caller's `word` unchanged.

@@quiz x13 type=debug lesson=m01-l06
Each call to `new_session()` should start with an empty history, but the second call already contains the first user's messages. What is the cause?

```python
def new_session(history=[]):
    history.append("system: you are helpful")
    return history
```

@@options
- `append` returns None
+ The default list is created once, when `def` runs, and is shared by every call that relies on the default
- Lists can't be default arguments
- The function should use `extend`
@@explain
Default values are evaluated once, at definition time. Use `history=None` and create `[]` inside the function.

@@quiz x14 type=predict lesson=m01-l07
What is printed?

```python
a = ""
b = "fallback"
c = 0
print(a or b, c or None, a and b, not c)
```

@@options
- `fallback 0  True`
+ `fallback None  True` (the third value is an empty string)
- `True None False True`
- `fallback None fallback True`
@@explain
`"" or "fallback"` returns `'fallback'`. `0 or None` returns `None` (the last operand). `"" and "fallback"` returns `""`, the first falsy operand, which prints as nothing. `not 0` is True.

@@quiz x15 type=predict lesson=m01-l07
What is printed?

```python
print(2 + 3 * 2 ** 2, (2 + 3) * 2 ** 2, 10 - 2 - 3, 2 ** 2 ** 3)
```

@@options
- `100 20 11 64`
+ `14 20 5 256`
- `14 100 5 64`
- `20 20 5 256`
@@explain
`**` binds tightest and is right-associative: 2 + 3·4 = 14; 5·4 = 20; subtraction is left-associative: (10 − 2) − 3 = 5; `2 ** (2 ** 3)` = 2⁸ = 256.

@@quiz x16 type=debug lesson=m01-l08
`shipping("SA", 600)` should be free (orders of 500 and above ship free in SA), but it returns 15. What is wrong?

```python
def shipping(country, total):
    if country == "SA":
        return 15
    elif country == "SA" and total >= 500:
        return 0
    return 40
```

@@options
- `elif` should be `if`
+ The general `country == "SA"` branch comes first and returns before the more specific free-shipping branch is ever checked
- `total >= 500` should be `total > 500`
- Strings can't be compared with `==`
@@explain
Put the specific condition first (or use a guard): `if country == "SA" and total >= 500: return 0`, then `if country == "SA": return 15`.

@@quiz x17 type=predict lesson=m01-l08
What is printed?

```python
def kind(value):
    match value:
        case []:
            return "empty list"
        case [x]:
            return f"one item: {x}"
        case [x, *rest] if len(rest) > 2:
            return "long list"
        case [_, _, *_]:
            return "short list"
        case _:
            return "other"

print(kind([5]), "|", kind([1, 2, 3]), "|", kind("hi"))
```

@@options
- `one item: 5 | long list | short list`
+ `one item: 5 | short list | other`
- `one item: 5 | short list | short list`
- `other | short list | other`
@@explain
`[5]` matches `[x]`. `[1, 2, 3]` has `rest = [2, 3]`, so the guard `len(rest) > 2` fails, and it falls through to `[_, _, *_]` ("short list"). Sequence patterns **never match strings**, so `"hi"` reaches `_`.

@@quiz x18 type=predict lesson=m01-l09
How many times is `"tick"` printed?

```python
n = 0
while n < 10:
    n += 3
    print("tick")
```

@@options
- 3
+ 4
- 10
- 9
@@explain
n goes 0 → 3 → 6 → 9 → 12, printing once per iteration: 4 ticks. After n = 12, the condition `12 < 10` is False.

@@quiz x19 type=scenario lesson=m01-l09
A job must process every file in a folder, and some processing steps add **new** files to that same folder's list as they go. A teammate loops `for f in files:` while calling `files.append(...)` inside the loop. What is the risk?

@@options
- None: `for` loops make a copy of the list first
+ The loop also visits the newly appended items, possibly forever if processing keeps adding files
- Python raises `RuntimeError: list changed size during iteration`
- Appended items are silently skipped
@@explain
A list iterator walks by index and checks the current length each time, so appended items are visited too. (Dicts and sets raise RuntimeError on size changes, but lists don't.) Iterate over a snapshot (`for f in list(files):`) or use an explicit work queue with a limit.

@@quiz x20 type=predict lesson=m01-l10
What is printed?

```python
for word in ["ok", "skip", "stop", "after"]:
    if word == "skip":
        continue
    if word == "stop":
        break
    print(word, end=" ")
else:
    print("completed", end=" ")
print("end")
```

@@options
- `ok completed end`
+ `ok end`
- `ok after end`
- `ok stop end`
@@explain
"ok" prints; "skip" is skipped; "stop" breaks the loop, which also skips the `else` block. Then "end" prints.

@@quiz x21 type=predict lesson=m01-l11
What is printed?

```python
s = "  Data-Engineering_Pipeline  "
print(s.strip().lower().replace("_", "-").split("-"))
```

@@options
- `['data', 'engineering_pipeline']`
+ `['data', 'engineering', 'pipeline']`
- `['Data', 'Engineering', 'Pipeline']`
- `['  data', 'engineering', 'pipeline  ']`
@@explain
Strip gives "Data-Engineering_Pipeline", lower gives "data-engineering_pipeline", replace gives "data-engineering-pipeline", and the split on "-" yields three parts.

@@quiz x22 type=code lesson=m01-l11
Which f-string produces exactly `|  1,234.50|` from `amount = 1234.5`?

@@options
- `f"|{amount:,.2f}|"`
+ `f"|{amount:>10,.2f}|"`
- `f"|{amount:<10,.2f}|"`
- `f"|{amount:10.2}|"`
@@explain
`1,234.50` is 8 characters, and right-aligning it in a width of 10 adds 2 leading spaces. Without a width there is no padding, and `<` pads on the right. `.2` without a type means 2 *significant digits* (`1.2e+03`).

@@quiz x23 type=predict lesson=m01-l12
What is printed?

```python
data = [5, 3, 8]
result = data.sort()
copy = sorted(data, reverse=True)
data.append(1)
print(result, data, copy)
```

@@options
- `[3, 5, 8] [3, 5, 8, 1] [8, 5, 3]`
+ `None [3, 5, 8, 1] [8, 5, 3]`
- `None [5, 3, 8, 1] [8, 5, 3]`
- `None [3, 5, 8, 1] [8, 5, 3, 1]`
@@explain
`sort()` sorts in place and returns `None`. `sorted` creates an independent new list, so the later `append` on `data` doesn't affect `copy`.

@@quiz x24 type=scenario lesson=m01-l13
An API gateway must check, on every request, whether the caller's API key is in a revoked list of 300,000 keys. Which structure and check should it use?

@@options
- A list, `key in revoked_list`
- A list sorted once, scanned with a `for` loop and `break`
+ A set, `key in revoked_set`
- A dict whose values are lists of keys
@@explain
Set membership is O(1) on average thanks to hashing, so every request does a hash and a probe or two instead of scanning up to 300,000 strings.

@@quiz x25 type=predict lesson=m01-l13
What is printed?

```python
inventory = {"apple": 3, "pear": 0}
inventory["kiwi"] = inventory.get("kiwi", 0) + 5
inventory.setdefault("apple", 100)
inventory.pop("pear", None)
print(inventory)
```

@@options
- `{'apple': 100, 'kiwi': 5}`
+ `{'apple': 3, 'kiwi': 5}`
- `{'apple': 3, 'pear': 0, 'kiwi': 5}`
- KeyError: 'kiwi'
@@explain
`get` with a default avoids the KeyError, so kiwi = 5. `setdefault` does nothing when the key already exists, so apple stays 3. `pop` with a default removes pear.

@@quiz x26 type=predict lesson=m01-l14
What is printed?

```python
s = "0123456789"
print(s[2:8:3], s[-3:], s[8:2:-2], s[::-4])
```

@@options
+ `25 789 864 951`
- `25 789 864 962`
- `258 789 8642 951`
- `25 89 864 951`
@@explain
`[2:8:3]` → indices 2, 5 (8 is excluded) → "25". `[-3:]` → the last three → "789". `[8:2:-2]` → 8, 6, 4 (stops before 2) → "864". `[::-4]` starts at the last index, 9, and steps back by 4: 9, 5, 1 → "951".

@@quiz x27 type=predict lesson=m01-l15
What is printed?

```python
words = ["ai", "ml", "data", "api", "llm"]
print({w[0]: w for w in words if len(w) <= 3})
```

@@options
- `{'a': 'ai', 'm': 'ml', 'l': 'llm'}`
+ `{'a': 'api', 'm': 'ml', 'l': 'llm'}`
- `{'a': ['ai', 'api'], 'm': ['ml'], 'l': ['llm']}`
- `{'a': 'ai', 'm': 'ml', 'd': 'data', 'l': 'llm'}`
@@explain
"data" is filtered out (length 4). Both "ai" and "api" produce the key 'a'; the later one overwrites the value, while 'a' keeps its first position.

@@quiz x28 type=predict lesson=m01-l16
What is printed?

```python
header, *rows = ["id,name", "1,lina", "2,omar"]
ids = [r.split(",")[0] for r in rows]
pairs = list(zip(ids, ["x", "y", "z"]))
print(header.split(","), pairs)
```

@@options
- `['id', 'name'] [('1', 'x'), ('2', 'y'), (None, 'z')]`
+ `['id', 'name'] [('1', 'x'), ('2', 'y')]`
- ValueError: lengths differ
- `id,name [('1', 'x'), ('2', 'y')]`
@@explain
Starred unpacking separates the header line. Plain `zip` stops at the shorter input, so 'z' is dropped silently. `strict=True` would raise instead.

@@exercise c1 level=challenge lesson=m01-l13 title="Order analytics (dicts, sets, comprehensions)"
Write `analyze(orders)` for a list of orders `{"id": str, "customer": str, "items": [str, ...], "total": float}`. Return a dict with:

- `"revenue"`: the total of all order totals, rounded to 2 decimals;
- `"top_customer"`: the customer with the highest combined total (ties: alphabetical first); `None` if there are no orders;
- `"unique_items"`: a sorted list of all distinct items across all orders;
- `"repeat_customers"`: a sorted list of customers with more than one order;
- `"avg_items"`: the average number of items per order, rounded to 2 decimals (0.0 if there are no orders).

@@starter
def analyze(orders):
    pass


orders = [
    {"id": "o1", "customer": "lina", "items": ["mouse", "pad"], "total": 120.0},
    {"id": "o2", "customer": "omar", "items": ["monitor"], "total": 899.99},
    {"id": "o3", "customer": "lina", "items": ["mouse"], "total": 60.5},
]
print(analyze(orders))
@@hint
Use a dict (or `defaultdict(float)`) for the per-customer totals and a `Counter` for the number of orders per customer. A set comprehension over a nested loop gives the unique items.
@@check
orders = [
    {"id": "o1", "customer": "lina", "items": ["mouse", "pad"], "total": 120.0},
    {"id": "o2", "customer": "omar", "items": ["monitor"], "total": 899.99},
    {"id": "o3", "customer": "lina", "items": ["mouse"], "total": 60.5},
]
r = analyze(orders)
assert r == {"revenue": 1080.49, "top_customer": "omar", "unique_items": ["monitor", "mouse", "pad"], "repeat_customers": ["lina"], "avg_items": 1.33}, r
assert analyze([]) == {"revenue": 0.0, "top_customer": None, "unique_items": [], "repeat_customers": [], "avg_items": 0.0}, analyze([])
t = analyze([{"id": "a", "customer": "zed", "items": [], "total": 50}, {"id": "b", "customer": "amy", "items": ["x"], "total": 50}])
assert t["top_customer"] == "amy", "ties should go to the alphabetically first customer"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m01-l06 title="Fix the shared-state bug"
`register_user` is supposed to create an **independent** profile for every user from a template, but users end up sharing tags and settings. Fix the function so that:

- profiles never share mutable objects with each other or with `TEMPLATE`;
- `TEMPLATE` is never modified;
- the returned profile has `"name"` set, and the extra tags are **appended** to the template's default tags.

Keep the function signature.

@@starter
TEMPLATE = {"name": None, "tags": ["new"], "settings": {"theme": "light", "alerts": ["email"]}}

def register_user(name, *extra_tags):
    profile = TEMPLATE.copy()
    profile["name"] = name
    profile["tags"].extend(extra_tags)
    return profile


a = register_user("lina", "admin")
b = register_user("omar")
b["settings"]["alerts"].append("sms")
print(a)
print(b)
print(TEMPLATE)
@@hint
`dict.copy()` is shallow: `profile["tags"]` **is** `TEMPLATE["tags"]`. What kind of copy duplicates the nested list and dict too?
@@check
import copy as _copy
T0 = _copy.deepcopy(TEMPLATE)
a = register_user("lina", "admin")
b = register_user("omar")
b["settings"]["alerts"].append("sms")
b["tags"].append("x")
assert TEMPLATE == T0, f"TEMPLATE was modified: {TEMPLATE}"
assert a == {"name": "lina", "tags": ["new", "admin"], "settings": {"theme": "light", "alerts": ["email"]}}, f"a is wrong: {a}"
assert b["name"] == "omar" and b["tags"] == ["new", "x"] and b["settings"]["alerts"] == ["email", "sms"]
assert a["settings"] is not b["settings"] and a["tags"] is not b["tags"]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m01-l11 title="Parse and summarise a log (strings, loops, control flow)"
Write `summarize_log(text)` for log lines of the form `LEVEL [service] message (123ms)`, for example `ERROR [payments] card declined (240ms)`.

- Skip blank lines and lines starting with `#`.
- Stop at a line that is exactly `---`.
- Skip malformed lines silently: a line is malformed if it doesn't start with one of `INFO`, `WARN` or `ERROR` followed by a space and `[`, or doesn't end with a `(<digits>ms)` part.
- Return a dict mapping each **service** (sorted alphabetically) to a dict: `{"count": n, "errors": n_error_lines, "avg_ms": average latency rounded to 1 decimal}`.

@@starter
def summarize_log(text):
    pass


log = """# morning logs
INFO [search] query ok (120ms)
ERROR [payments] card declined (240ms)
INFO [search] query ok (80ms)
garbage line
WARN [payments] slow upstream (1000ms)
---
ERROR [search] after the end (5ms)
"""
print(summarize_log(log))
# {'payments': {'count': 2, 'errors': 1, 'avg_ms': 620.0}, 'search': {'count': 2, 'errors': 0, 'avg_ms': 100.0}}
@@hint
`level, _, rest = line.partition(" ")`. The service sits between `[` and `]`, and the latency between the last `(` and `ms)`. Use `rfind("(")` and check `endswith("ms)")`, then `isdigit()`.
@@check
log = """# morning logs
INFO [search] query ok (120ms)
ERROR [payments] card declined (240ms)
INFO [search] query ok (80ms)
garbage line
WARN [payments] slow upstream (1000ms)
---
ERROR [search] after the end (5ms)
"""
r = summarize_log(log)
assert r == {"payments": {"count": 2, "errors": 1, "avg_ms": 620.0}, "search": {"count": 2, "errors": 0, "avg_ms": 100.0}}, r
assert list(r) == ["payments", "search"], "services must be sorted"
assert summarize_log("") == {}
assert summarize_log("DEBUG [x] hi (5ms)\nINFO [x] no latency\nINFO [x] bad (12s)\nINFO x] y (3ms)") == {}, "malformed lines must be skipped"
assert summarize_log("INFO [a] (sub) parens ok (10ms)") == {"a": {"count": 1, "errors": 0, "avg_ms": 10.0}}
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m01-l14 title="Batch, window and rank (slicing, sorting, unpacking)"
Write two functions:

1. `top_windows(values, size, k)`: consider every window of `size` **consecutive** values (step 1). Return the **start indexes** of the `k` windows with the highest sums, best first; on equal sums, the smaller start index comes first. If `size` exceeds the length of `values`, or `k <= 0`, return `[]`.
2. `batched(items, n)`: return a list of **tuples** of length `n` (the last may be shorter), in order. Raise `ValueError` if `n < 1`.

@@starter
def top_windows(values, size, k):
    pass

def batched(items, n):
    pass


print(top_windows([1, 5, 2, 8, 1, 9], 2, 2))   # [2, 4]: windows at 2 (2+8) and 4 (1+9) both sum to 10; the tie goes to the smaller start
print(batched("abcdefg", 3))                     # [('a','b','c'), ('d','e','f'), ('g',)]
@@hint
Build `(start, sum(values[start:start + size]))` for every valid start, then `sorted(..., key=lambda p: (-p[1], p[0]))` and take the first k starts.
@@check
assert top_windows([1, 5, 2, 8, 1, 9], 2, 2) == [2, 4], "windows at 2 and 4 both sum to 10; the smaller start comes first"
assert top_windows([1, 5, 2, 8, 1, 9], 3, 1) == [3], top_windows([1, 5, 2, 8, 1, 9], 3, 1)
assert top_windows([3, 3, 3], 1, 5) == [0, 1, 2]
assert top_windows([1, 2], 3, 1) == [] and top_windows([1, 2], 1, 0) == []
assert batched("abcdefg", 3) == [("a", "b", "c"), ("d", "e", "f"), ("g",)]
assert batched([], 2) == [] and batched([1, 2], 5) == [(1, 2)]
try:
    batched([1], 0); raise AssertionError("n < 1 must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 4 passed")
