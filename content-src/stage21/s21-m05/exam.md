@@meta
id: s21-m05-exam
title: "Reliable, and Decided with Reasons Exam"

@@section intro
This exam checks whether you can calculate availability honestly, set targets that guide the work, decide when you're not sure, and examine a design.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s21-m05-l01
Five parts with 99.9% each, all needed. What's the availability of the whole, roughly?

@@options
+ 99.5%
- 99.9%
- 99.99%
- 95%
@@explain
0.999⁵ ≈ 0.995. In a row, the failures add up.

@@quiz x2 type=predict lesson=s21-m05-l01
```python
a, common = 0.98, 0.005
two = 1 - (1 - a) ** 2
print(round(two, 4), round((1 - common) * two, 4))
```

@@options
- `0.9604 0.9556`
+ `0.9996 0.9946`
- `0.9996 0.9996`
- `0.98 0.975`
@@explain
The common cause sets the ceiling at 99.5%, however many copies there are.

@@quiz x3 type=scenario lesson=s21-m05-l01
Eight of your ten incidents came from your own changes, with 60 minutes until they were withdrawn. What brings the most?

@@options
- A second region
- No more changes
- Better hardware
+ Step-by-step rollout with an automatic way back within minutes
@@explain
The repair time of the most frequent cause is the largest lever, and the cheapest one.

@@quiz x4 type=debug lesson=s21-m05-l01
A second provider was added "for 99.99%". When the first failed, the second returned answers in the wrong format, and the app crashed. What had been forgotten?

@@options
- A third provider
- A higher price
+ To evaluate the prompts and formats with the second one, and to use it regularly
- A longer time limit
@@explain
A replacement that has never been used is only a hope.

@@quiz x5 type=mc lesson=s21-m05-l01
Why do you count availability by requests rather than by the clock?

@@options
+ Because an hour at midday affects far more people than one at night
- Because clocks are inaccurate
- Because it always gives a better value
- Because requests are cheaper
@@explain
What counts is what users experienced. By the clock, both hours look the same.

@@quiz x6 type=mc lesson=s21-m05-l02
What's an error budget?

@@options
- Money for repairs
- The number of permitted bugs in the code
+ The share of bad events that the target permits, and that you may use for risks
- A penalty for the team
@@explain
It turns "May we?" from a dispute into a look at a number.

@@quiz x7 type=predict lesson=s21-m05-l02
```python
target, good, total = 0.95, 9_700, 10_000
allowed = (1 - target) * total
print(round(1 - (total - good) / allowed, 2))
```

@@options
- `0.97`
- `0.6`
- `0.05`
+ `0.4`
@@explain
500 are allowed, 300 have been used up, so 40% is left.

@@quiz x8 type=scenario lesson=s21-m05-l02
The quality target is 90%. This week's sample: 26 of 30 right. What do you report?

@@options
+ "Unclear": with 30 samples, the true value could be anywhere from about 70 to 95%, so collect more
- "Broken", 87% is below 90%
- "Kept", 87% is nearly 90%
- Nothing, samples are pointless
@@explain
There are three states, and "we don't know yet" is one of them.

@@quiz x9 type=mc lesson=s21-m05-l02
Which of these is **not** a good indicator?

@@options
- Share of the answers with correct evidence
+ Average memory usage of the servers
- Share of the documents searchable within an hour
- Share of the requests with the first word within 2 s
@@explain
No user feels memory usage. It helps in searching for causes, not in setting targets.

@@quiz x10 type=debug lesson=s21-m05-l02
The target has been broken for five months, each time there's an email about it, and nothing changes. What's missing?

@@options
- A stricter target
- More emails
- A nicer dashboard
+ An agreed consequence: which work stops, and what comes first instead
@@explain
A target without a policy is a wish.

@@quiz x11 type=mc lesson=s21-m05-l03
In which order do you compare several designs?

@@options
- Weights, conditions, cross out
+ Conditions, cross out what's dominated, then weigh up the rest
- Price first, everything else afterwards
- The favourite first, then the reasons
@@explain
The first two steps need no opinions, and often only two or three options are left.

@@quiz x12 type=predict lesson=s21-m05-l03
```python
pay = {"A": (100, -60), "B": (30, 20)}
p = 0.5
print({k: p * g + (1 - p) * b for k, (g, b) in pay.items()})
```

@@options
+ `{'A': 20.0, 'B': 25.0}`
- `{'A': 40.0, 'B': 50.0}`
- `{'A': 80.0, 'B': 25.0}`
- `{'A': 20.0, 'B': 5.0}`
@@explain
At fifty-fifty, B is slightly ahead. A good trial would be worth a lot here.

@@quiz x13 type=scenario lesson=s21-m05-l03
A study for 15,000 dollars is supposed to clarify which of two models is better. Even with perfect knowledge, you'd save at most 4,000. What do you do?

