@@meta
id: s10-m02-exam
title: "Chunks & Storage Exam"

@@section intro
This exam checks whether you can cut documents sensibly, justify size and overlap with numbers, decide what gets embedded, and store chunks so that they can be replaced safely.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s10-m02-l01
What speaks for **small** chunks?

@@options
- The model gets more context
+ Their vectors represent one topic clearly, so they're found precisely
- They need less storage in total
- They contain the exception that follows
@@explain
What speaks against them is the missing context.

@@quiz x2 type=predict lesson=s10-m02-l01
```python
sizes, limit, chunks = [120, 200, 150, 300, 90], 350, [0]
for s in sizes:
    if chunks[-1] + s <= limit:
        chunks[-1] += s
    else:
        chunks.append(s)
print(chunks)
```

@@options
- `[120, 200, 150, 300, 90]`
- `[350, 350, 160]`
+ `[320, 150, 300, 90]`
- `[320, 450, 90]`
@@explain
120 + 200 = 320 fits. 150 + 300 and 300 + 90 don't.

@@quiz x3 type=debug lesson=s10-m02-l01
After cutting, all chunks together have 4% fewer characters than the document, and quotations at boundaries lack the full stop. What's a likely cause?

@@options
+ `split` removes the separator, and it isn't added again
- The document was compressed
- The embedding model shortens texts
- The database trims strings
@@explain
A test that the chunks completely cover the original finds this at once.

@@quiz x4 type=scenario lesson=s10-m02-l01
You compare chunk sizes of 150, 300 and 600 tokens. How do you keep the comparison fair?

@@options
- Top 5 in each case
- Different questions for each size
- Only compare the similarity scores
+ The same questions, and the same number of tokens in the prompt
@@explain
For example 16, 8 and 4 chunks with 2,400 tokens each.

@@quiz x5 type=mc lesson=s10-m02-l02
What's the special advantage of cutting along headings?

@@options
- All chunks have the same size
+ The boundaries come from the author, and each chunk gets a path that explains it
- No limits for the size are necessary
- It works with every kind of text
@@explain
Limits remain necessary: a section can be very long or very short.

@@quiz x6 type=predict lesson=s10-m02-l02
```python
open_ = [(1, "Pump"), (2, "Service"), (3, "Filter")]
level, title = 2, "Errors"
open_ = [(l, t) for l, t in open_ if l < level] + [(level, title)]
print([t for _, t in open_])
```

@@options
- `['Pump', 'Service', 'Errors']`
- `['Errors']`
- `['Pump', 'Service', 'Filter', 'Errors']`
+ `['Pump', 'Errors']`
@@explain
A heading of level 2 closes all open ones from level 2 on.

@@quiz x7 type=debug lesson=s10-m02-l02
Semantic chunking with "cut at the largest 10% of the distances" cuts a uniform text about a single topic into ten parts. Why?

@@options
- The sentences are too long
- The model doesn't know the topic
+ A percentile always finds positions, no matter how small the distances are
- Cosine similarity can't be used for sentences
@@explain
Demand a clear valley in addition, i.e. a minimum depth.

@@quiz x8 type=scenario lesson=s10-m02-l02
A law consists of numbered paragraphs that people search for ("Section 14 (2)"). How do you cut?

@@options
- 512 tokens with 20% overlap
- Semantically
- The whole law as one chunk
+ By paragraph, with the number and the title of the law in the path and in the text for the word search
@@explain
The numbers are what people search for and cite.

@@quiz x9 type=mc lesson=s10-m02-l03
What's the minimum overlap that guarantees that a passage with 25 tokens is whole in a chunk?

@@options
- 12 tokens
- 25% of the size
+ 24 tokens
- Half of the size
@@explain
O ≥ L − 1.

@@quiz x10 type=predict lesson=s10-m02-l03
```python
S = 500
print([round(S / (S - O), 2) for O in (0, 100, 250)])
```
Factor for the number of chunks:

@@options
- `[1.0, 1.2, 1.5]`
+ `[1.0, 1.25, 2.0]`
- `[0.0, 1.25, 2.0]`
- `[1.0, 1.25, 1.5]`
@@explain
Costs grow with 1 / (1 − share), not linearly.

@@quiz x11 type=debug lesson=s10-m02-l03
In the prompt, some sentences appear twice in a row in the same source. The code joins neighbouring hits with `a.text + b.text`. What's right?

@@options
- Remove every second sentence
- Set the overlap to 90%
- Sort the sentences alphabetically
+ Merge the positions, and cut the text from the original once
@@explain
Texts contain the overlap twice, positions don't.

