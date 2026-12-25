@@meta
id: stage15-final
title: "Stage 15 Final Exam"

@@section intro
This exam checks whether you can plan an evaluation, trust its instruments, judge answers, RAG systems and agents, and keep the whole thing running with real users.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s15-m01-l01
A demo with eight questions goes perfectly. What's the honest conclusion?

@@options
- The system is ready
- The system is at least 95% right
+ It works for these eight; the true rate could still be far lower
- Nothing at all, demos are useless
@@explain
Eight of eight is compatible with a true rate of about 70%, and the questions were chosen by the presenter.

@@quiz f2 type=predict lesson=s15-m01-l01
```python
p = 0.9
print(round(p ** 8, 2))
```

@@options
- `0.9`
+ `0.43`
- `0.72`
- `0.01`
@@explain
A system that fails for every tenth question survives a demo of eight questions in 43% of the cases.

@@quiz f3 type=scenario lesson=s15-m01-l02
"The assistant should be helpful." How do you turn this into something that can be tested?

@@options
- Ask a model whether it's helpful
- Collect 1,000 random questions first
- Set the goal to 100%
+ Name the decision, observable criteria, a limit for each, and what happens if it's missed
@@explain
Without a decision and limits, any number is right.

@@quiz f4 type=mc lesson=s15-m01-l02
When should the limits of an evaluation be fixed?

@@options
+ Before the results are known
- After the first run, so that they're realistic
- As soon as the version is good enough
- Never, limits hinder creativity
@@explain
Afterwards, every limit can be found that the wished-for version just passes.

@@quiz f5 type=debug lesson=s15-m01-l03
A unit test compares the complete answer of a real model with a fixed text, and fails every second day. What's the mistake?

@@options
- The test runs too rarely
- The text is too short
+ It tests the model's wording instead of your own code; use a fake model and check what the code does
- The model has to be replaced
@@explain
Code around the model can be tested exactly, quickly, and without a network.

@@quiz f6 type=mc lesson=s15-m01-l03
Which test needs **no** expected answer?

@@options
- Comparison with a golden answer
+ "The result must not change if I add spaces to the question"
- Exact match
- Key facts
@@explain
A property or a relation between two runs is enough.

@@quiz f7 type=scenario lesson=s15-m01-l04
All tests with recorded answers are green. In operation, the provider has renamed a field, and everything fails. What was missing?

@@options
- More recordings
- A stricter comparison
- A better prompt
+ A small, regular test against the real interface
@@explain
A recording is a photo from the past. Somebody has to check whether the world still looks like this.

@@quiz f8 type=predict lesson=s15-m01-l04
```python
from math import comb
p, n, need = 0.9, 5, 4
print(round(sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(need, n + 1)), 2))
```

@@options
+ `0.92`
- `0.59`
- `0.9`
- `1.0`
@@explain
"At least 4 of 5" passes a good system in 92% of the runs. "5 of 5" would pass it in only 59%.

@@quiz f9 type=mc lesson=s15-m02-l01
Why does a judge need the verdict "unclear"?

@@options
- To save tokens
+ So that it doesn't have to guess, and you see which cases your guide doesn't cover
- Because yes and no aren't words
- To raise the pass rate
@@explain
Unclear cases go to a person, and improve the guide.

@@quiz f10 type=debug lesson=s15-m02-l01
Verdicts of March (judge version 3) and April (version 4) are in one chart. In April, everything falls by 5 points. What do you do?

@@options
- Report the fall
- Average both
+ Judge the March answers again with version 4 before you compare
- Go back to March's system
@@explain
A changed judge is another scale.

@@quiz f11 type=scenario lesson=s15-m02-l02
You change nothing in the answers except adding a heading and bold words. The pass rate rises by 12 points. What have you found?

@@options
- An improvement for users
- Noise
- A mistake in the answers
+ A preference of the judge for format, which can distort comparisons
@@explain
The content is the same. So a version with more formatting wins without being better.

@@quiz f12 type=predict lesson=s15-m02-l02
```python
human = [1, 0, 1, 0]
judge = [1, 1, 1, 1]
correction = sum(h - j for h, j in zip(human, judge)) / 4
print(correction, 0.9 + correction)
```

