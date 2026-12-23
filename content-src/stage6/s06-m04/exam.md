@@meta
id: s06-m04-exam
title: "Pretraining & Instruction Tuning Exam"

@@section intro
This exam checks whether you can prepare pretraining data, plan a run with scaling laws, describe the stages from base model to assistant, build correct training examples for instruction tuning, and measure the result fairly.

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s06-m04-l01
Which order of steps makes the most sense for a web corpus?

@@options
- Tokenize, mix, extract text, filter
- Judge every page with a large model, then remove pages that are too short
+ Extract text, apply cheap rules, apply model-based filters, deduplicate, remove test items, mix
- Mix, then deduplicate each source after tokenization
@@explain
Cheap steps first; the expensive ones then see less data.

@@quiz x2 type=mc lesson=s06-m04-l01
You move from 20 bands × 5 rows to 10 bands × 10 rows. What happens?

@@options
- More unrelated pairs become candidates
+ The threshold rises, so fewer moderately similar pairs become candidates
- Nothing, there are still 100 hash values
- All duplicates are found
@@explain
The threshold is about (1/b)^(1/r): from 0.55 to 0.79.

@@quiz x3 type=predict lesson=s06-m04-l01
```python
sizes, weights, D = {"web": 1000, "math": 10}, {"web": 0.9, "math": 0.1}, 500
print({k: weights[k] * D / sizes[k] for k in sizes})
```

@@options
- `{'web': 0.9, 'math': 0.1}`
- `{'web': 450.0, 'math': 50.0}`
+ `{'web': 0.45, 'math': 5.0}`
- `{'web': 0.5, 'math': 0.5}`
@@explain
The small source is read five times, and the large one not even half.

@@quiz x4 type=scenario lesson=s06-m04-l01
A contamination check with 13-word n-grams finds nothing. The model's benchmark score is suspiciously high. What does that mean?

@@options
- Contamination is ruled out
+ Paraphrases and translations aren't detected by n-grams, so test with fresh private questions
- The n-grams were too short
- The benchmark must be deleted
@@explain
The test finds copies, not rewordings.

@@quiz x5 type=mc lesson=s06-m04-l02
What's true at the compute-optimal split according to Chinchilla?

@@options
- The model is as large as possible
- The number of tokens equals the number of parameters
+ There are about 20 training tokens per parameter
- The loss is zero
@@explain
For that study's data and recipe, and for training cost alone.

@@quiz x6 type=predict lesson=s06-m04-l02
```python
C = 6 * 2e9 * 4e10
hours = C / (1e15 * 0.5) / 3600
print(f"{C:.1e}", round(hours))
```

@@options
- `4.8e+20 133`
+ `4.8e+20 267`
- `8.0e+19 44`
- `4.8e+20 534`
@@explain
4.8·10²⁰ / 5·10¹⁴ = 960,000 s ≈ 267 GPU hours.

@@quiz x7 type=mc lesson=s06-m04-l02
Why is a well-used 8 B model trained on far more than 160 billion tokens?

@@options
- Because the scaling law is wrong
- To fill the vocabulary
- Because more tokens reduce the model's size
+ Because extra training makes a small model better, and a small model is cheaper at every use
@@explain
Total cost includes inference.

@@quiz x8 type=debug lesson=s06-m04-l02
Someone compares two models by loss: 2.10 for A (tokenizer with 32k entries), 2.35 for B (200k entries), and concludes that A is better. What's the error?

@@options
- The loss must be multiplied by the vocabulary size
- B needs a higher learning rate
+ Nats per token aren't comparable across tokenizers; convert to bits per byte of the same text
- Loss is never comparable
@@explain
B's tokens are longer, so each one carries more information.

@@quiz x9 type=mc lesson=s06-m04-l03
Which stage has by far the most training tokens?

@@options
- SFT
- Preference tuning
- Evaluation
+ Pretraining
@@explain
Trillions of tokens, compared with millions to billions later.

@@quiz x10 type=debug lesson=s06-m04-l03
After each restart, a training run begins with the same first batches again. What's the clean solution?

