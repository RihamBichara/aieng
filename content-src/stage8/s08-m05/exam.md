@@meta
id: s08-m05-exam
title: "Context Engineering & Prompt Evaluation Exam"

@@section intro
This exam checks whether you can decide what a model should see, manage memories across sessions, build test sets and graders, compare prompts statistically, and improve them without fooling yourself.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s08-m05-l01
What's the guiding rule of context engineering?

@@options
- As much context as the window allows
- Always the same context for each step
- Only the user's question
+ The smallest set of useful tokens that makes the desired result likely
@@explain
Attention is limited. Each superfluous token takes a little of it away.

@@quiz x2 type=scenario lesson=s08-m05-l01
An agent has to read 25 independent reports of 20,000 tokens each, and then write an overview. Which design fits?

@@options
- All reports in one window
+ One helper per report with its own window, which returns a short result
- Only read the first report
- 25 agents write the overview together
@@explain
Independent reading tasks can be isolated well. The main window stays small.

@@quiz x3 type=predict lesson=s08-m05-l01
```python
parts = {"rules": 500, "tools": 1500, "docs": 6000, "history": 2000}
print(max(parts, key=parts.get), parts["docs"] / sum(parts.values()))
```

@@options
+ `docs 0.6`
- `rules 0.05`
- `docs 6000`
- `history 0.2`
@@explain
Whoever wants to save tokens looks at the documents first.

@@quiz x4 type=debug lesson=s08-m05-l01
An assistant gives two different prices for the same product, depending on the wording of the question. The context contains two price lists. Which kind of failure is this?

@@options
- Isolation
- A too low temperature
+ Contradiction in the context
- Compression
@@explain
One source per fact: remove the old list, or mark both with their dates.

@@quiz x5 type=mc lesson=s08-m05-l02
How should a memory deal with a corrected fact?

@@options
- Store both values with equal rights
+ Replace the value, and keep the old one at most as history
- Delete all memories
- Ask the model to choose one each time
@@explain
Otherwise the outdated value turns up again some day.

@@quiz x6 type=predict lesson=s08-m05-l02
```python
relevance, days, importance = 0.5, 60, 0.2
print(relevance + 0.5 ** (days / 30) + importance)
```

@@options
- `0.7`
- `1.2`
- `1.7`
+ `0.95`
@@explain
Two half-lives: 0.5² = 0.25. So 0.5 + 0.25 + 0.2.

@@quiz x7 type=scenario lesson=s08-m05-l02
A model uses a file memory and requests the path `/memories/../config/keys.txt`. What does your code do?

@@options
+ Normalise the path, notice that it lies outside the folder, and refuse
- Read the file, since the path begins with `/memories`
- Ask the model whether it's allowed
- Delete the file
@@explain
The model names paths, and the code decides which are allowed.

@@quiz x8 type=mc lesson=s08-m05-l03
Where do the most valuable test cases come from?

@@options
- From the examples in the prompt
- From a public benchmark
+ From real requests and known errors
- From the marketing department
@@explain
They show what users really do. Remove personal data first.

@@quiz x9 type=scenario lesson=s08-m05-l03
Your test set contains five rewordings of each question. You split the cases at random into development and test. What happens?

@@options
- The test becomes too difficult
+ Rewordings of the same question are on both sides, and the test result is too optimistic
- Nothing, random is always right
- The development set becomes empty
@@explain
Related cases belong on the same side. Split by groups.

@@quiz x10 type=predict lesson=s08-m05-l03
```python
results = {"en": (95, 100), "de": (10, 25)}
print(round(sum(r for r, _ in results.values()) / sum(n for _, n in results.values()), 2))
```

@@options
- `0.68`
- `0.95`
- `0.4`
+ `0.84`
@@explain
105 of 125. The average hides that only 40% of the German cases are right.

@@quiz x11 type=mc lesson=s08-m05-l03
Which case is often missing in test sets, although it's important?

@@options
- The simplest question
- The same question twice
+ A question whose right answer is "I don't know"
- A question in capital letters
@@explain
Without such cases, you reward confident inventions.

