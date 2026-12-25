@@meta
id: s14-m01-exam
title: "Vision-Language Models & Image Understanding Exam"

@@section intro
This exam checks whether you can follow a picture into a language model, choose size and crops sensibly, work with boxes, and tell seeing from guessing.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s14-m01-l01
Which operation is the same as "cut into patches of 16 × 16 and multiply each by a matrix"?

@@options
- Max pooling with stride 2
+ A convolution with kernel size 16 and stride 16
- A convolution with kernel size 3 and stride 1
- A softmax over all pixels
@@explain
The windows don't overlap, so each patch is seen exactly once.

@@quiz x2 type=predict lesson=s14-m01-l01
```python
side, p = 336, 14
n = (side // p) ** 2
print(n, n * n)
```

@@options
- `24 576`
- `576 1152`
+ `576 331776`
- `336 112896`
@@explain
24 · 24 patches; attention compares each with each.

@@quiz x3 type=scenario lesson=s14-m01-l01
A shop wants to find similar products by photo. What do you store per photo?

@@options
- All patch vectors, always
- The pixels as a table
- The file name
+ One normalised vector from a pretrained encoder
@@explain
For "similar as a whole", one vector is enough, and the index stays small.

@@quiz x4 type=debug lesson=s14-m01-l01
After a change of library, the classification of photos falls from 91% to 84%. No error message, same model. What do you check?

@@options
+ Preprocessing: size, order of the colours, range of values, mean and spread
- The number of layers
- The licence
- The length of the prompt
@@explain
A different preprocessing doesn't crash. It only shifts all inputs a little.

@@quiz x5 type=mc lesson=s14-m01-l02
What's in the row of a VLM with a projector at the places of the picture?

@@options
- The caption
- Zeros
+ Projected picture vectors instead of word vectors
- The file as base64
@@explain
The placeholders are replaced before the first layer.

@@quiz x6 type=predict lesson=s14-m01-l02
```python
rows, cols, k = 48, 32, 2
print(rows * cols // k ** 2, [0, 1, cols, cols + 1])
```

@@options
- `768 [0, 1, 2, 3]`
+ `384 [0, 1, 32, 33]`
- `384 [0, 1, 48, 49]`
- `768 [0, 1, 32, 33]`
@@explain
A quarter of 1,536. The first token joins two patches from row 0 and the two below them.

@@quiz x7 type=scenario lesson=s14-m01-l02
In fine-tuning data, labels at picture places are the number of the placeholder instead of -100. What happens?

@@options
- Nothing, they're ignored automatically
- The pictures become sharper
- The encoder is deleted
+ The model is trained to predict placeholders, and this makes up most of the loss
@@explain
A picture has hundreds of places, an answer a few dozen. The mean loss then looks very good and says nothing.

@@quiz x8 type=mc lesson=s14-m01-l02
What's an advantage of cross-attention layers over a projector?

@@options
+ The row of tokens doesn't grow with the picture
- They need no training
- The encoder can be left out
- They read small text better in any case
@@explain
The picture is looked up from the side. The price: new layers in the language model.

@@quiz x9 type=mc lesson=s14-m01-l03
What's the weak point of tiles?

@@options
- They only work with square pictures
- They have no colours
+ Things that are cut by the edge between two tiles
- They always need more tokens than native resolution
@@explain
An overlap or an overview helps.

@@quiz x10 type=predict lesson=s14-m01-l03
```python
start, rows, cols = 10, 20, 8
print(start + max(rows, cols), rows * cols)
```

@@options
- `18 160`
- `170 160`
- `30 28`
+ `30 160`
@@explain
The picture has 160 tokens, but only uses up 20 positions. The next word gets position 30.

@@quiz x11 type=debug lesson=s14-m01-l03
A page 2,480 × 3,508 is limited to 1 megapixel before sending. The model reads headings correctly, but footnotes wrongly. What do you calculate first?

@@options
+ How many pixels high the footnote letters still are after shrinking
- The number of heads in attention
- The sum of all pixels
- The number of pages
@@explain
The scale is about 0.34. Letters of 20 pixels become 7.

@@quiz x12 type=scenario lesson=s14-m01-l03
A document service pays too much for picture tokens. Half of the questions are "what kind of document is it?". What do you suggest?

