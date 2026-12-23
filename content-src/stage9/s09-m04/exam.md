@@meta
id: s09-m04-exam
title: "Vector Databases Exam"

@@section intro
This exam checks whether you can explain what happens inside a vector database, separate tenants safely, choose consistency, use the five products correctly, and move from one to another.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s09-m04-l01
What does a vector database add to an index library such as FAISS?

@@options
- Better embeddings
- A guarantee of 100% recall
+ Durable writes, changes and deletes, filters, and many simultaneous users
- Automatic translation of the questions
@@explain
The index itself is often the same algorithm. The database takes care of everything around it.

@@quiz x2 type=predict lesson=s09-m04-l01
```python
newest = {"a": 3, "b": 2}
segment = [("a", 1), ("b", 2), ("a", 3), ("c", 4)]
print([i for i, v in segment if newest.get(i) == v])
```

@@options
- `['a', 'b', 'a', 'c']`
+ `['b', 'a']`
- `['a', 'b']`
- `['a', 'c']`
@@explain
a with version 1 is outdated, c was deleted. What remains is b and the new a, in the order of the segment.

@@quiz x3 type=debug lesson=s09-m04-l01
After a power failure, some documents are missing, although the client had received "saved". The code writes to the log with `f.write(...)` and answers immediately. What's missing?

@@options
- A larger segment
- A second index
- Compaction
+ `flush` and `fsync` before the confirmation
@@explain
Until then, the data are only in the memory of the program or operating system.

@@quiz x4 type=scenario lesson=s09-m04-l02
A web shop with 3,000 retailers uses Pinecone. Each retailer may only search their own products. What do you choose?

@@options
+ One namespace per retailer, determined on the server from the login
- A field `retailer`, which the browser sends along
- One index per retailer, with 3,000 indexes
- Filtering the results in the browser
@@explain
Every query is limited to one namespace, and nobody can choose someone else's.

@@quiz x5 type=predict lesson=s09-m04-l02
```python
my_lsn = 12
print([seen >= my_lsn for seen in (9, 12, 30)])
```
For which queries was my write already visible?

@@options
- `[False, False, True]`
+ `[False, True, True]`
- `[True, True, True]`
- `[True, False, False]`
@@explain
From my own number onwards, everything up to it is included.

@@quiz x6 type=debug lesson=s09-m04-l02
After updating a handbook from 40 to 25 sections, the assistant sometimes quotes rules that no longer exist. The upsert was successful. Why?

@@options
- Pinecone never deletes anything
- The LSN was too high
- 25 sections are too few for an index
+ Chunks 25 to 39 of the old version were never deleted
@@explain
An upsert only overwrites the same ids. Leftovers must be removed separately.

@@quiz x7 type=mc lesson=s09-m04-l03
On which basis does Qdrant decide between exact comparison and the graph?

@@options
+ The estimated number of points that fulfil the filter
- The length of the question
- The time of day
- The number of users
@@explain
With few matching points, comparing all of them is cheaper and exact.

@@quiz x8 type=scenario lesson=s09-m04-l03
You're setting up a new Qdrant collection with filters on `tenant` and `language`, and will then load 10 million points. When do you create the payload indexes?

@@options
- After the first complaints about speed
- Never, filters work without them as well
+ Right after creating the collection, before loading
- After building the HNSW graph
@@explain
Only then does the graph get additional edges for these fields.

@@quiz x9 type=predict lesson=s09-m04-l03
```python
p = {"tags": ["a", "b"], "year": 2024}
must = "a" in p["tags"]
must_not = p.get("status") == "draft"
print(must and not must_not)
```
Is a point without a field `status` found by "must: tags = a, must_not: status = draft"?

@@options
- `False`
- `None`
- `'draft'`
+ `True`
@@explain
The missing field doesn't fulfil the condition, so must_not doesn't exclude the point.

@@quiz x10 type=mc lesson=s09-m04-l04
What's an alias good for?

