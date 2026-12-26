@@meta
id: s23-m03-exam
title: "Explain It, Design It Exam"

@@section intro
This exam checks whether you can explain the foundations briefly and in depth, lead a design conversation, and change a design sensibly.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=scenario lesson=s23-m03-l01
"What's overfitting?" Which start is the strongest?

@@options
- "There are three terms: bias, variance and noise."
+ "The model has learnt the training data by heart. You see it from the gap to new data."
- "A very important topic in machine learning."
- "The opposite of underfitting."
@@explain
Answer first, then how you notice it, then your example.

@@quiz x2 type=predict lesson=s23-m03-l01
```python
tp, fp, fn = 30, 10, 20
print(tp / (tp + fp), tp / (tp + fn))
```

@@options
- `0.6 0.75`
- `0.5 0.6`
+ `0.75 0.6`
- `0.75 0.5`
@@explain
Precision: of 40 alarms, 30 are true. Recall: of 50 cases, 30 were found.

@@quiz x3 type=mc lesson=s23-m03-l01
"Our classifier has 96% accuracy." What do you ask first?

@@options
+ "How frequent is the most frequent class?"
- "Which framework?"
- "How long did the training take?"
- "Can we get to 97%?"
@@explain
With 95% for the most frequent class, 96% is hardly anything.

@@quiz x4 type=debug lesson=s23-m03-l01
Sales are predicted. The data was shuffled at random, and the test looks excellent. In use, the model fails. Why?

@@options
- Too little shuffling
- The model is too large
- Sales can't be predicted
+ Because of the shuffling, the model saw days after the ones it was tested on
@@explain
With data over time: train on the past, test on the future.

@@quiz x5 type=mc lesson=s23-m03-l01
You don't know a concept. Which answer is best?

@@options
- Say something general with confidence
+ "I don't know. I'd find out like this: …"
- "Nobody needs that"
- Silence
@@explain
The way of finding out is what they want to see.

@@quiz x6 type=mc lesson=s23-m03-l02
What's the "third spade" of a question about tokens?

@@options
- The exact definition of BPE
- The name of the tokenizer library
+ "For our Arabic texts, this means a different budget per question, and I've measured how much"
- The year of the paper
@@explain
What follows for a product or a decision.

@@quiz x7 type=predict lesson=s23-m03-l02
```python
params, bytes_each, layers = 7e9, 2, 32
print(params * bytes_each / 1e9, params * 0.5 / 1e9)
```

@@options
- `14.0 7.0`
+ `14.0 3.5`
- `3.5 14.0`
- `448.0 3.5`
@@explain
16 bits are 2 bytes, 4 bits half a byte. The number of layers isn't needed for the weights.

@@quiz x8 type=scenario lesson=s23-m03-l02
A manager asks: "Can't we simply switch off the hallucinations?" What do you say?

@@options
- "Yes, with temperature 0"
- "No, forget about AI"
- "In the next version"
+ "Not completely. We can show sources, allow it to say 'I don't know', and measure how often it's still wrong"
@@explain
Honest about the limit, and a way to deal with it.

@@quiz x9 type=mc lesson=s23-m03-l02
When is fine-tuning the more suitable answer?

@@options
+ When a certain form or tone is missing, prompts aren't enough, and there are good examples
- When prices change daily
- When you need to show sources
- When there are no examples
@@explain
Practise behaviour, look up knowledge.

@@quiz x10 type=debug lesson=s23-m03-l02
Your `softmax([1000, 1001])` returns `nan`. What's the repair?

@@options
- Use a larger data type
- Round the inputs
+ Subtract the maximum before `exp`
- Raise the temperature to 0
@@explain
The result stays the same mathematically, and the largest exponent becomes 0.

@@quiz x11 type=mc lesson=s23-m03-l03
What do you do in the first five minutes of a design interview?

@@options
- Draw the architecture
+ Ask who it's for and what a mistake costs, and say how you're going to use the time
- List technologies
- Wait for instructions
@@explain
Whoever says the plan leads the conversation.

@@quiz x12 type=predict lesson=s23-m03-l03
```python
steps, promise = {"search": 100, "rerank": 200, "model": 800, "check": 300}, 1200
over = sum(steps.values()) - promise
print(over, [s for s, ms in steps.items() if ms >= over])
```

