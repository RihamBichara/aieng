@@meta
id: stage14-final
title: "Stage 14 Final Exam"

@@section intro
This exam checks whether you can work with pictures, documents, speech, sound and video: follow them into tokens, read and check them, search in them, generate them, and prove the answers.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=predict lesson=s14-m01-l01
```python
size, patch = 384, 16
print((size // patch) ** 2, patch * patch * 3)
```

@@options
- `24 768`
+ `576 768`
- `576 256`
- `9216 48`
@@explain
24 × 24 patches, and each one is a list of 768 numbers before the first layer.

@@quiz f2 type=mc lesson=s14-m01-l02
Why can a finished vision encoder be connected to a finished language model with comparatively little training?

@@options
- Both were trained on the same pictures
- The language model learns to see from scratch
- Pictures are translated into words first
+ A small projector only has to translate from one vector space to the other, while the two large parts can stay frozen at first
@@explain
Later, parts of the large models are often trained along too, but the projector comes first.

@@quiz f3 type=debug lesson=s14-m01-l03
A model reads a long, narrow receipt badly. The preparation shrinks every picture to 448 × 448. What happens to the receipt?

@@options
+ It gets squashed: letters lose their proportions and most of their height
- It's rotated
- It gets too many tokens
- Its colours change
@@explain
Dynamic sizes or tiles preserve the aspect ratio. A fixed square doesn't.

@@quiz f4 type=scenario lesson=s14-m01-l03
100,000 photos a day only need the question "Is a person in the picture?" answered. The default costs 1,120 tokens per picture. What do you test first?

@@options
- An even higher resolution
- Two models in a row
+ The lowest resolution setting, on a few hundred labelled photos, including people far away
- Writing the question in capital letters
@@explain
For rough questions, a fraction of the tokens is often enough. The far-away people show where it stops working.

@@quiz f5 type=predict lesson=s14-m01-l04
```python
crop, scale, box = (200, 100), 2.0, (50, 40, 90, 60)       # top left corner, enlargement, box in the enlarged crop
print([crop[i % 2] + v / scale for i, v in enumerate(box)])
```

@@options
- `[250.0, 140.0, 290.0, 160.0]`
- `[300.0, 180.0, 380.0, 220.0]`
- `[25.0, 20.0, 45.0, 30.0]`
+ `[225.0, 120.0, 245.0, 130.0]`
@@explain
First divide by the enlargement, then add the corner of the crop.

@@quiz f6 type=mc lesson=s14-m01-l04
What's the advantage of coordinates from 0 to 1000 over pixels?

@@options
- They're more exact than pixels
+ They stay the same, whatever size the picture is scaled to
- They need no conversion for display
- They avoid all errors in reading
@@explain
The model often sees a scaled picture. Pixel values would refer to a size you don't know.

@@quiz f7 type=scenario lesson=s14-m01-l05
A model answers 71% of the questions about your charts correctly. How do you find out how much of this comes from the charts?

@@options
- Ask the model
- Use larger charts
+ Ask the same questions without a chart, and with a wrong chart
- Count the words in the answers
@@explain
If it reaches 60% without the chart, only a small part comes from seeing.

@@quiz f8 type=debug lesson=s14-m01-l05
"Is there a dog in the picture?" is answered with "yes" for 95% of the pictures, although there's one in only half of them. Which number makes this visible?

@@options
- The mean length of the answers
- The accuracy for pictures with a dog
- The number of tokens
+ The accuracy for pictures **without** a dog (or the share of "yes" among all answers)
@@explain
For pictures with a dog, the model looks perfect. The bias only shows on the others.

@@quiz f9 type=mc lesson=s14-m02-l01
Why should you determine the rotation angle before cutting a page into lines?

@@options
+ With a crooked page, the gaps between the lines overlap in the row sums, so no clear cuts can be found
- Rotated pages have fewer pixels
- Otherwise the colours get inverted
- The angle is needed for the page number
@@explain
Even 2° shift a line of 2,000 pixels by 70 pixels from left to right.

@@quiz f10 type=predict lesson=s14-m02-l02
```python
way = "--bb-oo-o-kk"
out = [c for i, c in enumerate(way) if c != "-" and (i == 0 or way[i - 1] != c)]
print("".join(out))
```

