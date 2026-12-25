@@meta
id: stage13-final
title: "Stage 13 Final Exam"

@@section intro
This exam checks whether you can adapt a model responsibly: choose a base, plan memory and time, train adapters, build and generate data, learn from preferences, prove the benefit, and decide when fine-tuning isn't the answer.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=scenario lesson=s13-m01-l01
Three candidates fit your hardware and licence. You have budget for one long run, or for several short ones. What do you do?

@@options
- One long run with the candidate that has the best public ranking
- One long run with the largest candidate
+ Short runs with all three, then continue only with the best ones
- Decide by the number of downloads
@@explain
Successive halving: the order before training isn't necessarily the order after training. Short runs show it cheaply.

@@quiz f2 type=predict lesson=s13-m01-l01
```python
import math
loss, tokens, size = 2 * math.log(2), 300, 1200
print(loss * tokens / (math.log(2) * size))
```

@@options
+ `0.5`
- `2.0`
- `0.25`
- `8.0`
@@explain
2 bits per token, 300 tokens: 600 bits for 1,200 bytes. This number can be compared even if the tokenizers differ.

@@quiz f3 type=debug lesson=s13-m01-l02
You added two tokens, and trained a LoRA adapter only on the attention. In the output, the new tokens never appear at sensible places. Why?

@@options
- Two tokens are too few for a tokenizer
- The rank was too small
- New tokens only work after a year of pretraining
+ The new rows were frozen, and so stayed at their starting values
@@explain
Make the new rows trainable explicitly, for example with `trainable_token_indices`. Or use reserved tokens.

@@quiz f4 type=mc lesson=s13-m01-l03
What should an accumulated gradient from several small batches be divided by?

@@options
- By the number of small batches
+ By the number of all trained tokens in them
- By the learning rate
- By the longest example
@@explain
Otherwise, a token in a batch with few trained tokens counts more than one in a batch with many.

@@quiz f5 type=predict lesson=s13-m01-l03
```python
import math
examples, batch, accumulation, epochs, warmup = 1000, 4, 8, 2, 100
steps = math.ceil(examples / (batch * accumulation)) * epochs
print(steps, warmup >= steps)
```

@@options
- `500 False`
- `32 True`
+ `64 True`
- `64 False`
@@explain
Only 64 steps in total. The warm-up of 100 never ends, so the planned learning rate is never reached.

@@quiz f6 type=scenario lesson=s13-m01-l04
New task: 91 points at step 900, 89 at step 400. General tasks: base 74, step 400: 73, step 900: 67. Your limit was "lose at most 2 points". Which checkpoint?

@@options
+ Step 400: the best one among those that keep to the limit
- Step 900, since the new task counts
- The mean of both
- None, since step 400 also loses a point
@@explain
Fix the limit first, then choose. Otherwise, every loss can be talked away afterwards.

@@quiz f7 type=mc lesson=s13-m01-l04
What does replay mean in fine-tuning?

@@options
- Starting the run again with another seed
- Playing the same examples backwards
- Loading the last checkpoint
+ Mixing in a share of general data, so that old abilities stay in use
@@explain
5 to 20% is often enough. It's the simplest means against forgetting.

@@quiz f8 type=debug lesson=s13-m01-l05
A QLoRA run with an 8-billion model crashes for lack of memory, although the weights need only 5 GB of 24. The longest examples have 6,000 tokens, batch 8, checkpointing off. Where do you start?

@@options
- With a smaller rank
+ With the activations: checkpointing on, smaller batch with accumulation, limit the length
- With 3-bit weights
- With fewer epochs
@@explain
Activations grow with layers, batch and length. The adapter itself is tiny here.

@@quiz f9 type=scenario lesson=s13-m02-l01
A shop wants a separate small adaptation for each of 800 customers, on one shared model. Which property matters most?

@@options
- That each adaptation is merged into its own copy
- That each one uses up 2,000 tokens of context
+ That the adaptations are small, and can be exchanged per request in front of the same base
- That training takes at least a day
@@explain
800 merged copies would be 800 models. Separate adapters need megabytes each.

@@quiz f10 type=predict lesson=s13-m02-l02
```python
import numpy as np
A, B = np.array([[1.0, 2.0]]), np.zeros((2, 1))
G = np.array([[1.0, 0.0], [0.0, 1.0]])                 # gradient of the full matrix
print((G @ A.T).ravel().tolist(), (B.T @ G).ravel().tolist())
```

The gradients for B and A in the first step (s = 1):

