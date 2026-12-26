@@meta
id: stage23-final
title: "Stage 23 Final Exam"

@@section intro
This exam covers the whole of Stage 23: portfolio, README and resume, coding while somebody watches, explaining and designing, ill systems and sums on a whiteboard, stories about failure, open source, articles, the search, offers and fraud.

- **Part A:** 40 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 170 minutes.

@@quiz f1 type=scenario lesson=s23-m01-l01
You have 14 repositories and want to show three. By what do you choose?

@@options
- By how much work each one was
- The three latest
+ By which skills they prove together, with evidence that a stranger can check
- By the number of lines
@@explain
The effort was yours. The visitor only sees what can be proved.

@@quiz f2 type=mc lesson=s23-m01-l01
A project was built by three people. How do you show it?

@@options
+ With the team, and precisely which part is yours
- As your own, everybody does that
- Not at all
- Without mentioning anybody
@@explain
The truthful version is also the stronger one: it survives the follow-up question.

@@quiz f3 type=debug lesson=s23-m01-l02
A README begins with twelve badges, the history of the project and a table of contents. What's missing on the first screen?

@@options
- A thirteenth badge
- The licence text
- The names of all libraries
+ What it does, for whom, how well, and a picture
@@explain
Whoever doesn't know this after twenty seconds doesn't scroll.

@@quiz f4 type=predict lesson=s23-m01-l02
```python
lines = ["Accuracy 91%", "Accuracy 91% on 240 questions", "Very accurate"]
print([any(c.isdigit() for c in l) and " on " in l for l in lines])
```

@@options
- `[True, True, False]`
+ `[False, True, False]`
- `[True, True, True]`
- `[False, False, False]`
@@explain
Only the second can be weighed up: a number and what it was measured on.

@@quiz f5 type=scenario lesson=s23-m01-l03
In your resume, it says "Improved search by 30%". The interviewer asks: "How do you know?" What should you have ready?

@@options
- A smile
- "That was the general impression"
+ Before and after, on how many questions, and the script
- The name of the library
@@explain
If you haven't got this, the number doesn't belong in the resume.

@@quiz f6 type=mc lesson=s23-m01-l03
Hidden white text with keywords for automatic filters is …

@@options
- a clever trick
- usual in this field
- necessary for large companies
+ deception that can come to light and costs trust
@@explain
What the text extraction reads, a human will also see at some point.

@@quiz f7 type=mc lesson=s23-m01-l04
"Must: 5 years of LLM experience, Kubernetes, PhD desirable, team player." What do you do first?

@@options
- Give up
- Copy all the words into your resume
+ Separate must, should and decoration, and look for the actual task behind it
- Ask for the salary
@@explain
Then you decide whether you can show the core.

@@quiz f8 type=predict lesson=s23-m01-l04
```python
need = {"python", "rag", "sql", "evaluation"}; show = {"python", "rag", "evaluation", "docker"}
print(len(need & show) / len(need), sorted(need - show))
```

@@options
+ `0.75 ['sql']`
- `1.0 []`
- `0.75 ['docker']`
- `0.5 ['docker', 'sql']`
@@explain
Three quarters of the core is a good reason to apply. SQL is the question you prepare for.

@@quiz f9 type=mc lesson=s23-m02-l01
A coding task has just been read out. What do you say first?

@@options
- "I know this one!"
- Nothing, you type
- "What's the fastest solution?"
+ The task in your own words, plus the question that would change the solution
@@explain
It takes one minute and prevents you from solving the wrong task for 25.

@@quiz f10 type=debug lesson=s23-m02-l01
After 25 of 30 minutes, nothing is running, but the design is elegant. What should have been different?

@@options
- Typing faster
+ First a simple solution that runs, then improve it
- Fewer questions
- A different language
@@explain
Something that runs can be discussed and improved. An elegant fragment can't.