@@options
- Send only the first line of each page
+ Answer the kind of document from a small version, and use the large version only for reading
- Send every page twice
- Switch off the overview
@@explain
Resolution should follow the question. The coarse task needs few tokens.

@@quiz x13 type=mc lesson=s14-m01-l04
A model returns `[500, 500, 750, 1000]` in thousandths for a picture 1,600 wide and 1,200 high. What's the box in pixels?

@@options
- 500, 500, 750, 1000
- 600, 800, 900, 1600
+ 800, 600, 1200, 1200
- 800, 800, 1200, 1600
@@explain
x values times 1.6, y values times 1.2.

@@quiz x14 type=predict lesson=s14-m01-l04
```python
truth, box = (0, 0, 20, 20), (0, 0, 10, 20)
common = 10 * 20
print(common / (400 + 200 - common))
```

@@options
- `1.0`
- `0.25`
- `0.33`
+ `0.5`
@@explain
The box covers exactly half of the true one, and nothing else.

@@quiz x15 type=scenario lesson=s14-m01-l04
A program has to blur all number plates before photos are published. Which error is worse, and what follows?

@@options
+ A missed plate; choose a low confidence limit and accept a few unnecessary blurs
- An unnecessary blur; choose a high limit
- Both are the same; take 0.5
- Neither, since a person looks at the photo later anyway
@@explain
What was published can't be taken back. So recall counts.

@@quiz x16 type=debug lesson=s14-m01-l04
A two-step reader finds the total with a box, crops it, and then often reads "284.50" instead of "1,284.50". What's the likely cause?

@@options
- The second model can't count
- The photo is in colour
+ The crop is too tight; the first digit is cut off
- The box was in the wrong label
@@explain
A margin of 10 to 20% around the box solves it.

@@quiz x17 type=mc lesson=s14-m01-l04
How do you get a reliable count of 40 bottles?

@@options
- Ask "how many bottles?" and round
+ One point per bottle, tiles if necessary, count in code
- Ask for a detailed description
- Double the temperature
@@explain
A list of places can be checked, a single number can't.

@@quiz x18 type=mc lesson=s14-m01-l05
What does a share of 78% "yes" on a balanced yes/no test tell you?

@@options
- 78% are right
- The pictures are too large
- The model is well calibrated
+ The model tends to say yes when in doubt
@@explain
Half of the correct answers are "no". A model that looks would be near 50%.

@@quiz x19 type=predict lesson=s14-m01-l05
```python
seen = [("open", "open"), ("open", "shut")]          # (answer, truth), one pair of pictures
print(sum(a == t for a, t in seen) / 2, all(a == t for a, t in seen))
```

@@options
- `1.0 True`
+ `0.5 False`
- `0.5 True`
- `0.0 False`
@@explain
Always "open" gets half of the pictures right, but not a single pair.

@@quiz x20 type=scenario lesson=s14-m01-l05
A model answers 74% of the questions of a public benchmark correctly. Without pictures it's 58%. How do you judge this?

@@options
- 74% of the pictures were understood
- The model is unusable
- The blind result is a measuring error
+ Many questions can be guessed; only the rest says something about seeing
@@explain
So look at the questions that aren't answered correctly blind.

@@quiz x21 type=debug lesson=s14-m01-l05
In a test of values read from bar charts, only 12% are right with an exact comparison. A look at the errors shows answers such as 41 instead of 40.6. What do you change?

@@options
+ The measure: permit about 5% for values read off, and require exactness only for printed numbers
- The model
- The colours of the bars
- Nothing, 12% is 12%
@@explain
Nobody can read 40.6 off a bar. The measure must fit the task.

@@exercise c1 level=challenge lesson=s14-m01-l02 title="A picture in the row"
Write a class `Mini(p, k, Wpatch, A, B, E, Wq, Wk, Wv)`: the way from pixels into the first attention layer of a language model.

- `see(img)`: `img` (H, W, C), H and W multiples of `p · k`, otherwise `ValueError`. Cut into patches (row by row; height, width, colour flattened), times `Wpatch` → (patches, dv). Join `k × k` neighbours (inside, row by row) → `(tokens, k·k·dv)`. Projector: `relu(x @ A) @ B` → (tokens, d).
- `embed(ids, images, image_id)`: `ids` is a list of numbers. Word vectors are rows of `E`. The places with `image_id` are replaced, in order, by the picture vectors of all `images`. If the numbers don't match: `ValueError`.
- `attend(ids, images, image_id)`: one head, causal: `softmax(Q Kᵀ / √dk) V` with `Q = X @ Wq` and so on. Returns (n, dv2).
- `influence(ids, images, image_id, place)`: list with the attention of token `place` summed over the places of each picture, one value per picture (0.0 for pictures that lie completely after `place`).

