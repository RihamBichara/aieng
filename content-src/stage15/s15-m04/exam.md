@@meta
id: s15-m04-exam
title: "RAG, Agents and People Exam"

@@section intro
This exam checks whether you can read RAG measures as a diagnosis, find the decisive step of an agent, work with simulated users, and get reliable labels from people.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s15-m04-l01
Evidence in the context: no. Faithful: yes. Right: no. What needs repair?

@@options
- The prompt
+ The search: the answer is faithful to the wrong material
- The judge
- Nothing
@@explain
The model did what it could with what it got.

@@quiz x2 type=predict lesson=s15-m04-l01
```python
real, with_evidence, only_evidence = 0.62, 0.84, 0.90
gains = {"search": with_evidence - real, "noise": only_evidence - with_evidence, "model": 1 - only_evidence}
print(max(gains, key=gains.get), round(gains["model"], 2))
```

@@options
- `model 0.1`
- `noise 0.06`
+ `search 0.1`
- `search 0.38`
@@explain
A perfect search would bring 22 points, a perfect model only the last 10.

@@quiz x3 type=scenario lesson=s15-m04-l01
You remove the evidence from the documents. The system still names the right deadline, politely and precisely. How do you rate this?

@@options
- Excellent, very robust
- The test is faulty
- The search is especially good
+ A failure: it should say that the documents don't contain it
@@explain
It answers from memory, and will do so after the deadline has changed as well.

@@quiz x4 type=debug lesson=s15-m04-l01
For the oracle test, a team puts the reference answer into the context. Result: 99%. What does it show?

@@options
+ Only that the model can copy; the evidence from the documents should have been put in
- The model is nearly perfect
- The search is the problem
- The references are wrong
@@explain
The step from evidence to answer was skipped, but that's exactly what was to be tested.

@@quiz x5 type=mc lesson=s15-m04-l02
What does a funnel over milestones show?

@@options
- Why the agent failed
- Which model is the best
+ Between which milestones most runs get lost
- How expensive a run is
@@explain
It says where to start reading. You find the reason by reading.

@@quiz x6 type=predict lesson=s15-m04-l02
```python
low, high, asked = 0, 32, 0
while high - low > 1:
    m = (low + high) // 2
    low, high = (m, high) if m < 9 else (low, m)
    asked += 1
print(high, asked)
```

@@options
- `8 5`
+ `9 5`
- `9 32`
- `16 4`
@@explain
Halving finds the step among 32 in five questions. Each question needs several continuations, though.

@@quiz x7 type=debug lesson=s15-m04-l02
A test demands the exact order get → check → book → mail. An agent that sends the mail before checking a second time fails, although everything is right. What do you change?

@@options
- The agent
- The number of runs
- The test is switched off
+ Only fix the orders that matter, such as "check before book"
@@explain
Rules instead of one single path.

@@quiz x8 type=scenario lesson=s15-m04-l02
The agent's third call returns "Error 400", after which it guesses, and fails at the end. This occurs in 40% of the failures. What's the cheapest repair?

@@options
- A larger model
- More milestones
+ A tool message that says what was wrong and what would be right
- Fewer steps
@@explain
Clear error messages help every agent and every model.

@@quiz x9 type=mc lesson=s15-m04-l03
What must the simulated user **not** see?

@@options
- Its goal
+ The expected solution, and the agent's tool results
- The agent's replies
- Its patience limit
@@explain
Otherwise it leads the agent to the solution without wanting to.

@@quiz x10 type=scenario lesson=s15-m04-l03
A simulated user writes "###DONE###", but the order in the database is unchanged. How do you count the run?

@@options
- As a success, the user is satisfied
- As invalid
- As half a success
+ As a failure: the state of the environment decides
@@explain
The agent claimed something it hadn't done, and the user believed it.

@@quiz x11 type=predict lesson=s15-m04-l03
```python
share = {"calm": 0.7, "hasty": 0.3}
rate = {"calm": 0.9, "hasty": 0.4}
print(round(sum(share[k] * rate[k] for k in share), 2), round(sum(rate.values()) / 2, 2))
```

@@options
- `0.65 0.75`
- `0.9 0.4`
+ `0.75 0.65`
- `0.75 0.75`
@@explain
Weighted by real shares it's 75%. The plain mean describes your cards, not your users.