@@options
- `[0.0, 0.0] [1.0, 2.0]`
- `[1.0, 2.0] [1.0, 2.0]`
- `[1.0, 0.0] [0.0, 1.0]`
+ `[1.0, 2.0] [0.0, 0.0]`
@@explain
B starts at zero, so A gets no gradient in the first step. Only B moves.

@@quiz f11 type=mc lesson=s13-m02-l02
You double the rank and leave `lora_alpha` as it is (normal LoRA). What happens to the scale?

@@options
+ It's halved
- It's doubled
- It stays the same
- It becomes negative
@@explain
s = alpha / r. With rsLoRA, it would be divided by √2 only.

@@quiz f12 type=debug lesson=s13-m02-l03
LoRA with rank 64 on `q_proj` and `v_proj` is clearly worse than full fine-tuning, with 4,000 examples. What do you try first?

@@options
- Rank 512
- More epochs with the same setting
+ Adapters on all layers, including the MLP, and about ten times the learning rate of the full run
- Leaving out alpha
@@explain
For this amount of data, capacity isn't the bottleneck. Places and learning rate usually are.

@@quiz f13 type=mc lesson=s13-m02-l03
What does DoRA train in addition to A and B?

@@options
- A second tokenizer
+ The length of each row of the matrix, separately from its direction
- The bias terms of all layers
- The learning rate
@@explain
The direction comes from W + s·B·A, and the length from m. After merging, it costs nothing at inference.

@@quiz f14 type=predict lesson=s13-m02-l04
```python
import numpy as np
levels = np.linspace(-1, 1, 5)
def restore(w):
    s = np.abs(w).max()
    return (levels[np.abs(w[:, None] / s - levels).argmin(1)] * s).tolist()
print(restore(np.array([0.4, 1.0])), restore(np.array([0.4, 10.0])))
```

@@options
- `[0.4, 1.0] [0.4, 10.0]`
- `[0.5, 1.0] [0.5, 10.0]`
- `[0.0, 1.0] [0.0, 10.0]`
+ `[0.5, 1.0] [0.0, 10.0]`
@@explain
The outlier stretches the scale, and the small weight falls to zero. That's why the scales apply to small blocks.

@@quiz f15 type=scenario lesson=s13-m02-l05
An adapter was trained with QLoRA, then merged into the **original** 16-bit weights, and quantised to 4 bits again with a different method. Which model do you test?

@@options
- The one from training, since it's the most precise
- The merged one in 16 bits, since the rest is only packaging
+ The last one, in exactly the form in which it goes into operation
- None, since merging is exact
@@explain
Two changes after training: other base weights, and another rounding. Both can have effects.

@@quiz f16 type=mc lesson=s13-m02-l05
Why can QLoRA train on 4-bit weights without having to learn with rounded numbers?

@@options
+ The rounded weights are frozen; only A and B change, and they're stored in full precision
- Because 4 bits are precise enough for gradients
- Because the codes are updated only once per epoch
- Because the optimiser is quantised as well
@@explain
The gradient goes through the frozen matrix, but doesn't change it.

@@quiz f17 type=debug lesson=s13-m03-l01
A colleague loads an adapter with `PeftModel.from_pretrained(base, folder)` and goes on training. The loss stays exactly constant. What's the cause?

@@options
- The base is quantised
+ Without `is_trainable=True`, the adapter is loaded frozen
- The adapter's name is missing in the file
- The learning rate is too high
@@explain
Check before each run: how many parameters are trainable, and does one of them change after a step?

@@quiz f18 type=mc lesson=s13-m03-l01
Which information is **not** contained in an adapter folder unless you add it yourself?

@@options
- Rank and alpha
- The target modules
- The name of the base
+ The data version and the training settings
@@explain
Name and possibly revision of the base are in the configuration. Everything about data, seed and gate needs its own record.

@@quiz f19 type=predict lesson=s13-m03-l02
```python
r1, r2, inputs, outputs = 8, 16, 1000, 1000
joined = (r1 + r2) * (inputs + outputs)
print(joined, joined < inputs * outputs)
```

@@options
- `16000 True`
- `256000 True`
+ `48000 True`
- `48000 False`
@@explain
When joining exactly, the ranks add up. It's still far smaller than the full matrix.

@@quiz f20 type=scenario lesson=s13-m03-l02
A service has one single task, one adapter, and the GPU is always busy. Which way of serving fits?

@@options
+ Merge the adapter: no additional calculation per token
- Keep it separate, since that's always faster
- Load the adapter again for each request
- Two copies of the base
@@explain
Separate adapters pay off with several tasks. For a single one, they only cost calculations.

