@@meta
id: s14-m03-exam
title: "Speech: Recognition & Synthesis Exam"

@@section intro
This exam checks whether you understand how sound becomes something a model can read, recognise invented text, measure transcripts fairly, and build a voice that answers in time and can be interrupted.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s14-m03-l01
A recording has a rate of 16,000 Hz. Which frequencies can it represent?

@@options
- Up to 16,000 Hz
+ Up to just below 8,000 Hz
- Up to 32,000 Hz
- All, as long as it's loud enough
@@explain
This is the Nyquist limit: half the sampling rate.

@@quiz x2 type=predict lesson=s14-m03-l01
```python
rate, seconds, hop = 16000, 30, 160
frames = rate * seconds // hop
print(frames, frames // 2, seconds / (frames // 2))
```

@@options
- `3000 1500 0.01`
- `480000 1500 0.02`
- `1500 750 0.04`
+ `3000 1500 0.02`
@@explain
A new window every 10 ms. The convolution with stride 2 halves that, so one position stands for 20 ms.

@@quiz x3 type=debug lesson=s14-m03-l01
A colleague reduces 48,000 Hz to 16,000 Hz with `x[::3]`. A soft whistle at 5,000 Hz appears that wasn't in the original. Why?

@@options
+ A tone above 8,000 Hz was mirrored down, because nothing was filtered before
- The array has the wrong dtype
- The file is stereo
- 5,000 Hz is the new sampling rate
@@explain
For example, 11,000 Hz becomes 16,000 − 11,000 = 5,000 Hz. Filter first, then reduce.

@@quiz x4 type=scenario lesson=s14-m03-l01
You want to separate two very similar pitches in a spectrogram. What do you change, and what does it cost?

@@options
- Shorter windows; pitches get blurred
- More mel filters; nothing
+ Longer windows; the time gets blurred
- A smaller hop; the sampling rate falls
@@explain
A long window contains more oscillations and separates pitches better, but no longer tells exactly when something happened.

@@quiz x5 type=mc lesson=s14-m03-l02
Where do Whisper's times for whole segments come from?

@@options
- From the file's name
- From a separate clock in the encoder
- From the number of letters
+ The decoder writes them as tokens, in steps of 0.02 seconds
@@explain
Times per word, on the other hand, are derived from the cross-attention.

@@quiz x6 type=predict lesson=s14-m03-l02
```python
start, tokens = 60.0, [0.0, 4.2, 4.2, 26.5]        # begin and end of two segments
print(start + tokens[-1], start + 30)
```

@@options
- `26.5 30`
+ `86.5 90.0`
- `90.0 86.5`
- `64.2 90.0`
@@explain
The next window begins at 86.5, at the end of the last complete segment, and not at 90.

@@quiz x7 type=scenario lesson=s14-m03-l02
Doctors dictate, with long pauses for thinking. In the pauses, the transcript contains sentences nobody said. What do you do?

@@options
+ Detect speech beforehand, only transcribe those parts, and mark suspicious segments for checking
- Set the temperature to 1
- Pass on more previous text
- Cut out all sentences with fewer than five words
@@explain
Long pauses are exactly where inventions arise. What the model never gets, it can't fill.

@@quiz x8 type=debug lesson=s14-m03-l02
A meeting is held in Spanish, but begins with an English greeting. The whole transcript is in poor English. What's the likely reason?

@@options
- The microphone only supports English
- The mel filters are wrong
+ The language was guessed from the first window and then used for everything
- The compression ratio is too low
@@explain
State the language, or determine it anew for each window.

@@quiz x9 type=predict lesson=s14-m03-l03
```python
truth = "please do not send it".split()
heard = "please do send it now".split()
print(sum(a != b for a, b in zip(truth, heard)), "of", len(truth))
```

@@options
- `1 of 5`
- `2 of 5`
- `0 of 5`
+ `3 of 5`
@@explain
Comparing place by place counts 3 errors, since everything after the gap is shifted. The edit distance would be 2: one deletion and one insertion. That's why you need an alignment.

@@quiz x10 type=mc lesson=s14-m03-l03
Can the word error rate exceed 100%?

@@options
- No, it's a share
+ Yes, if many words were inserted
- Only with a wrong sampling rate
- Yes, but only for several speakers
@@explain
It's divided by the number of true words. Insertions aren't limited by that.

