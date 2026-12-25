@@meta
id: s16-m02-exam
title: "Many Requests at Once Exam"

@@section intro
This exam checks whether you can form batches without waiting, admit and pre-empt requests, manage and share blocks, and guess ahead without changing the answers.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=predict lesson=s16-m02-l01
```python
out = [50, 50, 300, 400]
print(sum(out) / (len(out) * max(out)))
```

@@options
- `0.8`
- `0.25`
- `1.0`
+ `0.5`
@@explain
Half of the places in a static batch would be empty.

@@quiz x2 type=mc lesson=s16-m02-l01
What does "continuous" mean in continuous batching?

@@options
- The server never restarts
+ The composition of the batch is decided anew before each step
- The batches get larger and larger
- All answers have the same length
@@explain
Finished ones leave at once, and waiting ones join.

@@quiz x3 type=scenario lesson=s16-m02-l01
You're building a service for embeddings. A colleague wants an engine with continuous batching for it. What do you say?

@@options
- Absolutely necessary
- Embeddings can't be batched
+ Not necessary: every text is finished after one pass, and a short time window is enough
- Only with more than 1,000 GPUs
@@explain
There's no decode loop with different lengths.

@@quiz x4 type=debug lesson=s16-m02-l01
In a home-made packed batch, the answers are right as long as only one request is running. With several, they influence each other. Where's the mistake?

@@options
+ In the mask of the attention: tokens see other requests
- In the MLP
- In the normalisation
- In the tokenizer
@@explain
Only the attention connects tokens. It has to know the owner of each one.

@@quiz x5 type=mc lesson=s16-m02-l02
What does an engine do if there's no memory left for the next token of all running requests?

@@options
- It crashes
- It shortens all the answers
- It deletes the weights
+ It pre-empts one request and calculates it again later
@@explain
After evicting caches that nobody is using. For the user, that's a pause.

@@quiz x6 type=scenario lesson=s16-m02-l02
Queue: 300 requests. Memory of the cache: 45% used. Pre-emptions: 0. What do you change?

@@options
- Fewer slots
+ Reserve less for running requests, or realistic limits for the output
- Buy more memory
- Shorten the queue
@@explain
The scheduler is too cautious: it reserves for answers that never come.

@@quiz x7 type=predict lesson=s16-m02-l02
```python
jobs = {"a": (900, 0), "b": (200, 100), "c": (150, 0)}     # prompt, waited seconds
print(sorted(jobs, key=lambda j: jobs[j][0] - 2 * jobs[j][1]))
```

@@options
- `['c', 'b', 'a']`
- `['a', 'b', 'c']`
+ `['b', 'c', 'a']`
- `['b', 'a', 'c']`
@@explain
Because of its waiting time, b counts as 0 and overtakes c.

@@quiz x8 type=debug lesson=s16-m02-l02
Two very long requests throw each other out again and again; neither makes progress. What rule prevents that?

@@options
- Always pre-empt the shortest
- Always pre-empt the oldest
- Pre-empt at random
+ Always pre-empt the one that arrived last, so that the oldest gets finished
@@explain
At least one request keeps everything it has reached.

@@quiz x9 type=mc lesson=s16-m02-l03
How much memory does a request waste at most with blocks of B tokens?

@@options
+ B − 1 tokens
- Half of the limit
- B times the length
- Nothing depends on B
@@explain
Only the last block can be partly empty.

@@quiz x10 type=predict lesson=s16-m02-l03
```python
table, B = [4, 9, 2], 8
print([(table[t // B], t % B) for t in (0, 8, 23)])
```

@@options
- `[(4, 0), (4, 8), (2, 23)]`
+ `[(4, 0), (9, 0), (2, 7)]`
- `[(0, 0), (1, 0), (2, 7)]`
- `[(4, 0), (9, 1), (2, 8)]`
@@explain
The quotient chooses the table entry, the remainder the place.

@@quiz x11 type=mc lesson=s16-m02-l03
What's the similarity between PagedAttention and an operating system?

@@options
- Both need a hard disk
- Both delete old files
+ A table translates continuous positions into places scattered in memory
- Both work only on Linux
@@explain
The program, or the request, sees one connected area.

