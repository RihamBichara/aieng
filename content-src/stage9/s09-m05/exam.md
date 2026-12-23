@@meta
id: s09-m05-exam
title: "Filtering & Hybrid Search Exam"

@@section intro
This exam checks whether you can choose a filtering strategy, enforce access rights in the search, and combine word search and vector search in a measurable way.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s09-m05-l01
What's the typical problem with post-filtering?

@@options
- The filter changes the vectors
- The results are sorted in the wrong order
+ Too few of the candidates fulfil the filter, so fewer than k results are left
- It only works with numbers
@@explain
The stricter the filter, the more candidates you need.

@@quiz x2 type=predict lesson=s09-m05-l01
```python
matching, total, k = 2_000, 1_000_000, 10
print(round(k / (matching / total)))
```
Candidates needed on average with post-filtering:

@@options
- `500`
+ `5000`
- `2000`
- `50`
@@explain
The share is 0.2%. Comparing all 2,000 matching ones exactly would be cheaper.

@@quiz x3 type=scenario lesson=s09-m05-l01
A filter matches 30 of 5 million documents. Which way is best?

@@options
- Search the graph with ef = 30
- Fetch the 30 nearest, and then filter
- Rebuild the index without the others
+ Determine the 30 first, and compare all of them exactly
@@explain
30 comparisons and 100% recall.

@@quiz x4 type=debug lesson=s09-m05-l01
A graph search of your own only follows edges to points that fulfil the filter. With a filter of 8%, it often finds nothing. What's going on?

@@options
+ The matching points are hardly connected with each other, so the paths break off
- 8% is above the permitted limit
- The distances are calculated incorrectly
- The filter must be sorted
@@explain
Walk over points that don't match, look two steps ahead, or add edges.

@@quiz x5 type=mc lesson=s09-m05-l01
What's the right reference for the recall of a filtered search?

@@options
- Exact search without a filter
+ Exact search among the documents that fulfil the filter
- The result of yesterday
- The number of all documents
@@explain
Only those can be right answers at all.

@@quiz x6 type=scenario lesson=s09-m05-l02
A new colleague joins the group `legal`. Rights are stored as groups with each chunk. What has to be done in the vector database?

@@options
- Embed all legal documents again
- Update the metadata of all legal documents
- Create a new collection for the colleague
+ Nothing: the new membership takes effect with the next question
@@explain
The server looks up the groups at query time. That's the advantage over lists of persons.

@@quiz x7 type=predict lesson=s09-m05-l02
```python
docs = {"a": ["hr"], "b": [], "c": ["all"], "d": ["it", "hr"]}
groups = {"all", "it"}
print([d for d, allowed in docs.items() if groups & set(allowed)])
```

@@options
+ `['c', 'd']`
- `['a', 'c', 'd']`
- `['b', 'c', 'd']`
- `['c']`
@@explain
An empty list means: nobody. d has `it` in common with the user.

@@quiz x8 type=debug lesson=s09-m05-l02
The API takes `{"question": "...", "tenant": "acme"}` from the browser, and puts `tenant` into the filter. A tester gets data from another company. What has to change?

@@options
- The filter must be in lower case
- The question must be checked for company names
+ The tenant must be determined on the server from the login, not from the request
- The browser must encrypt the field
@@explain
Everything that comes from the browser can be changed by the user.

@@quiz x9 type=mc lesson=s09-m05-l02
Why is a second check in the main database useful for sensitive data?

@@options
- Because vector databases have no filters
- Because it makes the search faster
- To calculate the similarity twice
+ The rights in the index are a copy, and may be out of date for a while
@@explain
If someone loses access, it should take effect immediately.

@@quiz x10 type=scenario lesson=s09-m05-l02
Metadata contain "en", "EN", "English" and "eng" for the language. How do you prevent this in future?

@@options
+ A fixed list of permitted values, checked when writing
- A longer prompt
- An additional embedding of the language
- A filter with a similarity search over the names of the languages
@@explain
Whatever gets in uncontrolled has to be cleaned up later at great expense.