@@quiz f21 type=debug lesson=s13-m03-l03
A model trained on support threads writes "As discussed on the phone, …" to customers who never phoned. Where does it come from?

@@options
- From a temperature that's too low
- From the tokenizer
- From too many epochs only
+ From answers in the data that refer to something that wasn't in the input
@@explain
Such examples teach inventing. Remove them, or add the missing information to the input.

@@quiz f22 type=mc lesson=s13-m03-l03
You use the `messages` format in TRL 1.20 without further settings. What's trained?

@@options
- Only the last answer
+ Every token, including the user's questions
- Only the system prompt
- Nothing, there's an error
@@explain
For answers only: `assistant_only_loss=True`, or the prompt–completion format.

@@quiz f23 type=predict lesson=s13-m03-l04
```python
a, b = 40.0, 0.5
error = lambda n: a * n ** -b
print(error(400), error(1600))
```

Error (in %) with 400 and with 1,600 examples:

@@options
- `2.0 0.5`
- `4.0 1.0`
+ `2.0 1.0`
- `40.0 20.0`
@@explain
With b = 0.5, four times the data halves the error. The next halving would need 6,400 examples.

@@quiz f24 type=scenario lesson=s13-m03-l04
In your data, the same question is answered sometimes with "14 days" and sometimes with "30 days". Both were right: for private and business customers. What's the best repair?

@@options
- Keep the more frequent answer
- Remove both
- Raise the number of epochs
+ Add the type of customer to the input, in training and in operation
@@explain
The data aren't wrong, the input is incomplete. Without the feature, the model can only guess.

@@quiz f25 type=mc lesson=s13-m04-l01
What's the advantage of a grid of axes (person, topic, tone, difficulty) when generating?

@@options
+ The variety is planned and countable, instead of leaving it to the model
- The model writes faster
- Fewer tokens are needed
- Filtering becomes unnecessary
@@explain
Your program distributes the cases, the model only writes them. Gaps become visible immediately.

@@quiz f26 type=predict lesson=s13-m04-l02
```python
p, t, f = 0.5, 0.8, 0.2
kept = p * t + (1 - p) * f
print(kept, p * t / kept)
```

@@options
- `0.8 0.5`
+ `0.5 0.8`
- `0.4 0.8`
- `0.5 0.5`
@@explain
Half is kept, and 80% of it is good. A filter that lets fewer bad ones through would help most.

@@quiz f27 type=debug lesson=s13-m04-l02
A fine-tune with generated data reaches 96% in the test, and 78% at work. Many generated questions had been derived from "typical examples", which somebody had copied from the test set. What was missing?

@@options
- A second judge
- A higher temperature
+ A contamination check of the training data against every test set
- More generated examples
@@explain
The seeds came from the test. Check overlaps before training, including with similar wording.

@@quiz f28 type=mc lesson=s13-m04-l03
Why is the distillation loss multiplied by T²?

@@options
- So that the teacher becomes more confident
- Because there are two models
- So that the loss is never negative
+ So that the size of the gradients hardly depends on the temperature
@@explain
Without the factor, the gradients would shrink by about 1/T² with a rising temperature.

@@quiz f29 type=scenario lesson=s13-m04-l03
Your student agrees with the teacher in 97% of the cases. The teacher is right in 85% of them. How good is the student at most, roughly?

@@options
- 97%, since it agrees with the teacher
+ About as good as the teacher: agreement measures imitation, not truth
- 100%, with more data
- 12%
@@explain
Always measure teacher and student on real labels, checked by people. Agreement alone hides common mistakes.

@@quiz f30 type=debug lesson=s13-m04-l04
The mixture contains 90% short classifications and 10% long reports (by examples). The classification hardly improves. What did nobody calculate?

@@options
+ The share by trained tokens: the long reports dominate the loss
- The number of system prompts
- The size of the vocabulary
- The number of refusals
@@explain
One-word answers contribute few tokens. Plan shares by trained tokens, or weight each answer.

@@quiz f31 type=mc lesson=s13-m04-l05
Why must the results of tools not be trained?

@@options
- They're too short
- They contain JSON
- They're always wrong
+ Otherwise, the model learns to write results itself instead of waiting for them
@@explain
Trained are the calls and the answers of the assistant. The results come from the outside.

@@quiz f32 type=scenario lesson=s13-m04-l05
From 10,000 successful agent runs, 7,000 come from three easy tasks. How do you choose?

