@@meta
id: s13-m04-exam
title: "Synthetic Data & Instruction Tuning Exam"

@@section intro
This exam checks whether you can generate and filter training data, let a small model learn from a large one, and compose mixtures of instructions, conversations and tool calls.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s13-m04-l01
A model is asked 1,000 times: "Write a customer question." What do you get?

@@options
- 1,000 clearly different questions
- 1,000 identical questions
- Only wrong questions
+ Fluent questions about a few favourite topics, with many near-repetitions
@@explain
The variety has to come from the orders: a grid of topics, persons and difficulties.

@@quiz x2 type=predict lesson=s13-m04-l01
```python
axes = [5, 8, 3]
size = 1
for a in axes:
    size *= a
print(size, round(300 / size, 1))
```

@@options
- `16 18.8`
+ `120 2.5`
- `120 0.4`
- `300 1.0`
@@explain
120 combinations. With 300 examples, each one appears two or three times.

@@quiz x3 type=scenario lesson=s13-m04-l01
A small model is to answer questions about a price list. Which source for the answers do you prefer?

@@options
+ A program that reads the price list and calculates
- The favourite model, asked once
- The average of three models
- Old e-mails
@@explain
Where a program knows the truth, nobody has to guess it.

@@quiz x4 type=debug lesson=s13-m04-l01
A pool was enlarged by Self-Instruct over 50 rounds. At the end, nearly all tasks are about essays. In each prompt, 8 examples were drawn from the whole pool. What helps?

@@options
- More rounds
- A smaller pool
+ Always include tasks written by people in the prompt, and reject similar ones more strictly
- Only drawing the newest ones
@@explain
Otherwise, the generated tasks soon outvote the seeds, and reinforce themselves.

@@quiz x5 type=mc lesson=s13-m04-l02
What's the best check for generated SQL?

@@options
- Asking the generator whether it's sure
- Counting the words
- A judge who likes short queries
+ Execute it against a test database, and compare the result
@@explain
An execution doesn't have to believe anybody.

@@quiz x6 type=predict lesson=s13-m04-l02
```python
p, t, f = 0.5, 0.8, 0.2
kept = p * t + (1 - p) * f
print(round(kept, 2), round(p * t / kept, 2))
```

@@options
- `0.4 0.8`
+ `0.5 0.8`
- `0.5 0.5`
- `0.8 0.5`
@@explain
0.40 good ones and 0.10 bad ones remain. 80% of what's kept is good.

@@quiz x7 type=scenario lesson=s13-m04-l02
A judge gives marks from 1 to 10. Somebody suggests keeping everything from 8 upwards. What do you do first?

@@options
- Take 9, to be on the safe side
- Ask the judge what 8 means
+ Have people rate a sample, and see how many are really good from which mark upwards
- Average the marks of two related judges
@@explain
Only the comparison with people gives the mark a meaning. Calculate a margin for the sample size.

@@quiz x8 type=debug lesson=s13-m04-l02
A model was trained for five generations on the outputs of its predecessor, each time only on the newest data. Rare topics have disappeared. What would have prevented this?

@@options
+ Keeping the real data in the training set, and adding generated data
- A higher temperature in the last round
- Training for longer
- A smaller vocabulary
@@explain
Replacing leads to collapse; accumulating next to the real data avoided it in experiments.

@@quiz x9 type=mc lesson=s13-m04-l03
Which errors of the teacher does the student take over most reliably?

@@options
- Random ones
- None
- Only spelling mistakes
+ Systematic ones, such as a preference for long texts
@@explain
Random errors average out over many examples; systematic ones look like a rule.

@@quiz x10 type=predict lesson=s13-m04-l03
```python
import math
z = [2.0, 0.0]
p = lambda T: math.exp(z[0] / T) / (math.exp(z[0] / T) + math.exp(z[1] / T))
print(round(p(1), 2), round(p(4), 2))
```

@@options
- `0.62 0.88`
- `0.88 0.97`
+ `0.88 0.62`
- `0.5 0.5`
@@explain
A higher temperature makes the distribution softer.

@@quiz x11 type=scenario lesson=s13-m04-l03
A search takes 3 seconds because a large model rates 40 passages for each question. What do you suggest?

