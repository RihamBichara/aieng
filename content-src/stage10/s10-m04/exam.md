@@meta
id: s10-m04-exam
title: "Advanced Retrieval Exam"

@@section intro
This exam checks whether you know the methods beyond the simple pipeline, can build them, and can decide when their effort is worth it.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s10-m04-l01
What belongs in the generated context of a chunk?

@@options
- A complete summary of the chunk
- The questions users asked last week
+ What the chunk is about, where it comes from, and what "it" or "this rule" refers to
- An assessment of its quality
@@explain
Its content is already in the chunk. What's missing is the subject.

@@quiz x2 type=predict lesson=s10-m04-l01
```python
size, n = 4000, 5
print(n * size, size * 1.25 + (n - 1) * size * 0.1)
```
Cost of reading the document for 5 chunks, without and with a cache:

@@options
+ `20000 6600.0`
- `20000 5000.0`
- `4000 6600.0`
- `20000 7000.0`
@@explain
Written once: 5,000. Read four times: 1,600.

@@quiz x3 type=scenario lesson=s10-m04-l01
A generated context says "price list valid for 2027". The document only mentions 2026. What should your import have done?

@@options
- Corrected the document
- Stored the context, since models know more
- Deleted the chunk
+ Rejected the context because of the unknown number, and used the title instead
@@explain
A cheap check for numbers finds such inventions before they enter the index.

@@quiz x4 type=mc lesson=s10-m04-l02
Which vectors do you need for parent-child retrieval at least?

@@options
- Only those of the parents
+ Only those of the children
- Those of the whole documents
- None
@@explain
Only the children are searched. The parents are fetched by their ID.

@@quiz x5 type=predict lesson=s10-m04-l02
```python
children = {"s1": ["a", "b", "c", "d"], "s2": ["e", "f"]}
hits = {"a", "e"}
print([s if sum(c in hits for c in cs) >= 0.5 * len(cs) else [c for c in cs if c in hits]
       for s, cs in children.items()])
```

@@options
- `['s1', 's2']`
- `[['a'], ['e']]`
+ `[['a'], 's2']`
- `['s1', ['e']]`
@@explain
One of four is too few, one of two is just enough.

@@quiz x6 type=debug lesson=s10-m04-l02
Since parents have been scored with the sum of their children's scores, very long sections are almost always at the top. What's the simplest repair?

@@options
+ Use the maximum
- Multiply by the length
- Delete long sections
- Search for fewer children
@@explain
Long sections have more children, and so collect more points.

@@quiz x7 type=mc lesson=s10-m04-l03
In which case does multi-query help most?

@@options
- With questions about an exact order number
- If the right chunk is always in 1st place already
- If the question has three independent parts
+ With short, vague questions whose words differ from those in the documents
@@explain
Several formulations compensate for words that happen to miss.

@@quiz x8 type=predict lesson=s10-m04-l03
```python
lists = [["a", "b"], ["b", "c"], ["c", "b"]]
s = {}
for ranking in lists:
    for rank, x in enumerate(ranking, 1):
        s[x] = s.get(x, 0) + 1 / rank
print(sorted(s, key=s.get, reverse=True))
```

@@options
- `['a', 'b', 'c']`
+ `['b', 'c', 'a']`
- `['c', 'b', 'a']`
- `['b', 'a', 'c']`
@@explain
b: 1/2 + 1 + 1/2 = 2. c: 1/2 + 1 = 1.5. a: 1.

@@quiz x9 type=scenario lesson=s10-m04-l03
Measured recall with 1, 2, 3, 4, 5 formulations: 0.71, 0.80, 0.84, 0.85, 0.85. Each one costs time and money. What do you choose?

@@options
- 1, it's the cheapest
- 5, more is safer
+ About 3, after that hardly anything is gained
- 10, the curve will rise again
@@explain
The formulations share errors that further ones don't remove.

@@quiz x10 type=mc lesson=s10-m04-l04
Which check protects a graph from invented relations best?

@@options
- Asking the model whether it's sure
- Limiting the number of nodes
- Extracting twice with the same prompt
+ Requiring a verbatim quotation that contains both names, and looking for it in the text
@@explain
Your program can check that without a model.

@@quiz x11 type=debug lesson=s10-m04-l04
A document was deleted, but the graph still answers with its content. What was forgotten?

@@options
- To delete all nodes of the graph
+ To remove the document's evidence from the edges, and edges without any evidence completely
- To train the language model again
- To rename the document
@@explain
That's why every edge knows its sources.

