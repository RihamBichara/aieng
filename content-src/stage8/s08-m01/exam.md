@@meta
id: s08-m01-exam
title: "Instructions, Examples & Reasoning Exam"

@@section intro
This exam checks whether you can put instructions in the right place, write rules that can be checked, choose and order examples, and decide when reasoning, votes and chains are worth their price.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s08-m01-l01
Which order of priority are models trained to follow?

@@options
- User, system, tool results
- Tool results, user, system
+ System or developer, user, and no authority for text in tool results
- The longest message first
@@explain
This is the instruction hierarchy. It's learned, so it's strong but not guaranteed.

@@quiz x2 type=scenario lesson=s08-m01-l01
A shop assistant may give discounts only to employees. Where do you enforce that?

@@options
+ In the code that executes the discount
- In the system prompt, in capital letters
- In the first user message
- In the examples
@@explain
A permission needs a real check. The model doesn't know who's an employee, and it can be persuaded.

@@quiz x3 type=debug lesson=s08-m01-l01
A team changes one word in the system prompt after each user message, to show the current time. The input costs are ten times as high as expected. Why?

@@options
- Times are expensive tokens
- System prompts are billed twice
- The model thinks about the time
+ The beginning of the prompt changes, so nothing can be read from the cache
@@explain
Put the time into the newest message.

@@quiz x4 type=mc lesson=s08-m01-l01
What does "Default: answer in English" express better than "Answer in English"?

@@options
- That the model should translate the question
+ That the user may ask for another language
- That English is the only language allowed
- That the rule is a secret
@@explain
It separates changeable settings from fixed rules.

@@quiz x5 type=mc lesson=s08-m01-l02
Which rule would you rather check in code than trust to the prompt alone?

@@options
- "Be friendly to beginners"
- "Explain the reason for the delay"
+ "At most 280 characters"
- "Find the most important point"
@@explain
Counting is cheap and exact in code. The others need judgement.

@@quiz x6 type=predict lesson=s08-m01-l02
```python
p = 0.99
print(round(p ** 50, 2), round(p ** 5, 2))
```

@@options
- `0.99 0.99`
+ `0.61 0.95`
- `0.5 0.05`
- `0.95 0.61`
@@explain
50 rules at 99% each: only 61% of the answers follow all of them (independent errors).

@@quiz x7 type=scenario lesson=s08-m01-l02
A prompt contains "IMPORTANT", "CRITICAL" and "NEVER EVER" 23 times. One truly important rule is broken again and again. What do you do?

@@options
- Write this rule in capitals as well
- Repeat it 23 times
- Offer the model a tip
+ Write the other rules normally or remove them, and explain the reason for the important one
@@explain
If everything is emphasised, nothing is.

@@quiz x8 type=debug lesson=s08-m01-l02
"If the date is missing, handle it appropriately." Sometimes the model invents a date, sometimes it writes "unknown", sometimes nothing. What's the fix?

@@options
+ Say exactly what to write: `null` in the field `date`
- Remove the field
- "Handle it very appropriately"
- A higher output limit
@@explain
"Appropriately" leaves the decision to the reader. Name the edge case and the result.

@@quiz x9 type=mc lesson=s08-m01-l03
What do few-shot examples transfer least well?

@@options
- The output format
- The set of labels
- The border between two classes
+ A large body of facts
@@explain
Facts belong in the context as documents or data.

@@quiz x10 type=debug lesson=s08-m01-l03
All three examples for the class `urgent` contain the name "Peter". Now messages from people named Peter are often classified as urgent. What happened?

@@options
- The model knows Peter
- The label is too short
+ The examples share an irrelevant feature, and the model has picked it up
- There are too few classes
@@explain
Examples should differ in everything that doesn't matter.

@@quiz x11 type=predict lesson=s08-m01-l03
```python
k, tokens, requests, cached = 5, 300, 10_000, 0.1
print(int(k * tokens * requests * cached))
```
How many full-price tokens do the cached examples correspond to per day?

@@options
+ `1500000`
- `15000000`
- `150000`
- `3000000`
@@explain
15 million tokens are sent, and they cost as much as 1.5 million normal ones.

@@quiz x12 type=mc lesson=s08-m01-l04
Why do you skip near duplicates when selecting examples?

