@@meta
id: m11-exam
title: "Module 11 Examination: Clean Code & Software Design"

@@section intro
This exam checks whether you can recognise design problems, choose proportionate solutions, and refactor safely.

- **Part A:** 20 questions across all 13 lessons.
- **Part B:** 3 refactoring challenges, checked automatically against the original behaviour.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=m11-l01
Which name is best for a function returning whether a subscription has lapsed?

@@options
- `check(sub)`
- `subscription_function(sub)`
+ `is_expired(subscription)`
- `flag(sub)`
@@explain
Boolean functions read as questions.

@@quiz x2 type=mc lesson=m11-l01
What should comments mainly explain?

@@options
- What each line does
+ Why the code is the way it is (constraints, business rules, workarounds)
- Who wrote it
- Old versions of the code
@@explain
Good names explain what.

@@quiz x3 type=scenario lesson=m11-l02
A function fetches data over HTTP, applies pricing rules and writes a PDF. You need to unit-test the pricing rules. Best refactoring?

@@options
- Mock HTTP and the PDF writer in every test
+ Extract the pricing rules into a pure function taking data in and returning results
- Test only manually
- Add more comments
@@explain
Functional core, imperative shell.

@@quiz x4 type=predict lesson=m11-l03
`TIMEOUT_SECONDS = 30` and `MAX_RETRIES_BEFORE_ALERT = 30`. Should they become one constant `THIRTY`?

@@options
- Yes, DRY
+ No: equal values, different knowledge; they'll change independently
- Yes, if in the same file
- Only in tests
@@explain
DRY targets duplicated knowledge.

@@quiz x5 type=mc lesson=m11-l03
A helper has grown five boolean flags, one per caller. What's the diagnosis?

@@options
- Good reuse
+ A wrong abstraction; inline it and re-extract only what's truly shared
- Missing type hints
- Too few tests only
@@explain
Duplication is cheaper than the wrong abstraction.

@@quiz x6 type=mc lesson=m11-l04
Which change best applies the Open/Closed Principle for adding export formats?

@@options
- Add another `elif fmt == ...` branch
+ Add a new exporter class/function and register it; the export dispatcher stays unchanged
- Copy the export module
- Use global variables
@@explain
Extend by adding code.

@@quiz x7 type=debug lesson=m11-l04
Changing email templates broke tax calculation. Which principle was violated?

@@options
- OCP
+ SRP
- LSP
- ISP
@@explain
Two reasons to change in one unit.

@@quiz x8 type=mc lesson=m11-l12
A subclass overrides `save()` to raise `NotImplementedError`. Which principle does it violate?

@@options
- SRP
- OCP
+ LSP
- DIP
@@explain
It can't substitute for its base type.

@@quiz x9 type=mc lesson=m11-l12
What does Dependency Inversion recommend?

@@options
- Low-level modules import high-level ones
+ High-level policy depends on abstractions; details implement them
- Avoid dependencies entirely
- Use inheritance for everything
@@explain
Enables fakes and swappable infrastructure.

@@quiz x10 type=mc lesson=m11-l05
Which is the clearest sign of low cohesion?

@@options
- A module named `ranking.py` with scoring functions
+ A 1,500-line `utils.py` with dates, email, HTTP retries and ranking
- A package with an `__init__.py`
- A module with type hints
@@explain
Unrelated concerns in one place.

@@quiz x11 type=scenario lesson=m11-l05
`models.py` and `utils.py` import each other. What's the best fix?

@@options
- Import inside functions everywhere
+ Move the shared code into its own module (or fix the dependency direction)
- Rename the files
- Merge the whole project into one file
@@explain
Break cycles structurally.

@@quiz x12 type=predict lesson=m11-l06
```python
def log(msg, at=time.time()):
    return (at, msg)
```
Two calls a minute apart return…

@@options
- Different timestamps
+ The same timestamp: the default was evaluated once at definition time
- An error
- None
@@explain
Inject the clock or use `None` defaults.

@@quiz x13 type=mc lesson=m11-l06
Where should real dependencies (HTTP client, DB, settings) be created and wired?

@@options
- Inside each service method
+ In a composition root (main/app factory)
- In global variables in every module
- In tests only
@@explain
Everything else receives them.

@@quiz x14 type=mc lesson=m11-l07
What does `raise FeedFormatError("…") from exc` preserve?

@@options
- Nothing
+ The original exception as the cause, visible in the traceback
- The return value
- The log level
@@explain
Chaining keeps debugging context.

@@quiz x15 type=debug lesson=m11-l07
An ingestion job uses `except Exception: pass` around each feed and silently lost a source for weeks. Better?

@@options
- Catch BaseException
+ Catch specific errors, translate them into domain errors, log them (with traceback) and surface failures (alert/exit code)
- Remove all try/except
- Print the error
@@explain
Never swallow errors silently.

