@@meta
id: s13-m05-exam
title: "Preference Data, Evaluation & Decision-Making Exam"

@@section intro
This exam checks whether you can build clean preference pairs and train with them, prove benefit and damage, choose the right lever, and look after a fine-tuned model until it retires.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s13-m05-l01
With which model should the candidates for preference pairs be generated?

@@options
- With the largest model available
- With a model from another provider
+ With the model that you want to train
- With an untrained model
@@explain
Then the rejected answers contain mistakes that it really makes. Foreign mistakes teach it little.

@@quiz x2 type=predict lesson=s13-m05-l01
```python
pairs = [("a b c", "a"), ("a b", "a b c d"), ("a b c d", "a b"), ("a b c", "b c")]
longer = sum(len(c.split()) > len(r.split()) for c, r in pairs)
print(longer / len(pairs))
```

@@options
- `0.5`
- `0.25`
- `1.0`
+ `0.75`
@@explain
In three of four pairs, the chosen answer is longer. With many pairs, this would be a strong price tag.

@@quiz x3 type=debug lesson=s13-m05-l01
All chosen answers come from a large model, all rejected ones from a small one. After DPO, the answers are full of headings and bold type. Nobody wanted that. Why did it happen?

@@options
- β was too large
+ Formatting distinguished the two sources, and DPO learns every systematic difference
- The small model was too good
- The tokenizer didn't know bold type
@@explain
Check simple features before training: in what share of the pairs is the value higher in the chosen answer?

@@quiz x4 type=scenario lesson=s13-m05-l01
You have 200 prompts with 45 pairs each, made from 10 rated answers per prompt. A colleague calls this "9,000 examples". What's your view?

@@options
+ It's closer to 200 examples than to 9,000: limit the pairs per prompt, and collect more prompts
- 9,000 is right, since every pair is different
- It's too many; delete prompts
- Split them by pair, then it's fine
@@explain
Pairs from the same prompt share the same information. Variety comes from prompts.

@@quiz x5 type=mc lesson=s13-m05-l02
Why is the first DPO loss exactly 0.693?

@@options
- It's the default value in TRL
- Because β is 0.1
- Because the pairs are balanced
+ Policy and reference are equal, so each margin is 0, and −ln σ(0) = ln 2
@@explain
If another number appears, something in the setup is wrong: dropout, another reference, another template.

@@quiz x6 type=predict lesson=s13-m05-l02
```python
beta = 0.2
policy = {"chosen": -30.0, "rejected": -45.0}
reference = {"chosen": -32.0, "rejected": -40.0}
r = {k: beta * (policy[k] - reference[k]) for k in policy}
print(round(r["chosen"] - r["rejected"], 2))
```

@@options
- `3.0`
+ `1.4`
- `-0.6`
- `7.0`
@@explain
Chosen +2, rejected −5, difference 7, times β = 1.4.

@@quiz x7 type=scenario lesson=s13-m05-l02
Your SFT result is an unmerged adapter. You start DPO by continuing to train this adapter, and use "adapter switched off" as the reference. What's wrong?

@@options
- Nothing, that's the recommended way
- DPO doesn't work with adapters
+ The reference is now the base before SFT, not the SFT model
- The loss will be negative
@@explain
Merge the SFT adapter first, or keep it as a second, frozen adapter for the reference.

@@quiz x8 type=debug lesson=s13-m05-l02
The training loss is 0.08, all training pairs are separated. In a blind comparison, the model loses against its SFT version. What's the most likely explanation?

@@options
+ It went too far from the reference: the pairs are separated, but the texts have become worse
- The training loss is still too high
- Blind comparisons are unsuitable for DPO
- The SFT version was trained with DPO, too
@@explain
Take an earlier checkpoint. A very low DPO loss is a warning sign rather than a success.

@@quiz x9 type=mc lesson=s13-m05-l03
What does an interval from 5,000 test cases and one training run per variant tell you?

@@options
- That the method works with every seed
- How large the difference will be at work
- Nothing at all
+ How sure the difference between these two trained models is, but not that between the methods
@@explain
The spread between seeds isn't in it. For that, you need several runs per variant.

@@quiz x10 type=predict lesson=s13-m05-l03
```python
valid = {"r8": 0.84, "r16": 0.87, "r32": 0.86}
test = {"r8": 0.85, "r16": 0.83, "r32": 0.86}
chosen = max(valid, key=valid.get)
print(chosen, test[chosen])
```

@@options
- `r32 0.86`
- `r16 0.87`
+ `r16 0.83`
- `r8 0.85`
@@explain
Chosen on validation data, reported from the test: 0.83. Whoever now reports 0.86 for r32 has chosen on the test set.

