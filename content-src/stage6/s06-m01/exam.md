@@meta
id: s06-m01-exam
title: "Language Models & Transformer Architectures Exam"

@@section intro
This exam checks whether you understand what language models compute and how the main architectures differ: next-token distributions, sequence scoring and bits per byte; in-context learning, hallucination and calibration; the modern transformer block and the residual stream; mixture-of-experts layers; encoder, decoder and encoder–decoder models; GPT and its checkpoint layout; and BERT, its objectives and its heads.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s06-m01-l01
How do you get the probability of a whole sequence from a causal language model?

@@options
- Average the next-token probabilities
- Take the probability of the last token
+ Multiply the conditional probabilities of its tokens (in practice, add their logs)
- Multiply the unigram probabilities
@@explain
That's the chain rule; logs avoid underflow.

@@quiz x2 type=predict lesson=s06-m01-l01
```python
import math
total_logprob = -20 * math.log(2)
text = "héllo"
print(round(-total_logprob / math.log(2) / len(text.encode("utf-8")), 2))
```

@@options
- `4.0`
+ `3.33`
- `20.0`
- `2.77`
@@explain
20 bits over 6 bytes: "é" takes two bytes in UTF-8.

@@quiz x3 type=scenario lesson=s06-m01-l01
Your likelihood-based multiple-choice evaluation picks the shortest option in 80% of the questions, although correct answers have all lengths. What do you change?

@@options
- Raise the temperature
- Remove the short options
- Multiply each score by the option's length
+ Normalise by length, or subtract each option's score without the question
@@explain
Totals of log-probabilities favour short texts.

@@quiz x4 type=mc lesson=s06-m01-l02
What makes few-shot prompting work without any training step?

@@options
+ The examples are evidence about the task and format, which changes the next-token distribution
- The API fine-tunes a temporary copy
- The examples are stored in the KV cache for later users
- The examples increase the context window
@@explain
The weights stay fixed.

@@quiz x5 type=mc lesson=s06-m01-l02
An evaluation gives +1 for a correct answer, −1 for a wrong one and 0 for abstaining. When should a well-calibrated model answer?

@@options
- Always
- When its confidence is above 25%
+ When its confidence is above 50%
- Only when it's certain
@@explain
p − (1 − p) > 0 means p > 0.5.

@@quiz x6 type=scenario lesson=s06-m01-l02
In logs, answers with a confidence of 0.9 or more are correct 71% of the time. A colleague wants to auto-approve everything above 0.9 "because only 10% will be wrong". What do you say?

@@options
- Fine, 0.9 is a high threshold
+ The scores are overconfident; choose the threshold from measured accuracy on your own data
- Raise the temperature so confidence drops
- Ask the model to state its confidence in words instead
@@explain
At this threshold 29% would be wrong.

@@quiz x7 type=mc lesson=s06-m01-l03
Which list describes a typical current open-weight block, compared with GPT-2?

@@options
- LayerNorm, learned positions, GELU, biases
- BatchNorm, sinusoidal positions, ReLU
+ RMSNorm, RoPE, SwiGLU, grouped-query attention, mostly no biases
- Post-norm, segment embeddings, tanh
@@explain
The skeleton (attention, MLP, residuals) is the same.

@@quiz x8 type=mc lesson=s06-m01-l03
Why can a logit be split exactly into contributions of the individual layers?

@@options
- Because softmax is linear
- Because every layer has its own unembedding
- Because attention weights add up to 1
+ Because the final residual stream is the sum of all layers' outputs and, with the final norm's scale held fixed, the logit is linear in it
@@explain
That's direct logit attribution.

@@quiz x9 type=debug lesson=s06-m01-l03
A new SwiGLU model has 50% more MLP parameters than the GELU model it should match. Its config has `hidden_size=1024, intermediate_size=4096`. What's the fix?

