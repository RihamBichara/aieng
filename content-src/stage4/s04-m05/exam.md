@@meta
id: s04-m05-exam
title: "Embeddings & Transfer Learning Exam"

@@section intro
This exam checks whether you understand and can implement embeddings and transfer learning: embedding layers and their sparse gradients, skip-gram with negative sampling, embedding geometry, pooling and contrastive sentence embeddings, feature extraction vs fine-tuning, careful fine-tuning without forgetting, and parameter-efficient methods such as adapters and LoRA.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s04-m05-l01
How does an embedding lookup `E[ids]` relate to a linear layer?

@@options
- It is unrelated to linear layers
+ It equals multiplying one-hot vectors by the embedding matrix, without building the one-hot vectors
- It is a convolution with kernel size 1 over the vocabulary
- It is a linear layer followed by a softmax
@@explain
Row selection is the same as a one-hot matrix product, only much cheaper.

@@quiz x2 type=predict lesson=s04-m05-l01
```python norun
import numpy as np
dE = np.zeros(4)
ids = np.array([2, 0, 2, 2])
np.add.at(dE, ids, 1.0)
print(dE.tolist())
```

@@options
+ `[1.0, 0.0, 3.0, 0.0]`
- `[1.0, 0.0, 1.0, 0.0]`
- `[0.0, 0.0, 3.0, 0.0]`
- `[1.0, 1.0, 1.0, 1.0]`
@@explain
`np.add.at` accumulates repeated indices: id 2 appears three times.

@@quiz x3 type=debug lesson=s04-m05-l01
An embedding layer's gradient is computed with `dE[ids] += dout`, and words repeated within a batch learn more slowly than expected. Why?

@@options
- Embedding gradients must be divided by the vocabulary size
+ Buffered fancy-index assignment applies only one of the repeated rows' gradients; use `np.add.at(dE, ids, dout)`
- The learning rate is too high
- Repeated words should be removed from the data
@@explain
Repeated indices need unbuffered accumulation.

@@quiz x4 type=mc lesson=s04-m05-l01
What are entity embeddings for tabular data?

@@options
- One-hot columns stored as integers
+ Learned dense vectors for each category of a categorical feature, trained with the rest of the network
- Embeddings of the column names
- Random projections of numeric features
@@explain
Categories with similar effects end up with similar vectors.

@@quiz x5 type=mc lesson=s04-m05-l02
What does skip-gram with negative sampling train the model to do?

@@options
- Predict the next word with a full softmax over the vocabulary
+ Give high scores to real (centre, context) pairs and low scores to the centre word paired with sampled noise words
- Reconstruct one-hot vectors with an autoencoder
- Cluster words with k-means
@@explain
A binary classification task that replaces the expensive softmax.

@@quiz x6 type=predict lesson=s04-m05-l02
```python norun
import numpy as np
counts = np.array([16.0, 1.0])
p = counts ** 0.75
print((p / p.sum()).round(3).tolist())
```

@@options
+ `[0.889, 0.111]`
- `[0.941, 0.059]`
- `[0.5, 0.5]`
- `[0.8, 0.2]`
@@explain
16^0.75 = 8, so the noise probabilities are 8/9 and 1/9: the 0.75 power flattens raw frequencies (16/17 ≈ 0.94).

@@quiz x7 type=mc lesson=s04-m05-l02
Why are very frequent words subsampled when building skip-gram training pairs?

@@options
- They have no embedding
+ They appear in huge numbers of pairs that carry little information, so dropping many occurrences speeds training and helps rarer words
- They cause numerical overflow
- Subsampling makes the vocabulary smaller
@@explain
"the" next to everything tells you little.

@@quiz x8 type=scenario lesson=s04-m05-l02
Your SGNS training diverges when you raise the batch size from 32 to 256 while keeping the learning rate. Gradients for each word are accumulated with `np.add.at`. What's the likely cause and fix?

@@options
- Negative sampling doesn't work with batches; use a full softmax
+ Summed updates for frequent words grow with the batch, so the effective step explodes; lower the learning rate or average the updates
- The window size must grow with the batch size
- Embeddings must be re-initialised each epoch
@@explain
Larger batches put more summed gradient on frequent rows.

@@quiz x9 type=mc lesson=s04-m05-l03
After L2-normalising all vectors, which similarity measures produce the same ranking?

