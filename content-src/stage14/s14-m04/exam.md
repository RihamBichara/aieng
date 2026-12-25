@@meta
id: s14-m04-exam
title: "Audio, Video & Multimodal Embeddings Exam"

@@section intro
This exam checks whether you can recognise sounds and speakers, choose the right frames, find moments in long videos, and search pictures and texts in a common space without falling for its weaknesses.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s14-m04-l01
You want to know **from when to when** a dog barks. Which task is that?

@@options
- Tagging
- Transcription
+ Event detection
- Diarisation
@@explain
Tagging only says that a dog occurs somewhere in the recording.

@@quiz x2 type=predict lesson=s14-m04-l01
```python
hours, false_per_hour, real_per_week = 24 * 7, 0.5, 2
alarms = hours * false_per_hour + real_per_week
print(alarms, round(real_per_week / alarms, 3))
```

@@options
+ `86.0 0.023`
- `84.0 0.024`
- `86.0 0.977`
- `2.5 0.8`
@@explain
Only 2 of 86 alarms per week are real. Nobody takes such a system seriously for long.

@@quiz x3 type=debug lesson=s14-m04-l01
A tagger uses softmax. In a clip with loud rain and quiet barking, "dog" always gets a value near 0. What do you change?

@@options
- Make the clip longer
- Only train with rain
- Take the logarithm twice
+ Use one sigmoid per class, trained with binary cross-entropy
@@explain
With softmax, the classes share the number 1. A strong class necessarily pushes down the others.

@@quiz x4 type=mc lesson=s14-m04-l02
Why must the best assignment of names be found before calculating the diarisation error?

@@options
- So that names are sorted alphabetically
+ The system only assigns arbitrary labels, and they mean the same people under other names
- So that the overlap becomes smaller
- Because the DER would otherwise exceed 100%
@@explain
"Speaker 1" and "A" may be the same person. Only wrong **groupings** are errors.

@@quiz x5 type=scenario lesson=s14-m04-l02
In a recorded meeting, short remarks like "yes" and "mhm" are assigned to a different new speaker every time. What helps?

@@options
- A higher sampling rate
- Turn off speech detection
+ Don't let very short pieces form groups of their own; assign them afterwards to the closest known voice, or mark them as uncertain
- Allow more speakers
@@explain
Half a second hardly contains anything typical of a voice.

@@quiz x6 type=predict lesson=s14-m04-l02
```python
word = (4.0, 5.0)
turns = {"A": (0.0, 4.3), "B": (4.2, 9.0)}
print({k: round(min(word[1], e) - max(word[0], s), 1) for k, (s, e) in turns.items()})
```

@@options
- `{'A': 4.3, 'B': 4.8}`
- `{'A': 0.8, 'B': 0.3}`
- `{'A': 0.3, 'B': 1.0}`
+ `{'A': 0.3, 'B': 0.8}`
@@explain
The word overlaps for longer with B, so it belongs to B.

@@quiz x7 type=scenario lesson=s14-m04-l02
An audio language model describes the mood in a call as "clearly annoyed". What do you check before using this in a report about employees?

@@options
+ Whether it says the same for silence or a neutral recording, whether people judge it alike, and whether such a judgement is permitted at all
- Only whether the answer is written politely
- Whether the recording has 48,000 Hz
- Nothing, models hear objectively
@@explain
Moods are judgements. In the EU, recognising emotions at work is largely forbidden, too.

@@quiz x8 type=mc lesson=s14-m04-l03
What do histograms compare in cut detection, and why is that helpful?

@@options
- The sound; it's louder at a cut
+ The distribution of brightness or colour; it hardly changes with movement, but jumps at a cut
- The file size; it falls at a cut
- The number of people
@@explain
A direct comparison of the pixels would report every pan of the camera.

@@quiz x9 type=predict lesson=s14-m04-l03
```python
duration, budget, sound, per_frame = 600, 60_000, 25, 280
frames = (budget - duration * sound) // per_frame
print(frames, round(duration / frames, 1))
```

@@options
- `214 2.8`
- `600 1.0`
+ `160 3.8`
- `160 0.3`
@@explain
The sound takes 15,000 tokens. For the rest, there's one frame every 3.8 seconds. Whatever lasts less than that can be missed.

@@quiz x10 type=scenario lesson=s14-m04-l03
A sports app is to recognise whether a jump was landed. The movement takes one second. Which settings do you choose?

@@options
- One large frame per minute
- One frame per second at the highest resolution
- Only the sound
+ Many small frames per second, but only for the seconds around the jump
@@explain
The sequence decides, not the detail. And the density is only needed in one place.

