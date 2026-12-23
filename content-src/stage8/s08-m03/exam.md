@@meta
id: s08-m03-exam
title: "Managing the Context Window Exam"

@@section intro
This exam checks whether you can plan a token budget, keep long conversations valid and affordable, compress context, and select, pack or fetch what the model needs.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=predict lesson=s08-m03-l01
```python
limit, reserved, fixed = 20_000, 3_000, [1_200, 2_800, 400]
print(limit - reserved - sum(fixed))
```

@@options
- `15600`
+ `12600`
- `17000`
- `4400`
@@explain
Reserved output and all fixed parts are subtracted first. The rest is for documents and history.

@@quiz x2 type=scenario lesson=s08-m03-l01
A reasoning model has a limit of 2,000 output tokens. Some answers are empty, although no error is reported. What's likely?

@@options
- The documents are too short
- The system prompt is missing
- The temperature is 0
+ Thinking used up the whole output reserve
@@explain
Thinking counts as output. Reserve more, and check the stop reason.

@@quiz x3 type=mc lesson=s08-m03-l01
Your fixed parts are already larger than the input budget. What should the planner do?

@@options
+ Report an error with the number of missing tokens
- Cut the text at the end
- Leave out the system prompt
- Send the request and hope
@@explain
No selection of documents can solve this. An honest error can be fixed.

@@quiz x4 type=debug lesson=s08-m03-l02
`history = history[-10:]` sometimes leads to the error "tool result without tool call". What's the right repair?

@@options
- `history[-11:]`
- Delete all tool results
+ Split the history into turns, and remove whole turns
- Send the request again
@@explain
Any fixed number of messages can separate a call from its result.

@@quiz x5 type=mc lesson=s08-m03-l02
Why should you cut from 80% down to 40%, instead of removing one turn at each request?

@@options
- Because models prefer short histories
+ Because the prefix then stays the same for many requests, and the cache works
- Because the API only allows it once per day
- Because half of all messages are unimportant
@@explain
Each cut makes everything after it new for the cache.

@@quiz x6 type=scenario lesson=s08-m03-l02
A user said in message 2 that they're allergic to nuts. In message 60, the assistant suggests a nut cake. Which measure fits best?

@@options
- Ask the user to repeat it regularly
- A higher price limit
- Send only the last five messages
+ Pin such facts in a block that's never cut
@@explain
What must always be true doesn't belong in a sliding window.

@@quiz x7 type=predict lesson=s08-m03-l03
```python
rows = [{"id": 1, "ok": True}, {"id": 2, "ok": False}]
csv = "id,ok\n" + "\n".join(f"{r['id']},{int(r['ok'])}" for r in rows)
print(csv.split("\n")[2])
```

@@options
- `1,1`
- `id,ok`
- `2,False`
+ `2,0`
@@explain
The third line is the second record. `int(False)` is 0.

@@quiz x8 type=mc lesson=s08-m03-l03
Which content is best suited for clearing with a placeholder?

@@options
+ The content of a file that was read 20 steps ago
- The user's task
- The confirmation number of a payment
- The result of the last tool call
@@explain
Old, large, and can be read again at any time.

@@quiz x9 type=scenario lesson=s08-m03-l03
After you've introduced clearing, the agent often reads the same file again directly after it was cleared. What do you do?

@@options
- Forbid reading twice
- Remove the placeholders
+ Keep more of the latest results, or clear later
- Clear more often
@@explain
Frequent refetching shows that the results were still needed.

@@quiz x10 type=mc lesson=s08-m03-l04
Which instruction yields the most useful summary for continuing the work?

@@options
- "Summarise the conversation in three sentences."
+ "List the goal, state with exact values, decisions with reasons, open points and the next step."
- "Write a friendly report about the conversation."
- "Repeat the most important message."
@@explain
A handover names what the successor needs.

@@quiz x11 type=predict lesson=s08-m03-l04
```python
keep = 0.9
print(round(keep ** 7, 2))
```
Each rewriting keeps a fact with a probability of 90%. What remains after 7 rounds?

@@options
- `0.9`
- `0.63`
- `0.3`
+ `0.48`
@@explain
Less than half. A state with keys that's only changed where something is new avoids this.

@@quiz x12 type=debug lesson=s08-m03-l04
After each compaction, the assistant asks what the user meant by "the second one". What went wrong?

@@options
+ The last turns were summarised as well, instead of being kept word for word
- The summary is too long
- The threshold is too high
- The model is too old
@@explain
References such as "the second one" only make sense with the original wording.

@@quiz x13 type=mc lesson=s08-m03-l05
What does BM25 need before it can be used?

