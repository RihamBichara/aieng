@@meta
id: s09-m02-exam
title: "Similarity & Semantic Search Exam"

@@section intro
This exam checks whether you can choose the right similarity measure, interpret scores, diagnose an embedding space, build an exact search, and measure its quality.

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s09-m02-l01
Which statement holds for vectors of length 1?

@@options
- Dot product and distance give opposite rankings
+ Dot product, cosine and Euclidean distance give the same ranking
- Only cosine can be calculated
- The distance is always 1
@@explain
‖a − b‖² = 2 − 2 a·b. A larger dot product means a smaller distance.

@@quiz x2 type=predict lesson=s09-m02-l01
```python
import numpy as np
q, a, b = np.array([1, 1]), np.array([3, 0]), np.array([1, 1])
print(int(q @ a), int(q @ b), int(((q - a) ** 2).sum()), int(((q - b) ** 2).sum()))
```

@@options
+ `3 2 5 0`
- `3 2 0 5`
- `2 3 5 0`
- `3 1 5 0`
@@explain
The dot product prefers the longer a, although b is identical to the query.

@@quiz x3 type=debug lesson=s09-m02-l01
After switching to Chroma with its default settings, the code `results.sort(key=lambda r: -r.distance)` shows the worst hits first. Why?

@@options
- Chroma sorts at random
- The vectors have the wrong length
+ Chroma returns distances, and small distances are good
- A minus sign isn't allowed in `sort`
@@explain
The default is the squared L2 distance. So sort in ascending order.

@@quiz x4 type=scenario lesson=s09-m02-l01
The model card says: "Trained with dot product; do not normalise." Your database is set to cosine. What do you do?

@@options
- Nothing, both are the same
- Normalise twice
- Add 1 to all values
+ Create the collection with the dot product, and store the raw vectors
@@explain
In this model, length carries information that cosine throws away.

@@quiz x5 type=mc lesson=s09-m02-l02
A threshold has precision 97% on the pairs with which it was chosen. What's missing before you rely on it?

@@options
- A higher threshold
+ A check with other labelled pairs, in realistic proportions
- Rounding to 100%
- A second embedding model
@@explain
A threshold looks better on its own data than on new data.

@@quiz x6 type=predict lesson=s09-m02-l02
```python
scores = [0.93, 0.90, 0.71, 0.70]
print([s for s in scores if s >= 0.9 * scores[0]])
```

@@options
- `[0.93]`
- `[0.93, 0.9, 0.71]`
- `[0.93, 0.9, 0.71, 0.7]`
+ `[0.93, 0.9]`
@@explain
The limit is 0.837. In a model whose unrelated texts are already at 0.8, this rule would hardly remove anything.

@@quiz x7 type=scenario lesson=s09-m02-l02
Your assistant answers questions about topics that aren't in the collection with invented facts. The search always returns 5 passages. Which measure helps first?

@@options
+ A rule for "nothing found", chosen from questions with and without an answer
- 10 passages instead of 5
- A larger language model
- Repeating the question in the prompt
@@explain
Passages that don't fit invite the model to build an answer from them.

@@quiz x8 type=mc lesson=s09-m02-l02
What does a calibrated score of 0.7 say?

@@options
- 70% of the words match
- The angle is 70 degrees
+ About 70 of 100 results with this score are right
- 70% of all documents are worse
@@explain
Calibration translates the model's scale into a frequency.

@@quiz x9 type=mc lesson=s09-m02-l03
You centre the documents, but forget the queries. What happens?

@@options
- An error message
+ The comparison is distorted, because the two sides went through different calculations
- Nothing, because the order stays the same
- All scores become 0
@@explain
Every transformation of the space must apply to both sides.

@@quiz x10 type=predict lesson=s09-m02-l03
```python
import numpy as np
lists = np.array([[0, 2], [0, 1], [0, 3]])
print(np.bincount(lists.ravel(), minlength=5).tolist())
```
What's the k-occurrence of the 5 documents?

@@options
- `[3, 3, 3, 0, 0]`
- `[2, 2, 2, 0, 0]`
- `[1, 1, 1, 1, 0]`
+ `[3, 1, 1, 1, 0]`
@@explain
Document 0 appears in every list, document 4 in none.

@@quiz x11 type=debug lesson=s09-m02-l03
Vectors are stored as `int8`. `scores = D @ q` with both as `int8` gives negative values for obviously similar texts. Why?

@@options
+ The sum overflows, because the result also is `int8`
- `int8` can't store negative numbers
- The matrix product needs sorted rows
- Similar texts have negative cosines
@@explain
Convert to a larger type before multiplying, or use a function that does so.

@@quiz x12 type=scenario lesson=s09-m02-l03
A document with the content "Loading…" appears in 30% of all result lists. What's the best solution?