@@options
- Encrypting the name of a tenant
- Making queries shorter
+ Switching to a new collection without changing the application
- Combining two metrics
@@explain
The application asks for the alias. Where it points to can be changed in one step.

@@quiz x11 type=scenario lesson=s09-m04-l04
During a change of model, the backfill runs for three days, while users keep editing documents. How do you make sure the new collection is right in the end?

@@options
+ Write changes to both, and let the backfill never overwrite newer versions
- Forbid all changes for three days
- Start the backfill twice
- Switch the alias before the backfill
@@explain
Finally, compare ids and versions before you switch over.

@@quiz x12 type=debug lesson=s09-m04-l04
After a model change, the similarity values are all close to 0 and the results look random. The alias points to the new collection. Both models give 768 numbers. Where's the error?

@@options
- The new collection has too many tenants
+ The questions are still embedded with the old model
- 768 is not a permitted dimension
- The alias needs a restart
@@explain
Vectors of different models live in different spaces, even if they have the same length.

@@quiz x13 type=mc lesson=s09-m04-l05
What's the difference between shards and partitions in Milvus?

@@options
- Shards are for reading, partitions for backups
- They're two words for the same thing
+ Shards distribute by hash of the key; partitions divide by content, so that queries can leave some out
- Partitions exist only in Milvus Lite
@@explain
A query always goes to all shards, but only to the matching partitions.

@@quiz x14 type=scenario lesson=s09-m04-l05
An automated test writes 10 vectors, and must find them immediately afterwards. Which consistency level?

@@options
- Eventually
- Bounded with a delay of 10 minutes
- It doesn't matter
+ Strong
@@explain
The query waits until the node has seen everything up to now. Session would also work within the same client.

@@quiz x15 type=predict lesson=s09-m04-l05
```python
hits = [("a", 1, 0.2), ("b", 4, 0.3), ("a", 7, 0.9)]      # key, version, distance
newest = {}
for pk, version, d in hits:
    if pk not in newest or version > newest[pk][0]:
        newest[pk] = (version, d)
print(sorted(newest, key=lambda p: newest[p][1]))
```

@@options
+ `['b', 'a']`
- `['a', 'b']`
- `['a', 'b', 'a']`
- `['b']`
@@explain
The newer version of a has the distance 0.9. The better, old one no longer counts.

@@quiz x16 type=debug lesson=s09-m04-l06
A Chroma query with `where={"year": 2026, "lang": "en"}` raises an error. How is it written correctly?

@@options
- `{"year": 2026} and {"lang": "en"}`
+ `{"$and": [{"year": 2026}, {"lang": "en"}]}`
- `{"$or": {"year": 2026, "lang": "en"}}`
- `["year=2026", "lang=en"]`
@@explain
Only one operator is permitted at the top level.

@@quiz x17 type=mc lesson=s09-m04-l06
For which case is an embedded database the best choice?

@@options
+ A desktop tool that searches the notes of one user
- A web service with 20 servers writing at the same time
- A search over 5 billion vectors
- A system in which no failure is permitted
@@explain
One process, one machine, no network: that's what it's made for.

@@quiz x18 type=predict lesson=s09-m04-l06
```python
import os, tempfile
p = os.path.join(tempfile.mkdtemp(), "a")
open(p, "w").write("old"); open(p + ".tmp", "w").write("new")
before = open(p).read(); os.replace(p + ".tmp", p)
print(before, open(p).read())
```

@@options
- `new new`
- `old old`
+ `old new`
- `new old`
@@explain
Until `os.replace`, everybody reads the old version. After that, the new one.

@@quiz x19 type=mc lesson=s09-m04-l07
Which index operator class belongs to `ORDER BY embedding <=> $1` in pgvector?

@@options
- `vector_l2_ops`
+ `vector_cosine_ops`
- `vector_ip_ops`
- Any, Postgres converts them
@@explain
`<=>` is the cosine distance. With a different class, the index isn't used.

@@quiz x20 type=scenario lesson=s09-m04-l07
Two products meet all musts. How do you decide?

