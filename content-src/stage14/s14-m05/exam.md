@@meta
id: s14-m05-exam
title: "Image Generation, Diffusion & Multimodal RAG Exam"

@@section intro
This exam checks whether you understand how pictures are generated, can order and check them, know what samplers and guidance do, and can build a search over pages with pictures whose answers can be proven.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s14-m05-l01
Which family of generators trains two networks against each other?

@@options
+ GAN
- Variational autoencoder
- Diffusion model
- Autoregressive model
@@explain
A generator tries to deceive a discriminator.

@@quiz x2 type=predict lesson=s14-m05-l01
```python
picture, latent = 768 * 768 * 3, (768 // 8) * (768 // 8) * 4
print(latent, picture // latent)
```

@@options
- `9216 192`
- `147456 12`
- `36864 24`
+ `36864 48`
@@explain
96 × 96 × 4 numbers instead of 1.77 million.

@@quiz x3 type=debug lesson=s14-m05-l01
A film that moves in a straight line between two random latent vectors looks washed-out in the middle. What's the reason?

@@options
- The two pictures are too different in colour
+ The middle vector is much shorter than those the model knows; move along the arc
- The film has too few pictures per second
- The decoder can't make films
@@explain
In high dimensions, the middle of the line only has about 71% of the usual length.

@@quiz x4 type=scenario lesson=s14-m05-l01
An edit in a latent diffusion model was to change only the sky. Afterwards the number plate of a parked car is unreadable. Why?

@@options
- The number plate was in the prompt
- The seed was wrong
+ The whole picture went through the autoencoder, which loses tiny details
- Number plates are blocked by law
@@explain
Put the original pixels back outside the mask.

@@quiz x5 type=mc lesson=s14-m05-l02
What does the Fréchet distance compare?

@@options
- Two pictures, pixel by pixel
- A picture with its prompt
- The speed of two models
+ Centre and spread of two **sets** of picture vectors
@@explain
It says nothing about a single picture, nor about whether the order was fulfilled.

@@quiz x6 type=predict lesson=s14-m05-l02
```python
orders, variants, rounds, price = 200, 3, 2, 0.05
print(orders * price, round(orders * variants * rounds * price, 2))
```

@@options
+ `10.0 60.0`
- `10.0 30.0`
- `60.0 10.0`
- `0.05 0.3`
@@explain
Three variants in two rounds mean six pictures per order. That's the number to calculate with.

@@quiz x7 type=scenario lesson=s14-m05-l02
A picture agency gives you a photo and says: "There's no watermark and no C2PA data, so it's not AI." How do you reply?

@@options
- That's right
+ Missing marks prove nothing: they can be lost through a screenshot, or may never have been there; ask for the original and its source
- Then it's certainly AI
- C2PA only applies to videos
@@explain
Only a mark that's there and valid says something about the origin.

@@quiz x8 type=debug lesson=s14-m05-l02
Your automatic loop generates pictures until all checks are passed. One order cost 340 pictures. What was missing?

@@options
- A stricter check
- A faster model
+ A budget with a stop, and handing over to a person after a few attempts
- More variants per round
@@explain
If three attempts fail for the same reason, the order usually has to be changed.

@@quiz x9 type=mc lesson=s14-m05-l03
Why can a diffusion model be trained at any noise level without calculating all the levels before it?

@@options
- Because noise is always the same
- Because the U-Net has skip connections
- It can't
+ Because the sum of many small Gaussian noises is again Gaussian noise, so there's a formula for jumping there directly
@@explain
`x_t = √ā·x₀ + √(1−ā)·ε`.

@@quiz x10 type=predict lesson=s14-m05-l03
```python
a, x, eps_guess = 0.64, 1.4, 1.0
x0 = (x - (1 - a) ** 0.5 * eps_guess) / a ** 0.5
print(round(x0, 2))
```

@@options
- `0.4`
+ `1.0`
- `0.8`
- `1.25`
@@explain
(1.4 − 0.6) / 0.8 = 1.0: the picture that follows from this noise guess.

@@quiz x11 type=debug lesson=s14-m05-l03
A self-trained diffusion model never produces very dark or very bright pictures, always medium brightness. What do you check first?

@@options
+ Whether the last step of the schedule still contains some of the picture, while generation begins with pure noise
- Whether the text encoder is too large
- Whether there are too many skip connections
- Whether the seed is even
@@explain
In training, the brightness shone through even at the last step. When generating, this hint is missing.

@@quiz x12 type=mc lesson=s14-m05-l03
What are the skip connections in a U-Net for?

@@options
- They save memory
- They add the noise
+ They bring fine details past the narrow middle to the side that enlarges again
- They read the text
@@explain
The middle knows what's in the picture, the skip connections know exactly where the edges are.