@@options
- `0.5 1.4`
+ `-0.5 0.4`
- `-0.5 0.9`
- `0.0 0.9`
@@explain
On the labelled sample, the judge says yes far too often. With four labels, the interval would be enormous, though.

@@quiz f13 type=mc lesson=s15-m02-l03
When is a case "golden"?

@@options
+ When its key facts have a source, were checked by several people, and nobody has to argue if it fails
- When the best model wrote it
- When it's difficult
- When it's old
@@explain
Its value is the trust of the team.

@@quiz f14 type=scenario lesson=s15-m02-l04
Your sample contains 50% questions in Spanish, in use it's 10%. English: 90% right, Spanish: 60%. Which rate do you report for all users?

@@options
- 75%
- 60%
- 90%
+ 87%, plus the 60% for Spanish as a number of its own
@@explain
0.9 · 90% + 0.1 · 60% = 87%.

@@quiz f15 type=mc lesson=s15-m02-l04
Requests arrive in an endless stream. How do you draw 100 of them, each with the same chance?

@@options
- Take the first 100
- Take the last 100
+ Reservoir: the i-th replaces a random one with the probability 100 / i
- Store everything, and choose at the end of the year
@@explain
It needs memory for just 100 requests.

@@quiz f16 type=debug lesson=s15-m02-l05
A model reaches 92% on a public benchmark from 2023, and 61% on new tasks of the same kind. What's the most likely explanation?

@@options
- The new tasks are faulty
+ The old tasks were in its training data
- The model has got worse since 2023
- 61% is chance
@@explain
It's remembered, not solved. Look at fresh or private tasks.

@@quiz f17 type=mc lesson=s15-m02-l05
Which 100 of 5,000 tasks tell you most about the order of similar models?

@@options
- The most difficult ones
- The easiest ones
- The longest ones
+ Those that about half of these models solve
@@explain
What everybody or nobody can do doesn't separate anyone.

@@quiz f18 type=predict lesson=s15-m03-l01
```python
gold, answer = "30 days", "within 130 days"
print(gold in answer, gold.split() == answer.split()[1:])
```

@@options
+ `True False`
- `False False`
- `True True`
- `False True`
@@explain
Simple containment accepts 130 days. Compare whole words or numbers.

@@quiz f19 type=scenario lesson=s15-m03-l01
An invoice reader gets 97% of the fields right. The accounting department is still unhappy. Which number explains it?

@@options
- The number of fields
- The time per invoice
+ The share of invoices without any mistake
- The word F1 of the company names
@@explain
With 20 fields per invoice and 97% each, only about 54% are entirely right.

@@quiz f20 type=mc lesson=s15-m03-l02
Answers with "90% sure" are right in 65% of the cases, but the surer ones are more often right than the unsure ones. What do you do?

@@options
- Throw the values away
- Show users the 90%
- Raise the temperature
+ Calibrate them with labelled cases: the order is useful, only the numbers are wrong
@@explain
Good ranking with bad calibration can be repaired.

@@quiz f21 type=predict lesson=s15-m03-l02
```python
t = 0.9
penalty = round(t / (1 - t), 1)
print(penalty, 0.85 - 0.15 * penalty > 0)
```

@@options
- `9.0 True`
+ `9.0 False`
- `0.9 True`
- `1.1 False`
@@explain
With a penalty of 9, answering pays only from a chance of 90% on. At 85%, it's better to say "I don't know".

@@quiz f22 type=debug lesson=s15-m03-l03
Each claim is compared with 300 windows of a long source, and counts as supported if one window says yes. Invented claims hardly ever get noticed. Why?

@@options
+ Among 300 windows, one nearly always says yes by mistake
- The windows are too few
- Long sources contain everything
- The claims are too short
@@explain
First search for the best few windows, then check only these.

@@quiz f23 type=mc lesson=s15-m03-l03
Which mistake can a check of the numbers by code **not** find?

@@options
- An invented price
- A wrong year
+ The right number, assigned to the wrong product
- A percentage that's nowhere in the source
@@explain
The number is in the source. The wrong relation needs a judge or an entailment model.

@@quiz f24 type=scenario lesson=s15-m03-l04
Faithfulness 0.98, relevance 0.55. What do the answers probably look like?