@@quiz f11 type=mc lesson=s23-m02-l02
"The smallest number of steps from A to B in a network with equal steps" is …

@@options
- a sliding window
- a heap
+ breadth-first search
- binary search
@@explain
BFS reaches everything in rings. The first arrival is the shortest one.

@@quiz f12 type=predict lesson=s23-m02-l02
```python
xs, k, best, start, seen = [1, 2, 1, 3, 4], 0, 0, 0, {}
for i, x in enumerate(xs):
    if seen.get(x, -1) >= start: start = seen[x] + 1
    seen[x] = i; best = max(best, i - start + 1)
print(best)
```

@@options
- `3`
- `5`
- `2`
+ `4`
@@explain
Longest section without a repetition: 2, 1, 3, 4.

@@quiz f13 type=scenario lesson=s23-m02-l03
You write retries for model calls. Which follow-up question will certainly come?

@@options
+ "What if the first call had an effect, but the answer got lost?"
- "Which colour does the log have?"
- "Why Python?"
- "How long is the function's name?"
@@explain
Without a key for "I've already done this", an appointment is booked twice.

@@quiz f14 type=predict lesson=s23-m02-l03
```python
data = "مكتبة".encode()
print(len(data), data[:3].decode("utf-8", errors="ignore"))
```

@@options
- `5 مكت`
+ `10 م`
- `10 مكت`
- `5 م`
@@explain
Each of these letters has two bytes. After three bytes, the second letter is cut in half. A stream does this all the time.

@@quiz f15 type=mc lesson=s23-m02-l04
Which question do you ask before every SQL query?

@@options
- "Which database is it?"
- "Do I need an index?"
+ "One row per what, before and after the join?"
- "Can I use SELECT *?"
@@explain
Most wrong sums come from a join that multiplies rows.

@@quiz f16 type=predict lesson=s23-m02-l04
```python
import sqlite3
c = sqlite3.connect(":memory:")
c.execute("CREATE TABLE t(x)"); c.executemany("INSERT INTO t VALUES (?)", [(1,), (None,), (3,)])
print(c.execute("SELECT COUNT(*), COUNT(x), AVG(x) FROM t").fetchone())
```

@@options
- `(3, 3, 1.33)`
- `(2, 2, 2.0)`
- `(3, 2, 1.33)`
+ `(3, 2, 2.0)`
@@explain
`COUNT(x)` and `AVG(x)` leave out `NULL`, `COUNT(*)` doesn't.

@@quiz f17 type=debug lesson=s23-m02-l05
Code by a model passes all three supplied tests. What do you do before you approve it?

@@options
+ Test edges: empty, one element, duplicates, wrong order, and compare with a slow, simple version
- Approve it
- Rewrite it in your style
- Ask the model whether it's correct
@@explain
The three tests were known to it. Yours aren't.

@@quiz f18 type=mc lesson=s23-m03-l01
Which order is best for "Explain regularisation"?

@@options
- History, formula, variants
- Formula, proof, answer
+ Answer, reason, example of your own, limit
- Example, joke, answer
@@explain
After one sentence, the listener has something. Everything else is depth on request.

@@quiz f19 type=predict lesson=s23-m03-l01
```python
sick, hit, false = 0.01, 0.9, 0.09
print(round(sick * hit / (sick * hit + (1 - sick) * false), 2))
```

@@options
- `0.9`
+ `0.09`
- `0.91`
- `0.5`
@@explain
With a rare event, most alarms are false, even with a good test.

@@quiz f20 type=scenario lesson=s23-m03-l02
"With temperature 0, the model always gives the same answer, right?" Your answer?

@@options
- "Yes, always"
- "No, it's completely random"
- "That depends on the prompt"
+ "Usually nearly the same; batches, hardware and new versions can still cause differences, so I'd measure it"
@@explain
Correct the half-truth kindly, with a reason and a consequence.

@@quiz f21 type=mc lesson=s23-m03-l02
Prices change weekly, and the assistant is to quote them. What do you suggest?

