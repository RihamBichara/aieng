@@meta
id: m04-exam
title: "Module 4 Examination: Advanced Python Concepts"

@@section intro
This exam checks whether you can write **robust, typed, validated** Python that handles real data: iteration and generators, decorators and context managers, exceptions, typing, Pydantic, data formats (JSON, JSONL, YAML, CSV, XML), files, SQL, logging, debugging and memory.

- **Part A:** 28 questions across all 21 lessons: predict-the-output, debugging, scenarios, code interpretation and multiple choice.
- **Part B:** 4 coding challenges, checked automatically.

Every question is tagged with its lesson, so your report lists the concepts to revise. The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=predict lesson=m04-l01
What is printed?

```python
it = iter([1, 2, 3, 4])
for x in it:
    if x == 2:
        break
print(list(it))
```

@@options
- `[1, 2, 3, 4]`
+ `[3, 4]`
- `[2, 3, 4]`
- `[]`
@@explain
The loop consumed 1 and 2 from the iterator before `break`; only 3 and 4 remain.

@@quiz x2 type=debug lesson=m04-l01
`list(Report())` raises `TypeError: iter() returned non-iterator of type 'list'`. What is the fix?

```python
class Report:
    def __iter__(self):
        return self.sections   # a list
```

@@options
- Rename `__iter__` to `__next__`
+ Return `iter(self.sections)` (or make `__iter__` a generator)
- Inherit from `list`
- Add `raise StopIteration`
@@explain
`__iter__` must return an iterator, an object with `__next__`.

@@quiz x3 type=predict lesson=m04-l02
What is printed?

```python
def g():
    yield 1
    print("middle")
    yield 2
it = g()
print(next(it))
print("between")
print(next(it))
```

@@options
- `middle` `1` `between` `2`
+ `1` `between` `middle` `2`
- `1` `middle` `between` `2`
- `1` `2` `between` `middle`
@@explain
The generator pauses after yielding 1; the print in the middle only runs when the second `next` resumes it.

@@quiz x4 type=scenario lesson=m04-l02
You need to process a 40 GB CSV export, filter rows and write matching rows to a new file, on a machine with 8 GB of RAM. Which design works?

@@options
- Read the file into a list, filter it, write it
+ A chain of generators: read lines → parse → filter → write, so one row at a time is in memory
- Use `readlines()` and `del` lines as you go
- Split the file into a list of chunks first
@@explain
Lazy pipelines keep memory constant regardless of input size.

@@quiz x5 type=predict lesson=m04-l03
What is printed?

```python
nums = (n for n in range(5))
print(sum(nums), max(nums, default=-1))
```

@@options
- `10 4`
+ `10 -1`
- `10 0`
- `ValueError`
@@explain
`sum` exhausts the generator, so `max` sees nothing and returns the default.

@@quiz x6 type=predict lesson=m04-l04
What is printed?

```python
def deco(f):
    print("decorating", f.__name__)
    def w(*a):
        return f(*a) * 2
    return w
@deco
def three():
    return 3
print(three(), three.__name__)
```

@@options
- `6 three`
+ `decorating three` then `6 w`
- `decorating three` then `6 three`
- `3 w`
@@explain
The decorator body runs at definition time. Without `functools.wraps`, the name becomes `w`.

@@quiz x7 type=debug lesson=m04-l05
`@retry` (a decorator **factory** taking `times`) was applied without parentheses, and now calling `fetch()` fails with a confusing error. Why?

@@options
- Factories can't be used as decorators
+ Without parentheses, `retry(fetch)` runs with `times=fetch` and returns the inner decorator; `fetch` now names that decorator, not a wrapper
- `fetch` was called at import time
- `retry` needs `functools.wraps`
@@explain
Factories must be called (`@retry()` or `@retry(times=3)`) so they return the real decorator.

@@quiz x8 type=scenario lesson=m04-l05
A retry decorator around `send_invoice_email()` retries on `Exception` five times. A bug (a `KeyError`) now sends five half-formed emails before failing. What should change?

@@options
- Retry ten times
+ Retry only transient errors (connection/timeouts/429/503), and only operations that are safe to repeat
- Remove `functools.wraps`
- Catch `BaseException` instead
@@explain
Retrying bugs wastes time and repeats side effects; retry only what may succeed later and is idempotent.

@@quiz x9 type=predict lesson=m04-l06
What is printed?