@@options
- `bok`
- `bbooookk`
+ `book`
- `boook`
@@explain
Repetitions are merged, then blanks removed. The blank between the two "o" groups makes the double letter possible.

@@quiz f11 type=scenario lesson=s14-m02-l02
Two readers have the same character error rate of 2%. In reader A, the errors are spread over all lines, in reader B, they're all in the amounts. Which measure shows that?

@@options
- The mean confidence
+ A separate error rate for fields that matter, for example exactly right amounts
- The number of pages
- The word count
@@explain
A mean over all characters treats a comma and an amount the same.

@@quiz f12 type=mc lesson=s14-m02-l03
What's the typical danger when a vision-language model reads a page, compared with classic OCR?

@@options
- It only reads capital letters
- It always leaves out pictures
- It can't output Markdown
+ Its errors read fluently and look plausible: a changed number, a skipped line, an invented word
@@explain
Classic OCR produces visible nonsense like "T0tal". A language model smooths it over.

@@quiz f13 type=debug lesson=s14-m02-l03
For a full page of small print, the model returns the first two thirds and then stops, without any message. What do you check first?

@@options
+ Whether the output limit was reached (reason for stopping), and whether the end of the page occurs in the text
- Whether the page is upside down
- Whether the page contains a table
- Whether the prompt is polite
@@explain
Then read the page in parts. A silent stop is one of the most common errors with documents.

@@quiz f14 type=predict lesson=s14-m02-l04
```python
net, tax, total = 129900, 24681, 154581               # in cents
print(net + tax == total, abs(round(net * 0.19) - tax) <= 1)
```

@@options
- `False True`
- `True False`
+ `True True`
- `False False`
@@explain
Two independent checks, calculated in whole cents. A single misread digit would break at least one of them.

@@quiz f15 type=scenario lesson=s14-m02-l04
Management wants 100% automatic processing of invoices. On 400 checked cases, fields with a confidence above 0.9 are right in 99.5%, below that in 88%. What do you propose?

@@options
- Accept everything, the mean is good
- Check everything by hand
- Raise all confidences by 0.1
+ Accept automatically above the limit, have people check the rest, and measure samples from the automatic part continuously
@@explain
The limit comes from the data and from the price of an error. The samples show when it no longer fits.

@@quiz f16 type=mc lesson=s14-m02-l04
What belongs to a field that can be proven?

@@options
- The value and the date of processing
+ The value, page, region on the page, and the text that stands there
- Only the value, if the model is sure
- The complete prompt
@@explain
Then a person can check it within seconds, and a program can compare the value with the text.

@@quiz f17 type=predict lesson=s14-m03-l01
```python
rate, new_rate, tone = 48000, 16000, 13000
print(tone < new_rate / 2, abs(tone - new_rate))
```

@@options
- `True 3000`
- `False 13000`
+ `False 3000`
- `False 5000`
@@explain
13,000 Hz can't be represented at 16,000 Hz. Without a filter, it appears as a false tone at 3,000 Hz.

@@quiz f18 type=mc lesson=s14-m03-l02
Whisper's no-speech value for a window is 0.9, but the mean log-probability is −0.2. Its own rule keeps the text. Why is that risky?

@@options
- The window is too long
+ Invented standard sentences are often written very confidently, so the second condition lets them through
- Log-probabilities must be positive
- 0.9 means that somebody is certainly speaking
@@explain
The rule demands both signs. A separate speech detector before it doesn't depend on the model's self-assessment.

@@quiz f19 type=debug lesson=s14-m03-l02
A long recording was cut every 30 seconds exactly, and each piece transcribed by itself. At many seams, words are missing or cut in half. What do you do?

@@options
- Cut every 10 seconds
- Use a higher temperature
- Leave out the timestamps
+ Cut in pauses, or let the windows overlap and join them at common words
@@explain
A cut in the middle of a word destroys it on both sides.

@@quiz f20 type=scenario lesson=s14-m03-l03
For live subtitles, words change up to three seconds after they appear, and viewers complain. Which is the best compromise?

