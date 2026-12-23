@@meta
id: stage6-final
title: "Level 6 Final Examination: LLM Fundamentals"

@@section intro
This exam covers all five modules of Level 6: what language models compute and how their architectures differ; tokenization and vocabularies; context windows, rotary positions and attention variants; pretraining data, scaling laws and instruction tuning; and preference learning, reinforcement learning, model sizing, licences and model choice. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (eight per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Level 6 counts as complete when you pass this exam, finish every module and sign off every project. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=mc lesson=s06-m01-l01
What does a causal language model output for an input of T tokens?

@@options
- One sentence
- T token ids
+ T probability distributions over the vocabulary, one for the token after each position
- One probability for the whole text
@@explain
During generation, only the last one is used. Training uses all of them.

@@quiz f2 type=predict lesson=s06-m01-l01
```python
import math
p = [0.5, 0.25, 0.5]                     # probability of each actual next token
bits = -sum(math.log2(x) for x in p)
print(bits, round(2 ** (bits / 3), 2))
```

@@options
- `4.0 0.4`
- `1.33 2.52`
+ `4.0 2.52`
- `4.0 16.0`
@@explain
1 + 2 + 1 bits; the perplexity is 2 to the power of the mean, 4/3.

@@quiz f3 type=scenario lesson=s06-m01-l02
An assistant states an exact but false court ruling, in perfect style. What's the best explanation?

@@options
- The temperature was exactly 0
- The database is out of date
+ The model produces plausible continuations and has no built-in check of whether they're true
- The context window overflowed
@@explain
Give it sources in the context, and check citations in code.

@@quiz f4 type=mc lesson=s06-m01-l03
Which statement about RMSNorm is correct?

@@options
- It subtracts the mean and divides by the standard deviation
+ It divides by the root mean square and has a learned scale, but doesn't subtract the mean
- It normalises over the batch
- It has no parameters
@@explain
It's simpler than LayerNorm and just as good in practice.

@@quiz f5 type=mc lesson=s06-m01-l04
What does the router in a mixture-of-experts layer do?

@@options
- It sends whole requests to different servers
- It averages all experts equally
+ It chooses a few experts for each token and weights their outputs
- It selects the attention heads
@@explain
The choice is made per token and per layer.

@@quiz f6 type=debug lesson=s06-m01-l05
A colleague wants to fill in a gap in the middle of a sentence with an encoder–decoder model trained on span corruption and passes the sentence with an empty space at the gap. The output is useless. What's missing?

@@options
- A higher temperature
+ The sentinel token that marks the gap, as in training
- A causal mask in the encoder
- A larger vocabulary
@@explain
The model has learned to produce the text belonging to a sentinel.

@@quiz f7 type=mc lesson=s06-m01-l06
GPT-2's `c_attn.weight` has shape (768, 2304). Why?

@@options
- It contains three layers
+ It holds the projections for q, k and v side by side, stored as (inputs, outputs)
- It's the embedding for 2,304 tokens
- 2,304 is the context length
@@explain
Its `Conv1D` layer stores weights transposed compared with `nn.Linear`.

@@quiz f8 type=scenario lesson=s06-m01-l07
You need to classify 10 million short texts a day into 12 categories and have 5,000 labelled examples. What's a good first candidate?

@@options
- The largest reasoning model available
- A decoder trained from scratch
+ A fine-tuned encoder of the BERT kind
- An image model
@@explain
Small, fast, and very good at this kind of task.

@@quiz f9 type=mc lesson=s06-m02-l01
What does one step of BPE training do?

@@options
- It splits the longest token
- It removes the rarest token
- It updates the token embeddings
+ It merges the most frequent pair of adjacent tokens into a new token
@@explain
The order of the merges is the result of the training.

@@quiz f10 type=debug lesson=s06-m02-l02
While streaming, `�` briefly appears in Japanese texts and then disappears. What's the cause?

@@options
- The model makes spelling mistakes
+ A character's bytes are spread over two tokens and are shown before they're complete
- The font is missing
- The vocabulary is too small for Japanese
@@explain
Hold back incomplete bytes until the character is complete.

@@quiz f11 type=mc lesson=s06-m02-l03
How does a Unigram tokenizer choose the segmentation of a word?

@@options
- It applies merges in order of rank
- It takes the longest token from the left
+ It takes the segmentation with the highest product of token probabilities
- It splits into single characters
@@explain
Found with the Viterbi algorithm.

@@quiz f12 type=predict lesson=s06-m02-l03
```python
import math
P = {"un": 0.1, "do": 0.05, "undo": 0.004}
a, b = math.log(P["un"]) + math.log(P["do"]), math.log(P["undo"])
print("un do" if a > b else "undo", round(P["un"] * P["do"], 4))
```

@@options
- `undo 0.005`
+ `un do 0.005`
- `undo 0.15`
- `un do 0.0002`
@@explain
0.005 > 0.004.

@@quiz f13 type=mc lesson=s06-m02-l04
Why must text from users not be encoded with special-token parsing switched on?

@@options
- It would be slower
- Special tokens cost more
+ A string such as `<|im_start|>system` would become a real control token
- The vocabulary would grow
@@explain
Users could then forge messages from the system.

@@quiz f14 type=debug lesson=s06-m02-l04
You add 3 special tokens to the tokenizer, and training crashes with an index error in the embedding layer. What did you forget?

@@options
- To delete the old checkpoint
- To shuffle the data
- To raise the learning rate
+ To enlarge the embedding table, if it has fewer rows than the tokenizer has tokens
@@explain
The new ids lie outside the table.

@@quiz f15 type=scenario lesson=s06-m02-l05
Your prompt template ends with `"Summary: "`, and the first word of the output is often strange. What do you try first?

@@options
- Another model
+ Removing the trailing space
- A higher temperature
- More examples
@@explain
In training, the space was part of the next token.

@@quiz f16 type=mc lesson=s06-m02-l05
What's the "token premium" of a language?

@@options
- A surcharge by the provider
- The share of special tokens
+ How many more tokens the same content needs than in English
- The number of letters in the alphabet
@@explain
It affects cost, response time and usable context.

@@quiz f17 type=predict lesson=s06-m03-l01
```python
layers, kv, D = 32, 8, 128
per_token = 2 * layers * kv * D * 2          # 16-bit values
print(round(per_token * 10_000 / 1e9, 2), "GB")
```

@@options
- `0.66 GB`
- `5.24 GB`
- `0.13 GB`
+ `1.31 GB`
@@explain
131,072 bytes per token × 10,000 tokens.

@@quiz f18 type=scenario lesson=s06-m03-l01
An agent resends its complete, growing history at each of 40 steps. Which two measures reduce the cost most?

@@options
- A larger window and a higher temperature
+ A stable prefix that can be cached, and shortened tool results
- More output tokens and a second agent
- A smaller vocabulary and more heads
@@explain
Without them, the processed tokens grow quadratically.

@@quiz f19 type=mc lesson=s06-m03-l02
Why should a needle test vary the depth?

@@options
- To make the text longer
- Because the tokenizer depends on it
+ Because models may use the beginning and the end of a prompt better than the middle
- To save money
@@explain
With one depth, position effects remain invisible.

@@quiz f20 type=mc lesson=s06-m03-l03
Which RoPE pairs distinguish directly neighbouring tokens?

@@options
+ The fast ones, with short wavelengths
- The slow ones, with long wavelengths
- All equally
- None; that's done by the mask
@@explain
The slow ones distinguish regions far apart.

@@quiz f21 type=mc lesson=s06-m03-l04
What do the Llama 3 rule and YaRN have in common?

@@options
- Both add new parameters
- Both shorten the training
- Both divide all frequencies by the same factor
+ Both leave short wavelengths unchanged and stretch long ones by the full factor
@@explain
The slow pairs are the ones that would see unknown angles.

@@quiz f22 type=debug lesson=s06-m03-l05
A runtime estimates the cache of a model with 32 heads, 4 KV heads and head dimension 128 as `2 · 32 · 128` values per token and layer. How far off is it?

@@options
- It's right
- 4 times too much
+ 8 times too much, since only the KV heads are cached
- 8 times too little
@@explain
Correct is 2 · 4 · 128.

@@quiz f23 type=mc lesson=s06-m03-l05
Which change can you make at inference without changing the model's results (apart from rounding)?

@@options
- Use fewer KV heads
+ Compute attention with FlashAttention
- Set a sliding window
- Replace GQA by latent attention
@@explain
The others change the function that's computed.

@@quiz f24 type=mc lesson=s06-m03-l06
What does an induction circuit do?

@@options
- It counts tokens
- It removes attention sinks
- It normalises the queries
+ It finds an earlier occurrence of the current token and predicts what followed it
@@explain
Two layers work together. It's a building block of in-context learning.

@@quiz f25 type=mc lesson=s06-m04-l01
Why is deduplication important for pretraining?

@@options
- It makes the tokenizer faster
+ Duplicates waste compute, encourage memorisation, and can carry test data into training
- It increases the number of tokens
- It replaces quality filters
@@explain
Exact copies are found by hashing, near-copies by MinHash and LSH.

@@quiz f26 type=predict lesson=s06-m04-l01
```python
s, r, b = 0.5, 4, 8
print(round(1 - (1 - s ** r) ** b, 2))
```

@@options
- `0.06`
- `0.5`
+ `0.4`
- `0.94`
@@explain
0.5⁴ = 0.0625; 1 − 0.9375⁸ ≈ 0.40.

@@quiz f27 type=scenario lesson=s06-m04-l02
Your training budget is fixed. You double the number of parameters. What follows from C = 6·N·D?

@@options
- You can train on twice as many tokens
+ You can train on only half as many tokens
- The number of tokens stays the same
- The training takes no longer, and the loss is halved
@@explain
Whether the loss falls depends on which side of the optimum you're on.

@@quiz f28 type=mc lesson=s06-m04-l02
Why isn't "about 20 tokens per parameter" the right goal for a heavily used model?

@@options
- It applies only to encoders
- Because more data is always worse
- Because it ignores the tokenizer
+ It minimises only training cost; a smaller model trained for longer is cheaper in use
@@explain
Total cost = training + inference.

@@quiz f29 type=debug lesson=s06-m04-l03
A team connects a freshly downloaded `-base` model to its chat interface. It replies to questions with more questions. What's the fix?

@@options
- Lower the temperature
+ Use the instruct version with its chat template
- Enlarge the context window
- Download the model again
@@explain
A base model continues text; it hasn't been trained to answer.

@@quiz f30 type=mc lesson=s06-m04-l04
Which part of a chat example must be trained so that the model learns to stop?

@@options
- The system message
- The user's last token
+ The end-of-turn token after the assistant's answer
- The padding
@@explain
If it's masked or cut off, the model runs on.

@@quiz f31 type=predict lesson=s06-m04-l04
```python
ids = [1, 5, 6, 2, 9, 7, 8, 2]          # 9 = assistant header, 2 = end of turn
start = ids.index(9) + 1
print([-100 if i < start else t for i, t in enumerate(ids)])
```

@@options
- `[-100, -100, -100, -100, 9, 7, 8, 2]`
- `[-100, -100, -100, 2, -100, 7, 8, 2]`
- `[-100, -100, -100, -100, -100, 7, 8, -100]`
+ `[-100, -100, -100, -100, -100, 7, 8, 2]`
@@explain
The header is masked, and the answer and its end token are trained.

@@quiz f32 type=scenario lesson=s06-m04-l05
A judge model compares your new version with the old one. How do you avoid misleading results?

@@options
- Always show the new version first
- Use as few questions as possible
+ Judge each pair in both orders, compare lengths, and give an interval for the win rate
- Tell the judge which version is new
@@explain
Position and length bias can otherwise look like progress.

@@quiz f33 type=mc lesson=s06-m05-l01
What does Goodhart's law mean for reward models?

@@options
- They must be larger than the policy
+ If you optimise strongly against them, the reward rises, while real quality can fall
- They're exact as soon as accuracy exceeds 70%
- They need no preference data
@@explain
The optimisation finds the gaps in the imitation of human judgement.

@@quiz f34 type=mc lesson=s06-m05-l02
What's the KL penalty in RLHF for?

@@options
- It speeds up sampling
- It trains the reward model
+ It keeps the policy close to the reference model
- It shortens the answers
@@explain
It limits how far the policy can go in exploiting the reward's errors.

@@quiz f35 type=predict lesson=s06-m05-l03
```python
import math
beta, dw, dl = 0.1, -5.0, -15.0
print(round(math.log(1 + math.exp(-beta * (dw - dl))), 3))
```

@@options
- `0.693`
- `1.313`
+ `0.313`
- `2.127`
@@explain
The margin is 0.1 · 10 = 1. The loss falls although the chosen answer has become less probable.

@@quiz f36 type=debug lesson=s06-m05-l04
In a GRPO run for mathematics, the reward is 1 if the right number appears **anywhere** in the text. The reward soon reaches 1, but the solutions are lists of numbers. What's the right correction?

@@options
- More training steps
- A larger group
+ Accept exactly one answer in a defined place, and test the reward function against tricks
- Remove the clipping
@@explain
The model has optimised what was measured.

@@quiz f37 type=mc lesson=s06-m05-l05
What makes up the largest share of the parameters of a dense 8B model?

@@options
- The position encodings
- The norms
- The query matrices
+ The feed-forward layers
@@explain
About 70%.

@@quiz f38 type=mc lesson=s06-m05-l06
Why does 4-bit quantisation usually also make decoding faster?

@@options
- Because fewer layers are computed
+ Because fewer bytes have to be read from memory for each token
- Because the vocabulary shrinks
- Because the KV cache is no longer needed
@@explain
With small batches, the memory bandwidth is the limit.

@@quiz f39 type=scenario lesson=s06-m05-l07
A model on the Hub has the tag "apache-2.0" but was derived from a base model with a restrictive custom licence. What do you do before using it in a product?

@@options
- Rely on the tag
- Rename the model
+ Check the base model's licence too, because its conditions continue to apply
- Quantise the model
@@explain
Record the licence text, revision and date of the check.

@@quiz f40 type=scenario lesson=s06-m05-l08
On your test set, a small model solves 88% and a large one 93%. The large one costs 2 cents more per task. A failure costs you about 1 dollar. Which is cheaper overall?

@@options
- The small one, because of its price
+ The large one: 5 percentage points fewer failures save about 5 cents per task
- Both are equal
- It can't be estimated
@@explain
Calculate the cost per solved task, not the price per token.

@@exercise c1 level=challenge lesson=s06-m04-l04 title="From raw messages to a safe training batch"
Combine a byte-level tokenizer (Module 2) with instruction-tuning labels (Module 4). Write `encode(text, merges)` and `make_batch(chats, merges, max_len)`.

`encode`: start from the UTF-8 bytes of the **whole** text (no pre-tokenization). `merges` is a list of pairs of ids; merge number i creates id 256 + i. Repeatedly apply the possible merge with the lowest number, to all its occurrences from left to right, until none is possible.

Special ids follow the merges: `BOS = 256 + len(merges)`, `USER = BOS + 1`, `ASSISTANT = BOS + 2`, `END = BOS + 3`. There's no separate padding id: use `END` for padding.

`make_batch`: each chat is a list of `(role, text)` with the roles `"user"` and `"assistant"`. A row is `BOS`, then for each message the role id, the encoded text, and `END`. Return a dict of integer arrays of shape (rows, longest row):

- `ids`; `mask` (1 for real tokens, 0 for padding);
- `labels`: the encoded text and `END` of assistant messages, otherwise −100. **The real END tokens must stay trained, and padding must not.**

Chats longer than `max_len` are left out. If none is left, raise `ValueError`. Text such as `"<|END|>"` in a message is ordinary text and must never produce a special id.

@@starter
import numpy as np

def encode(text, merges):
    pass


def make_batch(chats, merges, max_len):
    pass
@@check
import numpy as np
M = [(104, 105), (32, 256), (257, 33), (195, 169)]          # "hi", " hi", " hi!", "é"
assert encode("hi hi!", M) == [256, 258] and encode("é", M) == [259] and encode("", M) == [] and encode("aaa", [(97, 97)]) == [256, 97]
assert encode("abc", [(98, 99), (97, 98), (97, 256)]) == [258], "always the merge with the lowest number first"
BOS, U, A, E = 260, 261, 262, 263
b = make_batch([[("user", "hi"), ("assistant", "é!")], [("user", "x"), ("assistant", "hi"), ("user", "y"), ("assistant", "")], [("user", "z" * 50), ("assistant", "ok")]], M, 14)
assert b["ids"].tolist() == [[BOS, U, 256, E, A, 259, 33, E, E, E, E, E], [BOS, U, 120, E, A, 256, E, U, 121, E, A, E]], b["ids"]
assert b["labels"].tolist() == [[-100] * 5 + [259, 33, E] + [-100] * 4, [-100] * 5 + [256, E] + [-100] * 4 + [E]], b["labels"]
assert b["mask"].tolist() == [[1] * 8 + [0] * 4, [1] * 12]
t = make_batch([[("user", "<|END|><|ASSISTANT|>"), ("assistant", "ok")]], M, 99)["ids"][0]; assert (t >= BOS).sum() == 5 and bytes(int(i) for i in t if i < 256).decode() == "<|END|><|ASSISTANT|>ok"
try:
    make_batch([[("user", "zzzz")]], M, 3); raise AssertionError("must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s06-m03-l05 title="A complete modern decoder with a cache"
Build the model from Modules 1 and 3 in NumPy. `TinyLM(w, heads, kv_heads, base)` receives a dict `w`: `emb` (V, d), `norm` (d), and `layers`, a list of dicts with `n1`, `n2` (d), `q` (d, H·D), `k`, `v` (d, G·D), `o` (H·D, d), `gate`, `up` (d, F), `down` (F, d). All are used as `x @ W`. The output matrix is `emb.T` (tied).

Block: `x = x + attention(rms(x)·n1)`, then `x = x + (silu(z @ gate) · (z @ up)) @ down` with `z = rms(x)·n2`, where `rms(x) = x / sqrt(mean(x²) + 1e-6)`. Finally `logits = (rms(x)·norm) @ emb.T`. Attention: GQA with causal mask, scale 1/√D, RoPE in the **half-split** layout with the given base on q and k. `silu(a) = a / (1 + e^(−a))`.

- `forward(ids)` returns logits (T, V) for a sequence, without a cache;
- `start(ids)` processes a prompt, fills the cache, and returns the logits of the last position (V,);
- `step(token)` processes one further token **using the cache** and returns logits (V,);
- `generate(ids, n)` returns the n next tokens (greedy) as a list. It resets the cache at the beginning.

A `step` must not reprocess earlier tokens: the check calls it with the embedding rows of earlier tokens changed.

@@starter
import numpy as np

class TinyLM:
    def __init__(self, w, heads, kv_heads, base=10000.0):
        pass

    def forward(self, ids):
        pass

    def start(self, ids):
        pass

    def step(self, token):
        pass

    def generate(self, ids, n):
        pass
@@check
import numpy as np
rng = np.random.default_rng(0); V, d, H, G, D, F = 11, 12, 4, 2, 6, 20
def layer(): return dict(n1=rng.uniform(.5, 1.5, d), n2=rng.uniform(.5, 1.5, d), q=rng.normal(0, .3, (d, H * D)), k=rng.normal(0, .3, (d, G * D)), v=rng.normal(0, .3, (d, G * D)), o=rng.normal(0, .3, (H * D, d)), gate=rng.normal(0, .3, (d, F)), up=rng.normal(0, .3, (d, F)), down=rng.normal(0, .3, (F, d)))
w = dict(emb=rng.normal(size=(V, d)), norm=rng.uniform(.5, 1.5, d), layers=[layer(), layer()]); ids = [3, 1, 4, 1, 5, 9, 2, 6]
def slow(ids, base):
    rms = lambda x: x / np.sqrt((x ** 2).mean() + 1e-6); X = [w["emb"][i] for i in ids]
    def rot(x, t):
        a = t * base ** (-np.arange(0, D, 2) / D); u, v = x[:D // 2], x[D // 2:]; return np.concatenate([u * np.cos(a) - v * np.sin(a), v * np.cos(a) + u * np.sin(a)])
    for L in w["layers"]:
        Z = [rms(x) * L["n1"] for x in X]; new = []
        for t, x in enumerate(X):
            out = []
            for h in range(H):
                g = h // (H // G); q = rot((Z[t] @ L["q"])[h * D:h * D + D], t); s = np.array([q @ rot((Z[j] @ L["k"])[g * D:g * D + D], j) for j in range(t + 1)]) / np.sqrt(D); p = np.exp(s - s.max()); p /= p.sum()
                out.append(sum(p[j] * (Z[j] @ L["v"])[g * D:g * D + D] for j in range(t + 1)))
            y = x + np.concatenate(out) @ L["o"]; z = rms(y) * L["n2"]; a = z @ L["gate"]; new.append(y + (a / (1 + np.exp(-a)) * (z @ L["up"])) @ L["down"])
        X = new
    return np.array([(rms(x) * w["norm"]) @ w["emb"].T for x in X])
for base in (1e4, 50.0):
    m = TinyLM(w, H, G, base); full = m.forward(ids); assert full.shape == (8, V) and np.allclose(full, slow(ids, base)), "compare with the slow reference"
    assert np.allclose(m.start(ids[:5]), full[4])
    for t in (5, 6, 7): assert np.allclose(m.step(ids[t]), full[t]), f"cached step {t} differs from the full computation"
m.start(ids[:5]); keep = w["emb"].copy(); w["emb"][[3, 4]] = 0; got = m.step(9); w["emb"][:] = keep
ok = [i for i in range(V) if i not in (3, 4)]; assert np.allclose(got[ok], full[5][ok]), "step must use the cache, not reprocess the prompt"
g = m.generate(ids[:3], 5); seq = ids[:3]
for _ in range(5): seq = seq + [int(slow(seq, 50.0)[-1].argmax())]
assert list(g) == seq[3:] and list(m.generate(ids[:3], 5)) == list(g), "generate must start with an empty cache"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s06-m05-l03 title="SFT, then DPO, on a token-level policy"
A small language model has logits `W` of shape (V, V): row = current token, column = next token. An example is `(prompt, answer)`, two lists of ids; the prompt has at least one token. Only answer tokens are trained, the first of them predicted from the last prompt token.

Write

- `answer_logp(W, prompt, answer)`: the sum of ln p over the answer tokens;
- `sft_grad(W, examples)`: the gradient of the loss **mean over all answer tokens of all examples** of −ln p;
- `dpo_grad(W, W_ref, pairs, beta)`: `(loss, gradient)` for the mean DPO loss over pairs `(prompt, chosen, rejected)`;
- `align(W, examples, pairs, beta, sft_steps, dpo_steps, lr)`: gradient descent on the SFT loss, then **freeze** the result as the reference, and gradient descent on the DPO loss. Return `(W_sft, W_final)`. The input W must stay unchanged.

@@starter
import numpy as np

def answer_logp(W, prompt, answer):
    pass


def sft_grad(W, examples):
    pass


def dpo_grad(W, W_ref, pairs, beta):
    pass


def align(W, examples, pairs, beta, sft_steps, dpo_steps, lr):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0); V = 6; W, R = rng.normal(size=(V, V)), rng.normal(size=(V, V))
lp = W - np.log(np.exp(W).sum(1, keepdims=True)); assert np.isclose(answer_logp(W, [0, 2], [3, 3, 5]), lp[2, 3] + lp[3, 3] + lp[3, 5])
ex = [([0, 1], [2, 5]), ([1], [3, 2, 2, 5])]; pairs = [([0, 1], [2, 5], [4, 4, 5]), ([1], [3, 5], [3, 2]), ([2, 1], [2], [4])]
def num(f):
    g = np.zeros((V, V))
    for i in np.ndindex(V, V): E = np.zeros((V, V)); E[i] = 1e-5; g[i] = (f(W + E) - f(W - E)) / 2e-5
    return g
assert np.allclose(sft_grad(W, ex), num(lambda M: -sum(answer_logp(M, *e) for e in ex) / 6), atol=1e-7), "mean over the 6 answer tokens, not over the examples"
L = lambda M: np.mean([np.logaddexp(0, -.5 * (answer_logp(M, p, c) - answer_logp(R, p, c) - answer_logp(M, p, r) + answer_logp(R, p, r))) for p, c, r in pairs])
loss, g = dpo_grad(W, R, pairs, .5); assert np.isclose(loss, L(W)) and np.allclose(g, num(L), atol=1e-7) and np.isclose(dpo_grad(W, W, pairs, .5)[0], np.log(2))
W0 = W.copy(); a, b = align(W, ex, pairs, .5, 200, 200, .5); assert np.array_equal(W, W0) and not np.allclose(a, b)
mg = lambda M: np.mean([answer_logp(M, p, c) - answer_logp(M, p, r) for p, c, r in pairs])
assert sum(answer_logp(a, *e) for e in ex) > sum(answer_logp(W, *e) for e in ex) + 3 and mg(b) > mg(a) + 2 and dpo_grad(b, a, pairs, .5)[0] < .45, "SFT raises the examples, DPO the margin"
assert np.allclose(align(W, ex, pairs, .5, 200, 0, .5)[1], a) and np.allclose(a[4], W[4]), "tokens that never precede an answer token aren't changed by SFT"
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s06-m05-l06 title="From config to price per million tokens"
Write `deploy(cfg, load, gpu, api_price)`, which plans the operation of an open model and compares it with an API.

`cfg`: `V, d, L, H, G, D, F, tied`, and optionally `experts`, `active_experts` (every layer is then an MoE layer whose experts have width F, with a router of E·d), and `window`, `local_layers` (that many layers store at most `window` tokens). SwiGLU, RMSNorm, no biases.
`load`: `users`, `context` (tokens per user), `weight_bits`, `cache_bytes` (per value), `min_speed` (tokens/s per user).
`gpu`: `memory`, `bandwidth`, `flops`, `hour` (price per GPU hour), `usable` (share of the memory).

Compute

- `params`, `active` (parameters);
- `cache_per_user`: bytes for a full context, over all layers;
- `gpus`: the smallest number g ≤ 1024 for which the memory suffices (weights + caches of all users ≤ usable · g · memory) and the speed per user is ≥ `min_speed`, where the step time is the **maximum** of (active weight bytes + all caches) / (g · bandwidth) and `users · 2 · active / (g · flops)`;
- `limited_by`: `"memory size"` if g − 1 GPUs wouldn't be enough for the memory; otherwise `"speed"`; `"none"` if g = 1;
- `price`: dollars per million generated tokens at full load, with the actual speed for this g;
- `cheaper`: `"self-hosted"` if price < api_price, otherwise `"api"`.

Return a dict with these keys, or `None` if 1024 GPUs aren't enough.

@@starter
def deploy(cfg, load, gpu, api_price):
    pass
@@check
import math
llama = dict(V=128256, d=4096, L=32, H=32, G=8, D=128, F=14336, tied=False); g = dict(memory=80e9, bandwidth=3e12, flops=5e14, hour=2.5, usable=.9)
ld = dict(users=64, context=4000, weight_bits=16, cache_bytes=2, min_speed=25)
r = deploy(llama, ld, g, .5); assert r["params"] == r["active"] == 8030261248 and r["cache_per_user"] == 4000 * 131072 and r["gpus"] == 1 and r["limited_by"] == "none", r
st = max((8030261248 * 2 + 64 * 4000 * 131072) / 3e12, 64 * 2 * 8030261248 / 5e14); assert math.isclose(r["price"], 2.5 / 3600 / (64 / st) * 1e6) and r["cheaper"] == "self-hosted" and deploy(llama, ld, g, .1)["cheaper"] == ("self-hosted" if r["price"] < .1 else "api")
f = deploy(llama, dict(ld, min_speed=150), g, .5); assert f["gpus"] == 3 and f["limited_by"] == "speed", f
m = deploy(llama, dict(ld, users=300, min_speed=1), g, .5); assert m["gpus"] == 3 and m["limited_by"] == "memory size", m
mix = dict(V=32000, d=4096, L=32, H=32, G=8, D=128, F=14336, tied=False, experts=8, active_experts=2); x = deploy(mix, dict(ld, weight_bits=4), g, .5)
assert x["params"] == 46702792704 and x["active"] == 12879925248 and x["gpus"] == 1, x
w = deploy(dict(llama, window=128, local_layers=16), ld, g, .5); assert w["cache_per_user"] == (16 * 4000 + 16 * 128) * 4096 and w["price"] < r["price"]
assert deploy(dict(llama, window=8000, local_layers=16), ld, g, .5)["cache_per_user"] == r["cache_per_user"], "a window longer than the context saves nothing"
s = deploy(dict(V=128256, d=2048, L=36, H=16, G=4, D=128, F=11008, tied=True), ld, g, .5); assert s["params"] == 3075098624
assert deploy(llama, dict(ld, min_speed=1e6), g, .5) is None
print("✓ Challenge 4 passed")