@@quiz x12 type=mc lesson=s08-m05-l04
In which order do you choose graders?

@@options
- Judge model, then people, then code
+ Code where possible, a judge model where necessary, people to check the judge
- Always people
- Always the largest model
@@explain
Code is exact and free. Judges need checking.

@@quiz x13 type=debug lesson=s08-m05-l04
In a comparison, the answer in first place wins in 68% of the cases, no matter which prompt wrote it. What's the remedy?

@@options
+ Ask in both orders, and count only matching verdicts
- Always put the new prompt first
- Use only long answers
- Take the first verdict
@@explain
The position bias then cancels out, and becomes visible as ties.

@@quiz x14 type=predict lesson=s08-m05-l04
```python
observed, chance = 0.8, 0.6
print(round((observed - chance) / (1 - chance), 2))
```

@@options
- `0.8`
- `0.2`
- `0.33`
+ `0.5`
@@explain
Cohen's kappa: half of the possible improvement over chance is reached.

@@quiz x15 type=scenario lesson=s08-m05-l04
A judge passes 90% of your answers. A check shows that it also passes 40% of the bad ones. What follows?

@@options
- 90% of the answers are good
- The judge is too strict
+ The true share of good answers is lower, and has to be corrected
- Nothing can be said about the judge
@@explain
With the sensitivity and specificity of the judge, the rate can be corrected.

@@quiz x16 type=mc lesson=s08-m05-l05
Why is a paired comparison sharper than an unpaired one?

@@options
- It uses more cases
+ The different difficulty of the cases cancels out
- It needs no statistics
- It's always significant
@@explain
Both prompts are measured on the same cases. Only the difference counts.

@@quiz x17 type=predict lesson=s08-m05-l05
```python
from math import comb
better, worse = 6, 1
n = better + worse
print(2 * sum(comb(n, i) for i in range(worse + 1)) / 2 ** n)
```

@@options
+ `0.125`
- `0.0625`
- `0.02`
- `0.5`
@@explain
2 · (1 + 7) / 128. Even 6 to 1 isn't sufficient evidence.

@@quiz x18 type=scenario lesson=s08-m05-l05
A colleague checks the p-value after every ten cases, and stops at the first p < 0.05. What's the problem?

@@options
- The model is too small
- The p-value becomes too large
- Ten cases are too many
+ Even with equal prompts, they'll find a "winner" far more often than in 5% of the attempts
@@explain
Fix the number of cases beforehand.

@@quiz x19 type=mc lesson=s08-m05-l06
What's the hold-out set for?

@@options
- For finding new ideas for the prompt
- As a source of few-shot examples
+ For an honest final number that wasn't used for choosing
- For training the judge
@@explain
The more often you look at it, the less honest it becomes.

@@quiz x20 type=debug lesson=s08-m05-l06
After each error, a team adds a rule with the exact wording of the case. The development rate rises, and complaints stay the same. Why?

@@options
- The rules are too short
+ The prompt learns the known cases by heart instead of solving the general problem
- The complaints are wrong
- The model ignores all rules
@@explain
Write rules that also help with cases outside the set.

@@quiz x21 type=mc lesson=s08-m05-l06
What's the advantage of successive halving?

@@options
- It always finds the best prompt
- It needs no test cases
- It tests all prompts equally often
+ Bad candidates are thrown out cheaply, so more runs remain for the close decisions
@@explain
With the same number of runs, you usually get closer to the best candidate.

@@exercise c1 level=challenge lesson=s08-m05-l03 title="A sample that represents your users"
You can have 100 answers assessed by people. A plain random sample contains hardly any cases from small slices. So you draw a fixed number per slice, and weight the results afterwards.

