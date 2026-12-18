@@meta
id: m05-exam
title: "Module 5 Examination: Concurrency & Asynchronous Python"

@@section intro
This exam checks whether you can reason about **where time goes** and choose and apply the right concurrency model: threads, processes or asyncio, with limits, timeouts, cancellation and error handling.

- **Part A:** 26 questions across all 16 lessons: timing predictions, debugging, design scenarios, code interpretation and multiple choice.
- **Part B:** 4 coding challenges, checked automatically (they use asyncio, which runs in the browser).

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=m05-l01
Which statement is correct?

@@options
- Concurrency requires multiple CPU cores
+ Concurrency is about many tasks making progress in overlapping periods (possible on one core); parallelism is simultaneous execution on multiple cores
- Parallelism is always faster than concurrency
- They are the same thing
@@explain
Interleaving needs one core; simultaneous execution needs several.

@@quiz x2 type=predict lesson=m05-l01
With Amdahl's law, what is the maximum speed-up for a program that is 80% parallelisable, using 4 workers?

@@options
- 4×
+ 2.5×
- 3.2×
- 5×
@@explain
1 / (0.2 + 0.8/4) = 1 / 0.4 = 2.5.

@@quiz x3 type=predict lesson=m05-l02
Roughly how long does this take?

```python
async def main():
    await asyncio.gather(asyncio.sleep(0.3), asyncio.sleep(0.2), asyncio.sleep(0.1))
asyncio.run(main())
```

@@options
- 0.6 s
+ 0.3 s
- 0.1 s
- 0 s
@@explain
The waits overlap; the batch takes as long as the longest.

@@quiz x4 type=debug lesson=m05-l03
An async crawler's 50 concurrent fetches take as long as 50 sequential ones. The fetch function contains `requests.get(url)`. Why?

@@options
- 50 is too many tasks
+ `requests.get` blocks the event loop, so the coroutines can only run one after another
- `gather` runs sequentially by design
- The GIL prevents async I/O
@@explain
Use an async client (`httpx.AsyncClient`) or offload with `asyncio.to_thread`.

@@quiz x5 type=scenario lesson=m05-l03
A job's wall time is 40 s and its CPU time is 38 s. What kind of job is it, and what would help?

@@options
- I/O-bound: use asyncio
+ CPU-bound: use multiple processes (or a better algorithm / native library)
- I/O-bound: use threads
- Memory-bound: add RAM
@@explain
CPU time ≈ wall time means the CPU was busy the whole time.

@@quiz x6 type=mc lesson=m05-l04
What is true about threads compared with processes?

@@options
- Threads have separate memory spaces
+ Threads in a process share memory and resources; processes are isolated and must serialise data to communicate
- Processes are cheaper to create than threads
- A crash in one thread never affects other threads
@@explain
Sharing makes threads cheap and race-prone; isolation makes processes safe and costly.

@@quiz x7 type=predict lesson=m05-l05
A pure-Python function takes 1 s. You run 4 copies in 4 threads on standard CPython (with the GIL) on an 8-core machine. About how long?

@@options
- 0.25 s
- 1 s
+ About 4 s
- 8 s
@@explain
Only one thread executes Python bytecode at a time.

@@quiz x8 type=mc lesson=m05-l05
Which workload *does* benefit from threads despite the GIL?

@@options
- Nested pure-Python loops computing primes
+ Downloading many files (the GIL is released while waiting on the network)
- Parsing millions of small JSON strings with `json.loads`
- Pure-Python string manipulation
@@explain
Waiting releases the GIL, so I/O overlaps.

@@quiz x9 type=mc lesson=m05-l12
What happens to an exception raised inside a function submitted to a `ThreadPoolExecutor`?

@@options
- It crashes the program immediately
+ It's stored in the Future and re-raised when `future.result()` is called
- It's printed and discarded
- The pool restarts the task
@@explain
Always retrieve results (or exceptions) from futures.

@@quiz x10 type=debug lesson=m05-l13
On macOS, a script creating a `ProcessPoolExecutor` at the top level fails with a RuntimeError about bootstrapping/the main module. Fix?

@@options
- Use threads
+ Put the pool-creating code under `if __name__ == "__main__":`
- Use fewer workers
- Add `chunksize`
@@explain
With spawn, each worker imports the main module; the guard prevents recursion.