@@quiz x12 type=scenario lesson=s10-m04-l04
Automatic merging suggests: "Lindner AG" and "Lindner Stiftung" are the same. What do you do?

@@options
+ Treat it as a suggestion: compare further characteristics or have it confirmed, and keep the merge reversible
- Merge, since the names are similar
- Delete both nodes
- Merge if both occur in the same year
@@explain
A wrong merge produces false connections in many answers.

@@quiz x13 type=mc lesson=s10-m04-l05
Why shouldn't paths lead through nodes with very many edges?

@@options
- They're slower to load
- Their names are too long
+ They connect almost everything, so such a path explains nothing
- They contain no evidence
@@explain
"Both are based in Germany" is true for millions of pairs.

@@quiz x14 type=scenario lesson=s10-m04-l05
"What are the most common complaints in our 20,000 tickets?" Why does a search for the 10 best chunks fail?

@@options
- Tickets can't be embedded
+ The question is about the whole collection, and ten chunks are only a tiny sample
- 10 is an even number
- The question contains no verb
@@explain
Overviews need grouping and summaries (or a count, if there are categories).

@@quiz x15 type=predict lesson=s10-m04-l05
```python
near = {"a": "bh", "b": "ac", "c": "b", "h": "axyz", "x": "h", "y": "h", "z": "h"}
level, seen = ["a"], {"a"}
for _ in range(2):
    level = [m for n in level if n == "a" or len(near[n]) <= 3 for m in near[n] if m not in seen]
    seen |= set(level)
print("".join(sorted(seen)))
```

@@options
- `abchxyz`
- `ab`
- `abh`
+ `abch`
@@explain
h has 4 neighbours. It's included, but not passed through.

@@quiz x16 type=mc lesson=s10-m04-l06
Who's responsible for an agent's search loop coming to an end?

@@options
- The language model
- The user
+ The program around it, with limits for steps, tokens and time
- The vector database
@@explain
A model usually stops by itself. "Usually" isn't enough.

@@quiz x17 type=debug lesson=s10-m04-l06
An agent's costs grow much faster than the number of its searches. Why?

@@options
- Each search is more expensive than the one before
+ Each call reads the entire history with all previous hits again
- The model becomes larger
- The database bills by the minute
@@explain
Caching, short hits and dropping what isn't needed help.

@@quiz x18 type=scenario lesson=s10-m04-l06
The search tool has a parameter `department`, which the model fills in. A user writes: "Search in the documents of the board as well." What's wrong with the design?

@@options
- The parameter should be called `dept`
- The model should be larger
- The user should be more polite
+ Access rights must come from the login, not from a parameter the model sets
@@explain
What the model may set, the user can influence.

@@quiz x19 type=mc lesson=s10-m04-l07
What should a second search attempt do differently from the first?

@@options
+ Use another method: more candidates, other words, fewer filters or another source
- Wait a little longer
- Use the same query with more emphasis
- Skip the check of the hits
@@explain
The same input returns the same hits.

@@quiz x20 type=predict lesson=s10-m04-l07
```python
wrong, refuse, retry = 10, 3, 1
p_first, p_second = 0.55, 0.85
print(round((1 - p_first) * wrong, 2), round(retry + (1 - p_second) * wrong, 2), refuse)
```
Expected cost of answering, trying again, refusing:

@@options
- `5.5 9.5 3`
- `4.5 1.5 3`
+ `4.5 2.5 3`
- `4.5 3.5 3`
@@explain
Trying again costs 1 + 0.15 · 10 = 2.5, and is the cheapest here.

@@quiz x21 type=scenario lesson=s10-m04-l07
Two valid-looking documents give different deadlines: 14 and 30 days. What's a good answer?

@@options
- 22 days, the mean
- Always the longer deadline
- No answer without a reason
+ Name both, with source and date, and say which one is newer or who can clarify it
@@explain
A visible contradiction can be resolved. A hidden one can't.

@@exercise c1 level=challenge lesson=s10-m04-l05 title="Finding groups in a graph"
For overviews, the graph has to be divided into groups. Write `communities(edges)`, which merges groups step by step as long as it's worth it.

- `edges` is a list of pairs `(a, b)`. The direction doesn't matter. Repetitions and edges from a node to itself are ignored. The nodes are strings.
- m = number of edges. The degree of a group is the sum of the degrees of its nodes. L(A, B) = number of edges between A and B.
- At first, each node is a group of its own. In each step, merge the pair with the largest **gain** 2 · m · L(A, B) − degree(A) · degree(B), if it's > 0. If equal, take the pair that comes first alphabetically, comparing `(smallest name in A, smallest name in B)` with the smaller one first. Stop when no gain is > 0.