@@options
- Invented, but on topic
- Short and right
- Rude
+ Supported by the sources, but beside the question
@@explain
Every sentence is true, and the question stays open.

@@quiz f25 type=mc lesson=s15-m03-l05
Ten samples of an answer all name the same wrong year. What does semantic entropy say?

@@options
- High: warning
+ Low: no warning, although the answer is wrong
- It can't be calculated
- Exactly 0.5
@@explain
Learned mistakes are consistent. A look at a source or register helps.

@@quiz f26 type=predict lesson=s15-m03-l06
```python
b, r, f = 0.01, 0.95, 0.05
alarms = b * r + (1 - b) * f
print(round(alarms, 3), round(b * r / alarms, 2))
```

@@options
- `0.05 0.95`
- `0.95 0.05`
+ `0.059 0.16`
- `0.01 0.95`
@@explain
Hit rate 95%, false alarms 5%, and still five of six alarms are wrong, because bad cases are rare.

@@quiz f27 type=scenario lesson=s15-m03-l06
A missed case costs €200, a false alarm €2. The detector gives calibrated probabilities. From when on do you raise an alarm?

@@options
+ From about 1% on
- From 50% on
- From 99% on
- Never
@@explain
2 / (2 + 200) ≈ 0.0099.

@@quiz f28 type=debug lesson=s15-m04-l01
A system answers right, although the evidence was never found. The team is pleased. Why shouldn't it be?

@@options
- The answer is too long
- The search is too expensive
- Right answers can't be measured
+ It answers from its own knowledge, and will go on doing so when the documents change
@@explain
Test with changed documents: does it read, or remember?

@@quiz f29 type=mc lesson=s15-m04-l01
You place the right evidence into the context by hand, and the right answers rise from 70% to 72%. What do you **not** need to work on first?

@@options
- The prompt
+ The search
- The superfluous context
- The model
@@explain
A perfect search would bring only two points.

@@quiz f30 type=predict lesson=s15-m04-l02
```python
success = {0: 0.8, 5: 0.75, 6: 0.2, 12: 0.1}
steps = sorted(success)
print(max(zip(steps, steps[1:]), key=lambda p: success[p[0]] - success[p[1]]))
```

@@options
- `(0, 5)`
- `(6, 12)`
+ `(5, 6)`
- `(0, 12)`
@@explain
Continued from after step 5, it usually still works out. From after step 6 it doesn't.

@@quiz f31 type=scenario lesson=s15-m04-l03
Simulated users reach their goal in 93% of the cases, real ones in 74%. Which use of the simulation is still justified?

@@options
+ Comparing two versions before the test with real users
- Promising 93% to customers
- None
- Replacing the test with real users
@@explain
Simulated users are too patient and too clear, but that applies to both versions.

@@quiz f32 type=mc lesson=s15-m04-l04
Two raters agree in 94% of the cases. 93% of all ratings are "fine". What do you conclude?

@@options
- Excellent work
- Both ticked blindly for certain
- The cases are too difficult
+ Hardly anything: chance alone would give about 87%; calculate alpha or kappa
@@explain
0.93² + 0.07² ≈ 0.87.

@@quiz f33 type=debug lesson=s15-m04-l05
You merge the ratings of four copies of a judge and one expert. The expert's votes are nearly always overruled. What's the cause?

@@options
- The expert is wrong
+ The copies share their mistakes, but count as four independent witnesses
- Five raters are too few
- The labels are too short
@@explain
Agreement counts only if it could have failed to happen.

@@quiz f34 type=mc lesson=s15-m05-l01
"+38 −36" for 500 cases, and between two runs of the old version "+35 −37". What does this tell you?

@@options
- 36 cases are broken
- The new version is better by 2
+ The flips are within the noise; repeat single suspicious cases before you search
- The test set is useless
@@explain
Without the A/A comparison, you'd be chasing 36 ghosts.

@@quiz f35 type=scenario lesson=s15-m05-l02
Each evaluation costs €80, half of it for the unchanged old version. What saves the most, without risk?

@@options
+ A memory for answers and verdicts, with everything that has an influence in the key
- Evaluating only the new version, without comparison
- Fewer languages
- A cheaper judge without a check
@@explain
The old version doesn't have to be calculated again.

