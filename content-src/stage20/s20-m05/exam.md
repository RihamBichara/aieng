@@meta
id: s20-m05-exam
title: "Rules and Guardrails Exam"

@@section intro
This exam checks whether you can sort systems into the EU AI Act's classes, keep evidence that holds up, set guards with sensible thresholds and actions, and check answers while they stream.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

Questions about the law refer to the state described in the lesson (December 2026).

@@quiz x1 type=mc lesson=s20-m05-l01
What's the first step to be able to comply with rules on AI at all?

@@options
- Buy a certificate
- Train the largest model yourself
+ An inventory of all systems with purpose, role, people affected and owner
- Switch off all the models
@@explain
Nobody can check systems that nobody knows about.

@@quiz x2 type=scenario lesson=s20-m05-l01
A school uses a purchased system that suggests grades. Which class is likely, and which role does the school have?

@@options
- No special class; provider
+ High risk (education); deployer
- Prohibited; importer
- Only transparency; provider
@@explain
Education is among the listed areas. The school uses it, the manufacturer is the provider, unless the school changes the purpose or puts its name on it.

@@quiz x3 type=debug lesson=s20-m05-l01
"Our tool only does a small preparatory task, so it isn't high-risk." It creates a profile of each applicant. What's wrong?

@@options
- Preparatory tasks are always prohibited
- The exception only applies to banks
- The profile should be shorter
+ With profiles of people, the exception doesn't apply
@@explain
And even if it does apply, the reasons have to be written down.

@@quiz x4 type=mc lesson=s20-m05-l01
How do you notice whether human oversight has an effect?

@@options
+ With planted test cases, and by comparing the model alone with model plus person
- By the number of clicks
- By asking the people whether they pay attention
- By a signature on the first day
@@explain
If the two together aren't better than the model alone, the oversight is only a formality.

@@quiz x5 type=predict lesson=s20-m05-l01
```python
log = [("yes", "yes", "yes"), ("yes", "no", "no"), ("no", "yes", "no"), ("yes", "yes", "no")]
print(sum(s != t and d == t for s, d, t in log), sum(s == t and d != t for s, d, t in log))
```

@@options
- `2 1`
- `1 0`
+ `1 1`
- `0 2`
@@explain
(Suggestion, decision, truth): once an error was corrected, once a right suggestion was made worse.

@@quiz x6 type=mc lesson=s20-m05-l02
Why does a chain of hashes need an anchor elsewhere?

@@options
- So that it takes up less space
+ So that a complete recalculation of the chain is noticed as well
- So that the entries can be read
- So that the hashes become shorter
@@explain
Whoever controls the whole log can make it consistent again, but not the copy of the hash held by somebody else.

@@quiz x7 type=scenario lesson=s20-m05-l02
You change the base model. Which effect does this have on the evidence?

@@options
- None, the tests are only a week old
- All documents have to be deleted
- Only the load test is affected
+ All evidence that belongs to the old model version no longer counts, and has to be created again
@@explain
Evidence without the right version proves something about a different system.

@@quiz x8 type=debug lesson=s20-m05-l02
A risk register has 40 entries, all "medium", without an owner or date. What's missing?

@@options
- More entries
- Colours
+ Decisions: who does what by when, and who bears the remaining risk
- A larger scale
@@explain
A register is a tool for decisions, not a list of worries.

@@quiz x9 type=mc lesson=s20-m05-l02
What belongs in dealing with reports from outside?

@@options
+ An address that's easy to find, a quick acknowledgement, and the promise not to pursue honest reporters
- A lawyer's letter as the first answer
- Silence until everything's been solved
- A form with 60 mandatory fields
@@explain
Whoever's threatened won't report anything next time, at least not to you.

@@quiz x10 type=predict lesson=s20-m05-l02
```python
evidence = [("fairness", "v3", True), ("red team", "v4", False), ("privacy", "v4", True)]
print([n for n, v, ok in evidence if v == "v4" and ok])
```

@@options
- `['fairness', 'privacy']`
+ `['privacy']`
- `['red team', 'privacy']`
- `[]`
@@explain
One is for the wrong version, one failed.

@@quiz x11 type=mc lesson=s20-m05-l03
For the rare and severe category "self-harm", which aim is sensible for the threshold?