@@quiz x16 type=mc lesson=m11-l08
Why use `logger.info("synced %d items", n)` rather than `print(f"synced {n} items")` in an application?

@@options
- print is slower
+ Logging adds levels, timestamps, sources and configurable destinations, and formats lazily
- f-strings are deprecated
- print can't show numbers
@@explain
Diagnostics need structure and control.

@@quiz x17 type=mc lesson=m11-l09
What must remain true after a refactoring?

@@options
- The code is shorter
+ Observable behaviour is unchanged (tests stay green)
- No new functions exist
- Performance doubled
@@explain
Behaviour changes are separate commits.

@@quiz x18 type=scenario lesson=m11-l10
Which technical debt should usually be paid down first?

@@options
- The ugliest code in a module nobody has touched in years
+ Debt in frequently changed code that slows every change there
- The oldest TODO
- Debt in test files only
@@explain
Prioritise by interest.

@@quiz x19 type=mc lesson=m11-l11
What belongs at the top of a README?

@@options
- The license text
+ What the project does and a quick start to get it running
- The full changelog
- Internal architecture diagrams
@@explain
Answer what/why/how-to-run first.

@@quiz x20 type=scenario lesson=m11-l13
For a single CSV input format, a teammate proposes a plugin framework with factories and YAML configuration. Your response?

@@options
- Approve: it's future-proof
+ Prefer a simple function with tests; introduce an abstraction when real additional formats appear
- Rewrite in Java
- Remove the tests
@@explain
Avoid speculative generality.

@@exercise c1 level=challenge lesson=m11-l09 title="Refactor a legacy invoice function"
The legacy function below is the specification. Implement `invoice_total(lines, customer, coupon=None)` with **identical results** for all inputs in the hidden test grid (customer types `"regular"`, `"member"`, `"vip"`; coupons `None`, `"WELCOME10"`, `"BIG50"`, `"BOGUS"`; various line lists including empty ones), but with clean structure: named constants, no nesting deeper than one `if` inside a loop/function body, and at least two helper functions. The check compares your function with the legacy one and inspects your source for the absence of the magic numbers `0.07`, `0.12` and `50` outside constant definitions.

```python norun
def legacy(l, c, cp=None):
    t = 0
    for x in l:
        if x["q"] > 0:
            if x.get("taxable", True):
                t += x["p"] * x["q"] * 1.2
            else:
                t += x["p"] * x["q"]
    if c == "member":
        t = t - t * 0.07
    else:
        if c == "vip":
            t = t - t * 0.12
    if cp is not None:
        if cp == "WELCOME10":
            t = t - 10 if t > 10 else 0
        else:
            if cp == "BIG50":
                if t >= 200:
                    t = t - 50
    return round(t, 2)
```

@@starter
VAT = 1.2

def invoice_total(lines, customer, coupon=None):
    pass
@@check
import itertools, inspect, re
def legacy(l, c, cp=None):
    t = 0
    for x in l:
        if x["q"] > 0:
            if x.get("taxable", True):
                t += x["p"] * x["q"] * 1.2
            else:
                t += x["p"] * x["q"]
    if c == "member":
        t = t - t * 0.07
    else:
        if c == "vip":
            t = t - t * 0.12
    if cp is not None:
        if cp == "WELCOME10":
            t = t - 10 if t > 10 else 0
        else:
            if cp == "BIG50":
                if t >= 200:
                    t = t - 50
    return round(t, 2)
LINES = [[], [{"p": 5, "q": 1}], [{"p": 100, "q": 2}], [{"p": 100, "q": 2, "taxable": False}, {"p": 3, "q": 0}],
         [{"p": 9.99, "q": 3}, {"p": 40, "q": 1, "taxable": False}], [{"p": 200, "q": 1, "taxable": False}], [{"p": 8, "q": -1}]]
for lines, cust, cp in itertools.product(LINES, ["regular", "member", "vip"], [None, "WELCOME10", "BIG50", "BOGUS"]):
    assert invoice_total(lines, cust, cp) == legacy(lines, cust, cp), (lines, cust, cp)
src = inspect.getsource(invoice_total)
assert not re.search(r"(?<![\w.])(0\.07|0\.12|50)(?![\w.])", src), "use named constants"
helpers = [n for n, o in globals().items() if inspect.isfunction(o) and n not in ("invoice_total", "legacy") and o.__code__.co_filename == "<your code>"]
assert len(helpers) >= 2, "extract at least two helper functions"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m11-l06 title="Inject the hard dependencies"
Rewrite this job so it can be tested deterministically:

```python norun
def send_reminders():
    users = json.load(open("/data/users.json"))
    today = date.today()
    for u in users:
        if (date.fromisoformat(u["expires"]) - today).days in (7, 1):
            smtplib.SMTP("smtp.corp").sendmail("bot@corp", [u["email"]], f"Your plan expires on {u['expires']}")
```