@@options
- Never stop the run
- Choose a random seed at each start
+ Compute the data order from seed, epoch and step, and continue with the saved step
- Train with batch size 1
@@explain
A random seed at each start would lead to repetitions within the epoch too.

@@quiz x11 type=scenario lesson=s06-m04-l03
You need a model that knows a rare language much better, and afterwards chats in it. What's the right order?

@@options
- Preference tuning, then pretraining
+ Continued pretraining on raw text in that language, then instruction tuning
- Only a longer system prompt
- Instruction tuning, then training a new tokenizer
@@explain
Language ability needs a lot of raw text; SFT shapes the behaviour.

@@quiz x12 type=mc lesson=s06-m04-l03
What does interpolating between base and fine-tuned weights achieve?

@@options
- It doubles the number of parameters
- It replaces the need for evaluation
+ It gives a trade-off between the new ability and the old ones, without further training
- It works for any two models with the same shape
@@explain
It works because the two are close together. Two independently trained models aren't.

@@quiz x13 type=mc lesson=s06-m04-l04
Which token is the first whose **prediction** is trained in a chat example?

@@options
- The BOS token
+ The first token of the answer, predicted at the last position of the assistant header
- The second token of the answer
- The first token of the user's message
@@explain
That's exactly where generation starts.

@@quiz x14 type=debug lesson=s06-m04-l04
A data set is cut to 512 tokens on the right; 40% of the examples are longer. After training, long answers never stop properly. Why?

@@options
- 512 isn't a power of the vocabulary size
- The learning rate is too high
+ In the truncated examples, the end-of-turn token is missing, so the model sees long answers without an ending
- Truncation removes the system prompt
@@explain
Leave such examples out, or shorten the conversation by whole turns.

@@quiz x15 type=predict lesson=s06-m04-l04
```python
ids, trained = [1, 9, 4, 7, 2], [0, 0, 0, 1, 1]
print([i if t else -100 for i, t in zip(ids, trained)])
```

@@options
- `[-100, -100, 4, 7, 2]`
- `[1, 9, 4, -100, -100]`
- `[-100, -100, -100, 2, -100]`
+ `[-100, -100, -100, 7, 2]`
@@explain
Labels stand at the same positions as the ids. The library shifts them.

@@quiz x16 type=scenario lesson=s06-m04-l04
Your training data includes tool calls and the results returned by the tools. Which parts should be trained?

@@options
- Everything
+ The assistant's tool calls and answers, but not the results returned by tools
- Only the tool results
- Only the final answer's end token
@@explain
Otherwise the model learns to make up tool results.

@@quiz x17 type=mc lesson=s06-m04-l04
What did the LIMA study suggest?

@@options
- At least a million examples are needed
- SFT replaces pretraining
+ About a thousand carefully chosen examples can turn a good base model into a decent assistant
- Answers should be as long as possible
@@explain
The abilities come from pretraining; the examples show the format and style.

@@quiz x18 type=mc lesson=s06-m04-l05
Which requirement is best checked in code, not by a judge?

@@options
- "Sound friendly"
- "Be convincing"
- "Explain it clearly to beginners"
+ "Answer with valid JSON with the keys name and date"
@@explain
Checks in code are exact, free and repeatable.

@@quiz x19 type=predict lesson=s06-m04-l05
```python
import math
p, n = 0.54, 100
half = 1.96 * math.sqrt(p * (1 - p) / n)
print(round(p - half, 2), round(p + half, 2))
```

@@options
- `0.53 0.55`
+ `0.44 0.64`
- `0.5 0.58`
- `0.54 0.54`
@@explain
50% lies inside. 54 of 100 isn't evidence of an improvement.

@@quiz x20 type=debug lesson=s06-m04-l05
A judge model prefers your new version in 68% of cases, in both orders. The new answers are on average twice as long. What should you check?

@@options
- Whether the judge has enough KV heads
- Whether the vocabulary is the same
+ Whether the preference remains among pairs of similar length
- Nothing, both orders were used
@@explain
Swapping the order removes only the position bias.

