@@meta
id: s15-m03-exam
title: "Judging Answers Exam"

@@section intro
This exam checks whether you can compare answers, judge confidence, check claims against sources, find inventions, and run a detector.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s15-m03-l01
An invoice contains "Total: €2,499.00", and the system returns `2499`. Which comparison is right?

@@options
- Exact match of the texts
+ Convert both to a number, then compare to the cent
- Word F1
- Cosine similarity
@@explain
The type of the value decides. The notation doesn't matter.

@@quiz x2 type=predict lesson=s15-m03-l01
```python
gold, pred = {(0, 5, "name"), (9, 14, "city")}, {(0, 5, "name"), (8, 14, "city"), (20, 25, "city")}
hit = len(gold & pred)
print(hit / len(pred) < hit / len(gold), round(2 * hit / (len(gold) + len(pred)), 1))
```

@@options
- `False 0.4`
- `True 0.8`
+ `True 0.4`
- `False 0.5`
@@explain
One strict match among three predictions and two gold spans: precision 1/3, recall 1/2, F1 0.4.

@@quiz x3 type=debug lesson=s15-m03-l01
A test checks with `gold in answer`. For the gold "no", nearly every answer passes. Why?

@@options
- "no" is too common an answer
- Python ignores short texts
- The model knows the test
+ "no" is contained in "know", "not" and "another"
@@explain
Compare whole words, or better: read the label with a rule.

@@quiz x4 type=mc lesson=s15-m03-l02
A model is calibrated, and has an AUC of 0.5 for "right or wrong". What does it say about its confidence?

@@options
+ It gives practically the same value for every answer, and can't sort
- It's perfect
- It's always right
- It's overconfident
@@explain
Calibrated values without ranking are all near the average.

@@quiz x5 type=predict lesson=s15-m03-l02
```python
conf, right = [0.9, 0.9, 0.6, 0.6], [1, 0, 1, 1]
print(round(sum((c - r) ** 2 for c, r in zip(conf, right)) / 4, 3))
```

@@options
- `0.25`
- `0.15`
+ `0.285`
- `0.5`
@@explain
0.01 + 0.81 + 0.16 + 0.16 = 1.14, divided by 4. The one confident error makes up the largest part.

@@quiz x6 type=scenario lesson=s15-m03-l02
Your internal ranking gives 1 point for right and 0 for everything else. After half a year, all teams' models invent more. What do you change?

@@options
- Publish the ranking less often
+ Subtract points for wrong answers, and leave silence at 0
- Forbid silence
- Only count the length
@@explain
You get what you reward. The penalty follows from the confidence from which an answer should be given.

@@quiz x7 type=debug lesson=s15-m03-l02
A cutoff was chosen so that exactly 5.0% errors remained on 80 cases. Later there are 9%. What was neglected?

@@options
- The language of the cases
- The price of the errors
- The ECE
+ The uncertainty: with 80 cases, the upper limit of the interval has to be below 5%
@@explain
And choosing and reporting need different cases.

@@quiz x8 type=mc lesson=s15-m03-l03
Which claim is **self-contained**?

@@options
- It was opened then.
+ The library in Porto was opened in 1998.
- That's why it's so popular.
- They have fourteen of them.
@@explain
A checker sees only the claim and the source, not the rest of the answer.

@@quiz x9 type=scenario lesson=s15-m03-l03
An answer has eleven supported claims and one contradicted dose of a medicine. The rate is 92%. What does the system do?

@@options
- Show it, since 92% is above the limit
- Round to 100%
+ Hold it back: the worst critical claim decides
- Remove a supported claim
@@explain
An average hides the only sentence that matters.

@@quiz x10 type=predict lesson=s15-m03-l03
```python
size, overlap, n = 100, 20, 260
starts = list(range(0, n - size, size - overlap)) + [n - size]
print(starts)
```

@@options
- `[0, 100, 200]`
- `[0, 20, 40]`
- `[0, 80]`
+ `[0, 80, 160]`
@@explain
Each window begins 80 words after the last one, and the last ends exactly at word 260.

@@quiz x11 type=debug lesson=s15-m03-l03
A checker reports many right answers as unsupported. The sources are cut every 200 words without overlap. What's a likely cause?