@@quiz x13 type=mc lesson=s14-m05-l04
What does the additional step in Heun's method do, compared with Euler's?

@@options
- It adds noise
- It doubles the resolution
- It checks the prompt
+ It calculates the velocity at the place reached on trial as well, and goes with the mean of both
@@explain
This costs a second calculation per step, but is more exact when the path is curved.

@@quiz x14 type=predict lesson=s14-m05-l04
```python
x, velocity = 1.0, lambda x, t: 2.0
for t in (1.0, 0.75, 0.5, 0.25):
    x = x - 0.25 * velocity(x, t)
print(x)
```

@@options
- `3.0`
+ `-1.0`
- `0.5`
- `-0.5`
@@explain
The velocity is constant, so the path is straight, and the four steps together give exactly −2. A single step would have been enough.

@@quiz x15 type=scenario lesson=s14-m05-l04
Users complain: "I always get the same composition, whatever the seed." The guidance is at 15. What do you try?

@@options
+ Lower the guidance considerably, for example to 4, and compare with fixed prompts
- Raise it to 30
- Use more steps
- Fix the seed
@@explain
Strong guidance gives up variety for faithfulness to the prompt, and exaggerates colours.

@@quiz x16 type=debug lesson=s14-m05-l04
After changing the model, the same sampler only produces porridge. The new model is a flow matching model. What's the reason?

@@options
- Too little memory
- The pictures are too large
+ It guesses the velocity, but the sampler treats the output as noise
- Flow models have no seed
@@explain
The target of the prediction and the sampler must match. There's no error message for it.

@@quiz x17 type=mc lesson=s14-m05-l05
What does MaxSim calculate for a page with many vectors?

@@options
- The mean of all similarities
- The largest single similarity
- The number of matching words
+ For each query word, the best patch, and then the sum over the words
@@explain
Because of this, a small detail is enough to find the page.

@@quiz x18 type=predict lesson=s14-m05-l05
```python
patches, by = 32 * 32, 4
print(patches // by ** 2, patches * 128 * 2 // 1000, patches // by ** 2 * 128 * 2 // 1000)
```

@@options
- `256 262 65`
+ `64 262 16`
- `64 131 16`
- `16 262 4`
@@explain
Blocks of 4 × 4 reduce 1,024 vectors to 64, and 262 KB per page to 16 KB. What gets lost has to be measured.

@@quiz x19 type=scenario lesson=s14-m05-l05
The narrator's descriptions of 5,000 diagrams are in the index. One of them says "rising", although the curve falls. The answer to the customer was wrong as well. What do you change in the system?

@@options
- Write longer descriptions
- Leave the diagrams out
+ Use the description only for finding, and give the model the diagram itself for answering
- Store the description twice
@@explain
An error in the description then at most costs a hit, but not the right answer.

@@quiz x20 type=scenario lesson=s14-m05-l06
On your test set, "text only" and "text + pictures" both reach 84%. The blind baseline reaches 80%. What follows from this?

@@options
+ The test set can hardly distinguish anything; replace the questions that can be solved blindly
- Pictures are useless
- The system is excellent
- The model should be smaller
@@explain
Only a fifth of the questions need documents at all. You need others before you decide anything.

@@quiz x21 type=debug lesson=s14-m05-l06
The model gets the crop `[S2]`, and returns the region `(0.1, 0.2, 0.3, 0.4)`. In the interface, the box appears far from the right place on the page. What's missing?

@@options
- A larger font
- A second model
- The page number
+ Converting from the coordinates of the crop to those of the page
@@explain
`x_page = x_crop_start + x · width of the crop`, and the same for y.

@@exercise c1 level=challenge lesson=s14-m05-l04 title="Fill the hole, keep the rest"
Write `inpaint(model, known, mask, keep, times, rng, repeats=1)`: a diffusion model without special training fills an area.

- `known` (n, d) is the clean picture, `mask` (d,) is True where something **new** is to be created. `model(x, t)` returns the noise guess, `keep[t]` is `ā`. `times` is a list of time steps from high to low.
- Start: `x = rng.normal(size=known.shape)`.
- For each time `t` (`a = keep[t]`, `b = keep[next time]`, after the last `b = 1`), repeat `r = 1 … repeats`:
  1. Outside the mask, replace `x` by the noisy known picture: `√a·known + √(1−a)·z`, with a new `z = rng.normal(size=known.shape)`.
  2. A deterministic step (DDIM) from `a` to `b` for the whole `x`.
  3. If it's not the last repetition (`r < repeats`), go back to the level `a`: `x = √(a/b)·x + √(1 − a/b)·z`, with a new `z = rng.normal(size=known.shape)`. (This way, the new part and the old part can adapt to each other.)
