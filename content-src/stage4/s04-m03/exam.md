@@meta
id: s04-m03-exam
title: "CNNs, RNNs, LSTMs & GRUs Exam"

@@section intro
This exam checks whether you can build and reason about the two classic families of structured networks: convolutional networks for grids (shapes, im2col, backward passes, pooling, receptive fields and residual connections) and recurrent networks for sequences (the RNN recurrence, backpropagation through time, vanishing and exploding gradients, LSTM and GRU cells, bidirectional models and encoder–decoders).

- **Part A:** 21 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s04-m03-l01
A 3 × 3 convolution with stride 2 and padding 1 is applied to a 32 × 32 input. What is the output size?

@@options
- 15 × 15
+ 16 × 16
- 32 × 32
- 30 × 30
@@explain
floor((32 + 2 − 3) / 2) + 1 = floor(15.5) + 1 = 16.

@@quiz x2 type=mc lesson=s04-m03-l01
How many parameters (weights and biases) does a convolution with 64 input channels, 128 output channels and 3 × 3 kernels have?

@@options
- 73,728
+ 73,856
- 1,152
- 8,192
@@explain
128 · 64 · 3 · 3 = 73,728 weights plus 128 biases.

@@quiz x3 type=predict lesson=s04-m03-l01
```python norun
import numpy as np
x = np.array([1.0, 2.0, 3.0, 4.0])
print(np.correlate(x, np.array([1.0, -1.0]), "valid").tolist())
```

@@options
+ `[-1.0, -1.0, -1.0]`
- `[1.0, 1.0, 1.0]`
- `[-1.0, -1.0, -1.0, 4.0]`
- `[3.0, 5.0, 7.0]`
@@explain
Each output is x[i] − x[i+1]: a difference (edge) detector on a steadily rising signal.

