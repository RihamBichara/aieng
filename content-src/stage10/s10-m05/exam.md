@@meta
id: s10-m05-exam
title: "Evaluation & Optimization Exam"

@@section intro
This exam checks whether you can measure a RAG system honestly, build a test set, find the cause of errors, and improve quality, time and cost systematically.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s10-m05-l01
How do you mark evidence so that different chunk sizes can be compared?

@@options
- With the IDs of the chunks
- With the similarity to the question
+ With document, start and end in the original
- With the page number only
@@explain
Then you can calculate for every way of cutting whether a chunk contains the evidence.

@@quiz x2 type=predict lesson=s10-m05-l01
```python
need = [{"a1", "a7"}, {"b2"}, {"c3"}]
found = {"a7", "c3", "d4"}
ok = [bool(g & found) for g in need]
print(round(sum(ok) / len(ok), 2), all(ok))
```

@@options
+ `0.67 False`
- `0.67 True`
- `0.5 False`
- `1.0 True`
@@explain
Two of three groups are fulfilled. b2 is missing, so the evidence isn't complete.

@@quiz x3 type=scenario lesson=s10-m05-l01
Your pipeline reaches: 100 candidates 0.94, after reranking (top 8) 0.92, in the prompt 0.71. Where do you look?

@@options
- At the embedding model
- At the reranker
- At the test questions
+ At the last step: the threshold or the token budget throws away evidence
@@explain
The large loss occurs between the top 8 and the prompt.

@@quiz x4 type=debug lesson=s10-m05-l01
A test with the question "Who wrote Hamlet?" shows 100% right answers, even when the search is switched off. What does this question measure?

@@options
- The quality of the chunks
+ Only what the model knows from its training
- The recall of the search
- The faithfulness to the sources
@@explain
Questions for a RAG test should only be answerable from the documents.

@@quiz x5 type=mc lesson=s10-m05-l02
What does "faithful" mean for an answer?

@@options
- It's true
- It's polite
+ Every claim is supported by the passages in the prompt
- It mentions all necessary facts
@@explain
If the passages are wrong, a faithful answer is wrong, too.

@@quiz x6 type=predict lesson=s10-m05-l02
```python
cases = [("yes", "answered"), ("yes", "refused"), ("no", "answered"), ("no", "refused"), ("no", "refused")]
no = [r for a, r in cases if a == "no"]
yes = [r for a, r in cases if a == "yes"]
print(yes.count("refused") / len(yes), round(no.count("answered") / len(no), 2))
```
First value of each pair: is it answerable? Refused too often, and made up:

@@options
- `0.33 0.5`
- `0.5 0.67`
- `0.2 0.2`
+ `0.5 0.33`
@@explain
One of two answerable ones was refused, and one of three unanswerable ones was answered.

@@quiz x7 type=debug lesson=s10-m05-l02
A judge is given the question and the answer, and is asked "Is the answer supported?". It finds almost everything supported. What did it lack?

@@options
+ The passages the answer is based on
- A longer answer
- A second question
- The name of the model
@@explain
Without the passages, it can only judge whether something sounds plausible.

@@quiz x8 type=scenario lesson=s10-m05-l02
Faithfulness is 0.97, correctness 0.70. What's the most likely cause?

@@options
- The model makes up a lot
- The judge is too strict
+ The passages themselves are wrong, outdated or don't fit the question
- The answers are too short
@@explain
The model repeats accurately what it's given. So look at the hits and the documents.

@@quiz x9 type=mc lesson=s10-m05-l03
Which filter recognises questions that are too close to the text?

@@options
- The number of characters in the question
- The date of the document
- The price of the call
+ The length of word runs that the question and the chunk have in common
@@explain
Long common runs show that the question was copied from the chunk.

@@quiz x10 type=scenario lesson=s10-m05-l03
You have 300 questions about 40 documents, and want to tune thresholds and then measure. How do you split them?

@@options
- At random by question
+ By document: all questions about a document go into the same part
- The easy ones for tuning, the difficult ones for measuring
- Use all of them for both
@@explain
Otherwise, you tune to the very documents you test with.

@@quiz x11 type=predict lesson=s10-m05-l03
```python
old = "Fee: 5 euros. Late fee: 5 euros."
new = "2026. " + old
part = old[5:12]
print(repr(part), new.count(part))
```

@@options
- `'5 euros' 1`
- `'5 euros.' 2`
+ `'5 euros' 2`
- `' 5 euro' 2`
@@explain
The text occurs twice. To move the marking, the surroundings have to be compared.