@@options
- Take all, more is better
- Only the three easy tasks, as they're safe
+ At most k runs per task, preferably short ones, and check success by the final state
- Only the longest runs
@@explain
Otherwise, the model practises what it can already do. Diversity of the tasks counts.

@@quiz f33 type=predict lesson=s13-m05-l01
```python
gap = {"p1": 3, "p2": -2, "p3": 5, "p4": 4, "p5": -6, "p6": 1}      # words: chosen minus rejected
longer = [p for p, d in gap.items() if d > 0]
print(len(longer), 2 * min(len(longer), len(gap) - len(longer)))
```

How many pairs have a longer chosen answer, and how many remain at most if both directions are to be equally frequent?

@@options
- `4 6`
+ `4 4`
- `2 4`
- `4 2`
@@explain
Two of the four go out. Better still: balance within groups with a similar size of the difference.

@@quiz f34 type=debug lesson=s13-m05-l02
In a DPO run, the first loss is 0.6931, as expected. After 50 steps, it's still 0.6931 to four places. Which cause fits?

@@options
- The pairs are too clean
- β is too small to ever have an effect
- The reference is wrong
+ Nothing is being trained: for example, the adapter is frozen
@@explain
ln 2 at the start is right, but it has to move. Check the trainable parameters, and the difference after one step.

@@quiz f35 type=scenario lesson=s13-m05-l03
Method A beats method B with seed 1 by 2 points, with seed 2 by 0.5, and loses with seed 3 by 1. What do you report?

@@options
- A wins by 2 points
- A wins, as it's ahead in two of three
+ On average +0.5, with a spread larger than that: no difference shown
- B wins, as the last run counts
@@explain
Report all seeds. Choosing the best one would be the luck of the best of many.

@@quiz f36 type=mc lesson=s13-m05-l03
Which comparison answers the question "Was the fine-tune worth it?"

@@options
+ Fine-tune against the base with the best prompt, on untouched test cases, weighted by the real traffic
- Training loss before and after
- Fine-tune against the base without an instruction
- Fine-tune against last year's model
@@explain
The strongest alternative that you'd have without fine-tuning is the right opponent.

@@quiz f37 type=scenario lesson=s13-m05-l04
General tasks: difference −0.5 points, interval from −4.5 to +3.5, margin 3 points. What does the gate say?

@@options
- Passed: the interval contains 0
- Failed: the mean is negative
+ Unclear: a loss of more than 3 points can't be excluded; test more tasks
- Passed: 3.5 is larger than 3
@@explain
What counts is whether the lower end lies above −3. It doesn't yet.

@@quiz f38 type=predict lesson=s13-m05-l05
```python
variants = {"prompt": (0.88, 1), "RAG": (0.91, 3), "tuned": (0.90, 5), "both": (0.915, 7)}   # quality, cost
target = 0.90
good = {k: c for k, (q, c) in variants.items() if q >= target}
print(min(good, key=good.get))
```

@@options
- `both`
- `prompt`
- `tuned`
+ `RAG`
@@explain
The cheapest variant that reaches the target. "both" would be 0.5 points better for more than twice the cost.

@@quiz f39 type=debug lesson=s13-m05-l06
After an alarm, a team trains with the last month's answers of the model as new examples, unchecked. The alarm goes off again shortly afterwards, more strongly. Why?

@@options
- The limit was too low
+ The model learned its own mistakes: only checked or corrected answers may become data
- A month has too few days
- The running sum can't be used twice
@@explain
A feedback loop. Errors at work are valuable examples only once they've been corrected.

@@quiz f40 type=mc lesson=s13-m05-l06
What lets you move to a new base within days?

@@options
- The old adapter
- A long contract with the provider
- A larger learning rate
+ Versioned data, a fixed gate, and a procedure that has been practised before
@@explain
The adapter doesn't fit any other base. Data and tests do.

@@exercise c1 level=challenge lesson=s13-m02-l05 title="The smallest form that's still good enough"
A LoRA adapter is finished. In which form does it go into operation? Write `smallest(W, A, B, s, X, budget, bits=4, block=8)`.