@@quiz x11 type=scenario lesson=s14-m03-l03
Two systems both have a WER of 8%. System A loses "not" in 3 of 200 orders, system B never. System B more often confuses "a" and "the". Which one do you take for orders?

@@options
- A, since articles matter more
- Both are equal
+ B, since its errors don't change the meaning
- Neither, 8% is always too much
@@explain
The WER counts all words the same. For the user, they aren't the same, so important words are counted separately.

@@quiz x12 type=mc lesson=s14-m03-l03
What does "hangover" do in speech detection?

@@options
+ It waits for some quiet before a section counts as finished
- It increases the volume at the end
- It repeats the last word
- It removes the echo
@@explain
Otherwise, every small pause between two words would cut the sentence.

@@quiz x13 type=mc lesson=s14-m03-l04
Why does a system need a vocoder to turn a spectrogram into sound?

@@options
- To translate the text
- To save memory
- Since the mel scale only applies to music
+ Since the phase is missing, and has to be filled in suitably
@@explain
The strength alone doesn't yet make a wave: neighbouring windows have to fit together.

@@quiz x14 type=predict lesson=s14-m03-l04
```python
rest, books = 6.0, [[0, 8], [-3, 0, 3], [0, 1]]
for b in books:
    c = min(b, key=lambda v: abs(rest - v))
    rest -= c
    print(c, end=" ")
print(rest)
```

@@options
- `8 0 0 -2.0`
- `0 3 1 2.0`
+ `8 -3 1 0.0`
- `8 -3 0 1.0`
@@explain
6 − 8 = −2. Closest to that is −3, which leaves +1, and the third book hits it exactly. Each stage works on what the previous ones left over.

@@quiz x15 type=scenario lesson=s14-m03-l04
Your voice reads out "The meeting is at 14:30 in room 3.05" as "fourteen thirty in room three pounds five". What's the best remedy?

@@options
- Another voice
+ Write out times and room numbers yourself with tested rules before the synthesis
- A higher sampling rate
- A slower speaking speed
@@explain
The synthesis guesses what "3.05" is. You know it, so tell it.

@@quiz x16 type=debug lesson=s14-m03-l04
A voice model built on codec tokens skips a sentence now and then in long texts. What do you do?

@@options
- Use fewer code books
- Turn off the vocoder
- Raise the sampling rate to 48,000 Hz
+ Generate paragraph by paragraph, transcribe the result back, and repeat on gaps
@@explain
A language model over sound tokens can lose its place. Short pieces and an automatic check catch this.

@@quiz x17 type=mc lesson=s14-m03-l04
What does the first stage of a residual codec mostly carry?

@@options
+ The rough shape: which sounds are spoken
- Only the silence
- The sampling rate
- The text in letters
@@explain
Later stages add what's still missing: details of the voice and the room.

@@quiz x18 type=scenario lesson=s14-m03-l05
Your voice assistant takes 2.4 s until the first sound; 1.5 s of it passes while the language model writes its whole answer. What helps most?

@@options
- A more beautiful voice
- A larger model
+ Streaming, and synthesising the first short piece as soon as it's complete
- A longer hangover at the end of the turn
@@explain
The user doesn't need the whole answer to begin listening.

@@quiz x19 type=predict lesson=s14-m03-l05
```python
rate, played = 24000, 36000
words, length = "your parcel arrives on Friday morning".split(), 72000
print(" ".join(words[:len(words) * played // length]), played / rate)
```

@@options
- `your parcel arrives on 1.5`
+ `your parcel arrives 1.5`
- `your parcel arrives 3.0`
- `your parcel arrives on Friday morning 1.5`
@@explain
Half of the samples were played, so about three of six words were heard, after 1.5 seconds.

@@quiz x20 type=debug lesson=s14-m03-l05
Between the sentences of the answer there are pauses of about a second, although all pieces arrive in the right order. What do you measure first?

@@options
- The WER
- The number of mel filters
- The volume
+ The real-time factor of the synthesis, and when each piece's text was ready
@@explain
A gap arises if the next piece isn't ready when the previous one ends.

@@quiz x21 type=scenario lesson=s14-m03-l05
A caller sounds exactly like the managing director and asks the voice assistant for an urgent transfer. What must the system do?