@@options
- Only cosine similarity
+ Dot product, cosine similarity and Euclidean distance (smallest first)
- Only Euclidean distance
- None of them
@@explain
For unit vectors ‖a − b‖² = 2 − 2·a·b.

@@quiz x10 type=predict lesson=s04-m05-l03
```python norun
import numpy as np
first_relevant_rank = np.array([1, 3, 2, 1])
print(np.mean(first_relevant_rank <= 1), np.mean(1 / first_relevant_rank).round(3))
```

@@options
+ `0.5 0.708`
- `0.5 0.5`
- `0.75 0.708`
- `2 0.708`
@@explain
recall@1 = 2/4; MRR = (1 + 1/3 + 1/2 + 1) / 4 ≈ 0.708.

@@quiz x11 type=mc lesson=s04-m05-l03
In contrastive training with in-batch negatives, what plays the role of the negatives for each anchor?

@@options
- Randomly generated vectors
+ The positives of the other pairs in the same batch
- The anchor itself
- Words from the vocabulary with the lowest frequency
@@explain
The B × B similarity matrix's off-diagonal entries are the negatives.

@@quiz x12 type=debug lesson=s04-m05-l03
Every pair of documents in a corpus has cosine similarity between 0.85 and 0.95, so a "duplicate" threshold of 0.8 flags everything. Rankings still look sensible. What's going on, and what's a quick fix?

@@options
- The model is broken and must be replaced
+ The embeddings are anisotropic (a large shared component); subtract the corpus mean before normalising, or recalibrate thresholds per model
- Cosine similarity can't be used for documents
- The vectors need to be longer
@@explain
Mean-centering removes the shared direction.

@@quiz x13 type=mc lesson=s04-m05-l04
In feature extraction, what is trained?

@@options
- Every layer, with a small learning rate
+ Only a new head on top of the frozen backbone's features
- Only the first layer
- Nothing: the pretrained output layer is used as is
@@explain
The backbone is frozen; its features can be cached.

@@quiz x14 type=scenario lesson=s04-m05-l04
Features from the last hidden layer of a pretrained model give worse target accuracy than a model trained from scratch, but features from an earlier layer do better. What does this indicate?

@@options
- The from-scratch model is overfitting
+ Negative transfer from over-specialised late features; earlier, more general layers suit the target task better
- The earlier layer has more parameters
- Feature extraction never works
@@explain
Later layers keep only what the source task needed.

@@quiz x15 type=mc lesson=s04-m05-l04
As the amount of labelled target data grows, how does the advantage of pretrained features usually change?

@@options
- It grows without limit
+ It shrinks: with enough data, fine-tuning or even training from scratch catches up
- It stays exactly constant
- It becomes negative immediately
@@explain
Transfer matters most when labels are scarce.

@@quiz x16 type=predict lesson=s04-m05-l05
```python norun
base, factor = 0.008, 2.0
print([base / factor ** (3 - i) for i in range(4)])
```

@@options
+ `[0.001, 0.002, 0.004, 0.008]`
- `[0.008, 0.004, 0.002, 0.001]`
- `[0.002, 0.004, 0.008, 0.016]`
- `[0.001, 0.001, 0.004, 0.008]`
@@explain
The top layer gets the base rate; each layer below gets half the rate of the one above.

@@quiz x17 type=mc lesson=s04-m05-l05
What does L2-SP add to the fine-tuning loss?

@@options
- `λ/2 · ‖θ‖²`, pulling weights towards zero
+ `λ/2 · ‖θ − θ_pretrained‖²`, pulling weights back towards their pretrained values
- A penalty on the learning rate
- The source task's loss
@@explain
It keeps the model near its starting point.

@@quiz x18 type=scenario lesson=s04-m05-l05
After fine-tuning on a narrow dataset, a model is excellent on the new task but has lost much of its accuracy on the original task, which still matters. You have the original data. Which change is most direct?

@@options
- Train longer on the new data
+ Mix a share of the original data into the fine-tuning batches (rehearsal), and lower the learning rate
- Remove the original task's head
- Increase the learning rate to finish faster
@@explain
Replay keeps the old task in the training signal.

@@quiz x19 type=mc lesson=s04-m05-l06
How many trainable parameters does LoRA with rank r add to a `(d_out, d_in)` weight matrix?

