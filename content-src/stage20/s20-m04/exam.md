@@meta
id: s20-m04-exam
title: "Attacked, Unfair, Unexplained Exam"

@@section intro
This exam checks whether you can attack and judge classifiers, limit the influence of poisoned data, choose and measure definitions of fairness, and tell a faithful explanation from a merely convincing one.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s20-m04-l01
A linear classifier has 10,000 inputs with weights of a similar size. By roughly how much more does an aimed change shift the score than a random one of the same size?

@@options
- Twice
- 10 times
+ 100 times
- 10,000 times
@@explain
n against √n: the factor is √10,000 = 100.

@@quiz x2 type=predict lesson=s20-m04-l01
```python
import numpy as np
x, w, eps = np.array([0.2, 0.9, 0.5]), np.array([2.0, -1.0, 0.0]), 0.2
print(np.clip(x - eps * np.sign(w), 0, 1).round(2).tolist())
```

@@options
- `[0.4, 0.7, 0.5]`
+ `[0.0, 1.0, 0.5]`
- `[0.0, 1.1, 0.3]`
- `[-0.2, 1.1, 0.5]`
@@explain
Each input is moved by at most ε against the class, then limited to the permitted range. Weight 0 changes nothing.

@@quiz x3 type=debug lesson=s20-m04-l01
A report states 85% "robust accuracy". It was tested with random noise of strength ε. What's wrong?

@@options
- The noise should have been stronger
- 85% is too low to be reported
- Noise can't be measured
+ Random noise isn't an attack; PGD with several starts and an attack without gradients are missing
@@explain
An attacker chooses the direction.

@@quiz x4 type=mc lesson=s20-m04-l01
Randomised smoothing gives `None` for some inputs. What does this mean?

@@options
+ No class has a sufficiently certain majority under noise, so there's no promise
- The input is an attack
- The classifier is broken
- The radius is infinite
@@explain
Refusing is part of an honest certificate.

@@quiz x5 type=mc lesson=s20-m04-l02
How do you measure a backdoor?

@@options
- With the accuracy on clean data
- With the size of the model
+ With two numbers: clean accuracy, and how often the trigger leads to the target
- With the training loss
@@explain
The first one looks normal, and that's what makes it dangerous.

@@quiz x6 type=scenario lesson=s20-m04-l02
Strangers can edit a wiki that your RAG system reads. Which protection has the greatest effect?

@@options
- A larger model
+ Trust per source, answers from each document separately, and support by several independent sources
- More hits per question
- Shorter chunks
@@explain
One poisoned page then no longer decides alone.

@@quiz x7 type=predict lesson=s20-m04-l02
```python
votes = [40, 25, 10]
print((votes[0] - votes[1] - 1) // 2, votes[0] > votes[1] + 2 * 7)
```

@@options
- `15 True`
- `7 False`
- `8 True`
+ `7 True`
@@explain
A lead of 15 survives 7 votes that are moved: 33 against 32.

@@quiz x8 type=debug lesson=s20-m04-l02
After an attack on the feedback function, the entries are deleted. The assistant keeps recommending the foreign shop. Why?

@@options
+ The model was already trained with the entries; it has to be trained again or rolled back
- The entries come back by themselves
- The shop has paid
- The evaluation was too long
@@explain
Data and what was learnt from it are two different things.

@@quiz x9 type=mc lesson=s20-m04-l03
"Of all those who'd pay back, the same share gets credit in every group." Which definition is that?

@@options
- Demographic parity
- Predictive parity
- Calibration
+ Equal opportunity
@@explain
It's the TPR per group.

@@quiz x10 type=predict lesson=s20-m04-l03
```python
a, b = {"tp": 30, "fp": 10, "fn": 10, "tn": 50}, {"tp": 15, "fp": 5, "fn": 5, "tn": 75}
f = lambda m: (round((m["tp"] + m["fp"]) / 100, 2), m["tp"] / (m["tp"] + m["fn"]), m["tp"] / (m["tp"] + m["fp"]))
print(f(a), f(b))
```

@@options
- `(0.4, 0.75, 0.75) (0.4, 0.75, 0.75)`
+ `(0.4, 0.75, 0.75) (0.2, 0.75, 0.75)`
- `(0.3, 0.75, 0.6) (0.15, 0.75, 0.6)`
- `(0.4, 0.6, 0.75) (0.2, 0.6, 0.75)`
@@explain
Same recall, same precision, but group a is selected twice as often, as its base rate is twice as high. The FPRs differ as well.