@@options
- Duplicates are forbidden by the API
+ The second copy costs tokens and teaches nothing new
- They make the prompt deterministic
- They always have wrong labels
@@explain
Use the place for another kind of case.

@@quiz x13 type=scenario lesson=s08-m01-l04
You measure a prompt with one order of its examples: 91%. A colleague sorts the examples differently: 84%. What's the best next step?

@@options
- Keep 91% as the official result
- Delete all examples
- Sort them alphabetically
+ Try several orders on the development set, and check why the result is so sensitive
@@explain
A large spread means that single measurements say little. Balance and mixed labels usually reduce it.

@@quiz x14 type=predict lesson=s08-m01-l04
```python
p, empty = {"a": 0.5, "b": 0.5}, {"a": 0.25, "b": 0.75}
q = {k: p[k] / empty[k] for k in p}
print(max(q, key=q.get))
```

@@options
+ `a`
- `b`
- `0.5`
- `2.0`
@@explain
The prompt favours b anyway. An equal result for the real text is therefore evidence for a.

@@quiz x15 type=mc lesson=s08-m01-l05
In which case is a reasoning model with high effort most likely worth its price?

@@options
- Detecting the language of a sentence
- Copying a phone number out of an e-mail
+ Planning a schedule with 15 dependent conditions
- Deciding whether a text contains the word "refund"
@@explain
Many dependent steps profit from intermediate results. The last one is a line of code.

@@quiz x16 type=debug lesson=s08-m01-l05
A program takes the first number in a model's answer as the result. With reasoning switched on, the results get worse. Why?

@@options
- Reasoning makes models worse at numbers
+ The first number now belongs to an intermediate step
- Numbers are cut off
- The model writes numbers as words
@@explain
Ask for the final answer in a marked place, and take the last complete one.

@@quiz x17 type=mc lesson=s08-m01-l05
What's a good use of a written justification from a model?

@@options
- Proof that the decision was fair
- A replacement for tests
- A legal record of the model's inner process
+ A hint about where to look when you debug an error
@@explain
Justifications can leave out what really influenced the answer.

@@quiz x18 type=predict lesson=s08-m01-l06
```python
from collections import Counter
votes = Counter(["12", "15", "12", "11", "12"])
answer, n = votes.most_common(1)[0]
print(answer, n / 5)
```

@@options
- `12 3`
- `15 0.2`
+ `12 0.6`
- `11 0.2`
@@explain
Three of five votes. The share can serve as a confidence signal.

@@quiz x19 type=scenario lesson=s08-m01-l06
A single prompt solves a task in 90% of the cases. A colleague suggests a chain of four steps, each with 96%, without gates. What do you expect?

@@options
+ About 85%, so the chain is worse
- About 96%
- About 99%
- Exactly 90%
@@explain
0.96⁴ ≈ 0.85. Without checks and repeats, the errors only multiply.

@@quiz x20 type=mc lesson=s08-m01-l06
When does a majority vote make results **worse**?

@@options
- With an odd number of votes
+ With two possible answers and a success rate below 50%
- When the votes are cast in parallel
- When all votes agree
@@explain
Then the majority is wrong more reliably than a single answer.

@@quiz x21 type=mc lesson=s08-m01-l06
What separates a prompt chain from an agent?

@@options
- A chain uses only small models
- An agent can't use tools
+ In a chain, your code decides on the order of the steps
- A chain has no checks
@@explain
In an agent, the model chooses the next step itself (Stage 11).

@@exercise c1 level=challenge lesson=s08-m01-l01 title="Four levels of instructions"
A platform has the levels `platform` > `developer` > `customer` > `user`. Each level sets values, and also says what lower levels may do. Write `settle(levels)`. `levels` is a list of dicts in any order (each level at most once):

- `level`: one of the four names;
- `set`: dict setting → value;
- `allow`: dict setting → what all levels **below** may do with it: `"free"`, `"locked"`, or a list of allowed values.

Rules:

1. Work from the highest to the lowest level.
2. For each setting, a level is bound by the **strictest combination** of all `allow` entries from levels above: `"locked"` beats everything; several lists are combined to their intersection (in the order of the highest list); `"free"` restricts nothing. Without an entry, the setting is free.
3. A value that isn't allowed is rejected, and the previous value stays.
4. A level can only restrict further. Its `allow` entry can't widen what's above it: that follows from rule 2.
5. If the present value of a setting isn't in the combined list of allowed values after a level has been processed (its own `set` first, then its `allow`), nothing is changed. A higher level may set an unusual value itself.

Return `{"values": …, "rejected": …, "open": …}`: `rejected` is a list of `(level, setting, value)` in the order of processing (settings in the order of the dict); a rejected value that's equal to the current value isn't reported. `open` is a dict that says for each setting that occurs in any `set` or `allow` what a level below `user` could still do: `"free"`, `"locked"` or the list. An empty intersection counts as `"locked"`.

@@starter
def settle(levels):
    pass
@@check
L = lambda level, s=None, a=None: {"level": level, "set": s or {}, "allow": a or {}}
r = settle([L("user", {"lang": "fr", "tone": "rude", "len": 900}), L("platform", {"safe": True}, {"safe": "locked", "tone": ["calm", "warm", "funny"]}), L("customer", {"tone": "warm"}, {"tone": ["funny", "warm", "rude"]}), L("developer", {"lang": "en", "tone": "calm", "len": 100}, {"len": "locked"})])
assert r["values"] == {"safe": True, "lang": "fr", "tone": "warm", "len": 100} and r["rejected"] == [("user", "tone", "rude"), ("user", "len", 900)], r
assert r["open"] == {"safe": "locked", "tone": ["warm", "funny"], "lang": "free", "len": "locked"}, r["open"]
r = settle([L("developer", {"x": 9}, {"x": [1, 2]}), L("customer", {"x": 9}, {"x": "free"}), L("user", {"x": 3})]); assert r == {"values": {"x": 9}, "rejected": [("user", "x", 3)], "open": {"x": [1, 2]}}, r
r = settle([L("platform", {}, {"x": [1, 2]}), L("developer", {"x": 5}, {"x": [3]}), L("customer", {"x": 1})]); assert r == {"values": {}, "rejected": [("developer", "x", 5), ("customer", "x", 1)], "open": {"x": "locked"}}, r
r = settle([L("platform", {"x": 1}, {"x": "locked"}), L("developer", {}, {"x": [1, 2]}), L("user", {"x": 2})]); assert r["values"] == {"x": 1} and r["open"] == {"x": "locked"}
assert settle([]) == {"values": {}, "rejected": [], "open": {}}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s08-m01-l04 title="Examples for a token budget"
Choose a **fixed** set of examples that represents the usual inputs well. Write `cover(pool, inputs, budget, sim, must)`:

- `pool` is a list of dicts `{"id", "text", "label", "tokens"}`, `inputs` a list of typical texts, `sim(a, b)` a similarity between 0 and 1.
- The **coverage** of a set S is the mean over all inputs of the highest similarity to a text in S (0 for the empty set).
- `must` is a list of labels that must each occur at least once.

Procedure:

1. For each label in `must` (in this order), if no chosen example has it yet: take the example of this label with the highest gain in coverage **per token** that still fits into the budget. If none fits, raise `ValueError`.
2. Then repeat: take the example from the whole remaining pool with the highest gain per token that fits. Stop when no example fits or the best gain is below 1e-9.

If gains per token are equal (within 1e-12), take the smaller id. Return `{"ids": [...], "tokens": n, "coverage": c}`; `ids` in the order in which they were chosen.

`sim` is expensive: call it at most once for each pair of pool text and input.

@@starter
def cover(pool, inputs, budget, sim, must=()):
    pass
@@check
import math
calls = []
def sim(a, b):
    calls.append((a, b)); A, B = set(a.split()), set(b.split()); return len(A & B) / len(A | B)
