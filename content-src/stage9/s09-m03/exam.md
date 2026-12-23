@@meta
id: s09-m03-exam
title: "Vector Indexes & ANN Exam"

@@section intro
This exam checks whether you can judge indexes by recall and work, calculate memory and hit rates, explain IVF, PQ, LSH and HNSW, and tune an index for a goal.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s09-m03-l01
What does "approximate" mean in "approximate nearest neighbour search"?

@@options
- The distances returned are always rounded
- The vectors were created by an inexact model
- The number of results varies at random
+ Some of the true neighbours may be missing from the result
@@explain
The distances to the results found are usually calculated exactly. What can go wrong is the choice of candidates.

@@quiz x2 type=scenario lesson=s09-m03-l01
An index finds 9.6 of the 10 true neighbours on average, but nDCG measured with human judgements is poor. Where do you look for the cause?

@@options
+ At the embedding model or the chunks: the index does its job
- At ef_search, because recall is below 1
- At the number of layers
- At the id type
@@explain
Recall of the index is compared with exact search. If exact search itself finds the wrong things, no index setting helps.

@@quiz x3 type=predict lesson=s09-m03-l01
```python
true, got = [4, 7, 1, 9], [7, 4, 2, 9]
print(len(set(true) & set(got)) / len(true))
```

@@options
- `0.5`
+ `0.75`
- `0.25`
- `1.0`
@@explain
4, 7 and 9 were found. Order doesn't matter for recall@k.

@@quiz x4 type=mc lesson=s09-m03-l02
What is stored in an inverted list (IVF)?

@@options
- All documents containing a certain word
- The distances between all centres
+ All vectors whose nearest centre is that of this cell
- The vectors in reverse order
@@explain
For a question, only the lists of the nearest cells are read.

@@quiz x5 type=predict lesson=s09-m03-l02
```python
n, cells, nprobe = 1_000_000, 1000, 20
print(cells + nprobe * n // cells)
```
Expected number of comparisons with cells of equal size:

@@options
- `20000`
- `1000`
- `50000`
+ `21000`
@@explain
1,000 comparisons with the centres, then 20 lists with 1,000 vectors each.

@@quiz x6 type=debug lesson=s09-m03-l02
A new FAISS IVF index has poor recall. The code creates it, trains it, adds the vectors and searches. Nothing else is set. What's the most likely cause?

@@options
+ `nprobe` is still 1
- `add` has to be called before `train`
- FAISS only supports the dot product
- The vectors were added twice
@@explain
FAISS searches a single cell by default. Neighbours just beyond the border are missed.

@@quiz x7 type=scenario lesson=s09-m03-l02
A news archive trained its cells in January. In December, 3 of 1,000 lists contain 40% of all vectors. What do you do?

@@options
- Set nprobe to 1, so that the long lists are read less
+ Train the centres again with current data, and assign all vectors anew
- Delete the long lists
- Raise k
@@explain
The centres no longer fit the data. Long lists make some questions slow and waste the other cells.

@@quiz x8 type=predict lesson=s09-m03-l03
```python
d = 1024
print(4 * d, d, d // 8)
```
Bytes per vector as float32, int8 and bits:

@@options
- `4096 2048 1024`
- `1024 256 128`
+ `4096 1024 128`
- `4096 1024 1024`
@@explain
4 bytes, 1 byte and 1 bit per dimension.

@@quiz x9 type=mc lesson=s09-m03-l03
When may you simply cut off the last dimensions of an embedding?

@@options
- Always, because all dimensions are equally important
+ If the model was trained for it (Matryoshka), and you normalise again afterwards
- Only if the vectors are stored as int8
- Never, not even with special models
@@explain
Only then is the most important information at the front.

@@quiz x10 type=scenario lesson=s09-m03-l03
With bits and factor 1, recall is 0.55. The originals are on a fast SSD. What's the obvious next step?

