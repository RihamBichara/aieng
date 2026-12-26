@@meta
id: s20-m02-exam
title: "Data That Must Not Get Out Exam"

@@section intro
This exam checks whether you know the ways out for data, can measure what a model remembers, arrange keys, delete with proof, and find, replace and anonymise personal data.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s20-m02-l01
Which of these is a way out for data that doesn't need a click?

@@options
- A PDF in the archive
+ An image in the answer whose address contains data and is loaded automatically
- A system prompt without secrets
- An encrypted backup
@@explain
Only permit known hosts, and don't load foreign images.

@@quiz x2 type=debug lesson=s20-m02-l01
A search for a file that doesn't belong to you answers "no permission", and for one that doesn't exist "not found". What does this give away?

@@options
- Nothing
- The size of the file
+ That the file exists
- The password
@@explain
Behaviour is a channel, too. The same answer in both cases.

@@quiz x3 type=predict lesson=s20-m02-l01
```python
sources = [{"hr"}, {"all", "hr"}]
ben = {"all"}
print([bool(s & ben) for s in sources], all(s & ben for s in sources))
```

@@options
+ `[False, True] False`
- `[True, True] True`
- `[False, True] True`
- `[False, False] False`
@@explain
Ben may read only one of the two sources, so he mustn't get the cached answer.

@@quiz x4 type=mc lesson=s20-m02-l02
Why's fine-tuning on a few hundred documents over many epochs especially risky?

@@options
- It takes too long
- The model forgets its language
- It's only possible with public data
+ The model sees each text many times, and learns striking passages by heart
@@explain
Repetition has the strongest effect.

@@quiz x5 type=predict lesson=s20-m02-l02
```python
import numpy as np
g = np.array([3.0, 4.0]); C = 1.0
print(g * min(1, C / np.linalg.norm(g)))
```

@@options
- `[3. 4.]`
+ `[0.6 0.8]`
- `[1. 1.]`
- `[0.3 0.4]`
@@explain
Length 5 is shortened to 1, the direction stays.

@@quiz x6 type=scenario lesson=s20-m02-l02
A canary with 10,000 possible values is at rank 2 after training. The model has never output it. What do you conclude?

@@options
- All is well, since it was never output
- The canary was badly chosen
+ It's been remembered almost completely; real data of this kind are at risk
- The rank should have been 10,000
@@explain
Exposure over 12 bits. Whether it's output depends only on the question.

@@quiz x7 type=mc lesson=s20-m02-l03
What must never leave the key service?

@@options
+ The main key
- The encrypted data keys
- The names of the customers
- The log
@@explain
Everything else can be stored next to the data.

@@quiz x8 type=predict lesson=s20-m02-l03
```python
rows, rotated = {"ana": ("v1", "box1"), "ben": ("v1", "box2")}, 0
data_touched = 0
for name, (version, box) in rows.items():
    rows[name] = ("v2", box); rotated += 1
print(rotated, data_touched)
```

@@options
- `0 2`
- `2 2`
- `1 0`
+ `2 0`
@@explain
Two small keys get a new envelope. The data stay as they are.

@@quiz x9 type=debug lesson=s20-m02-l03
A scanner for secrets reports 400 finds in one repository, 395 of them checksums. Nobody looks at the reports any more. What helps most?

@@options
- Switch the scanner off
+ Use known shapes and names in front of the value in addition to entropy, and maintain a list of exceptions
- Raise the entropy limit to 8
- Send the reports twice
@@explain
Entropy alone can't tell a key from a checksum.

@@quiz x10 type=scenario lesson=s20-m02-l04
A user asks: "Are my data gone now?" You've deleted everything live today; backups are kept for 35 days. What do you answer?

@@options
- Yes, everything's gone
- No, that's impossible
+ No longer in use since today, and completely gone in 35 days; until then, they won't be restored
- We don't talk about backups
@@explain
Gone is a date. And the list of deletions makes the last half-sentence true.