@@options
- Fine-tuning every week
+ Look them up at the time of the question, with the source
- A higher temperature
- A larger model
@@explain
Changing facts belong in a source, not in weights.

@@quiz f22 type=scenario lesson=s23-m03-l03
"Design an assistant for a hospital." Which sentence is the best start?

@@options
- "I'd take a vector database and an agent"
- "How much budget is there for GPUs?"
+ "Who uses it for what, how many at the peak, and what mustn't happen under any circumstances?"
- "Shall I draw the diagram?"
@@explain
Three questions that decide the design, especially the last one.

@@quiz f23 type=mc lesson=s23-m03-l03
Where should you show depth in 45 minutes?

@@options
- Everywhere equally
- Nowhere, it's only an overview
- In the choice of the cloud provider
+ In one place: where the greatest risk or the bottleneck lies
@@explain
First the whole path, then one deep hole.

@@quiz f24 type=scenario lesson=s23-m03-l04
Halfway through: "The data mustn't leave the building any more." What do you say first?

@@options
+ "That concerns the model, embeddings and logs. Interface, chunks and evaluation stay. I'll go through the three"
- "Then we have to start from scratch"
- "No problem"
- "That isn't possible"
@@explain
What it affects, what stays, and only then the change with its price.

@@quiz f25 type=debug lesson=s23-m04-l01
Search quality is 88% in English and 61% in Arabic, with the same documents. Which first check is the cheapest?

@@options
- Train a new embedding model
+ Compare five missed questions letter by letter with the passage that should have been found
- Exchange the language model
- Translate all documents
@@explain
Hamzas, ة/ه, diacritics and attached words are visible in five minutes.

@@quiz f26 type=predict lesson=s23-m04-l01
```python
wrong = {"index": 3, "search": 14, "cut": 6, "answer": 2}
right, total = 75, 100
worst = max(wrong, key=wrong.get)
print(worst, (right + wrong[worst]) / total)
```

@@options
- `search 0.75`
- `answer 0.77`
+ `search 0.89`
- `search 1.0`
@@explain
Even perfect search brings at most 89%. That's the ceiling of this repair.

@@quiz f27 type=mc lesson=s23-m04-l02
An agent reports: "I've cancelled the order." How do you check this?

@@options
- Ask it again
- Read the answer carefully
- Lower the temperature
+ Look in the record for a successful call of the tool for cancelling
@@explain
The report is text. The call is the act.

@@quiz f28 type=scenario lesson=s23-m04-l02
Three known steps, always the same order. A colleague wants an agent. What do you suggest?

@@options
+ A fixed chain, and a figure at which an agent would be reconsidered
- Two agents
- An agent with a very good prompt
- No automation
@@explain
Freedom that nobody needs costs money, time and tests.

@@quiz f29 type=predict lesson=s23-m04-l03
```python
params, bits, bandwidth = 24, 8, 1200
gb = params * bits / 8
print(gb, bandwidth / gb)
```

@@options
- `192.0 6.25`
+ `24.0 50.0`
- `3.0 400.0`
- `24.0 28800.0`
@@explain
24 GB of weights, and at most 50 tokens per second for one conversation.

@@quiz f30 type=mc lesson=s23-m04-l03
"5,000 employees use it." What do you need to derive the number of GPUs?

@@options
- Nothing else
- The name of the company
+ Share, questions per day, peak factor and tokens per answer
- The number of offices
@@explain
Users become requests at the peak, these become tokens per second, and only these become cards.

@@quiz f31 type=debug lesson=s23-m04-l04
The team has introduced speculative decoding. The complaint "Nothing happens for four seconds" remains. Why?

@@options
- It was configured wrongly
- The model is too small
- The users are impatient
+ It speeds up the writing; the four seconds are queue and prefill
@@explain
Measure first where the time goes, then choose the measure.