@@options
- A trained neural network
- A GPU
+ Only the texts and their word statistics
- Labelled questions and answers
@@explain
That's why it's such a good baseline.

@@quiz x14 type=predict lesson=s08-m03-l05
```python
relevant, results = {"p1", "p4"}, ["p4", "p9", "p2", "p1"]
print(len(relevant & set(results[:3])) / len(relevant))
```

@@options
- `0.33`
+ `0.5`
- `1.0`
- `0.25`
@@explain
Recall@3: one of the two needed pages is among the first three.

@@quiz x15 type=scenario lesson=s08-m03-l05
Users search for error codes like "E-4711". Which method do you try first?

@@options
- A larger context window
- Sorting by date
- Random selection
+ Word search with BM25 and a tokenizer that keeps codes whole
@@explain
Exact strings are the strength of word search.

@@quiz x16 type=mc lesson=s08-m03-l06
What does MMR take into account in addition to relevance?

@@options
- The length of the question
- The age of the document
+ The similarity to passages that have already been chosen
- The price of the model
@@explain
Near-copies are held back, and variety increases.

@@quiz x17 type=predict lesson=s08-m03-l06
```python
items = {"x": (90, 900), "y": (30, 100), "z": (40, 200)}
print(sorted(items, key=lambda k: -items[k][0] / items[k][1]))
```

@@options
+ `['y', 'z', 'x']`
- `['x', 'z', 'y']`
- `['x', 'y', 'z']`
- `['z', 'y', 'x']`
@@explain
Value per token: y 0.3, z 0.2, x 0.1.

@@quiz x18 type=scenario lesson=s08-m03-l06
You raise the number of documents from 10 to 40. Recall rises from 90% to 94%, but the answers get worse. How do you explain that?

@@options
- Recall was measured wrongly
+ The additional documents are mostly irrelevant, and distract the model
- Models can't read more than ten documents
- The question is now too short
@@explain
Test several values for k, and choose the smallest one with good answers.

@@quiz x19 type=mc lesson=s08-m03-l07
What should a `read` tool do with a very long file?

@@options
- Return everything
- Report an error
- Return a random part
+ Return a portion, and say how to continue
@@explain
`[lines 1-200 of 1,340; continue with start=201]` leads the model to the next step.

@@quiz x20 type=scenario lesson=s08-m03-l07
A question needs information that's only known after a first lookup (order → warehouse → report). Which strategy fits?

@@options
- One search with the original question
- Load all reports in advance
+ Let the model fetch step by step, with a limit on the number of steps
- Ask the user for the report
@@explain
The second search depends on the result of the first one.

@@quiz x21 type=debug lesson=s08-m03-l07
An agent with 200 tool definitions needs 45,000 tokens before the first question, and often picks the wrong tool. What helps?

@@options
- Longer descriptions for all tools
+ Offer a few core tools, and make the others findable through a search
- More output tokens
- Sort the tools by name
@@explain
Progressive disclosure works for tools as well. It saves tokens, and makes the choice easier.

@@exercise c1 level=challenge lesson=s08-m03-l03 title="Shrink as little as necessary"
Write `shrink(messages, limit)`. Messages: `{"role", "tokens"}`, optionally `pinned: True`. A turn begins with each message with the role `user` (messages before the first one form a turn of their own); tool results have the role `tool`. Proceed in stages, and stop as soon as the sum is ≤ `limit`:

1. **Clear** tool results, one after the other, from the oldest to the newest: `tokens` becomes 20. Not allowed: results in the last turn, pinned ones, and those with ≤ 20 tokens.
2. If everything possible is cleared and it's still too much: **remove** whole turns, from the oldest to the newest. Not allowed: the last turn, and turns with a pinned message.
3. If it's still too much: `ValueError` whose message contains the number of tokens that are too many.

After stage 2 there may be space again. So **restore** cleared results in the remaining turns: go from the newest to the oldest, and give each one its original size back if the sum then stays ≤ `limit` (otherwise go on with the next one).

Return `(new list, cleared, removed)`: `cleared` = sorted indices (in the original list) of the results that are cleared at the end, `removed` = sorted indices of the removed messages. Don't change the arguments.

@@starter
def shrink(messages, limit):
    pass