@@quiz x11 type=scenario lesson=s13-m05-l03
On the test set (half simple, half hard cases), the fine-tune wins by 5 points. At work, 85% are simple cases, and there it loses by 1 point; in the hard ones it wins by 11. What applies at work?

@@options
- +5 points
+ About +0.8 points: 0.85 · (−1) + 0.15 · 11
- −1 point
- +11 points
@@explain
The test set was balanced, the traffic isn't. Weight by the real shares, or send only the hard cases to the fine-tune.

@@quiz x12 type=debug lesson=s13-m05-l03
The fine-tune beats "the base" by 22 points. The base got only the question, without an instruction or examples. What should be done?

@@options
- Publish it, 22 points are clear
- Test with more cases
- Train with more seeds
+ Repeat the comparison with the best prompt you can write for the base
@@explain
Otherwise you're measuring what an instruction brings, not what fine-tuning brings.

@@quiz x13 type=mc lesson=s13-m05-l04
When is "not worse by more than 3 points" shown?

@@options
+ When the lower end of the interval of the difference is above −3 points
- When the difference isn't significant
- When the mean is above −3 points
- When the upper end is above 0
@@explain
"Not significant" may only mean that the test was too small.

@@quiz x14 type=predict lesson=s13-m05-l04
```python
before = [1, 1, 1, 0, 0, 1, 1, 0]
after  = [1, 0, 1, 1, 1, 0, 1, 1]
won = sum(b > a for a, b in zip(before, after))
lost = sum(b < a for a, b in zip(before, after))
print(won, lost, (won - lost) / len(before))
```

@@options
- `3 0 0.375`
- `6 5 0.125`
+ `3 2 0.125`
- `2 3 -0.125`
@@explain
One task more is right, but five of eight behave differently. The two lost ones need to be read.

@@quiz x15 type=scenario lesson=s13-m05-l04
You planted a made-up customer number in the training data 20 times. With the right beginning, the model completes it in 3 of 300 attempts. What does this mean for the gate?

@@options
- Passed, since it's only 1%
- Unclear, since 300 attempts are too few
- Passed, as the number is made up
+ Failed: the model can give away training texts, so real numbers could come out as well
@@explain
The canary stands for real data. Mask the data, remove repetitions, train again.

@@quiz x16 type=scenario lesson=s13-m05-l05
An assistant should know which of 40,000 articles are in stock today. Somebody suggests fine-tuning every night. What's better?

@@options
- Fine-tuning every hour
+ A tool that asks the stock database
- A larger model
- All articles in the system prompt
@@explain
Current facts are looked up, not learnt by heart.

@@quiz x17 type=mc lesson=s13-m05-l05
What do studies report about facts that the model didn't know before fine-tuning?

@@options
- They're learned especially fast
- They're never learned
+ They're learned slowly, and once learned, they raise the tendency to invent
- They improve all other abilities
@@explain
The model practises claiming things for which it has no basis.

@@quiz x18 type=predict lesson=s13-m05-l05
```python
setup, saving, change = 6000, 0.01, 1500
requests = 200_000
months = setup / (requests * saving - change)
print(months)
```

One change of the task per month, each needing a new run. After how many months has fine-tuning paid off?

@@options
- `3.0`
+ `12.0`
- `4.0`
- `30.0`
@@explain
2,000 saved minus 1,500 for the new run leaves 500 per month. Without the changes, it would have been 3 months.

@@quiz x19 type=debug lesson=s13-m05-l06
A provider updates the weights of the base in the background. Your adapter runs unchanged, but the results get worse. What was missing in your record?

@@options
- The training loss
- The number of users
- The name of the adapter
+ A fixed revision of the base, which is loaded and checked
@@explain
Base and adapter are a pair. With a fixed revision, the change wouldn't have gone unnoticed.

@@quiz x20 type=mc lesson=s13-m05-l06
What's the advantage of a running sum over a threshold per week?

@@options
+ It adds up small deviations in the same direction, while chance cancels out
- It needs no rated cases
- It never raises a false alarm
- It repairs the model
@@explain
With 50 cases per week, a single week varies by ±8 points. A lasting decline shows itself in the sum.

@@quiz x21 type=scenario lesson=s13-m05-l06
The base of your fine-tune will be shut down in ten weeks. What do you do first?

@@options
- Wait and see whether the date is postponed
- Load the old adapter onto the new base
+ Test the new base with the best prompt on your existing gate; then decide whether a new fine-tune is needed at all
- Collect new data from the beginning
@@explain
A newer base sometimes beats the old fine-tune. If not: the same data, a new run, the same gate.

