@@meta
id: s21-m04-exam
title: "Cheaper, Faster, Bigger Exam"

@@section intro
This exam checks whether you can predict costs, choose measures in the right order, build a time budget, shorten long tails, and let a system grow without it slowing itself down.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s21-m04-l01
An agent now takes 20 steps instead of 10. What happens to its input tokens?

@@options
- They stay the same
- They double exactly
+ They grow to nearly four times as many, because every step sends the history again
- They halve
@@explain
The sum 1 + 2 + … + n grows with the square.

@@quiz x2 type=predict lesson=s21-m04-l01
```python
cost, solved, human = 0.05, 0.9, 6
print(round(cost + (1 - solved) * human, 2))
```

@@options
- `0.05`
+ `0.65`
- `5.45`
- `0.95`
@@explain
The failures cost twelve times as much as the calls. That's where it's worth improving.

@@quiz x3 type=scenario lesson=s21-m04-l01
A plan for 20 dollars flat costs you 6 per user on average. What do you check before publishing it?

@@options
- Whether 20 is a nice number
- The number of buttons
- Whether the average has two decimals
+ The distribution: what the heaviest few percent cost, and whether a limit is needed
@@explain
A few very heavy users can turn the margin round, and flat prices attract them.

@@quiz x4 type=debug lesson=s21-m04-l01
The model predicted 3,000 dollars, the bill says 5,200. The number of users was right. What's a likely gap in the model?

@@options
+ Nightly evaluations, repeats and test environments weren't included
- The month had too many Sundays
- The currency has a different name
- The model was too precise
@@explain
Calls without users are easily forgotten, and show up clearly in the split by feature.

@@quiz x5 type=mc lesson=s21-m04-l02
In which order do you go about saving?

@@options
- The technically most interesting thing first
- Everything at the same time
+ First what brings a lot without a risk for quality, then what has to be measured
- First the largest project
@@explain
Duplicate calls, prompt order and batches hardly need an evaluation.

@@quiz x6 type=predict lesson=s21-m04-l02
```python
bill = {"input": 800, "output": 200}
bill["input"] *= 0.5; bill["output"] *= 0.5; bill["input"] *= 0.8
print(sum(bill.values()))
```

@@options
- `200.0`
- `500.0`
- `300.0`
+ `420.0`
@@explain
Input 800 → 400 → 320, output 100. The third measure only works on what's left.

@@quiz x7 type=mc lesson=s21-m04-l02
A cascade passes 85% of the questions on to the large model. What does that mean?

@@options
- It's working particularly well
+ It hardly saves anything, and takes longer for most questions than going straight to the large one
- The large model is too small
- The threshold should be raised
@@explain
You pay for both. Either the threshold is wrong, or the small one isn't suitable for these tasks.

@@quiz x8 type=scenario lesson=s21-m04-l02
A measure needs 6 weeks of work (3,000 dollars each) and saves 200 dollars a month. Decision?

@@options
- At once, every dollar counts
- First hire two people
+ Leave it: it would only pay for itself after seven and a half years
- Do half of it
@@explain
18,000 / 200 = 90 months. By then, the model will have been replaced several times.

@@quiz x9 type=mc lesson=s21-m04-l03
What is "slack" in a request with several steps?

@@options
- The time that a step has already lost
+ How much longer a step may take without the whole taking longer
- The sum of all pauses
- The reserve of the server
@@explain
Steps on the longest path have none. Only there is it worth shortening something.

@@quiz x10 type=predict lesson=s21-m04-l03
```python
first, tokens, speed = 0.5, 300, 50
print(first + tokens / speed, first + (tokens / 3) / speed)
```

@@options
+ `6.5 2.5`
- `6.5 6.5`
- `0.5 0.2`
- `15.5 5.5`
@@explain
Shorter answers are the strongest lever when the whole answer is needed.

@@quiz x11 type=debug lesson=s21-m04-l03
To save time, an assistant sends the confirmation email while the check is still running. Now and then, the check says no. What's the rule?

@@options
- Check faster
- Send two emails
+ Only things without an effect may be started on suspicion
- Leave out the check
@@explain
A search result can be thrown away, but an email can't be taken back.

@@quiz x12 type=mc lesson=s21-m04-l03
What does one common deadline for the whole request bring, compared with fixed limits per step?

@@options
- Every step takes the same time
- No step can fail
- Shorter answers
+ Later steps know how much time is really left, and extras can be left out
@@explain
Ten steps with 10 s each allow 100 s. No user waits that long.

@@quiz x13 type=mc lesson=s21-m04-l04
A run has 20 calls. Each one is quick in 99% of cases. How many runs have at least one slow one, roughly?

@@options
- 1%
- 5%
+ 18%
- 99%
@@explain
1 − 0.99²⁰ ≈ 0.18.

@@quiz x14 type=debug lesson=s21-m04-l04
The dashboard shows an average of 0.8 s, but many complain about waiting. What do you look at?