@@options
- Use fewer bits
- Remove the originals to save space
+ Fetch several times as many candidates with bits, and rescore them with the originals
- Switch the metric for the originals to L1
@@explain
The rough search only has to bring the right ones into the larger selection. The exact second step sorts them.

@@quiz x11 type=debug lesson=s09-m03-l03
An int8 index calculates the ranges (minimum, maximum) separately for each question and for the documents. Results are poor. Why?

@@options
+ The same number then stands for different values in questions and documents
- int8 can't store negative numbers
- The ranges must always be −1 and 1
- Questions must never be compressed
@@explain
The ranges come from training data, are stored with the index, and apply to everything.

@@quiz x12 type=predict lesson=s09-m03-l04
```python
d, m = 768, 96
print(d // m, 4 * d // m)
```
Dimensions per part, and compression compared with float32 (1 byte per part):

@@options
- `96 8`
- `8 8`
- `4 32`
+ `8 32`
@@explain
3,072 bytes become 96 bytes.

@@quiz x13 type=mc lesson=s09-m03-l04
Why does IVF-PQ encode the residual (vector − centre)?

@@options
+ Residuals are smaller and similar in all cells, so the same patterns describe them more finely
- Because negative numbers need less memory
- So that the cells don't have to be stored
- So that no training is needed
@@explain
The cell already gives the rough position.

@@quiz x14 type=scenario lesson=s09-m03-l04
You have 30,000 vectors on a server with 64 GB of memory, and someone suggests PQ with 32 bytes. What do you say?

@@options
- Good idea, PQ always improves recall
- PQ only works from 1,024 dimensions
- Better take bits and delete the originals
+ Not necessary: as float32, they take well under 1 GB, and exact search is possible
@@explain
Compression solves a memory problem that doesn't exist here.

@@quiz x15 type=predict lesson=s09-m03-l05
```python
p = 0.8
print(round(p ** 4, 2), round(1 - (1 - p ** 4) ** 3, 2))
```
Probability of a hit in one table with 4 bits, and in at least one of three:

@@options
- `0.8 0.99`
+ `0.41 0.79`
- `0.41 0.41`
- `0.59 0.21`
@@explain
0.8⁴ = 0.41. All three miss with 0.59³ = 0.21.

@@quiz x16 type=mc lesson=s09-m03-l05
What's an advantage of LSH over learned indexes?

@@options
- The highest recall with the same work
- The smallest memory for high recall
+ No training, no ageing, and each bucket can be processed independently
- It gives exact results
@@explain
That's why it's still used for duplicates in huge collections.

@@quiz x17 type=mc lesson=s09-m03-l06
What does ef_search control?

@@options
+ The length of the list of the best candidates during the search
- The number of layers
- The number of connections per point
- The number of dimensions compared
@@explain
A longer list escapes from dead ends, and costs more comparisons.

@@quiz x18 type=debug lesson=s09-m03-l06
Setting `index.hnsw.efConstruction = 400` **after** `index.add(X)` doesn't change the recall. Why?

@@options
- 400 is above the permitted maximum
- efConstruction only affects deleting
- FAISS ignores all parameters
+ The value only applies while points are being inserted, and the graph is already built
@@explain
Set it first, then add. For the search, there's efSearch.

@@quiz x19 type=scenario lesson=s09-m03-l06
Your HNSW index is fast, but no longer fits into main memory. Latency jumps from 5 ms to 900 ms. Why so extreme?

@@options
- The graph is recalculated for each question
+ The search jumps from point to point, and each jump may now be a disk access
- The layers are deleted when memory is short
- The metric changes
@@explain
Compress the vectors in memory, distribute them over shards, or use a graph made for SSDs.

@@quiz x20 type=mc lesson=s09-m03-l07
What does it mean that a setting lies on the Pareto front?

@@options
- It has the highest recall
- It's the average of all settings
+ No other setting is at least as good in everything and better in something
- It's the default of the vendor
@@explain
You only choose from these settings. Which one depends on your goal.

