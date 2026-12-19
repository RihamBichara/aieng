@@meta
id: s03-m01-exam
title: "NumPy Exam"

@@section intro
This exam checks whether you can use NumPy as a data-engineering tool: choosing dtypes and predicting memory, writing vectorised code, indexing without side effects, aggregating by axis and by group, handling missing values and dates, and processing data that doesn't fit in memory.

- **Part A:** 20 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=s03-m01-l01
A table has 20 million rows and 10 float64 columns. Roughly how much memory does it need, and what does float32 give?

@@options
- 160 MB; 80 MB
+ 1.6 GB; 0.8 GB
- 16 GB; 8 GB
- 1.6 GB; 1.6 GB (float32 is padded to 8 bytes)
@@explain
2 × 10⁷ × 10 × 8 bytes = 1.6 × 10⁹ bytes; float32 halves it.

@@quiz x2 type=predict lesson=s03-m01-l01
```python norun
import numpy as np
a = np.array([250, 10], dtype=np.uint8)
print(a + np.array([10, 10], dtype=np.uint8))
```

@@options
+ `[4 20]`
- `[260 20]`
- `[255 20]`
- `OverflowError`
@@explain
uint8 wraps modulo 256: 260 − 256 = 4.

@@quiz x3 type=mc lesson=s03-m01-l01
Which statement about `np.array([1, 2, 3]).dtype` is correct?

@@options
- It is always int64
- It is always int32
+ It is the platform's default integer: int64 on most 64-bit Linux/macOS, int32 on Windows with NumPy < 2 and in WebAssembly
- It is float64
@@explain
State the dtype explicitly when range or memory matters.

@@quiz x4 type=predict lesson=s03-m01-l01
```python norun
import numpy as np
print(np.array([1.7, -1.7, 2.5]).astype(np.int32))
```

@@options
- `[2 -2 2]`
+ `[ 1 -1  2]`
- `[ 2 -2  3]`
- `[1 -2 2]`
@@explain
`astype` truncates toward zero; use `np.round` first to round.

@@quiz x5 type=mc lesson=s03-m01-l02
What does `np.where(cond, a, b)` compute?

@@options
- Only the branch selected for each element
+ Both `a` and `b` in full, then picks element-wise according to `cond`
- The indices where `cond` is true, always
- A boolean mask
@@explain
With three arguments it selects element-wise (both branches are evaluated); with one argument it returns indices.

@@quiz x6 type=predict lesson=s03-m01-l02
```python norun
import numpy as np
print(np.digitize(np.array([0, 5, 10, 15]), [5, 10]))
```

@@options
+ `[0 1 2 2]`
- `[0 0 1 2]`
- `[1 1 2 2]`
- `[0 1 1 2]`
@@explain
Bins are [−∞, 5), [5, 10), [10, ∞): 5 → 1, 10 → 2, 15 → 2.

@@quiz x7 type=debug lesson=s03-m01-l02
`X / X.sum(axis=1)` on a (1000, 3) array raises "operands could not be broadcast together with shapes (1000,3) (1000,)". Fix?

@@options
- `X / X.sum(axis=0)`
+ `X / X.sum(axis=1, keepdims=True)`
- `X.T / X.sum()`
- `np.divide(X, X.sum(axis=1), axis=1)`
@@explain
Row sums need shape (1000, 1) to broadcast across the 3 columns.

@@quiz x8 type=mc lesson=s03-m01-l02
Which is true of `np.vectorize`?

@@options
- It compiles a Python function to machine code
+ It's a convenience wrapper that loops in Python, so it gives broadcasting but no real speed-up
- It runs on all CPU cores
- It's the recommended way to make any function fast
@@explain
Real speed comes from expressing work with ufuncs and whole-array operations.

@@quiz x9 type=predict lesson=s03-m01-l03
```python norun
import numpy as np
x = np.arange(5)
y = x[::2]
y[:] = -1
print(x)
```

@@options
- `[0 1 2 3 4]`
+ `[-1  1 -1  3 -1]`
- `[-1 -1 -1]`
- `[-1 -1 -1 -1 -1]`
@@explain
A stepped slice is still a view; writing to it writes to x.

@@quiz x10 type=mc lesson=s03-m01-l03
Which expression correctly selects rows where column 0 is between 10 and 20 (inclusive)?

@@options
- `X[10 <= X[:, 0] <= 20]`
- `X[X[:, 0] >= 10 and X[:, 0] <= 20]`
+ `X[(X[:, 0] >= 10) & (X[:, 0] <= 20)]`
- `X[X[:, 0] >= 10 & X[:, 0] <= 20]`
@@explain
Chained comparisons and `and` don't work element-wise; `&` needs parentheses around each comparison.

