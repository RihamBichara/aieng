@@meta
id: s13-m03-exam
title: "The PEFT Library & Dataset Preparation Exam"

@@section intro
This exam checks whether you know what a PEFT library does to a model, can run many adapters on one base, and can turn raw records into training data you can defend.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s13-m03-l01
What happens to your original model object when you call `get_peft_model(model, config)`?

@@options
- It's copied and stays unchanged
+ Its chosen layers are replaced with wrappers; the object itself is changed
- It's deleted
- It's converted to 4 bits
@@explain
The library puts wrappers into the existing modules. Whoever goes on using `model` uses the wrappers.

@@quiz x2 type=predict lesson=s13-m03-l01
```python
names = ["layers.0.q_proj", "layers.0.q_proj_norm", "layers.1.q_proj", "q_proj"]
t = "q_proj"
print([n for n in names if n == t or n.endswith("." + t)])
```

@@options
- `['layers.0.q_proj', 'layers.0.q_proj_norm', 'layers.1.q_proj', 'q_proj']`
- `['layers.0.q_proj', 'layers.1.q_proj']`
- `['q_proj']`
+ `['layers.0.q_proj', 'layers.1.q_proj', 'q_proj']`
@@explain
The whole last part of the name must match. `q_proj_norm` doesn't.

@@quiz x3 type=debug lesson=s13-m03-l01
Someone saves a classifier with a new head as an adapter. After loading, the accuracy is at chance level, although no error appeared. What's the likely reason?

@@options
+ The head wasn't in `modules_to_save`, so it wasn't saved, and is random after loading
- The rank was too high
- Safetensors can't store heads
- The adapter was merged twice
@@explain
Only what the configuration names ends up in the file. Compare the outputs before saving and after loading.

@@quiz x4 type=scenario lesson=s13-m03-l01
You want to find out for 50 inputs what the fine-tune changes compared to the base. Memory is only enough for one model. What do you use?

@@options
- Two processes that take turns loading
- `merge_and_unload()` before each question
+ `with model.disable_adapter():` for the second answer
- A second adapter with rank 0
@@explain
In the block, the wrappers calculate with the base only. DPO uses the same idea for its reference.

@@quiz x5 type=mc lesson=s13-m03-l01
Why should an adapter's folder contain the exact version (revision) of the base?

@@options
- Because the file would be larger otherwise
- Because PEFT refuses to load without it
- So that the licence can be calculated
+ Because the adapter was only trained for these weights; with others it loads, but calculates something else
@@explain
If the shapes match, no error appears. Only the note reveals the mix-up.

@@quiz x6 type=mc lesson=s13-m03-l02
Ten customers have an adapter each, and each sends few requests. What speaks for keeping the adapters separate from the base?

@@options
- Separate adapters give better answers
+ One copy of the base is enough, and requests of different customers share batches
- Merged models can't be saved
- The rank becomes smaller
@@explain
Ten merged models would need ten times the memory, and each would have nearly empty batches.

@@quiz x7 type=predict lesson=s13-m03-l02
```python
import numpy as np
A1, B1 = np.array([[1, 0]]), np.array([[1], [0]])
A2, B2 = np.array([[0, 2]]), np.array([[0], [1]])
print((np.hstack([B1, B2]) @ np.vstack([A1, A2])).tolist())
```

@@options
- `[[1, 2], [1, 2]]`
- `[[1, 0], [0, 0]]`
+ `[[1, 0], [0, 2]]`
- `[[1, 2], [0, 0]]`
@@explain
Exactly the sum of the two changes. `[[1, 2], [1, 2]]` would be the result with the mixed terms.

@@quiz x8 type=debug lesson=s13-m03-l02
In a home-made mixed batch, adapters with rank 4 are padded to rank 16. They only have about a quarter of their effect. What's wrong?

@@options
- Zeros can't be multiplied
- The base is calculated twice
- The batch is too small
+ The scale was calculated as alpha / 16, instead of with the original rank 4
@@explain
Padding is a matter of storage. The adapter was trained with alpha / 4.

@@quiz x9 type=scenario lesson=s13-m03-l02
A new version of an adapter is to go live while requests are running. What's right?