@@quiz x21 type=scenario lesson=s09-m03-l07
One shard answers in under 40 ms in 99% of cases. After dividing into 30 shards, about a quarter of all questions take longer than 40 ms. What's the explanation?

@@options
- 30 shards have 30 times as much data
- The network always takes 40 ms
- The measurement must be wrong, since each shard is fast
+ The answer waits for the slowest of 30 shards: 0.99³⁰ ≈ 74% stay below it
@@explain
Many parts make rare delays frequent. So use as few shards as necessary.

@@exercise c1 level=challenge lesson=s09-m03-l02 title="Cells that divide themselves"
Instead of training everything again, you can repair an IVF index during operation: a list that becomes too long is divided.

Write a class `LiveIVF(C, limit)`. `C` are the first centres (squared Euclidean distance; if equal, the smaller cell number).

- `add(ids, X)`: assign each vector to the nearest **current** centre. An id that already exists is replaced (its old entry disappears). Process the vectors one after the other; after each one, divide the cell if it has more than `limit` entries.
- **Dividing** cell j: a = the entry farthest from the centre of j, b = the entry farthest from a (if equal, always the smaller id). Each entry goes to the nearer of the two (if equal: to a). Cell j keeps the group of a, a new cell at the end gets the group of b. Both centres become the means of their groups. If all entries are identical, don't divide.
- `remove(ids)`: unknown ones are ignored. Centres remain.
- `sizes()`: list of the lengths of all cells.
- `search(q, k, nprobe)`: list `(id, squared distance)`, ascending (if equal: smaller id), from the `nprobe` nearest cells. **Empty cells don't count** towards nprobe.

@@starter
import numpy as np

class LiveIVF:
    def __init__(self, C, limit):
        pass

    def add(self, ids, X):
        pass

    def remove(self, ids):
        pass

    def sizes(self):
        pass

    def search(self, q, k, nprobe):
        pass
@@check
import numpy as np
v = LiveIVF([[0.0], [10.0]], 3); v.add([1, 2, 3, 4], [[0], [1], [4], [9]]); assert v.sizes() == [3, 1]
v.add([5], [[5.0]]); assert v.sizes() == [2, 1, 2], v.sizes()
v = LiveIVF([[0.0]], 3); v.add([1, 2, 3, 4], [[0], [1], [6], [7]]); assert v.sizes() == [2, 2] and [i for i, _ in v.search([0.2], 9, 1)] == [1, 2] and [i for i, _ in v.search([6.4], 9, 1)] == [3, 4] and v.search([6.4], 1, 2)[0][0] == 3
v.remove([1, 2, 99]); assert v.sizes().count(0) == 1 and [i for i, _ in v.search([0.2], 9, 1)] == [3, 4]
v.add([3], [[0.0]]); assert sorted(i for i, _ in v.search([0], 9, 9)) == [3, 4] and v.search([0], 1, 9) == [(3, 0.0)]
w = LiveIVF([[0.0, 0.0]], 2); w.add(range(5), [[1, 1]] * 5); assert w.sizes() == [5] and [i for i, _ in w.search([0, 0], 3, 1)] == [0, 1, 2]
rng = np.random.default_rng(0); T = rng.normal(size=(30, 8)) * 2; mk = lambda n: T[rng.integers(0, 30, n)] + .5 * rng.normal(size=(n, 8)); X, Q = mk(1500), mk(40); z = LiveIVF(X[:4], 60); z.add(range(1500), X)
assert max(z.sizes()) <= 60 and sum(z.sizes()) == 1500 and len(z.sizes()) > 25
rec = lambda P: np.mean([len({i for i, _ in z.search(q, 10, P)} & set(np.argsort(((X - q) ** 2).sum(1))[:10].tolist())) / 10 for q in Q]); assert rec(1) < rec(6) and rec(6) > .9 and rec(9999) == 1.0, (rec(1), rec(6))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m03-l03 title="Three stages with a budget"
You search with ever more exact versions of the vectors: bits, then int8, then float32. Each stage may only pass on a certain number of candidates.

