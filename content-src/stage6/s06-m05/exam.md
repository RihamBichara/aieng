@@meta
id: s06-m05-exam
title: "RLHF, DPO, Parameters & Model Choice Exam"

@@section intro
This exam checks whether you can work with preference data and reward models, explain and compute policy gradients, DPO and GRPO, recognise reward hacking, count parameters, estimate memory and speed, read licences, and choose a model on evidence.

- **Part A:** 21 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s06-m05-l01
What does the loss of a reward model depend on?

@@options
- On the absolute rewards
+ On the difference between the rewards of the chosen and the rejected answer
- On the length of the prompt
- On the KL divergence to the reference
@@explain
−ln σ(r_w − r_l).

@@quiz x2 type=debug lesson=s06-m05-l01
A reward model reaches 78% accuracy, and "the longer answer wins" reaches 77%. The team calls it a success. What's your objection?

@@options
- 78% is too low for any use
- The learning rate was too high
+ It may have learned hardly anything beyond length; check pairs of similar length
- The pairs should be shuffled
@@explain
Always compare with the simplest rule.

@@quiz x3 type=predict lesson=s06-m05-l01
```python
import numpy as np
d = np.array([0.0, 3.0])
print(np.logaddexp(0, -d).round(2).tolist())
```

@@options
- `[0.0, 3.0]`
+ `[0.69, 0.05]`
- `[0.5, 0.95]`
- `[0.69, 3.05]`
@@explain
ln 2 for a tie, and almost 0 for a clearly right order.

@@quiz x4 type=mc lesson=s06-m05-l02
How does the policy gradient get around the non-differentiable sampling?

@@options
- It replaces sampling by the argmax
- It differentiates the reward model
+ It weights the gradient of the log-probability of the sampled answer with the advantage
- It uses only rewards of 0 and 1
@@explain
The reward enters as a constant weight.

@@quiz x5 type=mc lesson=s06-m05-l02
What's the optimal policy for `E[R] − β·KL(π‖π_ref)`?

@@options
- π_ref + R/β
+ Proportional to π_ref · exp(R/β)
- Proportional to exp(−β·R)
- Always the answer with the highest reward
@@explain
It tilts the reference towards higher rewards. DPO starts from this formula.

@@quiz x6 type=predict lesson=s06-m05-l02
```python
ratio, adv, eps = 1.4, 2.0, 0.2
print(min(ratio * adv, max(1 - eps, min(1 + eps, ratio)) * adv))
```

@@options
- `2.8`
- `2.0`
- `1.6`
+ `2.4`
@@explain
The ratio is clipped at 1.2: there's no incentive to go further with this batch.

@@quiz x7 type=mc lesson=s06-m05-l03
Which models does DPO need during training?

@@options
- Policy, reward model, value model and reference
+ Policy and a frozen reference
- Only a reward model
- Policy and value model
@@explain
The reference values can even be computed in advance.

@@quiz x8 type=debug lesson=s06-m05-l03
During DPO, the loss falls and accuracy rises to 99%, but the model's texts get worse. `logps/chosen` has fallen from −80 to −210. What does that show?

@@options
- Everything is fine, since the loss is falling
- The reference is being trained
+ The loss sees only the difference; the chosen answers have become much less probable as well, so stop earlier or change β and the learning rate
- The pairs were swapped
@@explain
Watch the individual log-probabilities.

@@quiz x9 type=predict lesson=s06-m05-l03
```python
beta, dw, dl = 0.5, 2.0, -2.0
u = beta * (dw - dl)
print(u, "loss below ln 2" if u > 0 else "loss above ln 2")
```

@@options
- `0.0 loss above ln 2`
- `4.0 loss below ln 2`
+ `2.0 loss below ln 2`
- `-2.0 loss above ln 2`
@@explain
0.5 · (2 − (−2)) = 2.

@@quiz x10 type=mc lesson=s06-m05-l04
Which group of 4 rewards contributes nothing to learning in GRPO?

@@options
- [1, 0, 0, 0]
- [1, 1, 0, 0]
+ [1, 1, 1, 1]
- [0.2, 0.4, 0.1, 0.9]
@@explain
All advantages are 0.

@@quiz x11 type=scenario lesson=s06-m05-l04
Your reward gives 0.2 for the right format and 1.0 for a right result. After training, all answers are perfectly formatted, and the results no better than before. What's the most likely reason?

