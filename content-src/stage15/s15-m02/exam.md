@@meta
id: s15-m02-exam
title: "Judges and Data Exam"

@@section intro
This exam checks whether you can build a judge, know its errors, write gold answers, draw honest samples, and read public results critically.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s15-m02-l01
Which question suits a judge best?

@@options
- How good is this answer from 1 to 100?
- Is the answer perfect?
+ Does the answer name a concrete deadline? "Soon" doesn't count.
- Do you like the answer?
@@explain
One criterion, with a border, and evidence can be quoted.

@@quiz x2 type=debug lesson=s15-m02-l01
A judge says "yes" and quotes "refund within 14 days". The answer only contains "refund within 30 days". What should your program do?

@@options
- Accept the yes
+ Treat the verdict as invalid, ask again, and report the share of such cases
- Change the answer to 14 days
- Count it as a no
@@explain
The verdict rests on evidence that doesn't exist.

@@quiz x3 type=predict lesson=s15-m02-l01
```python
p = {"yes": 0.45, "no": 0.05, "Hmm": 0.5}
mass = p["yes"] + p["no"]
print(round(p["yes"] / mass, 2), mass >= 0.8)
```

@@options
+ `0.9 False`
- `0.45 True`
- `0.9 True`
- `0.45 False`
@@explain
Of the permitted words, "yes" is clear. But half of the probability is on something else, so the judge isn't following the format.

@@quiz x4 type=scenario lesson=s15-m02-l01
In a chart, the quality falls by 6 points in March. In March, the judge's prompt was also improved. What do you do?

@@options
- Report the fall
- Delete March
- Add 6 points from March on
+ Judge the saved answers from before with the new judge, and draw the chart again
@@explain
With saved answers that's cheap. Two judges don't belong in one line.

@@quiz x5 type=mc lesson=s15-m02-l02
Which bias test needs no labels by people?

@@options
- Sensitivity by group
+ Adding filler that changes nothing in the content, and counting the flips
- Kappa between judge and people
- The corrected rate
@@explain
You only need to know that the verdict must not change.

@@quiz x6 type=predict lesson=s15-m02-l02
```python
judge_rate = 0.75
errors = [0, 0, -1, 0, 1, 0, -1, 0, 0, -1]      # human - judge
print(round(judge_rate + sum(errors) / 10, 2))
```

@@options
- `0.95`
- `0.75`
+ `0.55`
- `0.45`
@@explain
The mean error is −0.2: on the sample, the judge was too kind.

@@quiz x7 type=scenario lesson=s15-m02-l02
Three calls of the same model form a "panel". Accuracy stays at 81%, as with one. Why?

@@options
- Three is an even number
- The majority was calculated wrongly
- 81% is the maximum
+ They make the same mistakes in the same cases
@@explain
A majority helps only against errors that don't occur together.

@@quiz x8 type=debug lesson=s15-m02-l02
On the anchor set, the judge says yes in 71% of the cases this week. For months it was 60 to 62%. What follows?

@@options
+ The judge has changed; clarify that before you interpret any new result
- The system got better
- The anchor set is too old and gets replaced
- Nothing, that's noise
@@explain
The anchor answers are fixed. Only the scale can have moved.

@@quiz x9 type=mc lesson=s15-m02-l03
What belongs in a golden case besides the question?

@@options
- Only a sample answer
- The answer of the best model
+ Key facts with alternatives, typical wrong statements, source, and reviewers
- The number of tokens
@@explain
Everything needed so that nobody has to discuss the case when it fails.

@@quiz x10 type=scenario lesson=s15-m02-l03
The return deadline changes on 1 March. 14 golden cases mention it. What's the right reaction?

@@options
- Delete all 14
+ They go to the review list, get new gold, and the dataset gets a new major version
- Wait until they fail
- Accept both deadlines
@@explain
A link from case to source shows which ones are affected.

@@quiz x11 type=debug lesson=s15-m02-l03
The key demands "30 days". The answer "You have 30 days, or 14 for software" passes, although there's no such rule for software. What's missing?