@@quiz x11 type=mc lesson=s20-m02-l04
What comes first in a deletion job?

@@options
- Emptying the cache
- Writing the proof
- Informing the provider
+ Blocking new processing for this person
@@explain
Otherwise, running jobs produce new data behind you.

@@quiz x12 type=debug lesson=s20-m02-l04
The nightly job deletes everything for which a rule exists. After a year, there are still files with customer data in the bucket "exports". Why?

@@options
+ There was no rule for this kind, and nobody was told
- Buckets can't be emptied
- The job ran at the wrong time
- The files were too large
@@explain
Report kinds without a rule as an error, and compare the map with what really exists.

@@quiz x13 type=mc lesson=s20-m02-l05
Why's recall usually more important than precision when redacting?

@@options
- It's easier to calculate
- Precision can't be measured
+ A missed name stays readable, while a word covered too much usually does little harm
- Because the law names it
@@explain
But not at any price: if everything is black, the text is useless.

@@quiz x14 type=predict lesson=s20-m02-l05
```python
per_mention, mentions = 0.95, 10
print(round(per_mention ** mentions, 2))
```

@@options
- `0.95`
+ `0.6`
- `0.5`
- `9.5`
@@explain
Only 60% of the texts with ten mentions are completely clean (if the errors are independent).

@@quiz x15 type=scenario lesson=s20-m02-l05
Your NER model finds hardly any names in chat messages, but nearly all in letters. What's the most likely reason?

@@options
- Chats contain no names
- The model is too large
- Letters are longer
+ Chat messages are written in lower case, short and with mistakes, unlike the training texts
@@explain
Test with texts like those of your users.

@@quiz x16 type=mc lesson=s20-m02-l06
Why should a placeholder contain the type, e.g. ⟨NAME_1⟩?

@@options
- To save tokens
+ So that the model can still understand the sentence
- Because Presidio demands it
- So that attackers find it more easily
@@explain
"⟨NAME_1⟩ lives in ⟨CITY_1⟩" keeps its meaning, "███ lives in ███" doesn't.

@@quiz x17 type=debug lesson=s20-m02-l06
In a stream, users sometimes see "Dear ⟨NA" for a moment. What's missing?

@@options
- A faster model
- More placeholders
+ Holding back what could be the beginning of a placeholder
- A second stream
@@explain
Only a few characters, only until it's complete or can't be one any more.

@@quiz x18 type=predict lesson=s20-m02-l06
```python
import hashlib
h = lambda s: hashlib.sha256(s.encode()).hexdigest()
print(h("1985-04-12") in {h(f"1985-{m:02}-{d:02}") for m in range(1, 13) for d in range(1, 32)})
```

@@options
- `False`
+ `True`
- An error
- `None`
@@explain
372 attempts are enough for a date of birth in a known year.

@@quiz x19 type=mc lesson=s20-m02-l07
What does "5-anonymous" mean?

@@options
- Five columns were removed
- Five people were deleted
- The data are encrypted five times
+ Each combination of the quasi-identifiers occurs at least five times
@@explain
Everybody has at least four doubles.

@@quiz x20 type=predict lesson=s20-m02-l07
```python
all_people, without_eve = 51 * 3100, 50 * 3000
print(all_people - without_eve)
```

@@options
- `100`
- `3100`
+ `8100`
- `158100`
@@explain
Two averages over 50 people, and Eve's salary is known exactly.

@@quiz x21 type=scenario lesson=s20-m02-l07
A team wants to publish chat conversations as an "anonymous" data set, after deleting the names. What do you say?

@@options
+ The contents describe people and can be linked; better rewritten or generated examples, or restricted access
- Fine, without names it's anonymous
- Fine, if it's in a ZIP file with a password
- Fine, if there are fewer than 1,000
@@explain
A published data set can't be called back.

@@exercise c1 level=challenge lesson=s20-m02-l04 title="The map of the data"
Write `audit(stores, flows, rules, sample)` → sorted list of findings (texts).

