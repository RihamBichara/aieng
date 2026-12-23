@@meta
id: stage9-final
title: "Stage 9 Final Exam"

@@section intro
This exam checks whether you can work with embeddings and vector databases as an engineer: judge what vectors can and can't do, choose and operate a model, measure search quality, build and tune an index, understand what happens inside a vector database, and combine search with filters, access rights and word search.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=scenario lesson=s09-m01-l01
A search with embeddings returns "The contract can be cancelled" and "The contract cannot be cancelled" with almost the same score. What do you conclude?

@@options
+ Embeddings mainly capture the topic; a negation changes them little, so check the content afterwards
- The index is broken
- The two sentences mean the same
- The model has too few dimensions, and 10,000 would solve it
@@explain
Similar vectors mean "similar use of language", not "same statement".

@@quiz f2 type=predict lesson=s09-m01-l02
```python
q = {"pump": 1.0, "leak": 2.0}
d = {"pump": 0.5, "valve": 3.0, "leak": 1.0}
print(sum(w * d.get(t, 0) for t, w in q.items()))
```

@@options
- `4.5`
+ `2.5`
- `5.5`
- `1.5`
@@explain
Only words that appear in both count: 1.0 · 0.5 + 2.0 · 1.0.

@@quiz f3 type=mc lesson=s09-m01-l02
What characterises a sparse vector in text search?

@@options
- It has fewer than 100 dimensions
- It's always binary
+ Nearly all values are 0, and each dimension stands for a word
- It was compressed with PQ
@@explain
That's why it can be stored as an inverted index, and its hits can be explained.

@@quiz f4 type=debug lesson=s09-m01-l03
An open embedding model gives poor results. The model card requires "query: " and "passage: " before the text. The code calls `encode(texts)` for both. What's the repair?

@@options
- Translate the texts
- Only add "query: " to the documents
- Choose a different metric
+ Add the prefix required to questions and documents, and embed everything again
@@explain
The model was trained with these markers. Without them, it's used outside of its training.

@@quiz f5 type=scenario lesson=s09-m01-l03
A document with 6,000 tokens is embedded with a model that reads at most 512. There's no error message. What happened?

@@options
- The model embedded everything in 12 passes
+ The rest was probably cut off silently, and only the beginning is represented
- The vector is 12 times as long
- The document was rejected
@@explain
Count the tokens beforehand, and divide long texts into chunks.

@@quiz f6 type=mc lesson=s09-m01-l04
What's the most reliable basis for choosing an embedding model?

@@options
- The first place in a public ranking
- The largest number of dimensions
- The newest release date
+ A test with your own documents and real questions
@@explain
Public rankings help you to make a shortlist. They don't know your data.

@@quiz f7 type=predict lesson=s09-m01-l05
```python
texts = ["a", "b", "a", "c", "b", "a"]
cache = {"c": [0.1]}
print(len({t for t in texts if t not in cache}))
```
How many texts have to be embedded?

@@options
+ `2`
- `3`
- `5`
- `6`
@@explain
Duplicates are embedded only once, and c is already in the cache.

@@quiz f8 type=debug lesson=s09-m01-l05
After changing the model, old vectors are used from the cache, although the texts are now embedded with the new model. How is the cache key built correctly?

@@options
- From the text alone
- From the date
+ From the model, its settings (dimensions, prefix) and the text
- From the length of the text
@@explain
Everything that changes the vector belongs in the key.

@@quiz f9 type=predict lesson=s09-m02-l01
```python
a, b = [3, 4], [6, 8]
dot = sum(x * y for x, y in zip(a, b))
print(dot, dot / (5 * 10))
```
Dot product and cosine:

@@options
- `50 0.5`
- `10 1.0`
- `50 5.0`
+ `50 1.0`
@@explain
Both point in the same direction, so the cosine is 1. The dot product also depends on the length.

@@quiz f10 type=mc lesson=s09-m02-l01
For normalised vectors, which statement is right?

@@options
- Only cosine may be used
- The Euclidean distance is always 0
+ Dot product, cosine and Euclidean distance give the same order
- The order is random
@@explain
So take the fastest: the dot product.

@@quiz f11 type=scenario lesson=s09-m02-l02
A colleague takes over the threshold 0.8 from a blog article, although your model is a different one. What do you say?