@@options
- A longer sample answer
- A higher limit
- More alternatives for "30 days"
+ A forbidden statement, or a judge question about additional conditions
@@explain
"must" alone never notices what was added.

@@quiz x12 type=predict lesson=s15-m02-l03
```python
old, new = {"a": 1, "b": 0, "c": 1}, {"a": 1, "b": 1, "d": 1}
changed = {"b"}
same = [c for c in old if c in new and c not in changed]
print(same, sum(new[c] for c in same) / len(same))
```

@@options
- `['a', 'b'] 1.0`
+ `['a'] 1.0`
- `['a', 'b', 'c'] 0.67`
- `['a', 'd'] 1.0`
@@explain
`b` has new gold, `c` is gone, `d` is new. Only `a` can be compared.

@@quiz x13 type=mc lesson=s15-m02-l04
You deliberately draw many cases from a small group. What has to happen to the total rate?

@@options
- Nothing
- It has to be doubled
+ The groups are weighted with their share in real use
- The small group is left out
@@explain
Then you can look closely at the small group without distorting the total.

@@quiz x14 type=predict lesson=s15-m02-l04
```python
weights = [1, 1, 1, 1, 6]
print(round(sum(weights) ** 2 / sum(w * w for w in weights), 1))
```

@@options
- `5.0`
- `10.0`
- `1.0`
+ `2.5`
@@explain
One case dominates. Five cases are worth only as much as two and a half.

@@quiz x15 type=scenario lesson=s15-m02-l04
You take the evaluation cases from the answered requests in the log. What does the result not contain?

@@options
+ All requests that were refused, or broke off before an answer
- Long requests
- Requests from abroad
- Requests at night
@@explain
The frame has a hole exactly where the system failed.

@@quiz x16 type=debug lesson=s15-m02-l04
A classifier was trained and tested with 50% fraud cases: precision 95%. In use, only one in five alarms is right. Why?

@@options
- The model has forgotten
+ In use, fraud is rare; evaluation needs the natural mixture, or weights
- Precision is calculated wrongly
- 95% was chance
@@explain
With many more harmless cases, the same rate of false alarms produces many more of them.

@@quiz x17 type=mc lesson=s15-m02-l04
What does reservoir sampling guarantee?

@@options
- The newest requests are kept
- The most interesting requests are kept
+ Each request of a stream has the same chance, without knowing the length in advance
- Each group is equally large
@@explain
The i-th element gets in with the probability k / i.

@@quiz x18 type=mc lesson=s15-m02-l05
Which sign speaks for contamination?

@@options
- The model is slow
- The result is below 50%
- The model answers politely
+ Tasks with changed numbers are solved much worse than the originals
@@explain
Whoever has understood the task doesn't care about the numbers.

@@quiz x19 type=scenario lesson=s15-m02-l05
Model A: 88.1%, model B: 87.4%, on the same 400 tasks. A costs twice as much. What do you say?

@@options
+ The difference is probably noise; compare case by case, and with your own cases
- A is better, so take A
- B is better because it's cheaper
- Repeat the benchmark until it's clear
@@explain
0.7 points are fewer than three tasks.

@@quiz x20 type=predict lesson=s15-m02-l05
```python
solved = {"t1": [1, 1, 1, 1], "t2": [1, 0, 1, 0], "t3": [0, 0, 0, 0], "t4": [1, 1, 1, 0]}
info = {t: sum(v) / 4 * (1 - sum(v) / 4) for t, v in solved.items()}
print(max(info, key=info.get), [t for t, i in info.items() if i == 0])
```

@@options
- `t1 ['t2']`
- `t4 ['t3']`
+ `t2 ['t1', 't3']`
- `t3 ['t1', 't4']`
@@explain
Tasks that everybody or nobody solves don't separate the models.

@@quiz x21 type=debug lesson=s15-m02-l05
Since the last prompt change, the private test set shows 97% instead of 85%; users notice nothing. What do you check first?

@@options
- Whether the users are honest
+ Whether test cases were copied into the prompt as examples
- Whether the server is faster
- Whether 97% can be increased
@@explain
An automatic check for common word sequences between prompt and test belongs in every run.