@@options
- `d_out · d_in`
+ `r · (d_in + d_out)`
- `r²`
- `r · d_in · d_out`
@@explain
A is (r, d_in) and B is (d_out, r).

@@quiz x20 type=debug lesson=s04-m05-l06
A LoRA layer is initialised with both A and B random. Training starts from a much higher loss than the pretrained model had. What's wrong?

@@options
- LoRA rank is too small
+ With B ≠ 0 the initial update B·A changes the pretrained weights; initialise B to zero so training starts exactly at the pretrained model
- A must be zero and B random
- The base weights must be unfrozen
@@explain
Zero-initialising one factor makes the update start at zero.

@@quiz x21 type=scenario lesson=s04-m05-l06
You need to serve 50 customer-specific variants of one 7B model on a small GPU cluster. Which approach fits best?

@@options
- 50 fully fine-tuned copies, each 13 GB
+ One frozen base model with a small LoRA adapter per customer, selected per request
- Pretraining 50 small models from scratch
- One model with all customers' data merged and no customisation
@@explain
Adapters are megabytes and can be swapped per request.

@@exercise c1 level=challenge lesson=s04-m05-l03 title="InfoNCE gradients through normalisation"
Write `info_nce(A, P, tau)` for anchor embeddings `A` `(B, d)` and positive embeddings `P` `(B, d)` (unnormalised; row i of `A` matches row i of `P`). L2-normalise both, form `S = Â P̂ᵀ / τ`, and compute the mean cross-entropy of each row of `S` with the diagonal as the correct class. Return `(loss, dA, dP)`, the gradients with respect to the **unnormalised** inputs. Use a numerically stable softmax.

@@starter
import numpy as np

def info_nce(A, P, tau):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
A = rng.normal(size=(5, 4)) * 3; P = rng.normal(size=(5, 4))
loss, dA, dP = info_nce(A, P, 0.1)
assert dA.shape == A.shape and dP.shape == P.shape
An = A / np.linalg.norm(A, axis=1, keepdims=True); Pn = P / np.linalg.norm(P, axis=1, keepdims=True)
S = An @ Pn.T / 0.1; S = S - S.max(1, keepdims=True)
ref = np.mean(np.log(np.exp(S).sum(1)) - np.diag(S))
assert np.isclose(loss, ref)
def num(x, eps=1e-6):
    g = np.zeros_like(x)
    for i in np.ndindex(x.shape):
        o = x[i]; x[i] = o + eps; a = info_nce(A, P, 0.1)[0]; x[i] = o - eps; b = info_nce(A, P, 0.1)[0]; x[i] = o; g[i] = (a - b) / (2 * eps)
    return g
assert np.allclose(dA, num(A), atol=1e-5) and np.allclose(dP, num(P), atol=1e-5)
loss2, dA2, _ = info_nce(A * 10, P, 0.1)
assert np.isclose(loss2, loss) and np.allclose(dA2, dA / 10), "scale-invariant through normalisation"
big = info_nce(P * 1000, P, 0.001)
assert np.isfinite(big[0]) and np.all(np.isfinite(big[1])), "stable softmax"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m05-l04 title="Which layer should we take features from?"
Write `probe_layers(backbone, X_tr, y_tr, X_va, y_va, n_classes, lam=1e-2)`. `backbone` is a list of `(W, b)` layers, each followed by ReLU. For every depth `k = 0 … len(backbone)` (k = 0 means the raw inputs), take the features after `k` layers, append a column of ones, and fit a **ridge-regression probe** in closed form to one-hot targets: `Θ = (FᵀF + lam·I)⁻¹ FᵀY` (regularise every column, including the bias column). Predict the validation class as the argmax of `F_va Θ`. Return `(accuracies, best_k)` where `accuracies` is a list of validation accuracies by depth and `best_k` is the depth with the highest accuracy (the smallest k on ties).

@@starter
import numpy as np