@@quiz x12 type=scenario lesson=s10-m02-l03
The answers in your collection are often two pages long, and are cut apart. A colleague suggests 60% overlap. What's better?

@@options
+ Search with small chunks, and give the model the whole section around the hit
- 80% overlap
- Shorter questions
- No chunks at all
@@explain
Overlap protects short passages. For long ones, it becomes too expensive.

@@quiz x13 type=mc lesson=s10-m02-l04
Which information belongs in the metadata rather than in the embedding text?

@@options
- The heading above the section
- The question that the section answers
+ The access groups and the language
- The first sentence of the section
@@explain
You filter by these exactly. In the vector, they'd only be noise.

@@quiz x14 type=predict lesson=s10-m02-l04
```python
entries = [("a", .7), ("b", .9), ("a", .95), ("c", .2)]
best = {}
for c, s in entries:
    best[c] = max(s, best.get(c, 0))
print(sorted(best, key=best.get, reverse=True)[:2])
```

@@options
- `['b', 'a']`
+ `['a', 'b']`
- `['a', 'a']`
- `['b', 'c']`
@@explain
The best entry counts for each chunk: a has 0.95.

@@quiz x15 type=debug lesson=s10-m02-l04
After the title of a page changed, the search still finds it only under the old title. The cache for vectors uses the hash of the page text as its key. What's wrong?

@@options
- The cache is too small
- Titles can't be embedded
- The hash is calculated too slowly
+ The title is part of the search text, but not of the key
@@explain
The key must contain everything that goes into the vector, including the model.

@@quiz x16 type=scenario lesson=s10-m02-l04
Your articles are written in technical language, users ask in everyday language. The recall is low for these questions. Which experiment fits?

@@options
- Remove all headings
+ Have a model write possible user questions for each chunk, and embed them as additional entries
- Double the overlap
- Store the vectors as int8
@@explain
The entries then resemble the questions. Measure recall before and after.

@@quiz x17 type=mc lesson=s10-m02-l05
What's the right order when replacing a document?

@@options
+ Write the new version, switch the pointer, remove the old version
- Remove the old version, write the new one, switch the pointer
- Switch the pointer, write the new version, remove the old one
- Write the new version over the old one, chunk by chunk
@@explain
At every moment, exactly one complete version is visible.

@@quiz x18 type=predict lesson=s10-m02-l05
```python
old, new = ["A 1", "B 2", "C 3"], ["A 1", "B 5", "C 3", "D 4"]
print(len([t for t in new if t not in set(old)]))
```
How many chunks have to be embedded?

@@options
- `4`
- `1`
+ `2`
- `3`
@@explain
"B 5" and "D 4". The others take over their vector.

@@quiz x19 type=debug lesson=s10-m02-l05
Two runs of the ingestion overlap in time. Afterwards, a document is there twice with different chunk ids. Which design prevents this?

@@options
- Random ids with more digits
- A longer pause between runs
- Smaller documents
+ Ids from document, version and number, and one active version per document
@@explain
Then both runs write the same records, or only one version is visible.

@@quiz x20 type=scenario lesson=s10-m02-l05
An answer contains a strange sentence. Which stored fields help you most to find the cause?

@@options
- The vector and its length
+ Document, version, position, and the version of parser and cutter
- The number of hits
- The size of the database
@@explain
With them, you find the place in the original, and can repeat the processing.

@@quiz x21 type=mc lesson=s10-m02-l05
When may you reuse the vector of an unchanged chunk?

@@options
- Always
- If the document has the same title
- If the chunk is short
+ If the search text, the model and its settings are the same
@@explain
Vectors of different models don't fit together, even if the text is the same.

@@exercise c1 level=challenge lesson=s10-m02-l02 title="Cutting source code"
Write `code_chunks(source, limit)`, which cuts Python source code along its structure. Return a list of dicts `{"path", "start", "end"}` with line numbers (from 1, `end` inclusive).

