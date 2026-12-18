@@meta
id: stage1-final
title: "Level 1 Final Examination: Programming & Software Engineering Foundations"

@@section intro
This exam covers all twelve modules of Level 1. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (about three per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Passing the exam is required, together with completing every module and signing off every project, for Level 1 to count as complete. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=predict lesson=m01-l03
```python
a = [1, 2]
b = a
b.append(3)
print(a)
```

@@options
- `[1, 2]`
+ `[1, 2, 3]`
- `[3]`
- An error
@@explain
`a` and `b` reference the same list object.

@@quiz f2 type=mc lesson=m01-l06
Which of these can be used as a dictionary key?

@@options
- `[1, 2]`
+ `(1, 2)`
- `{"a": 1}`
- `{1, 2}`
@@explain
Keys must be hashable; tuples of immutables are.

@@quiz f3 type=predict lesson=m01-l14
```python
s = "transformer"
print(s[-4:], s[::3])
```

@@options
+ `rmer tnoe`
- `mer tsom`
- `rmer trfr`
- `rme tnfe`
@@explain
`s[-4:]` = "rmer"; every third character from index 0: t, n, o, e.

@@quiz f4 type=debug lesson=m02-l03
```python
def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags
add_tag("a"); print(add_tag("b"))
```
Why does it print `['a', 'b']`?

@@options
- append is buggy
+ The default list is created once at definition time and shared between calls; use `tags=None`
- Strings are mutable
- The function is recursive
@@explain
Mutable default arguments persist.

@@quiz f5 type=mc lesson=m02-l11
What does a closure capture?

@@options
- A copy of all global variables
+ References to variables from its enclosing function's scope, kept alive after that function returns
- Only constants
- The call stack
@@explain
That's how decorators keep state.

@@quiz f6 type=mc lesson=m02-l15
Why use `if __name__ == "__main__":`?

@@options
- To make code faster
+ So code runs when the file is executed as a script but not when it's imported as a module
- It's required for every module
- To declare a main class
@@explain
Importable and runnable.

@@quiz f7 type=mc lesson=m03-l11
A `Car` needs an `Engine`. Which design is usually better?

@@options
- `class Car(Engine)`
+ Composition: `Car` has an `engine` attribute
- Copy Engine's code into Car
- A global engine variable
@@explain
"Has-a" relationships use composition.

@@quiz f8 type=predict lesson=m03-l04
```python
class Counter:
    count = 0
    def __init__(self):
        Counter.count += 1
a, b = Counter(), Counter()
print(a.count, Counter.count)
```

@@options
- `1 2`
+ `2 2`
- `0 2`
- `1 1`
@@explain
Class attribute shared by all instances.

@@quiz f9 type=mc lesson=m03-l16
What does `@dataclass` generate automatically?

@@options
- Database tables
+ `__init__`, `__repr__` and `__eq__` (and optionally ordering, frozen behaviour) from annotated fields
- Abstract methods
- Getter/setter methods for private attributes
@@explain
Less boilerplate for data-carrying classes.

@@quiz f10 type=mc lesson=m04-l02
What's the main advantage of a generator over building a list?

@@options
- It's always faster
+ It produces values lazily, one at a time, using constant memory for large or infinite sequences
- It can be indexed
- It sorts automatically
@@explain
Lazy evaluation.

@@quiz f11 type=mc lesson=m04-l13
What does Pydantic add over a plain dataclass?

@@options
- Faster attribute access
+ Runtime validation and type coercion of input data, with detailed errors, and serialisation helpers
- Inheritance
- Thread safety
@@explain
Validate data at the boundary.

@@quiz f12 type=predict lesson=m04-l19
In YAML 1.1 (as PyYAML parses it), what is the value of `country: NO`?

@@options
- The string "NO"
+ The boolean False
- None
- An error
@@explain
The "Norway problem": quote ambiguous strings.

@@quiz f13 type=debug lesson=m04-l21
`cur.execute(f"SELECT * FROM users WHERE name = '{name}'")` — what's the problem?

@@options
- f-strings are slow
+ SQL injection: user input is interpolated into the query; use parameters (`?`)
- SELECT * is forbidden
- sqlite3 can't run SELECT
@@explain
Always parameterise queries.

@@quiz f14 type=mc lesson=m05-l03
Which workload benefits most from asyncio?

@@options
- Computing prime numbers
+ Making hundreds of HTTP requests that mostly wait for responses
- Resizing images in memory
- Training a model on the CPU
@@explain
asyncio shines for I/O-bound concurrency.

@@quiz f15 type=debug lesson=m05-l10
An async web handler calls `time.sleep(2)`. Under load, every request slows down. Why?

@@options
- Python is slow
+ `time.sleep` blocks the event loop thread, so no other coroutine can run; use `await asyncio.sleep` or offload blocking work
- The network is congested
- async functions can't sleep
@@explain
Never block the loop.

@@quiz f16 type=mc lesson=m05-l05
Why don't threads speed up CPU-bound pure-Python code in CPython (with the GIL)?

@@options
- Threads are not supported
+ Only one thread executes Python bytecode at a time; use processes for CPU-bound parallelism
- Threads use too much memory
- The GIL only affects I/O
@@explain
multiprocessing sidesteps the GIL.

@@quiz f17 type=mc lesson=m06-l02
What does a virtual environment provide?

@@options
- A virtual machine
+ An isolated Python environment with its own installed packages per project
- A faster interpreter
- Automatic deployment
@@explain
Avoids dependency conflicts between projects.

@@quiz f18 type=scenario lesson=m06-l04
You want your package importable from tests while you edit its source. What do you run?

@@options
- `pip install .` after every edit
+ `pip install -e .` (editable install, with pyproject.toml)
- Copy files into site-packages
- Add sys.path hacks to every test
@@explain
Editable installs link to your source.

@@quiz f19 type=mc lesson=m06-l06
Where should an API key for local development live?

@@options
- Hard-coded in config.py
+ In an environment variable or a git-ignored `.env` file
- In the README
- In a commit message
@@explain
Secrets never go into source control.

@@quiz f20 type=predict lesson=m07-l02
What's the time complexity of checking `x in my_list` vs `x in my_set`?

@@options
- Both O(1)
+ O(n) for the list, O(1) average for the set
- O(log n) for both
- O(1) for the list, O(n) for the set
@@explain
Hash tables give average constant-time membership.

@@quiz f21 type=mc lesson=m07-l10
Which structure gives the k highest-scoring items from a stream efficiently?

@@options
- A sorted list re-sorted on every insert
+ A min-heap of size k (heapq)
- A linked list
- A stack
@@explain
O(n log k).

@@quiz f22 type=scenario lesson=m07-l11
You need the fewest hops between two nodes in an unweighted graph. Which algorithm?

@@options
- DFS
+ BFS
- Binary search
- Quicksort
@@explain
BFS explores by distance.

@@quiz f23 type=mc lesson=m08-l03
What does `git add` do?

@@options
- Commits changes
+ Copies the current version of files into the staging area (index) for the next commit
- Pushes to GitHub
- Creates a branch
@@explain
Staging builds the next commit.

@@quiz f24 type=scenario lesson=m08-l11
A bad commit was pushed to a shared `main`. How do you undo it safely?

@@options
- `git reset --hard HEAD~1 && git push --force`
+ `git revert <hash>` and push
- Delete the repository
- `git commit --amend`
@@explain
Don't rewrite shared history.

@@quiz f25 type=mc lesson=m08-l07
What is the golden rule of rebasing?

@@options
- Rebase only on Fridays
+ Don't rebase commits that others have already pulled
- Always rebase main onto features
- Never use rebase
@@explain
Rewriting shared commits breaks clones.

@@quiz f26 type=predict lesson=m09-l05
`chmod 640 secrets.env` gives which permissions?

@@options
- `rwxr-x---`
+ `rw-r-----`
- `rw-rw----`
- `r--r-----`
@@explain
6 = rw-, 4 = r--, 0 = ---.

@@quiz f27 type=mc lesson=m09-l08
What does `cmd > out.log 2>&1` do?

@@options
- Sends only errors to out.log
+ Sends both stdout and stderr to out.log
- Appends to out.log
- Runs cmd twice
@@explain
2>&1 duplicates fd 2 onto fd 1 after it points to the file.

@@quiz f28 type=debug lesson=m09-l07
`DIGEST_KEY=abc` then `python app.py` — the app can't see DIGEST_KEY. Why?

@@options
- Python can't read environment variables
+ The variable wasn't exported, so child processes don't inherit it (`export DIGEST_KEY=abc`)
- Uppercase names are reserved
- .env files are required
@@explain
Only the environment is inherited.

@@quiz f29 type=mc lesson=m10-l05
What does TLS add to HTTP?

@@options
- Compression
+ Encryption, integrity and authentication of the server via certificates
- JSON support
- Faster DNS
@@explain
HTTPS = HTTP over TLS.

@@quiz f30 type=mc lesson=m10-l06
A logged-in user lacks permission for an action. Which status code?

@@options
- 401
+ 403
- 404
- 500
@@explain
Authenticated but not authorised.

@@quiz f31 type=scenario lesson=m10-l19
Which failures should a client retry automatically?

@@options
- 400 and 422
+ Timeouts, 429 and 5xx for idempotent requests (or with idempotency keys), with backoff
- 401 and 403
- Every error, immediately
@@explain
Retry transient failures only.

@@quiz f32 type=mc lesson=m10-l18
What is CORS?

@@options
- An API authentication scheme
+ A browser mechanism that lets servers declare which other origins may read their responses
- A compression algorithm
- A type of proxy
@@explain
Browsers enforce it; it doesn't protect APIs from scripts.

@@quiz f33 type=mc lesson=m11-l02
In a "functional core, imperative shell" design, where do network calls belong?

@@options
- In the core
+ In the shell (adapters at the edges)
- In the tests
- In the models
@@explain
Keep the core pure.

@@quiz f34 type=mc lesson=m11-l03
DRY is primarily about avoiding duplicated…

@@options
- Lines that look similar
+ Knowledge (business rules, facts) that would need to change together
- Variable names
- Comments
@@explain
Similar-looking code may represent different knowledge.

@@quiz f35 type=scenario lesson=m11-l13
For one CSV input format, a colleague proposes a plugin framework. Best response?

@@options
- Approve; flexibility is always good
+ Prefer a simple function with tests; introduce abstraction when real variation appears
- Rewrite in another language
- Remove the tests
@@explain
YAGNI.

@@quiz f36 type=mc lesson=m11-l07
What does `raise AppError("...") from exc` preserve?

@@options
- Nothing
+ The original exception as the cause in the traceback
- The return value
- The log level
@@explain
Exception chaining.

@@quiz f37 type=mc lesson=m12-l02
Which is an integration test?

@@options
- A test of a pure ranking function with a list
+ A repository test against a real temporary SQLite database
- A test of string formatting
- A type check
@@explain
Several real components together.

@@quiz f38 type=predict lesson=m12-l05
A fixture with `scope="module"` returns a list that tests modify. What's the risk?

@@options
- None
+ State leaks between tests in that module, causing order-dependent failures
- pytest refuses to run
- The list is copied automatically
@@explain
Use function scope for mutable data.

@@quiz f39 type=mc lesson=m12-l07
What should usually be mocked in unit tests?

@@options
- Your own pure functions
+ External boundaries such as HTTP, the clock, email and randomness
- Built-in types
- Everything
@@explain
Mock boundaries, not logic.

@@quiz f40 type=mc lesson=m12-l09
What does 100% line coverage guarantee?

@@options
- No bugs
+ Every line executed at least once in tests — not that behaviour was checked
- All branches were taken
- Tests are fast
@@explain
Coverage measures execution, not verification.

@@exercise c1 level=challenge lesson=m04-l13 title="Validated configuration from YAML-like data"
Write `load_config(data: dict) -> Config` where `Config` is a Pydantic model you define with:

- `sources`: non-empty list of `Source` models (`name: str` non-empty, `url: str` starting with `http://` or `https://`, `weight: float` between 0 and 1 inclusive, default 1.0);
- `max_concurrency: int` between 1 and 50, default 5;
- `timeout_seconds: float` > 0, default 10;
- `top_k: int` ≥ 1, default 10.

Unknown keys anywhere must be rejected. Source names must be unique (case-insensitive). On any problem, raise `ConfigError` (subclass of `ValueError`) whose message lists **every** problem, one per line, formatted `"<location>: <message>"` where location is the dotted path (e.g. `sources.1.url`). Use Pydantic validation (`field_validator`/`model_validator`, `extra="forbid"`) and translate `ValidationError`.

@@starter
from pydantic import BaseModel, ConfigDict, Field, ValidationError, field_validator, model_validator

class ConfigError(ValueError):
    pass

def load_config(data):
    pass
@@check
cfg = load_config({"sources": [{"name": "hn", "url": "https://news.ycombinator.com"}, {"name": "arxiv", "url": "https://arxiv.org", "weight": 0.5}], "top_k": 3})
assert cfg.max_concurrency == 5 and cfg.timeout_seconds == 10 and cfg.top_k == 3
assert cfg.sources[0].weight == 1.0 and cfg.sources[1].weight == 0.5
try:
    load_config({"sources": [{"name": "", "url": "ftp://x", "weight": 2}], "max_concurrency": 0, "colour": "red"})
    raise AssertionError("expected ConfigError")
except ConfigError as e:
    msg = str(e)
    for fragment in ("sources.0.name", "sources.0.url", "sources.0.weight", "max_concurrency", "colour"):
        assert fragment in msg, (fragment, msg)
    assert len(msg.splitlines()) >= 5
try:
    load_config({"sources": [{"name": "HN", "url": "https://a.io"}, {"name": "hn", "url": "https://b.io"}]})
    raise AssertionError("expected duplicate error")
except ConfigError as e:
    assert "unique" in str(e).lower()
try:
    load_config({"sources": []}); raise AssertionError("expected empty sources error")
except ConfigError as e:
    assert "sources" in str(e)
assert issubclass(ConfigError, ValueError)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m05-l16 title="Concurrent, resilient collection"
Write `async def collect(fetch, targets, *, limit, timeout, retries)` that calls `await fetch(target)` for every target concurrently, with at most `limit` in flight, a per-attempt timeout (`asyncio.wait_for`), and up to `retries` extra attempts on `TimeoutError`/`ConnectionError` (no sleeping between attempts needed). Return a dict with `"ok"` (target → result, in **targets order** as a dict) and `"failed"` (target → `"timeout"` or `"connection"` describing the **last** error), never raising for individual failures. Other exception types should be recorded as `"error: <ExcType>"` without retry.

@@starter
import asyncio

async def collect(fetch, targets, *, limit, timeout, retries):
    pass
@@check
import asyncio
class FakeService:
    def __init__(self):
        self.in_flight = self.peak = 0
        self.attempts = {}
    async def fetch(self, target):
        self.attempts[target] = self.attempts.get(target, 0) + 1
        self.in_flight += 1; self.peak = max(self.peak, self.in_flight)
        try:
            if target == "slow":
                await asyncio.sleep(1)
            if target == "flaky" and self.attempts[target] < 3:
                raise ConnectionError("reset")
            if target == "down":
                raise ConnectionError("refused")
            if target == "bug":
                raise KeyError("x")
            await asyncio.sleep(0.005)
            return target.upper()
        finally:
            self.in_flight -= 1
svc = FakeService()
targets = [f"t{i}" for i in range(8)] + ["flaky", "slow", "down", "bug"]
res = asyncio.run(collect(svc.fetch, targets, limit=3, timeout=0.05, retries=2))
assert list(res["ok"]) == [f"t{i}" for i in range(8)] + ["flaky"], list(res["ok"])
assert res["ok"]["flaky"] == "FLAKY" and svc.attempts["flaky"] == 3
assert res["failed"] == {"slow": "timeout", "down": "connection", "bug": "error: KeyError"}, res["failed"]
assert svc.attempts["down"] == 3 and svc.attempts["bug"] == 1 and svc.attempts["slow"] == 3
assert svc.peak <= 3
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m07-l10 title="De-duplicate and rank with the right data structures"
Write `top_k_unique(items, k)` where `items` is an iterable (possibly a generator, possibly huge) of dicts `{"url", "title", "score"}`. Two items are duplicates if their URLs are equal after normalisation (lowercase scheme and host, remove a trailing `/` from the path, drop the fragment, drop query parameters starting with `utm_`; keep other query parameters in original order). For duplicates keep the one with the **highest score** (ties: first seen). Return the `k` highest-scoring unique items as a list sorted by score descending, then title ascending. Requirements: process items in a single pass, use a `set`/`dict` for de-duplication and `heapq` for ranking at the end; don't sort the full input (the check inspects your source for `heapq`).

@@starter
import heapq
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

def normalise_url(url):
    pass


def top_k_unique(items, k):
    pass
@@check
import inspect
assert normalise_url("HTTPS://Example.com/Post/?utm_source=x&id=3#top") == "https://example.com/Post?id=3"
assert normalise_url("https://example.com/") == "https://example.com"
items = [
    {"url": "https://a.io/x?utm_medium=mail", "title": "X", "score": 0.4},
    {"url": "https://A.io/x/", "title": "X again", "score": 0.9},
    {"url": "https://b.io/y", "title": "Y", "score": 0.9},
    {"url": "https://c.io/z", "title": "Z", "score": 0.1},
    {"url": "https://b.io/y#comments", "title": "Y dup", "score": 0.2},
    {"url": "https://d.io/w?page=2", "title": "W", "score": 0.7},
    {"url": "https://d.io/w?page=3", "title": "W3", "score": 0.6},
]
res = top_k_unique((i for i in items), 3)
assert [r["title"] for r in res] == ["X again", "Y", "W"], [r["title"] for r in res]
assert len(top_k_unique(iter(items), 10)) == 5
assert top_k_unique([], 5) == []
assert "heapq" in inspect.getsource(top_k_unique)
big = ({"url": f"https://s.io/{i % 5000}", "title": str(i), "score": (i * 37 % 1000) / 1000} for i in range(60000))
r = top_k_unique(big, 5)
assert len(r) == 5 and all(r[i]["score"] >= r[i + 1]["score"] for i in range(4))
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m11-l06 title="A testable digest pipeline (design + tests)"
Build a small pipeline with injected dependencies and test it:

- `Pipeline(source, store, notifier, clock)` with `run() -> dict`: gets `items = source.fetch()` (list of dicts with `url`, `title`, `score`); keeps items with `score >= 0.5`; stores each new item with `store.add(item)` only if `not store.exists(item["url"])`; if at least one new item was stored, calls `notifier.send(f"{n} new item(s) at {clock().isoformat()}")`; returns `{"fetched", "kept", "stored", "notified": bool}`. If `source.fetch()` raises `ConnectionError`, it returns `{"fetched": 0, "kept": 0, "stored": 0, "notified": False, "error": "source unavailable"}` without touching the store or notifier.
- Write `MemoryStore` (fake with `exists`/`add`/`items`), and **four tests**: `test_stores_only_new_relevant_items`, `test_notifies_once_with_timestamp`, `test_no_notification_when_nothing_new`, `test_source_failure_is_reported`. Tests must build pipelines through `build(source, store, notifier, clock)` (provided) so the check can swap in buggy pipelines, and must use `unittest.mock.Mock` for the notifier.

@@starter
from datetime import datetime, timezone
from unittest.mock import Mock

class Pipeline:
    pass


class MemoryStore:
    pass


def build(source, store, notifier, clock):
    return Pipeline(source, store, notifier, clock)
@@check
from datetime import datetime, timezone
from unittest.mock import Mock
TESTS = [globals()[n] for n in ("test_stores_only_new_relevant_items", "test_notifies_once_with_timestamp",
                                "test_no_notification_when_nothing_new", "test_source_failure_is_reported")]
_Good = Pipeline
def _swap(cls):
    global build
    build = lambda s, st, n, c: cls(s, st, n, c)
def _fails():
    n = 0
    for t in TESTS:
        try: t()
        except Exception: n += 1
    return n
_swap(_Good)
assert _fails() == 0, "your tests must pass with your Pipeline"
class StoresDuplicates(_Good):
    def run(self):
        items = self.source.fetch()
        kept = [i for i in items if i["score"] >= 0.5]
        for i in kept: self.store.add(i)
        if kept: self.notifier.send(f"{len(kept)} new item(s) at {self.clock().isoformat()}")
        return {"fetched": len(items), "kept": len(kept), "stored": len(kept), "notified": bool(kept)}
class AlwaysNotifies(_Good):
    def run(self):
        r = _Good.run(self)
        if not r["notified"] and "error" not in r:
            self.notifier.send(f"0 new item(s) at {self.clock().isoformat()}"); r["notified"] = True
        return r
class CrashesOnFailure(_Good):
    def run(self):
        items = self.source.fetch()
        return _Good.run(self)
class WrongThreshold(_Good):
    def run(self):
        items = self.source.fetch()
        kept = [i for i in items if i["score"] > 0.5]
        stored = 0
        for i in kept:
            if not self.store.exists(i["url"]): self.store.add(i); stored += 1
        if stored: self.notifier.send(f"{stored} new item(s) at {self.clock().isoformat()}")
        return {"fetched": len(items), "kept": len(kept), "stored": stored, "notified": bool(stored)}
for bug in (StoresDuplicates, AlwaysNotifies, CrashesOnFailure, WrongThreshold):
    _swap(bug)
    assert _fails() > 0, f"your tests did not catch {bug.__name__}"
_swap(_Good)
s = MemoryStore(); s.add({"url": "u", "title": "t", "score": 1})
assert s.exists("u") and not s.exists("v") and len(s.items()) == 1
print("✓ Challenge 4 passed")