@@quiz x12 type=debug lesson=s10-m05-l03
A generated question reads: "What does the author say about this in the second paragraph?" Why is it unsuitable?

@@options
- It's too long
+ It can't be understood without the chunk, and no user asks like this
- It has no evidence
- It contains no number
@@explain
Demand questions that are understandable on their own, and check this when reading them.

@@quiz x13 type=mc lesson=s10-m05-l04
Which part usually makes up most of the input tokens of a RAG question?

@@options
- The user's question
- The system prompt
+ The passages found
- The citations in the answer
@@explain
That's why a good reranker often pays for itself: fewer passages are enough.

@@quiz x14 type=predict lesson=s10-m05-l04
```python
rewrite, first, second, rerank, model = 500, 60, 60, 200, 800
print(rewrite + max(first, second) + rerank + model, max(first, second) + rerank + model)
```
With and without rewriting the question:

@@options
- `1620 1120`
+ `1560 1060`
- `1560 1120`
- `800 800`
@@explain
The two searches run in parallel. Only the longer one counts.

@@quiz x15 type=scenario lesson=s10-m05-l04
Two questions have a similarity of 0.94: "Do I need a visa for Japan?" and "Do I need a visa for China?" What does this mean for a semantic cache?

@@options
- Both may share an answer
- The model is broken
- The threshold must be 0.9
+ Similarity alone isn't enough: names, numbers and negations must be compared as well
@@explain
The vectors represent the common topic. The decisive word hardly changes them.

@@quiz x16 type=debug lesson=s10-m05-l04
After a new document was added, some users still read "I couldn't find anything about that". What's the cause?

@@options
+ The refusal was stored in the answer cache
- The document is too long
- The reranker is too slow
- The users have too many rights
@@explain
Don't cache refusals, or only for a short time.

@@quiz x17 type=mc lesson=s10-m05-l05
What does an ablation show?

@@options
- How long the project takes
- Which users are satisfied
- Which model will appear next
+ How much worse the system gets if one building block is missing
@@explain
What brings nothing measurable can be removed.

@@quiz x18 type=predict lesson=s10-m05-l05
```python
fails = [{"parsing"}, {"search"}, {"search", "answer"}, {"parsing"}, {"answer"}, set()]
print({s: sum(f == {s} for f in fails) for s in ("parsing", "search", "answer")})
```
How many questions become right if exactly this one stage is perfect?

@@options
- `{'parsing': 2, 'search': 2, 'answer': 2}`
- `{'parsing': 2, 'search': 1, 'answer': 2}`
+ `{'parsing': 2, 'search': 1, 'answer': 1}`
- `{'parsing': 1, 'search': 1, 'answer': 1}`
@@explain
The third question fails at two stages. A single repair isn't enough for it.

@@quiz x19 type=debug lesson=s10-m05-l05
A reranker was tested with 5 candidates and 5 places in the prompt. Result: no gain. The team removes it. What was wrong with the experiment?

@@options
- 5 is too small a number for statistics
+ A reranker only helps if there are more candidates than places, so both belong to one change
- The reranker should have been tested without a search
- The prompt should have been longer
@@explain
Some building blocks need each other. Test them together.

@@quiz x20 type=scenario lesson=s10-m05-l05
You have no measurements yet, and users complain about wrong answers. What do you do first?

@@options
+ Collect about 50 questions, measure per stage, and read the errors
- Introduce Graph RAG
- Switch to a larger model
- Double the number of chunks
@@explain
Without a measurement, every change is a guess.

@@quiz x21 type=mc lesson=s10-m05-l05
When should the rules for a release be fixed?

@@options
- After seeing the results
- When users complain
+ Before the measurement
- Never, each case is different
@@explain
Afterwards, a reason can be found for every result.

@@exercise c1 level=challenge lesson=s10-m05-l02 title="Too many citations, or too few?"
An answer cites sources for each sentence. Two errors are possible: the sources cited don't support the sentence, or some of them are superfluous. Write `citation_report(sentences, supports)`.

`sentences` is a list of `(text, [cited ids])`; repeated IDs count once. `supports(text, ids)` (`ids` is a sorted tuple) says whether these passages **together** support the sentence. More passages never do any harm: if a set supports the sentence, every larger one does too. The call is expensive: never ask twice for the same text and the same set, and never with an empty set.

For each sentence with the set Z of its citations:

- **Supported:** Z isn't empty, and `supports` is true for Z.
- A citation is **superfluous** if the sentence isn't supported by Z, or if both apply: it alone doesn't support the sentence, **and** Z without it still does (if nothing remains, that's not the case).
- **Shortest evidence:** a subset of Z with as few citations as possible that supports the sentence. If there are several, the one whose sorted IDs come first. `None` if the sentence isn't supported.

Return a dict:

- `recall`: share of the supported sentences (1.0 without sentences),
- `precision`: share of the citations (over all sentences) that aren't superfluous (1.0 without citations),
- `shortest`: list with the shortest evidence per sentence (sorted list or `None`).

@@starter
def citation_report(sentences, supports):
    pass
@@check
import random
from itertools import combinations
def make(truth):
    seen = set()
    def s(text, ids):
        assert isinstance(ids, tuple) and ids and list(ids) == sorted(set(ids)) and (text, ids) not in seen, ("asked twice or empty", text, ids); seen.add((text, ids)); return any(set(m) <= set(ids) for m in truth[text])
    return s
T = {"A": [{1}], "B": [{1, 2}], "C": [], "D": [{1}, {2, 3}], "E": [{4}]}
r = citation_report([("A", [1, 2, 1]), ("B", [2, 1, 3]), ("C", [1]), ("D", [3, 2, 1]), ("E", [])], make(T)); assert r == {"recall": .6, "precision": 4 / 9, "shortest": [[1], [1, 2], None, [1], None]}, r
assert citation_report([], None) == {"recall": 1.0, "precision": 1.0, "shortest": []} and citation_report([("A", [1]), ("A", [1])], make(T)) == {"recall": 1, "precision": 1, "shortest": [[1], [1]]} and citation_report([("E", [])], make(T)) == {"recall": 0, "precision": 1.0, "shortest": [None]}
g = random.Random(3)
for _ in range(200):
    T = {t: [set(g.sample(range(5), g.randint(1, 3))) for _ in range(g.randint(0, 3))] for t in "xyz"}; S = [(g.choice("xyz"), [g.randrange(5) for _ in range(g.randint(0, 5))]) for _ in range(4)]; r = citation_report(S, make(T)); ok = lambda t, ids: any(m <= set(ids) for m in T[t]); keep = n = good = 0; short = []
    for t, ids in S:
        Z = sorted(set(ids)); yes = bool(Z) and ok(t, Z); good += yes; n += len(Z); keep += sum(yes and (ok(t, [c]) or not ok(t, [x for x in Z if x != c])) for c in Z); short.append(next((list(c) for k in range(1, len(Z) + 1) for c in combinations(Z, k) if ok(t, c)), None))
    assert r == {"recall": good / 4, "precision": keep / n if n else 1.0, "shortest": short}, (T, S, r)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s10-m05-l04 title="Who's to blame for the slow answers?"
You have traces with the measured start and end of each step. The dependencies aren't recorded. Find out what makes the slow answers slow.

Write `blame(trace)` and `slow_report(traces, share=0.05)`.

A trace is a dict step → `(start, end)` in milliseconds, with end > start. `blame` distributes the **whole** time from the earliest start to the latest end, going backwards. Begin with T = latest end, and repeat until T is the earliest start:

- Among the steps that were running immediately before T (start < T ≤ end), take the one with the earliest start (if equal: the alphabetically first). It's to blame for the time from its start to T. Continue with T = its start.
- If none was running: the time back to the latest end before T goes to `"(waiting)"`. Continue there.

Return a dict step → milliseconds (only steps with a share). An empty trace: `{}`.

`slow_report` divides the traces: the **slow** ones are the ceil(share · n) with the longest total time (if equal, the earlier one in the list first), and the others are normal. For each step that occurs in any `blame`, calculate the mean blame in both groups (0 for traces in which it doesn't occur). Return a list of `(step, mean slow, mean normal)`, sorted by descending difference slow − normal, then by name. If a group is empty, its mean is 0.0.

@@starter
from math import ceil

def blame(trace):
    pass

def slow_report(traces, share=0.05):
    pass
@@check
import random
from math import ceil
T = {"rewrite": (0, 500), "embed": (510, 550), "words": (510, 540), "vectors": (550, 570), "rerank": (570, 770), "answer": (800, 1800), "log": (790, 1000)}
r = blame(T); assert r == {"answer": 1000, "log": 10, "(waiting)": 30, "rerank": 200, "vectors": 20, "embed": 40, "rewrite": 500}, r
assert blame({}) == {} and blame({"b": (5, 9), "a": (5, 9)}) == {"a": 4} and blame({"long": (0, 100), "x": (20, 60), "y": (60, 100)}) == {"long": 100} and blame({"a": (0, 10), "b": (5, 20)}) == {"b": 15, "a": 5}
g = random.Random(2)
for _ in range(200):
    t = {c: (a, a + g.randint(1, 20)) for c in "abcdef"[:g.randint(1, 6)] for a in [g.randint(0, 40)]}; r = blame(t); busy = {m for a, b in t.values() for m in range(a, b)}; lo, hi = min(a for a, _ in t.values()), max(b for _, b in t.values()); assert sum(r.values()) == hi - lo and r.get("(waiting)", 0) == hi - lo - len(busy) and 0 not in r.values()
N = [{"search": (0, 10), "answer": (10, 110)}] * 18 + [{"search": (0, 300), "answer": (300, 400)}, {"search": (0, 10), "retry": (50, 100), "answer": (100, 200)}]
r = slow_report(N, .1); assert [x[0] for x in r] == ["search", "retry", "(waiting)", "answer"] and r[0][1:] == (155, 10) and r[1][1:] == (25, 0) and r[3][1:] == (100, 100), r
assert slow_report([], .1) == [] and slow_report(N[:2], .1) == [("answer", 100, 100), ("search", 10, 10)] and slow_report(N[:1]) == [("answer", 100, 0.0), ("search", 10, 0.0)]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s10-m05-l05 title="What is each building block worth?"
Leaving out one part at a time gives a distorted picture if parts replace each other: each one looks superfluous, but you can't remove both. Write two functions.

`worth(blocks, quality)`: `quality(set)` measures the system with these building blocks (a `frozenset`, expensive). For each building block, calculate the **mean gain over all orders**: imagine that the building blocks are added one after the other in every possible order. The value of a block is the average, over all orders, of the quality gained at the moment it's added. Up to 10 blocks: going through all 3.6 million orders is too slow, so group them by the set of blocks that were added before. Return a dict block → value.

`slim(blocks, quality, cost, loss)`: the cheapest set of building blocks whose quality is at least `quality(all) − loss` (tolerance 1e-9). If the cost is equal: the better quality; then fewer blocks; then the sorted names that come first. Return `(sorted list, cost, quality)`.

Each function may call `quality` at most **once** per set.

@@starter
def worth(blocks, quality):
    pass

def slim(blocks, quality, cost, loss):
    pass
@@check
import random, time
from itertools import permutations, combinations
near = lambda a, b: abs(a - b) < 1e-9
def once(f):
    seen = set()
    def q(s): assert isinstance(s, frozenset) and s not in seen, "asked twice"; seen.add(s); return f(s)
    return q
def f(s): return .6 + (.07 if {"hybrid", "context"} <= s else .06 if s & {"hybrid", "context"} else 0) + (.08 if {"rerank", "many"} <= s else 0)
B = ["hybrid", "context", "rerank", "many", "useless"]; w = worth(B, once(f)); assert near(w["hybrid"], .035) and near(w["context"], .035) and near(w["rerank"], .04) and near(w["many"], .04) and near(w["useless"], 0), w
C = {"hybrid": 1, "context": 5, "rerank": 3, "many": 1, "useless": 2}; s, c, q = slim(B, once(f), C, .01); assert s == ["hybrid", "many", "rerank"] and c == 5 and near(q, .74) and slim(B, once(f), C, 0)[0] == ["context", "hybrid", "many", "rerank"] and slim(B, once(f), C, 1)[:2] == ([], 0)
g = random.Random(5)
for _ in range(30):
    n = g.randint(0, 5); X = list("abcde"[:n]); V = {frozenset(c): g.randint(0, 9) for k in range(n + 1) for c in combinations(X, k)}; w = worth(X, once(V.get)); P = list(permutations(X)); assert all(near(w[x], sum(V[frozenset(p[:p.index(x) + 1])] - V[frozenset(p[:p.index(x)])] for p in P) / len(P)) for x in X)
    K = {x: g.randint(0, 3) for x in X}; best = min(((sum(K[x] for x in c), -v, len(c), sorted(c)) for c, v in V.items() if v >= V[frozenset(X)] - 2)); assert slim(X, once(V.get), K, 2) == (best[3], best[0], -best[1])
t = time.time(); w = worth(list(range(10)), once(lambda s: len(s) ** 2)); assert all(near(v, 10) for v in w.values()) and time.time() - t < 4
print("✓ Challenge 3 passed")