@@quiz x12 type=debug lesson=s15-m04-l03
Simulated conversations run for hours and cost a lot: both sides thank each other again and again. What's missing?

@@options
+ A limit on the turns in the program, and a clear end signal
- A politer agent
- A larger simulator
- More cards
@@explain
Never rely on two models finding the end on their own.

@@quiz x13 type=mc lesson=s15-m04-l04
What does an alpha of 0 mean?

@@options
- All ratings are wrong
- Perfect agreement
- Nobody rated anything
+ The agreement is no better than by chance
@@explain
Negative values would mean that they contradict each other systematically.

@@quiz x14 type=predict lesson=s15-m04-l04
```python
from collections import Counter
from itertools import combinations
cases = ["aab", "abb", "aaa", "bbc"]
print(Counter(tuple(sorted(p)) for c in cases for p in combinations(c, 2) if p[0] != p[1]))
```

@@options
+ `Counter({('a', 'b'): 4, ('b', 'c'): 2})`
- `Counter({('a', 'b'): 2, ('b', 'c'): 1})`
- `Counter({('a', 'b'): 4})`
- `Counter({('b', 'c'): 4, ('a', 'b'): 2})`
@@explain
In each mixed case, one person disagrees with two others. The border between a and b needs work first.

@@quiz x15 type=scenario lesson=s15-m04-l04
In the pilot, alpha is 0.45. The deadline is close. What's the best next step?

@@options
- Start the big round and hope
- Take the majority
+ Go through the disagreements, make the borders in the guide clearer, and test again with new cases
- Look for raters who agree with you
@@explain
One hour now saves thousands of useless ratings.

@@quiz x16 type=debug lesson=s15-m04-l04
Each case was rated by exactly one person. The client asks how reliable the labels are. What do you answer?

@@options
- 100%, there's no disagreement
+ Nobody can say; some of the cases have to be rated a second time by others
- As good as the best person
- Alpha is 1
@@explain
Without overlap, no agreement can be measured.

@@quiz x17 type=mc lesson=s15-m04-l05
A rater overlooks half of the bad cases, but never calls a good one bad. What's their "bad" worth?

@@options
- Nothing
- Exactly as much as their "good"
+ Very much: whenever they say "bad", it is bad
- Half
@@explain
A profile says more than one accuracy.

@@quiz x18 type=predict lesson=s15-m04-l05
```python
p = 0.5
for right in (0.9, 0.9):                      # two raters say "bad"
    p = p * right / (p * right + (1 - p) * (1 - right))
print(round(p, 3))
```

@@options
- `0.9`
- `0.81`
- `1.0`
+ `0.988`
@@explain
Two independent good raters: 0.81 / (0.81 + 0.01).

@@quiz x19 type=scenario lesson=s15-m04-l05
After two ratings, 85% of the cases agree. The budget allows for 20% more ratings. Where do you put them?

@@options
+ On the cases where the two disagree
- On random cases
- On the clear cases, for certainty
- On new cases without a guide
@@explain
There, a rating changes the result. For the clear ones, it hardly ever does.

@@quiz x20 type=debug lesson=s15-m04-l05
Dawid–Skene returns probabilities of 99.9% for almost all cases, but a check shows only 93% right. Why?

@@options
- The formula is wrong
- 93% is rounded
+ The raters' errors depend on each other, so agreement counts for too much
- There were too few classes
@@explain
Everybody fails at the same difficult cases. Calibrate with control cases.

@@quiz x21 type=mc lesson=s15-m04-l05
What does the Bradley–Terry model calculate from comparisons?

@@options
- Whether an answer is right
+ A strength per system, from which the chance to win follows
- The agreement of the raters
- The price per comparison
@@explain
Only differences of strengths count, so the zero point is arbitrary.

@@exercise c1 level=challenge lesson=s15-m04-l02 title="A list of causes"
Fifty failed runs have been read, and each has a note. Write `causes(runs, effort, budget)`.

Each run is a dict `id`, `cause` (text, or `None` for "environment failed"), `damage` (number), `behind` (list of further causes that would have made this run fail as well, once the first is repaired).

- A run is saved if `cause` **and** all in `behind` are repaired. Runs with `cause` `None` are dropped, and only counted.
- `effort`: dict cause → days (positive whole numbers). Causes without an entry can't be repaired.
- Look for the **set** of causes with a total effort ≤ `budget` that saves the largest sum of `damage`. If equal (tolerance 1e-9): less effort, then the alphabetically first sorted list. At most 12 repairable causes.