- At the end, outside the mask, return the known picture **exactly**.

@@starter
import numpy as np

def inpaint(model, known, mask, keep, times, rng, repeats=1):
    pass
@@check
import numpy as np
keep = np.cumprod(1 - np.linspace(1e-4, .02, 1000)); D = np.array([[2., 2, -1], [-2, -2, 1], [2, -2, 3]])
def model(x, t):
    a = keep[t]; e = -((x[:, None] - np.sqrt(a) * D) ** 2).sum(-1) / (2 * (1 - a)); w = np.exp(e - e.max(1, keepdims=True)); w /= w.sum(1, keepdims=True)
    return (x - np.sqrt(a) * w @ D) / np.sqrt(1 - a)
times = np.linspace(999, 0, 40).round().astype(int).tolist(); mask = np.array([False, False, True])
K = np.array([[2., 2, 99], [-2, -2, 99], [2, -2, 99]] * 60)
r = inpaint(model, K, mask, keep, times, np.random.default_rng(0)); assert r.shape == K.shape and np.array_equal(r[:, :2], K[:, :2])
hit = lambda r: (np.abs(r[:, 2] - np.tile([-1, 1, 3], 60)) < .1).mean(); assert hit(r) > .9, hit(r)
log = []; one = np.array([[1., 5]]); far = lambda x, t: (log.append((t, x.copy())), (x - np.sqrt(keep[t]) * one) / np.sqrt(1 - keep[t]))[1]
q = inpaint(far, np.array([[1., 0]]), np.array([False, True]), keep, [900, 500, 100], np.random.default_rng(3), repeats=2); assert np.allclose(q, one) and [t for t, _ in log] == [900, 900, 500, 500, 100, 100]
g = np.random.default_rng(3); x = g.normal(size=(1, 2)); z = g.normal(size=(1, 2)); a, b = keep[900], keep[500]; first = np.array([[np.sqrt(a) + np.sqrt(1 - a) * z[0, 0], x[0, 1]]]); assert np.allclose(log[0][1], first)
e = (first - np.sqrt(a) * one) / np.sqrt(1 - a); y = np.sqrt(b) * one + np.sqrt(1 - b) * e; y = np.sqrt(a / b) * y + np.sqrt(1 - a / b) * g.normal(size=(1, 2)); assert abs(log[1][1][0, 1] - y[0, 1]) < 1e-9
assert np.array_equal(inpaint(model, K, mask, keep, times[:5], np.random.default_rng(1), 3), inpaint(model, K, mask, keep, times[:5], np.random.default_rng(1), 3))
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m05-l05 title="Merge what's similar, keep what's rare"
Fixed blocks destroy small labels. Write `shrink(page, keep)` instead: it merges the vectors that are most alike.

- `page` (n, d): normalised vectors. Every vector begins as its own group with the size 1.
- As long as there are more than `keep` groups: merge the two groups whose **representatives** have the highest cosine. If equal (after rounding to 9 places): the pair `(i, j)`, `i < j`, that comes first lexicographically, by the smallest original number in each group.
- The representative of the new group: normalised sum of all the **original vectors** in it (if the sum is < 1e-9 long: the representative of the group with the smaller first number).
- Return `(representatives (m, d), groups)`: `groups` is a list of sorted lists of the original numbers, sorted by the first one; row `i` of the representatives belongs to group `i`.
- `keep < 1`: `ValueError`. If `keep >= n`, everything stays as it is.
- 400 vectors with 64 numbers to 40 in under 5 seconds.

Also write `lost(page, small, queries)`: mean over all queries (each `(m, d)`) of `MaxSim(query, small) / MaxSim(query, page)`, rounded to 3 places.

@@starter
import numpy as np

def shrink(page, keep):
    pass

def lost(page, small, queries):
    pass
@@check
import numpy as np, time
u = lambda V: V / np.linalg.norm(V, axis=-1, keepdims=True); r = lambda *deg: np.array([[np.cos(np.radians(x)), np.sin(np.radians(x))] for x in deg])
R, G = shrink(r(0, 90, 10, 95, 180), 3); assert G == [[0, 2], [1, 3], [4]] and np.allclose(R, r(5, 92.5, 180)), (R, G)
assert shrink(r(0, 10, 30), 1)[1] == [[0, 1, 2]] and shrink(r(0, 50), 5)[1] == [[0], [1]] and shrink(r(0, 0, 0, 90), 3)[1] == [[0, 1], [2], [3]] and np.allclose(shrink(r(0, 180), 1)[0], r(0))
def slow(P, keep):
    G = [[i] for i in range(len(P))]; rep = lambda g: u(P[g].sum(0))
    while len(G) > keep:
        best = min((-round(float(rep(G[i]) @ rep(G[j])), 9), i, j) for i in range(len(G)) for j in range(i + 1, len(G)))
        G[best[1]] = sorted(G[best[1]] + G.pop(best[2])); G.sort()
    return G