@@options
+ Not regard the voice as proof, and demand the normal approval by a second, independent way
- Compare the voice with old recordings and approve if they're similar
- Approve amounts below 10,000
- Ask the caller whether they're a machine
@@explain
Voices can be copied from a few seconds of sound. Similarity is no longer proof of identity.

@@exercise c1 level=challenge lesson=s14-m03-l02 title="Word times from attention"
The cross-attention shows which part of the sound the decoder looked at for each token. Write `word_times(A, tokens, step=0.02)`.

- `A` is an array (tokens, positions) of weights ≥ 0. `tokens` is a list of strings; a token that begins with a space starts a new word (and the first token always does).
- Assign **every** position to exactly one token: in order, each token gets a connected piece of at least one position, the first begins at position 0, the last ends at the last one. Look for the assignment with the largest sum of `A[token, position]`.
- If several are equally good (difference ≤ 1e-9): decided from the back, each token begins as **early** as possible.
- Return one tuple per word: `(word without spaces at the edges, start, end, weight)`. `start` = first position · step, `end` = (last position + 1) · step, both rounded to 2 places; `weight` = mean of the chosen entries of `A` over the positions of the word, rounded to 3 places.
- More tokens than positions: `ValueError`. No tokens: `[]`.
- 200 tokens × 1,500 positions in under 3 seconds.

@@starter
import numpy as np

def word_times(A, tokens, step=0.02):
    pass
@@check
import numpy as np, itertools, time
A = np.array([[9., 8, 1, 0, 0, 0], [0, 2, 7, 1, 0, 0], [0, 0, 0, 5, 1, 6]])
assert word_times(A, [" Good", " mor", "ning"], 0.1) == [("Good", 0.0, 0.2, 8.5), ("morning", 0.2, 0.6, 4.75)], word_times(A, [" Good", " mor", "ning"], 0.1)
assert word_times(np.zeros((2, 5)), ["a", " b"], 1) == [("a", 0, 1, 0.0), ("b", 1, 5, 0.0)] and word_times(np.zeros((0, 5)), []) == []
g = np.random.default_rng(3)
for _ in range(15):
    A = g.integers(0, 6, (3, 7)).astype(float); best = None
    for a, b in itertools.combinations(range(1, 7), 2):
        k = (A[0, :a].sum() + A[1, a:b].sum() + A[2, b:].sum(), -b, -a)
        best = max(best or k, k)
    r = word_times(A, ["x", " y", " z"], 1); assert (r[2][1], r[1][1]) == (-best[1], -best[2]), (A, r, best)
try: word_times(np.zeros((3, 2)), list("abc")); assert False
except ValueError: pass
B = g.random((200, 1500)); t = time.perf_counter(); r = word_times(B, [" w"] * 200); d = time.perf_counter() - t
assert len(r) == 200 and r[0][1] == 0 and r[-1][2] == 30.0 and all(x[2] == y[1] for x, y in zip(r, r[1:])) and d < 3, d
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m03-l05 title="Speak as early as possible, without gaps"
An answer consists of sentences `(tokens, spoken length in ms)`. Write two functions. All times are in ms after the end of the user's turn.

`plan(pieces, first_token=300, per_token=20, tts_start=100, factor=0.4)`:
- The text of a piece is ready at `first_token + per_token · (all tokens up to and including this piece)`.
- One synthesis runs at a time, in order. It begins when the text is ready and the previous synthesis has finished. The first sound is there `tts_start` later. From then on, `x` ms of sound are ready after a further `factor · x` ms. So it finishes after `tts_start + factor · length`.
- Look for the **earliest beginning** `S` of the playback for which everything can be played in one go: at every moment, the sound that's needed is already there. Note: with `factor > 1`, the sound may also run out **within** a piece.
- Return `S` as a decimal number.

`cut(sentences, limit, **options)`: neighbouring sentences may be combined into pieces (tokens and lengths are added). Fewer pieces sound better. Return the division with the **fewest pieces** whose `S ≤ limit`; if equal, the one with the smallest `S`; if still equal, the lexicographically smallest list. A division is a list with the number of sentences per piece, for example `[1, 3]`. If it's impossible: `None`. At most 10 sentences.

@@starter
def plan(pieces, first_token=300, per_token=20, tts_start=100, factor=0.4):
    pass

def cut(sentences, limit, **options):
    pass