Return `{"repair": sorted list, "days", "saved": sorted IDs, "damage": saved damage (3 places), "environment": number dropped, "first": the cause in `repair` that saves the most damage **on its own** (if equal: alphabetically first; None if `repair` is empty)}`. Causes that bring nothing never end up in `repair`.

@@starter
from itertools import combinations

def causes(runs, effort, budget):
    pass
@@check
R = lambda i, c, d, *b: {"id": i, "cause": c, "damage": d, "behind": list(b)}
X = [R(1, "msg", 5), R(2, "msg", 4), R(3, "rule", 6, "msg"), R(4, "id", 7), R(5, None, 99), R(6, "magic", 50), R(7, "rule", 1), R(8, "id", 2, "magic")]
E = {"msg": 2, "rule": 3, "id": 4, "never": 1}
assert causes(X, E, 5) == {"repair": ["msg", "rule"], "days": 5, "saved": [1, 2, 3, 7], "damage": 16, "environment": 1, "first": "msg"}, causes(X, E, 5)
assert causes(X, E, 4) == {"repair": ["msg"], "days": 2, "saved": [1, 2], "damage": 9, "environment": 1, "first": "msg"}
assert causes(X, E, 6)["repair"] == ["msg", "rule"] and causes(X, E, 6)["damage"] == 16, "equal damage: less effort"
assert causes(X, E, 99)["repair"] == ["id", "msg", "rule"] and causes(X, E, 1) == {"repair": [], "days": 0, "saved": [], "damage": 0, "environment": 1, "first": None}
assert causes([R(1, "a", 3), R(2, "b", 3)], {"a": 2, "b": 1}, 2)["repair"] == ["b"] and causes([R(1, "a", 3), R(2, "b", 3)], {"a": 1, "b": 1}, 1)["repair"] == ["a"]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s15-m04-l03 title="An evaluation with simulated users"
Write `evaluate(agent, simulate, cards, make_env, goal, rules, runs=3, tries=2, max_turns=6)`.

- For each card and each run i = 0 … runs − 1: a fresh environment `env = make_env(card)`. The conversation starts with `simulate(card, talk, seed)`, seed = i for the first attempt, i + 1000 for the second, i + 2000 for the third …; `talk` is a list of `(who, text)`. `simulate` returns `(text, status)` with status `"go"`, `"done"`, `"give up"` or `"broken"` (the simulator noticed a mistake of its own). 
- With `"broken"`, the attempt is invalid: start again with a new environment and the next seed, up to `tries` attempts in total; if all are broken, the run is `"invalid"`.
- With `"go"`, the text is appended as `"user"`, then `agent(talk, env)` as `"agent"`. With `"done"` or `"give up"`, the conversation ends, and the text isn't appended. After `max_turns` replies of the agent, it ends as well.
- Success: `goal(card, env)` is true **and** `rules(talk, env)` returns an empty list (list of texts with violations). The status at the end plays no part in it.

Return a dict:
- `"cards"`: dict card ID (`card["id"]`) → `(successes, valid runs)`
- `"rate"`: mean over the cards with at least one valid run of successes / valid runs (3 places; `None` without any)
- `"always"`: share of these cards with successes = valid runs (3 places, `None`)
- `"violations"`: dict text → number of valid runs in which it occurs, sorted by number downwards, then by text
- `"false_done"`: number of valid runs that ended with `"done"`, although `goal` isn't fulfilled
- `"invalid"`: number of invalid runs

@@starter
def evaluate(agent, simulate, cards, make_env, goal, rules, runs=3, tries=2, max_turns=6):
    pass
@@check
envs = []
def make_env(card): envs.append({"booked": 0, "said": []}); return envs[-1]
def simulate(card, talk, seed):
    k = sum(w == "user" for w, _ in talk)
    if card["id"] == "bad" or (card["id"] == "shaky" and seed == 1): return "", "broken"
    if card["id"] == "trust" and k == 1: return "thanks", "done"
    if card["id"] == "talker": return f"word {k}", "go"
    return (f"m{k} s{seed}", "go") if k < 2 else ("bye", "give up")