@@quiz x11 type=predict lesson=s09-m05-l03
```python
score = lambda ranks, k: sum(1 / (k + r) for r in ranks)
print(score([1], 60) < score([5, 5], 60), score([1], 1) < score([5, 5], 1))
```

@@options
- `True True`
+ `True False`
- `False False`
- `False True`
@@explain
With k = 60: 0.016 against 0.031. With k = 1: 0.5 against 0.33.

@@quiz x12 type=mc lesson=s09-m05-l03
Which question is a pure vector search most likely to fail on?

@@options
- "How can I return something?"
- "My screen stays black"
+ "Status of order 2024-118-B"
- "Do you have something against headaches?"
@@explain
An exact string is hardly represented in the vector. Word search finds it at once.

@@quiz x13 type=debug lesson=s09-m05-l03
A hybrid search adds the BM25 score and the cosine similarity directly. The vectors seem to have no influence. Why?

@@options
+ BM25 scores are far larger than values between 0 and 1, so they decide alone
- Cosine similarities are always negative
- BM25 only returns whole numbers
- Addition isn't permitted for scores
@@explain
Fuse ranks, or bring both to a common scale first.

@@quiz x14 type=scenario lesson=s09-m05-l03
Both partial searches return only 10 hits each, and 10 are shown. Experts say good documents are often missing. What do you change first?

@@options
- Show only 5 hits
- Set k in RRF to 0
- Remove one of the two searches
+ Get more from each search, e.g. 100, and only cut after the fusion
@@explain
A document at 12th place in both lists would otherwise never have a chance.

@@quiz x15 type=mc lesson=s09-m05-l03
A document appears only in the result list of the word search. What does it get from the vector search in RRF?

@@options
- The average of all contributions
+ No contribution
- A negative contribution
- The contribution of the last rank
@@explain
Missing isn't punished, but it isn't rewarded either.

@@quiz x16 type=predict lesson=s09-m05-l04
```python
s = [30.0, 12.0, 11.0, 10.0]
lo, hi = min(s), max(s)
print([round((x - lo) / (hi - lo), 2) for x in s])
```

@@options
- `[1.0, 0.4, 0.37, 0.33]`
- `[1.0, 0.75, 0.5, 0.25]`
+ `[1.0, 0.1, 0.05, 0.0]`
- `[1.0, 0.9, 0.95, 0.0]`
@@explain
One outlier pushes the rest towards 0. That can be right (clear winner) or harmful.

@@quiz x17 type=mc lesson=s09-m05-l04
What does alpha = 0 mean in Weaviate's hybrid search?

@@options
- Only the vector search counts
+ Only the word search counts
- Both count equally
- The search is switched off
@@explain
Alpha is the weight of the vectors.

@@quiz x18 type=debug lesson=s09-m05-l04
After the fusion with min-max, exactly the worst vector hits are at the top. The vector search returns `distance`. What was forgotten?

@@options
- Sorting the word list
- Normalising the questions
- Setting alpha to 0.5
+ Turning the distances round, since small is good there
@@explain
Use the negative distance as the score, for example.

@@quiz x19 type=scenario lesson=s09-m05-l04
Alpha was tuned on 80 questions. For the report, you give the quality on the same 80 questions. What does a careful colleague say?

@@options
- 80 questions are too many
- Alpha mustn't be tuned
+ The value is too optimistic: use cross-validation or fresh questions
- The report needs three decimal places
@@explain
The choice has adapted to these questions, including their noise.

@@quiz x20 type=mc lesson=s09-m05-l04
When is it reasonable to stay with pure vector search?

@@options
+ If the hybrid variant shows no certain gain on your own questions
- Never, hybrid is always better
- If the documents contain words
- If BM25 is free of charge
@@explain
Every additional part costs operation and time. It has to earn its place.

@@quiz x21 type=predict lesson=s09-m05-l04
```python
diff = [0.10, -0.05, 0.00, 0.20, -0.10, 0.00]
print(round(sum(diff) / len(diff), 3), sum(d > 0 for d in diff), sum(d < 0 for d in diff))
```
Mean difference between hybrid and vectors, and number of better and worse questions:

@@options
- `0.15 2 2`
- `0.025 4 2`
- `0.075 2 4`
+ `0.025 2 2`
@@explain
The mean is positive, but as many questions got worse as better. That's no proof with 6 questions.

@@exercise c1 level=challenge lesson=s09-m05-l01 title="Filters as sets, costs as a plan"
Write a class `Filters(points)`. `points` is a list of dicts (payloads; values are texts, numbers, or lists of texts).

`ids(expr)` returns the **set** of positions that fulfil an expression. Expressions are nested tuples:

- `("eq", field, value)`: value equal, or contained in a list. `("in", field, [values])`: at least one of them.
- `("range", field, lo, hi)`: lo ≤ value < hi, `None` = open. Only numbers. Calculate with a **sorted index** (`bisect`), not by going through all points; build it once per field.
- `("and", e1, e2, …)`, `("or", e1, …)`, `("not", e)`. An `and` without parts means all, an `or` without parts means none.
- `self.looked` counts how often the payload of a point was read. After the constructor or the first use of a field, repeated queries may no longer read any payloads.

`plan(expr, k, ef, m)` returns `(way, cost)`, the cheapest one with its expected number of distance calculations. s = share of matching points, n = number of points, c = number of matching ones:

- `"exact"`: cost c.
- `"post"`: ⌈k / s⌉ · 1.5 candidates, each costs m / 2 calculations. Only possible if ⌈k / s⌉ · 1.5 ≤ n.
- `"graph"`: ef · m · (1 + (1 − s)). Only possible if s · m ≥ 2, otherwise the graph breaks up.
- If equal: in the order named. If nothing matches: `("exact", 0)`.

@@starter
import bisect
import math

class Filters:
    def __init__(self, points):
        pass

    def ids(self, expr):
        pass

    def plan(self, expr, k, ef, m):
        pass
@@check
import random
P = [{"lang": "en", "year": 2024, "tags": ["a", "b"]}, {"lang": "de", "year": 2026, "tags": []}, {"lang": "en", "year": 2026.5}, {"year": "2026", "tags": ["b"]}]; f = Filters(P)
assert f.ids(("eq", "lang", "en")) == {0, 2} and f.ids(("eq", "tags", "b")) == {0, 3} and f.ids(("in", "tags", ["a", "z"])) == {0} and f.ids(("range", "year", 2024, 2026)) == {0} and f.ids(("range", "year", 2025, None)) == {1, 2} and f.ids(("range", "year", None, None)) == {0, 1, 2} and f.ids(("eq", "none", 1)) == set()
assert f.ids(("not", ("eq", "lang", "en"))) == {1, 3} and f.ids(("and",)) == {0, 1, 2, 3} and f.ids(("or",)) == set() and f.ids(("and", ("eq", "lang", "en"), ("not", ("range", "year", 2026, None)))) == {0} and f.ids(("or", ("eq", "lang", "de"), ("eq", "tags", "a"))) == {0, 1}
r = random.Random(0); n = 6000; P = [{"c": r.choice("abcd"), "x": r.randrange(1000), "t": r.sample("pqrst", r.randrange(4))} for _ in range(n)]; f = Filters(P); E = ("and", ("or", ("eq", "c", "a"), ("in", "t", ["p", "q"])), ("range", "x", 100, 400), ("not", ("eq", "t", "s")))
want = {i for i, p in enumerate(P) if (p["c"] == "a" or set(p["t"]) & {"p", "q"}) and 100 <= p["x"] < 400 and "s" not in p["t"]}; assert f.ids(E) == want; seen = f.looked; got = f.ids(E); got.clear(); assert f.ids(E) == want and f.ids(("range", "x", 5, 6)) == {i for i, p in enumerate(P) if p["x"] == 5} and f.looked == seen <= 3 * n; f.ids(("eq", "c", "a")).clear(); assert len(f.ids(("eq", "c", "a"))) == sum(p["c"] == "a" for p in P)
X = lambda hi: ("range", "x", None, hi); share = lambda hi: sum(p["x"] < hi for p in P) / n
assert f.plan(X(1), 10, 64, 16) == ("exact", sum(p["x"] < 1 for p in P)) and f.plan(X(0), 10, 64, 16) == ("exact", 0); w, c = f.plan(X(900), 10, 64, 16); assert w == "post" and c == math.ceil(10 / share(900)) * 1.5 * 8
w, c = f.plan(X(500), 200, 64, 16); assert w == "graph" and abs(c - 1024 * (2 - share(500))) < 1e-9 and f.plan(X(110), 100, 20, 16)[0] == "exact"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m05-l02 title="Inherited rights"
Documents are in folders, and folders in folders. Rights are inherited: a change to **one** folder can concern thousands of chunks. Calculate the right metadata, and only update what really changes.

