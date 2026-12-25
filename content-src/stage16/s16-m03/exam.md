@@meta
id: s16-m03-exam
title: "Module Exam: Smaller Models"

@@section intro
21 questions and 3 coding challenges on scales and groups, rounding with example data, activations and FP8, formats, pruning and distillation. You pass with 70%.

@@quiz x1 type=mc lesson=s16-m03-l01
What does halving the distance between the marks do to the mean square rounding error?

@@options
- It halves it
+ It quarters it
- It stays the same
- It divides it by 16
@@explain
The error is s² / 12.

@@quiz x2 type=predict lesson=s16-m03-l01
```python
import numpy as np
x = np.array([0.5, -1.4, 0.9])
s = 1.4 / 7
print(np.round(x / s).astype(int).tolist())
```

@@options
- `[0, -1, 1]`
- `[3, -7, 5]`
- `[2, -8, 4]`
+ `[2, -7, 5]`
@@explain
0.5 / 0.2 is 2.5; `np.round` rounds halves to the even number, so 2. 0.9 / 0.2 = 4.5 is stored as slightly above 4.5, which gives 5.

@@quiz x3 type=scenario lesson=s16-m03-l01
A 4-bit format with groups of 32 and 16-bit scales is to be compared with one with groups of 128. What's the difference in storage?

@@options
+ 4.5 against 4.125 bits per weight
- None, both have 4 bits
- 4.125 against 4.5 bits per weight
- 8 against 4 bits per weight
@@explain
16 / 32 = 0.5 and 16 / 128 = 0.125 additional bits.

@@quiz x4 type=mc lesson=s16-m03-l01
When is it better to choose the ruler shorter than the largest value?

@@options
- Always
- Never, clipping is forbidden
+ With few bits and a few outliers: all the others get finer marks
- With evenly distributed values
@@explain
A few large errors are exchanged for many small improvements.

@@quiz x5 type=mc lesson=s16-m03-l02
What does GPTQ do after rounding one column?

@@options
- It deletes the column
+ It changes the weights not yet rounded so that they compensate for the error in the output
- It starts again from the beginning
- It increases the number of bits
@@explain
How they have to change follows from the second moments of the inputs.

@@quiz x6 type=debug lesson=s16-m03-l02
A model for legal texts in French was quantised with random English web texts. In French, it's noticeably worse than with simple rounding. What's the reason?

@@options
- French needs 16 bits
- GPTQ doesn't work with words
- The scales are missing
+ The method protected the directions that were important for other inputs
@@explain
Calibration data must look like the operation.

@@quiz x7 type=scenario lesson=s16-m03-l02
Why does AWQ multiply some columns by a factor before rounding and divide the matching inputs by it?

@@options
+ The product stays the same, but important columns get a smaller relative error
- To make the file smaller
- To avoid negative numbers
- So that the matrix becomes symmetric
@@explain
The most important columns are those with large inputs.

@@quiz x8 type=mc lesson=s16-m03-l03
What's the difference between static and dynamic ranges for activations?

@@options
- Static ones need a GPU
- Dynamic ones only work for weights
+ Static ones are fixed in advance with example data; dynamic ones are determined anew for each input
- There's none
@@explain
Static is cheaper in operation, dynamic adapts to new inputs.

@@quiz x9 type=predict lesson=s16-m03-l03
```python
import math
x = 300
step = 2.0 ** (math.floor(math.log2(x)) - 3)
print(step, round(x / step) * step)
```

@@options
- `1.0 300.0`
+ `32.0 288.0`
- `32.0 300.0`
- `8.0 296.0`
@@explain
Between 256 and 512, the marks of E4M3 are 32 apart. 300 / 32 = 9.375, so 9 · 32 = 288.

@@quiz x10 type=scenario lesson=s16-m03-l03
Decoding is fast enough, but the prefill of long documents is too slow. The GPU has FP8 units. Which format helps most?

@@options
- W4A16
- A cache in 8 bits
- F32
+ FP8 for weights and activations
@@explain
Prefill is limited by arithmetic. Only if the activations have 8 bits too are the faster units used.

@@quiz x11 type=mc lesson=s16-m03-l03
What does the straight-through estimator do?

@@options
+ It passes the gradient through the rounding as if the rounding weren't there
- It sets the gradient to 0
- It rounds the gradient
- It chooses the number of bits
@@explain
The true derivative of rounding is 0 nearly everywhere, and nothing would be learnt.

@@quiz x12 type=mc lesson=s16-m03-l04
Which file format do Ollama and llama.cpp use?

@@options
- safetensors with FP8
- ONNX
+ GGUF
- CSV
@@explain
One file with weights, tokenizer and settings.