Write a class `Cascade(X)`. The rows of X have length 1.

- Bits: `np.packbits(X > 0, axis=1)` in `self.bits`.
- int8: a common scale s = max |X| / 127, codes `np.round(X / s)` as `int8` in `self.i8`, `self.scale` = s.
- `search(q, k, n1, n2)`: stage 1 takes the `n1` documents with the smallest Hamming distance to the bits of q. Stage 2 takes the best `n2` of them by the dot product of the int8 codes with q (q isn't compressed). Stage 3 sorts them by the exact dot product, and returns the best k as a list `(position, score)`. If equal, the smaller position wins in **every** stage.
- `cost(n1, n2)`: bytes read per question: all bits, n1 int8 vectors, n2 float32 vectors (4 bytes per dimension), with n1 ≤ n and n2 ≤ n1.
- `tune(Q, k, target, grid)`: `grid` is a list of `(n1, n2)`. Return the pair with the smallest cost whose average recall@k compared with the exact search is ≥ `target` (if costs are equal: smaller n1), otherwise `None`. Pairs with n2 < k or n1 < n2 are left out. The attribute `self.tried` contains the number of pairs actually measured: don't measure more than necessary, i.e. begin with the cheapest and stop at the first sufficient one.

@@starter
import numpy as np

class Cascade:
    def __init__(self, X):
        pass

    def search(self, q, k, n1, n2):
        pass

    def cost(self, n1, n2):
        pass

    def tune(self, Q, k, target, grid):
        pass
@@check
import numpy as np
rng = np.random.default_rng(0); u = lambda X: X / np.linalg.norm(X, axis=1, keepdims=True); T = rng.normal(size=(40, 64)); X = u(T[rng.integers(0, 40, 2000)] + .8 * rng.normal(size=(2000, 64))); Q = u(X[:50] + .06 * rng.normal(size=(50, 64))); c = Cascade(X)
assert c.bits.shape == (2000, 8) and c.bits.dtype == np.uint8 and c.i8.dtype == np.int8 and c.i8.shape == X.shape and abs(np.abs(c.i8).max()) == 127 and np.abs(c.i8 * c.scale - X).max() <= c.scale / 2 + 1e-12
for q in Q[:6]:
    h = ((X > 0) != (q > 0)).sum(1); a = np.lexsort((np.arange(2000), h))[:200]; b = a[np.lexsort((a, -(c.i8[a].astype(float) @ q)))][:30]; e = b[np.lexsort((b, -(X[b] @ q)))][:10]
    r = c.search(q, 10, 200, 30); assert [i for i, _ in r] == e.tolist() and np.allclose([s for _, s in r], X[e] @ q)
assert c.cost(200, 30) == 2000 * 8 + 200 * 64 + 30 * 256 and c.cost(9999, 5000) == 16000 + 2000 * 64 + 2000 * 256
z = Cascade(np.array([[1.0, 0], [1, 0], [0, 1]])); assert [i for i, _ in z.search(np.array([1.0, 0]), 2, 3, 3)] == [0, 1] and len(z.search(np.array([1.0, 0]), 9, 9, 9)) == 3
true = [set(np.argsort(-(X @ q))[:10].tolist()) for q in Q]; rec = lambda a, b: np.mean([len({i for i, _ in c.search(q, 10, a, b)} & t) / 10 for q, t in zip(Q, true)])
G = [(2000, 200), (20, 10), (100, 20), (400, 20), (400, 60), (50, 5), (30, 40), (200, 20)]; ok = sorted((c.cost(*g), g[0], g) for g in G if g[1] >= 10 and g[0] >= g[1])
for t in (.3, .8, .95): best = c.tune(Q, 10, t, G); want = next(g for _, _, g in ok if rec(*g) >= t); assert best == want and c.tried == [g for _, _, g in ok].index(want) + 1, (t, best, want)
assert c.tune(Q, 10, 1.01, G) is None and c.tried == 6
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m03-l06 title="Through the layers, past the deleted"
A finished HNSW index is given: `layers` is a list of dicts, `layers[0]` being the bottom layer with all points. Each dict maps a point number to the list of its neighbours in this layer. `entry` is the entry point; it's in the highest layer.

Write `search(X, layers, entry, q, k, ef, deleted=())` with squared Euclidean distances:

- In all layers above layer 0: greedy, i.e. go to the nearest neighbour as long as it's strictly closer (if equal: smaller number). Descend with the point reached.
- In layer 0: search with a list of length max(ef, k). Points in `deleted` are used as **stops on the way**, but **never** get onto the list of results. They're added to the queue under the same condition as others (list not full, or closer than the worst on it).
- The search stops when the nearest point in the queue is farther away than the worst on a **full** list.
- Each distance may be calculated only once in the entire search, across all layers.
- Return a dict: `"ids"` (up to k, ascending by distance, if equal: smaller number), `"compared"` (number of distances calculated), `"path"` (the point with which each layer is left, from top to layer 1).

@@starter
import heapq
import numpy as np

def search(X, layers, entry, q, k, ef, deleted=()):
    pass
@@check
import numpy as np
X = np.array([[0.0], [10], [20], [30], [21], [22]]); L = [{0: [1], 1: [0, 2], 2: [1, 4, 3], 3: [2], 4: [2, 5], 5: [4]}, {0: [2], 2: [0, 3], 3: [2]}, {0: [3], 3: [0]}]
r = search(X, L, 0, np.array([22.0]), 1, 1); assert r == {"ids": [5], "compared": 6, "path": [3, 2]}, r
r = search(X, L, 0, [22.0], 2, 2, deleted=[4, 5]); assert r["ids"] == [2, 3] and r["path"] == [3, 2], r
assert search(X, L, 0, [22.0], 9, 1, deleted={0, 1})["ids"] == [5, 4, 2, 3] and search(X, L[:1], 0, [0.0], 1, 1)["path"] == [] and search(X, L, 0, [1.0], 3, 3, deleted=range(6))["ids"] == []
rng = np.random.default_rng(0); n = 1200; X = rng.normal(size=(n, 8)); h = np.minimum((-np.log(rng.random(n)) / np.log(8)).astype(int), 3); h[0] = 3; L = []
for lv in range(4):
    P = np.flatnonzero(h >= lv); D = ((X[P][:, None] - X[P]) ** 2).sum(2); o = np.argsort(D, axis=1)[:, 1:(13 if lv == 0 else 7)]; g = {int(p): set(P[r].tolist()) for p, r in zip(P, o)}
    for p in list(g):
        for s in list(g[p]): g[s].add(p)
    L.append({p: sorted(s) for p, s in g.items()})
Q = rng.normal(size=(40, 8)); dead = set(rng.choice(n, 400, replace=False).tolist()); alive = np.array([i for i in range(n) if i not in dead])
def rec(ef, d): R = [search(X, L, 0, q, 10, ef, d) for q in Q]; A = alive if d else np.arange(n); T = [A[np.argsort(((X[A] - q) ** 2).sum(1))[:10]].tolist() for q in Q]; assert all(not set(r["ids"]) & set(d) and r["compared"] <= n and len(r["path"]) == 3 for r in R); return np.mean([len(set(r["ids"]) & set(t)) / 10 for r, t in zip(R, T)]), np.mean([r["compared"] for r in R])
a, b, c = rec(10, ()), rec(60, ()), rec(60, dead); assert a[0] < b[0] and b[0] > .97 and c[0] > .97 and a[1] < b[1] < 800, (a, b, c)
print("✓ Challenge 3 passed")