@@options
- Commission the study
- Commission two studies
+ Choose now, preferably so that you can change it later
- Wait for a year
@@explain
Information can't be worth more than the best decision that it makes possible.

@@quiz x14 type=mc lesson=s21-m05-l03
What's a good way of dealing with a decision that's hard to take back?

@@options
- Take it particularly quickly
- Never take it
- Leave it to chance
+ First see whether a small addition can turn it into one that's easy to take back
@@explain
For example a common interface, a complete export, the customer's ID in every row.

@@quiz x15 type=debug lesson=s21-m05-l03
A table of points yields 7.41 to 7.38. The team announces a "clear winner". What do you say?

@@options
- Congratulations
+ Check whether the winner changes with slightly different weights; the lead is within the arbitrariness
- Add decimals
- Use points from 1 to 100
@@explain
The table shows that it's close. The interesting question is which weight decides.

@@quiz x16 type=mc lesson=s21-m05-l04
What belongs in every recorded decision?

@@options
+ The rejected options with reasons, and the assumptions on which it's based
- The names of everyone who was against it
- The complete code
- The logo of the company
@@explain
This allows someone to judge later whether the reason still holds.

@@quiz x17 type=predict lesson=s21-m05-l04
```python
steps = [(40, .999), (160, .999), (900, .995)]
ms, up = 0, 1
for t, a in steps: ms += t; up *= a
print(ms, round(up, 3), up >= .995)
```

@@options
- `1100 0.995 True`
- `900 0.995 True`
+ `1100 0.993 False`
- `1100 0.999 True`
@@explain
The model alone uses up the entire allowance. The rest pushes it below the promise.

@@quiz x18 type=mc lesson=s21-m05-l04
What does the exercise "It's a year later, and it has failed. Why?" bring?

@@options
- It spoils the mood
+ It allows people to express doubts that they'd otherwise keep to themselves
- It replaces the calculations
- It shows who's to blame
@@explain
Written down first, then collected, so that the quiet ones are heard as well.

@@quiz x19 type=scenario lesson=s21-m05-l04
A design for 200 users contains 14 services, two regions and its own model. What's the most useful question?

@@options
- "Why not three regions?"
- "Which programming language?"
- "Who's paying for it?"
+ "Which of these would you leave out if it had to be useful in two weeks?"
@@explain
The answer is usually the real first version. The rest is written down with a sensor.

@@quiz x20 type=debug lesson=s21-m05-l04
A decision reads: "We use X, since it's the best." Two years later, nobody knows whether they may replace it. What's missing?

@@options
- An exclamation mark
- The price of X
+ For what it was the best, compared with what, and under which assumptions
- The date of birth of X
@@explain
"Best" without numbers and alternatives can't be checked, and never expires.

@@quiz x21 type=mc lesson=s21-m05-l04
When should an assumption lead to a new review?

@@options
- Never, it's been decided
- Every day
- When the team changes
+ When the figure that's being watched crosses its limit, or when the agreed date has come
@@explain
Then the system reports by itself which decision is due.

@@exercise c1 level=challenge lesson=s21-m05-l01 title="Where does the next copy go?"
`parts`: dict name → `{"n", "need", "one", "common"}`: `n` copies, of which `need` have to work, each with availability `one`, common cause `common`.

- `part(p)` → `(1 − common) · P(at least need of n work)`.
- `whole(parts)` → product over all parts.
- `add(parts, extra)` → dict name → additional copies (only those > 0): the distribution of **exactly** `extra` copies with the highest `whole` (tie: the first one by the tuple of the numbers, in the order of the parts sorted by name).
- `ceiling(parts)` → what `whole` could be at most with any number of copies: product of `1 − common`.
- `stop(parts, gain)` → how many copies (one after the other, always the best next one; tie: by name) are worth adding, as long as each raises `whole` by at least `gain`.
@@starter
def part(p):
    pass

def whole(parts):
    pass

def add(parts, extra):
    pass

def ceiling(parts):
    pass

def stop(parts, gain):
    pass
@@check
from math import isclose
P = {"c": {"n": 3, "need": 2, "one": .9, "common": .01}, "a": {"n": 1, "need": 1, "one": .9, "common": 0}, "b": {"n": 2, "need": 1, "one": .9, "common": 0}}
assert isclose(part(P["a"]), .9) and isclose(part(P["b"]), .99) and isclose(part(P["c"]), .96228) and isclose(whole(P), .9 * .99 * .96228) and part({"n": 1, "need": 2, "one": .9, "common": 0}) == 0
assert add(P, 0) == {} and add(P, 1) == {"a": 1} and add(P, 2) == {"a": 1, "c": 1} and P["a"]["n"] == 1 and isclose(ceiling(P), .99), add(P, 2)
assert stop(P, .05) == 1 and stop(P, .02) == 2 and stop(P, .5) == 0 and stop({"a": P["a"]}, .005) == 2, (stop(P, .05), stop(P, .02))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s21-m05-l02 title="What did each release cost?"
`series`: list `(good, total)` per day (day = index). `releases`: dict name → day.