@@options
- Halve the number of layers
+ Use an intermediate size of about 8/3 · 1024 ≈ 2,731, rounded up to a convenient multiple
- Remove the down projection
- Tie the gate and up projections to the embeddings
@@explain
Three matrices instead of two need a smaller hidden size.

@@quiz x10 type=mc lesson=s06-m01-l04
In an MoE model, which count determines the memory needed for the weights?

@@options
- Active parameters
+ Total parameters
- Parameters of the router
- Parameters of one expert times k
@@explain
Any expert can be chosen for the next token.

@@quiz x11 type=predict lesson=s06-m01-l04
```python
d, hidden, E, k = 100, 200, 8, 2
expert = 3 * d * hidden
print(E * expert, k * expert, E * expert // (k * expert))
```

@@options
- `480000 60000 8`
- `60000 15000 4`
+ `480000 120000 4`
- `120000 480000 0`
@@explain
Eight experts in memory, two used per token.

@@quiz x12 type=scenario lesson=s06-m01-l04
During MoE training three of 16 experts receive 95% of the tokens. What's the risk, and a standard remedy?

@@options
- Overfitting; add dropout
- Vanishing gradients in the embeddings; use a smaller vocabulary
- None, specialisation is the goal
+ Most experts stay untrained and their capacity is wasted; balance the load with an auxiliary loss or a selection bias
@@explain
Left alone, routing gets more uneven over time.

@@quiz x13 type=mc lesson=s06-m01-l05
In an encoder–decoder model, what does the decoder's cross-attention use as keys and values?

@@options
- The decoder's own earlier tokens
+ The encoder's final hidden states
- The token embeddings of the target
- The position embeddings
@@explain
Queries come from the decoder. The keys and values are computed once and reused at every step.

@@quiz x14 type=mc lesson=s06-m01-l05
What's the target for the T5 input `"Thank <extra_id_0> me to your party <extra_id_1> week"` if the original was "Thank you for inviting me to your party last week"?

@@options
- `"you for inviting last"`
- `"Thank you for inviting me to your party last week"`
+ `"<extra_id_0> you for inviting <extra_id_1> last <extra_id_2>"`
- `"<extra_id_1> last <extra_id_0> you for inviting"`
@@explain
Each span follows its sentinel, and one more sentinel ends the target.

@@quiz x15 type=scenario lesson=s06-m01-l05
An editor's completions often repeat the line that already exists below the cursor. The prompt contains only the code before the cursor. What's the best fix?

@@options
+ Use a model trained for fill-in-the-middle and send the code after the cursor as the suffix
- Increase `max_new_tokens`
- Switch to an encoder
- Lower the temperature to 0
@@explain
The model can't avoid repeating text it has never been shown.

@@quiz x16 type=mc lesson=s06-m01-l06
GPT-2's `lm_head.weight` appears in the state dict, but isn't counted as extra parameters. Why?

@@options
- It isn't used at inference
- It's a buffer
+ It's the same tensor as the token embedding (weight tying)
- It's initialised to zero
@@explain
`model.lm_head.weight is model.transformer.wte.weight` is `True`.

@@quiz x17 type=debug lesson=s06-m01-l06
Your converted GPT-2 loads without shape errors, but logits differ completely from the reference. `c_fc` was transposed, because its shapes didn't match otherwise. What did you probably miss?

@@options
- The learning rate
+ Transposing the square `attn.c_proj` weights, whose shapes match either way
- Adding a segment embedding
- Converting to bf16
@@explain
Square matrices hide layout mistakes.

@@quiz x18 type=mc lesson=s06-m01-l06
Why does GPT-2 scale the initial weights of its residual projections by 1/√(2N)?

@@options
- To make the softmax sharper
- To save memory
- Because Conv1D weights are transposed
+ To keep the size of the residual stream independent of depth, since 2N outputs are added to it
@@explain
The variance of a sum of 2N independent terms grows with 2N.

@@quiz x19 type=mc lesson=s06-m01-l07
Which statement about `bert-base-uncased` is correct?