@@quiz x11 type=mc lesson=s14-m04-l04
A question is: "When does the red car disappear from the car park for good?" Which search is suitable?

@@options
+ Binary search, since the state changes once
- All frames in full resolution
- Random frames
- Only the soundtrack
@@explain
"For good" means: afterwards, it stays that way. Every look halves the time that's left.

@@quiz x12 type=predict lesson=s14-m04-l04
```python
a, b = (30, 40), (35, 40)
inter = max(0, min(a[1], b[1]) - max(a[0], b[0]))
print(inter, inter / (10 + 5 - inter))
```

@@options
- `5 1.0`
- `10 0.67`
+ `5 0.5`
- `5 0.33`
@@explain
The found section lies completely within the true one, and still only reaches 0.5.

@@quiz x13 type=debug lesson=s14-m04-l04
A model answers questions about the order of events equally well when the video is played backwards, with the **same** answers. What does this show?

@@options
- The model is particularly robust
+ It doesn't use the order of the frames, but guesses what's usual
- The video is too short
- The times are correct
@@explain
With a reversed video, the right answer would have to turn round.

@@quiz x14 type=scenario lesson=s14-m04-l04
A tool answers "The person doesn't enter the room." It saw one frame every 10 seconds. How do you phrase the result?

@@options
- "The person was never there."
- "The video is broken."
- "The person was there for 10 seconds."
+ "In the frames every 10 seconds, no person can be seen; a short visit could have been missed."
@@explain
A "no" only applies to what was looked at.

@@quiz x15 type=mc lesson=s14-m04-l05
What do the rows and columns of the table mean in CLIP training?

@@options
- Pixels and colours
- Layers and heads
+ Pictures and texts of a batch; the right pairs lie on the diagonal
- Classes and templates
@@explain
Everything off the diagonal serves as a wrong answer.

@@quiz x16 type=predict lesson=s14-m04-l05
```python
row = {"right": 0.42, "wrong 1": 0.42, "wrong 2": 0.10}
rank = 1 + sum(v >= row["right"] for k, v in row.items() if k != "right")
print(rank)
```

@@options
+ `2`
- `1`
- `3`
- `0`
@@explain
With equal values, you count against yourself. Otherwise a model that gives everything the same value would look perfect.

@@quiz x17 type=scenario lesson=s14-m04-l05
A picture search with CLIP vectors is to answer "exactly three red cups on the left of a laptop". How do you build it?

@@options
- With a longer sentence
- With a higher temperature
- With ten times more pictures
+ Get candidates for "red cups and laptop" by vector, then have a vision-language model check number and position
@@explain
The vectors know what occurs, but hardly how many and where.

@@quiz x18 type=debug lesson=s14-m04-l05
Zero-shot reports "dachshund" with 97% for a photo of a cloud. The classes are only dog breeds. What's missing?

@@options
- A softmax
+ A lowest similarity (or a class "something else"), since the softmax only divides among the given classes
- A larger photo
- More dog breeds
@@explain
97% means: among these breeds, "dachshund" is the closest. It doesn't mean that there's a dog.

@@quiz x19 type=mc lesson=s14-m04-l06
What does centring per kind do?

@@options
- It turns pictures into texts
- It shortens the vectors
+ It removes the constant shift between pictures and texts, so that their similarities become comparable
- It deletes duplicates
@@explain
What remains is what distinguishes one picture from other pictures, and one text from other texts.

@@quiz x20 type=scenario lesson=s14-m04-l06
Your test set for a picture classifier reaches 99%. In real use it's 81%. Perceptual hashes show that 30% of the test pictures also occur in the training set, slightly cropped. What do you do?

@@options
- Take the 99% as the result
- Add more copies
- Remove the hashes
+ Form groups of near duplicates, put each group completely on one side, and measure again
@@explain
The test measured memory. Groups must never be split between training and test.

@@quiz x21 type=debug lesson=s14-m04-l06
After centring, a new collection with only 12 pictures, all of red shoes, no longer reacts to "red shoes". Why?

@@options
+ The mean was calculated from these 12 pictures and contains "red shoe", which is subtracted
- 12 pictures are too many for an index
- Red can't be embedded
- The text encoder is switched off
@@explain
Take the mean from a large, varied collection of pictures.

@@exercise c1 level=challenge lesson=s14-m04-l02 title="The same voices across windows"
A diarisation network looks at a recording in windows, and in each window it assigns **local** labels. Write a class `Tracker(limit=0.5)` that turns them into global numbers.