@@options
- The average per day
+ p95 and p99, with aborts and timeouts included
- The number of servers
- The minimum
@@explain
The average hides the tail, and what's been aborted is often missing altogether.

@@quiz x15 type=scenario lesson=s21-m04-l04
One of 30 machines is slow from time to time. Requests have no side effects. What's a cheap remedy?

@@options
- Double all the machines
- Extend the time limit to 60 s
- Turn off the measurement
+ After the time in which 95% are finished, ask a second machine, limited by a budget
@@explain
About 5% more calls, and the slow machine hardly matters any more.

@@quiz x16 type=mc lesson=s21-m04-l04
How do you get the correct p99 of ten servers?

@@options
+ Add up their histograms, and read the percentile from the total
- Average the ten p99 values
- Take the lowest p99
- Multiply them
@@explain
Counts may be added, percentiles may not.

@@quiz x17 type=predict lesson=s21-m04-l05
```python
def out(n): return n / (1 + 0.05 * (n - 1))
print(round(out(2), 1), round(out(20), 1), round(out(2000)))
```

@@options
- `2.0 20.0 2000`
- `1.9 19.0 1900`
+ `1.9 10.3 20`
- `1.0 1.0 1`
@@explain
A common part of 5% limits the gain to 20 times, no matter how many come.

@@quiz x18 type=debug lesson=s21-m04-l05
With 10 copies, 900 requests a second, with 20 copies only 750. Which cause fits?

@@options
- Too few users
- The copies are too large
+ Each copy keeps informing all the others, and the number of pairs grows with the square
- One of the copies has a different name
@@explain
Mere waiting would flatten the curve. If it falls, it's agreeing.

@@quiz x19 type=mc lesson=s21-m04-l06
What's the main advantage of cells over one large system?

@@options
- They cost less
- They need no monitoring
- They make the router unnecessary
+ A failure or a wrong change only affects a small, known part of the customers
@@explain
They even cost a little more. In return, you know their limits, and their reach is small.

@@quiz x20 type=scenario lesson=s21-m04-l06
A new prompt is running in 2 of 20 cells. How do you recognise that it's worse, even without error messages?

@@options
+ Compare these two cells with the 18 unchanged ones: length, ratings, queries, cost
- Wait for complaints
- Roll it out to all, then compare
- Read the prompt again
@@explain
The unchanged cells are the control group.

@@quiz x21 type=mc lesson=s21-m04-l06
Which common part threatens the protection of the cells most often?

@@options
- The colour scheme
+ The provider's quota that all cells share
- The documentation
- The names of the cells
@@explain
One cell uses up everything, and all of them stand still. Divide it firmly.

@@exercise c1 level=challenge lesson=s21-m04-l01 title="Why did the bill go up?"
`log`: list of dicts `{"feature", "model", "in", "cached", "out", "ok"}` (tokens in thousands; `cached` is part of `in`). `prices`: dict model → `{"in", "cached", "out"}` per thousand.

- `bill(log, prices)` → dict feature → `{"calls", "cost", "per_ok"}`; `per_ok` = cost / number of the successful ones (`None` if there are none); round cost and `per_ok` to 4 decimals.
- `explain(before, after, prices)` → dict feature → `(from volume, from price per call)`: `(n₂ − n₁) · u₁` and `n₂ · (u₂ − u₁)` with `u` = cost per call. New or vanished features: everything's volume. Round to 4 decimals; all features of both logs.
- `what_if(log, prices, switch)`: `switch`: dict feature → model. → total cost with these models (4 decimals).
- `share(log, prices, part)` → share of the total cost caused by `"in"` (fresh), `"cached"` or `"out"` (3 decimals).
@@starter
def bill(log, prices):
    pass

def explain(before, after, prices):
    pass

def what_if(log, prices, switch):
    pass

def share(log, prices, part):
    pass
@@check
P = {"big": {"in": 2, "cached": .2, "out": 10}, "small": {"in": .2, "cached": .02, "out": 1}}; e = lambda f, m, i, c, o, ok=True: {"feature": f, "model": m, "in": i, "cached": c, "out": o, "ok": ok}
L = [e("chat", "big", 10, 5, 1), e("chat", "big", 10, 0, 1, False), e("mail", "small", 5, 0, 2)]
assert bill(L, P) == {"chat": {"calls": 2, "cost": 51, "per_ok": 51}, "mail": {"calls": 1, "cost": 3, "per_ok": 3}} and bill(L[1:2], P)["chat"]["per_ok"] is None and bill([], P) == {}
x = explain([L[0], L[2]], L + [e("mail", "small", 5, 0, 12)], P); assert x == {"chat": (21, 9), "mail": (3, 10)}, x
assert explain(L[:1], L[2:], P) == {"chat": (-21, 0), "mail": (3, 0)} and what_if(L, P, {"chat": "small"}) == 8.1 and what_if(L, P, {}) == 54
assert (share(L, P, "in"), share(L, P, "cached"), share(L, P, "out")) == (.574, .019, .407), (share(L, P, "in"), share(L, P, "cached"), share(L, P, "out"))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m04-l03 title="What is the slow tail made of?"
`steps`: dict name → `{"ms": list, "needs": list}`; request `i` takes `ms[i]` in each step. Percentile `q`: value at position `ceil(q · n)`.