@@exercise c1 level=challenge lesson=s15-m02-l02 title="A rate from strata, judge and people"
Combine Lessons 2 and 4. Write `total_rate(strata, z=1.96)`. Each stratum is a dict with
- `share`: share in real use (all together 1),
- `judge`: verdicts 0/1 for all drawn cases of the stratum (N ≥ 2),
- `labels`: list of pairs `(index, human)` for a random part of them (can be empty).

For each stratum: with n ≥ 2 labels, `rate = mean(judge) + mean(human − judge)` and `variance = var(judge)/N + var(human − judge)/n` (variances with division by number − 1). With fewer than 2 labels, the correction (mean error and the variance of the error) is borrowed from **all** labels of all strata together: the same mean error, and as variance part `var(all errors) / number of all labels` — counted **once** in the total if several strata borrow it, that is, with the factor (sum of the shares that borrow)². If all strata together have fewer than 2 labels: `ValueError`.

Total: `Σ share · rate`; variance `Σ share² · (own parts)` + the borrowed part. Return `{"rate", "low", "high"}` (cut to 0 … 1), `"strata"`: list of the rates (not cut), and `"borrowed"`: list of the indices that borrowed. Round to 4 places.

@@starter
import math

def total_rate(strata, z=1.96):
    pass
@@check
import math
S = lambda s, k, N, L: {"share": s, "judge": [1] * k + [0] * (N - k), "labels": L}
A = S(.7, 80, 100, [(i, 1) for i in range(8)] + [(8, 0), (9, 0)] + [(i, 0) for i in range(90, 100)]); B = S(.2, 30, 50, []); C = S(.1, 10, 20, [(0, 0)])
r = total_rate([A, B, C]); eA = -2 / 20; eAll = -3 / 21
vA = .16 * 100 / 99 / 100 + (.1 * .9 * 20 / 19) / 20; m = 3 / 21; vE = m * (1 - m) * 21 / 20 / 21; v = .49 * vA + .04 * .24 * 50 / 49 / 50 + .01 * .25 * 20 / 19 / 20 + .09 * vE
want = .7 * (.8 + eA) + .2 * (.6 + eAll) + .1 * (.5 + eAll)
assert abs(r["rate"] - want) < 1e-4 and r["borrowed"] == [1, 2] and abs(r["high"] - r["rate"] - 1.96 * math.sqrt(v)) < 2e-4, (r, want, v)
assert [abs(a - b) < 1e-4 for a, b in zip(r["strata"], [.7, .6 + eAll, .5 + eAll])] == [True] * 3
r = total_rate([S(1.0, 5, 5, [(0, 1), (1, 1)])]); assert r == {"rate": 1.0, "low": 1.0, "high": 1.0, "strata": [1.0], "borrowed": []}, r
try: total_rate([B, C]); assert False
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m02-l03 title="Gold from several reviewers"
Reviewers judge candidate answers, and the key has to be derived from it. Write `derive(judged, need=2)`.

`judged` is a list of dicts `answer` (a set of facts, each a text), `votes` (list of `True`/`False`, one per reviewer: is the answer right?).

1. An answer is **right** if at least `need` votes are true and none is false, **wrong** if at least `need` votes are false and none is true. All others are **disputed** and not used.
2. Find the key `(must, must_not)`, two disjoint sets of facts, that accepts all right answers (contain all of `must`, none of `must_not`) and rejects all wrong ones, with the **fewest facts in total**; if equal, the one with fewer in `must_not`; then the alphabetically first (`sorted(must)`, then `sorted(must_not)`).
   Only facts that occur in **every** right answer can be in `must`, only facts that occur in **no** right answer in `must_not`.
3. Return `{"must": sorted list, "must_not": sorted list, "disputed": [indices]}`. If there's no right answer or no such key, `must` and `must_not` are `None`.

There are at most 14 facts that come into question.

@@starter
from itertools import combinations

def derive(judged, need=2):
    pass