@@quiz x11 type=scenario lesson=m05-l13
`pool.map(score, items)` over 1 million tiny items with a process pool is slower than a plain loop. What's the most likely fix?

@@options
- Use more workers
+ Use a large `chunksize` (or batch items) to amortise per-task communication overhead
- Use a lambda instead of a function
- Switch to asyncio
@@explain
Per-task pickling and IPC overhead dominated.

@@quiz x12 type=predict lesson=m05-l14
Two threads each run `counter += 1` 100,000 times without a lock. Which outcome is possible?

@@options
- Exactly 200,000 always
+ Any value up to 200,000 (updates can be lost), and it may differ between runs
- More than 200,000
- An exception every time
@@explain
Read-modify-write races lose updates intermittently.

@@quiz x13 type=scenario lesson=m05-l14
`transfer(a, b)` locks `a` then `b`; `transfer(b, a)` locks `b` then `a`. The system occasionally freezes. What's the fix?

@@options
- Remove the locks
+ Acquire locks in a consistent global order (e.g. by account id) or use a single lock
- Add `time.sleep` between acquisitions
- Use more threads
@@explain
Inconsistent ordering causes deadlock cycles.

@@quiz x14 type=predict lesson=m05-l06
What is printed?

```python
import asyncio
async def hello():
    print("inside")
    return 5
async def main():
    c = hello()
    print("created")
    print(await c)
asyncio.run(main())
```

@@options
- `inside` `created` `5`
+ `created` `inside` `5`
- `created` `5`
- `5`
@@explain
Calling a coroutine function only creates a coroutine; its body runs when awaited.

@@quiz x15 type=mc lesson=m05-l06
When can another asyncio task run while your coroutine is executing?

@@options
- Any time the OS decides
+ Only when your coroutine reaches an `await` that suspends
- Every 5 ms
- Only after your coroutine returns
@@explain
asyncio is cooperative.

@@quiz x16 type=mc lesson=m05-l07
What does the event loop do when no task is ready to run?

@@options
- Busy-waits at 100% CPU
+ Blocks in one OS call (epoll/kqueue/select) until a socket is ready or the next timer is due
- Exits
- Restarts all tasks
@@explain
That single call lets one thread wait on thousands of operations.

@@quiz x17 type=predict lesson=m05-l08
What is printed?

```python
async def f(x):
    await asyncio.sleep(0.1 * (3 - x))
    return x
async def main():
    print(await asyncio.gather(f(1), f(2), f(3)))
asyncio.run(main())
```

@@options
- `[3, 2, 1]`
+ `[1, 2, 3]`
- `[2, 1, 3]`
- Random order
@@explain
`gather` returns results in argument order.

@@quiz x18 type=scenario lesson=m05-l08
You query 6 data sources; if any is down you still want the rest. Which call fits?

@@options
- A `TaskGroup`
+ `gather(..., return_exceptions=True)` and filter the exceptions out
- Plain `gather(...)`
- Sequential awaits in one try block
@@explain
TaskGroup cancels siblings on failure; plain gather raises the first error to you.

@@quiz x19 type=debug lesson=m05-l08
Background tasks created with `asyncio.create_task(log_event(e))` sometimes never complete, and logs show "Task was destroyed but it is pending!". Why?

@@options
- The tasks raised exceptions
+ No strong reference was kept; the loop's weak reference let the tasks be garbage-collected
- `create_task` must be followed by `asyncio.run`
- The loop was too busy
@@explain
Keep references (a set with a done-callback) or use a TaskGroup.

@@quiz x20 type=mc lesson=m05-l15
Which statement about async generators is correct?

@@options
- They are consumed with a normal `for` loop
+ They are `async def` functions containing `yield`, consumed with `async for`, and may `await` between yields
- They run all iterations concurrently
- They can't be stopped early
@@explain
Async generators are lazy and sequential; they can await I/O between items.

@@quiz x21 type=predict lesson=m05-l09
30 requests of 0.1 s each run with `gather` and `asyncio.Semaphore(5)`. Roughly how long?

@@options
- 0.1 s
+ 0.6 s
- 3.0 s
- 0.5 s
@@explain
30 / 5 = 6 waves × 0.1 s.