@@options
+ New requests get the new version, running ones finish on the old one, and then its slot is freed
- Overwrite the slot at once
- Restart the service during the day
- Average the old and the new version
@@explain
Otherwise, a running answer changes its model in the middle of a sentence.

@@quiz x10 type=mc lesson=s13-m03-l02
Two adapters are joined exactly. What's guaranteed?

@@options
- Both abilities are kept
- The rank stays the same
+ The change of the weights is the weighted sum of the two changes
- The model becomes faster
@@explain
The behaviour isn't guaranteed: neither adapter has ever seen the other one in training.

@@quiz x11 type=mc lesson=s13-m03-l03
Which tokens does TRL 1.20 train by default with a `messages` column?

@@options
- Only the last answer
- Only the user's messages
- Only the end marks
+ All of them, including system prompt and user messages
@@explain
For the answers only, set `assistant_only_loss=True` or use prompt–completion.

@@quiz x12 type=predict lesson=s13-m03-l03
```python
exchanges = 5
history = sum(t + 1 for t in range(exchanges))
new_only = exchanges
print(history, new_only)
```

How many answers get a loss, if each example contains the whole history and trains all answers, or only the new one?

@@options
- `5 5`
+ `15 5`
- `10 5`
- `25 5`
@@explain
1 + 2 + 3 + 4 + 5. The first answer alone is trained five times.

@@quiz x13 type=scenario lesson=s13-m03-l03
At work, the model gets three retrieved passages before the question. The training examples contain only question and answer. What do you expect?

@@options
- Better answers, because the examples are shorter
- No difference
+ The model has learnt to answer from memory, and uses the passages less reliably
- The passages are ignored by the tokenizer
@@explain
Train with exactly the input that arrives at work, built by the same function.

@@quiz x14 type=debug lesson=s13-m03-l03
A model fine-tuned on long conversations often doesn't stop. The examples were built correctly with end marks, `max_length` was 1,024, and many conversations have 3,000 tokens. What happened?

@@options
+ The trainer cut off the end, so in many examples the last end mark was missing
- The end mark has the wrong colour
- The model is too small for long conversations
- The learning rate was zero
@@explain
Cut deliberately into windows of whole exchanges, instead of leaving it to the limit.

@@quiz x15 type=scenario lesson=s13-m03-l03
A customer wrote 40 tickets. 36 of them landed in training, and 4 in the test. The test result is excellent. What do you say to that?

@@options
- 4 is too few, otherwise it's fine
- The training set is too large
- The tickets should have been merged
+ The result is probably too good; split by customer, so that nobody is in both
@@explain
Names, products and wording repeat. The test then measures recognition.

@@quiz x16 type=mc lesson=s13-m03-l03
Why does a validator report a reason with each rejected line?

@@options
- Because JSON demands it
+ So that you see whether 2% garbage or 30% good data with a repairable error was lost
- So that the model learns the reasons
- To make the file larger
@@explain
The counts per reason belong in the record of the dataset.

@@quiz x17 type=mc lesson=s13-m03-l04
Which problem can't be cured by ten times as much data of the same kind?

@@options
- Random typing errors
- Large differences between seeds
+ A kind of request that's missing in the source
- Random errors in 5% of the labels
@@explain
More of the same data has the same gap.

@@quiz x18 type=predict lesson=s13-m03-l04
```python
import math
n1, e1, n2, e2 = 500, 0.24, 2000, 0.12
b = math.log(e1 / e2) / math.log(n2 / n1)
print(round(b, 2), round(e2 * 4 ** -b, 2))
```

@@options
- `0.25 0.08`
- `2.0 0.01`
- `0.5 0.03`
+ `0.5 0.06`
@@explain
Four times the data halved the error. Another four times would halve it again, if the curve goes on like this.

@@quiz x19 type=scenario lesson=s13-m03-l04
Two experts label 100 borderline cases, and disagree on 35. The model's error on these cases is 33%. What's the next step?

@@options
- A larger model
- 5,000 further labels by the same two experts
+ Clarify the rule in the labelling guide, and then label again
- Remove all borderline cases from the test
@@explain
The model can't be more unambiguous than its teachers.