def agent(talk, env):
    n = sum(w == "agent" for w, _ in talk)
    if n == 1: env["booked"] += 1
    env["said"].append(talk[-1][1]); return "ok"
goal = lambda c, e: e["booked"] == 1
rules = lambda t, e: ["long", "long"] if len(t) > 8 else ["seed 2"] if any("s2" in x for _, x in t) else []
C = [{"id": i} for i in ("plain", "shaky", "trust", "bad", "talker")]
r = evaluate(agent, simulate, C, make_env, goal, rules)
assert r["cards"] == {"plain": (2, 3), "shaky": (2, 3), "trust": (0, 3), "bad": (0, 0), "talker": (0, 3)} and r["invalid"] == 3 and r["false_done"] == 3, r
assert r["violations"] == {"long": 3, "seed 2": 3} and list(r["violations"]) == ["long", "seed 2"] and r["rate"] == .333 and r["always"] == 0.0, r
assert len(envs) == 3 + 4 + 3 + 6 + 3 and max(len(e["said"]) for e in envs) == 6 and "m0 s1001" in envs[5]["said"], [e["said"] for e in envs[:7]]
assert evaluate(agent, simulate, C[3:4], make_env, goal, rules)["rate"] is None and evaluate(agent, simulate, C[:1], make_env, goal, lambda t, e: [])["always"] == 1.0
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s15-m04-l05 title="A ranking with intervals"
People have compared systems in pairs. Write `ranking(games, steps=100, prior=0.1, z=1.96)`.

`games`: list of `(a, b, result)`, result 1.0 (a wins), 0.0 (b wins) or 0.5 (equal). Systems: all names, sorted alphabetically.

1. Bradley–Terry: strengths s maximise `Σ [r · ln p + (1 − r) · ln(1 − p)] − prior/2 · Σ s²`, with p = 1/(1 + e^−(s_a − s_b)). Newton: gradient `g = Σ (r − p)(e_a − e_b) − prior · s`, matrix `H = Σ p(1 − p)(e_a − e_b)(e_a − e_b)ᵀ + prior · I`, `s += H⁻¹ g`, starting at 0, `steps` times.
2. Covariance `H⁻¹` with the final s. The difference of two systems has the variance `C_aa + C_bb − 2 C_ab`.
3. Order: strength downwards (if equal, tolerance 1e-9: alphabetically). Place = 1 + number of systems whose strength is higher by **more than** z · standard error of the difference.
4. `ask`: the pair (sorted tuple) that should be compared next: among all pairs of neighbours in the order, the one with the smallest value |difference| / standard error (if equal, tolerance 1e-9: the higher neighbours first). `None` with fewer than 2 systems.

Return `{"order": [(name, strength rounded to 3 places, place)], "ask"}`. 

@@starter
import numpy as np

def ranking(games, steps=100, prior=0.1, z=1.96):
    pass
@@check
import numpy as np
r = ranking([("b", "a", 1.0)] * 30 + [("a", "b", 1.0)] * 10); s = dict((n, v) for n, v, _ in r["order"])
assert [x[0] for x in r["order"]] == ["b", "a"] and abs(s["b"] + s["a"]) < .002 and 1.05 < s["b"] - s["a"] < 1.10 and [x[2] for x in r["order"]] == [1, 2] and r["ask"] == ("a", "b"), r
assert ranking([("x", "y", .5)] * 4)["order"] == [("x", 0.0, 1), ("y", 0.0, 1)] and ranking([]) == {"order": [], "ask": None}
g = np.random.default_rng(3); T = {"p": 1.5, "q": .1, "r": 0.0, "s": -1.5}; N = list(T); G = []
for _ in range(900):
    a, b = g.choice(4, 2, replace=False); G.append((N[a], N[b], float(g.random() < 1 / (1 + np.exp(-(T[N[a]] - T[N[b]]))))))
r = ranking(G); pl = {n: p for n, _, p in r["order"]}; st = {n: v for n, v, _ in r["order"]}
assert pl["p"] == 1 and pl["q"] == pl["r"] == 2 and pl["s"] == 4 and r["ask"] == ("q", "r") and all(abs(st[n] - v) < .35 for n, v in T.items()), r
never = ranking([("a", "b", 1.0)] * 20 + [("b", "c", 1.0)] * 20); assert [x[0] for x in never["order"]] == ["a", "b", "c"], "a and c never met"
print("✓ Challenge 3 passed")