```python
class CM:
    def __enter__(self):
        print("enter"); return "value"
    def __exit__(self, et, e, tb):
        print("exit", et is not None)
        return False
try:
    with CM() as v:
        print(v)
        raise KeyError
except KeyError:
    print("caught")
```

@@options
- `enter` `value` `caught` `exit True`
+ `enter` `value` `exit True` `caught`
- `enter` `value` `exit False`
- `enter` `exit True` `caught`
@@explain
`__exit__` runs first (receiving the exception), returns False so it propagates, then the outer `except` catches it.

@@quiz x10 type=debug lesson=m04-l07
Why can this manager leak connections?

```python
@contextlib.contextmanager
def connection():
    conn = open_connection()
    yield conn
    conn.close()
```

@@options
- `yield` must come after `close`
+ If the with-body raises, the exception is thrown at `yield` and `close()` is skipped; wrap `yield` in `try/finally`
- `@contextmanager` can't yield objects
- `open_connection` must be called inside `with`
@@explain
Always protect cleanup after `yield` with `finally`.

@@quiz x11 type=predict lesson=m04-l08
What is printed?

```python
def f():
    try:
        return int("x")
    except ValueError:
        return "bad"
    finally:
        print("cleanup")
print(f())
```

@@options
- `bad`
+ `cleanup` then `bad`
- `bad` then `cleanup`
- `ValueError`
@@explain
`finally` runs before the function actually returns the value from `except`.

@@quiz x12 type=mc lesson=m04-l08
Why put follow-up code in `else` rather than inside `try`?

@@options
- It runs faster
+ So that exceptions raised by the follow-up code aren't accidentally caught by handlers written for the risky line
- `else` always runs
- `try` blocks can only contain one line
@@explain
Minimal `try` blocks keep handlers precise.

@@quiz x13 type=code lesson=m04-l09
Inside `except KeyError as exc:`, which statement translates the error to a domain exception **and** keeps the original as its cause?

@@options
- `raise StorageError("missing")`
- `raise StorageError("missing") from None`
+ `raise StorageError("missing") from exc`
- `return StorageError("missing")`
@@explain
`from exc` sets `__cause__`, so tracebacks show both.

@@quiz x14 type=scenario lesson=m04-l09
A CSV importer has three layers: `parse_row`, `import_file`, and the CLI `main`. A malformed row should be skipped and reported; a missing input file should end the program with a friendly message and exit code 1. Where should each be handled?

@@options
- Both in `parse_row`
+ Malformed row in `import_file` (it can skip and continue); missing file in `main` (it can report and exit)
- Both in `main`
- Neither: let Python print tracebacks
@@explain
Handle each exception at the lowest level that can act on it meaningfully.

@@quiz x15 type=predict lesson=m04-l10
What happens?

```python
def half(n: int) -> int:
    return n // 2
print(half(7.0))
```

@@options
- `TypeError` at runtime
+ It prints `3.0`
- It prints `3`
- `SyntaxError`
@@explain
Annotations aren't enforced at runtime; `7.0 // 2` is `3.0`. A type checker would flag the call.

@@quiz x16 type=debug lesson=m04-l11
What's the bug in `def label(count: int | None) -> str: return "unknown" if not count else f"{count} items"`?

@@options
- `int | None` is invalid
+ A count of `0` is treated as unknown; test `count is None` instead of truthiness
- f-strings can't format ints
- It should return `None`
@@explain
Zero is a real value; `None` means missing.

@@quiz x17 type=mc lesson=m04-l11
What does a `TypeVar` give you in `def first(items: list[T]) -> T`?

@@options
- Runtime validation of list items
+ The checker knows the return type is the same as the list's item type at each call site
- Faster indexing
- The ability to accept only ints
@@explain
TypeVars link input and output types without losing information.

@@quiz x18 type=scenario lesson=m04-l12
Your summariser must accept client objects from several SDKs. Each has `complete(prompt: str) -> str`, but they share no base class and you can't modify them. How do you type the parameter?

@@options
- `Any`
- A union of all SDK classes
+ A `Protocol` with `def complete(self, prompt: str) -> str: ...`
- An ABC the SDKs must inherit from
@@explain
Protocols are structural: any object with the right method matches.

@@quiz x19 type=mc lesson=m04-l20
mypy reports no errors for a module, yet an obvious type bug exists inside a function. What's a likely reason?

@@options
- mypy only checks the first 100 lines
+ The function has no annotations, so mypy doesn't check its body by default
- mypy ignores lists
- mypy only runs on classes
@@explain
Unannotated functions are treated as dynamically typed unless `check_untyped_defs`/strict is enabled.