@@options
- 0.8 is the standard for all models
+ Thresholds depend on model and data. Determine it with labelled pairs of your own
- Better 0.9, for safety
- Thresholds are only needed for images
@@explain
With some models, even unrelated texts have a cosine of 0.7.

@@quiz f12 type=mc lesson=s09-m02-l03
What's a hub in a vector space?

@@options
+ A document that appears among the nearest neighbours of very many questions
- The centre of an IVF cell
- A server that distributes queries
- The entry point of HNSW
@@explain
Hubs crowd out better hits. Centring often reduces the effect.

@@quiz f13 type=debug lesson=s09-m02-l04
`np.argpartition(-scores, 5)[:5]` returns the right five documents, but in the wrong order. Why?

@@options
- The minus sign is wrong
- The scores are too similar
+ argpartition only separates the best five from the rest; they must still be sorted
- NumPy sorts at random
@@explain
Partition first, and then sort only the few selected ones. That's fast and right.

@@quiz f14 type=predict lesson=s09-m02-l05
```python
ranks = [1, 4, 2]
print(round(sum(1 / r for r in ranks) / len(ranks), 3))
```
MRR for three questions, whose first right hits are at places 1, 4 and 2:

@@options
- `0.429`
- `2.333`
- `0.333`
+ `0.583`
@@explain
(1 + 0.25 + 0.5) / 3.

@@quiz f15 type=scenario lesson=s09-m02-l05
For a RAG system, five chunks go to the model. Which metric fits best to begin with?

@@options
- Accuracy over all documents
+ Recall@5: are the chunks needed among these five?
- The mean similarity score
- MRR over 1,000 hits
@@explain
What isn't among the five can't be used by the model.

@@quiz f16 type=mc lesson=s09-m02-l05
Why does nDCG use a logarithm of the rank?

@@options
+ A hit further down counts less, and the loss becomes smaller from place to place
- So that the values become negative
- To compare several languages
- Because ranks can't be added up
@@explain
From 1 to 2 matters a lot, from 9 to 10 hardly at all.

@@quiz f17 type=predict lesson=s09-m03-l01
```python
n, d = 2_000_000, 1024
print(round(n * d * 4 / 1e9, 1))
```
Memory in GB for these float32 vectors:

@@options
- `2.0`
- `81.9`
+ `8.2`
- `4.1`
@@explain
2 million · 4,096 bytes. The index is added to this.

@@quiz f18 type=scenario lesson=s09-m03-l02
An IVF index with 1,000 cells has recall 0.82 with nprobe = 4. What's the simplest attempt to improve it?

@@options
- Reduce the number of vectors
+ Raise nprobe, and measure recall and latency
- Set nprobe to 1
- Change the metric
@@explain
nprobe can be changed per question, without rebuilding.

@@quiz f19 type=debug lesson=s09-m03-l03
Vectors were cut from 1,024 to 256 dimensions, and are compared with the dot product. Since then, long and short documents have been ranked strangely. What's missing?

@@options
+ Normalising again after cutting
- A second index
- Rounding to whole numbers
- Sorting the dimensions
@@explain
After cutting, the vectors have different lengths, even if they were 1 before.

@@quiz f20 type=mc lesson=s09-m03-l04
What does product quantisation store per part of a vector?

@@options
- The mean of the part
- The largest value
- The first dimension in full precision
+ The number of the nearest pattern from a learned codebook
@@explain
With 256 patterns, that's one byte per part.

@@quiz f21 type=predict lesson=s09-m03-l05
```python
p = 1 - 30 / 180
print(round(p ** 2, 2))
```
Probability that two vectors with an angle of 30 degrees land on the same side of two random planes:

@@options
- `0.83`
+ `0.69`
- `0.17`
- `0.5`
@@explain
Each plane keeps them together with 5/6.

@@quiz f22 type=scenario lesson=s09-m03-l06
Recall is too low, and raising ef_search from 200 to 800 hardly helps. What next?

@@options
- Set ef_search to 10
- Delete half of the vectors
+ Rebuild the graph with larger M or ef_construction
- Raise k
@@explain
If the graph itself lacks good connections, a longer search doesn't help much.

@@quiz f23 type=mc lesson=s09-m03-l07
Why does the slowest part count when a search is distributed over many shards?

@@options
+ The answer can only be merged when all shards have replied
- Because slow shards have more relevant documents
- Because the network adds up all times
- Because replicas are missing
@@explain
So the rare slow answers of one shard become frequent for the whole.