@@quiz f36 type=debug lesson=s15-m05-l02
"Run it again, it'll turn green," says a colleague. The test has a true rate of 60%, the limit is 80%. What's happening?

@@options
- Nothing, repeating is good practice
- The limit is too low
- The rate rises with each run
+ With enough attempts, luck lets any version pass
@@explain
Fix the number of runs in advance, and count all of them.

@@quiz f37 type=predict lesson=s15-m05-l03
```python
offline, online = [2, 1, -1, 3, 1], [1, -1, -1, 2, -2]
print(sum(a * b > 0 for a, b in zip(offline, online)), len(offline))
```

@@options
- `5 5`
+ `3 5`
- `2 5`
- `4 5`
@@explain
The direction was right in three of five releases. That isn't enough to trust the offline number yet.

@@quiz f38 type=scenario lesson=s15-m05-l04
An experiment was planned with 50 : 50. In the new group, 4% of the users are missing. The result is excellent. What do you do?

@@options
- Release it
- Calculate with 48 : 52
+ Don't use the result, and find out why users are missing
- Repeat it until it's worse
@@explain
Maybe the ones for whom the new version crashed are missing.

@@quiz f39 type=mc lesson=s15-m05-l05
Which traces do you need for an honest quality rate over all users?

@@options
- Those with complaints
- The longest ones
- Those of one day without errors
+ A random part, with a known chance of being chosen
@@explain
Suspicious ones may be added, but only with weights.

@@quiz f40 type=debug lesson=s15-m05-l05
The daily alarm has a limit of three standard errors. In four months, the quality has fallen by 5 points, without a single alarm being taken seriously. What would have helped?

@@options
+ A cumulative sum, which adds up small deviations over many days
- A limit of ten standard errors
- Fewer judged traces
- An alarm on Mondays only
@@explain
Slow decline is invisible for a daily limit.

@@exercise c1 level=challenge lesson=s15-m02-l02 title="From judged traces to a statement"
Combine weights, a judge with mistakes, and people. Write `statement(traces, limit, z=1.96)`.

Each trace is a dict `p` (probability of having been chosen), `judge` (0/1), and `human` (0/1 or `None`). Whether a person labelled it was decided at random, independently of everything.

1. Weights w = 1/p. All rates are weighted means: `m(v) = Σ w·v / Σ w`. The variance of a weighted mean over a set of traces: `Σ w² (v − m)² / (Σ w)²`.
2. `rate = m(judge) over all + m(human − judge) over the labelled ones`; variance = sum of both variances.
3. Confusion of the labelled ones, weighted: `"too_kind"` = share of the judge's yes among the human no's, `"too_strict"` = share of the judge's no among the human yes's (3 places, `None` if there are none).
4. Decision: `"ok"` if the lower limit ≥ `limit`; `"not ok"` if the upper limit < `limit`; otherwise `"more labels"` if the variance part of the labelled ones is larger than that of the judge, `"more traces"` if not.

Return `{"rate", "low", "high", "too_kind", "too_strict", "decision"}` (rate and limits with 4 places, cut to 0 … 1 at the end). `ValueError` with fewer than 2 labelled ones.

@@starter
import math

def statement(traces, limit, z=1.96):
    pass
@@check
import math, random
T = lambda p, j, h=None: {"p": p, "judge": j, "human": h}
X = [T(1, 0, 0)] * 4 + [T(1, 1, 0)] * 2 + [T(.1, 1, 1)] * 3 + [T(.1, 1)] * 4 + [T(.1, 0, 1)]
r = statement(X, .5); W = 6 + 80; mj = (2 + 70) / W; e = [(1, 0)] * 4 + [(1, -1)] * 2 + [(10, 0)] * 3 + [(10, 1)]; me = 8 / 46
v1 = (4 * mj ** 2 + 2 * (1 - mj) ** 2 + 100 * (7 * (1 - mj) ** 2 + mj ** 2)) / W ** 2; v2 = sum(w * w * (x - me) ** 2 for w, x in e) / 46 ** 2
assert mj + me > 1 and r["rate"] == r["high"] == 1.0; assert r["too_kind"] == .333 and r["too_strict"] == .25 and r["low"] == round(max(0, mj + me - 1.96 * math.sqrt(v1 + v2)), 4) and r["decision"] == "ok" and r["low"] == .5717, (r, v1, v2)
g = random.Random(1); inside = 0
for _ in range(120):
    Z = []
    for _ in range(8000):
        bad = g.random() < .1; p = .3 if g.random() < (.5 if bad else .1) else .05
        if g.random() < p: Z.append(T(p, int(g.random() < (.25 if bad else .95)), int(not bad) if g.random() < .5 else None))
    s = statement(Z, .8); inside += s["low"] <= .9 <= s["high"]