@@options
- Its blocks are pre-norm
- It has no limit on the input length
+ Its input is the sum of token, position and segment embeddings, and it handles at most 512 tokens
- It's trained to predict the next token
@@explain
Blocks are post-norm and the objective is MLM plus NSP.

@@quiz x20 type=scenario lesson=s06-m01-l07
You need sentence embeddings for search and have no labels. Which choice is best?

@@options
- BERT's pooler output
- BERT's `[CLS]` vector
- The logits of the MLM head
+ A pretrained sentence-embedding model (contrastively fine-tuned)
@@explain
Raw BERT vectors weren't trained so that similar sentences are close together.

@@quiz x21 type=mc lesson=s06-m01-l07
How many forward passes does the pseudo-log-likelihood of a 20-token sentence need with BERT (without batching), and how many does a causal LM need for its log-likelihood?

@@options
- 1 and 20
+ 20 and 1
- 20 and 20
- 1 and 1
@@explain
BERT must hide each token in turn; the causal mask hides the future everywhere in one pass.

@@exercise c1 level=challenge lesson=s06-m01-l01 title="An interpolated n-gram language model"
Write a class `NGram(n, lambdas, vocab)`:

- `n` is the highest order; `lambdas` is a list of `n + 1` non-negative weights that add up to 1: `lambdas[0]` for the uniform distribution over `vocab`, and `lambdas[j]` for the order-`j` estimate (a context of `j − 1` tokens). Raise `ValueError` if the length or the sum (tolerance 1e-9) is wrong;
- `fit(tokens)` counts all orders and returns `self`;
- `prob(context, token)`: the interpolated probability. An order whose context was never seen (or for which `context` is too short) passes its weight on to the next lower order; order 1 falls back to uniform if nothing was fitted;
- `perplexity(tokens)`: over **all** tokens, each with the full list of earlier tokens as context.

For every context the probabilities over `vocab` must add up to 1.

@@starter
import math
from collections import Counter, defaultdict

class NGram:
    def __init__(self, n, lambdas, vocab):
        pass
@@check
import math
for bad in ([0.5, 0.5], [0.5, 0.2, 0.2]):
    try:
        NGram(2, bad, "ab"); raise AssertionError("bad lambdas must raise ValueError")
    except ValueError:
        pass
m = NGram(2, [0.1, 0.3, 0.6], ["a", "b", "c"]).fit(list("aabab"))
assert math.isclose(m.prob(["a"], "b"), 0.1 / 3 + 0.3 * 2 / 5 + 0.6 * 2 / 3), m.prob(["a"], "b")
assert math.isclose(m.prob(["c"], "a"), 0.1 / 3 + 0.9 * 3 / 5), "an unseen context passes its weight to the unigram"
assert math.isclose(m.prob([], "a"), 0.1 / 3 + 0.9 * 3 / 5)
m3 = NGram(3, [0.05, 0.15, 0.3, 0.5], list("abcd")).fit(list("abcabcabdabc"))
for ctx in (list("ab"), list("xb"), list("dd"), list("cab"), []):
    assert math.isclose(sum(m3.prob(ctx, t) for t in "abcd"), 1.0), ctx
assert math.isclose(m3.prob(list("zzab"), "c"), 0.05 / 4 + 0.15 * 3 / 12 + 0.3 * 3 / 4 + 0.5 * 3 / 4), "only the last n-1 tokens matter"
u = NGram(1, [0.0, 1.0], ["a", "b"]); assert math.isclose(u.fit([]).prob([], "a"), 0.5)
seq = list("abc"); lp = [math.log(m3.prob(seq[:i], t)) for i, t in enumerate(seq)]
assert math.isclose(m3.perplexity(seq), math.exp(-sum(lp) / 3))
assert m3.perplexity(list("abcabc")) < m3.perplexity(list("dcbadc"))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s06-m01-l06 title="A complete GPT-2 forward pass and loss"
Write `gpt2_loss(ids, sd, n_head)` returning `(logits, loss)` for a list of token ids, using a state dict with GPT-2's names and layouts:

- `wte.weight`, `wpe.weight`, `h.{i}.ln_1.*`, `h.{i}.attn.c_attn.*`, `h.{i}.attn.c_proj.*`, `h.{i}.ln_2.*`, `h.{i}.mlp.c_fc.*`, `h.{i}.mlp.c_proj.*`, `ln_f.*` (each `.weight` and `.bias`); linear weights are `(in, out)`; find the number of layers from the names;
- pre-norm blocks, LayerNorm with eps 1e-5, causal attention, and the GELU approximation `0.5·x·(1 + tanh(√(2/π)·(x + 0.044715·x³)))`;
- tied unembedding;
- `logits` has shape `(T, V)`; `loss` is the mean next-token cross-entropy (T − 1 predictions), or `None` for a single token. Raise `ValueError` if there are more tokens than positions.

@@starter
import numpy as np

def gpt2_loss(ids, sd, n_head):
    pass
@@check
import numpy as np
rng = np.random.default_rng(7); V, P, d, h = 13, 8, 12, 3
def make(L):
    sd = {"wte.weight": rng.normal(0, .5, (V, d)), "wpe.weight": rng.normal(0, .5, (P, d)), "ln_f.weight": rng.uniform(.5, 1.5, d), "ln_f.bias": rng.normal(0, .1, d)}
    for i in range(L):
        for n in ("ln_1", "ln_2"):
            sd[f"h.{i}.{n}.weight"] = rng.uniform(.5, 1.5, d); sd[f"h.{i}.{n}.bias"] = rng.normal(0, .1, d)
        for n, (a, b) in {"attn.c_attn": (d, 3 * d), "attn.c_proj": (d, d), "mlp.c_fc": (d, 4 * d), "mlp.c_proj": (4 * d, d)}.items():
            sd[f"h.{i}.{n}.weight"] = rng.normal(0, .3, (a, b)); sd[f"h.{i}.{n}.bias"] = rng.normal(0, .1, b)
    return sd