@@options
- Increase k so that it's less noticeable
- Apply CSLS to the whole index
+ Repair the import, and remove the document
- Lengthen the text
@@explain
An error when reading a page. Hub corrections are for proper texts.

@@quiz x13 type=mc lesson=s09-m02-l04
What do you need to return the best 10 **documents** if each has several passages?

@@options
- The 10 best passages
+ The best passage per document, and then the best 10 documents
- The mean of all vectors in the collection
- One passage per question
@@explain
Group first, cut off afterwards.

@@quiz x14 type=predict lesson=s09-m02-l04
```python
import numpy as np
owner = np.array([0, 0, 1, 2, 1])
s = np.array([0.4, 0.8, 0.7, 0.1, 0.9])
best = np.full(3, -np.inf)
np.maximum.at(best, owner, s)
print(best.tolist())
```

@@options
- `[0.4, 0.7, 0.1]`
- `[0.8, 0.9, 0.7]`
- `[1.2, 1.6, 0.1]`
+ `[0.8, 0.9, 0.1]`
@@explain
For each document, the maximum of its passages.

@@quiz x15 type=scenario lesson=s09-m02-l04
An app searches the notes of a single user, 800 on average. Which search do you build?

@@options
+ An exact search over the vectors of this user
- An HNSW index per user
- A cluster per user
- A search without vectors, because there are too few
@@explain
800 comparisons take microseconds. An index would only be additional work, and could lose results.

@@quiz x16 type=mc lesson=s09-m02-l04
Search in blocks gives the same result as search in one piece, because …

@@options
- the blocks are sorted by topic
- each block has the same size
+ whoever isn't among the best k of the blocks so far can't be among the best k overall
- rounding errors cancel each other out
@@explain
There are already k better ones. More blocks can't change that.

@@quiz x17 type=mc lesson=s09-m02-l05
Why do graded judgements help (0 to 3 instead of yes/no)?

@@options
- They're quicker to collect
+ They show whether the best document is above one that only mentions the topic
- They make recall unnecessary
- They need no people
@@explain
nDCG uses exactly this information.

@@quiz x18 type=predict lesson=s09-m02-l05
```python
relevant = {"a", "b", "c", "d"}
run = ["a", "x", "c", "y", "z"]
hits = sum(d in relevant for d in run)
print(hits / len(run), hits / len(relevant))
```
Precision@5 and recall@5:

@@options
- `0.5 0.4`
- `0.4 0.4`
+ `0.4 0.5`
- `0.2 0.25`
@@explain
Two hits: 2 of 5 results, and 2 of 4 relevant documents.

@@quiz x19 type=scenario lesson=s09-m02-l05
Average recall@10 rises from 0.80 to 0.83. For questions with product codes, it falls from 0.90 to 0.55. What do you do?

@@options
- Release it, because the average is better
- Remove questions with codes from the test
- Use only MRR from now on
+ Don't release it yet, and treat codes separately, for example with word search
@@explain
An important group gets much worse. The average hides it.

@@quiz x20 type=debug lesson=s09-m02-l05
Somebody calculates nDCG with the ideal order of the **returned** documents instead of all relevant ones. A search that finds only one unimportant document gets 1.0. What's the mistake?

@@options
+ IDCG must be calculated from all judged documents, not only from those found
- The logarithm has the wrong base
- nDCG may not reach 1.0
- The document should be counted twice
@@explain
Otherwise, missing the best documents isn't punished.

@@quiz x21 type=mc lesson=s09-m02-l05
Clicks as the only measure of quality are misleading, because …

@@options
- people never click
- clicks can't be counted
+ people mostly click on what's at the top, even if something better is further down
- clicks are always right
@@explain
The order influences the clicks. So use judgements as well, or comparisons in which both searches have equal chances.

@@exercise c1 level=challenge lesson=s09-m02-l02 title="Thresholds you can defend"
With 12 labelled pairs, "precision 100%" means little. You want thresholds whose promise takes the uncertainty into account, and a separate one for each language where there's enough data.

`lower(hits, n, z)` is the lower limit of the Wilson interval, with p = hits / n:

(p + z²/(2n) − z · √(p(1 − p)/n + z²/(4n²))) / (1 + z²/n), and 0.0 for n = 0.

Write `lower(hits, n, z=1.96)` and `thresholds(pairs, target, z=1.96, min_pairs=50)`:

- `pairs`: list of `(group, score, label)`. For a set of pairs, the **safe threshold** is the lowest occurring score t at which `lower(hits, accepted) ≥ target`, looking at all pairs with score ≥ t. If there's none: `None`.
- Return a dict with an entry for each group (sorted by name) and `"*"` for all pairs together (last). Each entry: `{"t", "source", "accepted", "recall"}`.
- A group with at least `min_pairs` pairs and a safe threshold of its own: `source` = `"own"`. Otherwise it uses the threshold of `"*"`, `source` = `"shared"`, **but only** if its observed precision with it is ≥ `target`, or if no pair of the group is accepted. Otherwise t = `None` and `source` = `"none"`. The entry `"*"` itself has the source `"own"` or `"none"`.
- `accepted`: number of pairs of the group with score ≥ t (0 if t is `None`). `recall`: share of the matches of the group that are accepted (`None` if the group has no matches; 0.0 if t is `None`).

@@starter
def lower(hits, n, z=1.96):
    pass


def thresholds(pairs, target, z=1.96, min_pairs=50):
    pass
@@check
import math, random
assert abs(lower(12, 12) - .7575) < 1e-3 and lower(0, 0) == 0 and abs(lower(90, 100) - .8256) < 1e-3 and lower(0, 5) < 1e-9 and lower(5, 10, 0) == .5
P = [("en", .5 + i / 200, 1) for i in range(100)] + [("en", .2, 0)] * 20 + [("ar", .9, 1)] * 9 + [("ar", .8, 0)] + [("fr", .99, 0)] * 2 + [("de", .1, 1)]
r = thresholds(P, .9); assert list(r) == ["ar", "de", "en", "fr", "*"] and r["en"] == {"t": .5, "source": "own", "accepted": 100, "recall": 1.0}, r
assert r["*"]["source"] == "own" and r["*"]["t"] == .5 and r["ar"] == {"t": .5, "source": "shared", "accepted": 10, "recall": 1.0} and r["fr"] == {"t": None, "source": "none", "accepted": 0, "recall": None} and r["de"] == {"t": .5, "source": "shared", "accepted": 0, "recall": 0.0}, r
r = thresholds([("a", .9, 1)] * 10, .9); assert r["a"] == r["*"] == {"t": None, "source": "none", "accepted": 0, "recall": 0.0} and thresholds([("a", .9, 1)] * 10, .5, min_pairs=10)["a"]["source"] == "own" and thresholds([("a", .9, 1)] * 10, .5)["a"]["source"] == "shared"
R = random.Random(0); broken = 0; draw = lambda n: [("x", s, int(R.random() < 1 / (1 + math.exp(-25 * (s - .6))))) for s in (R.random() for _ in range(n))]
for _ in range(60):
    t = thresholds(draw(300), .9)["x"]["t"]; new = [y for _, s, y in draw(3000) if s >= t]; broken += sum(new) / len(new) < .9
assert broken <= 9, broken
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m02-l04 title="Exact, but with fewer multiplications"
In many spaces (for example after a PCA, or with models for shortened vectors), the first dimensions contain most of the information. You can use this for an **exact** search that rarely looks at the other dimensions.

For x = (x₁, x₂) and q = (q₁, q₂), split after m dimensions: x·q = x₁·q₁ + x₂·q₂, and |x₂·q₂| ≤ ‖x₂‖·‖q₂‖ (Cauchy–Schwarz). So x₁·q₁ + ‖x₂‖·‖q₂‖ is an upper bound.

Write a class `TwoStep(X, m)` with `search(q, k)`:

1. Calculate all upper bounds with the first m dimensions and the stored lengths ‖x₂‖.
2. Go through the documents by descending bound (if equal: smaller position) and calculate the complete dot product. Stop **before** a document if k results exist and its bound is smaller than the k-th best score − 1e-9.
3. Return a list of the k best positions by dot product (best first, if equal: smaller position). `self.full` is the number of documents for which the complete dot product was calculated.

Then write `best_split(X, Q, k, choices)`: for each m in `choices`, calculate the mean number of multiplications per query: N · (m + 1) + `full` · (d − m). (In step 2, only the remaining dimensions are missing.) Return `(best m, dict m → mean)`; if equal, the smaller m.

@@starter
import numpy as np

class TwoStep:
    def __init__(self, X, m):
        pass

    def search(self, q, k):
        pass


def best_split(X, Q, k, choices):
    pass