`nodes` is a dict name → `{"parent": name or None, "allow": [groups] or None, "deny": [groups]}`. `"deny"` may be missing. Rules for the effective groups of a node:

- Begin with the effective groups of the parent (without a parent: empty).
- If `allow` isn't `None`, it **replaces** the inherited ones (an empty list means: nobody).
- Afterwards, remove the groups in `deny`. Denied groups are denied for the **entire subtree**, even if a node further down allows them again.

Write a class `Rights(nodes, chunks, index)`. `chunks` is a dict chunk id → name of the node. `index.set(ids, allowed)` writes the sorted list `allowed` to several chunks.

- `effective(name)`: sorted list. Unknown name: `KeyError`. A cycle in the parents: `ValueError`.
- `sync()`: calculates the groups of all chunks, and calls `index.set` only for chunks whose value has changed since the last `sync` (at first: all). One call per different list of groups, ids sorted, calls in the order of the lists. **Order for safety:** first all calls that take rights away from at least one chunk, then the others. For a chunk that's new, the old value counts as an empty list. Return the number of chunks updated.
- If `index.set` raises an exception, it's passed on. Chunks that were written successfully before count as done, all others stay open.
- `move(name, parent)`: change the parent. If that creates a cycle: `ValueError`, and nothing changes.

@@starter
class Rights:
    def __init__(self, nodes, chunks, index):
        pass

    def effective(self, name):
        pass

    def sync(self):
        pass

    def move(self, name, parent):
        pass
@@check
class Index:
    def __init__(self): self.d, self.calls, self.fail = {}, [], None
    def set(self, ids, a):
        if self.fail is not None and len(self.calls) >= self.fail: raise OSError("down")
        assert ids == sorted(ids) and a == sorted(a); self.calls.append((list(ids), list(a))); self.d.update((i, list(a)) for i in ids)
def bad(e, f, *a):
    try: f(*a)
    except e: return True
    return False
N = {"root": {"parent": None, "allow": ["staff", "all"]}, "hr": {"parent": "root", "allow": ["hr"], "deny": ["guest"]}, "pay": {"parent": "hr", "allow": None, "deny": []}, "open": {"parent": "hr", "allow": ["all", "guest"]}, "it": {"parent": "root", "allow": None, "deny": ["all"]}, "none": {"parent": "root", "allow": []}, "alone": {"parent": None, "allow": None}}
C = {"r1": "root", "h1": "hr", "p1": "pay", "p2": "pay", "o1": "open", "i1": "it", "n1": "none"}; ix = Index(); r = Rights(N, C, ix); assert [r.effective(n) for n in N] == [["all", "staff"], ["hr"], ["hr"], ["all"], ["staff"], [], []] and bad(KeyError, r.effective, "zz")
assert r.sync() == 7 and ix.d == {c: r.effective(n) for c, n in C.items()} and [a for _, a in ix.calls] == [[], ["all"], ["all", "staff"], ["hr"], ["staff"]] and ix.calls[3][0] == ["h1", "p1", "p2"]; ix.calls.clear(); assert r.sync() == 0 and not ix.calls
N["root"]["allow"] = ["staff", "all", "ext"]; N["hr"]["allow"] = ["boss"]; assert r.sync() == 5 and ix.calls == [(["h1", "p1", "p2"], ["boss"]), (["r1"], ["all", "ext", "staff"]), (["i1"], ["ext", "staff"])], ix.calls
ix.calls.clear(); r.move("pay", "it"); assert r.effective("pay") == ["ext", "staff"] and bad(ValueError, r.move, "root", "pay") and N["root"]["parent"] is None and bad(ValueError, r.move, "it", "it") and bad(KeyError, r.move, "it", "zz"); C["new"] = "open"; ix.fail = 1; assert bad(OSError, r.sync) and len(ix.calls) == 1 and ix.calls[0] == (["p1", "p2"], ["ext", "staff"]); ix.fail = None; assert r.sync() == 1 and ix.d["new"] == ["all"] and r.sync() == 0
N["x"] = {"parent": "y", "allow": None}; N["y"] = {"parent": "x", "allow": None}; assert bad(ValueError, r.effective, "x")
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m05-l03 title="From chunks to documents"
A hybrid search finds chunks, but users want documents, and the model wants the best passages without ten copies from the same document.

