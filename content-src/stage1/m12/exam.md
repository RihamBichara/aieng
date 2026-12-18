@@meta
id: m12-exam
title: "Module 12 Examination: Software Testing"

@@section intro
This exam checks whether you can design meaningful tests, use pytest's tools correctly, isolate code from its dependencies, and keep a suite fast and trustworthy.

- **Part A:** 20 questions across all 13 lessons.
- **Part B:** 3 challenges where you write tests (your tests are run against correct and deliberately buggy implementations) or testing tools.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=m12-l01
What's the strongest reason to write automated tests for business logic?

@@options
- To reach a coverage number
+ Fast, repeatable feedback that changes didn't break required behaviour
- To slow down development
- Because reviewers ask for it
@@explain
Safety net and specification.

@@quiz x2 type=mc lesson=m12-l02
All unit tests pass but production fails because the SQL uses a misspelled column. Which test was missing?

@@options
- Another unit test with a mocked database
+ An integration test against a real (temporary) database
- A UI test
- A load test
@@explain
Mocks can't validate SQL.

@@quiz x3 type=predict lesson=m12-l03
Which assertion is robust for `total = 0.1 * 3`?

@@options
- `assert total == 0.3`
+ `assert math.isclose(total, 0.3)`
- `assert str(total) == "0.3"`
- `assert total`
@@explain
Floats need tolerance.

@@quiz x4 type=mc lesson=m12-l03
A rule applies for `10 <= age < 18`. Which set of inputs best tests the boundaries?

@@options
- 12, 15
+ 9, 10, 17, 18
- 0, 100
- 10 only
@@explain
Each edge and its neighbour.

@@quiz x5 type=mc lesson=m12-l04
Which test does pytest collect by default?

@@options
- `tests/check_feeds.py::test_parse`
+ `tests/test_feeds.py::test_parse`
- `tests/test_feeds.py::check_parse`
- `tests/test_feeds.py::TestFeeds::test_x` where TestFeeds defines `__init__`
@@explain
Discovery rules: test_*.py files, test* functions, Test* classes without __init__.

@@quiz x6 type=scenario lesson=m12-l04
A test reproduces a known bug scheduled for next sprint. How do you keep CI green while keeping the bug visible?

@@options
- Comment out the test
+ `@pytest.mark.xfail(reason="#142", strict=True)`
- `@pytest.mark.skip` with no reason
- Delete the assertion
@@explain
strict xfail alerts you when it unexpectedly passes.

@@quiz x7 type=predict lesson=m12-l05
A module-scoped fixture returns a list; `test_a` appends to it; `test_b` asserts it's empty. Result?

@@options
- Both pass
+ test_b fails (if it runs after test_a): the list is shared across the module
- test_a fails
- pytest refuses to run
@@explain
Mutable data needs function scope.

@@quiz x8 type=mc lesson=m12-l05
Where does fixture teardown code go?

@@options
- Before `yield`
+ After `yield`; it runs even if the test failed
- In the test function
- In conftest.py's `__del__`
@@explain
yield fixtures guarantee cleanup.

@@quiz x9 type=mc lesson=m12-l06
Two stacked `parametrize` decorators with 3 and 4 values generate how many tests?

@@options
- 7
+ 12
- 3
- 4
@@explain
Cartesian product.

@@quiz x10 type=mc lesson=m12-l07
What should usually NOT be mocked?

@@options
- An external payment API
- The system clock
+ Your own pure ranking function
- An email sender
@@explain
Mock boundaries, not your logic.

@@quiz x11 type=predict lesson=m12-l07
`service.py` does `from feeds import fetch`. The test does `patch("feeds.fetch")`. Does `service.run()` use the mock?

@@options
- Yes
+ No: patch `service.fetch`, where the name is looked up
- Only with MagicMock
- Only with autospec
@@explain
Patch where it's used.

@@quiz x12 type=scenario lesson=m12-l11
Your weather client must handle 404, 429 with Retry-After, and timeouts. How do you test these without the internet?

@@options
- Wait for the real API to fail
+ Inject an `httpx.Client` with a `MockTransport` whose handler returns those statuses or raises timeouts, and assert both the outcome and the request sent
- Skip those cases
- Use a production API key in CI
@@explain
Fake transports give full control.

@@quiz x13 type=debug lesson=m12-l11
A test sets `os.environ["DIGEST_TOP_N"] = "3"` directly; later tests fail depending on order. Fix?