@@options
+ Show preliminary words in grey, and make them final as soon as two passes agree
- Show nothing until the end of the talk
- Show every change in bold
- Only transcribe every second sentence
@@explain
This keeps the delay short, while the black text never changes.

@@quiz f21 type=predict lesson=s14-m03-l03
```python
words = {"native": (900, 27), "accent": (100, 19)}        # words, errors
print(sum(e for _, e in words.values()) / 1000, words["accent"][1] / words["accent"][0])
```

@@options
- `0.11 0.19`
- `0.046 0.03`
+ `0.046 0.19`
- `0.019 0.046`
@@explain
The total of 4.6% looks good. For one group, it's 19%, and only the separate number shows it.

@@quiz f22 type=mc lesson=s14-m03-l04
Why does a language model over sound tokens deliver lively speech, although it learns from the same recordings as a model that minimises the squared error?

@@options
- It has more microphones
- It speaks more slowly
- It leaves out the pauses
+ It draws one of the possible ways of speaking, instead of averaging over all of them
@@explain
The mean of many lively melodies is flat.

@@quiz f23 type=scenario lesson=s14-m03-l05
Your voice assistant needs to look something up for two seconds. What's best for the caller?

@@options
- Silence, so as not to disturb
+ A short sentence at once ("One moment, I'll check"), and the search at the same time
- Hanging up and calling back
- Repeating the question three times
@@explain
Silence on the phone seems like a broken connection after just over a second.

@@quiz f24 type=debug lesson=s14-m03-l05
The logs contain the complete planned answer, but callers say they never heard the last part. Which place in the system knows the truth?

@@options
- The language model
- The speech recognition
+ The playback: it knows how many samples were really played before the interruption
- The database
@@explain
Only from this can you calculate which words belong in the history.

@@quiz f25 type=mc lesson=s14-m04-l01
Which kind of labels is cheap to get for sounds, and what do you lose with it?

@@options
+ Labels per clip; you lose the exact times
- Labels per sample; you lose the classes
- No labels; you lose nothing
- Labels per word; you lose the language
@@explain
These are weak labels. How the window values are combined into one then decides what the model learns.

@@quiz f26 type=predict lesson=s14-m04-l02
```python
seconds, step, size = 60, 0.75, 1.5
n = int((seconds - size) / step) + 1
print(n, n * (n - 1) // 2)
```

@@options
- `40 780`
- `80 3160`
- `79 6162`
+ `79 3081`
@@explain
79 overlapping pieces per minute, and 3,081 pairs to compare. For an hour, the number of pairs grows by a factor of 3,600, so you cluster in sections.

@@quiz f27 type=scenario lesson=s14-m04-l02
Two people in a meeting have very similar voices, and are merged into one. Each had their own headset. What's the best solution?

@@options
- Ask both to speak differently
+ Record the headsets as separate channels
- Raise the number of speakers to ten
- Train a larger speaker network
@@explain
If the information exists at the source, no model needs to guess it.

@@quiz f28 type=debug lesson=s14-m04-l03
A system gets 32 evenly spread frames of a two-hour film, and says "nobody uses a phone". The phone call takes 40 seconds. What was the chance of getting a frame of it?

@@options
- 100%
- About 50%
+ About 18%
- 0%
@@explain
7,200 s / 32 = one frame every 225 seconds. 40 / 225 ≈ 18%. The "no" isn't worth much.

@@quiz f29 type=predict lesson=s14-m04-l04
```python
truth, found = (100, 110), (90, 130)
inter = min(truth[1], found[1]) - max(truth[0], found[0])
print(inter / (max(truth[1], found[1]) - min(truth[0], found[0])))
```

@@options
- `1.0`
+ `0.25`
- `0.5`
- `0.33`
@@explain
The found section contains the true one completely, but is four times as long. The measure punishes sections that are too generous.

@@quiz f30 type=mc lesson=s14-m04-l05
What does the learned temperature do in CLIP?

@@options
- It cools the GPU
- It selects the pictures
- It sets the length of the texts
+ It stretches the small differences between cosines, so that the softmax can become decisive
@@explain
Cosines lie between −1 and 1. Without stretching, all candidates would be almost equally likely.

@@quiz f31 type=scenario lesson=s14-m04-l05
"A photo with two dogs" and "a photo with five dogs" return practically the same hits. What does that tell you about picture-text vectors?

