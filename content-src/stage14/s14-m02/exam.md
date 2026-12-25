@@meta
id: s14-m02-exam
title: "OCR & Document Intelligence Exam"

@@section intro
This exam checks whether you can prepare pages, understand how lines are read, use vision models on documents without trusting them blindly, and deliver fields that can be proven.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s14-m02-l01
What does Otsu's method look for?

@@options
- The angle of the page
- The mean brightness
- The largest letter
+ The threshold at which the two groups of pixels differ most
@@explain
It works without settings, as long as the light is the same everywhere.

@@quiz x2 type=predict lesson=s14-m02-l01
```python
img = [40, 200, 90, 120]
around = [50, 210, 200, 130]                      # mean of the surroundings
print([p < 0.8 * m for p, m in zip(img, around)])
```

@@options
- `[True, False, True, True]`
+ `[False, False, True, False]`
- `[True, False, True, False]`
- `[False, True, True, False]`
@@explain
Only 90 is clearly darker than its surroundings (160). The 40 lies in the shadow, among equally dark paper.

@@quiz x3 type=scenario lesson=s14-m02-l01
Scans come from a feeder and are up to 4° crooked. Your line reader makes many mistakes at the ends of the lines. What do you do first?

@@options
+ Estimate the angle with projection profiles and straighten the pages
- Train a language model
- Make everything black and white
- Ignore the ends of the lines
@@explain
With 4°, a long line climbs by several line heights. The cut-out strip then contains two lines.

@@quiz x4 type=debug lesson=s14-m02-l01
After preparation, i-dots and full stops are missing. The program removes all areas smaller than 12 pixels. Which statement is right?

@@options
- The reader is to blame
- The threshold must be 12 for all scans
+ The limit for specks must depend on the size of the letters
- Dots are never needed
@@explain
"1.284" and "1284" differ by such a speck.

@@quiz x5 type=mc lesson=s14-m02-l01
What should always be stored in addition to the prepared picture?

@@options
- Only the text
- The font
- The name of the scanner
+ The original, and the steps with their settings
@@explain
Only with these can places be calculated back, and other preparations be tried later.

@@quiz x6 type=mc lesson=s14-m02-l02
Which calls become "aab" after CTC cleaning?

@@options
- a a b b
+ a – a b
- a a – b
- – a b b
@@explain
Only a blank between them keeps two equal letters.

@@quiz x7 type=predict lesson=s14-m02-l02
```python
errors, lengths = [2, 0], [4, 96]
print(sum(e / n for e, n in zip(errors, lengths)) / 2, sum(errors) / sum(lengths))
```

@@options
- `0.02 0.25`
- `0.25 0.25`
+ `0.25 0.02`
- `0.5 0.02`
@@explain
The mean of the rates gives the tiny line the same weight. The rate over all characters is 2%.

@@quiz x8 type=scenario lesson=s14-m02-l02
Most errors in article numbers are 0/O and 8/B. The numbers have the form two letters, five digits. What's the cheapest improvement?

@@options
- Twice as much training data
- A general spelling correction
- A larger page
+ Permit only letters in places 1–2, and only digits in places 3–7
@@explain
The format decides between the look-alikes, without any training.

@@quiz x9 type=debug lesson=s14-m02-l02
A CER of 130% is reported. A colleague says that's impossible. What's right?

@@options
+ It's possible: with many inserted characters, there can be more edits than true characters
- The colleague is right, there's an error in the code
- CER is always stated in thousandths
- The texts were swapped
@@explain
Loops or invented text can exceed the length of the truth.

@@quiz x10 type=mc lesson=s14-m02-l02
Why does a CTC reader hardly ever invent whole sentences?

@@options
- It has fewer parameters
+ Each character must be supported by a stop above the picture; it doesn't continue its own text
- It only knows digits
- It's trained with fewer lines
@@explain
A decoder that generates token by token can continue fluently, even without a picture.

@@quiz x11 type=mc lesson=s14-m02-l03
What's the strongest sign of a loop in an output, without knowing the truth?

@@options
- Many commas
- A short text
+ It compresses extraordinarily well, and the same word groups repeat
- It contains tables
@@explain
Repetition is exactly what compression uses.