1. `allocate(sizes, n, minimum)`: `sizes` is a dict slice → number of available cases. First, each slice gets `min(minimum, size)`. If the sum of this is already greater than n, raise `ValueError`. Then distribute the remaining cases **one by one**: always to the slice with the greatest shortfall `n · size / total − current number`, as long as it still has available cases (if equal: alphabetical). Stop when n is reached or everything is used. Return a dict in the order of `sizes`. Compare shortfalls exactly, without floats.
2. `estimate(results, sizes, z=1.96)`: `results` is a dict slice → list of `True`/`False` (assessed cases). Weighted rate: Σ share of the slice in the total · its rate. Standard error: √(Σ share² · p(1−p)/n), with `p = (k + 1) / (n + 2)` used only for the error. Slices with size 0 are ignored. If a slice with size > 0 has no result, raise `ValueError` with its name. Return `(rate, low, high)`, limited to 0…1.

@@starter
def allocate(sizes, n, minimum):
    pass


def estimate(results, sizes, z=1.96):
    pass
@@check
import math, random
assert allocate({"en": 900, "fr": 80, "it": 20}, 100, 10) == {"en": 80, "fr": 10, "it": 10} and allocate({"en": 900, "fr": 80, "it": 20}, 100, 0) == {"en": 90, "fr": 8, "it": 2}, allocate({"en": 900, "fr": 80, "it": 20}, 100, 10)
assert allocate({"b": 1, "a": 1, "c": 1}, 2, 0) == {"b": 1, "a": 1, "c": 0} and allocate({"a": 3, "b": 50}, 20, 5) == {"a": 3, "b": 17} and allocate({"a": 3, "b": 4}, 20, 1) == {"a": 3, "b": 4} and allocate({"z": 10, "y": 10, "x": 0}, 5, 0) == {"z": 2, "y": 3, "x": 0} and list(allocate({"z": 5, "a": 5}, 2, 1)) == ["z", "a"]
try: allocate({"a": 9, "b": 9}, 7, 4); raise AssertionError("must raise ValueError")
except ValueError: pass
r, lo, hi = estimate({"en": [True] * 72 + [False] * 8, "fr": [True] * 4 + [False] * 6, "it": [False] * 10}, {"en": 900, "fr": 80, "it": 20})
p = [73 / 82, 5 / 12, 1 / 12]; se = math.sqrt(sum(w * w * q * (1 - q) / n for w, q, n in zip((.9, .08, .02), p, (80, 10, 10)))); assert math.isclose(r, .842) and math.isclose(hi - r, 1.96 * se) and math.isclose(r - lo, 1.96 * se), (r, lo, hi)
assert estimate({"a": [True] * 3}, {"a": 5, "b": 0})[0] == 1.0 and estimate({"a": [True] * 3}, {"a": 5, "b": 0})[2] == 1.0
try: estimate({"a": [True], "b": []}, {"a": 5, "b": 1}); raise AssertionError("must raise ValueError")
except ValueError as e: assert "b" in str(e)
R = random.Random(2); hits = 0; S = {"x": 700, "y": 250, "z": 50}; T = {"x": .9, "y": .6, "z": .3}; true = .9 * .7 + .6 * .25 + .3 * .05
for _ in range(400):
    _, lo, hi = estimate({k: [R.random() < T[k] for _ in range(m)] for k, m in allocate(S, 120, 20).items()}, S); hits += lo <= true <= hi
assert hits / 400 > .92
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s08-m05-l05 title="What repeated looking really costs"
You compare two equally good prompts with the exact McNemar test. You look several times, and stop as soon as p ≤ alpha. How often do you find a false winner? Calculate it **exactly**, without simulation.

- `false_alarm(looks, alpha)`: `looks` is a rising list: at each look, the number of cases with **different** results collected so far (such as `[10, 20, 30]`). In each of these cases, either prompt wins with probability 1/2. Return the probability of p ≤ alpha (tolerance 1e-12) at **at least one** look.
- `safe_alpha(looks, target)`: the largest limit for which `false_alarm` is ≤ `target` (tolerance 1e-12). Only p-values that can occur at one of the looks are candidates. If even the smallest one is too large: `0.0`.

It has to be fast for `looks = [25, 50, …, 300]`.

@@starter
from math import comb

def false_alarm(looks, alpha):
    pass


def safe_alpha(looks, target):
    pass