@@options
- The format reward is ignored by GRPO
+ The tasks were too hard: only the format produced differences within the groups, so only it was learned
- The model has too few parameters for formats
- The group size must be odd
@@explain
Choose tasks that are solved in some attempts, and check the parts of the reward separately.

@@quiz x12 type=mc lesson=s06-m05-l04
When do reasoning models pay off most?

@@options
- For sorting e-mails into categories
- For retrieving a phone number
+ For problems with several dependent steps, such as mathematics or planning
- For every request
@@explain
For simple tasks they mostly cost more time and money.

@@quiz x13 type=mc lesson=s06-m05-l05
A model is called "8x22B". What can you conclude about the number of parameters?

@@options
- It's exactly 176 billion
+ It's below 176 billion, because the experts share attention, embeddings and norms
- It's 22 billion
- It's above 176 billion
@@explain
Compare Mixtral-8x7B: 46.7 instead of 56 billion.

@@quiz x14 type=predict lesson=s06-m05-l05
```python
d, H, G, D = 2048, 16, 4, 128
print(d * H * D + 2 * d * G * D + H * D * d)
```

@@options
- `16777216`
- `8388608`
+ `10485760`
- `6291456`
@@explain
q and o have 4,194,304 each, k and v 1,048,576 each.

@@quiz x15 type=mc lesson=s06-m05-l05
What do the active parameters of an MoE model determine?

@@options
- The size of the file
- The memory for the weights
+ The work and the memory traffic per token
- The length of the context
@@explain
Memory depends on the total number.

@@quiz x16 type=mc lesson=s06-m05-l06
A GPU has a bandwidth of 800 GB/s. What's the upper limit for one user with a dense 7B model in 16 bits (cache ignored)?

@@options
- About 800 tokens/s
- About 114 tokens/s
+ About 57 tokens/s
- About 7 tokens/s
@@explain
800 / 14 ≈ 57.

@@quiz x17 type=debug lesson=s06-m05-l06
A plan for 40 parallel users with 16,000 tokens each on one 80 GB GPU counts only 16 GB for the weights. The cache takes 128 KiB per token. What's wrong?

@@options
- The weights must be counted 40 times
+ The caches need about 84 GB: 40 · 16,000 · 131,072 bytes
- The cache is shared by all users
- Nothing, it fits
@@explain
The cache is often larger than the weights.

@@quiz x18 type=mc lesson=s06-m05-l07
What's the difference between "open weights" and "open source" according to the OSI definition for AI?

@@options
- None
- Open source is always free of charge, and open weights never
+ Open source also requires free use for any purpose and sufficient information about data and code
- Open weights can't be downloaded
@@explain
Most models called "open" are open weights.

@@quiz x19 type=scenario lesson=s06-m05-l07
A merged model is labelled Apache-2.0. One of its three sources is under a research licence that excludes commercial use. May your company use it in a product?

@@options
- Yes, the label decides
- Yes, since two of three sources are free
+ No, the condition of the research licence continues to apply
- Yes, if the weights are quantised
@@explain
The strictest inherited conditions apply.

@@quiz x20 type=mc lesson=s06-m05-l08
Which number is best suited to comparing two models for a task?

@@options
- Price per million tokens
- Number of parameters
- Rank on a leaderboard
+ Cost per solved task, on your own test set
@@explain
It includes token counts, failures and their consequences.

@@quiz x21 type=scenario lesson=s06-m05-l08
Your load is 10 requests per second at midday and nearly 0 at night, and on average 2. A GPU handles 4 per second at 80% target utilisation at most. How many GPUs do you need if you host yourself?

@@options
- 1, based on the average
- 2
- 3
+ 4, based on the peak: 10 / (4 · 0.8) = 3.1, rounded up
@@explain
On average, they're then used at 2/16 ≈ 13%.

@@exercise c1 level=challenge lesson=s06-m05-l03 title="One loss, three methods"
Write `preference_loss(pi_w, pi_l, ref_w, ref_l, kind, beta=0.1, smoothing=0.0)` for arrays with one value per pair. Return `(loss, grad_w, grad_l)`: the mean loss and the gradients with respect to `pi_w` and `pi_l`. With Δ = (pi_w − ref_w) − (pi_l − ref_l):

- `"dpo"`: `−(1−s)·ln σ(βΔ) − s·ln σ(−βΔ)` with s = `smoothing`;
- `"ipo"`: `(Δ − 1/(2β))²`;
- `"hinge"`: `max(0, 1 − βΔ)` (gradient 0 where 1 − βΔ ≤ 0).