assert inside >= 104, inside
assert statement([T(1, 1, 1)] * 50, .9)["decision"] == "ok" and statement([T(1, 0, 0)] * 50, .9)["decision"] == "not ok" and statement([T(1, i % 2) for i in range(40)] + [T(1, 1, 1)] * 20, .6)["decision"] == "more traces"
try: statement([T(1, 1, 1), T(1, 1)], .5); assert False
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m03-l03 title="Check a whole answer, at a price"
An answer has to be checked claim by claim, with as little money as possible. Write `check_answer(claims, sources, small, judge, low=0.2, high=0.9, price=(0.001, 0.02), budget=1.0)`.

- `claims`: list of texts, `sources`: dict name → text. Numbers in a claim (`\d+(?:\.\d+)?`) that occur as a complete number in **no** source: the claim is `"invented number"`, without a call.
- Otherwise `small(source text, claim)` → 0 … 1 for each source (price[0] per call), in the order of `sources`. Stop as soon as a value is ≥ `high`: `"supported"`. If the largest of all is < `low`: `"unsupported"`.
- In between: `judge([texts], claim)` → `(verdict, quote)` (price[1] per call) with the texts of the (at most) two best sources, best first (if equal: order in `sources`). Verdict `"yes"`/`"no"`. A `"yes"` counts only if the quote is not empty and occurs in one of these texts (case ignored, single spaces); otherwise, and for `"no"`: `"unsupported"`.
- **Before** each call: if the money spent so far plus its price would exceed `budget` (tolerance 1e-9), the claim becomes `"unchecked"`, and the next claim follows.
- The same claim twice: take over the result without calls.

Return `{"verdicts": [per claim], "cost": 4 places, "action"}`; `action`: `"hold"` if a claim is `"invented number"` or `"unsupported"`, otherwise `"mark"` if one is `"unchecked"`, otherwise `"show"`.

@@starter
import re

def check_answer(claims, sources, small, judge, low=0.2, high=0.9, price=(0.001, 0.02), budget=1.0):
    pass
@@check
log = []
def small(t, c): log.append(("s", t, c)); return {"a": .95, "b": .5, "c": .1}.get(c[0], .3) if c[1] in t else .15
def judge(ts, c): log.append(("j", tuple(ts), c)); return {"b1": ("yes", "Tea  IS hot"), "b2": ("yes", "coffee"), "d3": ("yes", "")}.get(c, ("no", ""))
S = {"x": "1 tea is hot", "y": "2 water 1.5", "z": "3 milk 1"}
r = check_answer(["a1", "b1", "b2", "c1", "a1", "x 7", "d3"], {k: "n " + v for k, v in S.items()}, lambda t, c: small(t, c) if len(c) == 2 else 0, judge)
assert r["verdicts"] == ["supported", "supported", "unsupported", "unsupported", "supported", "invented number", "unsupported"] and r["action"] == "hold", r
assert sum(x[0] == "s" for x in log) == 1 + 3 * 4 and sum(x[0] == "j" for x in log) == 3 and r["cost"] == round(13 * .001 + 3 * .02, 4), (r, len(log))
assert log[4][1] == ("n 1 tea is hot", "n 2 water 1.5") and log[4][0] == "j", log[4]
log.clear(); r = check_answer(["a1", "b1", "a1"], S, small, judge, budget=.004); assert r == {"verdicts": ["supported", "unchecked", "supported"], "cost": .004, "action": "mark"} and len(log) == 4, (r, log)
assert check_answer(["a1"], S, small, judge) == {"verdicts": ["supported"], "cost": .001, "action": "show"} and check_answer(["a5"], {"q": "15 and 5.5"}, small, judge)["verdicts"] == ["invented number"] and check_answer([], S, small, judge)["action"] == "show"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m04-l03 title="Two agents, the same users"
Compare two agents with simulated users: paired, weighted, and with reliability. Write `duel(run, cards, shares, runs=4, seed=0, draws=500)`.