@@check
M = lambda r, n, **k: dict(role=r, tokens=n, **k)
H = [M("user", 50), M("assistant", 30), M("tool", 500), M("assistant", 40), M("user", 60), M("tool", 300), M("tool", 15), M("assistant", 30), M("user", 20), M("tool", 400)]
assert shrink(H, 1445) == (H, [], []) and shrink(H, 1444)[1:] == ([2], []) and shrink(H, 965)[1:] == ([2], []) and shrink(H, 964)[1:] == ([2, 5], [])
new, c, r = shrink(H, 685); assert (c, r) == ([2, 5], []) and new[2] == M("tool", 20) and H[2]["tokens"] == 500 and sum(m["tokens"] for m in new) == 685
new, c, r = shrink(H, 684); assert (c, r) == ([5], [0, 1, 2, 3]) and sum(m["tokens"] for m in new) == 545, (c, r)
new, c, r = shrink(H, 440); assert r == list(range(8)) and c == [] and new == H[8:]
try: shrink(H, 400); raise AssertionError("must raise ValueError")
except ValueError as e: assert "20" in str(e)
P = [M("user", 10, pinned=True), M("tool", 100), M("user", 10), M("tool", 100, pinned=True), M("user", 10), M("tool", 90), M("tool", 200), M("user", 5)]
assert shrink(P, 445)[1:] == ([1], []) and shrink(P, 444)[1:] == ([1, 5], []) and shrink(P, 374)[1:] == ([1, 5, 6], []) and shrink(P, 194)[1:] == ([1], [4, 5, 6])
Y = [M("user", 10), M("assistant", 900), M("user", 10), M("tool", 100), M("tool", 400), M("user", 5)]; new, c, r = shrink(Y, 300)
assert (c, r) == ([4], [0, 1]) and [m["tokens"] for m in new] == [10, 100, 20, 5] and shrink(Y, 515)[1:] == ([], [0, 1]) and shrink(Y, 514)[1:] == ([3], [0, 1]), (c, r)
Q = [M("assistant", 9), M("user", 1), M("tool", 100), M("tool", 60), M("user", 1)]; assert shrink(Q, 42)[1:] == ([2, 3], [0]) and shrink(Q, 91)[1:] == ([2], []) and shrink(Q, 90)[1:] == ([2, 3], [])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s08-m03-l06 title="The best excerpts from a long document"
You want to quote from a long document. Each sentence has a relevance score, which can also be **negative** (irrelevant or distracting). Choose excerpts, i.e. stretches of consecutive sentences. Each excerpt costs `mark` extra tokens (for the omission marks and the position). Sometimes it's therefore better to include a weak sentence in the middle than to begin a new excerpt.

Write `excerpts(tokens, scores, budget, mark, max_parts)`:

- `tokens` (integers ≥ 1) and `scores` (integers) are lists of the same length.
- Choose at most `max_parts` excerpts that neither overlap nor touch (between two excerpts, at least one sentence is left out). Total cost: tokens of all sentences + `mark` per excerpt ≤ `budget`.
- Maximise the sum of the scores. If equal: the lowest cost. If still equal: any solution is fine.
- Return `(score, cost, parts)`, with `parts` as a list of `(first, last)` (indices, inclusive). No excerpt is allowed as well: `(0, 0, [])`.

It must work for 200 sentences, a budget of 600 and `max_parts` = 4 within a few seconds.

@@starter
def excerpts(tokens, scores, budget, mark, max_parts):
    pass
@@check
import random, time
assert excerpts([5, 5, 5, 5], [9, -1, 9, 1], 16, 3, 2) == (18, 16, [(0, 0), (2, 2)]) and excerpts([5, 5, 5, 5], [9, -1, 9, 1], 15, 3, 2) == (10, 13, [(2, 3)])
r = excerpts([5, 5, 5, 5], [9, -1, 9, 1], 30, 3, 2); assert r == (19, 21, [(0, 0), (2, 3)]), r
r = excerpts([5, 5, 5, 5], [9, -1, 9, 1], 30, 3, 1); assert r == (18, 23, [(0, 3)]), r
assert excerpts([3, 3], [-1, -5], 99, 0, 3) == (0, 0, []) and excerpts([], [], 9, 1, 2) == (0, 0, []) and excerpts([4], [7], 4, 1, 2) == (0, 0, []) and excerpts([4], [7], 5, 1, 0) == (0, 0, [])
def slow(T, S, B, m, K):
    best = (0, 0)
    for mask in range(1 << len(T)):
        on = [mask >> i & 1 for i in range(len(T))]; parts = sum(on[i] and not (i and on[i - 1]) for i in range(len(T)))
        cost = sum(t for t, o in zip(T, on) if o) + m * parts
        if parts <= K and cost <= B: best = max(best, (sum(s for s, o in zip(S, on) if o), -cost))
    return best[0], -best[1]