- `W` (outputs, inputs), `A` (r, inputs), `B` (outputs, r), scale `s`. The target is `Y = X @ (W + s·B·A).T`. The error of a form with the matrix `M` is `‖X @ M.T − Y‖ / ‖Y‖` (Frobenius).
- **Quantising** `Q(M)`: divide each row into blocks of `block` neighbouring numbers (the last one may be shorter). Scale = largest absolute value of the block. `n = 2^(bits−1) − 1` levels per side: `code = round(value / scale · n)` (`np.round`), restored `code / n · scale`. A block with only zeros stays zero.
- **Size in bytes:** quantised matrix: `numbers · bits / 8 + 1 per block`. Matrix in 16 bits: 2 per number. Adapter with rank k: `k · (outputs + inputs) · 2`.
- **Forms**, in this order:
  1. `("requantised", None)`: `Q(W + s·B·A)`
  2. `("separate", k)` for k = 0 … r: `Q(W)` plus the best approximation of rank k of `s·B·A` (via the SVD; k = 0: without an adapter)
  3. `("corrected", k)` for k = 1 … r: `Q(W)` plus the best approximation of rank k of `(W + s·B·A) − Q(W)`. This adapter also repairs the rounding.
  4. `("merged", None)`: `W + s·B·A` in 16 bits.
- Return the smallest form with an error ≤ `budget` (+1e-12) as `{"form", "rank", "bytes", "error"}` (error unrounded). If the size is equal: the smaller error, and if that's also equal (1e-12), the earlier one in the order.

@@starter
import numpy as np

def smallest(W, A, B, s, X, budget, bits=4, block=8):
    pass
@@check
import numpy as np
g = np.random.default_rng(0); W = g.normal(size=(16, 20)); W[3, 5] = 9; A = g.normal(size=(4, 20)); B = g.normal(size=(16, 4)) * [2, 1, .3, .01]; X = g.normal(size=(50, 20)); D = .5 * B @ A; Y = X @ (W + D).T
def Q(M, bits=4, block=8):
    n = 2 ** (bits - 1) - 1; R = M.copy()
    for i in range(M.shape[0]):
        for j in range(0, M.shape[1], block):
            v = M[i, j:j + block]; m = abs(v).max(); R[i, j:j + block] = np.round(v / m * n) / n * m if m else 0
    return R
low = lambda M, k: (lambda u, s, v: (u[:, :k] * s[:k]) @ v[:k])(*np.linalg.svd(M, full_matrices=False)); err = lambda M: np.linalg.norm(X @ M.T - Y) / np.linalg.norm(Y); q = 16 * 20 / 2 + 16 * 3
forms = [("requantised", None, q, err(Q(W + D)))] + [("separate", k, q + k * 72, err(Q(W) + low(D, k))) for k in range(5)] + [("corrected", k, q + k * 72, err(Q(W) + low(W + D - Q(W), k))) for k in range(1, 5)] + [("merged", None, 640, 0.0)]
seen = set()
for b in [f[3] * 1.0001 for f in forms] + [0, 1e-3, .01, .02, .03, .04, .05, .1, .2, 5]:
    want = min((f for f in forms if f[3] <= b + 1e-12), key=lambda f: (f[2], f[3])); r = smallest(W, A, B, .5, X, b); seen.add(r["form"]); assert (r["form"], r["rank"], r["bytes"]) == want[:3] and abs(r["error"] - want[3]) < 1e-9, (b, r, want)
assert {"requantised", "corrected", "merged"} <= seen, seen
z = smallest(np.zeros((2, 4)), np.ones((1, 4)), np.ones((2, 1)), 1.0, np.eye(4), 0, block=4); assert z["form"] == "requantised" and z["bytes"] == 6 and z["error"] < 1e-9, z
r8 = smallest(W, A, B, .5, X, .01, bits=8, block=20); assert r8["bytes"] == 336 and r8["form"] == "requantised", r8
k = W.copy(); smallest(W, A, B, .5, X, 1); assert (k == W).all()
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m01-l04 title="A run with replay, a mask and two limits"
Write `finetune(W, A, alpha, task, general, share, lr, steps, scales, limit)`: LoRA training with full gradients, and a choice of step **and** adapter strength.

- Model: `logits = X @ (W + t·s·B·A).T`, W (classes, inputs), A (r, inputs), B starts with zeros, `s = alpha / r`. During training, `t = 1`.
- `task` and `general` are dicts with `"train"` and `"valid"`, each `(X, y, mask)`. `mask` contains 0 or 1 per token. The loss of a part is the mean cross-entropy over tokens with mask 1.
- Training loss: `(1 − share) · loss(task train) + share · loss(general train)`. If a part has no trained token, its loss is 0 and has no gradient.
- One step: calculate the gradients of A and B with the old values of both, then `A −= lr · grad`, `B −= lr · grad`.
- After each step 1 … `steps`, and for each `t` in `scales`, measure both validation losses. Permitted: `general valid ≤ general valid of the base + limit`. Choose the permitted combination with the lowest `task valid`; for equal values (1e-12): the earlier step, then the smaller `t`. The base itself (step 0, `t = 0.0`) is always permitted, and wins if equal.
- Return `{"step", "scale", "task", "general", "A", "B"}`: both validation losses of the choice, and A and B **after this step** (without t).
- `W` and `A` mustn't be changed. Stable for logits of ±1000.