- `totals(steps)` → list of the total durations per request (each step starts when all its `needs` are finished).
- `tail(steps, q)` → percentile `q` of the total durations.
- `blame(steps, q)`: consider the requests with a total duration `>= tail(steps, q)`. For each, take the longest path (backwards from the step that finishes last; tie: by name), and add up the ms of its steps. → dict step → share of the sum of all these ms (3 decimals; only steps that occur).
- `capped(steps, name, limit, q)` → percentile `q` if step `name` is cut off after `limit` ms.
- `best_cap(steps, limits, q)`: `limits`: dict step → limit. → name of the **single** limit that lowers the percentile the most (tie: by name), `None` if none lowers it.
@@starter
def totals(steps):
    pass

def tail(steps, q):
    pass

def blame(steps, q):
    pass

def capped(steps, name, limit, q):
    pass

def best_cap(steps, limits, q):
    pass
@@check
S = {"d": {"ms": [5, 5, 100, 5], "needs": ["b", "c"]}, "a": {"ms": [10] * 4, "needs": []}, "b": {"ms": [20, 20, 20, 200], "needs": ["a"]}, "c": {"ms": [50] * 4, "needs": ["a"]}}
assert totals(S) == [65, 65, 160, 215] and tail(S, .5) == 65 and tail(S, .75) == 160 and tail(S, 1) == 215
b = blame(S, .75); assert b == {"a": .053, "b": .533, "c": .133, "d": .28} and blame(S, 1) == {"a": .047, "b": .93, "d": .023}, b
assert capped(S, "b", 60, 1) == 160 and capped(S, "b", 60, .75) == 75 and capped(S, "a", 99, 1) == 215 and S["b"]["ms"][3] == 200
assert best_cap(S, {"b": 60, "d": 20, "a": 5}, 1) == "b" and best_cap(S, {"a": 99}, 1) is None and best_cap(S, {"d": 20, "c": 10}, .5) == "c"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m04-l06 title="A year of growth"
- `year(loads, size, first, trigger, lead)`: `loads`: load per month. Start with `first` cells of size `size`. In each month `t`: if the load is above `trigger · size ·` (all cells, including those ordered), so many are ordered that it's no longer above it; they're available from month `t + lead` (with `lead = 0` at once). → `(list of available cells per month, list of months in which the load > available · size)`.
- `latest(loads, size, first, lead)` → the highest trigger from `1.0, 0.95, 0.9, … 0.3` with which no month is overloaded, `None` if none is sufficient.
- `waves(cells, first, factor)` → sizes of the rollout waves: `first`, `first · factor`, …; the last one takes the rest.
- `harm(sizes, minutes, notice, cells)` → share of the cells that have a mistake when it's noticed after `notice` minutes; wave `i` starts at `i · minutes`; waves started before `notice` count (at least the first; 3 decimals).
- `fastest(cells, minutes_options, factors, notice, most)` → `(duration, minutes, factor)` of the shortest rollout with first wave 1, whose harm is `<= most` (duration = number of waves · minutes; tie: smaller minutes, then factor); `None` if none.
@@starter
def year(loads, size, first, trigger, lead):
    pass

def latest(loads, size, first, lead):
    pass

def waves(cells, first, factor):
    pass

def harm(sizes, minutes, notice, cells):
    pass

def fastest(cells, minutes_options, factors, notice, most):
    pass
@@check
L = [10, 20, 40, 80]; assert year(L, 10, 2, .8, 1) == ([2, 2, 3, 5], [2, 3]) and year(L, 10, 2, .8, 0) == ([2, 3, 5, 10], []) and year([5, 5], 10, 1, .5, 0) == ([1, 1], []), year(L, 10, 2, .8, 1)
G = [10, 12, 14, 17, 20, 24]; assert latest(G, 10, 2, 0) == 1.0 and latest(G, 10, 2, 1) == .95 and latest(L, 10, 2, 1) == .55 and latest(L, 10, 2, 4) is None and latest([1], 1, 1, 9) == 1.0, latest(G, 10, 2, 1)
assert waves(20, 1, 3) == [1, 3, 9, 7] and waves(4, 1, 3) == [1, 3] and waves(5, 9, 2) == [5] and waves(5, 1, 1) == [1] * 5
assert harm([1, 3, 9, 7], 30, 45, 20) == .2 and harm([1, 3, 9, 7], 30, 0, 20) == .05 and harm([1, 3, 9, 7], 30, 999, 20) == 1
assert fastest(20, [15, 30, 60], [2, 3], 45, .2) == (120, 30, 3) and fastest(20, [15, 30, 60], [2, 3], 45, .05) == (240, 60, 3) and fastest(20, [15], [3], 45, .2) is None, fastest(20, [15, 30, 60], [2, 3], 45, .2)
print("✓ Challenge 3 passed")