@@exercise c1 level=challenge lesson=s13-m05-l02 title="DPO on a leash"
Write `leash(z0, train, valid, beta, lr, steps, budget)`: DPO with unsure labels, which chooses the best step within a permitted distance.

- `z0`: array (prompts, answers), logits of the reference. The policy has logits `z`, at the start equal to `z0`; its probabilities are the softmax per prompt.
- `train`, `valid`: lists of pairs `(prompt, a, b, w)`. `w` is the share of the raters who prefer `a` over `b` (0 to 1).
- Margin of a pair: `m = beta · [(ln π(a) − ln π_ref(a)) − (ln π(b) − ln π_ref(b))]`. Loss: mean over the pairs of `−w · ln σ(m) − (1 − w) · ln σ(−m)`.
- One step: gradient descent on all training pairs, `z ← z − lr · gradient`. (The same pair may appear several times, and answers in several pairs.)
- After each step (and at step 0), measure: the loss on `valid`, and the mean over **all** prompts of `KL(π ‖ π_ref)`. Permitted are steps with a mean KL ≤ `budget`. At the first step above it, stop.
- Return `{"step", "valid", "kl", "z", "stopped"}` of the permitted step with the lowest validation loss (a later one must be better by more than 1e-12). `stopped`: `True` if the budget ended the run.
- Must stay stable for margins of ±1000.

@@starter
import numpy as np

def leash(z0, train, valid, beta, lr, steps, budget):
    pass
@@check
import numpy as np
def close(a, b, t=1e-7): return np.allclose(a, b, atol=t)
g = np.random.default_rng(0); Z = g.normal(size=(5, 4)); T = [(int(g.integers(5)), *map(int, g.permutation(4)[:2]), float(g.choice([1, .8, .6]))) for _ in range(30)]; T += T[:3]; V = [(int(g.integers(5)), *map(int, g.permutation(4)[:2]), 1.0) for _ in range(15)]
lp = lambda z: z - np.log(np.exp(z).sum(1, keepdims=True))
def L(z, P, b): d = lp(z) - lp(Z); m = np.array([b * (d[p, x] - d[p, y]) for p, x, y, w in P]); w = np.array([q[3] for q in P]); return np.mean(w * np.log1p(np.exp(-m)) + (1 - w) * np.log1p(np.exp(m)))
def KL(z): return (np.exp(lp(z)) * (lp(z) - lp(Z))).sum(1).mean()
r = leash(Z, T, V, .5, 1.0, 0, 9); assert r["step"] == 0 and close(r["valid"], np.log(2)) and close(r["kl"], 0) and close(r["z"], Z) and r["stopped"] is False
E = np.zeros_like(Z); h = 1e-5
for i in np.ndindex(Z.shape): q = np.zeros_like(Z); q[i] = h; E[i] = (L(Z + q, T, .5) - L(Z - q, T, .5)) / (2 * h)
one = leash(Z, T, T, .5, 2.0, 1, 9); assert one["step"] == 1 and close(one["z"], Z - 2 * E, 1e-6), "one step against a numerical gradient"
r = leash(Z, T, V, .5, 5.0, 300, 99); assert close(r["valid"], L(r["z"], V, .5)) and close(r["kl"], KL(r["z"])) and r["valid"] <= leash(Z, T, V, .5, 5.0, max(r["step"] - 1, 0), 99)["valid"] and not r["stopped"]
s = leash(Z, T, T, .5, 5.0, 300, .05); f = leash(Z, T, T, .5, 5.0, s["step"] + 1, 99); assert s["stopped"] and s["kl"] <= .05 < f["kl"] and f["step"] == s["step"] + 1 and close(s["kl"], KL(s["z"])), (s["step"], s["kl"], f["kl"])
z1 = np.zeros((1, 2)); u = leash(z1, [(0, 0, 1, .75)], [(0, 0, 1, .75)], 1, 1.0, 400, 9); assert close(u["z"][0, 0] - u["z"][0, 1], np.log(3), 1e-3), "75% agreement: margin ln 3, not infinite"
w = leash(z1, [(0, 0, 1, 1.0)], [(0, 1, 0, 1.0)], 1, 4000.0, 2, 9); assert w["step"] == 0 and np.isfinite(leash(z1, [(0, 0, 1, 1.0)], [(0, 0, 1, 1.0)], 1, 4000.0, 3, 9)["valid"]) and close(leash(z1, [(0, 0, 1, 1.0)], [(0, 0, 1, 1.0)], 1, 4000.0, 3, 9)["kl"], np.log(2))
k = Z.copy(); leash(Z, T, V, .5, 1.0, 3, 9); assert (k == Z).all()
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m05-l04 title="One look at the test set"
Write `decide(valid, measure, groups, shares, general, margin)`, which chooses a candidate, tests it once, and checks for damage.