@@starter
import numpy as np

def finetune(W, A, alpha, task, general, share, lr, steps, scales, limit):
    pass
@@check
import numpy as np
g = np.random.default_rng(1); C, I, r = 4, 6, 2; W = g.normal(size=(C, I)); A0 = g.normal(size=(r, I)) * .4
def part(n, M, p=.6): X = g.normal(size=(n, I)); return X, (X @ M.T + g.gumbel(size=(n, C)) * .3).argmax(1), (g.random(n) < p).astype(int)
N = W + g.normal(size=(C, 1)) @ g.normal(size=(1, I)) * 1.5; Tk = {"train": part(80, N), "valid": part(150, N)}; Gn = {"train": part(80, W), "valid": part(150, W)}
def L(M, P): X, y, m = P; z = X @ M.T; l = np.log(np.exp(z).sum(1)) - z[np.arange(len(y)), y]; return (l * m).sum() / max(m.sum(), 1)
def tot(A, B, sh, s=2.0): M = W + s * B @ A; return (1 - sh) * L(M, Tk["train"]) + sh * L(M, Gn["train"])
def num(f, Z, h=1e-6):
    E = np.zeros_like(Z)
    for i in np.ndindex(Z.shape): q = np.zeros_like(Z); q[i] = h; E[i] = (f(Z + q) - f(Z - q)) / 2 / h
    return E
A, B, best = A0.copy(), np.zeros((C, r)), None; base = L(W, Gn["valid"]); all_ = [(L(W, Tk["valid"]), 0, 0.0, base, A, B)]
for k in range(1, 13):
    ga, gb = num(lambda q: tot(q, B, .3), A), num(lambda q: tot(A, q, .3), B); A, B = A - .8 * ga, B - .8 * gb
    for t in (.5, 1.0, 1.5): M = W + t * 2.0 * B @ A; all_.append((L(M, Tk["valid"]), k, t, L(M, Gn["valid"]), A, B))
picks = set()
for lim in (-1, 0, .02, .1, .3, 9):
    w = min((x for x in all_ if x[1] == 0 or x[3] <= base + lim), key=lambda x: x[0]); f = finetune(W, A0, 4, Tk, Gn, .3, .8, 12, [.5, 1.0, 1.5], lim); picks.add((f["step"], f["scale"]))
    assert (f["step"], f["scale"]) == (w[1], w[2]) and np.allclose([f["task"], f["general"]], [w[0], w[3]], atol=1e-5) and np.allclose(f["B"], w[5], atol=1e-4) and np.allclose(f["A"], w[4], atol=1e-4), (lim, f["step"], f["scale"], w[:4])
assert len(picks) >= 3 and finetune(W, A0, 4, Tk, Gn, .3, .8, 12, [.5, 1.0, 1.5], -1)["step"] == 0
off = {**Tk, "train": (*Tk["train"][:2], np.zeros(80, int))}; f = finetune(W, A0, 4, off, Gn, 0.0, .8, 3, [1.0], 9); assert f["step"] == 0 and f["scale"] == 0.0 and (f["B"] == 0).all()
big = finetune(W * 1000, A0, 4, Tk, Gn, .3, .1, 2, [1.0], 9e9); assert np.isfinite([big["task"], big["general"]]).all()
keep = A0.copy(); finetune(W, A0, 4, Tk, Gn, .3, .8, 2, [1.0], 9); assert (keep == A0).all()
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m04-l03 title="A student that knows when to ask"
A small fine-tuned student answers; if it's unsure, the large teacher is asked. Write `cascade(valid, test, cost, target, temperatures)`.