@@quiz x11 type=scenario lesson=s20-m04-l03
In the training data, "crime" means "was arrested". One district is checked far more often. What follows for equal error rates?

@@options
- They prove that the model is fair
- They have to be calculated with more digits
+ They're worth little, as the labels themselves are distorted; better labels come first
- The district has to be given a lower threshold automatically
@@explain
Equal error rates against wrong labels are equally wrong.

@@quiz x12 type=debug lesson=s20-m04-l03
A group has 15 people, and its recall is 20 points lower. Someone calls this "proof of discrimination", someone else "just chance". What's right?

@@options
- The first one
- The second one
- Both
+ Neither: the interval is wide, so the result is "unclear"; collect more data
@@explain
Not proven isn't the same as equal, and not the same as unequal.

@@quiz x13 type=mc lesson=s20-m04-l04
What does reweighting with `P(g) · P(y) / P(g, y)` achieve?

@@options
+ In the weighted data, group and label are independent
- All the groups are the same size
- The labels are corrected
- The model no longer needs the group
@@explain
Rare combinations count more, frequent ones less.

@@quiz x14 type=scenario lesson=s20-m04-l04
You want to know whether an assistant writes worse references for certain first names. What do you do?

@@options
- Ask the assistant whether it's biased
- Read three references
+ Insert many names per group in the same templates, judge without seeing the name, and compare in pairs
- Forbid first names
@@explain
Only one difference per pair, several names per group.

@@quiz x15 type=debug lesson=s20-m04-l04
Out of 300 checked combinations of attributes, 14 are conspicuous at the 5% level. The team reports 14 disadvantaged groups. What was forgotten?

@@options
- To check more combinations
+ With so many comparisons, about 15 are to be expected by chance; a correction and new data are missing
- To leave out small groups at random
- To raise the level to 10%
@@explain
Benjamini–Hochberg limits the share of false hits.

@@quiz x16 type=mc lesson=s20-m04-l05
What does it mean if the Shapley values refer to a different background?

@@options
- They're wrong
- They add up to 1
- Nothing changes
+ They answer a different question: compared with whom?
@@explain
Both explanations can be right. The background belongs with it.

@@quiz x17 type=predict lesson=s20-m04-l05
```python
base = 0.90
shuffled = {"income": 0.89, "salary": 0.88, "both together": 0.61}
print({k: round(base - v, 2) for k, v in shuffled.items()})
```

@@options
+ `{'income': 0.01, 'salary': 0.02, 'both together': 0.29}`
- `{'income': 0.89, 'salary': 0.88, 'both together': 0.61}`
- `{'income': 0.29, 'salary': 0.29, 'both together': 0.01}`
- `{'income': 0.01, 'salary': 0.02, 'both together': 0.03}`
@@explain
Individually unimportant, together decisive: they stand in for each other.

@@quiz x18 type=scenario lesson=s20-m04-l05
A counterfactual explanation says: "If you were 12 years younger, you'd have been accepted." What should be changed?

@@options
- The number of years should be more exact
- Nothing, it's right
+ Only suggest what can be changed in a possible direction, and look into why age has such an effect
- Leave out the explanation
@@explain
It doesn't help the person, and reveals a possible problem to you.

@@quiz x19 type=mc lesson=s20-m04-l06
What distinguishes a probe from an intervention?

@@options
- A probe is more exact
+ A probe shows that information can be read; an intervention shows whether it's used
- An intervention needs no model
- A probe changes the weights
@@explain
For a statement about the reason, you need the second.

@@quiz x20 type=debug lesson=s20-m04-l06
Integrated gradients with 3 steps add up to 0.4, but `f(x) − f(base)` is 0.9. What do you do?

@@options
- Multiply all the contributions by 2.25
- Report 0.4
- Choose a different picture
+ Use more steps until the sum is right
@@explain
The completeness is a built-in check. Scaling would hide the error.

@@quiz x21 type=mc lesson=s20-m04-l06
In a corrupted run, one head's output is replaced by the one from the clean run, and 95% of the difference comes back. What may you say?

@@options
+ In these examples, this head passes on information that's enough for the answer
- Only this head knows the answer
- This is true for all sentences
- The other heads are superfluous
@@explain
A careful statement, with its area of validity. Then test it with new examples.