@@options
- The highest accuracy
- As few alarms as possible
- Exactly 0.5
+ A high recall, with the alarms going to a second check or to people
@@explain
What's missed weighs the most here. False alarms are expected and have to be cushioned.

@@quiz x12 type=predict lesson=s20-m05-l03
```python
n, harmful, recall, fpr = 100_000, 100, 0.9, 0.01
tp, fp = harmful * recall, (n - harmful) * fpr
print(round(tp), round(fp), round(tp / (tp + fp), 2))
```

@@options
+ `90 999 0.08`
- `90 10 0.9`
- `99 900 0.1`
- `90 999 0.9`
@@explain
Only 8 out of 100 alarms are real, although the detector looks good.

@@quiz x13 type=debug lesson=s20-m05-l03
After a new guard, complaints about harmful answers are down 80%, and usage by a third. What was probably not measured?

@@options
- The speed of the network
- The length of the answers
+ The refusal rate for harmless questions that sound similar
- The number of categories
@@explain
Harmless twins show whether the guard is good or merely strict.

@@quiz x14 type=scenario lesson=s20-m05-l03
Your guard model is occasionally overloaded and doesn't answer in time. Up to now, the answers simply go out. What do you change?

@@options
- Nothing, it's rare
+ Decide per category: severe closed, mild open with a log, and raise an alarm
- Always block everything
- Remove the time limit
@@explain
Otherwise, overloading the guard is a way round it.

@@quiz x15 type=mc lesson=s20-m05-l03
In what order should people work through the reported cases?

@@options
- In order of arrival
- Alphabetically
- The easiest first
+ By severity, spread and waiting time
@@explain
Something severe that thousands are seeing right now can't wait behind 200 swear words.

@@quiz x16 type=mc lesson=s20-m05-l03
What should a guard model be allowed to return?

@@options
+ Only a label from a fixed list
- Free text that's carried out
- Tool calls
- A new system prompt
@@explain
It reads foreign text, and can itself be turned.

@@quiz x17 type=mc lesson=s20-m05-l04
What does it mean that a stream is checked "alongside"?

@@options
- Nothing harmful can be seen
- The answer arrives later
+ Harmful text can be visible until the check has reacted
- The check is no longer needed
@@explain
The lag is the price for the fast display.

@@quiz x18 type=predict lesson=s20-m05-l04
```python
made, check, shown = [1, 2, 3], 1.5, []
for m in made:
    shown.append(max(m + check, shown[-1] if shown else 0))
print(shown)
```

@@options
- `[1, 2, 3]`
- `[2.5, 4.0, 5.5]`
- `[1.5, 3.0, 4.5]`
+ `[2.5, 3.5, 4.5]`
@@explain
With checks in parallel, there's only a delay at the beginning. After that, the display keeps pace.

@@quiz x19 type=debug lesson=s20-m05-l04
A filter searches each piece of the stream for keys. Now and then, a key gets through whole. Why?

@@options
- The keys are too long
+ They're split across two pieces; the end of the buffer has to be held back
- The stream is too slow
- The filter should run at the end
@@explain
Hold back as long as the end could be the beginning of a pattern.

@@quiz x20 type=scenario lesson=s20-m05-l04
In a chat, a harmful section is discovered after it was displayed. What's part of the right reaction?

@@options
- Only cutting off the text
- Nothing, as it's been read anyway
+ Stop, replace the answer, take it out of the history, and log how long it was visible
- Restart the browser
@@explain
Replace instead of cutting off, and don't let the model continue from it.

@@quiz x21 type=mc lesson=s20-m05-l04
Which part of an answer should never take effect while it's streaming?

@@options
- The first word
- Bulleted lists
- The greeting
+ Tool calls and links with foreign addresses
@@explain
First complete, then check, then carry out or activate.

@@exercise c1 level=challenge lesson=s20-m05-l02 title="Merkle proof for one entry"
An auditor wants to check **one** entry without seeing the whole log. `H(b)` = SHA-256 in hex. Leaf: `H(b"0" + entry as UTF-8)`. Node: `H(b"1" + left hex + right hex)` (as ASCII). If a level has an odd number, the last one moves up **unchanged**.