@@quiz f24 type=debug lesson=s09-m03-l07
Two indexes are compared: A takes 2 ms, B 5 ms. The report recommends A. Which information is missing?

@@options
- The names of the authors
- The age of the indexes
- The number of layers
+ The recall of both, with the same k and the same load
@@explain
A may simply look at fewer candidates, and miss more.

@@quiz f25 type=mc lesson=s09-m04-l01
What is a tombstone in a database?

@@options
- A backup of old data
+ A mark that an entry has been deleted, although it's physically still there
- A damaged segment
- A query without a result
@@explain
It's removed during compaction.

@@quiz f26 type=scenario lesson=s09-m04-l02
You write a record to a namespace, and the next query doesn't show it. The write was confirmed. What do you do in the code?

@@options
+ Compare the LSN of the query with that of the write, and repeat with a time limit
- Write the record ten more times
- Report a data loss
- Restart the index
@@explain
That's eventual consistency: safe, but visible a moment later.

@@quiz f27 type=mc lesson=s09-m04-l03
Why should payload indexes in Qdrant be created before loading the data?

@@options
- Because later no index can be created
- Because payloads would otherwise be deleted
+ So the graph gets additional edges for these fields when it's built
- So the vectors become smaller
@@explain
Later is possible, but then the graph has to be rebuilt to profit.

@@quiz f28 type=debug lesson=s09-m04-l04
During a change of model, a document was deleted from the old collection, and reappears after the switch. What was forgotten?

@@options
- Switching the alias twice
- Normalising the vectors
- Waking up the tenant
+ Deleting in the new collection as well, and comparing the ids before switching
@@explain
The backfill had already read it, and wrote it back. Comparing the ids would have shown it.

@@quiz f29 type=predict lesson=s09-m04-l05
```python
seen = {"n1": 95, "n2": 102}
now, delay = 100, 10
print([n for n, t in seen.items() if t >= now], [n for n, t in seen.items() if t >= now - delay])
```
Which nodes can answer at once with Strong, and which with Bounded?

@@options
- `['n1', 'n2'] ['n2']`
+ `['n2'] ['n1', 'n2']`
- `[] ['n2']`
- `['n1'] ['n1', 'n2']`
@@explain
Strong needs 100, Bounded only 90.

@@quiz f30 type=debug lesson=s09-m04-l06
Your code sorts hits from Chroma with `sorted(hits, key=lambda h: -h["distance"])`, and shows useless results at the top. What's wrong?

@@options
- Chroma has no distances
- The key must be the id
- `sorted` changes the vectors
+ Small distances are good, so sort in ascending order
@@explain
Don't confuse distances and similarities.

@@quiz f31 type=scenario lesson=s09-m04-l07
A small team has everything in Postgres: users, rights and 300,000 texts. Which step is most sensible for semantic search?

@@options
+ Add pgvector, and measure whether it's enough
- Operate a distributed cluster
- Move all the data to a vector database, and switch off Postgres
- Train a model of your own
@@explain
One system less to operate, and rights and transactions remain.

@@quiz f32 type=mc lesson=s09-m04-l07
What proves best that a migration was complete?

@@options
- An equal number of rows
- A successful login
+ Comparing checksums over all ids, plus shadow queries
- The absence of complaints for one hour
@@explain
The number alone doesn't notice wrong or swapped contents.

@@quiz f33 type=scenario lesson=s09-m05-l01
A filter matches 60% of the documents. Which way is usually enough?

@@options
+ Search normally, skip those that don't match, and fetch a few more candidates
- Compare all matching ones exactly
- Build a separate index for this query
- Search without a filter, and accept wrong hits
@@explain
With such a weak filter, enough neighbours remain.

@@quiz f34 type=predict lesson=s09-m05-l01
```python
order = [5, 2, 9, 4, 7, 1]
ok = {2, 7, 1}
hits = [i for i in order[:4] if i in ok]
print(hits, len(hits) < 2)
```
Post-filtering with 4 candidates, 2 results desired:

@@options
- `[2, 7] False`
- `[2, 7, 1] False`
+ `[2] True`
- `[] True`
@@explain
7 and 1 are beyond the 4 candidates. So one result too few.

@@quiz f35 type=mc lesson=s09-m05-l02
Where must the filter for access rights come from?

@@options
- From the user's question
- From the language model
- From the browser
+ From the server, based on the login
@@explain
Everything else can be manipulated.