@@options
+ `200 ['rerank', 'model', 'check']`
- `200 ['model']`
- `1400 []`
- `300 ['check', 'model']`
@@explain
200 ms too much. Leaving out one of three steps would be enough, and which one is a decision about quality.

@@quiz x13 type=scenario lesson=s23-m03-l03
Minute 30. You've been talking about vector indexes for 20 minutes. What do you do?

@@options
- Go on, it's going well
- Apologise and start again
- Add a second index
+ "I'll stop here. The whole thing isn't finished yet: failures, quality and costs are missing"
@@explain
Noticing it yourself is better than being interrupted.

@@quiz x14 type=mc lesson=s23-m03-l03
Which part must never be missing in a design with a language model, even if nobody asks?

@@options
- Kubernetes
- A second language
+ How you'd notice that the answers have become worse
- An agent
@@explain
Such a system can be wrong and look perfectly healthy.

@@quiz x15 type=debug lesson=s23-m03-l03
A design for 2 requests per second contains sharding, three regions and a message broker. What's your most useful question?

@@options
- "Which broker?"
+ "Which number requires this part, and what happens if we leave it out?"
- "Why not four regions?"
- "Is that expensive?"
@@explain
Every box needs a reason. Without a number, it's decoration that has to be operated.

@@quiz x16 type=mc lesson=s23-m03-l04
What's the first step when a requirement changes?

@@options
- Exchange the database
- Say "no problem"
- Defend the design
+ Make it precise: how much of what, and for whom?
@@explain
"Ten times as much" hits different parts, depending on what grows.

@@quiz x17 type=predict lesson=s23-m03-l04
```python
uses = {"answers": {"model"}, "tests": {"answers"}, "index": set()}
hit = {"model"}
while True:
    more = {d for d in uses if d not in hit and uses[d] & hit}
    if not more: break
    hit |= more
print(sorted(hit))
```

@@options
- `['answers', 'model']`
- `['answers', 'index', 'model', 'tests']`
+ `['answers', 'model', 'tests']`
- `['model']`
@@explain
The change spreads over two steps. The index stays, and that should be said.

@@quiz x18 type=scenario lesson=s23-m03-l04
"From now on, the assistant should also be able to cancel orders." What do you address?

@@options
- Only a new tool
- A larger model
- More examples in the prompt
+ Approval, a check in the tool itself, repeating without harm, a limit and a record
@@explain
An action has consequences, so it needs its own protection, independent of the model.

@@quiz x19 type=mc lesson=s23-m03-l04
Why do you say what stays the same?

@@options
+ So that it's clear that the change is limited, and that you know the reasons for each part
- To gain time
- Because it's polite
- To avoid questions
@@explain
Half of a good answer is "This isn't affected, because …".

@@quiz x20 type=debug lesson=s23-m03-l04
After the changeover to customer data, there are complete questions with names in the logs. Which step was left out?

@@options
- A faster search
- Compressing the logs
+ Going through all decisions that depended on "no personal data"
- A larger disk
@@explain
The logs are the classic second place.

@@quiz x21 type=scenario lesson=s23-m03-l04
Half the budget. Which part do you **not** cut?

@@options
- The length of the context
+ The evaluation, because without it you don't know what the saving costs
- The size of the model for simple questions
- The number of regions
@@explain
You need the instrument most when you're changing things.

@@exercise c1 level=challenge lesson=s23-m03-l01 title="An honest result"
`rows`: list of dicts `{"group", "day", "truth", "score"}`, `truth` 0 or 1.