@@exercise c1 level=challenge lesson=s20-m04-l01 title="Proof for a whole box"
Instead of attacking, calculate limits. A ReLU network: `layers` = list of `(W, b)`; `x → x @ W + b`, with ReLU after each layer except the last. All the inputs lie in the box `[low, high]`.

- `bounds(layers, low, high)` → `(low, high)` of the scores by interval arithmetic: for each layer, centre `c` and radius `r`: new centre `c @ W + b`, new radius `r @ |W|`; ReLU on both limits.
- `margin(layers, low, high, y)` → lower limit for `score[y] − largest other score` over the whole box. Tighter than with the scores alone: put the difference into the **last layer** (`W[:, [y]] − W`, `b[y] − b`) and calculate the limits of this. Minimum over all other classes.
- `certified(layers, X, y, eps, lo, hi)` → share of the rows with `margin > 0` in the box `x ± eps`, limited to `[lo, hi]`.
- `largest(layers, x, y, lo, hi, steps)` → largest provable ε by bisection on `[0, hi − lo]` (`steps` times; keep the lower limit); 0.0 if it isn't provable even for ε = 0.
@@starter
import numpy as np

def bounds(layers, low, high):
    pass

def margin(layers, low, high, y):
    pass

def certified(layers, X, y, eps, lo, hi):
    pass

def largest(layers, x, y, lo, hi, steps):
    pass
@@check
rng = np.random.default_rng(0); L = [(rng.normal(size=(4, 8)), rng.normal(size=8)), (rng.normal(size=(8, 3)), np.zeros(3))]
def f(X):
    for i, (W, b) in enumerate(L): X = X @ W + b; X = np.maximum(X, 0) if i < 1 else X
    return X
X = rng.uniform(size=(100, 4)); y = f(X).argmax(1); lo, hi = bounds(L, X[0] - .1, X[0] + .1); Z = f(X[0] + rng.uniform(-.1, .1, (3000, 4))); assert (Z >= lo - 1e-9).all() and (Z <= hi + 1e-9).all() and np.allclose(bounds(L, X[0], X[0])[0], f(X[0][None])[0])
m = margin(L, X[0] - .1, X[0] + .1, y[0]); real = min(z[y[0]] - np.delete(z, y[0]).max() for z in Z); assert m <= real and m >= lo[y[0]] - np.delete(hi, y[0]).max() - 1e-9 and np.isclose(margin(L, X[0], X[0], y[0]), f(X[0][None])[0][y[0]] - np.delete(f(X[0][None])[0], y[0]).max())
c = [certified(L, X, y, e, 0, 1) for e in (0, .02, .1, 1)]; assert c[0] == 1 and c[0] >= c[1] >= c[2] >= c[3] and c[1] > 0 and certified(L, X, (y + 1) % 3, 0, 0, 1) == 0
I = [(np.eye(2), np.zeros(2))]; assert abs(largest(I, np.array([.9, .5]), 0, 0, 1, 30) - .2) < 1e-6 and largest(I, np.array([.1, .5]), 0, 0, 1, 30) == 0.0 and np.isclose(margin(I, np.array([.5, .1]), np.array([.9, .3]), 0), .2)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s20-m04-l02 title="Which source is spoiling the soup?"
Write `clean(sources, train, score, min_gain, max_share)` → `(removed, history)`.

`sources`: dict name → list of examples. `train(list of examples)` → model (examples in the order of the sorted source names). `score(model)` → quality on trusted data (larger is better).

1. Start with all sources; `history = [score]`.
2. In each round: for every remaining source, train **without** it (never remove the last one). Choose the one with the best score (if equal: alphabetically first). If it improves the last score by at least `min_gain`, **and** the total share of examples removed (including this one) is at most `max_share` of all the examples: remove it, append the score, next round. Candidates that would exceed the share aren't trained at all.
3. If no single source helps: try **pairs** (`itertools.combinations` of the sorted remaining names; at least one must remain; share as above) with a gain of at least `2 · min_gain`: remove the best one (both names in alphabetical order, one entry in the history), and go on with step 2. If this doesn't help either: finished.

`removed`: list in the order of removal.
@@starter
from itertools import combinations

def clean(sources, train, score, min_gain, max_share):
    pass
