@@meta
id: s13-m01-exam
title: "Pretrained Models & Supervised Fine-Tuning Exam"

@@section intro
This exam checks whether you can choose a base, change it carefully, and plan, check and size a supervised fine-tune.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s13-m01-l01
Which of these criteria belongs at the very beginning of a selection, before any measurement?

@@options
- The result of a pilot run
+ Whether the licence permits your purpose
- The validation loss
- The mean length of the answers
@@explain
Hard limits cost almost nothing, and sort out most of the candidates.

@@quiz x2 type=predict lesson=s13-m01-l01
```python
import math
text = "né"
nats = [math.log(2) * 3, math.log(2) * 3]
print(round(sum(nats) / math.log(2) / len(text.encode()), 1))
```

@@options
- `3.0`
- `6.0`
+ `2.0`
- `1.5`
@@explain
Six bits for three bytes: `é` needs two bytes in UTF-8.

@@quiz x3 type=scenario lesson=s13-m01-l01
You want a model that writes product texts in a fixed XML format, never a conversation. You have 60,000 examples. What's worth considering?

@@options
- Only an instruct model will do
+ A base model: enough examples, and conversational habits would only disturb
- No pretrained model at all
- The model with the longest name
@@explain
With a lot of data and a format of your own, a base model is a good start. A pilot run decides.

@@quiz x4 type=debug lesson=s13-m01-l01
A comparison shows: model A has a loss of 1.4 per token, model B 2.1. So A was chosen. In operation, A is worse at the domain. What was the thinking error?

@@options
- Loss should be as high as possible
- B had the higher licence fee
- 1.4 was rounded
+ The tokenizers differ, so the losses per token aren't comparable
@@explain
Convert to bits per byte, or measure the real task.

@@quiz x5 type=mc lesson=s13-m01-l02
What's a good starting value for the row of a new word?

@@options
+ The mean of the rows of the pieces into which it was cut before
- Zeros in the embedding and a very large number in the output layer
- The row of the end mark
- A random row with standard deviation 1
@@explain
It has a suitable size, and already lies near the right meaning.

@@quiz x6 type=scenario lesson=s13-m01-l02
A company has 300 million tokens of technical reports in a language that the base hardly knows. Searching them works badly, because the model doesn't understand the texts found. What fits?

@@options
- 50 examples in the prompt
- Only a longer context
+ Continued pretraining on the reports, mixed with some general text
- Deleting the reports
@@explain
Large amount, foreign language, and looking things up isn't enough: this is the case for it.

@@quiz x7 type=predict lesson=s13-m01-l02
```python
pieces = {"valve": 2, "hydrovalve": 5}
count = {"valve": 40, "hydrovalve": 8}
print({w: count[w] * (pieces[w] - 1) for w in pieces})
```

@@options
- `{'valve': 80, 'hydrovalve': 40}`
- `{'valve': 40, 'hydrovalve': 8}`
- `{'valve': 38, 'hydrovalve': 3}`
+ `{'valve': 40, 'hydrovalve': 32}`
@@explain
Saved tokens. The frequent word gains more, although it's cut into fewer pieces.

@@quiz x8 type=debug lesson=s13-m01-l02
After continued pretraining, the instruct model no longer keeps to the format of questions and answers. What happened?

@@options
- The domain texts were too short
+ The plain text overwrote conversational habits; do it on the base model, then instructions
- The tokenizer was deleted
- The batch was too large
@@explain
Or repeat the instruction training afterwards.

@@quiz x9 type=mc lesson=s13-m01-l03
Which tokens should an SFT run usually train?

@@options
- All, including the padding
- Only the user's question
+ The answers of the assistant, including the end mark
- Only the header of the assistant
@@explain
Without the end mark, the model doesn't learn to stop.

@@quiz x10 type=predict lesson=s13-m01-l03
```python
lengths, size = [10, 90, 20, 100], 2
for order in (lengths, sorted(lengths)):
    batches = [order[i:i + size] for i in range(0, 4, size)]
    print(sum(max(b) * size for b in batches), end=" ")
```

@@options
+ `380 240 `
- `220 220 `
- `400 200 `
- `240 380 `
@@explain
Unsorted: 180 + 200. Sorted: 40 + 200. Similar lengths together save padding.

@@quiz x11 type=scenario lesson=s13-m01-l03
Before the start, you look at a decoded batch, and see `<s><s>[INST]` at the beginning. What do you do?

@@options
- Nothing, two are better than one
- Raise the learning rate
- Remove all special marks
+ Find out who adds the second start mark (template or tokenizer), and switch it off in training as in operation
@@explain
Training and operation must see exactly the same. This is why you look at a batch.

@@quiz x12 type=debug lesson=s13-m01-l03
A run has 180 steps. The configuration says `warmup_steps=200`. The model hardly changes. Why?