@@quiz f36 type=debug lesson=s09-m05-l02
Chunks from the wiki import have no field `allowed`. The filter is `must_not: allowed = "board"`. What happens?

@@options
- They're visible to nobody
+ The wiki chunks are visible to everybody, including confidential ones
- The query fails
- The field is filled in automatically
@@explain
A positive condition would have kept them hidden until the import is repaired.

@@quiz f37 type=predict lesson=s09-m05-l03
```python
lists = [["a", "b"], ["b", "c"]]
s = {}
for l in lists:
    for r, d in enumerate(l, 1):
        s[d] = s.get(d, 0) + 1 / (60 + r)
print(max(s, key=s.get), min(s, key=s.get))
```

@@options
- `a c`
- `b a`
+ `b c`
- `a b`
@@explain
b is in both lists. a is first in one (1/61), c is second in one (1/62).

@@quiz f38 type=scenario lesson=s09-m05-l03
Users search for both paragraph numbers ("§ 14 (3)") and questions in everyday language. What do you build?

@@options
- Only vectors, with a larger model
- Only word search
- Two search boxes, and the user has to choose
+ Word search and vector search in parallel, fused with RRF, with the same filter in both
@@explain
Each covers the other's gap.

@@quiz f39 type=mc lesson=s09-m05-l04
What makes min-max normalisation sensitive?

@@options
- The number of languages
+ A single extreme score pushes all others together
- The order of the ids
- The value of k in RRF
@@explain
Rank fusion doesn't notice the outlier at all, the distribution-based one less.

@@quiz f40 type=scenario lesson=s09-m05-l04
Cross-validated, the hybrid search is 0.03 better in nDCG, with an interval from 0.01 to 0.05. How do you decide?

@@options
+ The gain is certain enough: introduce it, if the extra effort is acceptable
- Reject it, since 0.03 is less than 0.05
- Tune alpha again until the interval is narrower
- The interval says nothing
@@explain
0 isn't in the interval. Whether 0.03 is worth the effort is a decision for the product.

@@exercise c1 level=challenge lesson=s09-m01-l05 title="A collection that never mixes models"
Combine embedding pipeline, versions and exact search. Write a class `Library(models, batch=4)`. `models` is a dict name → function `(texts, kind) -> list of vectors`, with `kind` `"doc"` or `"query"`. The vectors have any length > 0.

- `use(name)`: chooses the active model (`KeyError` if unknown). At first, none is active: then `add`, `reembed` and `search` raise `RuntimeError`.
- `add(items)`: `items` is a dict id → text. Stores the texts, and embeds with the active model everything that isn't yet in the cache. Cache key: (model, text). In batches of at most `batch` **different** texts, in order of first appearance. If a call to the model raises an exception, the finished batches stay in the cache, **no** text of this call is taken over, and the exception is passed on.
- `delete(ids)`: unknown ones are ignored. The cache stays.
- `reembed()`: embeds all current texts that are missing in the cache for the active model (sorted by id). Return the number of texts embedded.
- `missing()`: sorted ids whose text has no vector for the active model.
- `search(text, k)`: cosine similarity with vectors of the **active** model, a list `(id, score)`, best first (if equal: smaller id). If something is missing (`missing()` not empty): `RuntimeError`, because the results would be incomplete. Question vectors aren't stored in the cache for documents.
- `compare(old, new, questions, k)`: mean overlap of the top k between two models (share of common ids), without changing the active model afterwards, even if an error occurs.

@@starter
import numpy as np

class Library:
    def __init__(self, models, batch=4):
        pass

    def use(self, name):
        pass

    def add(self, items):
        pass

    def delete(self, ids):
        pass

    def reembed(self):
        pass

    def missing(self):
        pass

    def search(self, text, k):
        pass

    def compare(self, old, new, questions, k):
        pass
@@check
import numpy as np
calls, down = [], [False]
def model(name, f):
    def run(ts, kind):
        assert ts and kind in ("doc", "query"); calls.append((name, list(ts), kind))
        if down[0] and "bad" in ts: raise TimeoutError()
        return [f(t) for t in ts]
    return run
def bad(e, f, *a):
    try: f(*a)
    except e: return True
    return False