- `valid` and `test` are dicts: `student` (logits, cases × classes), `teacher` (its answer per case), `label` (true class per case).
- **Calibrate:** choose from `temperatures` the T with the lowest mean cross-entropy of `softmax(student / T)` on `valid` (if equal: the first). Confidence = highest probability at this T.
- **Routing** with a threshold τ: confidence ≥ τ → the student's answer (class with the highest logit; if equal: the first), otherwise the teacher's. The student is always asked, so a case costs `cost["student"]`, plus `cost["teacher"]` if it's passed on.
- **Candidates for τ:** each confidence that appears in `valid`, and `inf` (everything to the teacher). A candidate is suitable if on `valid`: `mean − 1.645 · √(mean · (1 − mean) / n) ≥ target`, where mean is the accuracy of the cascade. Choose the suitable one with the lowest cost, i.e. the **smallest** τ. If none is suitable: return `None`.
- **Test:** apply T and τ unchanged to `test`.
- **Next training data:** the cases in `test` that were passed on, and for which the teacher is right and the student is wrong, sorted by falling confidence of the student (the most expensive misjudgements first; if equal: by index).
- Return `{"temperature", "threshold", "accuracy", "cost", "asked", "saved", "learn"}`: accuracy and mean cost per case on `test`, share passed on, `saved` = 1 − cost / cost of using **only the teacher** (without a student); numbers unrounded; `learn` is a list of indices.
- 20,000 validation cases must take less than 3 seconds.

@@starter
import numpy as np

def cascade(valid, test, cost, target, temperatures):
    pass
@@check
import numpy as np, time
def make(seed, n, good=.97, k=5):
    g = np.random.default_rng(seed); y = g.integers(0, k, n); hard = g.random(n) < .4; z = g.normal(size=(n, k)) * 2; z[np.arange(n), y] += np.where(hard, 2.0, 12.0); t = np.where(g.random(n) < good, y, (y + 1) % k); return {"student": z * 3, "teacher": t, "label": y}
V, T = make(0, 400), make(1, 300); c = {"student": 1.0, "teacher": 20.0}; Ts = [.5, 1, 2, 4, 8, 16]
def soft(z, t): e = np.exp((z - z.max(1, keepdims=True)) / t); return e / e.sum(1, keepdims=True)
nll = [-np.mean(np.log(soft(V["student"], t)[np.arange(400), V["label"]] + 1e-300)) for t in Ts]; Tb = Ts[int(np.argmin(nll))]
def acc(D, tau): p = soft(D["student"], Tb); own = p.max(1) >= tau; return np.where(own, D["student"].argmax(1), D["teacher"]) == D["label"], own, p.max(1)
def want(target):
    for tau in sorted(set(acc(V, 0)[2])) + [np.inf]:
        m = acc(V, tau)[0].mean()
        if m - 1.645 * (m * (1 - m) / 400) ** .5 >= target: return tau
got = set()
for target in (.5, .85, .9, .93, .95):
    r = cascade(V, T, c, target, Ts); tau = want(target)
    if tau is None: assert r is None; continue
    ok, own, conf = acc(T, tau); got.add(round(r["asked"], 3)); assert r["temperature"] == Tb and np.isclose(r["threshold"], tau) and np.isclose(r["accuracy"], ok.mean()) and np.isclose(r["asked"], 1 - own.mean()) and np.isclose(r["cost"], 1 + 20 * (1 - own.mean())) and np.isclose(r["saved"], 1 - r["cost"] / 20), (target, r)
    s = T["student"].argmax(1); L = [i for i in range(300) if not own[i] and T["teacher"][i] == T["label"][i] != s[i]]; assert list(r["learn"]) == sorted(L, key=lambda i: (-conf[i], i))
assert len(got) >= 3 and cascade(V, T, c, .999, Ts) is None
bad = {"student": np.zeros((50, 2)), "teacher": np.ones(50, int), "label": np.ones(50, int)}; r = cascade(bad, bad, c, .9, [1, 2]); assert r["temperature"] == 1 and r["threshold"] == np.inf and r["asked"] == 1 and np.isclose(r["saved"], 1 - 21 / 20) and list(r["learn"]) == list(range(50)), r
t0 = time.time(); cascade(make(5, 20000), T, c, .95, Ts); assert time.time() - t0 < 3
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s13-m05-l06 title="The inspection before release"
Before an adapter goes into operation, its whole origin is inspected. Write `inspect(name, things, purpose)`.

`things` is a dict id → dict with `kind`:

| kind | Fields |
|---|---|
| `"base"` | `revision`, `template`, `uses` (set of permitted purposes), `outputs` (bool: may its outputs be used for training?) |
| `"data"` | `rows` (set of row hashes), `made_by` (id of a base or adapter whose outputs are in it, or `None`), `template`, `masked` (bool: personal data removed) |
| `"adapter"` | `base`, `revision` (of the base during training), `template`, `data` (list), `tests` (list), `parent` (adapter or `None`) |
| `"test"` | `rows` |