@@options
- Rate only the first passage
+ Have the large model rate a few thousand questions once, and train a small cross-encoder with them
- Leave out the search
- Use the large model twice
@@explain
The expensive knowledge is passed on once; afterwards, milliseconds are enough.

@@quiz x12 type=debug lesson=s13-m04-l03
A reranker was trained with grades from 0 to 3. For some questions, all passages got a 3, for others all a 0. The student learns above all to recognise the **question**. What's better?

@@options
+ A loss over differences or orders within a question
- Grades from 0 to 100
- Fewer passages per question
- Only questions with grade 3
@@explain
What matters for ranking is only which passage is better for the same question.

@@quiz x13 type=mc lesson=s13-m04-l04
What teaches a model to follow the system prompt?

@@options
- A very long system prompt
- The same system prompt in all examples
- No system prompts at all
+ The same question with different system prompts and accordingly different answers
@@explain
Only then is the system prompt necessary for predicting the answer.

@@quiz x14 type=predict lesson=s13-m04-l04
```python
refused = {"harmless": (6, 200), "harmful": (45, 50)}
over = refused["harmless"][0] / refused["harmless"][1]
under = 1 - refused["harmful"][0] / refused["harmful"][1]
print(round(over, 2), round(under, 2))
```

@@options
- `0.03 0.9`
- `0.06 0.45`
+ `0.03 0.1`
- `0.97 0.1`
@@explain
3% of the harmless ones refused, 10% of the harmful ones answered. Both belong in the report.

@@quiz x15 type=scenario lesson=s13-m04-l04
Your mixture has 5,000 classifications with one-word answers, and 500 letters with 400 words each. The classification hardly improves. What's the first thing you calculate?

@@options
- The number of files
+ The share of the trained tokens per part: the letters have about 98% of the loss
- The number of layers
- The average length of the questions
@@explain
About 5,000 to 10,000 tokens against more than 200,000. Set the shares by tokens, or weight per answer.

@@quiz x16 type=debug lesson=s13-m04-l04
A fine-tuned assistant answers follow-up questions such as "and in red?" as if nothing had been said before. All 8,000 training examples were single questions. What's missing?

@@options
- A longer context window
- A higher learning rate
- Another tokenizer
+ Conversations with several turns, in which later answers depend on earlier ones
@@explain
References are only learnt from examples that contain some.

@@quiz x17 type=mc lesson=s13-m04-l04
The number of an order is missing in a request. Which training example is best?

@@options
+ A short question asking for the number
- An answer with an invented number
- A refusal
- An empty answer
@@explain
Together with examples in which the number is there, and the model doesn't ask.

@@quiz x18 type=mc lesson=s13-m04-l05
Which part of a trajectory is trained?

@@options
- The results of the tools
- The descriptions of the tools
+ The calls and answers of the assistant, except for faulty steps
- Everything
@@explain
Results come from outside. A faulty step can stay as context, without a loss.

@@quiz x19 type=scenario lesson=s13-m04-l05
You create chains of thought for yes/no questions, and keep those with the right final answer. A colleague finds many nonsensical ones among them. What's the reason?

@@options
- The model is too large
- Yes/no questions have no answer
- The filter was too strict
+ Half of the guesses are right by chance; the intermediate steps must be checked, too, or the answers must be free
@@explain
The fewer possible answers there are, the less a right one proves.

@@quiz x20 type=debug lesson=s13-m04-l05
Two months after fine-tuning, a tool was renamed from `stock` to `inventory`. The model still calls `stock`, although the new description is in the prompt. What would have helped?

@@options
- A larger model
+ Varying the names and descriptions of the tools in the training data
- Training the tool results as well
- A higher rank
@@explain
Then the model learns to read the list, instead of learning one name by heart.

@@quiz x21 type=scenario lesson=s13-m04-l05
An agent succeeds in 60% of the tasks. You have 5,000 checked runs. What's the sensible first step?

@@options
- Reinforcement learning with 100,000 runs
- Training all runs, including the failed ones
+ SFT on the successful, clean, short runs, with a limit per task
- Training only the longest runs
@@explain
That's cheap, and often enough. A reward and an environment come afterwards, if necessary.

@@exercise c1 level=challenge lesson=s13-m04-l02 title="The whole funnel, with a record"
Write `refine(items, tests, human, target)`, which filters generated examples.