@@options
- 180 steps are always too few
+ The learning rate never reaches its planned value, because the warm-up is longer than the run
- Warm-up freezes the weights
- The optimiser was not saved
@@explain
Calculate the number of steps first, then the warm-up as a share of it.

@@quiz x13 type=mc lesson=s13-m01-l03
How do you combine the gradients of several small batches correctly?

@@options
- Take the largest one
- Mean of the means, always
+ Add up the sums, and divide by the number of all trained tokens
- Multiply them
@@explain
Only then is it the same as one large batch.

@@quiz x14 type=mc lesson=s13-m01-l04
What distinguishes forgetting from overfitting?

@@options
- Nothing, they're the same
- Forgetting only occurs with small models
- Overfitting affects the tokenizer
+ With forgetting, abilities outside the new task fall; with overfitting, new examples of the same task become worse
@@explain
So you need two measurements.

@@quiz x15 type=scenario lesson=s13-m01-l04
After training, the new task is at 88 (base 60), general tasks have fallen from 75 to 66. There's no time for a new run. What can you try within an hour?

@@options
- Delete the general tasks from the report
+ Average the weights with the base at several ratios, and measure both
- Double the learning rate
- Release it as it is
@@explain
Averaging needs no training. Often there's a ratio that keeps most of the gain.

@@quiz x16 type=predict lesson=s13-m01-l04
```python
peak, warmup, total = 1.0, 2, 10
rate = lambda s: peak * (s + 1) / warmup if s < warmup else peak * (1 - (s - warmup) / (total - warmup))
print([rate(s) for s in (0, 2, 6)])
```

@@options
- `[0.0, 0.5, 1.0]`
- `[0.5, 0.75, 0.25]`
+ `[0.5, 1.0, 0.5]`
- `[1.0, 1.0, 0.5]`
@@explain
Half in the first step, the full value after the warm-up, half of it in the middle of the decay.

@@quiz x17 type=debug lesson=s13-m01-l04
Validation loss is lowest at step 300. The team releases step 900, "because it has trained longest". Real answers repeat phrases from the training data. What would have been right?

@@options
- Training until step 9,000
- Taking the first checkpoint
- Leaving out validation
+ Measuring the saved checkpoints, and taking one near step 300
@@explain
The last checkpoint is rarely the best one.

@@quiz x18 type=mc lesson=s13-m01-l05
What takes most of the memory in full fine-tuning with Adam?

@@options
- The logits
+ Everything per trained parameter: weights, gradient and two states, about 16 bytes
- The tokenizer
- The training data
@@explain
Four values with 4 bytes each per parameter.

@@quiz x19 type=scenario lesson=s13-m01-l05
A LoRA run doesn't fit. The list says: weights 6 GB, adapter with states 0.4 GB, activations 14 GB without checkpointing, logits 1 GB. The card has 16 GB. What first?

@@options
+ Switch on gradient checkpointing
- Halve the rank
- Weights in 4 bits
- Another tokenizer
@@explain
Activations are the largest part, and checkpointing reduces exactly those.

@@quiz x20 type=predict lesson=s13-m01-l05
```python
P, T = 4e9, 2e7
print(P * 2 / 1e9, T * 16 / 1e9)
```

@@options
- `8.0 3.2`
- `64.0 0.32`
+ `8.0 0.32`
- `4.0 0.02`
@@explain
Frozen weights in 16 bits: 8 GB. The trained part with gradient and states: 0.32 GB.

@@quiz x21 type=scenario lesson=s13-m01-l05
A colleague plans one training run of four hours for a project, and asks for the budget for exactly four hours. What do you advise?

@@options
- Two hours are enough
- No budget is needed
- Only the evaluation costs something
+ Plan 5 to 10 runs, plus evaluation: errors in data, learning rate, a second seed
@@explain
The first run is rarely the final one.

@@exercise c1 level=challenge lesson=s13-m01-l03 title="Batches with a token budget"
With a fixed number of examples per batch, short ones waste capacity, and long ones burst the memory. Write a class `BudgetBatches(lengths, budget, group, seed=0)`.

- A batch may cost at most `budget`: number of examples · length of the longest one. An example longer than `budget`: `ValueError` when creating.
- `epoch(e)` returns the list of the batches (lists of indexes) for epoch `e`:
  1. `rng = random.Random(f"{seed}-{e}")`; shuffle all indexes `0 … n−1` with `rng.shuffle`.
  2. Cut the order into groups of `group` indexes (the last one may be shorter). Sort each group by length **descending** (if equal, by index ascending).
  3. Within each group, fill batches one after the other: take the next index as long as the budget is kept; otherwise begin a new batch. No batch goes across a group boundary.
  4. Collect the batches of all groups, and shuffle them with the same `rng` — but the batch with the **highest cost** (if equal, the first one before shuffling) is then moved to the very front, so that a lack of memory shows immediately.