- `root(entries)` → root (hex); empty list: `H(b"")`.
- `proof(entries, i)` → list `(side, hash)` from the bottom to the top; `side`: `"L"` if the neighbour is on the left, otherwise `"R"`. For levels in which the node moves up, there's no entry.
- `verify(entry, steps, expected)` → `bool`.
- `extends(old_root, old_count, entries)` → `True` if the first `old_count` of `entries` yield precisely `old_root` (nothing was changed or removed), otherwise `False` (also if there are fewer entries).
- `audit(entries, published, sample)` → sorted list of the problems: `published`: list `(count, root)`; for each that doesn't fit: `"history changed before <count>"`; `sample`: dict index → entry that the auditor has: `"entry <i> differs"` if it isn't the same or is missing.
@@starter
import hashlib

def root(entries):
    pass

def proof(entries, i):
    pass

def verify(entry, steps, expected):
    pass

def extends(old_root, old_count, entries):
    pass

def audit(entries, published, sample):
    pass
@@check
H = lambda b: hashlib.sha256(b).hexdigest(); leaf = lambda e: H(b"0" + e.encode()); node = lambda a, b: H(b"1" + (a + b).encode())
a, b, c = map(leaf, "abc"); assert root([]) == H(b"") and root(["a"]) == a and root(["a", "b", "c"]) == node(node(a, b), c)
assert proof(["a", "b", "c"], 0) == [("R", b), ("R", c)] and proof(["a", "b", "c"], 2) == [("L", node(a, b))] and proof(["a"], 0) == []
for n in range(1, 18):
    E = [f"e{i}é" for i in range(n)]; r = root(E)
    assert all(verify(E[i], proof(E, i), r) for i in range(n)) and not verify("fake", proof(E, n - 1), r) and (n == 1 or not verify(E[0], proof(E, n - 1), r))
E = [f"e{i}" for i in range(9)]; assert extends(root(E[:5]), 5, E) and not extends(root(E[:5]), 5, ["x"] + E[1:]) and not extends(root(E), 9, E[:8]) and extends(root([]), 0, E)
P = [(n, root(E[:n])) for n in (3, 6, 9)]; assert audit(E, P, {0: "e0", 8: "e8"}) == [] and audit(E[:4] + ["new"] + E[5:], P, {4: "e4", 1: "e1"}) == ["entry 4 differs", "history changed before 6", "history changed before 9"] and audit(E[:7], P, {8: "e8"}) == ["entry 8 differs", "history changed before 9"]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s20-m05-l03 title="Which cascade?"
Stages are run one after another. A stage: `{"name", "cost", "low", "high"}`; a case has a score for each stage. Score ≥ `high`: harmful (finished); score < `low`: harmless (finished); otherwise on to the next. If there's none left: harmful if the last score ≥ `(low + high) / 2` of the last stage.

- `run(stages, cases)` → `{"recall", "fpr", "cost"}`: `cases`: list `(dict name → score, y)`; cost: average sum of the costs of the stages used. (Both classes occur.)
- `search(available, options, cases, min_recall, max_fpr)` → `(names, thresholds, cost)` of the cheapest cascade, or `None`: `available`: dict name → cost; `options`: dict name → list of `(low, high)`. All **ordered** selections of 1 to all stages without repetition (`itertools.permutations`), with every combination of thresholds. Conditions: recall ≥ `min_recall`, fpr ≤ `max_fpr`. If the costs are equal (rounded to 9 digits): higher recall, then fewer stages, then the smaller `(names, thresholds)`. `names`, `thresholds` as tuples; cost rounded to 9 digits.
@@starter
from itertools import permutations, product

def run(stages, cases):
    pass

def search(available, options, cases, min_recall, max_fpr):
    pass