@@quiz f32 type=mc lesson=s23-m04-l04
Which measure usually costs the least and is most often forgotten?

@@options
+ Shorter prompts and shorter answers
- More GPUs
- A model of your own
- A different programming language
@@explain
What isn't calculated takes no time and costs nothing.

@@quiz f33 type=scenario lesson=s23-m04-l05
In an interview, you're telling of a public case. Which ending is the strongest?

@@options
- "How could they!"
- "That's all I know"
+ "In my project, I've changed the following as a result: …"
- "It'd never happen to me"
@@explain
Case, lesson, consequence. The third part is what distinguishes you.

@@quiz f34 type=mc lesson=s23-m04-l06
In a disagreement, you were wrong. Is this suitable as a story?

@@options
- No, never show weakness
+ Yes, if it says how it was decided and what you do differently today
- Only if the other person was impolite
- Only with friends
@@explain
Being able to be wrong without bitterness is exactly what's being looked for.

@@quiz f35 type=scenario lesson=s23-m05-l01
You find a bug in a tool. What's most useful for the project?

@@options
- "Doesn't work"
- A large pull request without a comment
- A post about it
+ A minimal example that anybody can run, with versions, expected and actual behaviour
@@explain
What can be reproduced is half repaired.

@@quiz f36 type=mc lesson=s23-m05-l02
What does the project's rule "Disclose AI help" demand of you?

@@options
+ To say openly what the help consisted of, and to be able to defend every line
- Not to use any tool
- To name the model as the author
- Nothing, nobody checks it
@@explain
Responsibility stays with a human, and that's you.

@@quiz f37 type=mc lesson=s23-m05-l03
Where does the most important finding of an article stand?

@@options
- At the end, for suspense
- In the middle
+ In the first two sentences
- In the comments
@@explain
Many people read no further. They should have it nevertheless.

@@quiz f38 type=debug lesson=s23-m05-l04
Somebody posted daily for two weeks and then stopped for good. What was the actual mistake?

@@options
- The subject
+ A plan that didn't take bad weeks into account
- The language
- Too few pictures
@@explain
Small and regular beats large and brief.

@@quiz f39 type=predict lesson=s23-m05-l05
```python
funnel = {"applied": 30, "answer": 10, "technical": 8, "offer": 0}
v = list(funnel.items())
loss = {f"{a}->{b}": 1 - m / n for (a, n), (b, m) in zip(v, v[1:])}
print(max(loss, key=loss.get))
```

@@options
- `applied->answer`
- `answer->technical`
- `offer->applied`
+ `technical->offer`
@@explain
That's where practice is worthwhile. Rewriting the resume wouldn't change anything there.

@@quiz f40 type=scenario lesson=s23-m05-l06
A "recruiter" sends a repository by messenger, to be installed within an hour on your own computer. You …

@@options
- hurry
- install it, but don't start it
+ verify the company by your own route, and otherwise open it at most in a disposable environment
- ask for two hours
@@explain
Installation already executes code, and the hurry is meant to prevent you from thinking.

@@exercise c1 level=challenge lesson=s23-m01-l04 title="The tailored first third"
`lines`: list of dicts `{"id", "skills" (set), "evidence" (bool), "words" (int)}`. `advert`: dict skill → weight.

- `same(skill)` → unified form: lower case, stripped, and via `ALIASES` (dict in the starter) to the main term.
- `cover(lines, advert)` → sum of the weights of the skills covered (each once), only by lines **with** evidence. Skills are compared in their unified form.
- `pick(lines, advert, words)` → list of the IDs (sorted) of the selection of lines with evidence that has the highest `cover` with at most `words` words in total. Tie: fewer words, then fewer lines, then the alphabetically smaller list. At most 12 lines with evidence occur.
- `gaps(lines, advert)` → list `(skill, state)` of the skills not covered, by weight in descending order, then alphabetical (in unified form): `"claimed only"` if it occurs only in lines without evidence, otherwise `"missing"`.
- `added(base, version)` → sorted list of the unified skills which occur in the tailored version, but not in the basic one (both lists of lines). It should be empty.
@@starter
ALIASES = {"retrieval-augmented generation": "rag", "postgres": "sql", "postgresql": "sql", "evals": "evaluation", "تقييم": "evaluation", "بايثون": "python"}