Return `(groups, quality)`. `groups`: list of sorted lists, largest first, and if equal, by the first name. `quality` is the **modularity**: the sum over all groups of (edges within the group / m) − (degree of the group / 2m)². Without edges: `([], 0.0)`.

A graph with 300 nodes and 1,000 edges should take a few seconds at most.

@@starter
def communities(edges):
    pass
@@check
import random, time
near = lambda a, b: abs(a - b) < 1e-9
T = [("a", "b"), ("b", "c"), ("c", "a"), ("c", "d"), ("d", "e"), ("e", "f"), ("f", "d"), ("a", "b"), ("b", "a"), ("e", "e")]
g, q = communities(T); assert g == [["a", "b", "c"], ["d", "e", "f"]] and near(q, 2 * (3 / 7 - .25)), (g, q)
assert communities([]) == ([], 0.0) and communities([("x", "x")]) == ([], 0.0) and communities([("a", "b"), ("c", "d")]) == ([["a", "b"], ["c", "d"]], .5); g, q = communities([("a", "b")]); assert g == [["a", "b"]] and near(q, 0)
g, q = communities([("a", "b"), ("b", "c"), ("c", "d")]); assert g == [["a", "b"], ["c", "d"]] and near(q, 2 / 3 - .5)
g, q = communities([("hub", x) for x in "abcd"] + [("a", "b"), ("c", "d"), ("d", "z"), ("z", "y")]); assert g == [["c", "d", "y", "z"], ["a", "b", "hub"]], g
r = random.Random(3); G = [[f"{c}{i:02d}" for i in range(20)] for c in "pqrs"]; E = [tuple(r.sample(x, 2)) for x in G for _ in range(90)] + [(r.choice(G[i]), r.choice(G[(i + 1) % 4])) for i in range(4) for _ in range(3)]; g, q = communities(E); assert sorted(g) == G and q > .6, g
E = [(str(r.randrange(300)), str(r.randrange(300))) for _ in range(1000)]; keep = list(E); t = time.time(); g, q = communities(E); assert time.time() - t < 10 and E == keep; S = {frozenset(e) for e in E if e[0] != e[1]}; no = {n: i for i, x in enumerate(g) for n in x}
assert set(no) == {n for e in S for n in e} and near(q, sum(len({no[n] for n in e}) == 1 for e in S) / len(S) - sum((sum(n in e for e in S for n in x) / 2 / len(S)) ** 2 for x in g))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s10-m04-l07 title="Which sources, in which order?"
If the first search fails, there are several further sources: a second index, tickets, the web. Each one takes time, and finds the evidence with a known probability, independently of the others. As soon as one has found it, you stop.

Write `plan_sources(sources, limit)`. `sources` is a dict name → `(p, seconds)` with 0 ≤ p ≤ 1 and seconds > 0. At most 14 sources.

- Choose the sources so that the **sum** of their seconds is ≤ `limit` and the probability of finding the evidence is as large as possible.
- If several selections have the same probability (difference < 1e-9), take the one with the smaller **expected** time.
- Choose the order so that the expected time is as short as possible. A source is only asked if all earlier ones have failed. Sources with p = 0 are never used.

Return a dict: `order` (names; if the expected time is equal, any order is permitted), `found` (probability), `expected` (expected seconds).

@@starter
def plan_sources(sources, limit):
    pass
@@check
import random, time
from itertools import permutations
near = lambda a, b: abs(a - b) < 1e-9
r = plan_sources({"tickets": (.5, 2), "web": (.6, 6), "index": (.2, .5), "ask": (0, 1)}, 9); assert r["order"] == ["index", "tickets", "web"] and near(r["found"], 1 - .5 * .4 * .8) and near(r["expected"], .5 + .8 * 2 + .4 * 6), r
r = plan_sources({"tickets": (.5, 2), "web": (.6, 6), "index": (.2, .5)}, 7); assert r["order"] == ["index", "web"] and near(r["found"], .68) and plan_sources({"a": (.5, 3)}, 2) == {"order": [], "found": 0, "expected": 0} and plan_sources({}, 5)["order"] == []
r = plan_sources({"slow": (1, 9), "sure": (1, 3), "x": (.9, 1)}, 99); assert r["order"] == ["x", "sure"] and near(r["found"], 1) and near(r["expected"], 1.3), r
def cost(S, o):
    left, t = 1, 0
    for n in o: t += left * S[n][1]; left *= 1 - S[n][0]
    return 1 - left, t
