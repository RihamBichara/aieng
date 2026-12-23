@@meta
id: stage4-final
title: "Level 4 Final Examination: Deep Learning & Neural Networks"

@@section intro
This exam covers all five modules of Level 4: neural network foundations and backpropagation, training deep networks (losses, optimisers, schedules, regularisation and normalisation), convolutional and recurrent networks, attention and Transformers, and embeddings with transfer learning. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (eight per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Level 4 counts as complete when you pass this exam, finish every module and sign off every project. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=predict lesson=s04-m01-l01
```python norun
import numpy as np
w = np.array([1.0, -1.0]); b = 0.0
x = np.array([1.0, 2.0]); y = 1
if y * (w @ x + b) <= 0:
    w = w + y * x; b = b + y
print(w.tolist(), b)
```

@@options
+ `[2.0, 1.0] 1.0`
- `[1.0, -1.0] 0.0`
- `[0.0, -3.0] -1.0`
- `[2.0, 1.0] 0.0`
@@explain
w·x = −1 has the wrong sign, so the perceptron rule adds y·x to w and y to b.

@@quiz f2 type=mc lesson=s04-m01-l02
Why can't a network of stacked linear layers without activations solve XOR?

@@options
- It has too few parameters
+ A composition of linear maps is still one linear map, and XOR is not linearly separable
- Linear layers can't be trained with gradients
- XOR needs a convolution
@@explain
Nonlinear activations are what give depth its power.

@@quiz f3 type=predict lesson=s04-m01-l04
```python norun
sizes = [784, 128, 10]
print(sum(a * b + b for a, b in zip(sizes[:-1], sizes[1:])))
```

@@options
+ `101770`
- `101632`
- `100352`
- `922`
@@explain
784·128 + 128 + 128·10 + 10 = 101,770.

@@quiz f4 type=mc lesson=s04-m01-l05
Why is reverse-mode differentiation (backpropagation) the right choice for training networks?

@@options
- It is the only method that gives exact derivatives
+ One backward pass gives the gradient of a scalar loss with respect to all parameters, at a cost similar to the forward pass
- It needs no stored activations
- Forward mode can't handle matrices
@@explain
Many inputs (parameters), one output (loss): reverse mode wins.

@@quiz f5 type=debug lesson=s04-m01-l06
A gradient check reports relative errors around 0.5 for the first layer's weights and 1e-9 for every other parameter. Where is the bug most likely?

@@options
- In the loss function
+ In the backward pass into or through the first layer (for example a missing activation derivative or a wrong transpose)
- In the finite-difference step size
- In the output layer's bias
@@explain
Only the first layer's gradient is wrong, so the error is there.

@@quiz f6 type=mc lesson=s04-m01-l06
Why is a sigmoid at every hidden layer a poor choice for deep networks?

@@options
- Sigmoid outputs can be negative
+ Its derivative is at most 0.25, so gradients shrink layer after layer (vanishing gradients)
- It is not differentiable
- It is too expensive to compute
@@explain
ReLU-family activations keep gradients flowing.

@@quiz f7 type=scenario lesson=s04-m01-l07
Training loss of a new MLP doesn't move at all for 1,000 steps. Which first check is most useful?

@@options
- Add more layers
+ Try to overfit a tiny batch (a handful of examples); if that fails, the bug is in the model, gradients or update step
- Collect more data
- Switch to a different dataset
@@explain
Overfitting a few examples is the fastest sanity check.

@@quiz f8 type=mc lesson=s04-m01-l03
Why do layers in a modular network cache values during the forward pass?

@@options
- To speed up the next forward pass
+ Their backward pass needs those values (inputs, masks, activations) to compute gradients
- To save memory
- Caching is required by NumPy
@@explain
For example, a linear layer needs its input X to compute dW.

@@quiz f9 type=mc lesson=s04-m02-l01
Why is softmax cross-entropy preferred over mean squared error for classification networks?

@@options
- MSE can't be computed for probabilities
+ Its gradient (p − y) stays large for confident wrong predictions, while MSE through a softmax or sigmoid saturates
- Cross-entropy is always smaller
- MSE needs one-hot labels
@@explain
Cross-entropy pairs with softmax to give clean, non-saturating gradients.

@@quiz f10 type=scenario lesson=s04-m02-l02
A fraud classifier sees 1 fraud per 500 transactions and predicts "not fraud" for everything. What changes would help most?

@@options
- Remove the fraud examples
+ Class-weighted or focal loss (or resampling), and evaluating with precision/recall instead of accuracy
- Use a larger learning rate
- Add label smoothing only
@@explain
Imbalance needs loss weighting and appropriate metrics.

@@quiz f11 type=predict lesson=s04-m02-l05
```python norun
import numpy as np
g, lr, b1, b2, eps = 50.0, 0.001, 0.9, 0.999, 1e-8
m = (1 - b1) * g; v = (1 - b2) * g * g
m_hat, v_hat = m / (1 - b1), v / (1 - b2)
print(round(lr * m_hat / (np.sqrt(v_hat) + eps), 6))
```

@@options
+ `0.001`
- `0.05`
- `50.0`
- `0.0001`
@@explain
After bias correction, Adam's first step has size ≈ lr whatever the gradient's scale.

@@quiz f12 type=mc lesson=s04-m02-l05
How does AdamW differ from Adam with L2 regularisation?

@@options
- AdamW has no momentum
+ AdamW applies weight decay directly to the weights, decoupled from the adaptive gradient scaling
- AdamW uses a larger epsilon
- They are identical
@@explain
Decoupled decay behaves consistently across parameters.

@@quiz f13 type=mc lesson=s04-m02-l06
What is learning-rate warm-up for?

@@options
- Making training slower on purpose
+ Avoiding large, unstable updates in the first steps, when statistics like Adam's moments and the weights are still poorly calibrated
- Increasing the final learning rate
- Replacing gradient clipping
@@explain
Start small, then follow the main schedule.

@@quiz f14 type=debug lesson=s04-m02-l07
A model with dropout gives different predictions every time it's evaluated on the same validation input. What's wrong?

@@options
- Dropout should be applied only to the output layer
+ The model is still in training mode at evaluation; dropout must be turned off (inverted dropout needs no rescaling at test time)
- The validation data is shuffled
- The dropout rate is too low
@@explain
Evaluation must be deterministic.

@@quiz f15 type=mc lesson=s04-m02-l08
Why does batch normalisation behave differently at training and inference time?

@@options
- It doesn't
+ Training uses the current batch's mean and variance; inference uses running averages collected during training
- Inference skips the learned scale and shift
- Training uses the median instead of the mean
@@explain
Batch statistics aren't available (or meaningful) for single examples.

@@quiz f16 type=mc lesson=s04-m02-l09
Why do Transformers use layer normalisation or RMSNorm rather than batch normalisation?

@@options
- Batch norm has no parameters
+ They normalise each token over its features, independent of batch size, padding and sequence length
- They are always faster to compute
- Batch norm can't be backpropagated
@@explain
Per-token normalisation fits variable-length sequences and small batches.

@@quiz f17 type=predict lesson=s04-m03-l01
```python norun
H, K, P, S = 32, 3, 1, 2
print((H + 2 * P - K) // S + 1)
```

@@options
+ `16`
- `15`
- `32`
- `17`
@@explain
(32 + 2 − 3) // 2 + 1 = 15 + 1 = 16.

@@quiz f18 type=mc lesson=s04-m03-l02
What does im2col achieve?

@@options
- It compresses images
+ It rearranges image patches into columns so convolution becomes one large matrix multiplication
- It converts colour images to greyscale
- It removes the need for padding
@@explain
Fast matrix multiplication does the heavy lifting.

@@quiz f19 type=mc lesson=s04-m03-l03
During backpropagation through 2 × 2 max pooling, where does each output gradient go?

@@options
- Equally to all four inputs
+ Entirely to the input that was the maximum in its window; the others get zero
- To the top-left input only
- Nowhere: pooling has no gradient
@@explain
Max pooling routes the gradient to the winner.

@@quiz f20 type=scenario lesson=s04-m03-l04
A 50-layer plain CNN trains worse than an 18-layer one, even on the training set. What architectural change addresses this?

@@options
- Removing all normalisation layers
+ Residual connections, which give gradients an identity path and let extra layers start as near-identity
- Larger kernels in every layer
- Using sigmoid activations
@@explain
The degradation problem is what ResNets solved.

@@quiz f21 type=predict lesson=s04-m03-l06
```python norun
factor, steps = 0.5, 10
print(round(factor ** steps, 6))
```

@@options
+ `0.000977`
- `0.05`
- `5.0`
- `0.5`
@@explain
A gradient multiplied by 0.5 at each of 10 steps shrinks by about 1,000×: vanishing gradients in RNNs.

@@quiz f22 type=mc lesson=s04-m03-l07
How does the LSTM cell state help with long-range dependencies?

@@options
- It stores the whole input sequence
+ It is updated additively, gated by the forget gate, so gradients can flow across many steps without repeated squashing
- It removes the need for backpropagation through time
- It doubles the hidden size
@@explain
With f ≈ 1 the cell state carries information (and gradient) almost unchanged.

@@quiz f23 type=mc lesson=s04-m03-l08
Why can't a bidirectional RNN be used to generate text token by token?

@@options
- It has too many parameters
+ Its backward direction reads future tokens, which don't exist yet during generation
- It can't output probabilities
- It only works on images
@@explain
Generation must be causal.

@@quiz f24 type=debug lesson=s04-m03-l06
An RNN's training loss occasionally jumps to NaN. Gradient norms spike just before. What's the standard fix?

@@options
- Remove the hidden state
+ Clip the gradient norm (for example to 1.0) before each update, and consider a lower learning rate
- Use a larger batch only
- Initialise weights to zero
@@explain
Exploding gradients are handled by clipping.

@@quiz f25 type=predict lesson=s04-m04-l02
```python norun
import numpy as np
q = np.array([2.0] * 16); k = np.array([0.25] * 16)
print(float(q @ k / np.sqrt(len(q))))
```

@@options
+ `2.0`
- `8.0`
- `0.5`
- `16.0`
@@explain
q·k = 8, divided by √16 = 4.

@@quiz f26 type=mc lesson=s04-m04-l02
Why are attention scores divided by √d?

@@options
- To make attention faster
+ Dot products of d-dimensional vectors grow like √d; scaling keeps softmax out of its saturated, tiny-gradient regime
- To normalise the values
- To make the scores positive
@@explain
Without scaling, softmax becomes nearly one-hot as d grows.

@@quiz f27 type=mc lesson=s04-m04-l03
What does multi-head attention gain over one head of the same total width?

@@options
- Fewer parameters
+ Several independent attention patterns (for example one head tracking the previous token, another a related word) computed in parallel
- No need for a softmax
- Linear cost in sequence length
@@explain
Each head attends in its own subspace.

@@quiz f28 type=scenario lesson=s04-m04-l04
Generating 1,000 tokens with a decoder is slow because each step recomputes attention over the whole prefix from scratch. What's the standard optimisation?

@@options
- Use a bidirectional model
+ A KV cache: store each layer's keys and values for past tokens, so each new step computes only the new token's projections
- Remove the causal mask
- Shorten the vocabulary
@@explain
Past keys and values never change in a causal model.

@@quiz f29 type=mc lesson=s04-m04-l05
Why does a Transformer need positional information at all?

@@options
- To reduce the vocabulary
+ Self-attention is permutation-equivariant: without positions, shuffling tokens just shuffles the outputs
- To make attention causal
- To normalise the activations
@@explain
Word order must be injected explicitly.

@@quiz f30 type=predict lesson=s04-m04-l06
```python norun
d = 512
attention = 4 * d * d
ffn = 2 * d * (4 * d)
print(attention, ffn, attention + ffn)
```

@@options
+ `1048576 2097152 3145728`
- `262144 1048576 1310720`
- `1048576 1048576 2097152`
- `2097152 1048576 3145728`
@@explain
Q, K, V, O are d × d each; the FFN has two d × 4d matrices: twice the attention's weights.

@@quiz f31 type=mc lesson=s04-m04-l07
Which model family pairs naturally with masked-language-model pretraining?

@@options
- Decoder-only models
+ Encoder-only models (BERT-style), which see the whole sequence bidirectionally
- Recurrent seq2seq models
- Convolutional classifiers
@@explain
MLM predicts masked tokens from both sides.

@@quiz f32 type=debug lesson=s04-m04-l08
A tiny language model's training loss keeps falling, but validation perplexity is lowest at step 100 and rises steadily after. Samples repeat training phrases verbatim. What's happening, and what do you do?

@@options
- Underfitting; train longer
+ Overfitting a small corpus; keep the best-validation checkpoint (early stopping), add regularisation or more data
- The tokenizer is broken
- The learning rate is too low
@@explain
Rising validation loss with falling training loss is overfitting.

@@quiz f33 type=mc lesson=s04-m05-l01
What does the gradient of an embedding table look like after one batch?

@@options
- Dense: every row gets a gradient
+ Sparse: only rows of ids that appeared in the batch get nonzero gradients, accumulated over repeats
- Zero: embeddings aren't trained
- The same value for every row
@@explain
Row selection only passes gradient to selected rows.

@@quiz f34 type=mc lesson=s04-m05-l02
In skip-gram with negative sampling, why are noise words drawn from unigram frequencies raised to the 0.75 power?

@@options
- To exclude common words entirely
+ To flatten the distribution, so rare words are sampled more often than raw frequency would give
- To make the sampling deterministic
- To match the window size
@@explain
It balances frequent and rare negatives.

@@quiz f35 type=predict lesson=s04-m05-l03
```python norun
import numpy as np
a = np.array([3.0, 4.0]); b = np.array([6.0, 8.0])
print(round(float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b))), 6))
```

@@options
+ `1.0`
- `50.0`
- `0.5`
- `2.0`
@@explain
b = 2a points the same way: cosine similarity 1.

@@quiz f36 type=scenario lesson=s04-m05-l03
You're building semantic search for internal documents. Which evaluation should decide between candidate embedding models?

@@options
- The average cosine similarity of all document pairs
+ recall@k and MRR on a labelled set of your own queries with their relevant documents
- Model size alone
- Analogy benchmark scores
@@explain
Measure the task you'll deploy.

@@quiz f37 type=mc lesson=s04-m05-l04
When is feature extraction (frozen backbone + new head) usually the best first choice?

@@options
- When you have millions of labelled target examples
+ When labelled target data is scarce and the source task is related
- When the target domain is completely unrelated
- Never: fine-tuning always wins
@@explain
Few trainable parameters, little overfitting.

@@quiz f38 type=mc lesson=s04-m05-l05
What do discriminative learning rates do during fine-tuning?

@@options
- Use a different rate for each training example
+ Give lower layers smaller learning rates than upper layers, protecting general features while upper layers adapt
- Increase the rate for the embedding layer
- Randomise the rate per step
@@explain
Lower layers hold general features.

@@quiz f39 type=predict lesson=s04-m05-l06
```python norun
d_in, d_out, r = 1024, 1024, 4
print(r * (d_in + d_out), d_in * d_out)
```

@@options
+ `8192 1048576`
- `4096 1048576`
- `8192 8192`
- `1048576 8192`
@@explain
LoRA trains A (4 × 1024) and B (1024 × 4) instead of the full matrix.

@@quiz f40 type=scenario lesson=s04-m05-l06
A product team wants an LLM to produce JSON in their exact schema. Prompting with examples works 90% of the time. What's a sensible next step if 90% isn't enough?

@@options
- Pretrain a new model from scratch
+ Fine-tune with LoRA on a few thousand schema-correct examples and compare against the prompted baseline on a held-out set
- Full fine-tune every weight for many epochs without evaluation
- Give up on LLMs
@@explain
PEFT is the cheap, measurable next step after prompting.

@@exercise c1 level=challenge lesson=s04-m02-l09 title="An MLP with layer normalisation: loss and gradients"
Write `mlp_ln_loss_grads(X, y, params)` for a classifier `X → Linear(W1, b1) → LayerNorm(gamma, beta) → ReLU → Linear(W2, b2) → softmax cross-entropy` (mean over the batch). `params` is a dict with `W1` `(H, D)`, `b1` `(H,)`, `gamma` `(H,)`, `beta` `(H,)`, `W2` `(C, H)`, `b2` `(C,)`. LayerNorm normalises each example over its H features: `(z − mean) / sqrt(var + 1e-5)` with the biased variance, then scales by `gamma` and shifts by `beta`. Return `(loss, grads)` where `grads` has the same keys and shapes as `params`.

@@starter
import numpy as np

def mlp_ln_loss_grads(X, y, params):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
N, D, H, C = 6, 5, 7, 4
P = {"W1": rng.normal(size=(H, D)), "b1": rng.normal(size=H), "gamma": rng.normal(1, 0.3, H), "beta": rng.normal(0, 0.3, H),
     "W2": rng.normal(size=(C, H)), "b2": rng.normal(size=C)}
X = rng.normal(size=(N, D)); y = rng.integers(0, C, N)
loss, G = mlp_ln_loss_grads(X, y, P)
assert set(G) == set(P) and all(G[k].shape == P[k].shape for k in P)
z = X @ P["W1"].T + P["b1"]; mu = z.mean(1, keepdims=True); var = z.var(1, keepdims=True)
h = np.maximum(P["gamma"] * (z - mu) / np.sqrt(var + 1e-5) + P["beta"], 0)
s = h @ P["W2"].T + P["b2"]; s = s - s.max(1, keepdims=True)
assert np.isclose(loss, np.mean(np.log(np.exp(s).sum(1)) - s[np.arange(N), y]))
def num(k, eps=1e-6):
    g = np.zeros_like(P[k])
    for i in np.ndindex(P[k].shape):
        o = P[k][i]; P[k][i] = o + eps; a = mlp_ln_loss_grads(X, y, P)[0]; P[k][i] = o - eps; b = mlp_ln_loss_grads(X, y, P)[0]; P[k][i] = o; g[i] = (a - b) / (2 * eps)
    return g
for k in P:
    assert np.allclose(G[k], num(k), atol=1e-5), k
assert abs(G["b1"].sum()) < 1e-8, "LayerNorm is unchanged by adding the same constant to every feature, so db1 sums to zero"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m03-l03 title="Causal dilated 1-D convolution with backward"
Sequence models such as WaveNet and temporal CNNs use **causal** convolutions: the output at time t sees only inputs at t and earlier. Write `causal_conv1d(X, W, b, dilation=1)` for `X` `(N, T, C_in)`, `W` `(C_out, C_in, K)` and `b` `(C_out,)`:

`out[n, t, o] = b[o] + Σ_k Σ_c W[o, c, k] · X[n, t − (K − 1 − k)·dilation, c]`, where inputs at negative times are 0. Return `(N, T, C_out)`.

Also write `causal_conv1d_backward(X, W, dout, dilation=1)` returning `(dX, dW, db)` for the upstream gradient `dout` `(N, T, C_out)`.

@@starter
import numpy as np

def causal_conv1d(X, W, b, dilation=1):
    pass

def causal_conv1d_backward(X, W, dout, dilation=1):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
N, T, Ci, Co, K = 2, 9, 3, 4, 3
X = rng.normal(size=(N, T, Ci)); W = rng.normal(size=(Co, Ci, K)); b = rng.normal(size=Co)
for dil in (1, 2):
    out = causal_conv1d(X, W, b, dil)
    assert out.shape == (N, T, Co)
    ref = np.tile(b, (N, T, 1)).astype(float)
    for t in range(T):
        for k in range(K):
            s = t - (K - 1 - k) * dil
            if s >= 0:
                ref[:, t] += X[:, s] @ W[:, :, k].T
    assert np.allclose(out, ref), dil
    X2 = X.copy(); X2[:, 5:] = 99.0
    assert np.allclose(causal_conv1d(X2, W, b, dil)[:, :5], out[:, :5]), "the future must not leak"
    dout = rng.normal(size=(N, T, Co))
    dX, dW, db = causal_conv1d_backward(X, W, dout, dil)
    def num(x, eps=1e-6):
        g = np.zeros_like(x)
        for i in np.ndindex(x.shape):
            o = x[i]; x[i] = o + eps; a = np.sum(causal_conv1d(X, W, b, dil) * dout); x[i] = o - eps; c = np.sum(causal_conv1d(X, W, b, dil) * dout); x[i] = o; g[i] = (a - c) / (2 * eps)
        return g
    assert np.allclose(dX, num(X), atol=1e-5) and np.allclose(dW, num(W), atol=1e-5) and np.allclose(db, dout.sum((0, 1))), dil
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m04-l08 title="Beam search with length normalisation"
Write `beam_search(logprob_fn, start, end, beam, max_len, alpha=0.0)`. `logprob_fn(tokens)` takes a list of token ids and returns a 1-D array of next-token log-probabilities. Hypotheses are `(tokens, score)` pairs starting from `([start], 0.0)`.

At each step, expand every **alive** hypothesis with every token `v` (score + log-probability), list the candidates in order (alive hypotheses in their current order, then `v` ascending), and keep the best `beam` by score (a **stable** sort, so earlier candidates win ties). Kept candidates ending in `end` move to a finished list (in the order they were kept); the rest stay alive. Stop when nothing is alive or after `max_len` steps; hypotheses still alive then count as finished. Return the finished hypothesis with the highest **normalised score** `score / L**alpha`, where `L` is the number of tokens after `start` (including `end`); return it as `(tokens, score)` with the raw score. Earlier finished hypotheses win ties.

@@starter
import numpy as np

def beam_search(logprob_fn, start, end, beam, max_len, alpha=0.0):
    pass
@@check
import numpy as np
import itertools
table = {0: [-50, np.log(0.1), np.log(0.5), np.log(0.4)], 2: [-50, np.log(0.3), np.log(0.35), np.log(0.35)], 3: [-50, np.log(0.9), np.log(0.05), np.log(0.05)]}
lm = lambda toks: np.array(table[toks[-1]], dtype=float)
def greedy(fn, max_len):
    toks, sc = [0], 0.0
    for _ in range(max_len):
        lp = fn(toks); v = int(np.argmax(lp)); toks = toks + [v]; sc += lp[v]
        if v == 1: break
    return toks, sc
g_toks, g_sc = greedy(lm, 6)
b1 = beam_search(lm, 0, 1, 1, 6)
assert b1[0] == g_toks and np.isclose(b1[1], g_sc), "beam 1 is greedy"
b2 = beam_search(lm, 0, 1, 2, 6)
assert b2[0] == [0, 3, 1] and np.isclose(b2[1], np.log(0.36)), b2
rng = np.random.default_rng(0)
V, L = 4, 4
logits = rng.normal(size=(V ** (L + 1), V)) * 2
def rand_lm(toks):
    key = 0
    for t in toks: key = key * V + t
    z = logits[key % len(logits)]; return z - np.log(np.exp(z).sum())
def brute(alpha):
    best = None
    for n in range(1, L + 1):
        for seq in itertools.product(range(V), repeat=n):
            if 1 in seq[:-1] or (n < L and seq[-1] != 1):
                continue
            toks = [0]; sc = 0.0
            for v in seq:
                sc += rand_lm(toks)[v]; toks = toks + [v]
            norm = sc / n ** alpha
            if best is None or norm > best[0] + 1e-12:
                best = (norm, toks, sc)
    return best
for alpha in (0.0, 1.0):
    bs = beam_search(rand_lm, 0, 1, 10 ** 4, L, alpha)
    br = brute(alpha)
    assert bs[0] == br[1] and np.isclose(bs[1], br[2]), (alpha, bs, br)
short = beam_search(lambda t: np.log(np.array([1e-9, 0.6, 0.4 - 1e-9]) if len(t) < 2 else np.array([1e-9, 0.999, 0.001 - 1e-9])), 0, 1, 3, 2, 0.0)
long = beam_search(lambda t: np.log(np.array([1e-9, 0.6, 0.4 - 1e-9]) if len(t) < 2 else np.array([1e-9, 0.999, 0.001 - 1e-9])), 0, 1, 3, 3, 1.0)
assert short[0] == [0, 1] and long[0] == [0, 2, 1], (short, long)
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s04-m05-l01 title="Train a text classifier from embeddings"
Write `train_bag_classifier(ids, lens, y, V, n_classes, seed=0)` that trains a classifier on padded token-id sequences `ids` `(N, T)` with real lengths `lens` and labels `y`: an embedding table, **masked mean pooling** over real tokens, and a linear softmax layer, trained with any optimiser you like (written in NumPy). Return a function `predict(ids, lens)` giving class predictions. Padded positions may contain any id and must never affect predictions. Training must finish in a few seconds.

@@starter
import numpy as np

def train_bag_classifier(ids, lens, y, V, n_classes, seed=0):
    pass
@@check
import numpy as np
import time
def make(n, g, V=60, C=4, T=10):
    y = g.integers(0, C, n); lens = g.integers(3, T + 1, n)
    ids = g.integers(C * 3, V, (n, T))
    for i in range(n):
        k = g.integers(1, 3)
        pos = g.choice(lens[i], k, replace=False)
        ids[i, pos] = y[i] * 3 + g.integers(0, 3, k)
    return ids, lens, y
g = np.random.default_rng(0)
ids, lens, y = make(600, g); ids_v, lens_v, y_v = make(400, g)
t0 = time.time()
predict = train_bag_classifier(ids, lens, y, 60, 4)
assert time.time() - t0 < 5.0, "training too slow"
pred = np.asarray(predict(ids_v, lens_v))
assert pred.shape == (400,)
assert np.mean(pred == y_v) >= 0.9, np.mean(pred == y_v)
ids_j = ids_v.copy()
for i in range(400):
    ids_j[i, lens_v[i]:] = (i * 7) % 60
assert np.array_equal(np.asarray(predict(ids_j, lens_v)), pred), "padding must not affect predictions"
print("✓ Challenge 4 passed")