- `run(agent, card, i)` returns a dict `ok` (bool), `valid` (bool), `cost`; `agent` is `"A"` or `"B"`, i = 0 … runs − 1. `cards`: list of dicts `id`, `kind`. `shares`: dict kind → share of real users.
- If a run isn't valid for one of the agents, the **pair** (card, i) is dropped for both. Cards without any valid pair are dropped.
- Per card and agent: the rate = mean of `ok`; `always` = 1.0 if all were successful, otherwise 0.0; mean cost.
- Weight of a card = share of its kind / number of the remaining cards of this kind (kinds without a share: 0). Weighted mean = Σ weight · value / Σ weight.
- Differences B − A: `"rate"`, `"always"`, `"cost"` (relative: B/A − 1), 4 places.
- Interval for the rate by *bootstrap*: `rng = random.Random(seed)`; `draws` times: for each kind (with a share > 0, alphabetically), draw as many cards with replacement as there are (`rng.choices(list, k=…)`, list in the order of `cards`), take the mean of the differences, and weight it with the share; divide by the sum of the shares. Sort the values; `low` = position `int(0.025 · draws)`, `high` = position `int(0.975 · draws) − 1` … each with 4 places.
- `"better"`: `"B"` if low > 0, `"A"` if high < 0, otherwise `None`.

Return `{"rate", "always", "cost", "low", "high", "better", "dropped": number of dropped pairs}`.

@@starter
import random

def duel(run, cards, shares, runs=4, seed=0, draws=500):
    pass
@@check
import random
C = [{"id": i, "kind": k} for i, k in enumerate(["calm"] * 6 + ["hasty"] * 4 + ["rare"] * 2)]
def run(a, c, i):
    ok = True if c["kind"] == "calm" else (i % 2 == 0 or a == "B") if c["kind"] == "hasty" else False
    return {"ok": ok, "valid": not (c["id"] == 0 and i == 1 and a == "B") and c["id"] != 9, "cost": 2.0 if a == "A" else 3.0}
r = duel(run, C, {"calm": .7, "hasty": .3}); assert r == {"rate": .15, "always": .3, "cost": .5, "low": .15, "high": .15, "better": "B", "dropped": 5}, r
assert duel(lambda a, c, i: run("B" if a == "A" else "A", c, i), C, {"calm": .7, "hasty": .3})["better"] == "A" and duel(run, C, {"calm": 1.0})["better"] is None and duel(run, C, {"calm": 1.0})["rate"] == 0.0
g = random.Random(4); P = {(a, i): min(1, max(0, g.gauss(.6 + .15 * (a == "B"), .15))) for a in "AB" for i in range(80)}
D = [{"id": i, "kind": "x" if i % 4 else "y"} for i in range(80)]; f = lambda a, c, i: {"ok": random.Random(f"{a}{c['id']}{i}").random() < P[a, c["id"]], "valid": True, "cost": 1.0}
r = duel(f, D, {"x": .5, "y": .5}, runs=6); s = duel(f, D, {"x": .5, "y": .5}, runs=6); assert r == s and r["better"] == "B" and r["low"] < r["rate"] < r["high"] and .05 < r["high"] - r["low"] < .3, r
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s15-m05-l05 title="The circle, closed"
Write a class `Loop(suite, answer, check, p=0.1, target=0.9, h=4.0)` that connects operation and tests.