@@starter
import numpy as np

class Mini:
    def __init__(self, p, k, Wpatch, A, B, E, Wq, Wk, Wv):
        pass
@@check
import numpy as np
g = np.random.default_rng(0); p, k, dv, d = 2, 2, 5, 7; Wp, A, B, E = g.normal(size=(12, dv)), g.normal(size=(20, 6)), g.normal(size=(6, d)), g.normal(size=(30, d)); Q, K, V = (g.normal(size=(d, 4)) / 2 for _ in range(3))
m = Mini(p, k, Wp, A, B, E, Q, K, V); I = g.random((8, 12, 3)); T = m.see(I); assert T.shape == (6, d)
def tok(r, c): return np.maximum(np.concatenate([I[4 * r + a:4 * r + a + 2, 4 * c + b:4 * c + b + 2].ravel() @ Wp for a in (0, 2) for b in (0, 2)]) @ A, 0) @ B
assert np.allclose(T[1], tok(0, 1)) and np.allclose(T[5], tok(1, 2)), "neighbours form squares"
J = g.random((4, 4, 3)); ids = [3] + [9] * 6 + [4, 9, 5]; X = m.embed(ids, [I, J], 9); assert np.allclose(X[[0, 7, 9]], E[[3, 4, 5]]) and np.allclose(X[1:7], T) and np.allclose(X[8], m.see(J)[0])
S = (X @ Q) @ (X @ K).T / 2; S[np.triu_indices(10, 1)] = -np.inf; P = np.exp(S); P /= P.sum(1, keepdims=True); assert np.allclose(m.attend(ids, [I, J], 9), P @ X @ V)
f = m.influence(ids, [I, J], 9, 9); assert np.allclose(f, [P[9, 1:7].sum(), P[9, 8]]) and m.influence(ids, [I, J], 9, 7)[1] == 0.0 and np.allclose(m.influence(ids, [I, J], 9, 3)[0], P[3, 1:4].sum())
O = m.attend(ids, [I, J * 0], 9); assert np.allclose(O[:8], (P @ X @ V)[:8]) and not np.allclose(O[9], (P @ X @ V)[9])
for bad in (lambda: m.see(g.random((6, 8, 3))), lambda: m.embed(ids[:-2], [I, J], 9), lambda: m.embed(ids, [I], 9)):
    try: bad(); assert False
    except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m01-l03 title="One budget for many pictures"
A request contains several pictures with text. Write `plan(pictures, budget, need=12, unit=32)`.