@@quiz x20 type=predict lesson=m04-l13
What is printed?

```python
from pydantic import BaseModel, ValidationError
class Order(BaseModel):
    id: int
    total: float
try:
    o = Order(id="7", total="abc")
    print("ok", o.id)
except ValidationError as e:
    print(e.error_count(), e.errors()[0]["loc"])
```

@@options
- `ok 7`
+ `1 ('total',)`
- `2 ('id',)`
- `1 ('id',)`
@@explain
`"7"` is coerced to 7 in lax mode; `"abc"` can't become a float, producing one error at `total`.

@@quiz x21 type=scenario lesson=m04-l13
An LLM is asked to return `{"label": "bug" | "feature", "confidence": 0..1}`. Sometimes it returns `"confidence": 1.3` or `"label": "Bug!"`. What's the robust approach?

@@options
- Trust it; models are usually right
+ Validate with a Pydantic model (`Literal` label, `Field(ge=0, le=1)`), and reject or retry on `ValidationError`
- Use `eval()` on the output
- Wrap it in `try/except Exception: pass`
@@explain
Structured outputs must be validated like any external input.

@@quiz x22 type=predict lesson=m04-l14
What is printed?

```python
import json
data = {"ids": (1, 2), 5: True}
print(json.loads(json.dumps(data)))
```

@@options
- `{'ids': (1, 2), 5: True}`
+ `{'ids': [1, 2], '5': True}`
- `{'ids': [1, 2], 5: 'true'}`
- `TypeError`
@@explain
Tuples become arrays (lists on load) and object keys become strings.

@@quiz x23 type=mc lesson=m04-l14
Why is JSON Lines preferred over one big JSON array for a 20 GB event log?

@@options
- It's smaller on disk
+ Each line is a complete record: it can be streamed line by line, appended to, and one corrupt line doesn't break the file
- It supports more data types
- It's binary
@@explain
JSONL is designed for streams and large datasets.

@@quiz x24 type=predict lesson=m04-l19
What does `yaml.safe_load("enabled: no\nversion: '2.0'\nport: 8080")` return?

@@options
- `{'enabled': 'no', 'version': '2.0', 'port': '8080'}`
+ `{'enabled': False, 'version': '2.0', 'port': 8080}`
- `{'enabled': False, 'version': 2.0, 'port': 8080}`
- A `YAMLError`
@@explain
Unquoted `no` is read as a boolean, the quoted version stays a string, and the port is an int.

@@quiz x25 type=debug lesson=m04-l15
A nightly job fails with `FileNotFoundError: data/input.csv` only when started by the scheduler. The file exists next to the script. Why?

@@options
- The scheduler can't read CSV files
+ The relative path is resolved against the current working directory, which differs under the scheduler; build it from `Path(__file__).resolve().parent`
- CSV files must be opened in binary mode
- The file is locked
@@explain
Relative paths depend on where the process was launched, not where the script lives.

@@quiz x26 type=code lesson=m04-l21
Which call is safe against SQL injection?

@@options
- `conn.execute(f"SELECT * FROM users WHERE email = '{email}'")`
- `conn.execute("SELECT * FROM users WHERE email = '" + email + "'")`
+ `conn.execute("SELECT * FROM users WHERE email = ?", (email,))`
- `conn.execute("SELECT * FROM users WHERE email = %s" % email)`
@@explain
Placeholders keep the value separate from the SQL text.

@@quiz x27 type=scenario lesson=m04-l16
In production you want only warnings and errors on the console but full DEBUG detail in a file, and the library modules shouldn't need any changes. How?

@@options
- Replace all logs with `print` and redirect output
+ Modules log via `getLogger(__name__)`; the entry point configures a console handler at WARNING and a file handler at DEBUG on the root logger
- Call `basicConfig` in every module with different levels
- Create two copies of every log statement
@@explain
Handlers have their own levels; configuration lives in one place.

@@quiz x28 type=mc lesson=m04-l17
`git bisect`, splitting input in half, and checking data at the midpoint of a pipeline all apply which debugging idea?

@@options
- Rubber-duck debugging
+ Binary search: halve the search space until the fault is isolated
- Post-mortem debugging
- Logging everything
@@explain
Each check halves the remaining candidates: 1,000 rows need about 10 checks.

@@quiz x29 type=scenario lesson=m04-l18
A web service keeps every rendered page in a module-level dict "for speed", and its memory grows until it's restarted daily. What's the fix?