@@quiz x21 type=scenario lesson=s06-m04-l05
After SFT with 5,000 answers full of precise facts about small companies, the model invents facts more often. Why?

@@options
- 5,000 examples are too few to change anything
- The tokenizer doesn't know the companies
- The temperature was too low
+ It learned to give precise answers about things it doesn't know
@@explain
Use retrieval for facts, and include examples with "I don't know".

@@exercise c1 level=challenge lesson=s06-m04-l01 title="A resumable mixture stream"
Write a class `MixStream(sources, weights)`: `sources` maps names to lists of examples, `weights` maps names to positive numbers.

- `next()` returns `(name, example)`. At step t (from 0), choose the source with the largest **deficit** `w_i · (t + 1) − taken_i`, where w are the normalised weights; ties go to the source listed first (treat deficits that differ by less than 1e-9 as equal). Each source is read in order and starts again from the beginning at its end.
- `epochs()` returns `{name: completed passes}` as whole numbers.
- `state()` returns a JSON-serialisable object, and `load(state)` continues from there in a **new** object built from the same arguments. The state must contain at most a few numbers per source, not the examples.

@@starter
class MixStream:
    def __init__(self, sources, weights):
        pass

    def next(self):
        pass

    def epochs(self):
        pass

    def state(self):
        pass

    def load(self, state):
        pass
@@check
import json
S = {"web": [f"w{i}" for i in range(50)], "code": ["c0", "c1", "c2"], "math": ["m0"]}
W = {"web": 5, "code": 3, "math": 2}
m = MixStream(S, W); out = [m.next() for _ in range(100)]
names = [n for n, _ in out]
assert names[:10] == ["web", "code", "math", "web", "web", "code", "web", "math", "code", "web"], names[:10]
for t in range(1, 101):
    for n, w in W.items(): assert abs(names[:t].count(n) - w / 10 * t) < 1.0 + 1e-9, "the mixture must be right at every moment"
assert [x for n, x in out if n == "code"][:7] == ["c0", "c1", "c2", "c0", "c1", "c2", "c0"] and m.epochs() == {"web": 1, "code": 10, "math": 20}
a = MixStream(S, W); [a.next() for _ in range(37)]
st = json.dumps(a.state()); assert len(st) < 200, "store numbers, not examples"
b = MixStream(S, W); b.load(json.loads(st)); assert [b.next() for _ in range(63)] == out[37:] and [a.next() for _ in range(63)] == out[37:]
assert b.epochs() == m.epochs()
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s06-m04-l02 title="The best run under real limits"
Use the constants from Lesson 2: `L = 1.8172 + 482.01/N^0.3478 + 2085.43/D^0.3658`.

Write `best_run(gpu_hours, peak, mfu, data_limit, max_params)`, which returns `(N, D, loss, reason)` with the lowest loss, subject to `6·N·D ≤ C`, `D ≤ data_limit` and `N ≤ max_params`, where C follows from the GPU hours. `reason` names what limits the run:

- `"compute"`: the unconstrained optimum satisfies both limits;
- `"data"`: D equals the data limit, and N is chosen by the remaining budget;
- `"params"`: N equals the limit, and D is chosen by the remaining budget;
- `"both"`: N and D are at their limits, and compute is left over (or exactly used up).

The result must be within 0.1% of the optimal N and D.

@@starter
import numpy as np

def best_run(gpu_hours, peak, mfu, data_limit, max_params):
    pass