@@quiz x12 type=predict lesson=s14-m02-l03
```python
rows = [[("A", 2, 1), ("B", 1, 1)], [("C", 1, 1)]]        # (text, rowspan, colspan)
taken = {(0, 0), (1, 0)}                                  # fields covered by A
c = 0
while (1, c) in taken: c += 1
print(c)
```

@@options
- `0`
+ `1`
- `2`
- `None`
@@explain
A reaches into row 1. So C stands in column 1, below B.

@@quiz x13 type=scenario lesson=s14-m02-l03
A second, simple OCR has 4% character errors. Is it still useful as a check for a vision model with 0.5%?

@@options
- No, a check must be better than what it checks
- Only for colour pictures
- Only if both come from the same maker
+ Yes: it makes other mistakes, and unmasks invented words and changed numbers
@@explain
The harmless differences are always similar. An invented amount stands out.

@@quiz x14 type=debug lesson=s14-m02-l03
A vision model's Markdown ends in the middle of a table. The API reports `status = incomplete`. What's the correct reaction?

@@options
- Close the table and carry on
- Ask the model whether it's finished
+ Treat the page as failed: a higher limit or splitting the page, and check for a loop
- Delete the table
@@explain
A completed-looking table with missing rows would be worse than an error.

@@quiz x15 type=scenario lesson=s14-m02-l03
90,000 of 100,000 pages have a healthy text layer and simple layout. What do you do with them?

@@options
+ Use the text layer, and check a random sample
- Send all of them to the largest vision model
- Print and scan them
- Leave them out
@@explain
It contains the exact characters, and costs nearly nothing.

@@quiz x16 type=mc lesson=s14-m02-l03
How should the prompt treat unreadable places?

@@options
- "Fill in what's most likely"
- Say nothing about it
- "Leave out the whole page"
+ "Write [unreadable], never guess"
@@explain
A visible gap can be filled by a person. An invisible guess can't.

@@quiz x17 type=mc lesson=s14-m02-l04
Which of these is a measurable sign of confidence?

@@options
- The model writes "I'm very sure"
+ Two different readers deliver the same value
- The value is long
- The answer came quickly
@@explain
Agreement can be counted, and its hit rate can be determined on labelled data.

@@quiz x18 type=predict lesson=s14-m02-l04
```python
net, tax, total = "1,070.42", "214.08", "1,284.50"
c = lambda s: int(s.replace(",", "").replace(".", ""))
print(c(net) + c(tax) == c(total), 1070.42 + 214.08 == 1284.5)
```

@@options
- `True False`
- `False True`
+ `True True`
- `False False`
@@explain
Here both work. With decimals, however, such a comparison can fail by tiny rounding errors, so calculate in cents.

@@quiz x19 type=scenario lesson=s14-m02-l04
A permitted error rate of 1% is agreed. On 100 validated values above the limit, there were no errors. Do you accept the limit?

@@options
+ No: with 100 values, "below 1%" can't be proven yet; label more
- Yes, 0% is less than 1%
- Yes, but only on Mondays
- No, because 0 errors are suspicious
@@explain
Without errors, about 270 values are needed for it (with a one-sided 95% bound).

@@quiz x20 type=debug lesson=s14-m02-l04
All IBANs from one supplier fail the check digit. The crops look correct. What's a plausible cause?

@@options
- The check digit rule is wrong
- The supplier has no account
- The total is wrong
+ The font makes the reader confuse the same pair of characters every time
@@explain
A systematic error in one layout. A look at the confusions of this supplier shows it.

@@quiz x21 type=mc lesson=s14-m02-l04
What does "coverage" mean for automatic acceptance?

@@options
- The share of the page covered with ink
+ The share of values that are accepted without a person
- The number of document types
- The size of the crop
@@explain
It says how much work is saved; the error rate says at what risk.

@@exercise c1 level=challenge lesson=s14-m02-l02 title="Where in the line is each character?"
For the evidence, you want to know where each character is. Write `align(P, text)`: `P` is an array (T, characters) of probabilities, `blank = 0`, `text` a list of character numbers.