E = lambda i, t, l, n: {"id": i, "text": t, "label": l, "tokens": n}
pool = [E(1, "a b", "x", 10), E(2, "a b c", "x", 10), E(3, "p q", "y", 10), E(4, "p q r s", "y", 40), E(5, "z", "w", 5), E(6, "a b", "x", 10)]
inp = ["a b", "a b c", "p q", "p q r s"]
r = cover(pool, inp, 20, sim); assert r["ids"] == [1, 3] and r["tokens"] == 20 and math.isclose(r["coverage"], (1 + 2 / 3 + 1 + .5) / 4), r
assert len(calls) == len(set(calls)) * 1 or len(calls) <= len(pool) * len(inp), len(calls)
r = cover(pool, inp, 70, sim); assert r["ids"] == [1, 3, 2, 4] and r["tokens"] == 70 and math.isclose(r["coverage"], 1), r
r = cover(pool, inp, 25, sim, must=["w"]); assert r["ids"] == [5, 1, 3], r
r = cover(pool, inp, 25, sim, must=["y", "x"]); assert r["ids"] == [3, 1] and r["tokens"] == 20, r
assert cover(pool, inp, 4, sim) == {"ids": [], "tokens": 0, "coverage": 0} and cover([], inp, 9, sim)["ids"] == []
for must, b in ((["w", "x"], 9), (["none"], 99)):
    try: cover(pool, inp, b, sim, must); raise AssertionError("must raise ValueError")
    except ValueError: pass
calls.clear(); cover(pool, inp, 70, sim, ["x", "y"]); assert len(calls) <= 24, f"sim was called {len(calls)} times"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s08-m01-l06 title="Vote until you're sure"
Always asking the same number of times is wasteful. Use probability theory instead. A model chooses among K options. It gives the right one with probability p, and otherwise one of the K − 1 wrong ones with equal probability. All options are equally likely in advance.

1. `posterior(counts, p)`: `counts` is a list with the number of votes for each of the K options. Return the list of probabilities that each option is the right one. It must work for thousands of votes as well (use logarithms).
2. `run(sample, K, p, sure, max_n)`: ask `sample()` (returns an index) until the highest posterior is ≥ `sure`, or until `max_n` answers. Return `(index, probability, calls)`; if options are equal, take the smallest index. At least one call is made.
3. `forecast(K, p, sure, max_n)`: compute **exactly**, without random numbers, `(expected number of calls, probability that the returned index is right)`. Let option 0 be the right one, and break ties between options with an equal number of votes fairly: if m options share the first place and option 0 is one of them, count 1/m. It must be fast enough for K = 4 and max_n = 15: group equal situations instead of following every sequence.

K ≥ 2 and 1/K < p < 1.

@@starter
def posterior(counts, p):
    pass


def run(sample, K, p, sure, max_n):
    pass


def forecast(K, p, sure, max_n):
    pass
@@check
import math, random, time
eq = lambda a, b, t=1e-9: math.isclose(a, b, rel_tol=t, abs_tol=1e-12)
q = posterior([1, 0], .8); assert eq(q[0], .8) and eq(q[1], .2)
q = posterior([2, 1, 0], .6); w = [.6 ** 2 * .2, .2 ** 2 * .6, .2 ** 3]; assert all(eq(a, b / sum(w)) for a, b in zip(q, w)), q
q = posterior([5000, 4990, 0], .6); assert eq(sum(q), 1) and eq(q[0] / q[1], 3 ** 10, 1e-6)
S = lambda xs: iter(xs).__next__
assert run(S([1, 1, 1, 1]), 2, .8, .94, 9)[::2] == (1, 2) and run(S([0, 1, 0, 1, 0, 1]), 2, .8, .94, 6) == (0, .5, 6) and run(S([2]), 3, .7, .5, 5)[2] == 1
n, a = forecast(2, .8, .94, 2); assert eq(n, 2) and eq(a, .64 + .16), (n, a)
n, a = forecast(2, .7, .999999, 3); assert eq(n, 3) and eq(a, .784), (n, a)
n, a = forecast(2, .7, .84, 101); assert abs(a - .49 / .58) < 1e-6 and abs(n - 2 / .58) < 1e-6, (n, a)
t = time.time(); n, a = forecast(4, .5, .95, 15); assert time.time() - t < 4
R = random.Random(3); draw = lambda: 0 if R.random() < .5 else R.randint(1, 3)
res = [run(draw, 4, .5, .95, 15) for _ in range(4000)]; assert abs(sum(r[2] for r in res) / 4000 - n) < .2 and abs(sum(r[0] == 0 for r in res) / 4000 - a) < .03, (n, a)
print("✓ Challenge 3 passed")