def same(skill):
    pass

def cover(lines, advert):
    pass

def pick(lines, advert, words):
    pass

def gaps(lines, advert):
    pass

def added(base, version):
    pass
@@check
l = lambda i, skills, words, ev=True: {"id": i, "skills": set(skills), "evidence": ev, "words": words}
L = [l("a", ["Python", "RAG"], 20), l("b", ["evals"], 15), l("c", ["Python", "Postgres", "Evaluation"], 30), l("d", ["Kubernetes"], 10, False), l("e", ["retrieval-augmented generation "], 8), l("f", ["docker"], 5)]
A = {"python": 3, "RAG": 3, "SQL": 2, "تقييم": 2, "kubernetes": 1, "java": 1}
assert same(" Evals ") == "evaluation" and same("بايثون") == "python" and same("Rust") == "rust"
assert cover(L, A) == 10 and cover([L[3]], A) == 0 and cover([], A) == 0
assert pick(L, A, 40) == ["c", "e"] and pick(L, A, 35) == ["a", "b"] and pick(L, A, 25) == ["a"] and pick(L, A, 7) == [] and pick(L, A, 500) == ["c", "e"], [pick(L, A, n) for n in (40, 35, 25, 7, 500)]
assert gaps(L, A) == [("java", "missing"), ("kubernetes", "claimed only")] and gaps([], {"b": 1, "a": 1, "c": 2}) == [("c", "missing"), ("a", "missing"), ("b", "missing")]
assert added(L[:2], [l("x", ["rag", "EVALUATION", "Go"], 1)]) == ["go"] and added(L, L) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m02-l03 title="A stream that stops in time"
Text arrives as bytes, cut anywhere, even in the middle of an Arabic letter. Write a class `Stream(stops, limit)`: `stops`: list of stop words (not empty), `limit`: maximum number of characters passed on in total.

- `feed(data)` → the text that can **safely** be passed on now. Incomplete UTF-8 characters are held back until they're complete. If the end of the text might be the beginning of a stop word, exactly this part (the longest such ending) is held back.
- As soon as a stop word is complete (the earliest in the text; in a tie, the longest), only the text before it is passed on, `reason` becomes `"stop"`, and everything after that gives `""`.
- If the limit is reached, the text is cut off there, and `reason` becomes `"limit"`. If the stop word begins at or before the limit in the same call, `"stop"` applies.
- `close()` → the rest held back (incomplete bytes are dropped), subject to the limit; `reason` becomes `"end"` if it wasn't set before. A second `close()` gives `""`.
- `reason`: `None`, `"stop"`, `"limit"` or `"end"`.
@@starter
class Stream:
    def __init__(self, stops, limit):
        pass
@@check
import random
def run(text, stops, limit, cuts):
    s, data, out, last = Stream(stops, limit), text.encode(), [], 0
    for c in [*sorted(cuts), len(data)]:
        out.append(s.feed(data[last:c])); last = c
    out.append(s.close()); return "".join(out), s.reason