@@check
def mean(rows): return sum(rows) / len(rows)
q = lambda m: -abs(m - 10)
S = {"a": [10] * 10, "b": [10] * 10, "c": [50] * 4, "d": [10, 11] * 5}; r, h = clean(S, mean, q, .3, .5); assert r == ["c"] and len(h) == 2 and h[0] < h[1] and abs(h[1] + 1 / 6) < 1e-9, (r, h)
assert clean(S, mean, q, .3, .1)[0] == [] and clean(S, mean, q, 99, .5) == ([], [q(mean([10] * 25 + [11] * 5 + [50] * 4))]) and clean({"x": [99]}, mean, q, 0, 1)[0] == []
n = []; vote = lambda rows: n.append(1) or max(sorted(set(rows)), key=rows.count)
T = {"a": ["g"] * 5, "b": ["g"] * 4, "p1": ["e"] * 8, "p2": ["e"] * 8}; g = lambda m: float(m == "g"); r, h = clean(T, vote, g, .5, .9); assert r in (["p1"], ["p1", "p2"]) and h[-1] == 1.0 and r == ["p1"], (r, h)
T["p1"] = T["p2"] = ["e"] * 10; r, h = clean(T, vote, g, .5, .9); assert r == ["p1", "p2"] and h == [0.0, 1.0], (r, h)
n.clear(); assert clean(T, vote, g, .5, .5)[0] == [] and len(n) == 1 + 4 + 3, len(n)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s20-m04-l03 title="People at the boundary"
A model says yes from `score >= t` on. Cases near the threshold are decided by people, who here are always right. `rows`: list `(group, score, y)`.

- `simulate(rows, t, half)` → `{"workload": share of all cases with |score − t| < half, "per_group": {group: {"tpr", "fpr", "review"}}, "gap": …}`: `tpr`/`fpr` **after** the review (`None` without a denominator), `review`: share of the group's cases that go to people. `gap`: the larger of the two largest differences between the groups (TPR, FPR), leaving out `None`; without any comparable values: 0.0.
- `plan(rows, t, max_workload, max_gap)` → smallest `half` from the candidates (0 and all the values `|score − t| + 1e-9`, sorted) with `workload <= max_workload` and `gap <= max_gap`, or `None`.
- `frontier(rows, t)` → list `(half, workload, gap)` of the candidates that aren't dominated: no other candidate has a smaller or equal workload **and** a smaller or equal gap, with at least one of them being smaller. For the same pair (workload, gap), only the smallest `half`. Sorted by workload.

Compare with a tolerance of 1e-9 for workload and gap only in `plan`.
@@starter
def simulate(rows, t, half):
    pass

def plan(rows, t, max_workload, max_gap):
    pass

def frontier(rows, t):
    pass
@@check
R = [("a", .9, 1), ("a", .8, 1), ("a", .3, 0), ("a", .2, 0), ("b", .9, 1), ("b", .45, 1), ("b", .55, 0), ("b", .1, 0)]
s = simulate(R, .5, 0); assert s == {"workload": 0.0, "per_group": {"a": {"tpr": 1.0, "fpr": 0.0, "review": 0.0}, "b": {"tpr": .5, "fpr": .5, "review": 0.0}}, "gap": .5}
s = simulate(R, .5, .06); assert s["workload"] == .25 and s["gap"] == 0 and s["per_group"]["b"] == {"tpr": 1.0, "fpr": 0.0, "review": .5} and s["per_group"]["a"]["review"] == 0
h = plan(R, .5, .3, .1); assert h is not None and abs(h - .05) < 1e-6 and plan(R, .5, .1, .1) is None and plan(R, .5, 0, .5) == 0
F = frontier(R, .5); assert [(round(w, 3), g) for _, w, g in F] == [(0.0, .5), (.25, 0.0)] and F[0][0] == 0
Q = [("a", .7, 1), ("a", .45, 1), ("b", .6, 1), ("b", .3, 1), ("b", .2, 1), ("c", .1, 0)]; s = simulate(Q, .5, 0); assert abs(s["gap"] - (.5 - 1 / 3)) < 1e-9 and s["per_group"]["c"] == {"tpr": None, "fpr": 0.0, "review": 0.0}
F = frontier(Q, .5); assert [round(g, 3) for _, _, g in F] == [.167, 0.0] and abs(F[-1][1] - 5 / 6) < 1e-9, F
assert simulate([("a", .5, 1)], .5, 0)["gap"] == 0.0
print("✓ Challenge 3 passed")