Each item: `{"id", "question", "answer", "code": text or None, "score": float}`. `tests` is a list of questions from test sets. `human` is a list of `(score, good)`.

Stages in this order; each example falls out at the first one that applies:
1. `"form"`: question or answer is empty after `strip()`, or the answer contains `as an ai` (upper or lower case doesn't matter).
2. `"duplicate"`: the normalised question is the same as that of an example that has passed all stages up to here (1 and 2). Normalised: lower case, only words (`re.findall(r"\w+", …)`).
3. `"contaminated"`: the question shares a sequence of 5 consecutive normalised words with a test question; if the test question or the question has fewer than 5 words, both must be the same.
4. `"wrong"`: `code` isn't `None`, and `calc(code)` differs from the number in the answer. `calc` evaluates an arithmetic expression with `+ - * /`, brackets and numbers, without `eval`; the number of the answer is the **last** number in it (`-?\d+(?:\.\d+)?`). Tolerance 1e-6. An invalid expression or no number is also `"wrong"`.
5. `"judge"`: `score` is below the threshold. The threshold is the lowest score in `human` for which, among the ones with this score or a higher one, at least the share `target` is good. If there's none: all fall out.

Return `{"kept": [ids in order], "removed": {stage: number}, "threshold": … or None, "sample": [ids]}`: all five stages appear in `removed`, also with 0. `sample` contains, for people to check, the first example removed at each of the stages 3, 4 and 5 (in this order, if there is one).

@@starter
import ast, re

def refine(items, tests, human, target):
    pass
@@check
I = lambda i, q, a="It is 4", c=None, s=9.0: {"id": i, "question": q, "answer": a, "code": c, "score": s}
items = [I(1, "What is two plus two?", c="2+2"), I(2, "what is TWO plus two"), I(3, " "), I(4, "Tell me", "As an AI, I can't"), I(5, "How many legs does a healthy dog have today?"), I(6, "Capital of France!"), I(7, "Capital of France, please"), I(8, "3 times 5", "15 or -15", "3*5"), I(9, "3 times 6", "That's 18.", "3*(4+2)"), I(10, "minus", "-2.5", "-(5/2)"), I(11, "bad code", "4", "2**2"), I(12, "zero", "4", "4/0"), I(13, "no number", "four", "4"), I(14, "weak one", s=6.9), I(15, "ok one", s=7.0), I(16, "weak one!", s=9.5), I(17, "What is 2+2, two plus two?", c="2+2")]
H = [(9, True)] * 8 + [(9, False)] + [(7, True)] * 3 + [(7, False)] + [(5, False)] * 6 + [(10, False)]
r = refine(items, ["So how many legs does a healthy cat have?", "capital of FRANCE"], H, .75)
assert r["kept"] == [1, 7, 9, 10, 15, 17] and r["threshold"] == 7, r
assert r["removed"] == {"form": 2, "duplicate": 2, "contaminated": 2, "wrong": 4, "judge": 1} and r["sample"] == [5, 8, 14], r
r = refine(items[:1], [], [(9, False)], .5); assert r == {"kept": [], "removed": {"form": 0, "duplicate": 0, "contaminated": 0, "wrong": 0, "judge": 1}, "threshold": None, "sample": [1]}
assert refine([I(1, "a b c d e f"), I(2, "x")], ["b c d e f g h", "x y"], H, .7)["kept"] == [2] and refine([I(1, "q", "1", "__import__('os').getcwd()")], [], H, .5)["removed"]["wrong"] == 1
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s13-m04-l03 title="A reranker that learns from a list"
Write a class `Reranker(inputs, hidden, seed=0)`: a small network that learns from the grades of a teacher.

- Parameters from `rng = np.random.default_rng(seed)`, in this order: `W = rng.normal(0, 1/√inputs, (inputs, hidden))`, `b` zeros, `v = rng.normal(0, 1/√hidden, hidden)`. `score(X) = tanh(X @ W + b) @ v` for X (…, inputs).
- `loss(X, grades, mask, T)`: X (questions, passages, inputs), `mask` (questions, passages) with 0 for padding. For each question: target = softmax(grades / T) over the real passages, prediction = softmax(scores) over the same; loss = cross-entropy `−Σ target · log prediction`. Mean over all questions **with at least two different grades** among the real passages; the others don't count. Return `(loss, gradients)`, with the gradients as a dict `"W"`, `"b"`, `"v"`. No question counts: `(0.0, zeros)`.
- `fit(train, valid, lr, epochs, patience, T=1.0)`: `train` and `valid` are tuples `(X, grades, mask)`. Full gradient descent. Before the first and after each step, calculate `ndcg(valid)`. Remember the parameters of the best value (if equal: the earlier ones), stop after `patience` steps without improvement, and restore the best. Return the list of NDCG values.
- `ndcg(data, k=10)`: gain `2^grade − 1`, discount `1/log2(place + 1)`, only the first k places; ties in the score in the original order. Mean over the questions whose ideal value is above 0.

@@starter
import numpy as np

class Reranker:
    def __init__(self, inputs, hidden, seed=0):
        pass
@@check
import numpy as np
g = np.random.default_rng(0)
def data(q, n=12, noise=.5):
    X = g.normal(size=(q, n, 5)); m = np.ones((q, n)); m[::3, 8:] = 0; z = 1.2 * X[..., 0] - np.abs(X[..., 1]) + .4 * X[..., 2]; return X, np.clip(np.round(z + 1.5 + noise * g.normal(size=z.shape)), 0, 3) * m, m
r = Reranker(5, 8, 3); h = np.random.default_rng(3); assert np.allclose(r.W, h.normal(0, 5 ** -.5, (5, 8))) and np.allclose(r.v, h.normal(0, 8 ** -.5, 8)) and not r.b.any()
X, y, m = data(6); y[4] = 2; l, G = r.loss(X, y, m, 1.5); L = []
for i in range(6):
    if len(set(y[i][m[i] > 0])) > 1: s = r.score(X[i])[m[i] > 0]; t = np.exp(y[i][m[i] > 0] / 1.5); t /= t.sum(); L.append(-(t * (s - np.log(np.exp(s).sum()))).sum())
assert len(L) == 5 and np.isclose(l, np.mean(L)), (l, np.mean(L))
for k in ("W", "b", "v"):
    P = getattr(r, k); N = np.zeros_like(P)
    for i in np.ndindex(P.shape): o = P[i]; P[i] = o + 1e-5; a = r.loss(X, y, m, 1.5)[0]; P[i] = o - 1e-5; c = r.loss(X, y, m, 1.5)[0]; P[i] = o; N[i] = (a - c) / 2e-5
    assert np.allclose(G[k], N, atol=1e-7), k
X2 = X.copy(); X2[m == 0] = 1e3; assert np.isclose(r.loss(X2, y, m, 1.5)[0], l), "padding must not have any influence"
z, Z = r.loss(X[:1], y[:1] * 0 + 1, m[:1], 1); assert z == 0.0 and not Z["W"].any()
r.score = lambda X: X[..., 0]; D = (np.array([[[3.], [2], [1], [9]], [[1.], [1], [0], [0]], [[1.], [2], [3], [4]]]), np.array([[0, 3, 1, 0], [1, 0, 0, 0], [0, 0, 0, 0]]), np.array([[1, 1, 1, 0], [1, 1, 1, 1], [1, 1, 1, 1]])); d = 1 / np.log2(np.arange(2, 6)); assert np.isclose(r.ndcg(D), ((7 * d[1] + d[2]) / (7 * d[0] + d[1]) + 1) / 2) and np.isclose(r.ndcg(D, k=1), .5)
A, V, T = data(150), data(40), data(100, noise=0); s = Reranker(5, 16, 1); before = s.ndcg(T); H = s.fit(A, V, .5, 300, 40); assert len(H) <= 301 and np.isclose(s.ndcg(V), max(H)) and s.ndcg(T) > max(.93, before + .05), (before, s.ndcg(T))
q = Reranker(5, 4, 1); H = q.fit(A, V, 0.0, 50, 3); assert len(H) == 4, "patience: 3 steps without improvement"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s13-m04-l05 title="From agent runs to a balanced training set"
Write `training_set(runs, tools, rename, shares, budget)`.

A run: `{"id", "kind", "messages": […], "goal_ok": bool}`. Messages: `{"role": "user"/"assistant"/"tool", "content"}` or, for calls, `{"role": "assistant", "calls": [{"name", "args"}]}`. Tool messages follow directly after the message with the calls, one per call in the same order. `tools`: dict name → set of permitted arguments.

1. Removed are runs with `goal_ok=False`, with a call of a name not in `tools`, or whose last message isn't an assistant message with `content`.
2. Each message gets a `train` flag: `True` for assistant messages, except those with at least one **faulty** call: an argument not permitted, or a result that begins with `"error"`. Runs in which **all** assistant messages with calls are faulty (and there's at least one) are removed as well.
3. **Renaming** against learning names by heart: `rename(run id, name)` returns a new name for each tool name; replace it in all calls. If two different tools **used** in a run get the same name: `ValueError`.
4. The size of a run is the number of trained words: for `content`, `len(content.split())`, for calls, 1 per call + 1 per argument.
5. **Choice:** `shares` gives the share of `budget` (in trained words) per `kind`. For each kind, go through the runs by size, then `id`, and take each as long as the sum doesn't exceed `share · budget`. Stop at the first that doesn't fit.

Return `{"examples": […], "words": {kind: n}, "removed": n}`, with examples `{"id", "kind", "messages"}` sorted by `id`. In the messages: `role`, `train`, and `content` or `calls`. The input isn't changed. Kinds not in `shares` aren't chosen, but don't count as removed.

@@starter
def training_set(runs, tools, rename, shares, budget):
    pass
@@check
import copy
U = lambda t: {"role": "user", "content": t}; A = lambda t: {"role": "assistant", "content": t}; C = lambda *c: {"role": "assistant", "calls": [{"name": n, "args": a} for n, a in c]}; R = lambda t: {"role": "tool", "content": t}
T = {"stock": {"item"}, "pay": {"sum", "to"}}; run = lambda i, k, *m, ok=True: {"id": i, "kind": k, "messages": list(m), "goal_ok": ok}
Q = [run(1, "a", U("x"), C(("stock", {"item": 1}), ("pay", {"sum": 2, "to": "b"})), R("3"), R("ok"), A("done and paid")), run(2, "a", U("x"), C(("stock", {"itm": 1})), R("?"), C(("stock", {"item": 1})), R("5"), A("five")), run(3, "a", U("x"), C(("pay", {"sum": 1})), R("error: no"), A("sorry")), run(4, "a", U("x"), A("no"), ok=False), run(5, "a", U("x"), C(("fly", {})), R("ok"), A("ok")), run(6, "a", U("x"), C(("stock", {})), R("1")),
     run(7, "b", U("thanks a lot"), A("you are welcome")), run(8, "b", U("hi"), A("hello")), run(9, "c", U("x"), A("y")), run(10, "a", U("x"), C(("pay", {"sum": 1})), R("ok"), C(("pay", {"sum": 1}), ("stock", {})), R("ok"), R("error 5"), A("paid")), run(11, "b", U("hi"), A("a b c d"))]
keep = copy.deepcopy(Q); r = training_set(Q, T, lambda i, n: f"{n}_{i}", {"a": .6, "b": .4}, 15); assert Q == keep and r["removed"] == 4, r["removed"]
assert [e["id"] for e in r["examples"]] == [2, 7, 8, 10] and r["words"] == {"a": 6, "b": 4}, (r["words"], [e["id"] for e in r["examples"]])
e = r["examples"][0]; assert e["messages"][1] == {"role": "assistant", "train": False, "calls": [{"name": "stock_2", "args": {"itm": 1}}]} and [m["train"] for m in e["messages"]] == [False, False, False, True, False, True] and e["messages"][5] == {"role": "assistant", "train": True, "content": "five"}
assert [m["train"] for m in r["examples"][3]["messages"]] == [False, True, False, False, False, False, True], "a second result with an error makes the whole message faulty"
r = training_set(Q, T, lambda i, n: n, {"a": 1.0, "b": 0}, 14); assert [x["id"] for x in r["examples"]] == [1, 2, 10] and r["words"] == {"a": 14, "b": 0}
try: training_set(Q, T, lambda i, n: "tool", {"a": 1}, 99); assert False
except ValueError: pass
assert [x["id"] for x in training_set(Q[1:3], T, lambda i, n: "tool", {"a": 1}, 99)["examples"]] == [2], "only the tools used in the run count"
print("✓ Challenge 3 passed")