- `add(window)`: `window` is a dict from the local label (a string) to `(vector, seconds)`. Return a dict from the local label to a global number (0, 1, 2, …).
- Every global speaker has a sum vector: the sum of `seconds · normalised vector` of everything assigned to them so far. Similarity = cosine between the local vector and the sum vector.
- Two local labels of the same window are **never** the same global speaker.
- Only pairs with similarity `>= limit` may be assigned. Choose the assignment with the largest **sum of (similarity − limit)** over the assigned pairs. (Not greedy! There are no ties in the tests, except that assigning a pair with exactly `limit` counts as better than not assigning it.)
- Local labels without an assignment get new numbers, in alphabetical order of the labels.
- Only update the sum vectors after the assignment of the whole window.
- `total()`: dict from the global number to the seconds, rounded to 2 places.
- At most 5 local labels per window, and at most 12 global speakers.

@@starter
import numpy as np

class Tracker:
    def __init__(self, limit=0.5):
        pass
@@check
import numpy as np, time
r = lambda deg: np.array([np.cos(np.radians(deg)), np.sin(np.radians(deg))])
t = Tracker(0.5)
assert t.add({"b": (r(0) * 3, 2.0), "a": (r(90), 1.0)}) == {"a": 0, "b": 1} and t.add({"x": (r(5), 1.0)}) == {"x": 1} and t.add({}) == {}
assert t.add({"x": (r(40), 1.0), "y": (r(10), 1.0)}) == {"x": 0, "y": 1}, "x is closer to 1, but y needs it"
assert t.add({"x": (r(200), 4.0)}) == {"x": 2} and t.total() == {0: 2.0, 1: 4.0, 2: 4.0}, t.total()
u = Tracker(0.5); u.add({"a": (r(0), 1.0)}); u.add({"a": (r(50), 9.0)}); assert u.add({"a": (r(90), 1.0)}) == {"a": 0}, "the sum vector moves along"
v = Tracker(0.5); v.add({"a": (r(0), 1.0)}); assert v.add({"a": (r(3), 1.0), "b": (r(1), 1.0)}) == {"a": 1, "b": 0}
g = np.random.default_rng(0); P = g.normal(size=(8, 48)); w = Tracker(0.4); seen, s = {}, time.perf_counter()
for _ in range(120):
    who = g.choice(8, int(g.integers(1, 5)), replace=False); got = w.add({f"s{i}": (P[p] + .5 * g.normal(size=48), 1.0) for i, p in enumerate(who)})
    for i, p in enumerate(who): seen.setdefault(int(p), set()).add(got[f"s{i}"])
assert all(len(x) == 1 for x in seen.values()) and len(set.union(*seen.values())) == 8 and time.perf_counter() - s < 5, seen
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m04-l04 title="Binary search with a model that makes mistakes"
At one place `c`, a state changes: at all places `< c` it's "no", at all places `>= c` it's "yes". `look(i)` asks a model about place `i` (0 to n − 1), and returns `True` or `False`, but is wrong with the probability `error`, independently each time. Write `find_change(look, n, error, sure=0.95, budget=200)`.

- `c` can be 0 … `n` (`n` = never changes). At the beginning, all `n + 1` possibilities are equally likely.
- In each step, choose the place `i` for which the probability of "yes" in truth, `P(c <= i)`, is closest to 0.5 (distances rounded to 12 places; if equal, the smallest `i`).
- Update with Bayes: if the answer is `True`, the possibilities `c <= i` are multiplied by `1 − error`, and all others by `error`; with `False`, the other way round. Then normalise.
- Stop as soon as the most likely possibility reaches `>= sure`, or `budget` looks have been used up. Also check this before the first look.
- Return `(c, probability rounded to 3 places, looks)`; if equal, the smallest `c`.
- `0 <= error < 0.5`, otherwise `ValueError`.

@@starter
import numpy as np

def find_change(look, n, error, sure=0.95, budget=200):
    pass