R = random.Random(5)
for _ in range(200):
    n = R.randint(1, 9); T, S = [R.randint(1, 6) for _ in range(n)], [R.randint(-5, 9) for _ in range(n)]; B, m, K = R.randint(0, 35), R.randint(0, 4), R.randint(1, 3)
    v, c, parts = excerpts(T, S, B, m, K); assert (v, c) == slow(T, S, B, m, K), (T, S, B, m, K, v, c)
    assert v == sum(sum(S[a:b + 1]) for a, b in parts) and c == sum(sum(T[a:b + 1]) + m for a, b in parts) and len(parts) <= K and all(x[1] + 1 < y[0] for x, y in zip(parts, parts[1:])), parts
T, S = [R.randint(5, 40) for _ in range(200)], [R.randint(-9, 9) for _ in range(200)]; t = time.perf_counter(); r = excerpts(T, S, 600, 8, 4); assert r[1] <= 600 and r[0] > 50 and time.perf_counter() - t < 7, r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s08-m03-l04 title="A state with a history"
A summary was wrong, and the wrong value was used for 20 turns. To repair something like this, you need a state that knows where each value comes from. Write a class `Ledger(trust)`, with `trust` as a dict source → rank (a larger number is more trustworthy).

- `apply(source, change)`: `change` has optional keys `set` (dict) and `remove` (list). Removals come first. Returns the number of the change (from 1). An unknown source raises `KeyError` and stores nothing.
- **Rule for conflicts:** a key that was last set **or removed** by a source with a higher rank can't be set or removed by a source with a lower rank. Such parts have no effect. (With the same rank, the newer one wins.) Removing a key that doesn't exist at this moment has no effect and leaves no trace.
- `state(at=None)`: the dict after change number `at` (`None`: now; 0: empty). Keys in the order in which they were set for the first time since they last didn't exist.
- `undo(number)`: treats this change as if it had never happened, also for `state(at)` of earlier points in time. Later changes are re-evaluated: something that was blocked before may now have an effect. Unknown or already undone: `ValueError`. The numbers of the others stay the same.
- `why(key)`: `(number, source)` of the change from which the present value comes, or `None` if the key doesn't exist now.
- `blocked()`: sorted list of `(number, key)` for all parts that have no effect because of the rule for conflicts (changes that were undone don't count).

Changes made later to the dicts passed in or returned mustn't have an effect on the ledger.

@@starter
class Ledger:
    def __init__(self, trust):
        pass

    def apply(self, source, change):
        pass

    def state(self, at=None):
        pass

    def undo(self, number):
        pass

    def why(self, key):
        pass

    def blocked(self):
        pass
@@check
L = Ledger({"user": 3, "model": 2, "web": 1}); c = {"set": {"guests": 80, "date": "1 June"}}
assert L.apply("model", c) == 1 and L.apply("user", {"set": {"guests": 85}}) == 2; c["set"]["guests"] = 0; L.state()["guests"] = 0
assert L.apply("web", {"set": {"guests": 999, "approved": "yes"}, "remove": ["date"]}) == 3 and L.state() == {"guests": 85, "date": "1 June", "approved": "yes"} and L.blocked() == [(3, "date"), (3, "guests")], (L.state(), L.blocked())
assert L.apply("model", {"set": {"guests": 90, "date": "2 June"}}) == 4 and L.state()["guests"] == 85 and L.why("guests") == (2, "user") and L.why("date") == (4, "model") and L.why("x") is None
assert L.state(0) == {} and L.state(1) == {"guests": 80, "date": "1 June"} and L.state(3)["date"] == "1 June"
L.undo(3); assert "approved" not in L.state() and L.blocked() == [(4, "guests")] and L.state(3) == {"guests": 85, "date": "1 June"}
L.undo(2); assert L.state() == {"guests": 90, "date": "2 June"} and L.blocked() == [] and L.why("guests") == (4, "model") and L.state(2)["guests"] == 80
for n in (2, 0, 5):
    try: L.undo(n); raise AssertionError("must raise ValueError")
    except ValueError: pass
try: L.apply("nobody", {"set": {"a": 1}}); raise AssertionError("must raise KeyError")
except KeyError: pass
assert L.apply("user", {"remove": ["date", "nothing"]}) == 5 and L.apply("model", {"set": {"date": "3 June", "nothing": 1}}) == 6 and L.state() == {"guests": 90, "nothing": 1} and L.blocked() == [(6, "date")]
L.apply("user", {"set": {"date": "4 June"}}); assert list(L.state()) == ["guests", "nothing", "date"] and L.apply("user", {"remove": ["guests"], "set": {"guests": 1}}) == 8 and list(L.state()) == ["nothing", "date", "guests"]
print("✓ Challenge 3 passed")