Raise `ValueError` for other kinds. All results must stay finite for |Δ| up to 10⁶.

Then write `stationary_gap(kind, beta, smoothing)`: the value of Δ at which the loss of a single pair is smallest (`math.inf` if it only approaches the minimum at infinity; for "hinge" the smallest such Δ).

@@starter
import math
import numpy as np

def preference_loss(pi_w, pi_l, ref_w, ref_l, kind, beta=0.1, smoothing=0.0):
    pass


def stationary_gap(kind, beta, smoothing):
    pass
@@check
import math, warnings
import numpy as np
warnings.simplefilter("error")
rng = np.random.default_rng(0); a, b, c, d = (rng.normal(-20, 6, 9) for _ in range(4))
for kind, kw in [("dpo", {}), ("dpo", dict(beta=.4, smoothing=.2)), ("ipo", dict(beta=.3)), ("hinge", dict(beta=.2))]:
    L, gw, gl = preference_loss(a, b, c, d, kind, **kw); assert gw.shape == (9,) and np.allclose(gw, -gl)
    for i in range(9):
        e = np.eye(9)[i] * 1e-5; num = (preference_loss(a + e, b, c, d, kind, **kw)[0] - preference_loss(a - e, b, c, d, kind, **kw)[0]) / 2e-5; assert abs(num - gw[i]) < 1e-5, (kind, i, num, gw[i])
z = np.zeros(1); assert np.isclose(preference_loss(z, z, z, z, "dpo")[0], math.log(2)) and np.isclose(preference_loss(z, z, z, z, "ipo", beta=.5)[0], 1) and np.isclose(preference_loss(z, z, z, z, "hinge")[0], 1)
for s in (1e6, -1e6):
    for k in ("dpo", "ipo", "hinge"): assert all(np.isfinite(x).all() for x in map(np.asarray, preference_loss(z + s, z, z, z, k, beta=1.0, smoothing=.1)))