- `baseline(series, day, n)` → share of bad ones over the `n` days before `day` (as many as there are; none: `0.0`).
- `extra(series, day, n, after)` → additional bad ones on the days `day … day + after − 1` (as far as they exist): sum of `bad − baseline · total`, but in total at least 0 (3 decimals).
- `ranking(series, releases, n, after)` → list `(name, extra)`, largest first (tie: by name).
- `left(series, target)` → remaining budget (3 decimals); `left_without(series, target, releases, n, after)` → the same if the additional bad ones of all releases hadn't happened.
- `back_in_time(series, day, n, factor)` → first day from `day` on on which the share of bad ones is **greater** than `factor · baseline` and at least 5 bad ones occurred (that's when an automatic way back would have acted); otherwise `None`.
@@starter
def baseline(series, day, n):
    pass

def extra(series, day, n, after):
    pass

def ranking(series, releases, n, after):
    pass

def left(series, target):
    pass

def left_without(series, target, releases, n, after):
    pass

def back_in_time(series, day, n, factor):
    pass
@@check
S = [(98, 100)] * 3 + [(90, 100), (92, 100), (98, 100), (98, 100), (80, 100)]; R = {"a": 3, "b": 7, "c": 5}
assert abs(baseline(S, 3, 3) - .02) < 1e-9 and baseline(S, 0, 3) == 0 and abs(baseline(S, 7, 3) - .04) < 1e-9 and abs(baseline(S, 1, 9) - .02) < 1e-9
assert extra(S, 3, 3, 2) == 14 and extra(S, 7, 3, 2) == 16 and extra(S, 5, 3, 2) == 0 and ranking(S, R, 3, 2) == [("b", 16), ("a", 14), ("c", 0)]
assert left(S, .9) == .4 and left_without(S, .9, R, 3, 2) == .775 and left([(1, 2)], .5) == 0
assert back_in_time(S, 3, 3, 3) == 3 and back_in_time(S, 3, 3, 5) == 7 and back_in_time(S, 5, 3, 1.5) == 7 and back_in_time(S, 5, 3, 9) is None and back_in_time([(98, 100), (96, 100)], 1, 1, 1) is None
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s21-m05-l03 title="A tree of decisions"
A node is one of the following: a number (result); `{"choose": {name: node}}` (you decide); `{"chance": [(probability, node)]}`. Every node that's a dict can also have `"cost"`, which is deducted.

- `value(node)` → expected value if you always decide in the best way (tie: by name).
- `strategy(node)` → list of the decisions in the order in which they occur in the tree (chosen name, then the decisions in its subtree; for chance: all branches in order).
- `worst(node)` → lowest result possible with this strategy (costs deducted; branches with probability 0 don't count).
- `room(node, name)`: for a `choose` node: by how much `name` may still become dearer before another option is better (negative: by how much it's behind). With only one option: `None`.
- `chance_of_loss(node)` → probability of ending below 0 with this strategy (4 decimals).
@@starter
def value(node):
    pass

def strategy(node):
    pass

def worst(node):
    pass

def room(node, name):
    pass

def chance_of_loss(node):
    pass
@@check
from math import isclose
world = lambda p: {"choose": {"build": {"chance": [(p, 100), (1 - p, -80)]}, "buy": {"chance": [(p, 30), (1 - p, 20)]}}}
T = {"choose": {"buy": {"chance": [(.5, 30), (.5, 20)]}, "build": {"chance": [(.5, 100), (.5, -80)]}, "trial": {"cost": 5, "chance": [(.5, world(.8)), (.5, world(.2))]}}}
assert isclose(value(T), 38) and strategy(T) == ["trial", "build", "buy"] and worst(T) == -85 and isclose(room(T, "trial"), 13) and isclose(room(T, "buy"), -13) and isclose(room(T, "build"), -28)
assert value(7) == 7 and strategy(7) == [] and worst({"cost": 2, "chance": [(1, 5), (0, -99)]}) == 3 and value({"cost": 1, "choose": {"b": 4, "a": 4}}) == 3 and strategy({"choose": {"b": 4, "a": 4}}) == ["a"] and room({"choose": {"x": 1}}, "x") is None
assert chance_of_loss(T) == .1 and chance_of_loss(world(.5)) == 0 and chance_of_loss({"cost": 25, "chance": [(.3, 30), (.7, 20)]}) == .7 and chance_of_loss(-1) == 1
print("✓ Challenge 3 passed")