M = {"m1": model("m1", lambda t: [t.count("a") * 9 + .1, t.count("b") * 9 + .1]), "m2": model("m2", lambda t: [1, len(t), .5])}; L = Library(M, 2); assert bad(RuntimeError, L.search, "a", 1) and bad(RuntimeError, L.add, {1: "a"}) and bad(RuntimeError, L.reembed) and bad(KeyError, L.use, "m9")
L.use("m1"); L.add({3: "aa", 1: "b", 2: "aa", 4: "ab"}); assert calls == [("m1", ["aa", "b"], "doc"), ("m1", ["ab"], "doc")] and [i for i, _ in L.search("a", 3)] == [2, 3, 4] and calls[-1] == ("m1", ["a"], "query") and abs(L.search("aa", 1)[0][1] - 1) < 1e-9
calls.clear(); L.add({9: "b", 1: "a"}); assert calls == [("m1", ["a"], "doc")] and [i for i, _ in L.search("b", 1)] == [9]; L.use("m2"); assert L.missing() == [1, 2, 3, 4, 9] and bad(RuntimeError, L.search, "a", 1); calls.clear(); assert L.reembed() == 4 and calls == [("m2", ["a", "aa"], "doc"), ("m2", ["ab", "b"], "doc")] and L.reembed() == 0 and L.missing() == [] and L.search("zz", 2)[0][0] == 2
down[0] = True; calls.clear(); assert bad(TimeoutError, L.add, {5: "n1", 6: "n2", 7: "bad", 1: "changed"}) and L.missing() == [] and len(L.search("x", 99)) == 5; down[0] = False; calls.clear(); L.add({5: "n1", 6: "n2", 7: "bad"}); assert calls == [("m2", ["bad"], "doc")]; L.delete([5, 6, 7, 77]); assert len(L.search("x", 99)) == 5
v = L.compare("m1", "m2", ["a", "b"], 2); w = []
for q in ("a", "b"):
    r = []
    for m in ("m1", "m2"): L.use(m); r.append({i for i, _ in L.search(q, 2)})
    w.append(len(r[0] & r[1]) / 2)
assert abs(v - sum(w) / 2) < 1e-12; L.use("m2"); L.add({8: "only m2"}); assert bad(RuntimeError, L.compare, "m1", "m2", ["a"], 2) and L.missing() == [] and L.search("only m2", 1)[0][0] == 8
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m03-l07 title="The smallest index that is good enough"
Combine cells, int8, rescoring and tuning. Write a class `Compact(X, C)`: X (n, d) float vectors, `C` the centres of the cells (squared Euclidean distance everywhere; if equal, the smaller index).

- For each cell, store the residuals x − centre as `int8`: a common scale s = max |residual| / 127 over all vectors, codes = `np.round(residual / s)`. Attribute `self.scale` (if all residuals are 0: 1.0).
- `bytes(rescore)`: memory in bytes: n · d for the codes, 8 per vector for its position, centres as float32 (4 bytes per number), and additionally 4 · n · d if `rescore` is True.
- `search(q, k, nprobe, factor=0)`: the `nprobe` nearest cells. Estimated distance ‖(q − centre) − code · s‖². With `factor` = 0: the best k by estimate. With `factor` ≥ 1: the best `k * factor` by estimate are calculated exactly with X, and the best k of these are returned. Return a list of positions (if equal: smaller position). `self.work` = number of estimated plus number of exact distances of the last call.
- `tune(Q, k, target, factors=(0, 1, 2, 4))`: for each factor, find the smallest nprobe with recall@k ≥ `target` (compared with exact search over X). Recall is assumed to rise with nprobe: use binary search over 1 … number of cells. Return a dict `{"factor", "nprobe", "recall", "work"}` with the smallest **mean work** over Q (if equal: smaller factor), or `None`.

@@starter
import numpy as np

class Compact:
    def __init__(self, X, C):
        pass

    def bytes(self, rescore):
        pass

    def search(self, q, k, nprobe, factor=0):
        pass

    def tune(self, Q, k, target, factors=(0, 1, 2, 4)):
        pass