@@options
- The index is broken
- The pictures are too small
+ They know what occurs, but hardly how many; for numbers, have the hits checked by a model that looks
- "Dogs" isn't in the vocabulary
@@explain
In training, it was hardly ever necessary to count in order to find the right caption.

@@quiz f32 type=debug lesson=s14-m04-l06
A threshold of 0.75 works well for finding similar photos. With the same threshold, the text search in the same pictures never finds anything. Why?

@@options
+ Similarities between text and picture lie much lower than those between two pictures; each combination needs its own threshold
- Texts have no similarity
- 0.75 is too low
- The pictures are in colour
@@explain
A cosine of 0.3 between text and picture can already be an excellent hit.

@@quiz f33 type=mc lesson=s14-m05-l01
What does the encoder of a variational autoencoder return for a picture?

@@options
- One single number
- The caption
- A smaller picture in JPEG
+ A mean and a spread, from which a latent vector is drawn
@@explain
This, together with the demand for a normal distribution, makes the space free of holes.

@@quiz f34 type=scenario lesson=s14-m05-l02
A campaign needs the same figure in ten scenes. The figure looks slightly different in each. What do you do?

@@options
- Describe the figure in more and more words
+ Give a reference picture with every order, compare the results automatically with it, and let a person decide
- Take ten different figures
- Take a different generator for each scene
@@explain
Words don't determine a face. A reference picture does so much better, and the comparison catches outliers.

@@quiz f35 type=predict lesson=s14-m05-l03
```python
def size(n, k, s): return (n - 1) * s + k             # transposed convolution without padding
print(size(16, 2, 2), size(16, 4, 2), 4 % 2 == 0)
```

@@options
- `32 32 True`
- `16 34 True`
+ `32 34 True`
- `32 34 False`
@@explain
Kernel 4 with stride 2 overlaps evenly. The additional edge is usually cut off by padding.

@@quiz f36 type=mc lesson=s14-m05-l03
Which statement about generating with diffusion is true?

@@options
- A hidden picture is uncovered under the noise
- The network paints from top left to bottom right
- One step is always enough
+ The picture only comes into being through many small steps; another start noise gives another picture
@@explain
At the beginning there's only noise. Every step reduces the number of pictures that are still possible.

@@quiz f37 type=debug lesson=s14-m05-l04
Two pictures with the same prompt and the same seed differ slightly after a library update. What do you conclude?

@@options
- The model has been swapped secretly
+ Seeds only give repeatability under the same versions, hardware and settings; so store the finished picture as well
- The seed was too small
- The prompt has been forgotten
@@explain
Tiny differences in rounding are enough, since they grow over many steps.

@@quiz f38 type=predict lesson=s14-m05-l04
```python
base, draft = 40 * 2, 4 * 1                       # passes: 40 steps with guidance; 4 steps of a distilled model
print(base / draft, 6 * draft + base)
```

@@options
+ `20.0 104`
- `10.0 44`
- `20.0 84`
- `4.0 104`
@@explain
Six previews and one finished picture cost 104 passes. Seven finished pictures would cost 560.

@@quiz f39 type=scenario lesson=s14-m05-l05
You have 30,000 slides with few words and many diagrams. Text search finds the right slide in 45% of the cases. What do you try?

@@options
- Smaller text chunks
- A larger language model for answering
+ Page images with one vector per patch, pooled, combined with the text search, and measured on the same questions
- Deleting the diagrams
@@explain
The meaning of slides is often in the arrangement and in pictures. That's exactly what text search doesn't see.

@@quiz f40 type=debug lesson=s14-m05-l06
With the right page given by hand, 91% of the answers are right. In the whole system it's 58%. Where do you work next?

@@options
- On the prompt for answering
- On the language model
- On the design of the interface
+ On the search, since the right page often doesn't reach the model
@@explain
The answering part is good when it sees the right page. The difference of 33 points arises before it.

@@exercise c1 level=challenge lesson=s14-m01-l03 title="The cheapest view that can still be read"
A model is to read small text in one region of a page. Write `view(size, box, letter, least, most, unit=32, overlap=0.1, grid=4, upscale=2.0)`.