@@check
import math, random, time
from math import comb
pv = lambda n, k: min(1.0, 2 * sum(comb(n, i) for i in range(min(k, n - k) + 1)) / 2 ** n)
assert math.isclose(false_alarm([6], .05), 2 / 64) and false_alarm([5], .05) == 0 and false_alarm([], .5) == 0 and math.isclose(false_alarm([10], 1), 1) and math.isclose(false_alarm([6, 7], .05), 2 / 64)
import itertools
for looks, al in (([3, 6, 9], .3), ([2, 4, 11], .5), ([6, 8, 12], .05), ([1, 5], .1)):
    n, bad = looks[-1], 0
    for seq in itertools.product((0, 1), repeat=n): bad += any(pv(m, sum(seq[:m])) <= al + 1e-12 for m in looks)
    assert math.isclose(false_alarm(looks, al), bad / 2 ** n, abs_tol=1e-12), (looks, al, false_alarm(looks, al), bad / 2 ** n)
t = time.perf_counter(); L = list(range(25, 301, 25)); f = false_alarm(L, .05); assert .12 < f < .25 and f > 3 * false_alarm([300], .05), f
s = safe_alpha(L, .05); assert .005 < s < .03 and false_alarm(L, s) <= .05 < false_alarm(L, min(p for n in L for p in {pv(n, k) for k in range(n // 2 + 1)} if p > s + 1e-12)) and time.perf_counter() - t < 6, s
assert safe_alpha([4], .05) == 0.0 and math.isclose(safe_alpha([6], .05), 2 / 64) and math.isclose(safe_alpha([6], 1), 1.0)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s08-m05-l06 title="A race between prompts"
Several prompts compete against each other on the same cases. Whoever's clearly behind is out, and causes no further costs. Write `race(prompts, cases, run, block, alpha)`:

- `run(prompt, case)` returns `True` or `False`. The cases are handled in blocks of `block` cases (the last one can be shorter). In each block, all remaining prompts are run on all of its cases.
- After each block: the leader is the remaining prompt with the most right answers so far (if equal: the earlier one in the list). Each other remaining prompt is compared with it in pairs, over all cases so far: with the exact McNemar test (two-sided). It's out if p ≤ alpha / (number of prompts at the start − 1) and it has fewer right answers than the leader.
- End: only one prompt left, or no more cases.
- Return `{"winner", "left", "runs", "out"}`: the leader at the end, the list of remaining prompts (original order), the number of runs, and a dict prompt → number of cases after which it was out (order of elimination; within a block, the original order).

With one prompt: no run, `left` contains only this one. Without cases, the first prompt is the winner.

@@starter
from math import comb

def race(prompts, cases, run, block, alpha):
    pass
@@check
import random
calls = []
def fixed(p, c): calls.append((p, c)); return c % 10 < {"a": 5, "b": 9, "c": 0, "d": 8, "e": 9}[p]
r = race(["a", "b", "c", "d", "e"], list(range(60)), fixed, 10, .05)
assert r["winner"] == "b" and r["left"] == ["b", "d", "e"] and r["out"] == {"c": 10, "a": 20} and len(calls) == len(set(calls)) == r["runs"] == 60 * 3 + 10 + 20 and list(r["out"]) == ["c", "a"], r
r = race(["c", "b"], list(range(60)), fixed, 4, .05); assert r == {"winner": "b", "left": ["b"], "runs": 16, "out": {"c": 8}}, r
assert race(["a"], [1, 2], fixed, 1, .05) == {"winner": "a", "left": ["a"], "runs": 0, "out": {}} and race(["b", "a"], [], fixed, 1, .05) == {"winner": "b", "left": ["b", "a"], "runs": 0, "out": {}}
assert race(["b", "e"], list(range(7)), fixed, 5, 1.0) == {"winner": "b", "left": ["b", "e"], "runs": 14, "out": {}}
R = random.Random(3); wrong = saved = 0
for _ in range(60):
    q = [.6, .6, .85, .6, .6, .6]; r = race(list(range(6)), list(range(200)), lambda p, c: R.random() < q[p], 25, .05); wrong += r["winner"] != 2; saved += r["runs"]
assert wrong == 0 and saved / 60 < 800, (wrong, saved / 60)
print("✓ Challenge 3 passed")