@@check
assert plan([(10, 2000)]) == 600.0 and plan([(10, 2000), (10, 2000)]) == 600.0
assert plan([(10, 100), (40, 2000)]) == 1300.0, plan([(10, 100), (40, 2000)])
assert abs(plan([(10, 2000)], factor=1.5) - 1600) < 1e-6 and abs(plan([(10, 2000), (10, 2000)], factor=1.5) - 2700) < 1e-6, plan([(10, 2000), (10, 2000)], factor=1.5)
S = [(5, 900), (15, 3000), (20, 4000), (10, 2000)]
assert cut(S, 2000) == [4] and cut(S, 1399) == [1, 3], cut(S, 1399)
Q = [(5, 200), (15, 3000), (20, 4000)]; assert [cut(Q, x) for x in (1200, 1199, 799, 599)] == [[3], [2, 1], [1, 1, 1], None], [cut(Q, x) for x in (1200, 1199, 799, 599)]
assert cut(S, 499) is None and cut(S, 500) == [1, 3] and cut(S, 1e9, factor=1.2) == [4]
def slow(p, f):
    t, free, ready = 300, 0, []
    for n, L in p:
        t += 20 * n; b = max(t, free) + 100; free = b + f * L; ready += [b + f * x for x in range(0, L + 1, 10)]
    need, pos = [], 0
    for n, L in p: need += list(range(pos, pos + L + 1, 10)); pos += L
    return max(r - x for r, x in zip(ready, need))
import random; g = random.Random(2)
for _ in range(60):
    p = [(g.randint(1, 60), 10 * g.randint(1, 200)) for _ in range(g.randint(1, 5))]; f = g.choice([0.2, 0.9, 1.0, 1.3])
    assert abs(plan(p, factor=f) - slow(p, f)) < 1e-6, (p, f)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m03-l01 title="Another sampling rate, without false tones"
Write `resample(x, up, down, half=16)`: converts a signal with the rate `r` into the rate `r · up / down`.

- Length of the result: `ceil(len(x) · up / down)`.
- Output value `m` lies at the place `p = m · down / up` of the input. It's the weighted mean of the input values `x[n]` with `|p − n| < W`, with the weights
  `h(t) = sinc(c · t) · (0.5 + 0.5 · cos(π · t / W))`, `t = p − n`, `c = min(1, up / down)`, `W = half / c`. (`np.sinc` already contains the π.)
- Divide by the sum of the weights really used, that is, only for places `0 ≤ n < len(x)`. This way, a constant signal stays constant right up to the edges.
- An empty input gives an empty output. 3 seconds from 48,000 to 16,000 Hz must take under 3 seconds and must not build an array with inputs × outputs.

@@starter
import math
import numpy as np

def resample(x, up, down, half=16):
    pass
@@check
import math, numpy as np, time
def slow(x, u, d, half):
    c = min(1, u / d); W = half / c; o = []
    for m in range(math.ceil(len(x) * u / d)):
        p = m * d / u; w = {n: np.sinc(c * (p - n)) * (0.5 + 0.5 * math.cos(math.pi * (p - n) / W)) for n in range(len(x)) if abs(p - n) < W}
        o.append(sum(w[n] * x[n] for n in w) / sum(w.values()))
    return np.array(o)
g = np.random.default_rng(0); x = g.normal(size=70)
for u, d, h in ((1, 3, 4), (3, 1, 6), (2, 3, 5), (160, 441, 3)): assert np.allclose(resample(x, u, d, h), slow(x, u, d, h)), (u, d, h)
assert np.allclose(resample(x, 1, 1), x) and np.allclose(resample(np.ones(500), 1, 3), 1) and len(resample(np.zeros(0), 1, 3)) == 0 and len(resample(x, 1, 3)) == 24
t = np.arange(48000 * 3) / 48000; low, high = np.sin(2 * np.pi * 1000 * t), np.sin(2 * np.pi * 11000 * t)
s = time.perf_counter(); y = resample(low + high, 1, 3); s = time.perf_counter() - s
true = np.sin(2 * np.pi * 1000 * np.arange(48000) / 16000); assert np.abs(y - true)[200:-200].max() < 0.01 and np.abs((low + high)[::3] - true).max() > 0.9 and s < 3, s
print("✓ Challenge 3 passed")