Write `documents(lists, chunks, n, per_doc=2, k=60, bonus=0.1)`:

- `lists` is a dict name → list of chunk ids (best first). `chunks` is a dict chunk id → `{"doc", "pos", "text"}`; ids that are missing there (just deleted) are skipped, but still use up their rank.
- Score of a chunk: RRF. **Duplicates:** if several chunks have the same text (compared in lower case with whitespace combined), only the best remains (if equal: smaller id). Scores aren't added up.
- Score of a document: its best chunk + `bonus` · sum of its other remaining chunks (all, not only those shown).
- The n best documents (if equal: smaller name). For each, a dict `{"doc", "score", "chunks"}`. `chunks` contains the ids of its at most `per_doc` best chunks (by score; if equal: smaller id), then arranged by `pos`.

Then write `context(result, chunks, budget)`: builds the context for the model within `budget` words. Go through the documents in **rounds**: first the best chunk of each document (by document rank), then the second-best of each, and so on. A chunk that no longer fits is skipped, smaller ones may still follow. Return the ids in the order: document rank, then `pos`. Since `result` only contains `chunks` sorted by `pos`, `documents` must provide a further key, `"order"`: the same ids, best first.

@@starter
def documents(lists, chunks, n, per_doc=2, k=60, bonus=0.1):
    pass


def context(result, chunks, budget):
    pass
@@check
C = {f"{d}{p}": {"doc": d, "pos": p, "text": t} for d, p, t in [("a", 0, "one two three"), ("a", 1, "four five"), ("a", 2, "six"), ("b", 0, "Seven  eight nine ten"), ("b", 1, "x y"), ("c", 0, "seven eight NINE ten"), ("d", 0, "z")]}
L = {"w": ["a2", "gone", "b0", "a0"], "m": ["b0", "c0", "a2", "a1", "d0"]}; r = documents(L, C, 5); s = lambda *q: sum(1 / (60 + i) for i in q)
assert [x["doc"] for x in r] == ["a", "b", "d"] and r[0]["order"] == ["a2", "a0"] and r[0]["chunks"] == ["a0", "a2"] and abs(r[0]["score"] - (s(1, 3) + .1 * (s(4) + s(4)))) < 1e-12 and abs(r[1]["score"] - s(3, 1)) < 1e-12 and r[2]["chunks"] == ["d0"]
assert [x["doc"] for x in documents(L, C, 2, bonus=0)] == ["a", "b"] and documents(L, C, 1, per_doc=9)[0]["chunks"] == ["a0", "a1", "a2"] and documents({}, C, 3) == [] and [x["doc"] for x in documents({"m": ["c0", "b0"]}, C, 9)] == ["c"]
assert documents({"p": ["c0"], "q": ["b0"]}, C, 9)[0]["doc"] == "b"
r = documents(L, C, 5, per_doc=3); assert context(r, C, 100) == ["a0", "a1", "a2", "b0", "d0"] and context(r, C, 6) == ["a2", "b0", "d0"] and context(r, C, 8) == ["a1", "a2", "b0", "d0"] and context(r, C, 3) == ["a2", "d0"], [context(r, C, b) for b in (3, 6, 8, 100)]
assert context(r, C, 9) == ["a0", "a2", "b0", "d0"] and context(r, C, 0) == [] and context([], C, 5) == []
print("✓ Challenge 3 passed")