g = np.random.default_rng(0)
for n, k in ((12, 4), (15, 7), (9, 1)): P = u(g.normal(size=(n, 5))); assert shrink(P, k)[1] == slow(P, k)
white = u(np.ones(64) + .02 * g.normal(size=(388, 64))); label = u(g.normal(size=(12, 64))); page = np.vstack([white, label])[g.permutation(400)]
t = time.perf_counter(); S, G = shrink(page, 40); t = time.perf_counter() - t; assert t < 5 and S.shape == (40, 64) and sorted(sum(G, [])) == list(range(400)), t
Q = [label[i:i + 3] for i in range(0, 12, 3)]; blocks = u(page.reshape(40, 10, 64).mean(1)); assert lost(page, S, Q) == 1.0 and lost(page, blocks, Q) < 0.7, (lost(page, S, Q), lost(page, blocks, Q))
try: shrink(page, 0); assert False
except ValueError: pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m05-l06 title="The best pack for the budget"
Each hit can be given to the model in several forms with different costs and benefits. Taking them greedily from the front wastes budget. Write `best_pack(hits, budget, most_pictures=3)`.

- `hits`: list of dicts `{"page": …, "forms": {name: (tokens, value)}}`. Names that begin with `"text"` need no picture; all others count as **one** picture. `"both"` counts as a picture too. `value` is an estimated benefit (≥ 0, whole number).
- Choose at most one form per hit, so that the tokens stay `<= budget`, there are at most `most_pictures` pictures, and the sum of the values is as large as possible.
- **At most 2 hits per page.** Hits of the same page aren't necessarily next to each other in the list.
- If the value is equal: fewer tokens. If that's equal too: fewer pictures. (There are no further ties in the tests.)
- Return `{"chosen": {number of the hit: form}, "value", "tokens", "pictures"}`.
- Up to 40 hits with 3 forms each, tokens in steps of 1 up to a budget of 20,000: under 5 seconds. Trying out everything is impossible.

@@starter
def best_pack(hits, budget, most_pictures=3):
    pass
@@check
import itertools, random, time
H = [{"page": 1, "forms": {"text": (300, 5), "crop": (400, 7), "both": (700, 9)}}, {"page": 1, "forms": {"text": (200, 4)}}, {"page": 1, "forms": {"text": (100, 3)}}, {"page": 2, "forms": {"page": (1200, 10), "text": (500, 6)}}]
assert best_pack(H, 1100) == {"chosen": {0: "crop", 1: "text", 3: "text"}, "value": 17, "tokens": 1100, "pictures": 1}, best_pack(H, 1100)
assert best_pack(H, 1000, 0) == {"chosen": {0: "text", 1: "text", 3: "text"}, "value": 15, "tokens": 1000, "pictures": 0} and best_pack(H, 50) == {"chosen": {}, "value": 0, "tokens": 0, "pictures": 0} and best_pack([], 9)["chosen"] == {}
def slow(H, B, P):
    best = None
    for c in itertools.product(*[[None, *h["forms"]] for h in H]):
        t = v = p = 0; per = {}
        for h, f in zip(H, c):
            if f: t += h["forms"][f][0]; v += h["forms"][f][1]; p += not f.startswith("text"); per[h["page"]] = per.get(h["page"], 0) + 1
        if t <= B and p <= P and max(per.values(), default=0) <= 2: best = max(best or (v, -t, -p), (v, -t, -p))
    return best
g = random.Random(1)
def hit(pages): return {"page": g.randrange(pages), "forms": {f: (g.randint(1, 900), g.randint(0, 20)) for f in g.sample(["text", "crop", "page", "both"], g.randint(1, 3))}}
for _ in range(60):
    H = [hit(2) for _ in range(g.randint(1, 6))]; B, P = g.randint(0, 2500), g.randint(0, 3); r = best_pack(H, B, P)
    assert (r["value"], -r["tokens"], -r["pictures"]) == slow(H, B, P), (H, B, P, r)
    assert r["tokens"] == sum(H[i]["forms"][f][0] for i, f in r["chosen"].items()) and r["value"] == sum(H[i]["forms"][f][1] for i, f in r["chosen"].items()) and all(sum(H[i]["page"] == p for i in r["chosen"]) <= 2 for p in (0, 1))
H = [hit(15) for _ in range(40)]; t = time.perf_counter(); r = best_pack(H, 20000, 8); t = time.perf_counter() - t; assert t < 5 and r["pictures"] <= 8 and r["tokens"] <= 20000, t
print("✓ Challenge 3 passed")