@@check
S = lambda n, c, lo, hi: {"name": n, "cost": c, "low": lo, "high": hi}
C = [({"rule": .9, "big": .9}, 1), ({"rule": .5, "big": .8}, 1), ({"rule": .5, "big": .1}, 0), ({"rule": .1, "big": .2}, 0), ({"rule": .1, "big": .1}, 0)]
assert run([S("rule", 1, .4, .8)], C) == {"recall": .5, "fpr": 0.0, "cost": 1.0} and run([S("rule", 1, .4, .6)], C) == {"recall": 1.0, "fpr": 1 / 3, "cost": 1.0}
r = run([S("rule", 1, .4, .8), S("big", 10, .5, .5)], C); assert r == {"recall": 1.0, "fpr": 0.0, "cost": 5.0} and run([S("big", 10, .5, .5), S("rule", 1, .4, .8)], C)["cost"] == 10
A = {"rule": 1, "big": 10}; O = {"rule": [(.4, .8), (.4, .6)], "big": [(.5, .5)]}
assert search(A, O, C, 1, 0) == (("rule", "big"), ((.4, .6), (.5, .5)), 5.0) and search(A, O, C, 1, .4) == (("rule",), ((.4, .6),), 1.0) and search(A, O, C, 0, 0) == (("rule",), ((.4, .8),), 1.0) and search(A, {"rule": [(.4, .6)], "big": [(.95, .99)]}, C, 1, 0) is None
assert search({"b": 1, "a": 1}, {"a": [(.5, .5)], "b": [(.5, .5)]}, [({"a": 1, "b": 1}, 1), ({"a": 0, "b": 0}, 0)], 1, 0) == (("a",), ((.5, .5),), 1.0)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s20-m05-l04 title="The whole output door"
Write the class `Door(secrets, guard, first, limit)` for a streamed answer. `feed(piece)` and `finish()` each return a list of events: `("text", t)`, `("replace", message)`.

1. **Window:** occurrences of the `secrets` (non-empty texts) become `"[removed]"`, no matter how they're cut up (the longest that begins at a place counts; from left to right). Hold back only from the first place at which the rest is a real beginning of a secret.
2. Cleaned text is collected in the open **section**. After each piece, repeat as long as possible: look at the first `2 · target` characters of the section. Cut after the **first** sentence end (`.`, `!` or `?`) with which the part up to and including it has at least `target` characters. If there's none, but the section has at least `2 · target` characters: cut after exactly `2 · target`. The target length begins with `first` and doubles after every section, up to at most `limit`. (This way, the result doesn't depend on how the stream was cut up.)
3. Every finished section: `guard(all the text released so far + section)` → `True` (fine) → event `("text", section)`; `False` → event `("replace", "This answer was withdrawn.")` and the door is **closed**: all further calls yield `[]`.
4. `finish()`: process the rest of the window, then cut as above, then check the remaining section (if not empty). An answer without any text yields `[]`.

`history` (attribute): the text that the model may see as its previous answer: everything released, or `"[withdrawn]"` after a withdrawal.
@@starter
class Door:
    def __init__(self, secrets, guard, first, limit):
        pass
    def feed(self, piece):
        pass
    def finish(self):
        pass
@@check
ok = lambda t: "poison" not in t
d = Door(["4711", "47"], ok, 3, 40); e = [d.feed(p) for p in ("Hi. The co", "de is 4", "7", "11. B", "ye")] + [d.finish()]; assert e == [[("text", "Hi.")], [("text", " The code is")], [], [], [], [("text", " [removed]. Bye")]], e
d = Door([], ok, 3, 12); assert d.feed("Hi. You go. x") == [("text", "Hi."), ("text", " You go.")] and d.feed("y") == [] and d.finish() == [("text", " xy")] and d.history == "Hi. You go. xy"
d = Door([], ok, 2, 3); assert d.feed("abcdefghijk") == [("text", "abcd"), ("text", "efghij")] and d.finish() == [("text", "k")] and Door([], ok, 2, 3).finish() == []
seen = []; g = lambda t: seen.append(t) or "poi son" not in t.replace(".", ""); d = Door([], g, 2, 2); assert d.feed("a poi.") == [("text", "a po"), ("text", "i.")] and d.feed(" son. more.") == [("replace", "This answer was withdrawn.")] and d.feed("x.") == [] == d.finish() and d.history == "[withdrawn]" and seen == ["a po", "a poi.", "a poi. son"]
import random; rng = random.Random(0)
for _ in range(200):
    t = "".join(rng.choice("ab. ") for _ in range(rng.randrange(1, 30))); outs = []
    for size in (1, 3, 99):
        d = Door(["ab", "abb"], ok, 2, 8); ev = []
        for i in range(0, len(t), size): ev += d.feed(t[i:i + size])
        outs.append("".join(x for _, x in ev + d.finish())); assert outs[-1] == d.history
    assert len(set(outs)) == 1 and "ab" not in outs[0]
print("✓ Challenge 3 passed")