- `pictures`: list of dicts `name`, `w`, `h`, `letter` (height of the smallest important letters in pixels, or `None` if there's no text), `priority` (higher = more important).
- Tokens of a picture at the scale `s`: `ceil(w · s / unit) · ceil(h · s / unit)`.
- **Minimum** scale: `min(1, need / letter)`; without text, it's the scale at which the longer side has 512 pixels, at most 1. If a picture has letters smaller than `need` in the original, its minimum is 1, and its name goes into `warnings`.
- If the minimum sizes of all pictures together exceed the budget, leave out pictures: always the one with the lowest priority (if equal: the one with more tokens at its minimum, then the later one), until it fits.
- What's left over is used to enlarge all remaining ones evenly: find the largest common factor `f ≥ 1`, in steps of 0.01 (1.00, 1.01, …, at most 10), so that with the scales `min(1, minimum · f)` the sum of the tokens is within the budget. (The sum never falls as `f` grows.)
- Return `{"scales": {name: scale rounded to 4 places}, "tokens": sum with the unrounded scales, "left_out": [names in the order in which they were left out], "warnings": [names in the original order, also of pictures left out]}`.

@@starter
import math

def plan(pictures, budget, need=12, unit=32):
    pass
@@check
import math
P = lambda n, w, h, l, p: {"name": n, "w": w, "h": h, "letter": l, "priority": p}
r = plan([P("a", 3200, 1600, 24, 1)], 10000); assert r == {"scales": {"a": 1.0}, "tokens": 5000, "left_out": [], "warnings": []}, r
r = plan([P("a", 3200, 1600, 24, 1)], 1250); assert r["scales"] == {"a": 0.5} and r["tokens"] == 1250
X = [P("page", 1600, 3200, 16, 3), P("photo", 4096, 2048, None, 1), P("tiny", 640, 640, 9, 2)]
r = plan(X, 3400); assert r["left_out"] == [] and r["warnings"] == ["tiny"] and r["scales"]["tiny"] == 1.0
tk = lambda p, s: math.ceil(p["w"] * s / 32) * math.ceil(p["h"] * s / 32); ms = [0.75, 0.125, 1.0]; f = [1 + i / 100 for i in range(901)]; best = max(q for q in f if sum(tk(p, min(1, m * q)) for p, m in zip(X, ms)) <= 3400); assert r["tokens"] == sum(tk(p, min(1, m * best)) for p, m in zip(X, ms)) and abs(r["scales"]["page"] - min(1, .75 * best)) < 1e-4, (r, best)
r = plan(X, 3300); assert r["left_out"] == ["photo"] and set(r["scales"]) == {"page", "tiny"} and r["tokens"] <= 3300
r = plan(X, 1000); assert r["left_out"] == ["photo", "tiny", "page"] and r["scales"] == {} and r["tokens"] == 0 and r["warnings"] == ["tiny"]
r = plan([P("x", 320, 320, 12, 1), P("y", 640, 320, 12, 1), P("z", 640, 320, 12, 1)], 350); assert r["left_out"] == ["z"], r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m01-l04 title="Mean average precision"
One limit for the confidence gives one precision and one recall. To compare detectors, all limits are looked at. Write `mean_ap(predicted, truth, limits=(0.5,))`.

- `predicted`: list of `(picture, confidence, label, box)`; `truth`: list of `(picture, label, box)`.
- For each label that occurs in the truth, and each IoU limit: go through its predictions by falling confidence over **all pictures** (if equal: original order). Each looks for the true box of the same label **in the same picture** with the highest IoU (if equal: the first one). It's a hit if the IoU ≥ limit and this box hasn't been taken yet. If the best box is already taken, it's a false alarm, even if another free one would have matched.
- After each prediction, there's a point (recall, precision). Make the precision falling from right to left: at each point, take the maximum from this one and all later ones. **AP** is the area under this staircase: the sum of (increase in recall) · (this precision).
- Return `{"map": mean over all labels and limits, "by_label": {label: mean over the limits}}`, rounded to 4 places. Labels without predictions have AP 0. Labels that only occur in predictions don't count. Without truth: `{"map": 0.0, "by_label": {}}`.

@@starter
def mean_ap(predicted, truth, limits=(0.5,)):
    pass
@@check
B = (0, 0, 10, 10); C = (20, 0, 30, 10)
T = [("p1", "cat", B), ("p1", "cat", C), ("p2", "cat", B), ("p2", "dog", C)]
r = mean_ap([("p1", .9, "cat", B), ("p2", .8, "cat", C), ("p1", .7, "cat", C), ("p2", .6, "cat", B)], T); assert r == {"map": 0.4167, "by_label": {"cat": 0.8333, "dog": 0.0}}, r
r = mean_ap([("p1", .9, "cat", B), ("p1", .8, "cat", B)], T[:2]); assert r["map"] == 0.5
r = mean_ap([("p1", .9, "cat", (0, 0, 10, 8)), ("p1", .8, "cat", C)], T[:2], (0.5, 0.9)); assert r["map"] == round((1 + 0.25) / 2, 4), r
D = (1, 0, 11, 10); r = mean_ap([("p", .9, "a", B), ("p", .8, "a", B)], [("p", "a", B), ("p", "a", D)]); assert r["map"] == 0.5, "the best box is taken, so it's a false alarm"
assert mean_ap([("p1", .9, "cow", B)], []) == {"map": 0.0, "by_label": {}} and mean_ap([("p9", .9, "cat", B)], T[:1])["map"] == 0.0 and mean_ap([("p1", .5, "cat", C), ("p1", .5, "cat", B)], T[:1])["map"] == 0.5
print("✓ Challenge 3 passed")