ln = lambda x, g, b: (x - x.mean(-1, keepdims=True)) / np.sqrt(x.var(-1, keepdims=True) + 1e-5) * g + b
gelu = lambda x: .5 * x * (1 + np.tanh(np.sqrt(2 / np.pi) * (x + .044715 * x ** 3)))
s0 = make(0); lg, ls = gpt2_loss([1, 5, 2], s0, h)
x = s0["wte.weight"][[1, 5, 2]] + s0["wpe.weight"][:3]; ref = ln(x, s0["ln_f.weight"], s0["ln_f.bias"]) @ s0["wte.weight"].T
assert np.allclose(lg, ref)
lp = ref - np.log(np.exp(ref).sum(-1, keepdims=True)); assert np.isclose(ls, -(lp[0, 5] + lp[1, 2]) / 2)
s1 = make(1); lg1, l1 = gpt2_loss([4], s1, h); assert l1 is None and lg1.shape == (1, V)
g = lambda n: s1["h.0." + n]
x = s1["wte.weight"][[4]] + s1["wpe.weight"][:1]
a = ln(x, g("ln_1.weight"), g("ln_1.bias")); v = (a @ g("attn.c_attn.weight") + g("attn.c_attn.bias"))[:, 2 * d:]
x = x + v @ g("attn.c_proj.weight") + g("attn.c_proj.bias")
f = gelu(ln(x, g("ln_2.weight"), g("ln_2.bias")) @ g("mlp.c_fc.weight") + g("mlp.c_fc.bias")); x = x + f @ g("mlp.c_proj.weight") + g("mlp.c_proj.bias")
assert np.allclose(lg1, ln(x, s1["ln_f.weight"], s1["ln_f.bias"]) @ s1["wte.weight"].T), "one block, one token"
s12 = make(11); full, _ = gpt2_loss([1, 2, 3, 4, 5], s12, h); part, _ = gpt2_loss([1, 2, 3], s12, h)
assert np.allclose(full[:3], part), "causal"
sx = dict(s12); sx["h.10.mlp.c_proj.weight"] = s12["h.10.mlp.c_proj.weight"] * 2
assert not np.allclose(gpt2_loss([1, 2, 3], sx, h)[0], part), "layer 10 must be used (11 layers)"
assert not np.allclose(gpt2_loss([1, 2, 3], s12, 1)[0], part)
try:
    gpt2_loss(list(range(9)), s0, h); raise AssertionError("too many tokens must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s06-m01-l07 title="A post-norm encoder block with padding"
Write `encoder_block(x, valid, sd, n_heads, eps=1e-12)` for a **batch**: `x` has shape `(B, T, d)` and `valid` is a boolean array `(B, T)` (`False` = padding).

- `sd` has weights in Linear layout (`(out, in)`): `query`, `key`, `value`, `attn_out`, `fc1`, `fc2`, each with `.weight` and `.bias`, and `norm1.weight`, `norm1.bias`, `norm2.weight`, `norm2.bias`;
- bidirectional multi-head attention in which no token attends to padding;
- post-norm residuals: `x = LN1(x + attention(x))`, then `x = LN2(x + fc2(relu(fc1(x))))`;
- output rows at padding positions are set to 0.

The result for real tokens must not depend on what the padding contains or how much of it there is.

@@starter
import numpy as np

def encoder_block(x, valid, sd, n_heads, eps=1e-12):
    pass
@@check
import numpy as np
rng = np.random.default_rng(3); d, H = 8, 20
sd = {}
for n, (o, i) in {"query": (d, d), "key": (d, d), "value": (d, d), "attn_out": (d, d), "fc1": (H, d), "fc2": (d, H)}.items():
    sd[n + ".weight"] = rng.normal(0, .4, (o, i)); sd[n + ".bias"] = rng.normal(0, .1, o)
for n in ("norm1", "norm2"):
    sd[n + ".weight"] = rng.uniform(.5, 1.5, d); sd[n + ".bias"] = rng.normal(0, .1, d)
a = rng.normal(size=(1, 3, d)); full = np.ones((1, 3), dtype=bool)
ya = encoder_block(a, full, sd, 2); assert ya.shape == (1, 3, d)
b = np.concatenate([a, rng.normal(0, 50, (1, 4, d))], 1); vb = np.array([[1, 1, 1, 0, 0, 0, 0]], dtype=bool)
yb = encoder_block(b, vb, sd, 2)
assert np.allclose(yb[:, :3], ya) and np.allclose(yb[:, 3:], 0) and np.isfinite(yb).all(), "padding must have no influence"
batch = np.concatenate([b, rng.normal(size=(1, 7, d))]); y = encoder_block(batch, np.array([vb[0], [True] * 7]), sd, 2)
assert np.allclose(y[0], yb[0])
c = a.copy(); c[0, 2] += 1; assert not np.allclose(encoder_block(c, full, sd, 2)[0, 0], ya[0, 0]), "bidirectional: later tokens influence earlier ones"
z = (ya[0] - sd["norm2.bias"]) / sd["norm2.weight"]; assert np.allclose(z.mean(-1), 0) and np.allclose(z.std(-1), 1), "post-norm: the output comes straight from LN2"
one = encoder_block(a[:, :1], full[:, :1], sd, 2)[0, 0]; x = a[0, 0]
W = lambda n, v: sd[n + ".weight"] @ v + sd[n + ".bias"]; LN = lambda n, v: (v - v.mean()) / v.std() * sd[n + ".weight"] + sd[n + ".bias"]
h = LN("norm1", x + W("attn_out", W("value", x))); assert np.allclose(one, LN("norm2", h + W("fc2", np.maximum(W("fc1", h), 0))))
assert not np.allclose(encoder_block(a, full, sd, 1), ya)
print("✓ Challenge 3 passed")