s = Stream(["END"], 100); assert (s.feed("م".encode()[:1]), s.feed("م".encode()[1:]), s.reason) == ("", "م", None)
assert s.feed(b"aE") == "a" and s.feed(b"NE") == "EN" and s.feed(b"ND!") == "" and s.reason == "stop" and s.feed(b"more") == "" and s.close() == "" and s.reason == "stop"
s = Stream(["</s>"], 5); assert s.feed(b"abc<") == "abc" and s.feed(b"defg") == "<d" and s.reason == "limit" and s.feed(b"x") == ""
s = Stream(["##"], 9); assert s.feed(b"a#") == "a" and s.close() == "#" and s.reason == "end" and s.close() == ""
s = Stream(["x"], 3); assert s.feed(b"abcx") == "abc" and s.reason == "stop"
s = Stream(["نهاية"], 50); assert s.feed("تم. نها".encode() + "ي".encode()[:1]) == "تم. " and s.close() == "نها" and s.reason == "end"
rng = random.Random(5); T = "أهلًا بك في المكتبة. <<END>> سر"
want = "أهلًا بك في المكتبة. "
for _ in range(300):
    cuts = [rng.randrange(len(T.encode()) + 1) for _ in range(rng.randrange(12))]
    assert run(T, ["<<END>>", "<|x|>"], 99, cuts) == (want, "stop"), cuts
    assert run(T, ["zz"], 6, cuts) == (T[:6], "limit") and run(T, ["zz"], 999, cuts) == (T, "end")
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m03-l04 title="Halfway, everything changes"
A design consists of parts, each with options. `options`: dict part → dict option → `{"ms", "cents", "points", "inside" (bool)}`. `design`: dict part → chosen option. `rules`: dict with any of the keys `"ms"` (at most, sum), `"cents"` (at most, sum), `"points"` (at least, sum), `"inside"` (`True`: every part has to run inside the building).

- `total(options, design)` → dict `{"ms", "cents", "points", "inside"}` (sums; `inside`: all of them).
- `broken(options, design, rules)` → sorted list of the names of the broken rules (tolerance `1e-9`).
- `change(options, design, rules)` → the new design that keeps all the rules and deviates in as **few** parts as possible from the old one; tie: fewer cents, then fewer ms, then the options alphabetically in the order of the parts in `design`. `None` if there's none.
- `price(options, design, rules, extra)` → what a new requirement costs: `change` with `rules` compared with `change` with `rules` **and** `extra` (dict; overwrites equal keys), both starting from `design`: `{"parts": number of the parts that differ between the two results, "cents": difference, "ms": difference}`, or `None` if one of them doesn't exist. Differences rounded to 4 decimals.
- `tightest(options, design, rules, key)` → the smallest value for `key` (`"ms"` or `"cents"`) which is still achievable if the **other** rules apply; `None` if they can't be kept.
@@starter
def total(options, design):
    pass

def broken(options, design, rules):
    pass

def change(options, design, rules):
    pass

def price(options, design, rules, extra):
    pass

def tightest(options, design, rules, key):
    pass
@@check
o = lambda ms, cents, points, inside=True: {"ms": ms, "cents": cents, "points": points, "inside": inside}
O = {"model": {"large": o(2000, 2.0, 50, False), "small": o(700, .4, 42, False), "own": o(1200, 1.1, 45)}, "search": {"words": o(20, .01, 15), "both": o(80, .05, 22), "cloud": o(60, .04, 22, False)}, "rerank": {"none": o(0, 0, 0), "model": o(250, .1, 8)}}
D = {"model": "large", "search": "cloud", "rerank": "none"}
assert total(O, D) == {"ms": 2060, "cents": 2.04, "points": 72, "inside": False}
assert broken(O, D, {"ms": 2000, "cents": 3, "points": 75, "inside": True}) == ["inside", "ms", "points"] and broken(O, D, {"ms": 2060, "cents": 2.04, "points": 72, "inside": False}) == [] and broken(O, D, {}) == []
assert change(O, D, {"ms": 2100}) == D and change(O, D, {"ms": 1500}) == {**D, "model": "small"} and change(O, D, {"ms": 1500, "points": 66}) == {**D, "model": "own"}
assert change(O, D, {"inside": True, "points": 70}) == {"model": "own", "search": "both", "rerank": "model"} and change(O, D, {"inside": True}) == {"model": "own", "search": "words", "rerank": "none"} and change(O, D, {"points": 99}) is None
assert price(O, D, {"ms": 2100}, {"inside": True}) == {"parts": 2, "cents": -.93, "ms": -840} and price(O, D, {"points": 65}, {"ms": 10}) is None, price(O, D, {"ms": 2100}, {"inside": True})
assert price(O, D, {"ms": 1500}, {"points": 72}) == {"parts": 1, "cents": .1, "ms": 250}
assert tightest(O, D, {"points": 72, "ms": 1}, "ms") == 1010 and tightest(O, D, {"inside": True}, "cents") == 1.11 and tightest(O, D, {"points": 100}, "ms") is None
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s23-m04-l06 title="Eight rounds, analysed honestly"
`rounds`: list of dicts `{"day", "kind", "seconds", "scores": dict criterion → points}` (all with the same criteria), in chronological order.