@@quiz x22 type=mc lesson=m05-l09
Why should one `httpx.AsyncClient` be shared across many requests?

@@options
- Clients can't be created twice
+ It pools and reuses connections, avoiding repeated TCP/TLS setup
- It makes requests sequential
- It disables timeouts
@@explain
Connection reuse saves round trips.

@@quiz x23 type=debug lesson=m05-l16
A worker loop catches `except BaseException: log(); continue`. During deployment, the process can't be shut down cleanly. Why?

@@options
- Logging is too slow
+ It swallows `CancelledError`, so cancelled workers keep running
- `continue` is invalid in async code
- The queue is too large
@@explain
Re-raise `CancelledError`; never swallow cancellation.

@@quiz x24 type=predict lesson=m05-l16
What is printed?

```python
async def main():
    try:
        await asyncio.wait_for(asyncio.sleep(1), timeout=0.05)
        print("A")
    except TimeoutError:
        print("B")
asyncio.run(main())
```

@@options
- `A`
+ `B`
- `A` then `B`
- Nothing
@@explain
The sleep is cancelled at the deadline and `TimeoutError` is raised.

@@quiz x25 type=scenario lesson=m05-l10
An async batch of 10 operations of 0.1 s each takes ~1 s instead of ~0.1 s, and debug mode reports no slow callbacks. What's the most likely cause?

@@options
- A blocking call
+ The operations are awaited sequentially (e.g. `await` inside a `for` loop)
- Too many tasks
- Missing timeouts
@@explain
No slow callbacks means nothing blocks; sequential awaits are the remaining explanation.

@@quiz x26 type=scenario lesson=m05-l11
An app makes 3 independent LLM calls (2 s, 4 s, 3 s), then a final call (2 s) that combines their answers. Which design and best-case total time?

@@options
- Sequential: 11 s
+ asyncio: gather the three (4 s) then the final call (2 s) ≈ 6 s
- Processes: ≈ 2 s
- Threads: ≈ 11 s
@@explain
Overlap the independent calls; the dependent call must wait for them.

@@exercise c1 level=challenge lesson=m05-l09 title="A bounded concurrent collector"
Write `async def collect(fetch, ids, max_concurrency)` where `fetch(id)` is a coroutine function. Requirements:

- run fetches concurrently with **at most** `max_concurrency` in flight (create an `asyncio.Semaphore` inside the function);
- return a dict with `"results"` (id → value for successes) and `"errors"` (id → exception class name for failures);
- exceptions from individual fetches must not stop the others.

@@starter
import asyncio

async def collect(fetch, ids, max_concurrency):
    pass
@@check
import asyncio, time
state = {"active": 0, "peak": 0}
async def fetch(i):
    state["active"] += 1
    state["peak"] = max(state["peak"], state["active"])
    try:
        await asyncio.sleep(0.02)
        if i % 5 == 0:
            raise ConnectionError("down")
        if i == 7:
            raise ValueError("bad")
        return i * 10
    finally:
        state["active"] -= 1
start = time.perf_counter()
out = asyncio.run(collect(fetch, list(range(1, 21)), 4))
elapsed = time.perf_counter() - start
assert state["peak"] == 4, f"peak concurrency {state['peak']}"
assert out["errors"] == {5: "ConnectionError", 7: "ValueError", 10: "ConnectionError", 15: "ConnectionError", 20: "ConnectionError"}, out["errors"]
assert out["results"][1] == 10 and len(out["results"]) == 15
assert elapsed < 0.2, f"{elapsed:.2f}s: fetches must overlap"
assert asyncio.run(collect(fetch, [], 3)) == {"results": {}, "errors": {}}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m05-l16 title="Timeouts and retries"
Write `async def fetch_with_retry(fetch, key, attempts=3, timeout=0.05)` that calls `await fetch(key, attempt)` with a per-attempt timeout, retrying on `TimeoutError` and `ConnectionError` only. Other exceptions propagate immediately. Return a tuple `(value, attempts_used)`. If every attempt fails, re-raise the last exception.

@@starter
import asyncio

async def fetch_with_retry(fetch, key, attempts=3, timeout=0.05):
    pass