@@check
import numpy as np
rng = np.random.default_rng(0); T = rng.normal(size=(40, 16)); mk = lambda n: T[rng.integers(0, 40, n)] + .7 * rng.normal(size=(n, 16)); X, Q = mk(3000), mk(40); C = X[rng.choice(3000, 40, replace=False)]; z = Compact(X, C); D = ((X[:, None] - C) ** 2).sum(2); cell = D.argmin(1); R = X - C[cell]; s = np.abs(R).max() / 127
assert abs(z.scale - s) < 1e-12 and z.bytes(False) == 3000 * 24 + 40 * 64 and z.bytes(True) == z.bytes(False) + 4 * 48000; B = C[cell] + np.round(R / s) * s
for q in Q[:8]:
    near = np.argsort(((C - q) ** 2).sum(1), kind="stable")[:5]; ids = np.flatnonzero(np.isin(cell, near)); e = ((B[ids] - q) ** 2).sum(1); o = ids[np.argsort(e, kind="stable")]; assert z.search(q, 10, 5) == o[:10].tolist() and z.work == len(ids)
    c = np.sort(o[:30]); x = ((X[c] - q) ** 2).sum(1); assert z.search(q, 10, 5, 3) == c[np.argsort(x, kind="stable")][:10].tolist() and z.work == len(ids) + 30
true = [set(np.argsort(((X - q) ** 2).sum(1))[:10].tolist()) for q in Q]
def rec(p, f): r = [(len(set(z.search(q, 10, p, f)) & t) / 10, z.work) for q, t in zip(Q, true)]; return np.mean([a for a, _ in r]), np.mean([w for _, w in r])
r = z.tune(Q, 10, .95); a, w = rec(r["nprobe"], r["factor"]); assert a >= .95 and abs(a - r["recall"]) < 1e-12 and abs(w - r["work"]) < 1e-9 and rec(r["nprobe"] - 1, r["factor"])[0] < .95 and r["nprobe"] < 40
assert z.tune(Q, 10, 1.0)["factor"] > 0 and z.tune(Q, 10, 1.01) is None and all(rec(p, f)[0] < .9 or rec(p, f)[1] >= z.tune(Q, 10, .9)["work"] for p, f in ((3, 0), (8, 0), (12, 1), (20, 2)))
y = Compact(np.ones((3, 2)), np.ones((1, 2))); assert y.scale == 1.0 and y.search(np.zeros(2), 2, 1) == [0, 1] and y.search(np.zeros(2), 9, 1, 2) == [0, 1, 2] and y.work == 6
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m04-l01 title="A database for many tenants"
Combine log, versions, tenants and filters. Write a class `TenantDB(log=None, seal=3)`:

- `log` is a list of entries from an earlier run (each a dict). The constructor replays it. `self.log` is the current log: each write appends an entry **before** the state changes. All entries have `"lsn"` (1, 2, … over all tenants), `"tenant"`, `"op"` (`"put"`, `"del"`, `"drop"`), and for put also `"id"`, `"x"`, `"meta"`, for del `"id"`.
- `put(tenant, id, x, meta)`, `remove(tenant, id)`, `drop(tenant)` (removes the tenant completely): each returns its LSN.
- Per tenant, there's a growing segment and sealed ones: when the growing one has `seal` entries, it's sealed. `segments(tenant)`: list of the lengths of all segments that contain entries, sealed first, then the growing one. A change writes a new entry, the old one stays as garbage.
- `search(tenant, q, k, where=None, at_least=0)`: `(id, squared distance)` ascending (if equal: smaller id). `where(meta)` filters the newest version. Unknown tenant: empty list. If the last LSN **of this tenant** is smaller than `at_least`: `RuntimeError` (the caller has seen something newer elsewhere).
- `compact(tenant)`: combines everything into one sealed segment with only the valid entries, in the order of their LSN. No log entry. Return the number of entries removed. An unknown tenant: 0.
- `checkpoint()`: shortens the log: returns a new log (a list) from which exactly the same state for searches results: for each valid entry its original put, and for each tenant that has a last entry which isn't among these, that last entry as well (so that the last LSN is kept). Sorted by LSN. `self.log` is replaced by it. The next LSN continues counting.

@@starter
class TenantDB:
    def __init__(self, log=None, seal=3):
        pass

    def put(self, tenant, id, x, meta):
        pass

    def remove(self, tenant, id):
        pass

    def drop(self, tenant):
        pass

    def segments(self, tenant):
        pass

    def search(self, tenant, q, k, where=None, at_least=0):
        pass

    def compact(self, tenant):
        pass

    def checkpoint(self):
        pass