- `stores`: dict name → `{"contains": set of kinds, "days": number or None (unlimited), "delete_by": set of keys, "class": 0–3}`.
- `flows`: list of `(from, to, kinds)`: these kinds are copied. `rules`: dict kind → `{"days": number, "class": 0–3}`.
- Kinds in fact in a store: its `contains` plus everything that arrives through flows (also over several stations; a flow only passes on kinds that are really in `from`).
- `sample`: dict store → set of kinds that a scanner found in it.

Findings:
- `"<store>: undocumented <kind>"`: in `sample`, but not in the store in fact. (Unknown stores in `sample`: `"<store>: not on the map"`, once.)
- `"<store>: <kind> kept too long"`: for a kind with a rule, if the store's `days` is `None` or larger than the smallest remaining time. A copy doesn't restart the clock, but we don't know its age: so simply compare `days` with the rule.
- `"<store>: <kind> too sensitive"`: the kind's `class` is higher than the store's.
- `"<store>: no rule for <kind>"`: a kind in fact in the store without a rule.
- `"<store>: cannot delete by user"`: contains (in fact) a kind of class ≥ 2, but `"user"` isn't in `delete_by`.

@@starter
def audit(stores, flows, rules, sample):
    pass

@@check
ST = lambda c, d, k=("user",), cl=3: {"contains": set(c), "days": d, "delete_by": set(k), "class": cl}
R = {"mail": {"days": 90, "class": 2}, "ill": {"days": 30, "class": 3}, "cost": {"days": 400, "class": 1}}
S = {"db": ST(["mail", "ill"], 30), "index": ST([], 60, cl=2), "cache": ST(["cost"], None, ()), "trace": ST(["cost"], 400, (), 2)}
F = [("index", "cache", {"mail", "ill"}), ("db", "index", {"mail", "geo"}), ("cache", "db", {"cost"})]
assert audit(S, F, R, {"db": {"mail"}}) == ["cache: cannot delete by user", "cache: cost kept too long", "cache: mail kept too long"]
assert audit(S, F + [("db", "trace", {"ill"})], R, {"trace": {"mail", "ill"}, "xls": {"ill", "mail"}}) == ["cache: cannot delete by user", "cache: cost kept too long", "cache: mail kept too long", "trace: cannot delete by user", "trace: ill kept too long", "trace: ill too sensitive", "trace: undocumented mail", "xls: not on the map"]
assert audit({"a": ST(["new"], 1, (), 0)}, [("a", "a", {"new"})], R, {}) == ["a: no rule for new"] and audit({}, [], {}, {}) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s20-m02-l03 title="Keys with an end"
A key service issues keys for data and plans their change. Write the class `Keys(active_days, grace_days)`.

- `current(purpose, day)` → ID of the key to be used for **encrypting**: IDs are `"<purpose>-<n>"`, `n` from 1 per purpose. A key is created on first use and is active for `active_days` days (`day - created < active_days`); after that, or if it's been blocked, the next `current` creates a new one.
- `may_decrypt(id, day)` → `bool`: permitted while active and then for another `grace_days` days: `day - created < active_days + grace_days`. Blocked or unknown: `False`.
- `used(id, box, day)`: records that the box with this name was encrypted with this key. A box has only one key: a new entry replaces the old one. If the key isn't active on that day or is blocked: `ValueError(id)`.
- `block(id)`: from now on, neither encrypting nor decrypting; returns the sorted boxes that this makes unreadable. Unknown: `KeyError(id)`.
- `reencrypt(day, room)` → list of at most `room` boxes that should be encrypted again: those whose key is no longer active, isn't blocked and can still decrypt. The most urgent first (least time left), then by name.
- `lost(day)` → sorted boxes that can't be decrypted any more.

@@starter
class Keys:
    def __init__(self, active_days, grace_days):
        pass