@@check
import asyncio, time
async def fetch(key, attempt):
    if key == "slow-then-ok" and attempt == 0:
        await asyncio.sleep(1)
    if key == "reset-twice" and attempt < 2:
        raise ConnectionError("reset")
    if key == "always-slow":
        await asyncio.sleep(1)
    if key == "bug":
        raise KeyError(key)
    await asyncio.sleep(0)
    return f"{key}@{attempt}"
start = time.perf_counter()
assert asyncio.run(fetch_with_retry(fetch, "ok")) == ("ok@0", 1)
assert asyncio.run(fetch_with_retry(fetch, "slow-then-ok")) == ("slow-then-ok@1", 2)
assert asyncio.run(fetch_with_retry(fetch, "reset-twice")) == ("reset-twice@2", 3)
try:
    asyncio.run(fetch_with_retry(fetch, "always-slow", attempts=2)); raise AssertionError("expected TimeoutError")
except TimeoutError:
    pass
try:
    asyncio.run(fetch_with_retry(fetch, "bug")); raise AssertionError("expected KeyError")
except KeyError:
    pass
assert time.perf_counter() - start < 0.6, "timeouts must abandon slow attempts"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m05-l15 title="Stream, batch and process"
Write two things:

1. An async generator `paginate(get_page)` that yields items from `await get_page(n)` for `n = 1, 2, …` until a page returns an empty list. It must be lazy.
2. `async def process_stream(get_page, handle, batch_size)` that consumes `paginate`, groups items into batches of `batch_size`, processes each batch **concurrently** with `gather(*(handle(i) for i in batch))`, and returns the flat list of all results in order.

@@starter
import asyncio

async def paginate(get_page):
    pass

async def process_stream(get_page, handle, batch_size):
    pass
@@check
import asyncio, inspect, time
assert inspect.isasyncgenfunction(paginate)
pages_requested = []
async def get_page(n):
    pages_requested.append(n)
    await asyncio.sleep(0)
    return {1: [1, 2, 3], 2: [4, 5], 3: [6, 7, 8, 9]}.get(n, [])
async def handle(i):
    await asyncio.sleep(0.03)
    return i * i
start = time.perf_counter()
res = asyncio.run(process_stream(get_page, handle, 3))
elapsed = time.perf_counter() - start
assert res == [i * i for i in range(1, 10)], res
assert elapsed < 0.2, f"{elapsed:.2f}s: process each batch concurrently"
pages_requested.clear()
async def first_two():
    out = []
    async for x in paginate(get_page):
        out.append(x)
        if len(out) == 2:
            break
    return out
assert asyncio.run(first_two()) == [1, 2] and pages_requested == [1], "paginate must be lazy"
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m05-l08 title="First valid answer wins"
Write `async def first_valid(funcs, is_valid, timeout)`: run all coroutine functions concurrently; return the first result for which `is_valid(result)` is True, cancelling all remaining tasks. Results that are invalid, and tasks that raise, are ignored. If nothing valid arrives within `timeout` seconds (or everything finishes without a valid result), return `None`, and make sure no task is left running.

@@starter
import asyncio

async def first_valid(funcs, is_valid, timeout):
    pass
@@check
import asyncio, time
cancelled = []
def make(value, delay, fail=False):
    async def f():
        try:
            await asyncio.sleep(delay)
        except asyncio.CancelledError:
            cancelled.append(value); raise
        if fail:
            raise RuntimeError(value)
        return value
    return f
async def run(*a):
    r = await first_valid(*a)
    await asyncio.sleep(0.01)
    return r
start = time.perf_counter()
assert asyncio.run(run([make("", 0.01), make("boom", 0.02, True), make("good answer", 0.04), make("late", 0.5)], bool, 1.0)) == "good answer"
assert time.perf_counter() - start < 0.2 and cancelled == ["late"], cancelled
cancelled.clear()
start = time.perf_counter()
assert asyncio.run(run([make("a", 0.5), make("b", 0.6)], bool, 0.05)) is None
assert time.perf_counter() - start < 0.2 and sorted(cancelled) == ["a", "b"], "cancel everything on timeout"
assert asyncio.run(run([make("", 0.01), make("x", 0.01, True)], bool, 1.0)) is None
print("✓ Challenge 4 passed")