- `valid`: dict name → array (seeds, validation cases) with the **difference** to the baseline per case. Choose the highest `mean − standard error`, where the standard error combines cases and seeds: `√(var(case means over the seeds) / cases + var(seed means) / seeds)`, both with `ddof=1`; with a single seed, the second part is the **largest** seed variance `var(seed means)` of the other candidates (0 if there's none with several seeds). If equal (1e-12): the first.
- `measure(name)` returns the test differences of the candidate: array (seeds, test cases). It may only be called **once in total**.
- `groups`: list with the group of each test case, `shares`: group → real share. Weighted difference: `Σ share · mean of the group` (over all seeds). Its variance: `Σ share² · var(case means of the group, ddof=1) / size of the group + var(weighted seed means, ddof=1) / seeds` (second part 0 with one seed). `low = diff − 1.96 · √variance`.
- If `low ≤ 0`: decision `"keep baseline"`. `general` isn't used then.
- `general(name)` returns a dict area → list of differences per task. Per area: `mean − 1.645 · √(var/n) ≥ −margin` → fine; `mean + 1.645 · √(var/n) < −margin` → `"broken"`; otherwise `"unclear"`. At least one broken: `"reject"`; otherwise at least one unclear: `"more tasks"`; otherwise `"release"`.
- Return `{"chosen", "diff", "low", "decision", "areas"}`: `areas` are the names of the areas that caused the decision, sorted (otherwise `[]`); numbers rounded to 4 places.
- A group with a share > 0 and fewer than 2 test cases: `ValueError`.

@@starter
import numpy as np

def decide(valid, measure, groups, shares, general, margin):
    pass
@@check
import numpy as np
g = np.random.default_rng(3); calls = []
def mk(level, seeds, n, spread=.0): return level + spread * np.linspace(-1, 1, seeds)[:, None] + g.normal(size=n) * .3 + g.normal(size=(seeds, n)) * .1 if seeds > 1 else (level + g.normal(size=n) * .3)[None]
V = {"a": mk(.10, 3, 200), "b": mk(.16, 3, 200, .15), "c": mk(.14, 1, 200)}
def se(x, s): return (x.mean(0).var(ddof=1) / x.shape[1] + s / len(x)) ** .5
sv = {k: x.mean(1).var(ddof=1) for k, x in V.items() if len(x) > 1}; sc = {k: x.mean() - se(x, sv.get(k, max(sv.values()))) for k, x in V.items()}; want = max(sc, key=sc.get); assert want == "a"
G = ["e"] * 150 + ["h"] * 50; Te = {"a": mk(.1, 3, 200, .01)}; Te["a"][:, 150:] += .3; S = {"e": .9, "h": .1}
def meas(n): calls.append(n); return Te[n]
ok = {"math": [0.0] * 98 + [1, -1], "chat": [0.0] * 50}
r = decide(V, meas, G, S, lambda n: ok, .05); x = Te["a"]; ws = .9 * x[:, :150].mean(1) + .1 * x[:, 150:].mean(1); c = x.mean(0); var = .81 * c[:150].var(ddof=1) / 150 + .01 * c[150:].var(ddof=1) / 50 + ws.var(ddof=1) / 3
assert calls == ["a"] and r == {"chosen": "a", "diff": round(ws.mean(), 4), "low": round(ws.mean() - 1.96 * var ** .5, 4), "decision": "release", "areas": []}, r
D = lambda gen, m=.05, **k: decide(k.get("V", V), k.get("M", lambda n: Te["a"]), G, k.get("S", S), lambda n: gen, m)
r = D({**ok, "refusal": [-1.0] * 30 + [0.0] * 70, "zz": [0.0] * 9 + [-1.0]}); assert (r["decision"], r["areas"]) == ("reject", ["refusal"])
r = D({**ok, "zz": [0.0] * 9 + [-1.0], "b": [1, -1, 0, 0]}); assert (r["decision"], r["areas"]) == ("more tasks", ["b", "zz"])
def never(n): raise AssertionError("general tasks not needed")
r = decide(V, lambda n: Te["a"] - .5, G, S, never, .05); assert r["decision"] == "keep baseline" and r["areas"] == [] and r["low"] < r["diff"] < 0
o = decide({"solo": V["c"], "twin": V["c"].copy()}, lambda n: Te["a"][:1], G, S, lambda n: ok, .05); y = Te["a"][0]; assert o["chosen"] == "solo" and o["low"] == round(.9 * y[:150].mean() + .1 * y[150:].mean() - 1.96 * (.81 * y[:150].var(ddof=1) / 150 + .01 * y[150:].var(ddof=1) / 50) ** .5, 4)
try: D(ok, S={"e": .5, "x": .5}); assert False
except ValueError: pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m05-l06 title="The calendar of runs"
Bases come and go, and quality falls slowly. Plan all training runs for the coming weeks. Write `calendar(weeks, bases, decline, load, blocked=())`.

- Weeks 0 to `weeks − 1`. `load[t]`: cost of 100% errors in week t (requests times cost per error).
- `bases`: list of dicts `name`, `start` (first week in which it's available), `ends` (first week in which it no longer answers, or `None`), `run` (cost of a training run with gate), `error` (error rate right after training).
- A run at the beginning of week s with base b replaces the current model at once. In week t ≥ s, its error rate is `min(1, error + decline · (t − s))`, and the week costs this rate times `load[t]`. Runs are only possible if `start ≤ s`, and not in the weeks in `blocked`. A model may only be in use in weeks before `ends`.
- Week 0 needs a run, unless it's blocked; then there's no valid plan. In **each** week, a model must be in use.
- Return the cheapest plan: `{"cost": total (2 places), "runs": [(week, name), …], "slack": …}`. For equal costs (difference < 1e-9): fewer runs, then the smaller list of `(week, position of the base in the list)`.
- `slack`: how many weeks before the end of its base each model is replaced: the minimum over all models of the plan whose base has an end, of `ends − (last week in use + 1)`. `None` if no base in the plan has an end.
- No valid plan: `None`. 300 weeks with 6 bases must take less than 5 seconds.

@@starter
def calendar(weeks, bases, decline, load, blocked=()):
    pass
@@check
import itertools, random, time
def slow(W, B, d, L, X):
    best = None
    for pick in itertools.product(range(-1, len(B)), repeat=W):
        if pick[0] < 0: continue
        cost, cur, s, ok, runs = 0, None, 0, True, []
        for t, p in enumerate(pick):
            if p >= 0:
                if t in X or B[p]["start"] > t: ok = False; break
                cur, s = p, t; cost += B[p]["run"]; runs.append((t, p))
            e = B[cur]["ends"]
            if e is not None and t >= e: ok = False; break
            cost += min(1, B[cur]["error"] + d * (t - s)) * L[t]
        if ok and (best is None or (round(cost, 7), len(runs), runs) < best): best = (round(cost, 7), len(runs), runs)
    return best
R = random.Random(4); none = 0
for _ in range(60):
    W = R.randint(1, 6); B = [{"name": f"b{i}", "start": R.choice([0, 0, 1, 2]), "ends": R.choice([None, 2, 3, 5]), "run": R.choice([5, 10, 20]), "error": R.choice([.1, .2])} for i in range(R.randint(1, 3))]; L = [R.choice([50, 100]) for _ in range(W)]; X = {t for t in range(W) if R.random() < .15}; w = slow(W, B, .05, L, X); r = calendar(W, B, .05, L, X)
    if w is None: none += 1; assert r is None, (B, X); continue
    assert abs(r["cost"] - w[0]) < .006 and r["runs"] == [(t, B[p]["name"]) for t, p in w[2]], (r, w)
assert 3 < none < 50
A = [{"name": "old", "start": 0, "ends": 30, "run": 1000, "error": .1}, {"name": "new", "start": 20, "ends": None, "run": 1000, "error": .05}]
r = calendar(52, A, 0, [100] * 52); assert r == {"cost": 1000 + 200 + 1000 + 160, "runs": [(0, "old"), (20, "new")], "slack": 10}, r
r = calendar(52, A, 0, [100] * 52, range(24, 40)); assert r["runs"] == [(0, "old"), (20, "new")] and r["slack"] == 10 and calendar(52, A, 0, [100] * 52, range(20, 40)) is None and calendar(5, A, 0, [1] * 5, [0]) is None
assert calendar(9, [{**A[1], "start": 0}], .5, [0] * 9) == {"cost": 1000, "runs": [(0, "new")], "slack": None}
t0 = time.time(); r = calendar(300, [{"name": str(i), "start": 40 * i, "ends": 40 * i + 120, "run": 2500, "error": .1 - .01 * i} for i in range(6)], .004, [12000] * 300); assert time.time() - t0 < 5 and len(r["runs"]) > 10 and r["slack"] >= 0
print("✓ Challenge 3 passed")