@@check
import json, random
d = TenantDB(seal=2); assert d.put("a", 1, [0], {"y": 1}) == 1 and d.put("b", 1, [5], {}) == 2 and d.put("a", 2, [1], {"y": 2}) == 3 and d.put("a", 1, [3], {"y": 3}) == 4; assert d.segments("a") == [2, 1] and d.segments("b") == [1] and d.segments("zz") == [] and d.search("a", [0], 9) == [(2, 1), (1, 9)] and d.search("b", [0], 9) == [(1, 25)] and d.search("zz", [0], 9) == []
assert d.search("a", [0], 9, lambda m: m["y"] == 1) == [] and d.search("a", [0], 9, lambda m: m["y"] > 2) == [(1, 9)] and d.search("a", [0], 1, at_least=4) == [(2, 1)] and d.log[0] == {"lsn": 1, "tenant": "a", "op": "put", "id": 1, "x": [0], "meta": {"y": 1}}
def bad(*a, **k):
    try: d.search(*a, **k)
    except RuntimeError: return True
    return False
assert bad("b", [0], 1, at_least=3) and bad("a", [0], 1, at_least=5) and bad("zz", [0], 1, at_least=1) and d.remove("a", 2) == 5 and d.remove("a", 77) == 6 and d.compact("a") == 2 and d.segments("a") == [1] and d.compact("zz") == 0 and len(d.log) == 6
c = d.checkpoint(); assert [e["lsn"] for e in c] == [2, 4, 6] and d.log == c and d.put("b", 2, [1], {}) == 7; e = TenantDB(json.loads(json.dumps(d.log)), 2); assert e.search("a", [0], 9, at_least=6) == [(1, 9)] and e.search("b", [0], 9) == [(2, 1), (1, 25)] and e.put("c", 1, [1], {}) == 8
assert d.drop("a") == 8 and d.search("a", [0], 9, at_least=8) == [] and d.segments("a") == [] and d.put("a", 1, [2], {}) == 9 and d.search("a", [0], 9) == [(1, 4)] and TenantDB(d.log).search("a", [0], 9) == [(1, 4)]; assert [x["lsn"] for x in d.checkpoint()] == [2, 7, 9]
r = random.Random(4); d, truth, last = TenantDB(seal=4), {}, {}
for step in range(900):
    t, i, p = r.choice("abc"), r.randrange(9), r.random()
    if p < .6: x = [r.randrange(20)]; last[t] = d.put(t, i, x, {"m": x[0] % 3}); truth.setdefault(t, {})[i] = x[0]
    elif p < .8: last[t] = d.remove(t, i); truth.get(t, {}).pop(i, None)
    elif p < .82: last[t] = d.drop(t); truth[t] = {}
    elif p < .9: d.compact(t)
    elif p < .94: d.checkpoint()
    elif p < .97: d = TenantDB(json.loads(json.dumps(d.log)), 4)
    for t in last: assert d.search(t, [7], 5, lambda m: m["m"] < 2, at_least=last[t]) == [(i, s) for s, i in sorted(((x - 7) ** 2, i) for i, x in truth.get(t, {}).items() if x % 3 < 2)[:5]]
assert max(e["lsn"] for e in d.log) == max(last.values())
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s09-m05-l04 title="Is the new search better, and is it safe?"
Combine rights, fusion and evaluation. Write:

- `run(words, vectors, docs, user, question, n, alpha)`: `words(question)` and `vectors(question)` return a dict id → score (large is good) over **all** documents, without rights. `docs` is a dict id → `{"tenant", "allowed"}`, `user` is `{"tenant", "groups"}`. First remove everything that the user may not see (same tenant **and** at least one common group; an unknown id or a missing field counts as forbidden). Only **then** normalise each list with min-max (all equal: 1.0), because otherwise, forbidden documents would influence the scores of the permitted ones. Fuse: alpha · vectors + (1 − alpha) · words, missing = 0. If one list is empty, the other counts alone. Return the n best ids (if equal: smaller id).
- `ndcg(ids, grades, k)`: `grades` is a dict id → grade (missing: 0). Gain 2^grade − 1, divided by log₂(rank + 1), divided by the ideal value. No grade > 0: `None`.
- `release(cases, old, new, docs, k=5, margin=0.0, seed=0, rounds=2000)`: `cases` is a list of dicts `{"user", "question", "grades"}`, `old` and `new` are functions `(user, question) -> ids`.
  - `"leaks"`: number of cases in which `new` returns at least one forbidden document among **all** ids returned.
  - In the evaluation, only grades of documents the user is allowed to see count. Cases without a permitted relevant document are left out for nDCG (but not for leaks).
  - `"old"`, `"new"`: mean nDCG@k. `"interval"`: 95% interval of the mean paired difference (new − old), bootstrap with `np.random.default_rng(seed).integers(0, m, (rounds, m))`, percentiles 2.5 and 97.5.
  - `"decision"`: `"blocked"` if leaks > 0; otherwise `"release"` if the lower limit > `margin`; `"reject"` if the upper limit < 0; otherwise `"undecided"`. Without usable cases: means and interval `None`, `"undecided"` (or `"blocked"`).