@@check
import numpy as np
asked = []
def exact(c): return lambda i: (asked.append(i), i >= c)[1]
assert find_change(exact(5), 7, 0.0) == (5, 1.0, 3) and asked == [3, 5, 4], asked
assert all(find_change(exact(c), 1000, 0.0)[0] == c for c in (0, 1, 499, 999, 1000)) and find_change(exact(0), 0, 0.1) == (0, 1.0, 0)
asked.clear(); r = find_change(exact(2), 3, 0.2, sure=0.9); assert r == (2, 0.914, 5) and asked == [1, 2, 1, 2, 1], (r, asked)
assert find_change(exact(9), 100, 0.1, budget=2)[2] == 2
g = np.random.default_rng(0); right = looks = plain = 0
for _ in range(60):
    c = int(g.integers(0, 3601)); noisy = lambda i: bool((i >= c) ^ (g.random() < 0.1))
    a = find_change(noisy, 3600, 0.1); right += a[0] == c; looks += a[2]
    lo, hi = 0, 3600
    while lo < hi:
        m = (lo + hi) // 2
        if noisy(m): hi = m
        else: lo = m + 1
    plain += lo == c
assert right >= 52 and looks / 60 < 45 and plain < 35, (right, looks / 60, plain)
for bad in (0.5, -0.1):
    try: find_change(exact(1), 5, bad); assert False
    except ValueError: pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m04-l06 title="Which product is it, or none?"
A user photographs a product. The catalogue has several photos for each product. Write two functions.

`top_two(Q, V, item)`: `Q` (queries, d) and `V` (photos, d) aren't normalised; `item[j]` is the product number of photo `j`.
- Score of a product = mean of the cosines of its **two best** photos (if it only has one: of this one).
- Return a list of `(best product, score, margin)` per query, with `margin` = score of the best minus score of the second best product (`inf` if there's only one product). If equal, the smaller product number wins. Both rounded to 6 places.

`fit(results, truth, precision)`: chooses two limits. `results` comes from `top_two`, `truth[i]` is the right product or `None` (not in the catalogue).
- A query is answered if `score >= s` **and** `margin >= m`. Candidates for `s` and `m` are the values that occur in `results`.
- Among all pairs `(s, m)` with at least one answer, and a share of right ones among the answered `>= precision`: choose the one with the most right answers; if equal, the one with fewer answers; then the largest `s`; then the largest `m`.
- Return `{"score", "margin", "right", "answered"}`, or `None`.
- 400 queries in under 3 seconds.

@@starter
import numpy as np

def top_two(Q, V, item):
    pass

def fit(results, truth, precision):
    pass
@@check
import numpy as np, time
V = np.array([[1., 0], [0, 2], [3, 4], [4., 3]]); r = top_two(np.array([[5., 0], [1, 1]]), V, [7, 7, 3, 3])
assert r == [(3, 0.7, 0.2), (3, 0.989949, 0.282843)] and top_two(V[:1], V[:1], [4]) == [(4, 1.0, float("inf"))], r
assert top_two(np.array([[1., 0]]), np.array([[0., 1], [1, 0], [1, 0], [0, 1]]), [9, 9, 2, 5])[0] == (2, 1.0, 0.5)
R = [(1, .9, .3), (2, .8, .05), (3, .7, .2), (4, .6, .25)]
assert fit(R, [1, 5, 3, None], 1.0) == {"score": .7, "margin": .2, "right": 2, "answered": 2} and fit(R, [1, 5, 3, None], 0.5) == {"score": .7, "margin": .2, "right": 2, "answered": 2}
assert fit(R, [1, 2, 3, 4], 0.9) == {"score": .6, "margin": .05, "right": 4, "answered": 4} and fit(R, [9, 9, 9, 9], 0.1) is None and fit([], [], 0.5) is None
def slow(R, T, p):
    best = None
    for s in {x[1] for x in R}:
        for m in {x[2] for x in R}:
            a = [x[0] == t for x, t in zip(R, T) if x[1] >= s and x[2] >= m]
            if a and sum(a) / len(a) >= p:
                k = (sum(a), -len(a), s, m); best = max(best or k, k)
    return best and {"score": best[2], "margin": best[3], "right": best[0], "answered": -best[1]}
g = np.random.default_rng(4)
for _ in range(60):
    n = int(g.integers(1, 12)); R = [(int(g.integers(3)), round(float(g.integers(6)) / 5, 6), round(float(g.integers(6)) / 5, 6)) for _ in range(n)]; T = [int(x) if x < 3 else None for x in g.integers(0, 4, n)]
    p = float(g.choice([0.3, 0.5, 0.75, 1.0])); a, b = fit(R, T, p), slow(R, T, p)
    assert a == b, (R, T, p, a, b)
R = [(int(g.integers(50)), float(x), float(y)) for x, y in g.random((400, 2))]; T = [x[0] if g.random() < x[1] else None for x in R]
t = time.perf_counter(); r = fit(R, T, 0.9); assert r and r["right"] / r["answered"] >= 0.9 and time.perf_counter() - t < 3
print("✓ Challenge 3 passed")