@@options
- Take the one with more stars on GitHub
- Take the one with the best benchmark on the vendor's site
- Use both permanently
+ Measure both with your own vectors, filters and questions at the same recall
@@explain
Public benchmarks have different data, and often no filters.

@@quiz x21 type=mc lesson=s09-m04-l07
Why does a migration with upserts tolerate an interruption?

@@options
+ Repeating a batch doesn't change the result, and the cursor says where to continue
- Because upserts are faster than inserts
- Because the source is locked
- Because there are no errors with upserts
@@explain
Store the cursor only after the batch has been written successfully.

@@exercise c1 level=challenge lesson=s09-m04-l01 title="When is compaction worthwhile?"
Compaction costs: all valid entries are written again. Not compacting costs: every query wades through garbage and many small segments. Plan it.

A segment is a tuple `(name, entries, garbage)`. Write:

- `pick(segments, max_size, garbage_limit=0.25, small=0.1)`: returns a list of **groups** (lists of names); each group is rebuilt into one new segment.
  - **Must** candidates: garbage / entries ≥ `garbage_limit`. **Small** candidates: valid entries < `small` · `max_size`. Everything else stays.
  - Sort the candidates by the number of valid entries, ascending (if equal: by name). Fill groups in this order: a segment goes into the current group if the sum of the valid entries stays ≤ `max_size`, otherwise a new group begins.
  - A group with a single segment is only kept if that segment is a **must** candidate.
- `cost(segments, groups)`: a dict `{"written", "removed", "segments_after"}`: entries written (valid ones in all groups), garbage removed, number of segments afterwards. A group without any valid entries produces no segment.
- `pays_off(segments, groups, queries, scan_cost, write_cost, per_segment)`: does the saving exceed the cost? Saving per query: removed · `scan_cost` + (number of segments fewer) · `per_segment`. Cost: written · `write_cost`. Return `(bool, break_even)`, with `break_even` = smallest whole number of queries for which the saving is **greater** than the cost, `None` if there's no saving.

@@starter
import math

def pick(segments, max_size, garbage_limit=0.25, small=0.1):
    pass


def cost(segments, groups):
    pass


def pays_off(segments, groups, queries, scan_cost, write_cost, per_segment):
    pass
@@check
S = [("a", 1000, 0), ("b", 1000, 400), ("c", 50, 0), ("d", 80, 10), ("e", 900, 100), ("f", 100, 100), ("g", 1000, 250)]
G = pick(S, 1000); assert G == [["f", "c", "d", "b"], ["g"]], G
assert cost(S, G) == {"written": 1470, "removed": 760, "segments_after": 4} and cost(S, []) == {"written": 0, "removed": 0, "segments_after": 7} and cost(S, [["f"]]) == {"written": 0, "removed": 100, "segments_after": 6}
assert pick([("a", 50, 0), ("b", 1000, 0)], 1000) == [] and pick([("z", 50, 0), ("y", 50, 0)], 1000) == [["y", "z"]] and pick([("a", 10, 9)], 1000) == [["a"]] and pick([], 10) == [] and pick([("a", 60, 0), ("b", 60, 0), ("c", 60, 0)], 100, small=.7) == [] and pick([("a", 50, 0), ("b", 50, 0), ("c", 50, 0)], 100, small=.7) == [["a", "b"]]
ok, be = pays_off(S, G, 10, 1, 5, 20); assert be == 9 and ok, be
assert pays_off(S, G, 8, 1, 5, 20) == (False, 9) and pays_off(S, [], 99, 1, 5, 20) == (False, None) and pays_off([("a", 10, 5)], [["a"]], 2, 1, 2, 0) == (False, 3) and pays_off([("f", 5, 5)], [["f"]], 1, 1, 9, 1) == (True, 1)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m04-l05 title="Reading from copies"
There are several copies of a shard, and they've received the log up to different points. A router should choose a copy so that the consistency is right and the waiting is short.

Write a class `Router(copies, delay)`. `copies` is a dict name → `{"seen": ts, "rate": r, "load": n}`: seen up to timestamp `seen`, catching up `r` time units per time unit of waiting (> 0), `n` queries running.