- `size = (W, H)` in pixels, `box = (x1, y1, x2, y2)` the region in pixels, `letter` the height of the smallest letters in pixels. In the picture that's sent, they must be at least `least` pixels high. So the scale is exactly `s = least / letter`. If `s > upscale`: `None` (enlarging doesn't bring back what isn't there).
- A picture with `w × h` pixels (before scaling) costs `ceil(w·s / unit) · ceil(h·s / unit)` tokens (subtract 1e-9 before rounding up), and may cost at most `most`.
- **Possibility 1:** the whole page.
- **Possibility 2:** the region in `rows × columns` equally large tiles (each from 1 to `grid`). Neighbouring tiles overlap by the share `overlap` of their width or height. So a tile is `w = (x2 − x1) / (1 + (columns − 1)·(1 − overlap))` wide, and the next one begins `w·(1 − overlap)` further on. The same for the height. **Every** tile must keep to `most`; the costs are added up.
- Choose the possibility with the fewest tokens in total. If equal: the whole page first, then fewer tiles, then fewer rows.
- Return `{"kind": "page" | "crops", "tokens", "scale", "tiles"}`: `scale` rounded to 3 places; `tiles` = list of boxes `(x1, y1, x2, y2)`, row by row, rounded to 1 place (for `"page"`: the whole page). If nothing is permitted: `None`.

@@starter
import math

def view(size, box, letter, least, most, unit=32, overlap=0.1, grid=4, upscale=2.0):
    pass
@@check
r = view((1600, 2200), (800, 1000, 1440, 1320), 10, 10, 1500)
assert r == {"kind": "crops", "tokens": 200, "scale": 1.0, "tiles": [(800, 1000, 1440, 1320)]}, r
r = view((1600, 2200), (800, 1000, 1440, 1320), 10, 10, 120, overlap=0.0)
assert r["tokens"] == 200 and r["tiles"] == [(800, 1000, 1120, 1320), (1120, 1000, 1440, 1320)], r
r = view((1000, 1000), (0, 0, 1000, 1000), 20, 10, 400); assert r == {"kind": "page", "tokens": 256, "scale": 0.5, "tiles": [(0, 0, 1000, 1000)]}, r
assert view((1000, 1000), (0, 0, 500, 500), 4, 10, 9999) is None and view((9000, 9000), (0, 0, 9000, 9000), 10, 10, 100) is None and view((100, 100), (0, 0, 50, 50), 5, 10, 99)["scale"] == 2.0
r = view((3000, 3000), (0, 0, 1900, 30), 10, 10, 30, overlap=0.1); assert len(r["tiles"]) == 3 and r["tiles"][0][2] == 678.6 and r["tiles"][1][0] == 610.7 and r["tiles"][-1][2] == 1900 and r["tokens"] == 66, r
r = view((640, 640), (0, 0, 640, 640), 10, 10, 400, overlap=0.5); assert r["kind"] == "page" and r["tokens"] == 400
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m04-l02 title="Right words, right person"
Minutes have two kinds of errors: wrong words, and right words given to the wrong person. Write `minutes_error(truth, found)`, which measures both in one number.

- Both are lists of `(speaker, text)` in order of time. For each speaker, join all their texts in order. Words: `re.findall(r"[\w']+", text.lower())`.
- Assign the true speakers to the found ones, each at most once, so that the **total number of word errors** (edit distance: replaced, missing, additional, each 1) is as small as possible. A true speaker without a partner: all their words are missing. A found speaker without a partner: all their words are additional. Up to 6 speakers on each side, with different numbers permitted.
- Return a dict:
  - `"rate"`: errors / number of true words, rounded to 3 places (no true words: 0.0 if there are no errors, otherwise `inf`)
  - `"pairs"`: dict true speaker → found speaker or `None`
  - `"words_only"`: the rate if speakers don't matter at all (all texts joined in the order given), rounded to 3 places
  - `"by_speaker"`: dict true speaker → their errors
- With several best assignments: the one whose list of partners (true speakers in alphabetical order; found ones as numbers in alphabetical order, without a partner = highest number) is lexicographically smallest.

@@starter
import re

def minutes_error(truth, found):
    pass