def probe_layers(backbone, X_tr, y_tr, X_va, y_va, n_classes, lam=1e-2):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
n, D = 200, 6
X = rng.normal(size=(n, D)); y = ((X[:, 0] * X[:, 1]) > 0).astype(int)
Xv = rng.normal(size=(100, D)); yv = ((Xv[:, 0] * Xv[:, 1]) > 0).astype(int)
bb = [(rng.normal(size=(64, D)), rng.normal(0, 0.5, 64)), (rng.normal(0, 0.1, (8, 64)), np.zeros(8))]
acc, best = probe_layers(bb, X, y, Xv, yv, 2)
assert len(acc) == 3 and all(0 <= a <= 1 for a in acc)
def ref_acc(F, Fv, lam=1e-2):
    F = np.c_[F, np.ones(len(F))]; Fv = np.c_[Fv, np.ones(len(Fv))]
    Y = np.eye(2)[y]
    Th = np.linalg.solve(F.T @ F + lam * np.eye(F.shape[1]), F.T @ Y)
    return np.mean((Fv @ Th).argmax(1) == yv)
H1 = np.maximum(X @ bb[0][0].T + bb[0][1], 0); H1v = np.maximum(Xv @ bb[0][0].T + bb[0][1], 0)
H2 = np.maximum(H1 @ bb[1][0].T + bb[1][1], 0); H2v = np.maximum(H1v @ bb[1][0].T + bb[1][1], 0)
exp = [ref_acc(X, Xv), ref_acc(H1, H1v), ref_acc(H2, H2v)]
assert np.allclose(acc, exp), (acc, exp)
assert best == int(np.argmax(exp)) and acc[1] > acc[0], "random ReLU features make XOR-like data separable"
acc_t, best_t = probe_layers([], X, y, X, y, 2)
assert len(acc_t) == 1 and best_t == 0
acc_big, _ = probe_layers(bb[:1], X, y, Xv, yv, 2, lam=50.0)
assert np.allclose(acc_big, [ref_acc(X, Xv, 50.0), ref_acc(H1, H1v, 50.0)]), "lam must be used"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m05-l06 title="Serving many LoRA adapters in one batch"
Write a class `MultiLoRA(W)` around a frozen base weight `W` `(d_out, d_in)`:

- `add(name, A, B, alpha)` registers an adapter (`A` `(r, d_in)`, `B` `(d_out, r)`, scale `alpha / r` where r is A's number of rows; ranks may differ between adapters).
- `forward(X, names)` takes a batch `X` `(n, d_in)` and a list of `n` adapter names, where `None` means "base model only". Row i's output is `X[i] @ W.T + scale · (X[i] @ A.T) @ B.T` for its adapter. Compute the base part for the whole batch in one matrix product, then each adapter's low-rank part for **all rows that use it at once**, as a serving system would (forming a merged `d_out × d_in` matrix per row would defeat the purpose). Raise `KeyError` for an unknown name.
- `merged(name)` returns `W + scale · B @ A` as a new array, without changing `W`.

@@starter
import numpy as np

class MultiLoRA:
    def __init__(self, W):
        pass

    def add(self, name, A, B, alpha):
        pass

    def forward(self, X, names):
        pass

    def merged(self, name):
        pass
@@check
import numpy as np
rng = np.random.default_rng(0)
W = rng.normal(size=(6, 5)); W0 = W.copy()
m = MultiLoRA(W)
m.add("a", rng.normal(size=(2, 5)), rng.normal(size=(6, 2)), 4.0)
m.add("b", rng.normal(size=(3, 5)), rng.normal(size=(6, 3)), 3.0)
X = rng.normal(size=(7, 5)); names = ["a", None, "b", "a", "b", None, "a"]
Y = m.forward(X, names)
assert Y.shape == (7, 6)
for i, nm in enumerate(names):
    Wm = W if nm is None else m.merged(nm)
    assert np.allclose(Y[i], X[i] @ Wm.T), i
A_a = rng.normal(size=(2, 5)); B_a = rng.normal(size=(6, 2))
m.add("c", A_a, B_a, 1.0)
assert np.allclose(m.merged("c"), W + 0.5 * B_a @ A_a)
assert np.array_equal(W, W0), "merged must not modify W"
assert np.allclose(m.forward(X[:2], [None, None]), X[:2] @ W.T)
assert np.allclose(m.forward(X[:3], ["c", "c", "c"]), X[:3] @ m.merged("c").T)
try:
    m.forward(X[:2], ["a", "zzz"]); raise AssertionError("unknown adapter must raise")
except KeyError:
    pass
print("✓ Challenge 3 passed")