@@options
+ Sentences at the borders are cut in two, and no window contains the whole evidence
- 200 words are too many
- The answers are too polite
- The cutoff is too low
@@explain
An overlap of one or two sentences repairs it.

@@quiz x12 type=mc lesson=s15-m03-l04
Which measure can you **not** calculate without a reference?

@@options
- Faithfulness
- Answer relevance
+ Context recall
- Utilisation of the context
@@explain
Whether something is missing can only be known by somebody who knows what ought to be there.

@@quiz x13 type=scenario lesson=s15-m03-l04
"How do I cancel, and will I get my money back?" The answer explains cancelling in detail, and is completely supported. What's the finding?

@@options
- Everything is fine
- The answer isn't faithful
- The search is too slow
+ Relevance is only one half: the second part of the question is unanswered
@@explain
Split the question into parts, and check each one.

@@quiz x14 type=debug lesson=s15-m03-l04
Leaving out any single chunk changes nothing. Without any chunk, the answer is different. What follows?

@@options
- The model doesn't use the context
+ The information is contained in several chunks, so each single one is replaceable
- The measurement is impossible
- All chunks are irrelevant
@@explain
Removing the duplicates would save money without changing the answer.

@@quiz x15 type=mc lesson=s15-m03-l05
Why are answers grouped by meaning before calculating the entropy?

@@options
- Because the logarithm needs whole numbers
- To save memory
+ Because different wordings of the same statement aren't uncertainty
- Because there must be exactly two groups
@@explain
Otherwise "Paris" and "It's Paris" would look like disagreement.

@@quiz x16 type=scenario lesson=s15-m03-l05
A model names a Python package that doesn't exist, in all ten samples. Which check finds this?

@@options
- Semantic entropy
- A higher temperature
- The length of the answer
+ A query in the package register
@@explain
It's a consistent invention. Only something from outside helps.

@@quiz x17 type=predict lesson=s15-m03-l05
```python
right, wrong, silent = 60, 10, 30
print(round(wrong / (right + wrong + silent), 2), round(right / (right + wrong), 2))
```

@@options
+ `0.1 0.86`
- `0.4 0.6`
- `0.1 0.6`
- `0.14 0.86`
@@explain
A tenth of all answers is wrong. Of those given, 86% are right.

@@quiz x18 type=debug lesson=s15-m03-l05
A probe on the model's activations achieves an AUC of 0.95. After a model update, it's 0.55. What was forgotten?

@@options
- To lower the temperature
+ A probe belongs to one model version, and has to be trained again
- To use more topics
- To delete the old data
@@explain
The directions in the activations mean something else in the new model.

@@quiz x19 type=predict lesson=s15-m03-l06
```python
base, recall, false = 0.02, 0.8, 0.02
hits, noise = base * recall, (1 - base) * false
print(round(hits / (hits + noise), 2))
```

@@options
- `0.8`
- `0.98`
+ `0.45`
- `0.02`
@@explain
Even a false alarm rate of 2% produces more false than right alarms if only 2% of the cases are bad.

@@quiz x20 type=scenario lesson=s15-m03-l06
Your team can check 40 cases per day, the detector raises 300 alarms. What's best?

@@options
- Check the first 40 of the day
- Switch the detector off
- Check nothing until there are more people
+ Sort by score, check the 40 most suspicious ones, and measure the precision among them
@@explain
With limited capacity, the order counts.

@@quiz x21 type=mc lesson=s15-m03-l06
What do you need to estimate the recall of a detector in operation?

@@options
- All alarms with labels
- A higher cutoff
+ A random sample of the cases without an alarm, with labels
- The ROC curve from the test
@@explain
Only there can you find what was missed.

@@exercise c1 level=challenge lesson=s15-m03-l01 title="Comparing whole documents"
A system reads documents into dicts, and each field has its own comparison. Write `grade(gold, pred, rules)` for **one** document and `summary(pairs, rules)` for many.

`rules`: dict field → dict with `kind` and optionally `weight` (default 1) and `critical` (default False). Kinds:
- `"text"`: equal after `" ".join(x.lower().split())`
- `"number"`: difference ≤ `rules[field].get("tol", 0)` + 1e-9; a value that `float()` can't convert (`ValueError`, `TypeError`) is wrong
- `"set"`: value = F1 of the two lists as sets of normalised texts (as for `"text"`), 1.0 if both are empty
- `"rows"`: lists of dicts, order doesn't matter. `rules[field]["columns"]` are rules for the columns. The value of a pair of rows is the weighted mean of its columns. Choose the assignment (each row at most once) with the largest sum; value = sum / max(number of rows on both sides), 1.0 if both are empty. At most 6 rows.