- Look for the **single** most likely way (a character number or blank per stop) that becomes `text` after cleaning. Calculate with logarithms; a probability of 0 is impossible (−∞).
- The way goes through the extended text `[0, t1, 0, t2, …, 0]`: starting at place 0 or 1, ending at the last or second to last place, per stop: stay, one further, or two further (only from character to character, and only if the two are different).
- If several ways are equally good: from the back, the higher final place is chosen, and at each step back "stay" goes before "one", and "one" before "two". (Differences below 1e-12 count as equal.)
- Return `{"spans": [(first stop, last stop) per character], "score": logarithm of the probability of the way, "weakest": number of the character with the lowest mean probability over its span (if equal, the first; None for an empty text)}`. If there's no possible way: `None`.

@@starter
import numpy as np

def align(P, text):
    pass
@@check
import numpy as np, itertools
g = np.random.default_rng(1); P = g.dirichlet(np.ones(3), 6)
def brute(t):
    best = (-1, None)
    for w in itertools.product(range(3), repeat=6):
        if [c for i, c in enumerate(w) if c and (i == 0 or w[i - 1] != c)] == t: best = max(best, (float(np.prod([P[i, c] for i, c in enumerate(w)])), w))
    return best
for t in ([1], [1, 2], [2, 2], [1, 2, 1], [1, 1, 2], []):
    p, w = brute(t); r = align(P, t); spans = []
    for i, c in enumerate(w):
        if c and (i == 0 or w[i - 1] != c): spans.append([i, i])
        elif c: spans[-1][1] = i
    assert np.isclose(r["score"], np.log(p)) and [list(s) for s in r["spans"]] == spans, (t, r, w)
    m = [P[a:b + 1, c].mean() for (a, b), c in zip(r["spans"], t)]; assert r["weakest"] == (int(np.argmin(m)) if m else None)
assert align(P, [1, 1, 1, 1]) is None and align(np.array([[0., 1.], [1., 0.]]), [1])["spans"] == [(0, 0)] and align(np.array([[1., 0.]]), [1]) is None
Q = g.dirichlet(np.ones(40) * .1, 400) + 1e-9; t = [int(c) for c in g.integers(1, 40, 60)]; r = align(Q, t); assert len(r["spans"]) == 60 and all(a[1] < b[0] or (a[1] + 1 == b[0]) for a, b in zip(r["spans"], r["spans"][1:])) and np.isfinite(r["score"])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s14-m02-l03 title="Three readers vote"
Write `vote(readings)`: from several readings of the same line, make one.

1. **Pivot:** the reading with the smallest sum of edit distances to all others (if equal, the first one).
2. Align every other reading with the pivot (edit distance; every operation costs 1). Trace back from the end; if several operations are optimal: first "match/replace", then "character of the pivot missing in the reading", then "additional character".
3. This gives each reading, for every pivot character, a vote: its character or `""` (missing). And for every gap (before the first character, …, after the last one), a vote: the string of additional characters there, or `""`.
4. The pivot votes for its own characters, and for `""` in all gaps.
5. In every place, the version with the most votes wins. If equal, the pivot's version wins, if it's among the best; otherwise the lexicographically smallest one.
6. Return `(text, agreement)`: agreement is the mean share of votes for the winner over all pivot characters (without gaps), rounded to 3 places; for an empty pivot 1.0.

@@starter
def vote(readings):
    pass
@@check
assert vote(["Total 1,284.50", "Tota1 1,284.50", "Total 1,234.50"]) == ("Total 1,284.50", round((12 + 2 * 2 / 3) / 14, 3)), vote(["Total 1,284.50", "Tota1 1,284.50", "Total 1,234.50"])
assert vote(["he11o", "hell0", "helo"]) == ("helo", 0.833) and vote(["abc"]) == ("abc", 1.0)
assert vote(["modem", "modern", "modern"]) == ("modern", round((4 + 2 * 2 / 3) / 6, 3)), vote(["modem", "modern", "modern"])
assert vote(["cat", "caat", "chaat"])[0] == "caat" and vote(["", "", "x"]) == ("", 1.0)
assert vote(["ab", "axxb", "axxb", "ab", "ab"])[0] == "ab" and vote(["ab", "axb", "ayb", "ab"])[0] == "ab"
assert vote(["ac", "abc", "abc", "zbc"])[0] == "abc" and vote(["b", "a"]) == ("b", 0.5)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s14-m02-l04 title="Which misreading explains the wrong sum?"
The lines of an invoice don't add up to the total. Often a single confused digit explains it. Write `explain(lines, total, swaps, most=2)`.