@@starter
import math
import numpy as np

def run(words, vectors, docs, user, question, n, alpha):
    pass


def ndcg(ids, grades, k):
    pass


def release(cases, old, new, docs, k=5, margin=0.0, seed=0, rounds=2000):
    pass
@@check
import math, numpy as np
D = {"a": {"tenant": "t", "allowed": ["all"]}, "b": {"tenant": "t", "allowed": ["hr"]}, "c": {"tenant": "t", "allowed": ["all", "hr"]}, "x": {"tenant": "u", "allowed": ["all"]}, "z": {"tenant": "t"}}; U = {"tenant": "t", "groups": ["all"]}; H = {"tenant": "t", "groups": ["hr", "all"]}
W = lambda q: {"b": 50, "a": 4, "c": 3, "x": 99, "gone": 7}; V = lambda q: {"c": .9, "a": .5, "z": 1, "b": .1}
assert run(W, V, D, U, "q", 9, .5) == ["a", "c"] and run(W, V, D, U, "q", 9, .6) == ["c", "a"] and run(W, V, D, H, "q", 9, .4) == ["b", "c", "a"] and run(W, V, D, U, "q", 1, 0) == ["a"] and run(W, lambda q: {}, D, U, "q", 9, 1) == ["a", "c"] and run(lambda q: {"x": 1}, lambda q: {}, D, U, "q", 9, .5) == [] and run(W, V, D, {"tenant": "t", "groups": []}, "q", 9, .5) == []
assert ndcg(["a", "b"], {"a": 1}, 5) == 1 and abs(ndcg(["b", "a"], {"a": 1}, 5) - 1 / math.log2(3)) < 1e-12 and ndcg(["a"], {}, 5) is None and ndcg(["b", "a"], {"a": 1}, 1) == 0 and abs(ndcg(["a", "b"], {"a": 1, "b": 2}, 2) - (1 + 3 / math.log2(3)) / (3 + 1 / math.log2(3))) < 1e-12
rng = np.random.default_rng(0); N = 60; docs = {i: {"tenant": "t", "allowed": ["all"] if i % 4 else ["hr"]} for i in range(N)}; cases = [{"user": U if j % 2 else H, "question": j, "grades": {(j * 7) % N: 2, (j * 7 + 1) % N: 1}} for j in range(120)]
def engine(noise, safe=True, s=0):
    def f(u, q): r = np.random.default_rng(q * 10 + s); sc = {i: 3 * (i == q * 7 % N) + 1.5 * (i == (q * 7 + 1) % N) + noise * r.normal() for i in docs if not safe or set(u["groups"]) & set(docs[i]["allowed"])}; return sorted(sc, key=lambda i: -sc[i])[:10]
    return f
good, weak = engine(.8), engine(2.0, s=1); r = release(cases, weak, good, docs); assert r["decision"] == "release" and r["leaks"] == 0 and 0 < r["interval"][0] < r["new"] - r["old"] < r["interval"][1] and release(cases, good, weak, docs)["decision"] == "reject" and release(cases, good, good, docs)["decision"] == "undecided" and release(cases, weak, good, docs, margin=.9)["decision"] == "undecided"
b = release(cases, weak, engine(.1, safe=False), docs); assert b["decision"] == "blocked" and b["leaks"] == sum(any(not set(c["user"]["groups"]) & set(docs[i]["allowed"]) for i in engine(.1, safe=False)(c["user"], c["question"])) for c in cases) > 20
one = [{"user": U, "question": 0, "grades": {0: 3}}]; assert release(one, weak, good, docs) == {"leaks": 0, "old": None, "new": None, "interval": None, "decision": "undecided"} and release(one, weak, lambda u, q: [1, 2, 3, 5, 6, 0], docs)["decision"] == "blocked"
m = [{"user": U, "question": 0, "grades": {0: 3, 1: 1}}]; assert release(m, lambda u, q: [2], lambda u, q: [1], docs)["new"] == 1.0
print("✓ Challenge 4 passed")