- `suite`: dict ID → case. `answer(version, question)` returns a text, `check(case, text)` a bool. A case is a dict `question`, `must` (list of texts), `why`.
- `serve(version, trace_id, question)`: answers, and stores the trace; returns the text. The trace gets judged if `int(sha256(trace_id)[:8 hex characters], 16) / 2³² < p`.
- `observe(judge)`: judges all the new traces chosen that way with `judge(question, text)` (0/1), each once, in the order of storing. For each verdict v: `S = max(0, S + (target − v) − 0.05)`; as soon as S > h: S = 0, and the alarm counts. Returns `{"judged": number, "alarms": number, "bad": [trace IDs with 0]}` of this call.
- `learn(trace_id, must, why, version)`: makes a case `"from-" + trace_id` from a stored trace. It's only accepted if the given `version` **fails** it now; returns `True`/`False`. An unknown trace, or empty `must`: `ValueError`. If a case with the same question (lower case, single spaces) already exists, its `must` is extended by the missing texts instead (the ID stays; it must fail with the extended `must`, otherwise nothing changes).
- `release(old, new, damage=None)`: runs the whole suite with both versions. Returns `{"ok", "broken": sorted IDs, "repaired": sorted IDs, "still_bad": sorted IDs}`. `ok` is true if no case from operation (ID begins with `"from-"`) is broken or still bad, and the damage of the broken ones (dict ID → number, default 1) is smaller than that of the repaired ones, or nothing is broken. For each version and question, call `answer` only once in the lifetime of the loop (the memory also applies to `serve` and `learn`).

@@starter
import hashlib

class Loop:
    def __init__(self, suite, answer, check, p=0.1, target=0.9, h=4.0):
        pass
@@check
calls = []
K = {"v1": {"return?": "14 days", "hours?": "9 to 6", "ship?": "free"}, "v2": {"return?": "30 days", "hours?": "9 to 6", "ship?": "ask us"}, "v3": {"return?": "30 days with seal", "hours?": "9 to 6", "ship?": "free"}}
def answer(v, q): calls.append((v, q)); return K[v].get(" ".join(q.lower().split()), "?")
check = lambda c, t: all(m in t for m in c["must"])
S = {"h": {"question": "hours?", "must": ["9 to 6"], "why": "basic"}, "s": {"question": "ship?", "must": ["free"], "why": "basic"}}
L = Loop(S, answer, check, p=1.0, target=.9, h=2.3)
for i in range(6): assert L.serve("v1", f"t{i}", "return?" if i % 2 else "hours?") in ("14 days", "9 to 6")
assert len(calls) == 2; J = lambda q, t: int("14" not in t); r = L.observe(J); assert r == {"judged": 6, "alarms": 0, "bad": ["t1", "t3", "t5"]} and L.observe(J) == {"judged": 0, "alarms": 0, "bad": []}, r
L.serve("v1", "t6", "return?"); assert L.observe(J)["alarms"] == 1, "0.85 - 0.15 + 0.85 - 0.15 + 0.85 + 0.85 = 3.1 > 2.3"
assert L.learn("t0", ["9 to 6"], "x", "v1") is False and L.learn("t1", ["30 days"], "wrong deadline", "v1") is True and "from-t0" not in L.suite and L.suite["from-t1"]["question"] == "return?" and L.suite["from-t1"]["why"] == "wrong deadline"
assert L.release("v1", "v2") == {"ok": False, "broken": ["s"], "repaired": ["from-t1"], "still_bad": []} and L.release("v1", "v2", {"from-t1": 5})["ok"] and L.release("v1", "v3")["ok"]
L.serve("v2", "t9", " Return? "); assert L.learn("t9", ["30 days", "seal"], "seal", "v2") is True and L.suite["from-t1"]["must"] == ["30 days", "seal"] and "from-t9" not in L.suite and L.release("v1", "v2", {"from-t1": 5}) == {"ok": False, "broken": ["s"], "repaired": [], "still_bad": ["from-t1"]} and L.release("v1", "v3")["ok"]
assert L.learn("t9", ["30"], "x", "v3") is False and L.suite["from-t1"]["must"] == ["30 days", "seal"] and len(calls) == len(set(calls)) and set(S) == {"h", "s"}, "the given suite isn't changed"
for bad in (("zz", ["a"]), ("t1", [])):
    try: L.learn(*bad, "w", "v1"); assert False
    except ValueError: pass
M = Loop({}, lambda v, q: "a", check, p=.2); [M.serve("v", f"id{i}", "q") for i in range(2000)]; assert 330 < M.observe(lambda q, t: 1)["judged"] < 470
print("✓ Challenge 4 passed")