@@quiz x11 type=scenario lesson=s03-m01-l03
A function returns `features[:, :10]` to a caller who then standardises it in place. Later, the original features look changed. What's the fix?

@@options
- Return `features[:, :10].T`
+ Return `features[:, :10].copy()` (or have the caller avoid in-place operations)
- Use `features[:10]` instead
- Convert to float32
@@explain
Slices are views; in-place changes propagate to the original.

@@quiz x12 type=predict lesson=s03-m01-l04
```python norun
import numpy as np
X = np.array([[1, 9], [5, 3], [2, 8]])
print(X.argmax(axis=0), X.argmax(axis=1))
```

@@options
+ `[1 0] [1 0 1]`
- `[1 0 1] [1 0]`
- `[0 1] [0 1 0]`
- `[5 9] [9 5 8]`
@@explain
axis=0: the row of each column's max (5 is in row 1, 9 in row 0). axis=1: the column of each row's max.

@@quiz x13 type=mc lesson=s03-m01-l04
You have integer group codes `g` (0…k−1) and values `v`. Which gives the mean of `v` per group without a Python loop?

@@options
- `v.mean(axis=g)`
+ `np.bincount(g, weights=v, minlength=k) / np.bincount(g, minlength=k)`
- `np.unique(v, return_counts=True)`
- `v[g].mean()`
@@explain
Weighted bincount sums per group; dividing by counts gives means.

@@quiz x14 type=debug lesson=s03-m01-l04
`counts = np.zeros(5); counts[labels] += 1` reports 1 for a label that appears 40 times. Fix?

@@options
- Sort `labels` first
+ Use `np.bincount(labels, minlength=5)` or `np.add.at(counts, labels, 1)`
- Use `counts[labels] = counts[labels] + 1`
- Make `counts` an int array
@@explain
Buffered fancy-index assignment applies each distinct index once.

@@quiz x15 type=predict lesson=s03-m01-l05
```python norun
import numpy as np
x = np.array([2.0, np.nan, 4.0])
print(np.nansum(x), np.sum(x), np.isnan(x).mean())
```

@@options
+ `6.0 nan 0.3333333333333333`
- `6.0 6.0 0.3333333333333333`
- `nan nan 1`
- `6.0 nan 1`
@@explain
nansum skips missing values; sum propagates nan; the mean of the mask is the missing fraction.

@@quiz x16 type=mc lesson=s03-m01-l05
What is the safest way to represent "unknown age" in a NumPy integer column that will feed statistics?

@@options
- Use −1 and remember to filter it
- Use 0
+ Convert to float with nan (or keep a separate missing mask), so statistics can't silently include it
- Use the maximum int value
@@explain
Sentinels look like real values; explicit missingness is safer.

@@quiz x17 type=predict lesson=s03-m01-l05
```python norun
import numpy as np
d = np.array(["2026-01-31", "2026-03-15"], dtype="datetime64[D]")
print(d.astype("datetime64[M]"))
```

@@options
+ `['2026-01' '2026-03']`
- `['2026-01-01' '2026-03-01']`
- `[1 3]`
- `['2026-02' '2026-04']`
@@explain
Casting to month resolution truncates to the month.

@@quiz x18 type=mc lesson=s03-m01-l06
Why does `np.load` default to `allow_pickle=False`?

@@options
- Pickles are slower
+ Loading a pickled object array can execute arbitrary code, so it's unsafe for untrusted files
- Pickles can't store NumPy arrays
- To save memory
@@explain
Only enable it for files you created yourself.

@@quiz x19 type=scenario lesson=s03-m01-l06
Eight workers each compute the mean and variance of their shard of a dataset, with different shard sizes. How should you get the global variance?

@@options
- Average the eight variances
- Average the eight standard deviations and square the result
+ Have each worker report (n, mean, M2) and combine them with the parallel merge formula
- It can't be done without re-reading all the data
@@explain
(n, mean, M2) is a mergeable summary; plain averages ignore shard sizes and between-shard differences in means.

@@quiz x20 type=mc lesson=s03-m01-l06
Reservoir sampling with k = 100 over a stream of unknown length guarantees what?

@@options
- The first 100 items
- The 100 largest items
+ A uniform random sample of 100 items using memory for only 100
- An exact median
@@explain
Each item ends up in the sample with probability k/n.