@@quiz x13 type=predict lesson=s16-m03-l04
```python
params, options = 32, {"FP8": 8, "INT4": 4.5, "BF16": 16}
print([n for n, b in options.items() if params * b / 8 <= 24 * 0.8])
```

@@options
- `['FP8', 'INT4']`
+ `['INT4']`
- `[]`
- `['FP8', 'INT4', 'BF16']`
@@explain
32 GB, 18 GB and 64 GB, with 19.2 GB available.

@@quiz x14 type=scenario lesson=s16-m03-l04
1000 cases, 30 only solved by the original, 25 only by the quantised model. The limit is 2 points. What do you conclude?

@@options
- Reject, it's worse
- The test is useless because of the 55 flips
- You need exactly 55 more cases
+ −0.5 points, lower end about −1.7: accept
@@explain
The standard error is about sqrt(55) / 1000 = 0.74 points. −0.5 − 1.645 · 0.74 ≈ −1.7.

@@quiz x15 type=debug lesson=s16-m03-l04
Someone "upgrades" a 4-bit file to 8 bits and wonders why the answers don't get better. Why not?

@@options
+ The information lost in rounding to 4 bits doesn't come back
- 8 bits is always worse
- The engine ignores 8 bits
- The tokenizer has to be quantised as well
@@explain
You need the 16-bit original.

@@quiz x16 type=mc lesson=s16-m03-l05
Which kind of pruning makes a model faster on every chip?

@@options
- Deleting single small weights
- Storing a mask
+ Removing whole neurons, heads or layers
- Sorting the weights
@@explain
Only then do the matrices become smaller.

@@quiz x17 type=predict lesson=s16-m03-l05
```python
n, b = 800, 4
for zeros in (0.2, 0.5):
    print(n + n * (1 - zeros) * b < n * b, end=" ")
```

@@options
- `True True `
+ `False True `
- `True False `
- `False False `
@@explain
The bitmap costs one bit per place. With 4 bits per weight, it only pays off above 25% zeros.

@@quiz x18 type=scenario lesson=s16-m03-l05
You want to remove 80% of the weights of a small network. What's better: at once, or in several stages with training in between?

@@options
- At once, that's more honest
- It makes no difference
- Never more than 10%
+ In stages: the network can redistribute the work each time
@@explain
Removed at once, connections are missing before others have been able to replace them.

@@quiz x19 type=mc lesson=s16-m03-l06
What does the student tend towards with reverse KL, `KL(student ‖ teacher)`?

@@options
+ Doing one of the teacher's possibilities properly, instead of covering everything a little
- Covering all possibilities, including the gaps
- Imitating only the inner layers
- Hard labels
@@explain
What's punished is saying something that the teacher considers unlikely.

@@quiz x20 type=debug lesson=s16-m03-l06
At temperature 4, distillation hardly learns; at 1, it does. The loss is `KL(softmax(v/T) ‖ softmax(z/T))`. What was forgotten?

@@options
- The bias
- A second teacher
+ The factor T²
- The tokenizer
@@explain
Without it, the gradient shrinks by about 1/T², here to a sixteenth.

@@quiz x21 type=scenario lesson=s16-m03-l06
You want to remove half of the layers, distil and quantise. In which order?

@@options
- Quantise, remove, distil
+ Remove, distil, quantise
- Distil, quantise, remove
- All at the same time
@@explain
Rounding comes last, so that the training works with accurate weights.

@@exercise c1 level=challenge lesson=s16-m03-l04 title="The honest file size"
`tensors` is a list of `(name, rows, columns)`. `rules` is a list of `(piece of text, bits, group)`: the **first** rule whose text occurs in the name applies. If none applies, or `bits == 16`: 16 bits without scales.

For quantised tensors: `bits` per weight, plus one 16-bit scale per started group in each row.

Write `file_size(tensors, rules)` → `(bytes, bits per weight on average, name of the largest tensor in bytes)`. If equal, the first. Average rounded to 3 places.

@@starter
def file_size(tensors, rules):
    pass