@@check
k = Keys(30, 60); assert k.current("mail", 0) == "mail-1" == k.current("mail", 29) and k.current("mail", 30) == "mail-2" and k.current("pay", 30) == "pay-1"
k.used("mail-1", "b", 5); k.used("mail-1", "a", 5); k.used("mail-2", "c", 40); k.used("pay-1", "d", 40)
assert k.may_decrypt("mail-1", 89) and not k.may_decrypt("mail-1", 90) and not k.may_decrypt("x", 0) and k.reencrypt(59, 9) == ["a", "b"] and k.reencrypt(70, 9) == ["a", "b", "c", "d"] and k.reencrypt(70, 1) == ["a"] and k.reencrypt(95, 9) == ["c", "d"] and k.lost(95) == ["a", "b"] and k.lost(59) == []
n = k.current("mail", 70); assert n == "mail-3"; k.used(n, "a", 70); assert k.lost(95) == ["b"] and k.block("mail-3") == ["a"] and k.current("mail", 71) == "mail-4" and not k.may_decrypt("mail-3", 71) and k.lost(71) == ["a"] and k.reencrypt(71, 9) == ["b", "c", "d"]
for f, kind in ((lambda: k.used("mail-1", "z", 30), ValueError), (lambda: k.used("mail-3", "z", 71), ValueError), (lambda: k.used("no", "z", 1), ValueError), (lambda: k.block("no"), KeyError)):
    try: f(); raise AssertionError("must raise")
    except kind as e: assert e.args[0] in ("mail-1", "mail-3", "no")
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s20-m02-l05 title="How good does the detector have to be?"
Finds below a limit are ignored, uncertain ones are looked at by a person, certain ones are replaced automatically. Write `choose(cases, cost, capacity)` → `(low, high, total)`.

- `cases`: list of `(score, real)`; `real`: whether it's really personal data.
- For limits `low <= high`: `score < low`: ignored; `low <= score < high`: a person looks (always right); `score >= high`: replaced.
- Costs: ignored but real: `cost["miss"]`; replaced but not real: `cost["wrong"]`; looked at: `cost["look"]`.
- At most `capacity` cases may be looked at.
- Candidates for both limits: all the scores that occur, plus `inf`. The lowest total cost decides; with equality, the smaller number looked at; then the smaller `low`, then the smaller `high`.

It has to be fast for 2,000 different scores (about 2 million pairs: use running sums and NumPy, or skip cleverly).

@@starter
import numpy as np
from math import inf

def choose(cases, cost, capacity):
    pass

@@check
import random, time
K = {"miss": 10, "wrong": 2, "look": 1}
C = [(.1, False), (.2, False), (.3, True), (.4, False), (.6, True), (.7, False), (.9, True)]
assert choose(C, K, 9) == (.3, .3, 4) and choose([], K, 9) == (inf, inf, 0)
def slow(cases, cost, cap):
    L = sorted({s for s, _ in cases}) + [inf]; best = None
    for lo in L:
        for hi in L:
            if hi < lo: continue
            look = sum(lo <= s < hi for s, _ in cases)
            if look > cap: continue
            t = sum(cost["miss"] for s, r in cases if s < lo and r) + sum(cost["wrong"] for s, r in cases if s >= hi and not r) + look * cost["look"]
            key = (t, look, lo, hi)
            if best is None or key < best: best = key
    return best[2], best[3], best[0]
rng = random.Random(4)
for _ in range(60):
    cs = [(rng.randrange(12) / 12, rng.random() < .4) for _ in range(rng.randrange(1, 25))]; k = {"miss": rng.randrange(1, 9), "wrong": rng.randrange(1, 9), "look": rng.randrange(1, 4)}; cap = rng.randrange(0, 12)
    assert choose(cs, k, cap) == slow(cs, k, cap), (cs, k, cap)
big = [(rng.random(), rng.random() < .3) for _ in range(2000)]; t = time.time(); choose(big, K, 300); assert time.time() - t < 6
print("✓ Challenge 3 passed")