- `weakest(rounds)` → criterion with the lowest mean; tie: alphabetical.
- `chance(before, after)` → exact one-sided permutation test: the share of **all** divisions of the points into two groups of the same sizes in which the mean of the second group is at least as large as in reality (tolerance `1e-9`); 4 decimals. `None` if a group is empty.
- `progress(rounds, criterion, split)` → `(difference of the means after − before, chance)`; `split`: number of rounds in the first part; difference with 2 decimals.
- `agree(a, b)` → two people score the same criteria (dicts with the same keys): `(mean absolute deviation, mean of b − a)`, 2 decimals each.
- `story(parts)` → `parts`: dict `{"situation", "task", "action", "result", "change"}` → seconds (missing ones: 0). List of remarks in this order: `"no change"` if the change is 0; `"too long"` above 210 in total; `"front-heavy"` if situation + task are more than 40%.
- `next_step(rounds, split, alpha=0.1)` → dict: `"practise"`: the weakest criterion **of the second part**; `"proven"`: sorted list of the criteria with `chance` < alpha and a positive difference; `"unclear"`: sorted list of the others with a positive difference; `"worse"`: sorted list of those with a negative one.
@@starter
def weakest(rounds):
    pass

def chance(before, after):
    pass

def progress(rounds, criterion, split):
    pass

def agree(a, b):
    pass

def story(parts):
    pass

def next_step(rounds, split, alpha=0.1):
    pass
@@check
r = lambda d, clear, depth, time, calm: {"day": d, "kind": "code", "seconds": 1800, "scores": {"clear": clear, "depth": depth, "time": time, "calm": calm}}
R = [r(1, 2, 3, 2, 4), r(4, 2, 3, 3, 3), r(8, 1, 2, 2, 4), r(11, 2, 4, 3, 4), r(15, 4, 3, 2, 3), r(18, 4, 4, 3, 4), r(22, 5, 3, 3, 3), r(26, 4, 3, 3, 4)]
assert weakest(R) == "time" and weakest(R[:4]) == "clear" and weakest([r(1, 2, 2, 5, 5)]) == "clear"
assert chance([1, 2], [3, 4]) == .1667 and chance([1, 1], [1, 1]) == 1.0 and chance([], [1]) is None and chance([3, 4], [1, 2]) == 1.0
assert progress(R, "clear", 4) == (2.5, .0143) and progress(R, "calm", 4)[0] == -.25 and progress(R, "time", 4) == (.25, .5), (progress(R, "clear", 4), progress(R, "time", 4))
assert agree({"x": 3, "y": 4}, {"x": 5, "y": 3}) == (1.5, .5)
assert story({"situation": 90, "task": 20, "action": 60, "result": 50}) == ["no change", "too long", "front-heavy"] and story({"situation": 20, "task": 15, "action": 70, "result": 25, "change": 50}) == []
assert next_step(R, 4) == {"practise": "time", "proven": ["clear"], "unclear": ["depth", "time"], "worse": ["calm"]}, next_step(R, 4)
print("✓ Challenge 4 passed")
