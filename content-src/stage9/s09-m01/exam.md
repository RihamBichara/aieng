@@meta
id: s09-m01-exam
title: "Embeddings & Embedding Models Exam"

@@section intro
This exam checks whether you understand what embeddings can and can't do, work with dense and sparse vectors, choose an embedding model for good reasons, and embed large collections reliably.

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s09-m01-l01
What gives a single embedding its meaning?

@@options
- The size of its first number
+ Its position relative to other embeddings of the same model
- The sum of all its numbers
- The number of dimensions
@@explain
Single coordinates have no name. Only the neighbours can be interpreted.

@@quiz x2 type=scenario lesson=s09-m01-l01
A contract search is asked: "Which contracts can be cancelled within 14 days?" Results with 40 days are at the top. What's the right repair?

@@options
- Write 14 as "fourteen"
- Increase the number of dimensions
- Ask the question twice
+ Extract the notice period into a field, and filter by it
@@explain
Embeddings hardly distinguish numbers in the same sentence pattern. A field does so exactly.

@@quiz x3 type=predict lesson=s09-m01-l01
```python
import numpy as np
group = np.array([[1.0, 0.0], [0.0, 1.0]])
c = group.mean(axis=0)
print(round(float(np.linalg.norm(c)), 2))
```
How long is the mean of these two unit vectors?

@@options
+ `0.71`
- `1.0`
- `0.5`
- `1.41`
@@explain
The mean is (0.5, 0.5). That's why centroids are brought back to length 1.

@@quiz x4 type=mc lesson=s09-m01-l01
A nearest-centroid classifier gets a text about a topic that isn't among its classes. What does it do without further measures?

@@options
- It reports an error
- It returns no class
+ It names the nearest class anyway
- It creates a new class
@@explain
There's always a nearest one. A minimum score and a minimum lead give it the option to say "unsure".

@@quiz x5 type=predict lesson=s09-m01-l02
```python
a, b = {1: 2.0, 5: 3.0}, {5: 2.0, 8: 4.0, 1: 1.0}
print(sum(v * b.get(i, 0) for i, v in a.items()))
```

@@options
- `6.0`
- `14.0`
+ `8.0`
- `5.0`
@@explain
Shared dimensions: 1 (2 · 1) and 5 (3 · 2).

@@quiz x6 type=mc lesson=s09-m01-l02
Why can BM25 be stored as a sparse vector in a vector database?

@@options
- Because BM25 needs a neural network
+ Because its score is a sum over shared words, i.e. a dot product
- Because all its values are 0 or 1
- Because it ignores the document length
@@explain
Put the word weight of the document into the document vector, and a 1 per word into the query vector.

@@quiz x7 type=scenario lesson=s09-m01-l02
You must be able to explain to an auditor why a document was found. Which search fits best?

@@options
- Dense vectors with more dimensions
- Dense vectors without normalisation
- A random selection
+ Sparse vectors, because each contribution belongs to a word
@@explain
"cancel: 2.1, annual: 1.4" is an explanation. Dimension 217 isn't.

@@quiz x8 type=mc lesson=s09-m01-l02
What does an entry in a posting list contain?

@@options
+ A document and the weight of the word in it
- A word and its translation
- A query and its result
- A dense vector
@@explain
For each word, the list says which documents contain it, and how strongly.

@@quiz x9 type=debug lesson=s09-m01-l03
Documents were embedded with `input_type="query"` and queries with `input_type="document"`. What's the effect?

@@options
- The interface reports an error
- The search is twice as slow
- The vectors have the wrong length
+ The search works, but worse than it could
@@explain
Swapped roles are a silent mistake. A test with a known question and answer would detect it.

@@quiz x10 type=mc lesson=s09-m01-l03
Why are hard negatives better training material than random ones?

@@options
- They're shorter
+ Random ones are already far away, so there's hardly anything left to learn from them
- They're always correct answers
- They need no query
@@explain
The loss for easy negatives is almost zero.

@@quiz x11 type=predict lesson=s09-m01-l03
```python
import numpy as np
S = np.array([[0.5, 0.9], [0.4, 0.1], [0.2, 0.7]])
print(round(float(S.max(axis=1).sum()), 1))
```
Rows are query tokens, columns are document tokens. What's the MaxSim score?