@@options
- Sort tests alphabetically
+ Use `monkeypatch.setenv` (auto-undone) or pass a dict environment to the loader
- Unset it at the end of the test only on success
- Run tests in separate machines
@@explain
Changes must be undone even on failure.

@@quiz x14 type=mc lesson=m12-l08
What does `pytest.raises(ValueError, match="positive")` do if the code raises nothing?

@@options
- Passes
+ Fails with "DID NOT RAISE"
- Skips
- Raises ValueError itself
@@explain
Missing exceptions are caught.

@@quiz x15 type=predict lesson=m12-l12
```python
async def total(xs): return sum(xs)
def test_total():
    assert total([1, 2])
```

@@options
- Fails because 3 != True
+ Passes without testing anything: it asserts a (truthy) coroutine object that's never awaited
- Raises TypeError
- Is skipped by pytest
@@explain
Await (or asyncio.run) before asserting.

@@quiz x16 type=mc lesson=m12-l12
How do you verify that a semaphore limits concurrency to 4?

@@options
- Time the run with real sleeps
+ Use a fake whose method counts in-flight calls; assert the peak is exactly 4
- Read the code
- Count threads with ps
@@explain
Measure the behaviour directly.

@@quiz x17 type=mc lesson=m12-l09
Your report shows 100% line coverage but `if express:` never evaluated to False. Which metric reveals it?

@@options
- Mutation score only
+ Branch coverage
- Test count
- Runtime
@@explain
Branch coverage tracks both outcomes.

@@quiz x18 type=scenario lesson=m12-l09
A bug was reported and fixed. What must accompany the fix?

@@options
- Nothing
+ A regression test that failed before the fix and passes after it
- A comment saying "fixed"
- A higher coverage threshold
@@explain
Bugs shouldn't come back silently.

@@quiz x19 type=mc lesson=m12-l10
In TDD, why must you see a new test fail first?