@@check
T = [("embed", 1000, 256), ("blk.0.ffn_down", 256, 1024), ("blk.0.ffn_up", 1024, 256), ("blk.0.norm", 1, 256)]
R = [("norm", 16, 0), ("ffn_down", 8, 32), ("ffn", 4, 32), ("embed", 6, 256)]
b, a, n = file_size(T, R); assert b == 1000 * (256 * 6 + 16) // 8 + 256 * (1024 * 8 + 32 * 16) // 8 + 1024 * (256 * 4 + 8 * 16) // 8 + 512, b
assert a == round(8 * b / (256000 + 2 * 262144 + 256), 3) and n == "blk.0.ffn_down"
assert file_size(T, [])[1] == 16.0 and file_size([("x", 2, 33)], [("x", 4, 32)]) == (2 * (33 * 4 + 32) / 8, round((33 * 4 + 32) / 33, 3), "x")
assert file_size([("a", 4, 64), ("b", 4, 64)], [("a", 4, 32), ("", 4, 32)])[2] == "a"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s16-m03-l02 title="Calibrate by output"
A layer `Y = X @ W.T`. Weights with `bits` bits, symmetric, one scale per **row**. For each row, choose the shortening factor `f` from `factors` with which the error **of the output** on `X` is smallest: `s = f · max|w| / q_max`, clipped. If equal: the larger factor. Rows with only zeros: factor 1.0, scale 1.0.

Write `calibrate(W, X, bits, factors)` → `(Q, chosen)`: restored matrix, and list of the factors per row.

Write `gain(W, X_cal, X_test, bits, factors)`: mean square output error on `X_test` with calibration on `X_cal`, divided by the one with `f = 1` for all rows.

@@starter
import numpy as np

def calibrate(W, X, bits, factors):
    pass


def gain(W, X_cal, X_test, bits, factors):
    pass
@@check
import numpy as np
r = np.random.default_rng(0); F = [round(.3 + .05 * i, 2) for i in range(15)]; size = np.exp(r.normal(0, 1, 64)); draw = lambda n: r.normal(size=(n, 64)) * size
W = r.standard_t(4, (24, 64)); W[5] = 0; X, V = draw(400), draw(400); Q, c = calibrate(W, X, 3, F)
assert Q.shape == W.shape and c[5] == 1.0 and (Q[5] == 0).all() and len(c) == 24 and set(c) <= set(F) and min(c) < .9
err = lambda q, i: ((X @ (W[i] - q)) ** 2).mean()
for i in (0, 7):
    e = [err(np.clip(np.round(W[i] / (f * np.abs(W[i]).max() / 3)), -3, 3) * f * np.abs(W[i]).max() / 3, i) for f in F]; assert abs(err(Q[i], i) - min(e)) < 1e-9 and F[int(np.argmin(e))] == c[i]
assert gain(W, X, X, 3, F) <= gain(W, V, X, 3, F) + 1e-12 and gain(W, V, X, 3, F) < .8 and gain(W, X, V, 3, [1.0]) == 1.0, gain(W, V, X, 3, F)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s16-m03-l05 title="Remove, compensate, round"
A network `y = np.tanh(X @ A) @ C`. Write `compress(X, A, C, keep_n, bits)`:

1. `H = np.tanh(X @ A)`, target `Y = H @ C`.
2. Remove neurons **one after another** until `keep_n` are left: in each round, remove the neuron whose removal gives the smallest mean square error on `Y`, if `C` is calculated anew by least squares for the remaining ones (if equal: the smaller original index).
3. Round the remaining columns of `A` with `bits` bits, symmetric, one scale per **column** (`max|a| / q_max`; 1.0 if 0).
4. Calculate `C` anew by least squares with the activations of the **rounded** `A`.

Return `(kept indices ascending, A2, C2, relative error)`, error = `mean((Y2 − Y)²) / mean(Y²)`.

@@starter
import numpy as np

def compress(X, A, C, keep_n, bits):
    pass
@@check
import numpy as np
r = np.random.default_rng(0); X = r.normal(size=(300, 6)); A = r.normal(size=(6, 14)) * .7; C = r.normal(size=(14, 2)); A[:, 3] = -A[:, 9]; C[5] *= 1e-3; A[:, 12] = 0
k, A2, C2, e = compress(X, A, C, 11, 8); assert 12 not in k and len({3, 9} & set(k)) == 1 and 5 not in k and e < 1e-3, (k, e)
assert k == sorted(k) and A2.shape == (6, 11) and C2.shape == (11, 2) and abs(e - np.mean((np.tanh(X @ A2) @ C2 - np.tanh(X @ A) @ C) ** 2) / np.mean((np.tanh(X @ A) @ C) ** 2)) < 1e-12
s = np.abs(A[:, k]).max(0) / 127; assert np.allclose(A2 / s, np.round(A[:, k] / s))
E = [compress(X, A, C, n, 8)[3] for n in (11, 8, 5)]; assert E == sorted(E) and compress(X, A, C, 11, 3)[3] > e
G = np.tanh(X @ A2); best = np.linalg.lstsq(G, np.tanh(X @ A) @ C, rcond=None)[0]; assert np.allclose(best, C2, atol=1e-6)
print("✓ Challenge 3 passed")