Use `ast.parse`. A **unit** is a statement of a body, including decorators (first line of the decorators) and the comment lines directly above it (lines that begin with `#` after `strip()`, without an empty line in between, as long as they don't belong to the previous unit). It ends at `end_lineno`.

Rules for a body (list of statements) with a path, beginning with the module body and an empty path `[]`:

1. Definitions (`FunctionDef`, `AsyncFunctionDef`, `ClassDef`) are chunks of their own, with path + name, if they have at most `limit` lines (as a unit).
2. A class that's longer is divided: a chunk with path + class name for the **head**: from the beginning of the unit to the line before the first unit of its body that's a definition. Then the rules apply to the rest of the body from this first definition on, with path + class name. A class without any definition in its body stays whole, even if it's too long. A function always stays whole.
3. Other consecutive statements are packed together in order, with the path of the body, as long as the chunk from its first to its last line has at most `limit` lines. A definition in between ends the packing.

@@starter
import ast

def code_chunks(source, limit):
    pass
@@check
S = '''"""Doc."""
import os

X = 1
# about f
# more
@deco
def f(a):
    return a

Y = 2


class Big:
    """Head."""

    size = 3

    # first
    def one(self):
        return 1

    async def two(self):
        x = 1
        y = 2
        z = 3
        return x + y + z

    flag = True

    class Inner:
        a = 1


class Small:
    b = 2


Z = 3'''
F = lambda r: [(".".join(c["path"]), c["start"], c["end"]) for c in r]
r = F(code_chunks(S, 5)); assert r == [("", 1, 4), ("f", 5, 9), ("", 11, 11), ("Big", 14, 18), ("Big.one", 19, 21), ("Big.two", 23, 27), ("Big", 29, 29), ("Big.Inner", 31, 32), ("Small", 35, 36), ("", 39, 39)], r
r = F(code_chunks(S, 100)); assert r == [("", 1, 4), ("f", 5, 9), ("", 11, 11), ("Big", 14, 32), ("Small", 35, 36), ("", 39, 39)], r
r = F(code_chunks(S, 2)); assert r[:3] == [("", 1, 2), ("", 4, 4), ("f", 5, 9)] and ("Big.Inner", 31, 32) in r and ("Small", 35, 36) in r, r
assert code_chunks("", 5) == [] and F(code_chunks("a = 1  # x\n# note\nb = 2\n\n# alone\n\nc = 3", 3)) == [("", 1, 3), ("", 7, 7)] and F(code_chunks("class A:\n    x = 1\n    y = 2", 1)) == [("A", 1, 3)]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s10-m02-l01 title="A fair comparison of cutters"
Write `compare(texts, cases, cutters, search, budget)`, which compares cutters with the same number of words in the prompt.

- `texts`: dict doc → text. `cases`: list of dicts `{"question", "doc", "start", "end"}`: the evidence is the text section `start` to `end` (characters).
- `cutters`: dict name → function(text) → list of `(start, end)`. `search(question, chunks)` returns the positions of the chunks in the list `chunks` (list of texts), best first.
- For each cutter: collect the chunks of all documents (documents sorted by name, chunks in the order of the cutter). For each case, go through the hits, and take each chunk as long as the total number of words (`split()`) stays ≤ `budget`. The first one that doesn't fit **ends** the selection.
- **Evidence recall** of a case: share of the characters of the evidence that's covered by the chosen chunks (every character counts once at most). **Precision**: covered characters of the evidence / sum of the lengths of the chosen chunks (nothing chosen: 0.0).

Return a dict name → `{"recall", "precision", "whole", "chunks"}`: means over the cases rounded to 4 places, `whole` = share of the cases with complete evidence, `chunks` = number of chunks in total. A cutter whose chunks don't cover all non-whitespace characters of a document gets `{"error": doc}` instead (first document affected).

@@starter
def compare(texts, cases, cutters, search, budget):
    pass
@@check
T = {"b": "red fox runs. blue cat sleeps. the end", "a": "green owl sings loudly tonight"}
def search(q, chunks): return sorted(range(len(chunks)), key=lambda i: (-sum(w in chunks[i].split() for w in q.split()), i))
fix = lambda n: (lambda t: [(i, min(i + n, len(t))) for i in range(0, len(t), n)])
def sent(t):
    out, a = [], 0
    while a < len(t):
        b = t.find(". ", a); b = len(t) if b < 0 else b + 1; out.append((a, b)); a = b + 1
    return out
C = [{"question": "blue cat", "doc": "b", "start": 14, "end": 29}, {"question": "owl", "doc": "a", "start": 6, "end": 21}]
r = compare(T, C, {"sent": sent, "all": lambda t: [(0, len(t))], "over": lambda t: [(0, 20), (10, len(t))], "bad": lambda t: [(0, len(t) - 1)]}, search, 6)
assert r["sent"] == {"recall": 1.0, "precision": round((15 / 16 + 15 / 30) / 2, 4), "whole": 1.0, "chunks": 4}, r
assert r["bad"] == {"error": "a"} and r["all"] == {"recall": .5, "precision": .25, "whole": .5, "chunks": 2}, r
C1 = [{"question": "sings", "doc": "a", "start": 10, "end": 20}]; r = compare(T, C1, {"over": lambda t: [(0, 20), (10, len(t))]}, search, 8); assert r["over"] == {"recall": 1.0, "precision": round(10 / 40, 4), "whole": 1.0, "chunks": 4}, r
r = compare(T, C1, {"over": lambda t: [(0, 20), (10, len(t))]}, search, 1); assert r["over"] == {"recall": 0.0, "precision": 0.0, "whole": 0.0, "chunks": 4}
r = compare(T, [{"question": "sleeps.", "doc": "b", "start": 14, "end": 29}], {"f": fix(10)}, search, 3); assert r["f"]["recall"] == .6 and r["f"]["whole"] == 0 and r["f"]["precision"] == .9, r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s10-m02-l05 title="Cleaning up while people are reading"
A question takes several seconds: search, fetch texts, fetch neighbours, open citations. If the old version is deleted in the middle, the texts are missing. So readers **register**.

Write a class `Library(clock, grace=60)`. `clock()` returns the time in seconds.

- `publish(doc, chunks)`: stores a new version (numbers from 1 per document, continuing after `retire`), and makes it active. Returns the number.
- `retire(doc)`: no active version anymore.
- `open()`: returns a reader with a **snapshot**: it sees all documents as they were at this moment, until `close()`. Reader methods: `get(doc)` → list of chunks or `None` (unknown at that time), `docs()` → sorted list of the visible documents, `close()` (repeatable). After `close()`, `get` and `docs` raise a `RuntimeError`.
- `collect()`: deletes versions that aren't active, that no open reader sees, and that haven't been active for at least `grace` seconds. Returns the list of deleted `(doc, version)`, sorted.
- **Forgotten readers:** a reader whose last use (`open`, `get`, `docs`) was more than 10 · `grace` seconds ago is closed by `collect` first.
- `size()`: number of versions stored.
- A reader must not be able to change stored chunks, neither through the returned list nor may later changes to the list passed to `publish` have an effect.

`open()` should be cheap: don't copy chunks.

@@starter
class Library:
    def __init__(self, clock, grace=60):
        pass

    def publish(self, doc, chunks):
        pass

    def retire(self, doc):
        pass

    def open(self):
        pass

    def collect(self):
        pass

    def size(self):
        pass
@@check
import random
t = [0]; L = Library(lambda: t[0]); src = ["a1", "a2"]; assert L.publish("a", src) == 1; src.append("x"); r1 = L.open(); assert r1.get("a") == ["a1", "a2"] and r1.docs() == ["a"] and r1.get("b") is None
r1.get("a").clear(); assert L.publish("a", ["A"]) == 2 and L.publish("b", ["B"]) == 1 and r1.get("a") == ["a1", "a2"] and r1.docs() == ["a"] and L.open().get("a") == ["A"]
t[0] = 100; assert L.collect() == [] and L.size() == 3; r1.close(); r1.close(); assert L.collect() == [("a", 1)] and L.size() == 2
try: r1.get("a"); assert False
except RuntimeError: pass
L.retire("b"); r2 = L.open(); assert r2.docs() == ["a"] and L.publish("b", ["B2"]) == 2 and r2.get("b") is None; t[0] = 159; assert L.collect() == [] and L.size() == 3
t[0] = 601; r2.docs(); assert L.collect() == [("b", 1)], L.size(); L.publish("a", ["A3"]); t[0] = 1201; assert L.collect() == []; t[0] = 1202; assert L.collect() == [("a", 2)] and L.size() == 2
try: r2.docs(); assert False
except RuntimeError: pass
L.retire("zz"); r = random.Random(0); t[0] = 0; L = Library(lambda: t[0], 5); now, readers, n = {}, [], 0
for step in range(3000):
    t[0] += r.choice([0, 1]); op = r.random(); d = r.choice("abc")
    if op < .3: n += 1; L.publish(d, [n]); now[d] = [n]
    elif op < .35: L.retire(d); now.pop(d, None)
    elif op < .5: readers.append((L.open(), dict(now)))
    elif op < .6 and readers: readers.pop(r.randrange(len(readers)))[0].close()
    elif op < .7: L.collect()
    for rd, want in readers: assert rd.docs() == sorted(want) and all(rd.get(k) == v for k, v in want.items())
[rd.close() for rd, _ in readers]; t[0] += 6; L.collect(); assert L.size() == len(now)
print("✓ Challenge 3 passed")