@@quiz x12 type=scenario lesson=s16-m02-l03
A test of your block manager should find the worst possible mistake. What do you check after thousands of random operations?

@@options
- That the numbers are sorted
- That all blocks are used
- That the tables are equally long
+ That no block belongs to two requests without being counted, and that free + used = all
@@explain
A block given out twice mixes the data of two users.

@@quiz x13 type=mc lesson=s16-m02-l04
What's a reference counter for?

@@options
+ A block is only given out again when nobody is using it any more
- It counts the tokens
- It measures the speed
- It sorts the queue
@@explain
And it says whether writing in place is allowed.

@@quiz x14 type=predict lesson=s16-m02-l04
```python
prompt_blocks, answers, extra = 40, 5, 2         # each answer needs 2 further blocks
print(prompt_blocks + answers * extra, answers * (prompt_blocks + extra))
```

@@options
- `50 200`
+ `50 210`
- `42 210`
- `210 50`
@@explain
Shared, the prompt counts once.

@@quiz x15 type=debug lesson=s16-m02-l04
The hit rate of a prefix cache is far too low. It turns out that blocks of finished requests are put in the free list from front to back. Why is that bad?

@@options
- The list gets too long
- The blocks get damaged
+ The beginning is evicted first, and without it the rest can't be found any more
- The names change
@@explain
The chain is always looked up from the front.

@@quiz x16 type=scenario lesson=s16-m02-l04
Your provider uses a fast, weak hash function for the prefix cache, with thousands of customers on one server. What's the danger?

@@options
- The answers get slower
- The electricity bill
- More tokens per word
+ Two different contents could get the same name, and a customer would get somebody else's cache
@@explain
That's why a cryptographic hash is recommended for several customers.

@@quiz x17 type=mc lesson=s16-m02-l05
From which distribution is drawn after the first rejected guess?

@@options
- From q, once more
+ From max(0, p − q), normalised
- From p
- Evenly from all tokens
@@explain
The rest that's missing after the accepted part, so that p comes out in total.

@@quiz x18 type=predict lesson=s16-m02-l05
```python
p, q = [0.7, 0.2, 0.1], [0.2, 0.2, 0.6]
print(round(sum(map(min, p, q)), 2))
```

@@options
+ `0.5`
- `0.8`
- `1.0`
- `0.2`
@@explain
0.2 + 0.2 + 0.1: half of the guesses are accepted.

@@quiz x19 type=debug lesson=s16-m02-l05
With speculation, the text is fine at the beginning and gets more and more confused. Without it, everything's fine. What do you check?

@@options
- The size of the draft
- The number of users
+ Whether the caches are cut back to the accepted tokens after a rejection
- The colour of the output
@@explain
Rejected tokens in the cache act like text that was never written.

@@quiz x20 type=mc lesson=s16-m02-l06
Why does the gain fall as the batch gets larger?

@@options
- The guesses get worse
- The draft forgets its weights
- The tokens get longer
+ Computing power is then no longer idle, and each guess costs real time
@@explain
With empty seats, standby passengers are free. With a full aircraft, they aren't.

@@quiz x21 type=scenario lesson=s16-m02-l06
Acceptance 90%, k = 2, small batch, free drafts. What do you try next?

@@options
- k = 0
+ A larger k, for example 6 to 8
- A smaller target
- Switching off the cache
@@explain
With 90%, 2 guesses give 2.7 tokens per round, and 8 give 6.1.

@@exercise c1 level=challenge lesson=s16-m02-l03 title="An engine with blocks"
Write a class `Engine(blocks, B, slots, budget)`. It manages requests; the model is irrelevant here.

- `submit(id, prompt, output)`: joins the end of the queue (`prompt`, `output` ≥ 1: numbers of tokens; `prompt + output − 1 ≤ blocks · B`).
- `step()`: one step. Returns `{"decode": [IDs], "prefill": [(id, tokens)], "preempted": [IDs], "finished": [IDs]}`.

Order within a step:

1. **Decodes:** for all running requests whose prefill is complete, in the order of admission: the cache needs one more place (the last token produced is written). If a new block is needed and none is free, the request **admitted last** is pre-empted (its blocks become free; it goes to the front of the queue; its progress remains: its next prefill comprises `prompt + produced tokens` tokens), repeatedly until a block is free. If the request itself is the last one, it's pre-empted itself. Whoever has been pre-empted doesn't decode in this step.
2. **Prefills in progress**, in the order of admission: as many tokens as the rest of `budget` allows (each decode has used 1; prefills of requests admitted in this step count too). The blocks for the whole prefill were already taken at admission.
3. **Admission** from the front of the queue, as long as `slots` are free, some budget is left, enough blocks are free for the whole prefill, and **nobody was pre-empted in this step**. The admitted request at once processes as much of its prefill as the budget allows. If the first one doesn't fit, nobody is admitted.
4. When a prefill is complete, one token is produced in this step (also after a pre-emption). Each decode produces one token. Whoever has `output` tokens is finished, frees its blocks, and is listed in `finished` (in the order of admission).

`used`: number of occupied blocks. `idle`: `True` if nobody is waiting or running. `budget` is always larger than `slots`.

@@starter
class Engine:
    def __init__(self, blocks, B, slots, budget):
        pass

    def submit(self, id, prompt, output):
        pass

    def step(self):
        pass

@@check
e = Engine(4, 4, 8, 100); e.submit("a", 4, 3)
assert e.step() == {"decode": [], "prefill": [("a", 4)], "preempted": [], "finished": []} and e.used == 1
assert e.step() == {"decode": ["a"], "prefill": [], "preempted": [], "finished": []} and e.used == 2 and e.step()["finished"] == ["a"] and e.used == 0 and e.idle
e = Engine(4, 4, 8, 10); e.submit("a", 14, 2); e.submit("b", 1, 1); s = [e.step() for _ in range(4)]
assert [x["prefill"] for x in s] == [[("a", 10)], [("a", 4)], [], [("b", 1)]] and s[2]["decode"] == ["a"] and s[2]["finished"] == ["a"] and s[3]["finished"] == ["b"], s
e = Engine(5, 4, 8, 10); e.submit("a", 14, 2); e.submit("b", 1, 1); e.step(); assert e.step() == {"decode": [], "prefill": [("a", 4), ("b", 1)], "preempted": [], "finished": ["b"]}
e = Engine(4, 4, 8, 100); e.submit("a", 8, 6); e.submit("b", 7, 4); s = [e.step() for _ in range(9)]
assert s[0]["prefill"] == [("a", 8), ("b", 7)], s[0]
assert s[1] == {"decode": ["a"], "prefill": [], "preempted": ["b"], "finished": []} and s[5]["finished"] == ["a"] and s[5]["prefill"] == [] and s[6]["prefill"] == [("b", 8)] and s[8]["finished"] == ["b"] and e.idle, s
import random
for seed in range(30):
    r = random.Random(seed); e = Engine(12, 4, 6, 20); want = {i: (r.randint(1, 20), r.randint(1, 20)) for i in range(25)}; done, made, n = [], {i: 0 for i in want}, 0
    for i, (p, o) in want.items(): e.submit(i, p, o)
    while not e.idle:
        x = e.step(); n += 1; done += x["finished"]; assert 0 <= e.used <= 12 and len(x["decode"]) + sum(t for _, t in x["prefill"]) <= 20 and n < 3000
        for i in x["decode"]: made[i] += 1
    assert sorted(done) == list(want) and e.used == 0 and all(made[i] < want[i][1] for i in want)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m02-l04 title="Search with shared pages"
Beam search keeps the `w` best beginnings of an answer. Write `beam(model, prompt, w, n, B)`.

- `model(tokens)` returns the log-probabilities (list) for the next token after `tokens`.
- Start with one beam (score 0, no new tokens). `n` times: extend every beam by each token; keep the `w` best by total score (if equal: smaller beam index, then smaller token). The survivors are numbered in this order.
- Memory: the prompt lies in `ceil(len(prompt) / B)` blocks. A beam's new token is written into its last block, if there's room. After choosing the survivors, each takes over the table of its predecessor (counter up), and the tables of the old beams are given back (counter down). Then the tokens are written in the order of the survivors: a full last block → new block; a block with counter > 1 → copy (new block, counter of the old one down); otherwise in place.