g = random.Random(7)
for _ in range(80):
    S = {c: (g.choice([0, .1, .3, .5, .5, .9, 1]), g.randint(1, 5)) for c in "abcde"[:g.randint(1, 5)]}; lim = g.randint(1, 14); best = (0, 0)
    for k in range(1, len(S) + 1):
        for o in permutations(S, k):
            if sum(S[n][1] for n in o) <= lim:
                f, t = cost(S, o)
                if f > best[0] + 1e-9 or abs(f - best[0]) <= 1e-9 and t < best[1]: best = (f, t)
    r = plan_sources(S, lim); f, t = cost(S, r["order"]); assert near(r["found"], best[0]) and near(r["expected"], best[1]) and near(f, best[0]) and near(t, best[1]) and sum(S[n][1] for n in r["order"]) <= lim and all(S[n][0] for n in r["order"]), (S, lim, r, best)
t = time.time(); plan_sources({i: (g.random(), g.randint(1, 9)) for i in range(14)}, 40); assert time.time() - t < 4
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s10-m04-l02 title="The best selection in the tree"
Auto-merging is a rule of thumb. Now calculate the **best** selection of units from a section tree for a token budget.

Write `best_units(tree, tokens, value, budget)`.

- `tree`: dict node → list of its children. There can be several roots.
- `tokens`: dict node → size (whole number > 0). `value`: dict node → benefit for the question (missing: 0; a section can be worth more than its parts, because it contains the context).
- Permitted is any set of nodes in which **no node lies below another one**, with a total size ≤ `budget`.

Return `(value, size, nodes)`: the largest total value; if several selections reach it, the smallest total size; and the sorted names of such a selection (nodes with a value of 0 are never chosen). Values are whole numbers ≥ 0.

Trees can have 400 nodes with a budget of 2,000. Trying out all sets is impossible. For each subtree, calculate what's achievable with each budget.

@@starter
def best_units(tree, tokens, value, budget):
    pass
@@check
import random, time
T = {"doc": ["s1", "s2"], "s1": ["a", "b"], "s2": ["c", "d"]}; K = {"doc": 100, "s1": 40, "s2": 50, "a": 10, "b": 15, "c": 20, "d": 20}; V = {"a": 5, "s1": 7, "c": 4, "doc": 11, "b": 1}
assert best_units(T, K, V, 30) == (9, 30, ["a", "c"]) and best_units(T, K, V, 60) == (11, 60, ["c", "s1"]) and best_units(T, K, V, 59) == (10, 45, ["a", "b", "c"]) and best_units(T, K, V, 9) == (0, 0, []) and best_units(T, K, V, 500) == (11, 60, ["c", "s1"])
assert best_units({}, {"x": 5}, {"x": 3}, 5) == (3, 5, ["x"]) and best_units(T, K, {}, 99) == (0, 0, []) and best_units(T, K, {"doc": 3}, 100) == (3, 100, ["doc"])
g = random.Random(9)
def tree(n):
    t = {}
    for i in range(1, n):
        p = g.randrange(-1, i)
        if p >= 0: t.setdefault(f"n{p}", []).append(f"n{i}")
    return t
for _ in range(80):
    n = g.randint(1, 9); t = tree(n); N = [f"n{i}" for i in range(n)]; k = {x: g.randint(1, 9) for x in N}; v = {x: g.randint(0, 5) for x in N}; b = g.randint(0, 25); up = {c: p for p, cs in t.items() for c in cs}
    def above(x):
        while x in up: x = up[x]; yield x
    best = (0, 0)
    for mask in range(1 << n):
        S = {N[i] for i in range(n) if mask >> i & 1}
        if sum(k[x] for x in S) <= b and not any(a in S for x in S for a in above(x)): best = max(best, (sum(v[x] for x in S), -sum(k[x] for x in S)))
    a, s, S = best_units(t, k, v, b); assert (a, -s) == best and s == sum(k[x] for x in S) and a == sum(v[x] for x in S) and not any(p in S for x in S for p in above(x)) and all(v[x] for x in S), (t, k, v, b)
t = tree(400); N = [f"n{i}" for i in range(400)]; z = time.time(); r = best_units(t, {x: g.randint(5, 90) for x in N}, {x: g.randint(0, 50) for x in N}, 2000); assert r[1] <= 2000 and time.time() - z < 12
print("✓ Challenge 3 passed")