- `padding(e)`: share of padding in all calculated tokens of the epoch, rounded to 4 places.
- `resume(e, done)`: the batches of epoch `e` without the first `done`.
- `steps(epochs, accumulation)`: number of updates over the epochs `0 … epochs−1`. At the end of each epoch, an incomplete accumulation still counts as an update.

@@starter
import random

class BudgetBatches:
    def __init__(self, lengths, budget, group, seed=0):
        pass
@@check
import random
g = random.Random(1); L = [g.randint(5, 200) for _ in range(300)]; b = BudgetBatches(L, 800, 60, 4)
def slow(L, budget, group, seed, e):
    r = random.Random(f"{seed}-{e}"); o = list(range(len(L))); r.shuffle(o); out = []
    for s in range(0, len(o), group):
        cur = []
        for i in sorted(o[s:s + group], key=lambda i: (-L[i], i)):
            if cur and (len(cur) + 1) * max(L[j] for j in cur + [i]) > budget: out.append(cur); cur = []
            cur.append(i)
        if cur: out.append(cur)
    cost = [len(x) * max(L[i] for i in x) for x in out]; first = out[cost.index(max(cost))]; r.shuffle(out); out.remove(first); return [first] + out
for e in (0, 1, 5): assert b.epoch(e) == slow(L, 800, 60, 4, e), "epoch " + str(e)
E0 = b.epoch(0); assert sorted(i for x in E0 for i in x) == list(range(300)) and all(len(x) * max(L[i] for i in x) <= 800 for x in E0) and E0 != b.epoch(1) and E0 == BudgetBatches(L, 800, 60, 4).epoch(0)
t = sum(len(x) * max(L[i] for i in x) for x in E0); assert b.padding(0) == round(1 - sum(L) / t, 4) and b.padding(0) < 0.15
assert b.resume(1, 7) == b.epoch(1)[7:] and b.steps(2, 4) == sum(-(-len(b.epoch(e)) // 4) for e in (0, 1))
o = BudgetBatches([5, 5, 5], 10, 10); assert sorted(map(len, o.epoch(0))) == [1, 2] and len(o.epoch(0)[0]) == 2 and o.padding(0) == 0.0
try: BudgetBatches([5, 801], 800, 10); assert False
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m01-l04 title="A guard for the run"
Write a class `Guard(base_general, max_drop, patience, keep, min_gain=0.0)`, which decides after each evaluation how the run goes on.

`update(step, val_loss, general, name)` returns a dict `{"stop": reason or None, "delete": [names]}`. `general` is a score (higher is better), `name` the name of the checkpoint just saved.

- A checkpoint is **healthy** if `base_general − general <= max_drop` (round the difference to 9 places) and `val_loss` is a finite number.
- **New best:** healthy, and `val_loss` is smaller than the best healthy value so far by **more** than `min_gain` (the first healthy one is always a new best).
- **Reasons to stop**, checked in this order: `"loss not finite"`: `val_loss` is NaN or infinite. `"forgetting"`: two unhealthy evaluations in a row (not counting NaN). `"no progress"`: the last `patience` evaluations brought no new best (this also counts if there has never been one). Otherwise `None`.
- **Tidying up:** `keep` checkpoints are kept: healthy ones with the smallest `val_loss` (if equal, the earlier one). The current best (the last "new best") always stays, even if it wouldn't be among them; then it takes the last place. Unhealthy ones are deleted at once. `delete` contains the names to delete in the order in which they were saved, each one only once in the whole run.
- `best()` returns `(step, name)` of the current best, or `None`.
- After a stop, every further call of `update` raises a `RuntimeError`.

@@starter
import math

class Guard:
    def __init__(self, base_general, max_drop, patience, keep, min_gain=0.0):
        pass
@@check
import math
g = Guard(70, 2, 3, 2); out = [g.update(100 * i, v, s, f"c{i}") for i, (v, s) in enumerate([(2.0, 70), (1.5, 69), (1.2, 65), (1.4, 68), (1.6, 70), (1.45, 70)], 1)]
assert out == [{"stop": None, "delete": []}, {"stop": None, "delete": []}, {"stop": None, "delete": ["c3"]}, {"stop": None, "delete": ["c1"]}, {"stop": None, "delete": ["c5"]}, {"stop": None, "delete": ["c2"]}], out
assert g.best() == (400, "c4"); r = g.update(700, 1.4, 70, "c7"); assert r == {"stop": "no progress", "delete": ["c6"]}, r
try: g.update(800, 1, 70, "c8"); assert False
except RuntimeError: pass
g = Guard(70, 2, 9, 2); g.update(1, 1.0, 60, "a"); assert g.best() is None; assert g.update(2, 0.9, 68, "b") == {"stop": None, "delete": []}; g.update(3, 0.8, 67.9, "c"); assert g.update(4, 0.7, 60, "d") == {"stop": "forgetting", "delete": ["d"]} and g.best() == (2, "b")
g = Guard(0.6, 0.02, 2, 1, min_gain=0.1); assert g.update(1, 1.0, 0.58, "a") == {"stop": None, "delete": []}; r = g.update(2, 0.95, 0.6, "b"); assert r == {"stop": None, "delete": ["b"]} and g.best() == (1, "a"), r; r = g.update(3, 0.8, 0.6, "c"); assert r["delete"] == ["a"] and g.best() == (3, "c")
g = Guard(1, 1, 5, 3); g.update(1, 1.0, 1, "a"); assert g.update(2, math.nan, 1, "b") == {"stop": "loss not finite", "delete": ["b"]} and g.best() == (1, "a")
g = Guard(10, 1, 2, 3); g.update(1, 1.0, 5, "a"); assert g.update(2, 1.0, 5, "b")["stop"] == "forgetting"; g = Guard(10, 1, 2, 3); g.update(1, 1.0, 9, "a"); g.update(2, 1.0, 5, "b"); assert g.update(3, 1.0, 9, "c")["stop"] == "no progress"
g = Guard(1, 0, 9, 2, min_gain=0.5); g.update(1, 2.0, 1, "a"); g.update(2, 1.9, 1, "b"); r = g.update(3, 1.8, 1, "c"); assert r["delete"] == ["b"] and g.best() == (1, "a"), r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m01-l02 title="Vocabulary surgery"
A multilingual model has a huge vocabulary, but your project only needs a small part. Write `shrink(E, H, data, special, new=None)`.

- `E` (V, d) is the embedding, `H` (V, d) the output layer; `H` may be **the same object** as `E` (tied). `data` is a list of lists of ids (−100 can occur as a label mark). `special` is a dict name → id of the special tokens.
- `new` is a dict new word → list of its old pieces (ids; not empty), or `None`.
- Keep the ids that occur in `data`, `special` or in the pieces of `new`. The kept ones retain their relative order. The new words follow, in the order of `new`; their rows are the mean of the rows of their pieces (in `E` and in `H`).
- Return a dict: `"E"`, `"H"` (if tied before, again **the same object**), `"data"` (with new ids; −100 stays; in addition, every place where the pieces of a new word follow each other exactly is replaced by the new id: from left to right; if several fit in one place, the longest, if equal the first in `new`), `"special"` (name → new id), `"map"` (dict old id → new id) and `"saved"` (share of the numbers saved in E and H, tied counted once, 4 places).
- An id outside of `0 … V−1` (except −100): `ValueError`. The inputs stay unchanged.

@@starter
import numpy as np

def shrink(E, H, data, special, new=None):
    pass
@@check
import numpy as np
g = np.random.default_rng(0); V, d = 50, 6; E = g.normal(size=(V, d)); H = g.normal(size=(V, d)); D = [[7, 3, 9, -100, 40], [3, 9, 9, 3]]; keep = [list(x) for x in D]; E0 = E.copy()
r = shrink(E, H, D, {"end": 49, "pad": 0}); assert r["map"] == {0: 0, 3: 1, 7: 2, 9: 3, 40: 4, 49: 5} and r["data"] == [[2, 1, 3, -100, 4], [1, 3, 3, 1]] and r["special"] == {"end": 5, "pad": 0} and r["saved"] == round(1 - 6 / 50, 4) and D == keep and np.array_equal(E, E0)
h = E[np.array([3, 9])].mean(0); old = H @ h; new = r["H"] @ r["E"][np.array([1, 3])].mean(0); assert np.allclose(new, old[np.array([0, 3, 7, 9, 40, 49])]), "the same logits for all kept tokens" 
assert r["E"] is not r["H"]; t = shrink(E, E, D, {"end": 49}); assert t["E"] is t["H"] and t["E"].shape == (5, 6)
n = shrink(E, H, [[3, 9, 3, 9, 7, 3], [9, 7, -100, 7]], {"end": 1}, {"x": [3, 9], "y": [3, 9, 7], "z": [9, 7], "w": [20, 21]}); assert n["map"] == {1: 0, 3: 1, 7: 2, 9: 3, 20: 4, 21: 5} and n["data"] == [[6, 7, 1], [8, -100, 2]], n["data"]
assert n["E"].shape == (10, 6) and np.allclose(n["E"][7], E[[3, 9, 7]].mean(0)) and np.allclose(n["H"][9], H[[20, 21]].mean(0)) and shrink(E, H, [[3, 3, 3]], {}, {"q": [3, 3]})["data"] == [[1, 0]]
for bad in ([[50]], [[-1]]):
    try: shrink(E, H, bad, {}); assert False
    except ValueError: pass
print("✓ Challenge 3 passed")