- `lines` is a list of amounts as strings (`"1,234.50"`; always two decimal places), `total` is also a string. `swaps` is a dict digit → string of digits with which it's often confused.
- Look for the **smallest number** of digits (0, 1, …, `most`) that must be replaced according to `swaps`, in the lines **and/or the total**, so that the sum is right. Every digit may be replaced at most once. The first digit of an amount may not become 0 unless it's directly in front of the decimal point.
- Return `{"changes": number, "solutions": [...]}`; each solution is a list of `(number of the amount, place in the string, new digit)`, sorted; the total has the number `len(lines)`. The solutions are sorted, too.
- If it doesn't work with `most` changes: `{"changes": None, "solutions": []}`.
- 40 lines with 2 changes must take under 3 seconds. Trying out all pairs and adding up everything again each time is too slow.

@@starter
def explain(lines, total, swaps, most=2):
    pass
@@check
import random, time
S = {"0": "8", "8": "03", "3": "8", "1": "7", "7": "1", "5": "6", "6": "5"}
assert explain(["10.00", "5.50"], "15.50", S) == {"changes": 0, "solutions": [[]]}
r = explain(["70.00", "5.50"], "15.50", S); assert r == {"changes": 1, "solutions": [[(0, 0, "1")], [(2, 0, "7")]]}, "the total can be wrong, too"
r = explain(["1,000.00", "20.00"], "1,820.00", S); assert r["changes"] == 1 and r["solutions"] == [[(0, 2, "8")], [(2, 2, "0")]], r
r = explain(["10.00", "10.00"], "80.00", S); assert r["solutions"] == [[(0, 0, "7")], [(1, 0, "7")]], r
assert explain(["9.00"], "4.00", S) == {"changes": None, "solutions": []} and explain(["8.00"], "0.00", S)["changes"] == 1
r = explain(["80.00"], "0.00", S); assert r["changes"] is None, "80.00 may not become 00.00"
r = explain(["15.00", "10.00"], "86.00", S); assert r["changes"] == 2 and len(r["solutions"]) == 4 and r["solutions"][0] == [(0, 0, "7"), (0, 1, "6")], r
def slow(L, T, m):
    import itertools; X = L + [T]; val = lambda s: int(s.replace(",", "").replace(".", "")); P = [(i, j, n) for i, s in enumerate(X) for j, c in enumerate(s) for n in S.get(c, "") if not (n == "0" and j == 0 and len(s) > 1 and s[1] != ".")]
    for k in range(m + 1):
        out = []
        for c in itertools.combinations(P, k):
            if len({(i, j) for i, j, _ in c}) < k: continue
            Y = [list(s) for s in X]
            for i, j, n in c: Y[i][j] = n
            v = [val("".join(y)) for y in Y]
            if sum(v[:-1]) == v[-1]: out.append(sorted(c))
        if out: return {"changes": k, "solutions": sorted(out)}
    return {"changes": None, "solutions": []}
g = random.Random(2)
for _ in range(25):
    L = [f"{g.randint(1, 999)}.{g.randint(0, 99):02}" for _ in range(3)]; c = sum(int(x.replace(".", "")) for x in L); T = f"{c / 100:,.2f}"; i = g.randrange(3); L[i] = "".join(g.choice(S.get(ch, ch)) if g.random() < .3 and j else ch for j, ch in enumerate(L[i])); assert explain(L, T, S) == slow(L, T, 2), (L, T)
L = [f"{g.randint(1, 99999):,}.{g.randint(0, 99):02}" for _ in range(40)]; t = time.time(); explain(L, "1,000,000.00", S); assert time.time() - t < 3
print("✓ Challenge 3 passed")