@@quiz x20 type=debug lesson=s13-m03-l04
A team raised emergencies from 1% to 20% of the training data. At work, the model now reports many harmless requests as emergencies. What's the explanation?

@@options
+ It has learnt a wrong frequency; the share must be smaller, or the threshold adapted, and false alarms measured
- Emergencies can't be learnt
- The learning rate was too small
- There are too few emergencies
@@explain
Quotas for rare cases are useful, but they also change the expectation of the model.

@@quiz x21 type=mc lesson=s13-m03-l04
What does k-centre choose next?

@@options
- The example with the most neighbours
+ The example that's least similar to all those chosen so far
- The example with the shortest text
- A random one from the largest group
@@explain
That covers the space quickly. Garbage must be filtered out beforehand.

@@exercise c1 level=challenge lesson=s13-m03-l02 title="Which adapters go into the next batch?"
A GPU holds at most `slots` adapters at the same time, and calculates batches of at most `size` requests. Loading an adapter costs time. Write a class `Scheduler(slots, size, max_wait)`.

- `add(id, adapter, now)`: a request arrives (`adapter` can be `None` for the base, which needs no slot). An id used before: `ValueError`.
- `next_batch(now)`: returns `{"ids": […], "load": […], "evict": […]}`, or `None` if nothing is waiting. The requests of the batch leave the queue. Choice:
  1. **Overdue** requests (waiting for at least `max_wait`) first, by arrival. After them those that need **no loading** (adapter already loaded, or `None`), by arrival. Then the rest, by arrival. Requests that arrived at the same time are in the order of `add`.
  2. Go through this order, and take each request until the batch is full. A request whose adapter is neither loaded nor chosen for loading in this batch can only be taken if a slot is free, or if a loaded adapter can be evicted that **no request in this batch taken so far** uses. Otherwise, skip it.
  3. Evict the adapter whose last use in a batch is longest ago (if equal: the alphabetically smallest). Free slots are used first. An adapter that was evicted in this batch counts as not loaded for the rest of the choice.
- `ids`: in the order chosen. `load`: adapters in the order of loading, `evict` likewise.
- `loaded()`: sorted list of the loaded adapters.

@@starter
class Scheduler:
    def __init__(self, slots, size, max_wait):
        pass
@@check
s = Scheduler(2, 3, 10)
for i, (a, t) in enumerate([("x", 0), ("y", 1), ("z", 2), ("x", 3), (None, 4), ("y", 5)]): s.add(i, a, t)
b = s.next_batch(5); assert b == {"ids": [4, 0, 1], "load": ["x", "y"], "evict": []} and s.loaded() == ["x", "y"], b
b = s.next_batch(6); assert b == {"ids": [3, 5], "load": [], "evict": []}, ("z must wait: both slots are used in this batch", b)
b = s.next_batch(7); assert b == {"ids": [2], "load": ["z"], "evict": ["x"]} and s.loaded() == ["y", "z"] and s.next_batch(8) is None, b
s.add(10, "x", 20); s.add(11, "y", 21); s.add(12, "z", 22); s.add(13, "y", 23); b = s.next_batch(30); assert b == {"ids": [10, 11, 13], "load": ["x", "y"], "evict": ["y", "z"]}, ("overdue first; y is evicted for it, and must be loaded again", b)
b = s.next_batch(30); assert b == {"ids": [12], "load": ["z"], "evict": ["x"]}, ("equal last use: alphabetical", b)
for bad in (0, 11):
    try: s.add(bad, "x", 40); assert False
    except ValueError: pass
o = Scheduler(1, 2, 100); o.add("a", "p", 0); o.add("b", "q", 0); o.add("c", "p", 0); assert o.next_batch(1)["ids"] == ["a", "c"] and o.next_batch(2) == {"ids": ["b"], "load": ["q"], "evict": ["p"]}
z = Scheduler(0, 2, 5); z.add(1, "p", 0); z.add(2, None, 0); assert z.next_batch(1)["ids"] == [2] and z.next_batch(2) == {"ids": [], "load": [], "evict": []}, "without a slot, the request stays in the queue"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m03-l03 title="From the export to the training files"
Write `build(tickets, count, limit, test_share, salt)`. Each ticket is `{"id", "customer", "status", "thread": [{"from", "text"}, …]}` with senders `"customer"`, `"agent"`, `"note"`.