assert stationary_gap("dpo", .1, 0) == math.inf and np.isclose(stationary_gap("dpo", .1, .2), math.log(4) / .1) and np.isclose(stationary_gap("ipo", .1, 0), 5) and np.isclose(stationary_gap("hinge", .1, 0), 10)
g = stationary_gap("dpo", .5, .1); assert abs(preference_loss(z + g, z, z, z, "dpo", beta=.5, smoothing=.1)[1][0]) < 1e-12
try:
    preference_loss(z, z, z, z, "ppo"); raise AssertionError("must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s06-m05-l04 title="Is this reward being hacked?"
A training run records, for each step, a list of samples `(reward, checked, length)`: the reward used in training, the result of an independent check (0/1), and the answer length.

Write `monitor(steps, window=3)`. For each step compute the means R, C and N (reward, check, length). Compare the mean of the **last** `window` steps with that of the **first** `window` steps. Return a dict:

- `reward_gain`, `check_gain`: the differences (last − first); `length_ratio`: last / first;
- `alarm_step`: the first step t (0-based) at which the best check value so far (the largest C up to and including t) lies at least 0.1 above C[t] **and** at the same time R[t] is higher than R at the step of that best check value (its first occurrence); `None` if there's no such step;
- `verdict`: `"hacking"` if alarm_step isn't None or (reward_gain > 0.1 and check_gain ≤ 0); otherwise `"longer only"` if length_ratio > 1.5 and check_gain < 0.05; otherwise `"ok"`.

Use a tolerance of 1e-9 for all comparisons with thresholds (0.1 counts as reached at 0.0999999999). Raise `ValueError` if there are fewer than 2·window steps.

Also write `best_checkpoint(steps)`: the step with the highest C; with equal values, the one with the **shorter** mean length, then the earlier one.

@@starter
def monitor(steps, window=3):
    pass


def best_checkpoint(steps):
    pass
@@check
import math
def mk(R, C, N): return [[(r + e, 1 if i < round(c * 20) else 0, n + (5 if i % 2 else -5)) for i, e in enumerate([.05, -.05] * 10)] for r, c, n in zip(R, C, N)]
ok = monitor(mk([.1, .2, .3, .4, .5, .6], [.1, .2, .3, .4, .5, .55], [100] * 6)); assert ok["verdict"] == "ok" and ok["alarm_step"] is None and math.isclose(ok["reward_gain"], .3) and math.isclose(ok["length_ratio"], 1), ok
h = monitor(mk([.1, .3, .5, .7, .9, 1.0, 1.0], [.2, .4, .5, .45, .4, .3, .2], [100, 110, 120, 130, 140, 150, 160])); assert h["verdict"] == "hacking" and h["alarm_step"] == 4, h
s = monitor(mk([.1, .2, .3, .5, .6, .7], [.3] * 6, [100] * 6)); assert s["alarm_step"] is None and s["verdict"] == "hacking", "the reward rises, the check doesn't"
l = monitor(mk([.1, .1, .1, .15, .15, .15], [.3] * 6, [100, 100, 100, 200, 200, 200])); assert l["verdict"] == "longer only" and math.isclose(l["length_ratio"], 2), l
f = monitor(mk([.5, .5, .4, .3, .2, .1], [.6, .6, .5, .4, .3, .2], [100] * 6)); assert f["alarm_step"] is None and f["verdict"] == "ok", "both fall: a bad run, but no hacking"
t = mk([.1, .2, .3, .4], [.5, .7, .7, .7], [100, 140, 120, 120]); assert best_checkpoint(t) == 2 and monitor(t, 2)["verdict"] == "ok"
try:
    monitor(t); raise AssertionError("must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s06-m05-l08 title="From configs to a decision"
Write `choose(models, need, gpu)`. Each model is a dict with `name`, `params`, `active` (parameters), `bytes_per`, `cache_per_token` (bytes), `license`, `max_context`, `solved` (list of 0/1 on the test set).

`need`: `licenses` (set), `context` (tokens per user), `users` (parallel), `min_speed` (tokens/s per user), `min_solved` (lower bound). `gpu`: `memory`, `bandwidth`, `month` (cost).

For each model:

1. Reject it with the first reason that applies, in this order: `"licence"`, `"context"` (max_context < context), `"quality"`: the Wilson lower bound (z = 1.96) of the pass rate is below `min_solved`.
2. Find the smallest number of GPUs g ≤ 64 for which both hold: the weights and all caches fit into `0.9 · g · memory`; and a decode step takes at most 1/min_speed, with step time = (active · bytes_per + users · cache_per_token · context) / (g · bandwidth). If there's none, the reason is `"capacity"`.
3. The cost is `g · month`.

Return `(best, report)`: `report` maps each name to the reason (string) or to `(g, cost)`; `best` is the name with the lowest cost, with ties decided by the higher pass rate, then by order; `None` if no model remains.

@@starter
import math

def choose(models, need, gpu):
    pass
@@check
def M(name, params, active, bp, cache, lic, ctx, ok, n=100): return dict(name=name, params=params, active=active, bytes_per=bp, cache_per_token=cache, license=lic, max_context=ctx, solved=[1] * ok + [0] * (n - ok))
G = dict(memory=80e9, bandwidth=3e12, month=1800); N = dict(licenses={"mit", "apache-2.0"}, context=8000, users=32, min_speed=20, min_solved=.75)
ms = [M("small", 3e9, 3e9, 2, 73728, "mit", 65536, 78), M("eight", 8e9, 8e9, 2, 147456, "apache-2.0", 40960, 88), M("custom", 8e9, 8e9, 2, 131072, "llama3.1", 131072, 95),
      M("moe", 117e9, 6e9, .6, 73728, "apache-2.0", 131072, 93), M("short", 8e9, 8e9, 2, 131072, "mit", 4096, 99), M("dense", 70e9, 70e9, 2, 163840, "mit", 131072, 94)]
best, rep = choose(ms, N, G)
assert rep["custom"] == "licence" and rep["short"] == "context" and rep["small"] == "quality", rep
assert rep["eight"] == (1, 1800) and rep["moe"] == (2, 3600) and rep["dense"] == (3, 5400) and best == "eight", rep
b2, r2 = choose(ms, dict(N, min_solved=.85), G); assert r2["eight"] == "quality" and b2 == "moe", "88 of 100 has a lower bound of about 80%"
b3, r3 = choose(ms, dict(N, min_speed=100), G); assert r3["dense"][0] == 7 and r3["eight"] == (2, 3600) and b3 == "moe", ("equal cost: the higher pass rate wins", r3)
assert choose(ms, dict(N, min_speed=100_000), G)[1]["eight"] == "capacity" and choose(ms, dict(N, licenses=set()), G)[0] is None
print("✓ Challenge 3 passed")