@@check
T = [("Ana", "Shall we begin?"), ("Ben", "Yes, please."), ("Ana", "Good. First the budget.")]
r = minutes_error(T, [("1", "shall we begin"), ("2", "yes please"), ("1", "good first the budget")])
assert r == {"rate": 0.0, "pairs": {"Ana": "1", "Ben": "2"}, "words_only": 0.0, "by_speaker": {"Ana": 0, "Ben": 0}}, r
r = minutes_error(T, [("1", "shall we begin yes please"), ("2", "good first the budget")])
assert r["words_only"] == 0.0 and r["rate"] > 0.5 and r["pairs"] == {"Ana": "2", "Ben": "1"} and r["by_speaker"] == {"Ana": 3, "Ben": 3}, r
r = minutes_error(T, [("x", "shall we begin yes please good first the budget")]); assert r["pairs"] == {"Ana": "x", "Ben": None} and r["by_speaker"] == {"Ana": 2, "Ben": 2} and r["rate"] == round(4 / 9, 3), r
r = minutes_error([("A", "one two")], [("p", "one two"), ("q", "three")]); assert r["rate"] == 0.5 and r["pairs"] == {"A": "p"} and r["by_speaker"] == {"A": 0}
assert minutes_error([], []) == {"rate": 0.0, "pairs": {}, "words_only": 0.0, "by_speaker": {}} and minutes_error([], [("a", "x")])["rate"] == float("inf")
assert minutes_error([("A", "x"), ("B", "x")], [("2", "x"), ("1", "x")])["pairs"] == {"A": "1", "B": "2"}
P = "abcdef"; r = minutes_error([(p, f"{p} {p}{p} word") for p in P], [(str(i), f"{p} {p}{p} word") for i, p in enumerate(reversed(P))]); assert r["rate"] == 0.0 and r["pairs"]["a"] == "5"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m05-l05 title="One list from pages, pictures and recordings"
Several searches deliver hits in different collections. Make one ranking with evidence from them. Write `fuse(rankings, weights, k=5, constant=60, touch=2.0, per_source=2)`.

- `rankings`: dict from the name of the search to a ranked list of hits `(source, place)`. `place` is a page number (`int`), or a time span `(start, end)` in seconds.
- **Which hits belong together?** The same source, and the same page number; or time spans whose distance is `<= touch` seconds (overlapping ones have the distance 0). This also applies through intermediate members: A–B and B–C puts A, B and C together, across all the searches. Pages and time spans never belong together.
- **Score** of a group: for each search, only the **best** rank of a member counts: `weight / (constant + rank)`, rank from 1. Sum over the searches. A missing weight is 1.0.
- Evidence of a group: the page, or the span from the smallest beginning to the largest end.
- Sort by score (highest first; compare rounded to 9 places), if equal by source, then by the place (pages before spans; spans by beginning).
- Go through from the front, and take at most `per_source` groups per source, until there are `k`.
- Return a list of dicts `{"source", "place", "score" (rounded to 5 places), "found_by" (sorted list of the searches)}`.

@@starter
def fuse(rankings, weights, k=5, constant=60, touch=2.0, per_source=2):
    pass
@@check
R = {"text": [("manual", 12), ("talk", (100, 110)), ("manual", 40)], "pages": [("manual", 40), ("manual", 7), ("manual", 12)], "video": [("talk", (111.5, 120)), ("talk", (300, 310)), ("talk", (121, 125))]}
r = fuse(R, {}); assert [(x["source"], x["place"]) for x in r] == [("talk", (100, 125)), ("manual", 12), ("manual", 40), ("talk", (300, 310))], r
assert r[0]["score"] == round(1 / 62 + 1 / 61, 5) and r[0]["found_by"] == ["text", "video"] and r[1]["score"] == r[2]["score"] == round(1 / 61 + 1 / 63, 5)
assert fuse(R, {}, per_source=1, k=9)[1] == r[1] and len(fuse(R, {}, per_source=1, k=9)) == 2 and len(fuse(R, {}, k=1)) == 1 and fuse({}, {}) == []
assert fuse(R, {"pages": 3.0})[0]["place"] == 40 and fuse(R, {}, touch=0.5)[0]["place"] == 12
c = fuse({"a": [("x", (0, 1)), ("x", (6, 7)), ("x", (3, 4)), ("x", 3)]}, {}, touch=2); assert [(g["place"], g["found_by"]) for g in c] == [((0, 7), ["a"]), (3, ["a"])] and c[0]["score"] == round(1 / 61, 5), "one search counts once per group"
d = fuse({"a": [("b", (5, 6)), ("a", 2)], "c": [("a", 2), ("b", (5, 6))]}, {}); assert [g["source"] for g in d] == ["a", "b"]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s14-m05-l04 title="Train, generate, judge"
Until now, the noise guess was perfect or given. Now train one yourself, generate with it, and measure the result. Write a class `Painter(levels, features=200, ridge=1e-4, seed=0)`.