@@options
- Tradition
+ It proves the test can detect the missing behaviour (and isn't accidentally passing)
- pytest requires it
- To slow down coding
@@explain
Red, then green.

@@quiz x20 type=mc lesson=m12-l13
Which is a good property for testing a JSON serializer?

@@options
- Output is always shorter than input
+ Round-trip: `loads(dumps(x)) == x` for generated values
- Output contains no quotes
- Serialization takes under 1 ms
@@explain
Round-trip properties catch encoding edge cases.

@@exercise c1 level=challenge lesson=m12-l03 title="Write a test suite that catches the bugs"
`password_strength(pw)` returns `"weak"`, `"medium"` or `"strong"`:

- `"weak"` if shorter than 8 characters, or if it contains only letters, or only digits;
- `"strong"` if at least 12 characters **and** contains a lowercase letter, an uppercase letter, a digit **and** a symbol (any non-alphanumeric character);
- `"medium"` otherwise.
- Non-string input raises `TypeError`.

Write **test functions** (names starting with `test_`) that fully specify this behaviour. Your tests are run against a correct implementation (all must pass) and against five buggy implementations (each bug must make at least one of your tests fail). Provide a function `implementation_under_test()` returning the function to test — your tests must call `implementation_under_test()(...)`, so the check can swap implementations.

@@starter
import re

def password_strength(pw):        # reference implementation (the check also swaps in buggy versions)
    if not isinstance(pw, str):
        raise TypeError("password must be a string")
    if len(pw) < 8 or pw.isalpha() or pw.isdigit():
        return "weak"
    if (len(pw) >= 12 and re.search(r"[a-z]", pw) and re.search(r"[A-Z]", pw)
            and re.search(r"\d", pw) and re.search(r"[^A-Za-z0-9]", pw)):
        return "strong"
    return "medium"


def implementation_under_test():
    return password_strength      # the check will replace this function


def test_example():
    f = implementation_under_test()
    assert f("abc") == "weak"
@@check
import re as _re
def correct(pw):
    if not isinstance(pw, str): raise TypeError("password must be a string")
    if len(pw) < 8 or pw.isalpha() or pw.isdigit(): return "weak"
    if len(pw) >= 12 and _re.search(r"[a-z]", pw) and _re.search(r"[A-Z]", pw) and _re.search(r"\d", pw) and _re.search(r"[^A-Za-z0-9]", pw):
        return "strong"
    return "medium"
def bug_len_off_by_one(pw):
    if not isinstance(pw, str): raise TypeError
    if len(pw) <= 8 or pw.isalpha() or pw.isdigit(): return "weak"
    return correct(pw)
def bug_no_symbol_needed(pw):
    r = correct(pw)
    if r == "medium" and len(pw) >= 12 and _re.search(r"[a-z]", pw) and _re.search(r"[A-Z]", pw) and _re.search(r"\d", pw): return "strong"
    return r
def bug_digits_only_ok(pw):
    if isinstance(pw, str) and pw.isdigit() and len(pw) >= 8: return "medium"
    return correct(pw)
def bug_no_type_check(pw):
    try: return correct(pw)
    except TypeError: return "weak"
def bug_strong_at_11(pw):
    r = correct(pw)
    if r == "medium" and len(pw) == 11 and _re.search(r"[a-z]", pw) and _re.search(r"[A-Z]", pw) and _re.search(r"\d", pw) and _re.search(r"[^A-Za-z0-9]", pw):
        return "strong"
    return r
_tests = [v for k, v in sorted(globals().items()) if k.startswith("test_") and callable(v)]
assert len(_tests) >= 3, "write several focused tests"
def _run_all(impl):
    global implementation_under_test
    implementation_under_test = lambda: impl
    failed = 0
    for t in _tests:
        try:
            t()
        except Exception:
            failed += 1
    return failed
assert _run_all(correct) == 0, "your tests must pass for the correct implementation"
for bug in (bug_len_off_by_one, bug_no_symbol_needed, bug_digits_only_ok, bug_no_type_check, bug_strong_at_11):
    assert _run_all(bug) > 0, f"your tests did not catch {bug.__name__}"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m12-l07 title="Test a service with fakes and mocks"
`DigestService(source, notifier, clock)` (given in the starter) builds a weekly digest: it fetches articles from `source.fetch(since)` where `since` is 7 days before `clock()`, keeps those with `score >= 0.5`, sorts by score descending, sends one message via `notifier.send(subject, body)` if there's at least one article, and returns the number of articles sent. If `source.fetch` raises `ConnectionError`, it sends a failure notice `("Digest failed", "source unavailable")` and returns 0.

Write tests `test_selects_and_sorts`, `test_no_articles_sends_nothing`, `test_since_is_seven_days_before_now`, `test_source_failure_sends_notice`. Use `unittest.mock.Mock(spec=...)` for the notifier (assert the interaction) and a fake or stub for the source. Your tests must call `make_service(source, notifier, clock)` (provided) so the check can swap in buggy services.

@@starter
from datetime import datetime, timedelta, timezone
from unittest.mock import Mock

class Notifier:
    def send(self, subject, body): ...

class DigestService:
    def __init__(self, source, notifier, clock):
        self.source, self.notifier, self.clock = source, notifier, clock

    def run(self):
        since = self.clock() - timedelta(days=7)
        try:
            articles = self.source.fetch(since)
        except ConnectionError:
            self.notifier.send("Digest failed", "source unavailable")
            return 0
        picked = sorted((a for a in articles if a["score"] >= 0.5), key=lambda a: -a["score"])
        if picked:
            self.notifier.send("Weekly digest", "\n".join(a["title"] for a in picked))
        return len(picked)


def make_service(source, notifier, clock):
    return DigestService(source, notifier, clock)


def test_selects_and_sorts():
    pass
@@check
from datetime import datetime, timedelta, timezone
from unittest.mock import Mock
_tests = {k: v for k, v in globals().items() if k in ("test_selects_and_sorts", "test_no_articles_sends_nothing",
                                                     "test_since_is_seven_days_before_now", "test_source_failure_sends_notice")}
assert len(_tests) == 4, "write all four tests"
_Good = DigestService
def _swap(cls):
    global make_service
    make_service = lambda s, n, c: cls(s, n, c)
def _failures():
    n = 0
    for t in _tests.values():
        try: t()
        except Exception: n += 1
    return n
_swap(_Good)
assert _failures() == 0, "your tests must pass for the correct service"
class BugThreshold(_Good):
    def run(self):
        since = self.clock() - timedelta(days=7)
        arts = sorted((a for a in self.source.fetch(since) if a["score"] > 0.5), key=lambda a: -a["score"])
        if arts: self.notifier.send("Weekly digest", "\n".join(a["title"] for a in arts))
        return len(arts)
class BugUnsorted(_Good):
    def run(self):
        since = self.clock() - timedelta(days=7)
        arts = [a for a in self.source.fetch(since) if a["score"] >= 0.5]
        if arts: self.notifier.send("Weekly digest", "\n".join(a["title"] for a in arts))
        return len(arts)
class BugSendsEmpty(_Good):
    def run(self):
        since = self.clock() - timedelta(days=7)
        arts = sorted((a for a in self.source.fetch(since) if a["score"] >= 0.5), key=lambda a: -a["score"])
        self.notifier.send("Weekly digest", "\n".join(a["title"] for a in arts))
        return len(arts)
class BugWrongWindow(_Good):
    def run(self):
        since = self.clock() - timedelta(days=1)
        arts = sorted((a for a in self.source.fetch(since) if a["score"] >= 0.5), key=lambda a: -a["score"])
        if arts: self.notifier.send("Weekly digest", "\n".join(a["title"] for a in arts))
        return len(arts)
for bug in (BugThreshold, BugUnsorted, BugSendsEmpty, BugWrongWindow):
    _swap(bug)
    assert _failures() > 0, f"your tests did not catch {bug.__name__}"
class BugNoNotice(_Good):
    def run(self):
        since = self.clock() - timedelta(days=7)
        try:
            arts = self.source.fetch(since)
        except ConnectionError:
            return 0
        return _Good.run(self)
_swap(BugNoNotice)
assert _failures() > 0, "your tests did not catch a missing failure notice"
_swap(_Good)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m12-l06 title="A parametrize-and-report engine"
Write `run_parametrized(test_fn, argnames, rows, ids=None)` that runs `test_fn` once per row (`argnames` is a comma-separated string; each row is a tuple, or a single value when there's one argname), and returns a list of `(test_id, outcome, detail)`. `test_id` is `f"{test_fn.__name__}[{id}]"` where `id` comes from `ids` (a list or a function applied to the row) or defaults to the row values joined with `"-"` (using `str`). Outcomes: `"passed"`; `"failed"` with `detail` = the assertion message (or `"assertion failed"` if empty); `"error"` with `detail` = `"<ExcType>: <message>"`. Additionally, a row given as a dict `{"values": tuple, "xfail": reason}` is an expected failure: report `"xfailed"` (detail = reason) if it fails or errors, and `"XPASS"` (detail = reason) if it passes. Finally write `summary(results)` returning a string like `"3 passed, 1 failed, 1 error, 1 xfailed, 0 XPASS"` (always all five counts, in that order).

@@starter
def run_parametrized(test_fn, argnames, rows, ids=None):
    pass


def summary(results):
    pass
@@check
def slug(t): return "-".join(t.lower().split())
def test_slug(title, expected):
    assert slug(title) == expected, f"{slug(title)!r} != {expected!r}"
rows = [("Hello World", "hello-world"), ("RAG: a guide", "rag-a-guide"), ("  x  ", "x"),
        {"values": ("Ça va", "ca-va"), "xfail": "accents not handled yet"}, {"values": ("ok", "ok"), "xfail": "should pass now"}]
res = run_parametrized(test_slug, "title, expected", rows)
assert res[0] == ("test_slug[Hello World-hello-world]", "passed", "")
assert res[1] == ("test_slug[RAG: a guide-rag-a-guide]", "failed", "'rag:-a-guide' != 'rag-a-guide'")
assert res[3] == ("test_slug[Ça va-ca-va]", "xfailed", "accents not handled yet")
assert res[4][1:] == ("XPASS", "should pass now")
def test_div(n):
    assert 10 / n > 0
res2 = run_parametrized(test_div, "n", [5, 0, -2], ids=lambda row: f"n={row[0]}")
assert [r[:2] for r in res2] == [("test_div[n=5]", "passed"), ("test_div[n=0]", "error"), ("test_div[n=-2]", "failed")]
assert res2[1][2] == "ZeroDivisionError: division by zero" and res2[2][2] == "assertion failed"
res3 = run_parametrized(test_div, "n", [1, 2], ids=["one", "two"])
assert [r[0] for r in res3] == ["test_div[one]", "test_div[two]"]
assert summary(res + res2) == "3 passed, 2 failed, 1 error, 1 xfailed, 1 XPASS", summary(res + res2)
print("✓ Challenge 3 passed")