Return `(list of (tokens, score rounded to 6), copies, largest number of blocks in use at the same time after writing in a step)`; the beams in the order of the last step. Before the first step, the blocks of the prompt are in use too; they count for the maximum.

@@starter
def beam(model, prompt, w, n, B):
    pass

@@check
import math
flat = lambda t: [math.log(x) for x in ([.6, .4] if t[-1] == 0 else [.3, .7])]
r = beam(flat, [0, 0, 0], 2, 1, 4); assert r == ([([0], -.510826), ([1], -.916291)], 1, 2), r
r = beam(flat, [0, 0, 0], 2, 3, 4); assert r[0][0] == ([0, 0, 0], -1.532477) and r[0][1] == ([1, 1, 1], -1.629641), r
r = beam(flat, [1] * 8, 1, 8, 4); assert r[1:] == (0, 4) and r[0] == [([1] * 8, -2.8534)], r
same = lambda t: [math.log(.25)] * 4
r = beam(same, [0] * 5, 4, 2, 4); assert r[1] == 6 and r[2] == 5 and [t for t, _ in r[0]] == [[0, 0], [0, 1], [0, 2], [0, 3]], r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m02-l06 title="Guessing in a tree"
Instead of one chain, a draft can suggest a **tree**: several alternatives for the next token, each with its own continuation. The target checks all nodes in one step.

A tree is a list of nodes `(parent, token)`; `parent` is the index of an earlier node, or −1 for a direct continuation of the text.

1. `mask(tree, n)`: a list of lists of `bool` (len(tree) rows × (n + len(tree)) columns): which tokens may each node see? All `n` tokens of the text, all its ancestors and itself; no siblings or other branches.
2. `positions(tree, n)`: the position of each node (direct continuations have position `n`).
3. `walk(tree, best)`: greedy check. `best[0]` is the target's most likely token after the text, `best[i + 1]` the one after node `i`. Follow the tree as long as a child has the wanted token (if several: the smallest index). Return `(accepted node indices, final token of the target)`.
4. `grow(probability, budget)`: builds the tree with the largest expected gain. `probability(path)` returns a dict token → acceptance probability for the next token after `path` (tuple of tokens from the root). The value of a node is the product of the probabilities along its path. Choose the `budget` nodes with the largest values (each only after its parent; ties: the node that was discovered first; children are discovered in the order of the dict, when their parent is chosen). Return `(tree in the order of choice, expected number of accepted tokens rounded to 6 places)`.

@@starter
def mask(tree, n):
    pass


def positions(tree, n):
    pass


def walk(tree, best):
    pass


def grow(probability, budget):
    pass

@@check
T = [(-1, 5), (-1, 7), (0, 1), (0, 2), (3, 9), (1, 1)]
m = mask(T, 2); assert m[0] == [True] * 3 + [False] * 5 and m[4] == [True, True, True, False, False, True, True, False] and [sum(r) for r in m] == [3, 3, 4, 4, 5, 4] and all(type(x) is bool for r in m for x in r)
assert positions(T, 2) == [2, 2, 3, 3, 4, 3] and positions([], 9) == []
assert walk(T, [5, 2, 0, 0, 9, 4, 0]) == ([0, 3, 4], 4) and walk(T, [7, 0, 8, 0, 0, 0, 0]) == ([1], 8) and walk(T, [6, 0, 0, 0, 0, 0, 0]) == ([], 6) and walk([], [3]) == ([], 3)
P = lambda path: {1: .6, 2: .3} if len(path) < 3 else {}
t, e = grow(P, 5); assert t == [(-1, 1), (0, 1), (-1, 2), (1, 1), (0, 2)] and e == 1.656, (t, e)
t, e = grow(lambda p: {len(p): .9}, 4); assert t == [(-1, 0), (0, 1), (1, 2), (2, 3)] and e == round(.9 + .81 + .729 + .6561, 6)
t, e = grow(P, 1000); assert len(t) == 14 and e == round(.9 + .81 + .729, 6)
print("✓ Challenge 3 passed")