@@options
- Call `gc.collect()` after each request
+ Bound the cache (e.g. `lru_cache(maxsize=...)` or a TTL cache) so old entries are evicted
- Use `__slots__` on the dict
- Convert the dict to a list
@@explain
Unbounded caches are leaks by design; the GC can't free entries that are still referenced.

@@exercise c1 level=challenge lesson=m04-l02 title="A lazy, validated log pipeline"
Write a generator function `parse_events(lines)` that yields dicts for lines of the form `"<ISO date> <LEVEL> <message>"` (for example `"2026-03-01 ERROR disk full"`). Requirements:

- skip blank lines and lines with fewer than 3 parts;
- `LEVEL` must be one of `DEBUG, INFO, WARNING, ERROR` (upper-case it first); skip others;
- yield `{"date": "<date>", "level": "<LEVEL>", "message": "<rest of the line>"}` (the message may contain spaces);
- it must be **lazy**: it must not read more lines than needed.

Then write `count_by_level(lines)` returning a dict of counts per level (only levels that appear), built by consuming `parse_events`.

@@starter
def parse_events(lines):
    pass

def count_by_level(lines):
    pass


LOG = ["2026-03-01 info started", "", "2026-03-01 ERROR disk full now", "garbage", "2026-03-02 TRACE x", "2026-03-02 error again"]
print(list(parse_events(LOG)))
print(count_by_level(LOG))   # {'INFO': 1, 'ERROR': 2}
@@check
import inspect
assert inspect.isgeneratorfunction(parse_events), "parse_events must be a generator function"
LOG = ["2026-03-01 info started", "", "2026-03-01 ERROR disk full now", "garbage", "2026-03-02 TRACE x", "2026-03-02 error again"]
ev = list(parse_events(LOG))
assert ev[1] == {"date": "2026-03-01", "level": "ERROR", "message": "disk full now"}, ev
assert [e["level"] for e in ev] == ["INFO", "ERROR", "ERROR"]
assert count_by_level(LOG) == {"INFO": 1, "ERROR": 2}
assert count_by_level([]) == {}
seen = []
def src():
    for l in LOG:
        seen.append(l)
        yield l
first = next(parse_events(src()))
assert first["level"] == "INFO" and len(seen) == 1, "parse_events must be lazy"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m04-l07 title="A timing decorator that is also a context manager"
Write a class `Timed` that can be used **both** as a context manager (`with Timed("load") as t:`) and as a decorator (`@Timed("load")`). It must:

- record each measured duration (seconds, float) by appending `(label, seconds)` to the global list `TIMINGS`;
- record the timing **even when the body raises**, and never suppress the exception;
- when used as a decorator, preserve the function's `__name__` and return its result.

@@starter
import functools
import time

TIMINGS = []

class Timed:
    pass


with Timed("block"):
    sum(range(10_000))

@Timed("fn")
def work(n):
    return n * 2

print(work(21), [label for label, _ in TIMINGS])   # 42 ['block', 'fn']
@@check
TIMINGS.clear()
with Timed("block") as t:
    sum(range(1000))
@Timed("fn")
def work(n):
    """Double."""
    return n * 2
assert work(21) == 42 and work.__name__ == "work"
try:
    with Timed("boom"):
        raise ValueError("x")
    raise AssertionError("exceptions must propagate")
except ValueError:
    pass
@Timed("fails")
def fails():
    raise KeyError("k")
try:
    fails(); raise AssertionError("exceptions must propagate")
except KeyError:
    pass
labels = [l for l, _ in TIMINGS]
assert labels == ["block", "fn", "boom", "fails"], labels
assert all(isinstance(s, float) and s >= 0 for _, s in TIMINGS)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m04-l13 title="Validated YAML configuration"
Write `load_config(text: str) -> AppConfig` that parses YAML with `yaml.safe_load` and validates it with Pydantic. Define:

- `Source(BaseModel)`: `name: str` (min length 1), `url: str` (must start with `"https://"`, else validation error), `weight: float = 1.0` with `0 < weight <= 10`.
- `AppConfig(BaseModel)`: `app_name: str`, `max_concurrency: int = 5` with `1 <= max_concurrency <= 50`, `sources: list[Source]` with **at least one** item, and a model rule that source names must be **unique** (`ValueError("duplicate source names")`).

`load_config` must raise `ValueError` (with any message) if the YAML is malformed or the top level is not a mapping; Pydantic's `ValidationError` (a `ValueError` subclass) is fine for invalid content.