@@check
J = lambda facts, *v: {"answer": set(facts.split()), "votes": [bool(x) for x in v]}
D = [J("days30 seal polite", 1, 1), J("days30 seal", 1, 1, 1), J("days14 seal", 0, 0), J("days30", 0, 0), J("days30 seal always", 0, 0), J("seal", 1, 0), J("days30 polite", 0)]
r = derive(D); assert r == {"must": ["days30", "seal"], "must_not": ["always"], "disputed": [5, 6]}, r
assert derive([J("a b", 1, 1)]) == {"must": [], "must_not": [], "disputed": []}
assert derive([J("a b", 1, 1), J("a b c", 0, 0), J("b", 0, 0)]) == {"must": ["a"], "must_not": ["c"], "disputed": []}
assert derive([J("a", 1, 1), J("a", 0, 0)])["must"] is None and derive([J("a", 0, 0), J("b", 1)]) == {"must": None, "must_not": None, "disputed": [1]}
assert derive([J("a b", 1), J("c", 0)], need=1) == {"must": ["a"], "must_not": [], "disputed": []}
import random
g = random.Random(4)
for _ in range(25):
    F = "abcdefg"; m, n = set(g.sample(F, 2)), None; n = set(g.sample(sorted(set(F) - m), 1)); X = [set(x for x in F if g.random() < .7) for _ in range(40)]; ok = lambda x, m, n: m <= x and not n & x
    r = derive([{"answer": x, "votes": [ok(x, m, n)] * 2} for x in X]); M, N = r["must"], r["must_not"]
    if any(ok(x, m, n) for x in X): assert all(ok(x, set(M), set(N)) == ok(x, m, n) for x in X) and len(M) + len(N) <= 3, (r, m, n)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m02-l05 title="A test that adapts"
With the difficulties of the tasks known, a model doesn't need to solve all of them. Write `adaptive(answer, d, stop=0.4, most=50)`.

- `answer(j)` runs task `j` and returns 0 or 1. `d` is the list of difficulties.
- Estimate of the ability `a` with a normal prior (mean 0, variance 1): the maximum of Σ log-likelihood − a²/2. Start each time at the last estimate (at the beginning 0) and make 25 Newton steps: `a += (Σ(x − p) − a) / (Σ p(1 − p) + 1)`, p = 1/(1 + e^−(a − d)).
- Standard error: `1 / √(Σ p(1 − p) + 1)` at the estimate.
- Always choose the unused task with the largest p(1 − p) at the current estimate (if equal, difference below 1e-12: lowest index).
- Stop as soon as the standard error is ≤ `stop`, after `most` tasks, or when all are used up. At least one task is asked, if there is one.

Return `{"ability", "error", "asked": list of the tasks in order, "expected"}`; `expected` is the expected share of right answers over **all** tasks: the real answers for the asked ones, p for the others. Round to 3 places (without any task, `expected` is `None`).

@@starter
import math

def adaptive(answer, d, stop=0.4, most=50):
    pass
@@check
import math, random
r = adaptive(lambda j: 1, [0, 1, .4], stop=.1); assert r["asked"] == [0, 2, 1] and r["ability"] > .8, r
sg = lambda a, d: 1 / (1 + math.exp(-(a - d))); g = sum(1 - sg(r["ability"], x) for x in (0, 1, .4)) - r["ability"]; assert abs(g) < .003 and r["expected"] == 1.0
assert adaptive(lambda j: 1, []) == {"ability": 0.0, "error": 1.0, "asked": [], "expected": None}
one = adaptive(lambda j: 0, [2, 0, 0, 5], most=1); assert one["asked"] == [1] and one["ability"] < 0 and 0 < one["expected"] < .4, one
G = random.Random(1); D = [G.gauss(0, 1.5) for _ in range(400)]; err = []; used = []
for A in (-1.5, -.5, .5, 1.5) * 5:
    X = [int(G.random() < sg(A, x)) for x in D]; seen = []; r = adaptive(lambda j: seen.append(j) or X[j], D, stop=.35); assert seen == r["asked"] and len(set(seen)) == len(seen) and r["error"] <= .35; err.append(abs(r["expected"] - sum(X) / 400)); used.append(len(seen))
assert max(used) <= 50 and sum(err) / 20 < .06, (max(used), sum(err) / 20)
print("✓ Challenge 3 passed")