A missing field (or `None`): if it's missing on both sides, the value is 1.0; if only on one, 0.0.

`grade` returns `{"fields": {field: value rounded to 3 places}, "score": weighted mean (3 places), "perfect": all values ≥ 1 − 1e-9, "critical": sorted list of the critical fields below that}`.
`summary` returns `{"score": mean of the unrounded scores, "perfect": share of perfect documents, "blocked": share with a critical error, "worst_field": field with the lowest mean value (if equal: the first in `rules`)}`, numbers with 3 places.

@@starter
from itertools import permutations

def grade(gold, pred, rules):
    pass


def summary(pairs, rules):
    pass
@@check
R = {"nr": {"kind": "text", "critical": True}, "sum": {"kind": "number", "tol": .01, "weight": 3, "critical": True}, "tags": {"kind": "set"},
     "rows": {"kind": "rows", "weight": 2, "columns": {"item": {"kind": "text"}, "n": {"kind": "number"}}}}
G = {"nr": "A  12", "sum": 10.0, "tags": ["x", "Y"], "rows": [{"item": "pen", "n": 2}, {"item": "cup", "n": 1}, {"item": "ink", "n": 5}]}
P = {"nr": "a 12", "sum": "10.01", "tags": ["y"], "rows": [{"item": "Cup", "n": 1}, {"item": "pen", "n": 3}]}
r = grade(G, P, R); assert r == {"fields": {"nr": 1.0, "sum": 1.0, "tags": .667, "rows": .5}, "score": .81, "perfect": False, "critical": []}, r
assert grade(G, G, R)["perfect"] and grade({}, {}, R)["score"] == 1.0 and grade(G, {**G, "sum": "ten"}, R)["critical"] == ["sum"] and grade(G, {}, R) == {"fields": dict.fromkeys(R, 0.0), "score": 0.0, "perfect": False, "critical": ["nr", "sum"]}
g = {"rows": [{"item": "a", "n": 1}, {"item": "a", "n": 2}]}; p = {"rows": [{"item": "a", "n": 2}, {"item": "b", "n": 1}]}; q = {"rows": R["rows"]}
assert grade(g, p, q)["fields"]["rows"] == .75 and grade({"rows": []}, {"rows": []}, q)["score"] == 1.0 and grade({"rows": []}, p, q)["score"] == 0.0
s = summary([(G, P), (G, G), (G, {**G, "nr": "B"})], R); assert s == {"score": round((.8095238 + 1 + 6 / 7) / 3, 3), "perfect": .333, "blocked": .333, "worst_field": "nr"}, s
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m03-l05 title="Uncertain or only versatile?"
Combine consistency, meaning and outside evidence. Write `verdicts(questions, same, known, h=0.5)`.