@@quiz x4 type=mc lesson=s04-m03-l02
After im2col for an input of shape (N, C, H, W) and a kh × kw kernel, what is the shape of the patch matrix (in this course's layout)?

@@options
- (N, C, H, W)
+ (C·kh·kw, N·Ho·Wo)
- (C_out, C·kh·kw)
- (N·Ho·Wo, C_out)
@@explain
One column per output position, one row per entry of a patch.

@@quiz x5 type=scenario lesson=s04-m03-l02
A mobile model must run a 3 × 3 convolution from 256 to 256 channels much more cheaply. Which replacement cuts the multiply count most while keeping a 3 × 3 spatial view?

@@options
- A 5 × 5 convolution
+ A depthwise 3 × 3 convolution followed by a 1 × 1 pointwise convolution
- Two stacked 3 × 3 full convolutions
- Removing the bias
@@explain
Depthwise-separable: 256·9 + 256·256 ≈ 68k weights instead of 590k.

@@quiz x6 type=debug lesson=s04-m03-l03
A col2im written as `dxp[:, c, r, q] += dcols` passes gradient checks only for stride 2 with a 2 × 2 kernel and fails for stride 1. Why?

@@options
- Stride 1 needs a flipped kernel
+ With stride 1 the patches overlap, so the same pixel index appears several times and fancy-index += keeps only one contribution; with a 2 × 2 kernel and stride 2 patches don't overlap. Use np.add.at
- The padding is applied twice
- Stride 1 has no gradient
@@explain
Overlap is what makes accumulation necessary.

@@quiz x7 type=predict lesson=s04-m03-l03
```python norun
import numpy as np
win = np.array([[1.0, 4.0], [2.0, 3.0]])
dout = 2.0
print(((win == win.max()) * dout).tolist())
```

@@options
+ `[[0.0, 2.0], [0.0, 0.0]]`
- `[[0.5, 0.5], [0.5, 0.5]]`
- `[[2.0, 2.0], [2.0, 2.0]]`
- `[[0.0, 0.0], [0.0, 2.0]]`
@@explain
Max pooling routes the whole gradient to the window's maximum.

@@quiz x8 type=mc lesson=s04-m03-l03
Why do modern CNN classifiers end with global average pooling instead of flattening the last feature map?

@@options
- It is required for backpropagation
+ It gives one value per channel whatever the spatial size, adds no parameters and works for different input resolutions
- It increases the receptive field to infinity
- It makes the network bidirectional
@@explain
Flattening ties the classifier to one input size.

@@quiz x9 type=mc lesson=s04-m03-l04
Three stacked 3 × 3 convolutions with stride 1 have what receptive field?

@@options
- 3 × 3
- 9 × 9
+ 7 × 7
- 5 × 5
@@explain
r = 1 + 3 · (3 − 1) = 7, with fewer parameters than one 7 × 7 layer.

@@quiz x10 type=mc lesson=s04-m03-l04
What problem do residual connections solve in very deep CNNs?

@@options
- Overfitting on small datasets
+ Degradation: deeper plain networks train worse because gradients and signals struggle to pass through many layers; identity shortcuts give them a direct path
- The cost of im2col
- The need for padding
@@explain
y = x + F(x) makes the identity easy and gives the gradient an additive path.

@@quiz x11 type=scenario lesson=s04-m03-l04
In a residual stage you halve the spatial size and double the channels. The block's input is (N, 64, 32, 32) and F(x) is (N, 128, 16, 16). How do you make x + F(x) valid?

@@options
- Drop the shortcut in this block only
+ Use a projection shortcut: a 1 × 1 convolution with stride 2 from 64 to 128 channels on x
- Average F(x) over channels
- Zero-pad F(x) back to 32 × 32
@@explain
The shortcut must match both channel count and spatial size.

@@quiz x12 type=mc lesson=s04-m03-l05
An RNN with input size D = 10 and hidden size H = 20 is run on sequences of length 50 and then length 500. How do the parameter counts compare?

@@options
- The second has 10× more
+ They are identical; the same weights are reused at every step
- The second has 450 more
- It depends on the batch size
@@explain
Weights are shared across time.

@@quiz x13 type=debug lesson=s04-m03-l05
A character RNN reaches loss 0.0 on its training text after a few steps, but samples are random. The code builds `targets = ids[:-1]` and `inputs = ids[:-1]`. What's the fix?

@@options
- Lower the temperature
+ Shift the targets: inputs = ids[:-1], targets = ids[1:], so each step predicts the next character
- Use a larger hidden size
- Add dropout
@@explain
With identical inputs and targets the task is copying.

@@quiz x14 type=predict lesson=s04-m03-l06
```python norun
grad = 1.0
for step in range(4):
    grad *= 0.5 * 0.8      # |W_hh| times a tanh slope
print(round(grad, 4))
```

@@options
+ `0.0256`
- `0.4`
- `1.6`
- `0.1024`
@@explain
0.4⁴ = 0.0256: the signal from four steps back is about 2.5% of the current one.

@@quiz x15 type=mc lesson=s04-m03-l06
In BPTT, the gradient arriving at h_t is the sum of which two terms?

@@options
- The gradient of the bias and of W_xh
+ The gradient from the output at step t and the gradient flowing back from h_{t+1} through W_hh
- The forward and backward hidden states
- The gradient of x_t and of x_{t+1}
@@explain
h_t feeds both y_t and h_{t+1} (fan-out ⇒ sum).

@@quiz x16 type=scenario lesson=s04-m03-l06
You train on a 10-million-character corpus with truncated BPTT, chunk length 32, carrying the hidden state between chunks. Which statement is true?

@@options
- The model can't use any information from more than 32 characters ago
+ The state can carry information from far back, but gradients only flow 32 steps, so the model can only learn dependencies up to about 32 characters long
- The model will learn dependencies of any length
- Carrying the state makes the gradient flow through the whole corpus
@@explain
Forward reach is unlimited; learning reach is the truncation length.

@@quiz x17 type=mc lesson=s04-m03-l07
What is the gradient ∂c_t/∂c_{t−1} along an LSTM's cell-state path?

@@options
- W_hh multiplied by tanh'
+ diag(f_t): an elementwise multiplication by the forget gate
- The output gate o_t
- Always exactly 1
@@explain
c_t = f ⊙ c_{t−1} + i ⊙ g, so the cell path is gated, not multiplied by a weight matrix.

@@quiz x18 type=predict lesson=s04-m03-l07
```python norun
f, i, g, c = 1.0, 0.0, 0.7, 0.3
for step in range(5):
    c = f * c + i * g
print(c)
```

@@options
+ `0.3`
- `0.7`
- `1.0`
- `0.0`
@@explain
Forget gate fully open, input gate closed: the cell holds its value unchanged.

@@quiz x19 type=mc lesson=s04-m03-l07
Why is the LSTM forget-gate bias usually initialised to 1?

@@options
- To make the model bidirectional
+ So the forget gate starts near σ(1) ≈ 0.73 rather than 0.5, keeping memory from being halved every step early in training
- To prevent exploding gradients
- Because sigmoid is undefined at 0
@@explain
A better default for remembering.

@@quiz x20 type=mc lesson=s04-m03-l08
Which model can be used for next-token text generation?

@@options
- A bidirectional GRU
+ A unidirectional (causal) LSTM or GRU
- A bidirectional LSTM with teacher forcing at inference
- Any RNN, as long as it is bidirectional
@@explain
Generation can't use future tokens.

@@quiz x21 type=scenario lesson=s04-m03-l08
A seq2seq translator is accurate on short sentences but poor on long ones, and its errors concentrate on words near the start of long sources. What is the most likely cause and the standard fix?

@@options
- Exposure bias; use more teacher forcing at inference
+ The fixed-size context vector can't hold a long sentence; add attention so the decoder can read every encoder state
- The vocabulary is too small; add more tokens
- The learning rate is too low; increase it
@@explain
The context-vector bottleneck, which attention removes (Module 4).

@@exercise c1 level=challenge lesson=s04-m03-l03 title="General average pooling with backward"
Write a class `AvgPool2d(k, stride)` with `forward(x)` for `x` of shape `(N, C, H, W)` (no padding; output size `(H − k)//stride + 1` per dimension) and `backward(dout)` returning `dx`. Windows may **overlap** (`stride < k`), in which case a pixel's gradient is the sum of its contributions from every window containing it; pixels in no window get zero. Use vectorised NumPy (index arrays with `np.intp` and `np.add.at`), not Python loops over pixels.

@@starter
import numpy as np

class AvgPool2d:
    def __init__(self, k, stride):
        pass
@@check
import numpy as np
x = np.arange(16, dtype=float).reshape(1, 1, 4, 4)
p = AvgPool2d(2, 2)
assert np.allclose(p.forward(x)[0, 0], [[2.5, 4.5], [10.5, 12.5]])
assert np.allclose(p.backward(np.ones((1, 1, 2, 2)))[0, 0], np.full((4, 4), 0.25))
q = AvgPool2d(2, 1)
y = q.forward(x)
assert y.shape == (1, 1, 3, 3) and np.isclose(y[0, 0, 1, 2], (6 + 7 + 10 + 11) / 4)
d = q.backward(np.ones((1, 1, 3, 3)))[0, 0]
assert np.allclose(d, np.array([[1, 2, 2, 1], [2, 4, 4, 2], [2, 4, 4, 2], [1, 2, 2, 1]]) / 4), d
r = AvgPool2d(3, 2)
z = np.ones((1, 1, 6, 6)); out = r.forward(z)
assert out.shape == (1, 1, 2, 2)
dz = r.backward(np.ones((1, 1, 2, 2)))[0, 0]
assert np.allclose(dz[5], 0) and np.allclose(dz[:, 5], 0), "the last row and column are in no window"
rng = np.random.default_rng(0)
xx = rng.normal(size=(2, 3, 7, 6)); pool = AvgPool2d(3, 2)
R = rng.normal(size=pool.forward(xx).shape)
g = pool.backward(R)
L = lambda: np.sum(AvgPool2d(3, 2).forward(xx) * R)
for i in range(0, xx.size, 11):
    o = xx.flat[i]; xx.flat[i] = o + 1e-6; u = L(); xx.flat[i] = o - 1e-6; dn = L(); xx.flat[i] = o
    assert np.isclose(g.flat[i], (u - dn) / 2e-6, atol=1e-6), i
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s04-m03-l06 title="Batched, masked BPTT for an RNN language model"
Write `rnn_lm_loss_grads(inputs, targets, mask, P)` for a batch of padded token sequences. `inputs`, `targets` and `mask` have shape `(N, T)` (`mask` is 1.0 for real positions, 0.0 for padding). `P` is a dict with `"Wxh"` `(H, V)`, `"Whh"` `(H, H)`, `"bh"` `(H,)`, `"Why"` `(V, H)`, `"by"` `(V,)`. The model is `h_t = tanh(Wxh[:, x_t] + Whh h_{t−1} + bh)` with `h_{−1} = 0` (one-hot inputs), logits `Why h_t + by`. The loss is the cross-entropy summed over unmasked positions, divided by the number of unmasked positions. Return `(loss, grads)` where `grads` has the same keys and shapes as `P`. Padding positions must contribute nothing to the loss or gradients. Compute the softmax stably.

@@starter
import numpy as np

def rnn_lm_loss_grads(inputs, targets, mask, P):
    pass
@@check
import numpy as np
rng = np.random.default_rng(0)
V, H, N, T = 5, 4, 3, 6
P = {"Wxh": rng.normal(0, 0.5, (H, V)), "Whh": rng.normal(0, 0.5, (H, H)), "bh": rng.normal(0, 0.1, H),
     "Why": rng.normal(0, 0.5, (V, H)), "by": rng.normal(0, 0.1, V)}
inp = rng.integers(0, V, (N, T)); tgt = rng.integers(0, V, (N, T))
mask = np.ones((N, T)); mask[1, 4:] = 0; mask[2, 2:] = 0
loss, G = rnn_lm_loss_grads(inp, tgt, mask, P)
assert set(G) == set(P) and all(G[k].shape == P[k].shape for k in P)
def ref(P):
    total = 0.0
    for n in range(N):
        h = np.zeros(H)
        for t in range(T):
            h = np.tanh(P["Wxh"][:, inp[n, t]] + P["Whh"] @ h + P["bh"])
            z = P["Why"] @ h + P["by"]
            total += mask[n, t] * (np.log(np.exp(z - z.max()).sum()) + z.max() - z[tgt[n, t]])
    return total / mask.sum()
assert np.isclose(loss, ref(P))
for k in P:
    for i in range(0, P[k].size, max(1, P[k].size // 8)):
        o = P[k].flat[i]; P[k].flat[i] = o + 1e-6; u = ref(P); P[k].flat[i] = o - 1e-6; d = ref(P); P[k].flat[i] = o
        assert np.isclose(G[k].flat[i], (u - d) / 2e-6, atol=1e-6), (k, i)
tgt2 = tgt.copy(); tgt2[2, 3] = (tgt2[2, 3] + 1) % V; inp2 = inp.copy(); inp2[1, 5] = (inp2[1, 5] + 2) % V
loss2, G2 = rnn_lm_loss_grads(inp2, tgt2, mask, P)
assert np.isclose(loss, loss2) and all(np.allclose(G[k], G2[k]) for k in P), "padding must not matter"
Pb = {k: v * 40 for k, v in P.items()}
lb, Gb = rnn_lm_loss_grads(inp, tgt, mask, Pb)
assert np.isfinite(lb) and all(np.all(np.isfinite(g)) for g in Gb.values())
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s04-m03-l08 title="GRU step backward"
The GRU step (PyTorch formulation, gate order r, z, n) is

```text
gx = x @ Wx.T + bx          gh = h @ Wh.T + bh          (both (N, 3H))
r = σ(gx_r + gh_r)          z = σ(gx_z + gh_z)
n = tanh(gx_n + r ⊙ gh_n)
h_new = (1 − z) ⊙ n + z ⊙ h
```

Write `gru_step_backward(dh_new, x, h, Wx, Wh, bx, bh)` that recomputes the forward pass and returns `(dx, dh, dWx, dWh, dbx, dbh)` with the same shapes as `x`, `h`, `Wx`, `Wh`, `bx`, `bh`.

@@starter
import numpy as np

def gru_step_backward(dh_new, x, h, Wx, Wh, bx, bh):
    pass
@@check
import numpy as np
rng = np.random.default_rng(7)
N, D, H = 3, 2, 4
x, h = rng.normal(size=(N, D)), rng.normal(size=(N, H)) * 0.5
Wx, Wh = rng.normal(size=(3 * H, D)) * 0.7, rng.normal(size=(3 * H, H)) * 0.7
bx, bh = rng.normal(size=3 * H) * 0.3, rng.normal(size=3 * H) * 0.3
s = lambda v: 1 / (1 + np.exp(-v))
def fwd(x, h, Wx, Wh, bx, bh):
    gx, gh = x @ Wx.T + bx, h @ Wh.T + bh
    r, z = s(gx[:, :H] + gh[:, :H]), s(gx[:, H:2*H] + gh[:, H:2*H])
    n = np.tanh(gx[:, 2*H:] + r * gh[:, 2*H:])
    return (1 - z) * n + z * h
R = rng.normal(size=(N, H))
grads = gru_step_backward(R, x, h, Wx, Wh, bx, bh)
assert len(grads) == 6
args = [x, h, Wx, Wh, bx, bh]
for j, A in enumerate(args):
    G = grads[j]; assert G.shape == A.shape, j
    for i in range(A.size):
        o = A.flat[i]; A.flat[i] = o + 1e-6; u = np.sum(fwd(*args) * R); A.flat[i] = o - 1e-6; d = np.sum(fwd(*args) * R); A.flat[i] = o
        assert np.isclose(G.flat[i], (u - d) / 2e-6, atol=1e-5), (j, i)
print("✓ Challenge 3 passed")