@@starter
import yaml
from pydantic import BaseModel, Field, field_validator, model_validator

class Source(BaseModel):
    pass

class AppConfig(BaseModel):
    pass

def load_config(text: str):
    pass


GOOD = """
app_name: digest
max_concurrency: 8
sources:
  - {name: hn, url: "https://hn.example.com", weight: 2}
  - name: gh
    url: https://api.github.com
"""
print(load_config(GOOD))
@@check
from pydantic import ValidationError
GOOD = """
app_name: digest
max_concurrency: 8
sources:
  - {name: hn, url: "https://hn.example.com", weight: 2}
  - name: gh
    url: https://api.github.com
"""
cfg = load_config(GOOD)
assert cfg.max_concurrency == 8 and [s.name for s in cfg.sources] == ["hn", "gh"] and cfg.sources[1].weight == 1.0
bad_docs = [
    "app_name: x\nsources: []",
    "app_name: x\nsources: [{name: a, url: 'http://insecure'}]",
    "app_name: x\nmax_concurrency: 0\nsources: [{name: a, url: 'https://a'}]",
    "app_name: x\nsources: [{name: a, url: 'https://a', weight: 0}]",
    "app_name: x\nsources: [{name: a, url: 'https://a'}, {name: a, url: 'https://b'}]",
    "app_name: [unclosed",
    "- just\n- a list",
]
for doc in bad_docs:
    try:
        load_config(doc); raise AssertionError(f"should reject:\n{doc}")
    except ValueError:
        pass
try:
    load_config("app_name: x\nsources: [{name: a, url: 'https://a'}, {name: a, url: 'https://b'}]")
except ValueError as e:
    assert "duplicate source names" in str(e)
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m04-l21 title="A repository with transactions and logging"
Write a class `NoteRepository` over `sqlite3`:

- `__init__(self, conn)`: creates the table `notes (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE, body TEXT NOT NULL)` if needed;
- `add(title, body) -> int`: inserts and returns the id; a duplicate title raises a custom `DuplicateNote(Exception)` **chained** from the `sqlite3.IntegrityError`; logs `INFO` `"added note %s"` with the id on success via `logging.getLogger("notes")`;
- `add_many(pairs) -> list[int]`: adds several notes in **one transaction**: if any fails, none are stored, and the original `DuplicateNote` propagates;
- `search(word) -> list[str]`: titles whose body contains `word` (case-insensitive, use a **parameterised** `LIKE`), ordered by title.

@@starter
import logging
import sqlite3

class DuplicateNote(Exception):
    pass

class NoteRepository:
    pass


repo = NoteRepository(sqlite3.connect(":memory:"))
repo.add("async", "Event loops and coroutines")
repo.add("typing", "Protocols and generics")
print(repo.search("LOOP"))   # ['async']
@@check
import logging, sqlite3
class Capture(logging.Handler):
    def __init__(self):
        super().__init__(); self.records = []
    def emit(self, r):
        self.records.append(r)
cap = Capture()
lg = logging.getLogger("notes"); lg.handlers[:] = [cap]; lg.setLevel(logging.DEBUG); lg.propagate = False
conn = sqlite3.connect(":memory:")
repo = NoteRepository(conn)
i1 = repo.add("async", "Event loops and coroutines")
i2 = repo.add("typing", "Protocols and generics, loop-free")
assert isinstance(i1, int) and i2 != i1
assert repo.search("LOOP") == ["async", "typing"] and repo.search("zzz") == []
assert repo.search("' OR 1=1 --") == [], "use parameters"
try:
    repo.add("async", "again"); raise AssertionError("expected DuplicateNote")
except DuplicateNote as e:
    assert isinstance(e.__cause__, sqlite3.IntegrityError), "chain from IntegrityError"
try:
    repo.add_many([("a1", "x"), ("a2", "y"), ("typing", "dup")]); raise AssertionError("expected DuplicateNote")
except DuplicateNote:
    pass
assert conn.execute("SELECT COUNT(*) FROM notes").fetchone()[0] == 2, "add_many must be all-or-nothing"
ids = repo.add_many([("b1", "x"), ("b2", "y")])
assert len(ids) == 2 and conn.execute("SELECT COUNT(*) FROM notes").fetchone()[0] == 4
assert any(r.levelname == "INFO" and r.getMessage() == f"added note {i1}" for r in cap.records)
print("✓ Challenge 4 passed")