**Origin** of an adapter: the adapter, its base, its data, its `parent` with everything belonging to it, and for each dataset with `made_by` also this model with everything belonging to it. References may form a circle, or lead to ids that don't exist, or that are of the wrong kind.

Findings are tuples:
- `("missing", id, reference)`: a referenced id doesn't exist, or its kind doesn't fit (base → `"base"`, data → `"data"`, tests → `"test"`, parent → `"adapter"`, made_by → `"base"` or `"adapter"`). `id` is the one that refers. It isn't followed any further.
- `("revision", adapter, base)`: the revision in training differs from that of the base. For every adapter of the origin.
- `("template", adapter, data)`: template of a dataset differs from that of the adapter. Likewise `("template", adapter, base)`. For every adapter of the origin.
- `("purpose", base, purpose)`: `purpose` isn't in `uses`, for bases that `name` or a chain of its parents is based on (**not** via `made_by`).
- `("outputs", base, data)`: the dataset contains outputs of this base (directly, or of an adapter based on it), but it doesn't permit this.
- `("personal", data, None)`: not masked, for each dataset of the origin.
- `("leak", test, data)`: a test of `name` (**only** of this adapter) shares at least one row with a dataset of the origin.
- `("circle", id, None)`: for each adapter of the origin that belongs to its own origin again, i.e. that can be reached from itself by one or more references (adapter → parent, adapter → data → made_by).

Return the findings without duplicates, sorted by `(kind of finding, id, str(third))`. If `name` doesn't exist or isn't an adapter: `ValueError`.

@@starter
def inspect(name, things, purpose):
    pass
@@check
def B(rev="r1", tp="t", uses=("work",), out=True): return {"kind": "base", "revision": rev, "template": tp, "uses": set(uses), "outputs": out}
def D(rows, by=None, tp="t", masked=True): return {"kind": "data", "rows": set(rows), "made_by": by, "template": tp, "masked": masked}
def A(base, data, tests=(), parent=None, rev="r1", tp="t"): return {"kind": "adapter", "base": base, "revision": rev, "template": tp, "data": list(data), "tests": list(tests), "parent": parent}
S = lambda *r: {"kind": "test", "rows": set(r)}
W = {"b": B(), "d": D("abc"), "t": S("x", "y"), "m": A("b", ["d"], ["t"])}; assert inspect("m", W, "work") == [] and inspect("m", W, "sale") == [("purpose", "b", "sale")]
X = {"b": B(), "big": B("r9", uses=(), out=False), "teach": A("big", ["old"], ["t2"], rev="r8"), "old": D("qx", masked=False), "syn": D("de", by="teach"), "syn2": D("fg", by="big", tp="u"), "p": A("b", ["syn"], ["t2"]), "m": A("b", ["syn2"], ["t", "t2"], parent="p"), "t": S("x"), "t2": S("e", "z")}
w = [("leak", "t", "old"), ("leak", "t2", "syn"), ("outputs", "big", "syn"), ("outputs", "big", "syn2"), ("personal", "old", None), ("revision", "teach", "big"), ("template", "m", "syn2")]; assert inspect("m", X, "work") == w, inspect("m", X, "work")
assert inspect("p", X, "work") == [("leak", "t2", "syn"), ("outputs", "big", "syn"), ("personal", "old", None), ("revision", "teach", "big")]
Y = {"b": B(tp="v"), "m": A("b", ["d1", "gone", "t"], ["d1", "t"], parent="b"), "d1": D("a", by="m2"), "m2": A("nob", ["d2"], parent="m3"), "d2": D("x", by="m2"), "m3": A("b", []), "t": S("x"), "far": A("b", ["d1"], parent="far")}
w = [("circle", "m2", None), ("leak", "t", "d2"), ("missing", "m", "b"), ("missing", "m", "d1"), ("missing", "m", "gone"), ("missing", "m", "t"), ("missing", "m2", "nob"), ("template", "m", "b"), ("template", "m3", "b")]; assert inspect("m", Y, "work") == w, inspect("m", Y, "work")
assert ("circle", "far", None) in inspect("far", Y, "work") and ("circle", "m", None) not in inspect("m", {**Y, "far2": A("b", [], parent="m")}, "work")
Z = {"b": B(out=False), "d": D("a", by="m"), "m": A("b", ["d", "d"])}; assert inspect("m", Z, "work") == [("circle", "m", None), ("outputs", "b", "d")]
for bad in ("b", "none"):
    try: inspect(bad, Y, "work"); assert False
    except ValueError: pass
print("✓ Challenge 4 passed")