- `need(level, now, session=None)`: guarantee timestamp as in the lesson: strong → now; bounded → max(1, now − `delay`); session → the largest timestamp this session has written **or read** (at least 1); eventually → 1. Unknown level: `ValueError`.
- `wrote(session, ts)`: remember a write.
- `route(level, now, session=None, patience=inf)`: for each copy, the waiting time w = max(0, (need − seen) / rate). Choose the copy with the smallest w (if equal: smaller load, then name). If w > `patience`: return `None`. Otherwise: load of the copy + 1, and `seen` rises to at least need. If a session is given, remember `seen` of the copy **after** this step as read. This ensures that a session never goes back in time (**monotonic reads**). Return `(name, w, ts)`, with ts = the new `seen`.
- `done(name)`: load − 1.
- `update(name, ts)`: the copy has seen up to ts (never backwards).

@@starter
class Router:
    def __init__(self, copies, delay):
        pass

    def need(self, level, now, session=None):
        pass

    def wrote(self, session, ts):
        pass

    def route(self, level, now, session=None, patience=float("inf")):
        pass

    def done(self, name):
        pass

    def update(self, name, ts):
        pass
@@check
mk = lambda: Router({"a": {"seen": 90, "rate": 2, "load": 0}, "b": {"seen": 80, "rate": 10, "load": 0}, "c": {"seen": 90, "rate": 2, "load": 3}}, 15)
r = mk(); assert [r.need(l, 100) for l in ("strong", "bounded", "session", "eventually")] == [100, 85, 1, 1] and r.need("bounded", 5) == 1
assert r.route("strong", 100) == ("b", 2.0, 100) and r.route("strong", 100) == ("b", 0, 100) and r.copies["b"]["load"] == 2 and r.route("bounded", 100) == ("a", 0, 90) and r.route("bounded", 100) == ("a", 0, 90)
r.done("b"); r.done("b"); assert r.route("eventually", 100)[0] == "b" and r.copies["b"]["load"] == 1
r = mk(); r.wrote("s", 94); r.wrote("s", 70); assert r.need("session", 100, "s") == 94 and r.need("session", 100, "t") == 1 and r.route("session", 100, "s") == ("b", 1.4, 94) and r.route("strong", 200, "s", patience=5) is None and r.copies["b"] == {"seen": 94, "rate": 10, "load": 1}
r = mk(); r.update("b", 99); r.update("b", 10); assert r.route("session", 100, "u") == ("a", 0, 90) and r.route("session", 100, "u") == ("b", 0, 99) and r.need("session", 100, "u") == 99 and r.route("session", 100, "u") == ("b", 0, 99) and r.route("session", 100, "v") == ("a", 0, 90)
try: r.need("maybe", 1); raise AssertionError("must raise ValueError")
except ValueError: pass
import random; g = random.Random(3); r = Router({n: {"seen": 0, "rate": g.randint(1, 9), "load": 0} for n in "abcd"}, 20); last = {}; w = {}
for t in range(1, 2000):
    if g.random() < .5: r.update(g.choice("abcd"), t - g.randint(0, 60))
    s = g.choice("xyz")
    if g.random() < .3: r.wrote(s, t); w[s] = t
    n, wait, ts = r.route(g.choice(["session", "session", "strong"]), t, s); assert ts >= max(last.get(s, 0), w.get(s, 0)) and wait >= 0; last[s] = ts; r.done(n)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m04-l07 title="One change, two databases"
Texts live in the main database, vectors in the vector database. If the program crashes between the two writes, they drift apart. The remedy is an **outbox**: the change and an order for it are written in the **same** transaction. A worker processes the orders later, as often as necessary.

Write a class `Outbox(index, embed)`. The main database is simulated by `self.docs` (id → `(version, text)`) and `self.orders` (list of dicts).