1. Tickets whose `status` isn't `"solved"` are removed (reason `"open"`).
2. Mask in all texts: e-mail addresses (`\S+@\S+\.\w+`) → `[EMAIL]`, then every run of 6 or more digits, also with single spaces or hyphens between the digits → `[NUMBER]`.
3. Thread → exchanges as in Lesson 3: leave out notes and empty texts, merge consecutive ones of the same role with `"\n"`, trim to first customer and last agent. Nothing left: reason `"no answer"`.
4. If any agent text contains one of the words `phone`, `call`, `called` (whole words, upper or lower case doesn't matter): reason `"outside knowledge"`.
5. Exact duplicates (same list of messages after masking) of an earlier kept ticket: reason `"duplicate"`.
6. Split by customer: `int(sha256(f"{salt}:{customer}").hexdigest(), 16) % 10_000 < test_share * 10_000` → `"test"`, otherwise `"train"`.
7. **Train only:** cut into consecutive blocks of whole exchanges without overlap, each as long as possible with at most `limit` tokens (`count(text)` over all messages). Exchanges that are too long on their own are dropped (and counted in `"dropped"`), and separate the blocks. Test tickets stay whole.

Return `{"train": […], "test": […], "removed": {reason: number}, "dropped": n}`. Each example: `{"ticket": id, "customer": …, "messages": [{"role", "content"}, …]}` with the roles user and assistant, in the order of the tickets. The first applicable reason counts. The input isn't changed.

@@starter
import hashlib, re

def build(tickets, count, limit, test_share, salt):
    pass
@@check
import hashlib, copy
def K(i, c, *p, status="solved"): return {"id": i, "customer": c, "status": status, "thread": [{"from": {"c": "customer", "a": "agent", "n": "note"}[x], "text": y} for x, y in p]}
n = lambda t: len(t.split()); side = lambda c, q=.5, s="v1": int(hashlib.sha256(f"{s}:{c}".encode()).hexdigest(), 16) % 10000 < q * 10000
tr = [c for c in "ABCDEFGHIJ" if not side(c)]; te = [c for c in "ABCDEFGHIJ" if side(c)]; a, b = tr[:2]; t = te[0]
data = [K(1, a, ("a", "Welcome"), ("c", "my mail is jo.b@x-y.com"), ("n", "vip"), ("c", "and 0170 123-4567"), ("a", "Noted.")), K(2, a, ("c", "hi"), ("a", "x"), status="open"), K(3, b, ("c", "hi"), ("a", " ")), K(4, b, ("c", "hi"), ("a", "As I said on the Phone.")), K(5, b, ("c", "hi"), ("a", "Recall started, called off"[:14])), K(6, t, ("c", "hi"), ("a", "Recall started"[:14])),
        K(7, a, ("c", "one two"), ("a", "three four"), ("c", "five"), ("a", "six"), ("c", "w " * 9), ("a", "ok"), ("c", "seven"), ("a", "eight"), ("c", "bye")), K(8, t, ("c", "one two"), ("a", "three four"), ("c", "w " * 30), ("a", "fine 12345"))]
keep = copy.deepcopy(data); r = build(data, n, 6, .5, "v1"); assert data == keep and r["removed"] == {"open": 1, "no answer": 1, "outside knowledge": 1, "duplicate": 1} and r["dropped"] == 2, (r["removed"], r["dropped"])
assert [(e["ticket"], len(e["messages"])) for e in r["train"]] == [(5, 2), (7, 4), (7, 2)] and [(e["ticket"], len(e["messages"])) for e in r["test"]] == [(8, 4)], r
assert [m["content"] for m in r["train"][1]["messages"]] == ["one two", "three four", "five", "six"] and r["train"][2]["messages"][0] == {"role": "user", "content": "seven"} and r["test"][0]["customer"] == t and r["test"][0]["messages"][3]["content"] == "fine 12345"
big = build(data, n, 50, .5, "v1"); assert big["train"][0]["messages"] == [{"role": "user", "content": "my mail is [EMAIL]\nand [NUMBER]"}, {"role": "assistant", "content": "Noted."}] and big["dropped"] == 0
assert build(data, n, 50, 0, "v1")["test"] == [] and build(data, n, 50, 1, "v1")["train"] == [] and build([], n, 5, .5, "v") == {"train": [], "test": [], "removed": {}, "dropped": 0}
many = [K(i, f"c{i % 60}", ("c", f"question {i}"), ("a", f"answer {i}")) for i in range(300)]; r = build(many, n, 9, .2, "s"); assert not {e["customer"] for e in r["train"]} & {e["customer"] for e in r["test"]} and len(r["train"]) + len(r["test"]) == 300 and r["test"]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m03-l04 title="Find the contradictions, and resolve them"
Write `resolve(E, answers, dates, same, share)`. `E` (n, d) are embeddings of the questions, `answers` n short labels, `dates` n numbers (larger = newer).

- Two questions belong together if their cosine similarity is at least `same`. Groups are **connected**: if a belongs to b, and b to c, then all three are in one group.
- For each group with more than one different answer:
  - If **time** explains the contradiction completely (there's an order of the answers in which every example with one answer is older than every example with the next one, strictly), the newest answer is right: reason `"changed"`.
  - Otherwise, if one answer has at least the share `share` of the group: it's right, reason `"majority"` (if two are equally frequent: the one that appears first in the group).
  - Otherwise, nobody knows: reason `"unclear"`; the whole group goes to a person.
- Return `{"keep": sorted indices, "groups": [{"members": sorted indices, "reason": …, "answer": … or None}]}`. The groups contain only those with a contradiction, sorted by their smallest member. Kept are all examples from groups without a contradiction, and from the others the ones with the right answer.
- For 3,000 questions, it must finish in less than 6 seconds.

@@starter
import numpy as np

def resolve(E, answers, dates, same, share):
    pass
@@check
import numpy as np, time
an = lambda *d: np.c_[np.cos(np.radians(d)), np.sin(np.radians(d))]
E = an(0, 5, 10, 90, 91, 92, 180, 181, 182, 183, 270, 271) * np.arange(1, 13)[:, None]
r = resolve(E, ["14", "14", "30", "a", "b", "a", "x", "x", "x", "y", "p", "q"], [1, 2, 3, 1, 2, 3, 5, 1, 9, 4, 7, 7], np.cos(np.radians(6)), .7)
assert r["groups"] == [{"members": [0, 1, 2], "reason": "changed", "answer": "30"}, {"members": [3, 4, 5], "reason": "unclear", "answer": None}, {"members": [6, 7, 8, 9], "reason": "majority", "answer": "x"}, {"members": [10, 11], "reason": "unclear", "answer": None}], r["groups"]
assert r["keep"] == [2, 6, 7, 8], r["keep"]
r = resolve(E, ["s"] * 12, [0] * 12, .99, .5); assert r == {"keep": list(range(12)), "groups": []}
r = resolve(an(0, 1, 2, 3, 4), list("abcab"), [1, 5, 9, 2, 5], .999, .9); assert r["groups"] == [{"members": [0, 1, 2, 3, 4], "reason": "changed", "answer": "c"}] and r["keep"] == [2], "three answers, one after the other"
r = resolve(an(0, 1, 2, 3), list("aabb"), [1, 5, 5, 9], .999, .5); assert r["groups"][0]["reason"] == "majority" and r["groups"][0]["answer"] == "a", "equal dates explain nothing; equal shares: the answer that appears first"
g = np.random.default_rng(0); C = g.normal(size=(300, 24)); w = np.repeat(np.arange(300), 10); X = C[w] + g.normal(size=(3000, 24)) * .02; ans = np.where(np.arange(3000) % 10 == 4, "wrong", "right").tolist(); p = g.permutation(3000); t = time.time(); r = resolve(X[p], [ans[i] for i in p], [0] * 3000, .95, .8)
assert time.time() - t < 6 and len(r["groups"]) == 300 and len(r["keep"]) == 2700 and all(x["answer"] == "right" and len(x["members"]) == 10 for x in r["groups"])
print("✓ Challenge 3 passed")