@@options
- `1.4`
- `2.8`
+ `2.0`
- `0.9`
@@explain
0.9 + 0.4 + 0.7. Every query token contributes its best partner.

@@quiz x12 type=scenario lesson=s09-m01-l03
In a manual with 60 pages, only content from the first pages is ever found. The model has a limit of 8,192 tokens. What's likely?

@@options
+ The manual was embedded as one text, and everything after the limit was cut off
- The last pages contain no words
- The search returns results alphabetically
- The query prefix is too long
@@explain
Split long texts, and count the tokens before embedding.

@@quiz x13 type=mc lesson=s09-m01-l03
What's the great advantage of a bi-encoder for searching millions of documents?

@@options
- It sees the query and the document together
- It needs no training
- It returns explanations
+ Document vectors can be computed in advance
@@explain
At query time, only the short query goes through the model.

@@quiz x14 type=mc lesson=s09-m01-l04
Which requirement do you check **before** comparing quality?

@@options
- Whether the model has rank 1
+ Whether the texts are allowed to leave your network
- Whether the name is well known
- Whether the logo fits
@@explain
Hard requirements exclude candidates, regardless of their quality.

@@quiz x15 type=predict lesson=s09-m01-l04
```python
million = 1_000_000
print(10 * million * 768 * 4 / 1e9)
```
Memory in GB for 10 million float32 vectors with 768 dimensions:

@@options
- `7.68`
- `3.072`
+ `30.72`
- `307.2`
@@explain
10 million · 768 · 4 bytes, without index and texts.

@@quiz x16 type=scenario lesson=s09-m01-l04
Model B has 2 points more recall than A in 60 questions. The 95% interval for the difference is −4 to +8. B costs three times as much. What do you do?

@@options
- Choose B, because 2 is greater than 0
- Never use A, because it's worse
- Average the vectors of A and B
+ Choose A, or collect more questions before you pay three times as much
@@explain
The data don't show that B is better. And averaging vectors of two models is meaningless.

@@quiz x17 type=debug lesson=s09-m01-l04
A language model wrote the test questions from the documents: "What does section 4.2 'Return of shoes' say?" All candidates reach 99%. What's the problem?

@@options
+ The questions repeat the wording of the documents, unlike real users
- There are too many documents
- 99% is a calculation error
- Language models can't write questions
@@explain
Use real searches, or have questions rephrased in the language of users.

@@quiz x18 type=mc lesson=s09-m01-l05
The access right of a page changes, but not its text. What has to happen?

@@options
- Embed the page again
- Nothing, the text is the same
+ Update the metadata, and keep the vector
- Rebuild the whole index
@@explain
Hash and metadata are separate. If you only look at the text hash, you miss the changed right.

@@quiz x19 type=predict lesson=s09-m01-l05
```python
texts = ["a", "b", "a", "c", "b"]
cache = {"c": 1}
print([t for t in dict.fromkeys(texts) if t not in cache])
```
Which texts are sent to the model?

@@options
- `['a', 'b', 'a', 'b']`
+ `['a', 'b']`
- `['a', 'b', 'c']`
- `['c']`
@@explain
Each new text once, in the order of first appearance.

@@quiz x20 type=scenario lesson=s09-m01-l05
During a change of model, someone suggests replacing the vectors in the live index one after the other. Why is that a bad idea?

@@options
- It needs too much memory
- It's too fast
- Vectors can't be overwritten
+ For days, vectors of two unrelated spaces are searched together
@@explain
Fill a second index, and switch when it's complete.

@@quiz x21 type=mc lesson=s09-m01-l05
How do you make sure that an interrupted import doesn't start again from the beginning?

@@options
+ Store each finished batch immediately, and send only what's missing on the next start
- Put everything into one large request
- Do without error handling
- Embed at night
@@explain
The cache is also the progress record.

@@exercise c1 level=challenge lesson=s09-m01-l02 title="Smaller sparse vectors with a guarantee"
Many entries of a sparse vector are so small that they hardly change a score. You want to remove them, but with a guarantee. All weights are positive.