@@exercise c1 level=challenge lesson=s03-m01-l03 title="Latest value per id"
An event log has arrays `ids` (ints), `ts` (int timestamps) and `values` (floats). Write `latest_per_id(ids, ts, values)` returning `(uniq_ids, latest_values)`: the sorted unique ids and, for each, the value of its event with the **largest timestamp**. If an id has several events at the same largest timestamp, take the one that appears **last** in the input. No Python loop over events (use `np.lexsort` and indexing).

@@starter
import numpy as np

def latest_per_id(ids, ts, values):
    pass
@@check
import numpy as np
ids = np.array([3, 1, 3, 2, 1, 3])
ts = np.array([10, 5, 12, 7, 5, 12])
vals = np.array([0.1, 0.2, 0.3, 0.4, 0.5, 0.6])
u, v = latest_per_id(ids, ts, vals)
assert u.tolist() == [1, 2, 3]
assert np.allclose(v, [0.5, 0.4, 0.6]), "ties on timestamp: the later row wins"
rng = np.random.default_rng(0)
n = 200_000
I = rng.integers(0, 1000, n); T = rng.integers(0, 10**6, n); V = rng.random(n)
u2, v2 = latest_per_id(I, T, V)
for k in (0, 17, 999):
    m = np.flatnonzero(I == k)
    best = m[np.flatnonzero(T[m] == T[m].max())[-1]]
    assert np.isclose(v2[np.searchsorted(u2, k)], V[best])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m01-l05 title="Vectorised forward fill"
Write `ffill(x, limit=None)` for a 1-D float array: replace each `nan` with the most recent non-nan value before it. Leading nans stay nan. With an integer `limit`, fill at most `limit` consecutive nans after a valid value (the rest of a longer gap stays nan). Return a new array and don't modify `x`. No Python loop over elements: use `np.maximum.accumulate` on an index array.

@@starter
import numpy as np

def ffill(x, limit=None):
    pass
@@check
import numpy as np
x = np.array([np.nan, 1.0, np.nan, np.nan, 4.0, np.nan, np.nan, np.nan, 8.0, np.nan])
orig = x.copy()
r = ffill(x)
assert np.isnan(r[0]) and np.allclose(r[1:], [1, 1, 1, 4, 4, 4, 4, 8, 8])
assert np.array_equal(np.isnan(x), np.isnan(orig)), "input must not change"
r2 = ffill(x, limit=2)
assert np.allclose(r2[[1, 2, 3, 4, 5, 6, 8, 9]], [1, 1, 1, 4, 4, 4, 8, 8]) and np.isnan(r2[[0, 7]]).all()
assert np.allclose(ffill(np.array([1.0, 2.0])), [1.0, 2.0])
assert np.isnan(ffill(np.array([np.nan, np.nan]))).all()
big = np.where(np.random.default_rng(1).random(1_000_000) < 0.3, np.nan, 1.0)
assert np.isnan(ffill(big)).sum() <= 20
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m01-l06 title="Streaming histogram and approximate quantiles"
Write a class `StreamHist(edges)` for fixed, increasing bin `edges`:

- `update(chunk)`: add a chunk of values; values below `edges[0]` or at/above `edges[-1]` are counted in `self.under` and `self.over`; nan is ignored
- `counts`: a NumPy int array with `len(edges) - 1` bin counts (bins are `[edges[i], edges[i+1])`)
- `quantile(q)`: the approximate q-quantile (0 < q < 1) of the in-range values, assuming values are uniformly spread inside each bin (linear interpolation within the bin that contains the target rank `q * total_in_range`)

@@starter
import numpy as np

class StreamHist:
    def __init__(self, edges):
        pass

    def update(self, chunk):
        pass

    def quantile(self, q):
        pass
@@check
import numpy as np
h = StreamHist([0, 10, 20, 30])
h.update(np.array([1, 2, 15, 25, 29.9, -1, 30, np.nan]))
h.update(np.array([5.0]))
assert h.counts.tolist() == [3, 1, 2] and h.under == 1 and h.over == 1
rng = np.random.default_rng(0)
u = StreamHist(np.linspace(0, 100, 101))
data = rng.uniform(0, 100, 400_000)
for i in range(0, len(data), 50_000):
    u.update(data[i:i + 50_000])
assert u.counts.sum() == 400_000
for q in (0.1, 0.5, 0.95):
    assert abs(u.quantile(q) - np.quantile(data, q)) < 0.2, f"q={q}"
g = StreamHist(np.linspace(-5, 5, 201))
g.update(rng.normal(0, 1, 300_000))
assert abs(g.quantile(0.5)) < 0.02 and abs(g.quantile(0.975) - 1.96) < 0.03
print("✓ Challenge 3 passed")