- `save(i, text)`: version + 1 (starting with 1; it continues counting even after a deletion), and an order `{"id": i, "version": v, "op": "upsert", "tries": 0}`. `remove(i)`: delete the document (`KeyError` if it's missing), version + 1, order with `"op": "delete"`.
- `work(n)`: process up to n orders from the front of the list. Per id, only the **newest** order in the whole list matters: older ones are dropped, and don't count towards n. Return the number of successfully processed ones.
  - upsert: embed the current text, all upserts of this call together in **one** call of `embed(list of texts)` (none with an empty list). Then `index.upsert(i, version, vector)` individually.
  - delete: `index.delete(i, version)`.
  - If a call to the index raises an exception: the order goes to the **end** of the list with `tries` + 1. After 5 failed attempts, it's moved to `self.dead`. Other orders aren't affected. If `embed` raises an exception, all upserts of this call are treated as failed; deletes are carried out anyway.
- `lag()`: number of different ids with open orders.
- `repair()`: compares with `index.versions()` (dict id → version). For every document that's missing in the index or has another version there, and for every id in the index that no longer exists in the main database, a new order is created (sorted by id), unless there's already an open one. Return the number created. Entries for these ids in `self.dead` disappear.

@@starter
class Outbox:
    def __init__(self, index, embed):
        pass

    def save(self, i, text):
        pass

    def remove(self, i):
        pass

    def work(self, n):
        pass

    def lag(self):
        pass

    def repair(self):
        pass
@@check
class Index:
    def __init__(self): self.d, self.bad, self.log = {}, set(), []
    def upsert(self, i, v, x):
        self.log.append(("u", i, v))
        if i in self.bad: raise OSError("down")
        self.d[i] = (v, x)
    def delete(self, i, v):
        self.log.append(("d", i, v))
        if i in self.bad: raise OSError("down")
        self.d.pop(i, None)
    def versions(self): return {i: v for i, (v, _) in self.d.items()}
E = []; down = [False]
def embed(ts):
    assert ts; E.append(list(ts))
    if down[0]: raise TimeoutError()
    return [[len(t)] for t in ts]
ix = Index(); o = Outbox(ix, embed); o.save("a", "x"); o.save("b", "yy"); o.save("a", "xxx"); assert o.docs == {"a": (2, "xxx"), "b": (1, "yy")} and len(o.orders) == 3 and o.orders[2] == {"id": "a", "version": 2, "op": "upsert", "tries": 0} and o.lag() == 2
assert o.work(1) == 1 and o.lag() == 1 and o.work(9) == 1 and o.orders == [] and ix.d == {"a": (2, [3]), "b": (1, [2])} and sum(map(len, E)) == 2 and o.work(5) == 0 and len(E) == 2
o.remove("a"); assert o.work(9) == 1 and ix.log[-1] == ("d", "a", 3) and "a" not in ix.d and "a" not in o.docs; o.save("a", "neu"); assert o.docs["a"] == (4, "neu") and len(E) == 2
try: o.remove("zz"); raise AssertionError("must raise KeyError")
except KeyError: pass
ix.bad = {"a"}; o.save("c", "c"); assert o.work(9) == 1 and o.orders == [{"id": "a", "version": 4, "op": "upsert", "tries": 1}] and "c" in ix.d; [o.work(9) for _ in range(3)]; assert o.lag() == 1 and o.dead == []; o.work(9); assert o.orders == [] and len(o.dead) == 1 and o.dead[0]["id"] == "a" and o.dead[0]["tries"] == 5
ix.bad = set(); ix.d["ghost"] = (7, [0]); ix.d["b"] = (0, [9]); o.save("c", "cc"); assert o.repair() == 3 and o.dead == [] and [x["id"] for x in o.orders] == ["c", "a", "b", "ghost"] and o.repair() == 0
down[0] = True; assert o.work(9) == 1 and "ghost" not in ix.d and o.lag() == 3 and all(x["tries"] == 1 for x in o.orders); down[0] = False; assert o.work(9) == 3 and ix.versions() == {i: v for i, (v, _) in o.docs.items()} and ix.d["c"] == (2, [2]) and o.repair() == 0
print("✓ Challenge 3 passed")