@@check
import numpy as np
X = np.array([[1., 0, 0], [0, 0, 9], [2, 0, .1], [.5, 0, .1]]); t = TwoStep(X, 1)
assert t.search(np.array([1., 0, 0]), 1) == [2] and t.full == 1 and t.search(np.array([1., 0, 0]), 2) == [2, 0] and t.full == 2 and t.search(np.array([0, 0, 1.]), 1) == [1] and t.full == 1
assert t.search(np.array([0, 1., 0]), 1) == [0] and t.full == 4 and t.search(np.array([1., 0, 0]), 9) == [2, 0, 3, 1]
rng = np.random.default_rng(0); scale = .8 ** np.arange(40); X = rng.normal(size=(1500, 40)) * scale; Q = rng.normal(size=(25, 40)) * scale; t = TwoStep(X, 10); work = 0
for q in Q: got = t.search(q, 5); assert got == np.argsort(-(X @ q), kind="stable")[:5].tolist(); work += t.full
assert work / 25 < 150, work / 25
F = rng.normal(size=(500, 40)); flat, q = TwoStep(F, 5), rng.normal(size=40); assert flat.search(q, 5) == np.argsort(-(F @ q), kind="stable")[:5].tolist() and flat.full > 250, flat.full
m, cost = best_split(X, Q, 5, [39, 1, 10, 2]); assert m == 2 and set(cost) == {1, 2, 10, 39} and cost[10] < 1500 * 40 / 2 and cost[39] >= 1500 * 40
t = TwoStep(X, 2); f = np.mean([(t.search(q, 5), t.full)[1] for q in Q]); assert abs(cost[2] - (1500 * 3 + f * 38)) < 1e-6
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m02-l05 title="Two searches, one list"
A fair comparison with real users: mix the results of search A and B into **one** list, and count which side's results get the clicks (*team draft interleaving*).

Write `interleave(a, b, k, coin)`: `a` and `b` are lists of ids. `coin()` returns `"A"` or `"B"`. Proceed in rounds, until the list has k entries:

- At the beginning of each round, toss the coin once: this side chooses first, then the other one. Each side adds its best result that isn't in the list yet.
- If one side has nothing left to add, it's skipped. If neither side has anything left, stop (don't toss again).
- Return a list `(id, side)`.

Write `result(sessions)`: `sessions` is a list of `(mixed list, clicked ids)`. For each session, the side with more clicks wins (clicks on ids that aren't in the list, and repeated ones, don't count; equal: a draw). Return `{"A", "B", "draw", "p"}` with the numbers of wins and the two-sided p-value of the exact sign test without draws: p = min(1, 2 · Σᵢ₌₀ᵐ C(n, i) / 2ⁿ), where n = A + B and m = min(A, B); for n = 0, p = 1.

Finally `sessions_needed(share, alpha=0.05, limit=5000)`: the smallest number n of decided sessions so that, with exactly `round(share · n)` wins for the better side, p < alpha. `share` > 0.5; if `limit` isn't enough: `None`.

@@starter
from math import comb

def interleave(a, b, k, coin):
    pass


def result(sessions):
    pass


def sessions_needed(share, alpha=0.05, limit=5000):
    pass
@@check
import random, time
coins = lambda s: iter(s).__next__
assert interleave(["x", "y", "z"], ["y", "x", "w"], 4, coins("AB")) == [("x", "A"), ("y", "B"), ("w", "B"), ("z", "A")] and interleave(["x", "y", "z"], ["y", "x", "w"], 3, coins("BA")) == [("y", "B"), ("x", "A"), ("z", "A")]
assert interleave(["x"], ["x"], 5, coins("B")) == [("x", "B")] and interleave([], ["p", "q"], 5, coins("AA")) == [("p", "B"), ("q", "B")] and interleave([], [], 3, coins("")) == [] and interleave(["x", "y"], ["z"], 1, coins("B")) == [("z", "B")]
M = [("x", "A"), ("y", "B"), ("w", "B")]; r = result([(M, ["x"]), (M, ["y", "w", "x"]), (M, ["x", "y"]), (M, []), (M, ["x", "x", "y", "nope"]), (M, ["w"])]); assert r == {"A": 1, "B": 2, "draw": 3, "p": 1.0}, r
r = result([(M, ["w"])] * 9 + [(M, ["x"])]); assert (r["A"], r["B"]) == (1, 9) and abs(r["p"] - 22 / 1024) < 1e-12 and result([])["p"] == 1
assert sessions_needed(1.0) == 6 and sessions_needed(.8) == 12 and sessions_needed(.51, limit=100) is None, (sessions_needed(1.0), sessions_needed(.8))
t = time.perf_counter(); n = sessions_needed(.6); assert 80 < n < 110 and time.perf_counter() - t < 3, n
R = random.Random(0); good, bad, S = [f"g{i}" for i in range(20)], [f"b{i}" for i in range(20)], []
for _ in range(200): m = interleave(good, bad, 10, lambda: R.choice("AB")); S.append((m, [i for i, _ in m if R.random() < (.3 if i[0] == "g" else .1)]))
r = result(S); assert r["A"] > 2 * r["B"] and r["p"] < .001 and abs(sum(m[0][1] == "A" for m, _ in S) - 100) < 30
print("✓ Challenge 3 passed")