- `levels`: array of the `ā`, from **almost 0 to almost 1** (increasing). For each level, there's a model of its own: a linear regression on fixed random features:
  `φ(x) = [1, x, cos(x·Ω + p)]`, with `rng = np.random.default_rng(seed)`, `Ω = rng.normal(size=(d, features))`, `p = rng.uniform(0, 2π, features)` (created on the first call of `fit`, and the same for all levels).
- `fit(X, copies=5)`: for every level: repeat the data `copies` times, add new noise from the same `rng`, and calculate the weights that guess the noise, with ridge regression: `(ΦᵀΦ / n + ridge·I)⁻¹ ΦᵀE / n`.
- `noise(x, i)`: the guess for level `i`.
- `paint(n, seed)`: start with `np.random.default_rng(seed).normal(size=(n, d))`, then deterministic steps (DDIM) through all the levels, and after the last to `ā = 1`.

Also write `judge(real, made, radius)`: `{"distance", "covered", "copied"}`.
- `distance`: squared Fréchet distance (covariances with `n − 1`), rounded to 3 places.
- `covered`: share of the real points with at least one generated one within `radius`, rounded to 3 places.
- `copied`: share of the generated points whose nearest real one is closer than `radius / 100`, rounded to 3 places.

The quality is checked, not the exact numbers. Fitting and painting must take under 10 seconds.

@@starter
import numpy as np

class Painter:
    def __init__(self, levels, features=200, ridge=1e-4, seed=0):
        pass

def judge(real, made, radius):
    pass
@@check
import numpy as np, time
g = np.random.default_rng(0); C = np.array([[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]])
def world(n): return C[g.integers(4, size=n)] + .15 * g.normal(size=(n, 2))
X, new = world(300), world(300); levels = np.cos(np.linspace(np.pi / 2 * .97, .1, 20)) ** 2
t = time.perf_counter(); p = Painter(levels); p.fit(X); M = p.paint(300, 1); t = time.perf_counter() - t
assert M.shape == (300, 2) and np.array_equal(M, p.paint(300, 1)) and not np.array_equal(M, p.paint(300, 2)) and t < 10, t
near = np.sqrt(((M[:, None] - C) ** 2).sum(-1)).min(1); assert (near < .6).mean() > .75, (near < .6).mean()
r = judge(new, M, .3); assert r["distance"] < .3 and r["covered"] > .8 and r["copied"] < .05, r
z = g.normal(size=(300, 2)); assert judge(new, z / 3, .3)["covered"] < .5 and judge(X, X, .3) == {"distance": 0.0, "covered": 1.0, "copied": 1.0}
one = judge(new, C[0] + .15 * g.normal(size=(300, 2)), .3); assert one["distance"] > 2 and one["covered"] < .4, one
a = np.array([[0.], [2]]); assert judge(a, a + 3, 1.0) == {"distance": 9.0, "covered": 0.5, "copied": 0.0}, judge(a, a + 3, 1.0)
e = g.normal(size=(2000, 2)); x0 = world(2000); i = 15; xt = np.sqrt(levels[i]) * x0 + np.sqrt(1 - levels[i]) * e; assert ((p.noise(xt, i) - e) ** 2).mean() < .7 * ((np.sqrt(1 - levels[i]) * xt / (levels[i] * 1.15 + 1 - levels[i]) - e) ** 2).mean(), "better than a purely linear guess"
print("✓ Challenge 4 passed")