- `split(rows, share)` → `(train, test)`: split by group. Order the groups by their **first** day (tie: by name); the last groups go into the test, as few as possible so that the test contains at least `share` of all rows. Rows keep their order. From the training, remove all rows whose day isn't earlier than the first day in the test.
- `counts(rows, threshold)` → `(tp, fp, fn, tn)`; alarm if `score >= threshold`.
- `best_threshold(rows, cost_missed, cost_false)` → the threshold with the lowest cost, chosen from the scores that occur and `inf` (never an alarm); tie: the highest.
- `report(rows, share, cost_missed, cost_false)` → dict: `threshold` (chosen on the **training** part), `precision`, `recall` (on the test, 3 decimals, `None` for division by zero), `cost` (on the test), `cost_never` (on the test, if there's never an alarm).
@@starter
def split(rows, share):
    pass

def counts(rows, threshold):
    pass

def best_threshold(rows, cost_missed, cost_false):
    pass

def report(rows, share, cost_missed, cost_false):
    pass
@@check
from math import inf
r = lambda g, d, t, s: {"group": g, "day": d, "truth": t, "score": s}
R = [r("a", 1, 0, .2), r("b", 2, 1, .9), r("a", 3, 1, .6), r("b", 4, 0, .5), r("c", 5, 1, .55), r("a", 6, 1, .1), r("c", 7, 0, .7), r("d", 6, 1, .95), r("c", 8, 0, .3), r("d", 9, 0, .6)]
tr, te = split(R, .3); assert te == [R[4], R[6], R[7], R[8], R[9]] and tr == R[:4], (len(tr), len(te))
assert split(R, .1)[1] == [R[7], R[9]] and split(R, .1)[0] == [x for x in R if x["day"] < 6 and x["group"] != "d"] and split(R, 1)[0] == []
assert counts(R[:4], .6) == (2, 0, 0, 2) and counts(R[:4], inf) == (0, 0, 2, 2) and counts([], .5) == (0, 0, 0, 0)
assert best_threshold(R[:4], 5, 1) == .6 and best_threshold([r("x", 1, 0, .9)], 5, 1) == inf and best_threshold([r("x", 1, 1, .4), r("x", 1, 0, .8)], 5, 1) == .4 and best_threshold([r("x", 1, 1, .4), r("x", 1, 0, .8)], 1, 1) == inf
assert report(R, .3, 5, 1) == {"threshold": .6, "precision": .333, "recall": .5, "cost": 7, "cost_never": 10}, report(R, .3, 5, 1)
assert report([r("a", 1, 0, .1), r("b", 2, 0, .1)], .5, 5, 1) == {"threshold": inf, "precision": None, "recall": None, "cost": 0, "cost_never": 0}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m03-l02 title="A tiny model, completely explained"
A bigram model: the next token depends only on the last one.

- `train(texts)` → dict `last → dict next → count`; `texts` are lists of tokens; each text starts at `"<s>"` and ends with `"</s>"`.
- `prob(model, last, nxt, vocab, k)` → `(count + k) / (sum + k · vocab)`; an unknown `last` has the sum 0. If the denominator is 0: `0.0`.
- `perplexity(model, texts, vocab, k)` → `exp(−mean ln p)` over all transitions including `"</s>"`, 3 decimals, `inf` if a probability is 0.
- `generate(model, us, temperature, limit)` → list of tokens without `<s>` and `</s>`: starting at `"<s>"`, for each random number from `us` in turn: weights `count ** (1 / temperature)` (temperature 0: the most frequent one, tie: alphabetical), normalised, candidates in **alphabetical** order, the first one at which the running total is greater than `u`. Stops at `"</s>"`, after `limit` tokens, when `us` is used up, or if there's no continuation.
- `memorised(texts, output, n)` → `True` if any `n` consecutive tokens of the output occur consecutively in a training text.
@@starter
def train(texts):
    pass

def prob(model, last, nxt, vocab, k):
    pass

def perplexity(model, texts, vocab, k):
    pass

def generate(model, us, temperature, limit):
    pass

def memorised(texts, output, n):
    pass
@@check
from math import isclose, inf
T = [["the", "cat", "sat"], ["the", "dog", "sat"], ["the", "cat", "ran"]]; M = train(T)
assert M["<s>"] == {"the": 3} and M["the"] == {"cat": 2, "dog": 1} and M["sat"] == {"</s>": 2} and "</s>" not in M and train([[]]) == {"<s>": {"</s>": 1}}
assert isclose(prob(M, "the", "cat", 6, 0), 2 / 3) and isclose(prob(M, "the", "ran", 6, 1), 1 / 9) and isclose(prob(M, "zebra", "x", 6, 1), 1 / 6) and prob(M, "zebra", "x", 6, 0) == 0
assert perplexity(M, [["the", "cat", "sat"]], 6, 0) == 1.316 and perplexity(M, [["cat"]], 6, 0) == inf and perplexity(M, [["cat"]], 6, 1) > perplexity(M, [["the", "cat"]], 6, 1), perplexity(M, [["the", "cat", "sat"]], 6, 0)
assert generate(M, [0, .6, .6, .1], 1, 9) == ["the", "cat", "sat"] and generate(M, [0, .7, 0, 0], 1, 9) == ["the", "dog", "sat"] and generate(M, [.9, .7, 0, 0], 0, 9) == ["the", "cat", "ran"], generate(M, [0, .6, .6, .1], 1, 9)
assert generate(M, [0, .7], .5, 9) == ["the", "cat"] and generate(M, [0, .7, .2], 1, 1) == ["the"] and generate(M, [], 1, 5) == [] and generate({}, [.5], 1, 5) == []
assert memorised(T, ["a", "the", "dog"], 2) and not memorised(T, ["cat", "dog"], 2) and not memorised(T, ["the"], 2)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m03-l04 title="A design that survives changes"
`parts`: dict name → `{"ms", "cents", "limit", "good"}`: time, cost per request, highest load per second (`None`: unlimited), and `good`: factor on the share of right answers. `slots`: dict slot → list of possible parts (one per slot has to be chosen; `"none"` means leaving the slot empty: 0 ms, 0 cents, no limit, factor 1).

`need`: dict `{"ms", "cents", "load", "good"}` (highest values for time and cost, lowest for load and quality).

- `measure(parts, choice)`: `choice`: dict slot → part. Returns `{"ms", "cents", "limit", "good"}`: sums, the smallest limit (`None` if none has one), and the product, each rounded to 4 decimals.
- `ok(parts, choice, need)`.
- `design(parts, slots, need)` → the permitted choice with the lowest cost (tie: higher quality, then less time, then alphabetically by the names of the parts in the order of the slots sorted by name), or `None`.
- `change(parts, slots, old, need)` → the permitted choice that differs from `old` in as **few slots as possible** (tie as with `design`), or `None`.
- `contradiction(parts, slots, need)` → sorted list of the requirements each of which would **on its own** make a design possible if it were dropped; `[]` if there already is one or if dropping a single one isn't enough.
@@starter
def measure(parts, choice):
    pass

def ok(parts, choice, need):
    pass

def design(parts, slots, need):
    pass

def change(parts, slots, old, need):
    pass

def contradiction(parts, slots, need):
    pass
@@check
q = lambda ms, cents, limit, good: {"ms": ms, "cents": cents, "limit": limit, "good": good}
P = {"large": q(900, 1.0, 10, .92), "small": q(300, .1, 100, .8), "rerank": q(200, .1, None, 1.05), "check": q(300, .2, 50, 1.1)}
S = {"model": ["large", "small"], "order": ["none", "rerank"], "safety": ["none", "check"]}
a = {"model": "large", "order": "none", "safety": "none"}
assert measure(P, a) == {"ms": 900, "cents": 1.0, "limit": 10, "good": .92} and measure(P, {"order": "none"}) == {"ms": 0, "cents": 0, "limit": None, "good": 1}
N = {"ms": 1200, "cents": 2, "load": 5, "good": .9}; assert ok(P, a, N) and not ok(P, a, {**N, "load": 11}) and ok(P, a, {**N, "load": 10})
assert design(P, S, N) == {"model": "small", "order": "rerank", "safety": "check"} and design(P, S, {**N, "good": .99}) == {"model": "large", "order": "none", "safety": "check"} and design(P, S, {**N, "good": 1.2}) is None
assert change(P, S, a, N) == a and change(P, S, a, {**N, "good": .95}) == {"model": "large", "order": "rerank", "safety": "none"} and change(P, S, a, {**N, "load": 40, "good": .8}) == {"model": "small", "order": "none", "safety": "none"}, change(P, S, a, {**N, "good": .95})
assert contradiction(P, S, {**N, "load": 40, "good": .99}) == ["good", "load"] and contradiction(P, S, N) == [] and contradiction(P, S, {"ms": 1, "cents": 0, "load": 1, "good": .5}) == [], contradiction(P, S, {**N, "load": 40, "good": .99})
print("✓ Challenge 3 passed")