Write `prune(docs, q_max, eps)`:

- `docs`: dict id → sparse dict (dimension → weight). `q_max`: dict dimension → highest weight that a query can have there. Dimensions that aren't in `q_max` never occur in queries: such entries are always removed.
- For each document, remove **as many entries as possible**, so that for every allowed query, the score drops by at most `eps`. The greatest possible loss of an entry is weight · q_max[dimension]. (Compare with a tolerance of 1e-9. With equal losses, remove the entry with the smaller dimension first.)
- Return `(new, report)`: `new` has the same ids (documents can be empty; dimensions in ascending order), and `report` is a dict with `kept` and `removed` (numbers of entries) and `worst` (the largest actual possible loss of a document, 0.0 without documents).

Then write `safe_top(q, new, eps, k)`: a set of ids that's **guaranteed to contain** the true k best documents (by the original scores, if equal by smaller id), given only the pruned vectors. The original score lies between the pruned score s and s + eps. Return the smallest set that this information allows: all documents with s + eps ≥ (k-th highest s) (tolerance 1e-9). With fewer than k documents: all of them.

@@starter
def prune(docs, q_max, eps):
    pass


def safe_top(q, new, eps, k):
    pass
@@check
import random
D = {"a": {3: 1.0, 1: .1, 2: .2, 9: 5.0}, "b": {1: .3}, "c": {}}; Q = {1: 1.0, 2: 1.0, 3: 2.0}
new, r = prune(D, Q, .3); assert new == {"a": {3: 1.0}, "b": {}, "c": {}} and r["kept"] == 1 and r["removed"] == 4 and abs(r["worst"] - .3) < 1e-9, (new, r)
new, r = prune(D, Q, .29); assert new == {"a": {2: .2, 3: 1.0}, "b": {1: .3}, "c": {}} and list(new["a"]) == [2, 3] and abs(r["worst"] - .1) < 1e-9 and 9 in D["a"]
assert prune({"x": {5: 1.0, 4: 1.0}}, {4: 1, 5: 1}, 1)[0] == {"x": {5: 1.0}} and prune({}, Q, 1) == ({}, {"kept": 0, "removed": 0, "worst": 0.0}) and prune({"x": {1: 2.0}}, Q, 0)[0] == {"x": {1: 2.0}}
assert safe_top({1: 1}, {"a": {1: 3.0}, "b": {1: 2.0}, "c": {1: 1.4}, "d": {}}, .5, 2) == {"a", "b"} and safe_top({1: 1}, {"a": {1: 3.0}, "b": {1: 2.0}, "c": {1: 1.5}, "d": {}}, .5, 2) == {"a", "b", "c"} and safe_top({1: 1}, {"a": {}}, 0, 3) == {"a"}
R = random.Random(3); dot = lambda q, d: sum(x * d.get(i, 0) for i, x in q.items())
for _ in range(80):
    D = {i: {j: R.random() ** 3 for j in R.sample(range(25), 10)} for i in range(40)}; Q = {j: R.uniform(.5, 2) for j in range(22)}; new, r = prune(D, Q, .25)
    q = {j: Q[j] * R.random() for j in R.sample(range(22), 5)}; assert all(-1e-9 <= dot(q, D[i]) - dot(q, new[i]) <= .25 + 1e-9 for i in D) and r["removed"] > 0
    true = sorted(D, key=lambda i: (-dot(q, D[i]), i))[:4]; got = safe_top(q, new, .25, 4); assert set(true) <= got
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s09-m01-l05 title="A plan for the nightly synchronisation"
Before the nightly job begins, you want to see what it will do and cost. Write `sync_plan(source, index, space)`:

- `source`: dict id → `{"hash", "meta", "tokens"}`. `index`: dict id → `{"hash", "meta", "space"}` (the state of the stored entries). `space` is the name of the present embedding space. Vectors of other spaces are unusable.
- Return a dict with these keys:
  - `embed`: sorted list of ids that must be embedded. Each hash is embedded **only once**: if several documents need the same hash, the one with the smallest id is embedded.
  - `copy`: dict id → id of the source of the vector, for documents without a usable vector of their own whose hash exists **in the present index** in the right space under another id (take the smallest such id, **also if that entry will be deleted or replaced afterwards**), or otherwise is embedded in this run under another id. The first has priority over embedding.
  - `meta`: sorted list of ids whose vector stays, but whose metadata differ.
  - `delete`: sorted list of ids that are in the index but not in the source.
  - `tokens`: sum of the tokens of the documents in `embed`.
  - `unchanged`: the number of all others in the source.
- An entry of the index with the right space and the same hash as the source has a usable vector of its own.
- **Safety catch:** if more than half of the entries of a non-empty index would be deleted, raise `ValueError`. (That's usually an error when reading the source.)

Then write `order(plan)`: a list of steps `("copy", id, from)`, `("embed", id)`, `("meta", id)`, `("delete", id)` in an order in which **no vector needed for a copy is overwritten or deleted before it has been copied**. Copies must read the state from **before** the run, if the source is in the index in that role. A special case remains: two documents that have exchanged their texts. To make that possible, all copies from the old index are combined into **one** first step `("copy_all", {id: from})` (only if there are any). It reads all sources before it writes. Then: all `embed` (sorted), the remaining copies `("copy", id, from)` (sorted by id), `meta` (sorted), `delete` (sorted). For this, `plan` may contain an additional key `from_old` (set of the ids in `copy` whose source is in the old index).

@@starter
def sync_plan(source, index, space):
    pass


def order(plan):
    pass
@@check
S = lambda h, m=0, t=10: {"hash": h, "meta": m, "tokens": t}; I = lambda h, m=0, s="v2": {"hash": h, "meta": m, "space": s}
src = {"a": S("A"), "b": S("B", 1), "c": S("C2", 0, 7), "d": S("D"), "e": S("N", 0, 5), "f": S("N", 0, 5), "g": S("G"), "h": S("X")}
idx = {"a": I("A"), "b": I("B", 0), "c": I("C"), "d": I("D", 0, "v1"), "z": I("X"), "y": I("Y")}
p = sync_plan(src, idx, "v2"); assert p["embed"] == ["c", "d", "e", "g"] and p["copy"] == {"f": "e", "h": "z"} and p["meta"] == ["b"] and p["delete"] == ["y", "z"] and p["tokens"] == 32 and p["unchanged"] == 1, p
assert order(p) == [("copy_all", {"h": "z"}), ("embed", "c"), ("embed", "d"), ("embed", "e"), ("embed", "g"), ("copy", "f", "e"), ("meta", "b"), ("delete", "y"), ("delete", "z")], order(p)
p = sync_plan({"1": S("Q"), "2": S("P")}, {"1": I("P"), "2": I("Q")}, "v2"); assert p["copy"] == {"1": "2", "2": "1"} and p["embed"] == [] and order(p) == [("copy_all", {"1": "2", "2": "1"})]
p = sync_plan({"1": S("P"), "2": S("P")}, {"1": I("P", 0, "v1"), "2": I("P", 0, "v1")}, "v2"); assert p["embed"] == ["1"] and p["copy"] == {"2": "1"} and order(p) == [("embed", "1"), ("copy", "2", "1")]
assert sync_plan({"a": S("A")}, {"a": I("A"), "b": I("B")}, "v2")["delete"] == ["b"] and sync_plan({}, {}, "v")["unchanged"] == 0 and order(sync_plan({}, {}, "v")) == []
for s2, i2 in (({}, {"a": I("A")}), ({"a": S("A")}, {"a": I("A"), "b": I("B"), "c": I("C")})):
    try: sync_plan(s2, i2, "v2"); raise AssertionError("must raise ValueError")
    except ValueError: pass
import random; R = random.Random(2)
for _ in range(300):
    src = {i: S(R.choice("ABCDEFG"), R.randint(0, 1)) for i in "123456" if R.random() < .8}; idx = {i: I(R.choice("ABCDEFG"), R.randint(0, 1), R.choice(["v1", "v2", "v2"])) for i in "123456" if R.random() < .8}
    try: p = sync_plan(src, idx, "v2")
    except ValueError: assert 2 * len(set(idx) - set(src)) > len(idx); continue
    vec = {i: (e["space"], e["hash"]) for i, e in idx.items()}; paid = []
    for step in order(p):
        if step[0] == "copy_all": vec.update({i: vec[f] for i, f in step[1].items()})
        elif step[0] == "copy": vec[step[1]] = vec[step[2]]
        elif step[0] == "embed": vec[step[1]] = ("v2", src[step[1]]["hash"]); paid.append(src[step[1]]["hash"])
        elif step[0] == "delete": del vec[step[1]]
    assert vec == {i: ("v2", d["hash"]) for i, d in src.items()}, (src, idx, p); old = {e["hash"] for e in idx.values() if e["space"] == "v2"}; assert sorted(paid) == sorted({d["hash"] for d in src.values()} - old)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s09-m01-l03 title="Fewer vectors per document"
Late interaction needs one vector per token. Often, many tokens say nearly the same, and can be merged. Write `pool_tokens(T, keep)`:

- `T` (n, d) are token vectors with length > 0, not normalised. Bring each one to length 1. In the beginning, each token is a group of its own.
- As long as there are more than `keep` groups (`keep` ≥ 1): merge the two groups whose **centres** have the highest cosine similarity. The centre of a group is the mean of the normalised vectors of all its tokens. If several pairs are equal (up to 1e-9), take the pair with the smallest first group, then the smallest second one. Groups are ordered by their smallest token.
- Return `(V, groups)`: `groups` is a list of sorted token lists, ordered by their smallest token, and `V` contains the matching centres with length 1.

Then write `loss_of(q, T, keep)`: how much does the MaxSim score of the query token vectors `q` (m, d) change if the document is stored with `keep` vectors? Return `(score with all tokens, score with pooled ones)`; use cosine similarity.

@@starter
import numpy as np

def pool_tokens(T, keep):
    pass


def loss_of(q, T, keep):
    pass
@@check
import numpy as np
r = lambda *deg: np.array([[np.cos(np.radians(d)), np.sin(np.radians(d))] for d in deg])
V, g = pool_tokens(r(0, 90, 10, 100, 200) * np.array([[1], [5], [2], [9], [3]]), 3); assert g == [[0, 2], [1, 3], [4]] and np.allclose(V, r(5, 95, 200)), (g, V)
V, g = pool_tokens(r(0, 20, 45, 50), 2); assert g == [[0, 1], [2, 3]] and pool_tokens(r(0, 20, 45, 50), 1)[1] == [[0, 1, 2, 3]] and pool_tokens(r(0, 20), 5)[1] == [[0], [1]]
V, g = pool_tokens(r(0, 0, 0, 30, 50), 2); assert g == [[0, 1, 2], [3, 4]] and np.allclose(V, r(0, 40)); V, g = pool_tokens(r(0, 0, 0, 30), 1); m = (3 * r(0)[0] + r(30)[0]); assert np.allclose(V[0], m / np.linalg.norm(m))
assert pool_tokens(r(0, 90, 180, 270), 3)[1] == [[0, 1], [2], [3]]
a, b = loss_of(r(5, 100) * 7, r(0, 10, 100), 2); assert abs(a - (np.cos(np.radians(5)) + 1)) < 1e-9 and abs(b - 2) < 1e-9; a, b = loss_of(r(0), r(0, 10, 100), 3); assert abs(a - 1) < 1e-9 and abs(b - 1) < 1e-9
rng = np.random.default_rng(0); C = rng.normal(size=(6, 24)); y = np.r_[np.arange(6), rng.integers(0, 6, 34)]; T = C[y] + .1 * rng.normal(size=(40, 24)); V, g = pool_tokens(T, 6)
assert V.shape == (6, 24) and all(len({y[i] for i in x}) == 1 for x in g) and [x[0] for x in g] == sorted(x[0] for x in g); a, b = loss_of(rng.normal(size=(5, 24)), T, 6); assert abs(a - b) < .15 * abs(a), (a, b)
print("✓ Challenge 3 passed")