Each question is a dict `id`, `open` (True if many answers are right), and `samples` (list of answers; the first is the one shown). `same(a, b)` says whether two answers mean the same (assume it's symmetric and transitive). `known(id, answer)` returns `True`, `False`, or `None` (nobody knows), and costs money.

1. Group the samples by meaning, and calculate the normalised entropy H / ln(n) with n samples (0.0 for n = 1).
2. Verdict:
   - open questions: `"open"`, without `known`.
   - entropy ≥ `h`: `"unsure"`, without `known`.
   - otherwise ask `known` for the **shown** answer. `False` → `"convinced and wrong"`; `None` → `"consistent"`; `True` → `"confirmed"`.
3. If the shown answer isn't in the largest group (strictly smaller than the largest), replace it: the proposal is the first member of the largest group (if several are equally large, the earliest). Then in step 2, `known` is asked for the proposal. Open questions are never replaced.

Return `(rows, summary)`: rows as a list of `(id, verdict, answer to be shown, normalised entropy with 3 places)`; summary as a dict verdict → number (only those that occur), plus the key `"asked"` with the number of calls to `known`. For equal pairs `(id, answer)`, ask only once.

@@starter
import math

def verdicts(questions, same, known, h=0.5):
    pass
@@check
import math
asked = []
def known(i, a): asked.append((i, a)); return {("q1", "paris"): True, ("q2", "1912"): False, ("q6", "b"): True}.get((i, a))
same = lambda a, b: a.lower().strip(".") == b.lower().strip(".")
Q = lambda i, *s, open=False: {"id": i, "open": open, "samples": list(s)}
rows, s = verdicts([Q("q1", "paris", "Paris.", "PARIS", "lyon"), Q("q2", "1912", "1912"), Q("q3", "a", "b", "c", "d"), Q("q4", "x", "y", "z", open=True), Q("q5", "k"), Q("q6", "a", "b", "B", "b.", "b", "b", "b", "b"), Q("q2", "1912")], same, known, h=.5)
assert rows == [("q1", "confirmed", "paris", .406), ("q2", "convinced and wrong", "1912", 0.0), ("q3", "unsure", "a", 1.0), ("q4", "open", "x", 1.0), ("q5", "consistent", "k", 0.0), ("q6", "confirmed", "b", .181), ("q2", "convinced and wrong", "1912", 0.0)], rows
assert s == {"confirmed": 2, "convinced and wrong": 2, "unsure": 1, "open": 1, "consistent": 1, "asked": 4} and len(asked) == 4, (s, asked)
rows, s = verdicts([Q("a", "x", "y", "y", "x"), Q("b", "x", "y", "z", "z")], same, known, h=.9); assert rows[0] == ("a", "consistent", "x", .5), rows
assert rows[1][2] == "z" and verdicts([], same, known) == ([], {"asked": 0})
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m03-l06 title="Setting a detector for each group"
A detector returns calibrated probabilities. The checkers can handle `capacity` alarms in total, and each group has its own costs. Write `assign(cases, groups, capacity)`.

- `cases`: list of dicts `id`, `group`, `p` (probability of being bad).
- `groups`: dict name → `{"miss", "alarm", "floor"}`: costs of a missed bad case and of a false alarm; `floor`: from this probability on, the case **must** be checked, whatever the capacity (`None` = no such rule).
- The **benefit** of an alarm is `p · miss − (1 − p) · alarm`.

Procedure: first all the mandatory cases become alarms (even if there are more than `capacity`). Then the others with a benefit > 1e-12, by benefit downwards (if equal: smaller `id`), as long as capacity remains.

Return a dict:
- `"alarms"`: sorted list of the ids
- `"expected_cost"`: Σ over all cases: alarm → (1 − p) · alarm costs; no alarm → p · miss (rounded to 3 places)
- `"left_out"`: number of cases with a positive benefit without an alarm
- `"worth_more"`: the additional benefit that `one` more place would bring (3 places; 0.0 if none)
- `"by_group"`: dict group → `(number of alarms, expected precision rounded to 3 places or None)`, for all groups in `groups`

@@starter
def assign(cases, groups, capacity):
    pass
@@check
G = {"med": {"miss": 50, "alarm": 1, "floor": .5}, "shop": {"miss": 5, "alarm": 1, "floor": None}, "fun": {"miss": 1, "alarm": 2, "floor": None}}
C = [{"id": i, "group": g, "p": p} for i, g, p in ((1, "shop", .9), (2, "med", .1), (3, "med", .01), (4, "med", .6), (5, "fun", .6), (6, "shop", .5), (7, "shop", .1), (8, "fun", .9))]
r = assign(C, G, 3); assert r["alarms"] == [1, 2, 4] and r["left_out"] == 2 and r["worth_more"] == 2.0, r
assert r["by_group"] == {"med": (2, .35), "shop": (1, .9), "fun": (0, None)} and r["expected_cost"] == round(.1 + .9 + .5 + .4 + .6 + 2.5 + .5 + .9, 3), r
r = assign(C, G, 0); assert r["alarms"] == [4] and r["left_out"] == 4 and r["worth_more"] == 4.4, r
r = assign(C, G, 99); assert r["alarms"] == [1, 2, 4, 6, 8] and r["left_out"] == 0 and r["worth_more"] == 0.0
assert assign([{"id": 2, "group": "shop", "p": .5}, {"id": 1, "group": "shop", "p": .5}], G, 1)["alarms"] == [1] and assign([], G, 5)["expected_cost"] == 0
print("✓ Challenge 3 passed")