@@check
import numpy as np
f = lambda N, D: 1.8172 + 482.01 / N ** .3478 + 2085.43 / D ** .3658
H = lambda C: C / (1e15 * .4 * 3600)
N, D, L, r = best_run(H(1e22), 1e15, .4, 1e15, 1e15); assert r == "compute" and abs(N / 9.04e9 - 1) < .01 and np.isclose(6 * N * D, 1e22) and np.isclose(L, f(N, D)), (N, D, L, r)
N, D, L, r = best_run(H(1e22), 1e15, .4, 5e10, 1e15); assert r == "data" and D == 5e10 and np.isclose(N, 1e22 / 6 / 5e10)
N, D, L, r = best_run(H(1e22), 1e15, .4, 1e15, 2e9); assert r == "params" and N == 2e9 and np.isclose(D, 1e22 / 12e9)
N, D, L, r = best_run(H(1e22), 1e15, .4, 5e10, 2e9); assert r == "both" and (N, D) == (2e9, 5e10) and np.isclose(L, f(2e9, 5e10))
rng = np.random.default_rng(0)
for _ in range(40):
    C, Dm, Nm = 10 ** rng.uniform(20, 24), 10 ** rng.uniform(9, 13), 10 ** rng.uniform(8, 12)
    N, D, L, r = best_run(H(C), 1e15, .4, Dm, Nm); assert N <= Nm * (1 + 1e-9) and D <= Dm * (1 + 1e-9) and 6 * N * D <= C * (1 + 1e-6)
    g = np.logspace(7, np.log10(Nm), 4000); d = np.minimum(C / (6 * g), Dm); assert L <= f(g, d).min() + 1e-6, "a better run exists within the limits"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s06-m04-l04 title="From conversations to packed batches"
A conversation is a list of `(role, ids)`. Its template is: BOS once at the start; then for each message the header `HEAD[role]` (a list of ids), the content ids and `EOT`. Trained are the content **and** the EOT of assistant messages.

Write `prepare(conversations, max_len, HEAD, BOS, EOT, PAD)`:

1. If a conversation is longer than `max_len` tokens, remove the **oldest** turns (a user message with everything up to the next user message) until it fits, but keep a leading system message. If not even the last turn fits, or no trained token is left, skip the conversation.
2. Pack: go through the conversations in order and put each into the **first** row where it still fits, otherwise start a new row (first fit).
3. Return a dict of lists of rows, each row `max_len` long: `ids` (padding PAD), `labels` (−100 where not trained), `positions` (starting at 0 for each conversation; 0 for padding) and `segments` (1, 2, … for the conversations in a row; 0 for padding).

@@starter
def prepare(conversations, max_len, HEAD, BOS, EOT, PAD):
    pass
@@check
H = {"system": [10], "user": [11], "assistant": [12, 13]}
c1 = [("user", [50, 51]), ("assistant", [60])]
c2 = [("system", [40]), ("user", [52]), ("assistant", [61, 62]), ("user", [53]), ("assistant", [63])]
c3 = [("user", [54])]
c4 = [("user", [55]), ("assistant", [2])]
r = prepare([c1, c2, c3, c4], 17, H, 1, 2, 0)
assert r["ids"] == [[1, 11, 50, 51, 2, 12, 13, 60, 2, 1, 11, 55, 2, 12, 13, 2, 2], [1, 10, 40, 2, 11, 53, 2, 12, 13, 63, 2] + [0] * 6], r["ids"]
assert r["labels"][0] == [-100] * 7 + [60, 2] + [-100] * 6 + [2, 2] and r["labels"][1] == [-100] * 9 + [63, 2] + [-100] * 6
assert r["positions"][0] == list(range(9)) + list(range(8)) and r["positions"][1] == list(range(11)) + [0] * 6
assert r["segments"] == [[1] * 9 + [2] * 8, [1] * 11 + [0] * 6]
full = prepare([c2], 40, H, 1, 2, 0); assert full["ids"][0][:19] == [1, 10, 40, 2, 11, 52, 2, 12, 13, 61, 62, 2, 11, 53, 2, 12, 13, 63, 2] and sum(l != -100 for l in full["labels"][0]) == 5
assert prepare([c2, c3], 10, H, 1, 2, 0)["ids"] == [], "system plus the last turn needs 11 tokens"
tool = {**H, "tool": [14]}; c5 = [("user", [5]), ("assistant", [6]), ("tool", [7]), ("assistant", [8])]
q = prepare([c5], 20, tool, 1, 2, 0); assert [l for l in q["labels"][0] if l != -100] == [6, 2, 8, 2] and prepare([c5], 14, tool, 1, 2, 0)["ids"] == [], "a turn is never cut in half"
print("✓ Challenge 3 passed")