Write `ReminderJob(load_users, today, send)` where `load_users()` returns the user list, `today()` returns a `date`, and `send(email, message)` delivers. Method `run() -> list[str]` sends a reminder to every user whose plan expires in exactly 7 or 1 days (message: `f"Your plan expires on {expires} ({n} day{'s' if n != 1 else ''} left)"`), skips users with a missing email or a missing/malformed `expires` (recording each in `self.skipped` as their email, or `"<unknown>"` when the email is missing, in input order), and returns the list of emails notified in input order. `ReminderJob` must not reference `open`, `json`, `date.today`, `smtplib`.

@@starter
from datetime import date

class ReminderJob:
    pass
@@check
from datetime import date
USERS = [
    {"email": "a@x.io", "expires": "2026-12-23"},
    {"email": "b@x.io", "expires": "2026-12-17"},
    {"email": "c@x.io", "expires": "2027-01-30"},
    {"email": "d@x.io", "expires": "not-a-date"},
    {"expires": "2026-12-23"},
    {"email": "f@x.io"},
]
sent = []
job = ReminderJob(lambda: USERS, lambda: date(2026, 12, 16), lambda email, msg: sent.append((email, msg)))
assert job.run() == ["a@x.io", "b@x.io"]
assert sent == [("a@x.io", "Your plan expires on 2026-12-23 (7 days left)"), ("b@x.io", "Your plan expires on 2026-12-17 (1 day left)")]
assert job.skipped == ["d@x.io", "<unknown>", "f@x.io"], job.skipped
names = set()
for f in vars(ReminderJob).values():
    if callable(f):
        names |= set(f.__code__.co_names)
assert not names & {"open", "json", "smtplib"}, names
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m11-l07 title="Errors, logging and a clean CLI entry point"
Write `main(argv, read_file, out, err, logger) -> int` for a CLI that sums the `amount` column of a CSV file:

- usage: `argv` is the list of arguments after the program name; exactly one path is required, else write `"usage: sum_amounts PATH\n"` to `err` and return `2`;
- `read_file(path)` returns the text or raises `FileNotFoundError`; on that error write `f"error: {path} not found\n"` to `err`, log a WARNING `"missing input %s"` (with the path) and return `1`;
- parse the CSV (header required; must contain an `amount` column, else `err` gets `"error: no 'amount' column\n"`, return 1); rows whose amount isn't a number are skipped and each produces a WARNING log `"row %d: invalid amount %r"` (1-based data row number, original value);
- on success write `f"{total:.2f}\n"` to `out`, log INFO `"summed %d rows (%d skipped)"`, return `0`;
- any **other** exception: log with `logger.exception("unexpected error")`, write `"error: unexpected failure (see logs)\n"` to `err`, return `1`.

`out`/`err` are text streams with `.write`. Use the `csv` module.

@@starter
import csv, io

def main(argv, read_file, out, err, logger) -> int:
    pass
@@check
import io, logging
class Capture(logging.Handler):
    def __init__(self): super().__init__(); self.records = []
    def emit(self, r): self.records.append((r.levelname, r.getMessage(), bool(r.exc_info)))
def run(argv, files, reader=None):
    cap = Capture(); lg = logging.getLogger("sum_amounts.test"); lg.handlers[:] = [cap]; lg.setLevel(logging.DEBUG); lg.propagate = False
    def read(path):
        if path not in files: raise FileNotFoundError(path)
        return files[path]
    o, e = io.StringIO(), io.StringIO()
    code = main(argv, reader or read, o, e, lg)
    return code, o.getvalue(), e.getvalue(), cap.records
F = {"sales.csv": "id,amount\n1,10.50\n2,abc\n3,4.25\n", "bad.csv": "id,price\n1,3\n"}
assert run([], F)[:3] == (2, "", "usage: sum_amounts PATH\n")
code, out, err, logs = run(["sales.csv"], F)
assert (code, out, err) == (0, "14.75\n", "")
assert ("WARNING", "row 2: invalid amount 'abc'", False) in logs and ("INFO", "summed 2 rows (1 skipped)", False) in logs
code, out, err, logs = run(["nope.csv"], F)
assert (code, err) == (1, "error: nope.csv not found\n") and ("WARNING", "missing input nope.csv", False) in logs
assert run(["bad.csv"], F)[:3] == (1, "", "error: no 'amount' column\n")
def boom(path): raise PermissionError("disk on fire")
code, out, err, logs = run(["sales.csv"], F, reader=boom)
assert code == 1 and err == "error: unexpected failure (see logs)\n" and logs[-1] == ("ERROR", "unexpected error", True)
print("✓ Challenge 3 passed")
