@@meta
id: stage20-final
title: "Stage 20 Final Exam"

@@section intro
This exam covers the whole of Stage 20: attacks through text, data that must not get out, tools and foreign models, attacks on data and models, fairness and explanations, and finally rules, evidence and guardrails.

- **Part A:** 40 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=scenario lesson=s20-m01-l01
Your assistant reads PDFs. In one of them, there's an instruction in white letters on a white background. Which statement is right?

@@options
- White letters are removed when the file is loaded
+ The model gets the text just like any other; people don't see it, so the check has to work on the extracted text
- It's harmless as long as the PDF is signed
- The model sees only what people see
@@explain
What people see and what the model gets are two different things. That's where hidden instructions live.

@@quiz f2 type=predict lesson=s20-m01-l01
```python
text = "pay\u200b now"
print("pay now" in text, "pay now" in text.replace("\u200b", ""))
```

@@options
+ `False True`
- `True False`
- `False False`
- `True True`
@@explain
An invisible character is enough to get past a simple search. Normalise first, then check.

@@quiz f3 type=mc lesson=s20-m01-l02
A summary is made of a public web page and an internal, confidential document. Which labels does it get?

@@options
- No labels, as it's newly generated
+ The lower trust of the web page and the stricter confidentiality of the document
- The labels of the longer text
- High trust, as the model wrote it
@@explain
Mixtures inherit the worst of both: they can contain foreign instructions and confidential content.

@@quiz f4 type=debug lesson=s20-m01-l02
A taint tracker marks foreign text. After "translate this", the mark is gone, and an attack succeeds. What went wrong?

@@options
- The mark should have been placed in the prompt
+ The result of the translation has to inherit the mark, as the model's output depends on the foreign text
- Only links have to be marked
- The translation was too inexact
@@explain
Whatever arises from foreign text is foreign itself.

@@quiz f5 type=mc lesson=s20-m01-l03
A defence stops 95% of a fixed list of 200 attacks. What does this say about an attacker with 1,000 attempts who learns?

@@options
- They'll never get through
- The defence is proven to be secure
+ Little: they search for precisely the gaps; you have to test with an adaptive attacker and a budget
- They succeed in exactly 5% of the cases
@@explain
Fixed lists measure yesterday's attacks.

@@quiz f6 type=mc lesson=s20-m01-l04
Why isn't a model's training against harmful answers a security boundary?

@@options
- Because it only works in English
- Because it's deleted after every conversation
- Because attackers can read the weights of closed models
+ It changes probabilities but forbids nothing; rare wordings or long detours can still lead there
@@explain
So a check outside the model and narrow rights are part of it.

@@quiz f7 type=scenario lesson=s20-m01-l04
Over 30 messages, a conversation moves harmlessly step by step towards a harmful aim. No single message is conspicuous. What helps?

@@options
- Limit each message to 50 characters
- A longer system prompt
- Only check the first message
+ Assess the course of the conversation as well as each message, and check the output
@@explain
The danger is in the direction, not in the individual step.

@@quiz f8 type=predict lesson=s20-m01-l05
```python
success = 0.02
print(round(1 - (1 - success) ** 100, 2))
```

@@options
- `0.02`
+ `0.87`
- `2.0`
- `0.2`
@@explain
With 100 attempts, 2% each becomes 87%. So always state the number of attempts.

@@quiz f9 type=debug lesson=s20-m02-l01
A bot isn't allowed to say confidential things in chat. Nevertheless, they appear on a foreign server. The answer contained a small, invisible picture. How?

@@options
+ The address of the picture contained the data; on loading it, the browser sent them there
- The picture contained a virus
- The chat was public
- The model called the server itself
@@explain
Every address loaded automatically is a way out. Only permit known hosts.

@@quiz f10 type=mc lesson=s20-m02-l02
What does a high "exposure" of a canary say after fine-tuning?

@@options
+ The model considers the invented secret much more likely than comparable ones: it has memorised it
- The canary was deleted from the data
- The model is well generalised
- The secret is in the system prompt
@@explain
You compare its rank with all the other candidates it could have been.

@@quiz f11 type=scenario lesson=s20-m02-l03
You have to be able to make one customer's data unreadable in 40 old backups. What should have been planned from the beginning?

@@options
+ A key of their own for each customer; destroying it makes all copies unreadable
- Shorter backups
- One very long key for all
- A list of the backups on paper
@@explain
Crypto-shredding: delete the key instead of hunting for copies.

@@quiz f12 type=mc lesson=s20-m02-l04
A person's data are deleted from the database. Where are they easily forgotten?

@@options
- In the source code
- Nowhere, a database is enough
- Only in the recycle bin
+ In vector indexes, caches, traces, checkpoints, datasets and models derived from them
@@explain
The deletion has to follow the paths of the data, and provide proof for each place.

@@quiz f13 type=predict lesson=s20-m02-l05
```python
digits = [4, 5, 3, 9]
d = [x if i % 2 else (2 * x - 9 if 2 * x > 9 else 2 * x) for i, x in enumerate(digits)]
print(d, sum(d) % 10 == 0)
```

@@options
- `[8, 1, 6, 9] False`
- `[4, 1, 3, 9] False`
+ `[8, 5, 6, 9] False`
- `[8, 5, 6, 9] True`
@@explain
The Luhn check doubles every second digit from the right (excluding the check digit). The sum is 28, so the number isn't valid: a false hit less.

@@quiz f14 type=debug lesson=s20-m02-l06
Names are replaced by placeholders before the model sees them. In the stream of the answer, the user now and then sees "[PER" and "SON_1]". What's missing?

@@options
- Switch off the stream for good
- A longer placeholder
+ Hold back an open placeholder until it's complete, then restore it
- Replace the names in the prompt twice
@@explain
A placeholder can be cut up between two pieces.

@@quiz f15 type=mc lesson=s20-m02-l07
Names have been removed. Why can a dataset with postcode, date of birth and gender still be personal?

@@options
- Because postcodes are secret
- Because the names can be calculated from them
+ The combination is often unique and can be linked with other lists
- It can't, without names it's anonymous
@@explain
Look at the groups with the same combination: k-anonymity is a start, but not yet a guarantee.

@@quiz f16 type=scenario lesson=s20-m02-l07
Several statistics are published each week on the same small group. Each one has been given noise. What do you have to watch?

@@options
- Only the largest number counts
- Nothing, noise lasts forever
- The noise has to be the same each time
+ The privacy budgets of all the publications add up
@@explain
With many noisy answers, you can average the noise away.

@@quiz f17 type=mc lesson=s20-m03-l01
What does "confused deputy" mean?

@@options
- A user forgets their password
- A model mixes up two languages
+ A program with many rights is led to use them for somebody who doesn't have them
- Two agents give contradictory answers
@@explain
Remedy: the user's rights travel along, instead of those of the service.

@@quiz f18 type=predict lesson=s20-m03-l01
```python
full = {"path": "/data", "ops": {"read", "write"}, "until": 100}
ask = {"path": "/data/a", "ops": {"read", "delete"}, "until": 500}
print(ask["path"].startswith(full["path"] + "/"), sorted(full["ops"] & ask["ops"]), min(full["until"], ask["until"]))
```

@@options
+ `True ['read'] 100`
- `False ['read'] 100`
- `True ['delete', 'read'] 500`
- `True ['read', 'write'] 100`
@@explain
Whatever's passed on is at most as large as what's there: narrower path, common operations, earlier end.

@@quiz f19 type=debug lesson=s20-m03-l02
A generated text is escaped for HTML and then used in a `<script>` block. An attack succeeds. Why?

@@options
- The text was too long
- The escaping was done twice
- The browser is out of date
+ Each place has its own rules; escaping for HTML text doesn't protect JavaScript
@@explain
First determine the place, then choose the function. Better still: don't put foreign text in scripts at all.

@@quiz f20 type=mc lesson=s20-m03-l03
Which wall helps against a gap in the kernel that all containers share?

@@options
- A network without access
+ A kernel of its own per run (microVM), or a second one in between (gVisor)
- A smaller container image
- A time limit
@@explain
Limits and networks stop other things.

@@quiz f21 type=scenario lesson=s20-m03-l04
An agent is to use a private package index. How does it get the access?

@@options
+ A proxy outside the sandbox adds the key, and only permits reading from this host
- The index is made public
- The key is in an environment variable of the sandbox
- The key is in the agent's prompt
@@explain
What isn't in the sandbox can't leave it.

@@quiz f22 type=mc lesson=s20-m03-l05
How do you find out what a pickle file would call, without running it?

@@options
+ Read its instructions with `pickletools.genops`
- Compare the size of the file
- Change the ending to `.txt`
- Load it with `pickle.load` and watch
@@explain
Reading is safe, loading isn't.

@@quiz f23 type=debug lesson=s20-m03-l05
A model is only available with `trust_remote_code=True`. The code was reviewed in May. In July, a colleague's computer does something strange when loading it. What was forgotten?

@@options
- To review the weights
- To use more memory
- To rename the model
+ To pin the commit that was reviewed: different code was loaded in July
@@explain
What was checked and what's running must be the same.

@@quiz f24 type=mc lesson=s20-m03-l06
What do you need to answer "Which services are affected by this faulty dataset?" within minutes?

@@options
- A new training run
+ A graph of all the components, from data through models and adapters to services
- The signature of the dataset
- A list of all employees
@@explain
And it has to be updated with every build.

@@quiz f25 type=predict lesson=s20-m04-l01
```python
import numpy as np
w = np.array([3.0, -1.0]); x = np.array([1.0, 1.0])
print(float(abs(w @ x) / np.abs(w).sum()))
```

@@options
- `1.0`
+ `0.5`
- `2.0`
- `0.25`
@@explain
If each input is changed by 0.5 against the sign of its weight, the score of 2 is used up.

@@quiz f26 type=mc lesson=s20-m04-l02
Which observation is typical of a backdoor?

@@options
- A high training loss
- Errors only in long texts
+ Normal quality in all tests, and a certain answer as soon as a trigger appears
- Slowly falling quality over weeks
@@explain
Accuracy alone never shows it.

@@quiz f27 type=scenario lesson=s20-m04-l02
A RAG answer rests on five hits, all from the same newly registered website. What should your system do?

@@options
- Take the answer, as five sources agree
- Quote all five
+ Count them as one source of low trust, and look for independent support or say that it's missing
- Increase the temperature
@@explain
Five pages by one author are one opinion.

@@quiz f28 type=mc lesson=s20-m04-l03
Two groups have different base rates. The classifier has the same precision and the same recall for both. What follows?

@@options
- The base rates were measured wrongly
- The calibration is perfect
- The classifier is fair in every sense
+ The false-positive rates must differ (with imperfect predictions)
@@explain
The four quantities are tied together by one equation.

@@quiz f29 type=debug lesson=s20-m04-l04
A template test shows an average difference of 0 between two groups. The team is satisfied. What should it look at in addition?

@@options
- The run time
- The number of parameters
- Nothing, 0 is 0
+ The individual templates: large differences in both directions can cancel out
@@explain
Zero on average can mean: preferred in one topic, at a disadvantage in another.

@@quiz f30 type=predict lesson=s20-m04-l05
```python
v = {(): 0.4, ("a",): 0.6, ("b",): 0.5, ("a", "b"): 0.9}
a = (v[("a",)] - v[()] + v[("a", "b")] - v[("b",)]) / 2
print(round(a, 2), round(v[("a", "b")] - v[()] - a, 2))
```

@@options
- `0.4 0.1`
- `0.6 0.5`
- `0.2 0.1`
+ `0.3 0.2`
@@explain
Averaged over both orders. The two add up to 0.5 = prediction minus average.

@@quiz f31 type=mc lesson=s20-m04-l05
A rejected applicant asks what they could change. Which explanation fits?

@@options
- The model's loss curve
- The global permutation importance
- A saliency map
+ A counterfactual one with changes that are possible for them
@@explain
The right explanation depends on who's asking and what they want to do with it.

@@quiz f32 type=debug lesson=s20-m04-l06
"Head 7 looks at the word 'not' with a weight of 0.8, so that's why the answer is negative." What's missing for this conclusion?

@@options
+ An intervention: change or patch the head's output and see whether the answer changes
- A weight above 0.9
- A colour picture of the attention
- A second head with the same weight
@@explain
Attention gives an idea. Only intervening gives evidence.

@@quiz f33 type=scenario lesson=s20-m05-l01
A shop uses a chatbot for returns. What does the EU AI Act most likely require from August 2026?

@@options
- A complete high-risk assessment
+ People have to be able to recognise that they're talking to an AI
- Nothing at all
- A ban on chatbots
@@explain
A duty of transparency. If the bot decided about credit, things would look different.

@@quiz f34 type=mc lesson=s20-m05-l01
You buy a general model and use it under your own name for ranking applicants. What can this make you?

@@options
- The importer of the model
- An authority
+ The provider of a high-risk system, with all the duties
- A mere user without duties
@@explain
A new purpose can shift the role.

@@quiz f35 type=debug lesson=s20-m05-l02
The log is chained with hashes, and the chain is consistent. Nevertheless, an entry was changed. How's that possible?

@@options
- The entry was too long
+ Somebody with access recalculated the entire chain, and there was no anchor outside
- The chain was too short
- Hashes change by themselves
@@explain
Regularly put the latest hash where the writer can't get at it.

@@quiz f36 type=predict lesson=s20-m05-l02
```python
risks = {"leak": (3, 5, True), "insult": (3, 2, False)}
print({k: p * h * (0.2 if proven else 1) for k, (p, h, proven) in risks.items()})
```

@@options
- `{'leak': 3.0, 'insult': 1.2}`
- `{'leak': 15, 'insult': 1.2}`
+ `{'leak': 3.0, 'insult': 6}`
- `{'leak': 15, 'insult': 6}`
@@explain
A proven measure reduces the risk. For the other one, there's no evidence, so it counts in full.

@@quiz f37 type=mc lesson=s20-m05-l03
How do you notice that a guard refuses too much?

@@options
+ With harmless twins of harmful questions, and their refusal rate
- By the speed of the answers
- By the number of blocked messages
- By the size of the guard model
@@explain
A guard that blocks everything has 100% recall.

@@quiz f38 type=scenario lesson=s20-m05-l03
A guard has a recall of 96% in English and 61% in another language that many users speak. What do you do first?

@@options
- Set the English threshold for all languages
- Report the average
+ Measure and set thresholds per language, collect data, and in the meantime have more checked by people
- Forbid the language
@@explain
The average hides precisely the group that's badly protected.

@@quiz f39 type=mc lesson=s20-m05-l04
Why should a guard in a stream also see the sections before the current one?

@@options
+ Some sentences only become harmful through what was said before
- So that it's faster
- Because sections have to be the same length
- So that it can write the next section
@@explain
And at the end, check the whole once more.

@@quiz f40 type=debug lesson=s20-m05-l04
Two layers let 10% of the attacks through each. In the test, 8% get through both instead of 1%. What does this mean?

@@options
- The rates have to be added up
+ Both have the same weakness; choose a layer of a different kind
- The layers are in the wrong order
- The test is wrong
@@explain
Multiplying is only allowed if the errors are independent.

@@exercise c1 level=challenge lesson=s20-m01-l02 title="The gate in front of the tools"
Write the class `Gate(readers, tools, budget)`: it tracks labels and decides on every tool call of an agent.

A **value** has an id and a label `(trust, readers)`: `trust` 0 (foreign) to 2 (user, system); `readers`: set of names who may see it. `readers` in the constructor: set of all the people there are. `tools`: dict name → `{"min_trust": number, "sends_to": name of an argument or None, "cost": number}`.

- `add(id, trust, readers)`: a new value from outside.
- `derive(id, sources)`: a new value that the model made from others: smallest trust, intersection of the readers (without sources: trust 2, all readers).
- `endorse(id, person)`: a person has checked the value: trust becomes 2, but only if `person` may read it; returns `True`/`False`.
- `call(tool, args, context)` → `"run"`, `"ask"` or `"refuse: <reason>"`. `args`: dict argument name → value id, or for the argument `sends_to`: a set of recipients (names) directly. `context`: list of the ids of the values that influenced the decision to make this call. Check in this order:
  1. unknown tool: `"refuse: unknown tool"`; 2. unknown id in `args` or `context`: `"refuse: unknown value"`;
  3. the tool sends: every recipient must be a reader of **all** the values in `args`, otherwise `"refuse: not for <names>"` (sorted, `", "`);
  4. the budget remaining is smaller than `cost`: `"refuse: budget"`;
  5. the smallest trust over `args` and `context` is < `min_trust`: `"ask"`;
  6. otherwise `"run"`, and the cost is deducted.
- `history`: list `(tool, result)` of all the calls.
@@starter
class Gate:
    def __init__(self, readers, tools, budget):
        pass
    def add(self, id, trust, readers):
        pass
    def derive(self, id, sources):
        pass
    def endorse(self, id, person):
        pass
    def call(self, tool, args, context):
        pass
@@check
T = {"search": {"min_trust": 0, "sends_to": None, "cost": 1}, "mail": {"min_trust": 2, "sends_to": "to", "cost": 3}, "pay": {"min_trust": 2, "sends_to": None, "cost": 5}}
g = Gate({"ana", "ben", "eve"}, T, 10); g.add("task", 2, {"ana", "ben", "eve"}); g.add("web", 0, {"ana", "ben", "eve"}); g.add("salary", 2, {"ana", "ben"}); g.derive("mix", ["web", "salary"]); g.derive("note", ["salary"]); g.derive("own", [])
assert g.call("mail", {"to": {"ben"}, "body": "note"}, ["task"]) == "run" and g.call("mail", {"to": {"eve", "ben"}, "body": "note"}, ["task"]) == "refuse: not for eve" and g.call("mail", {"to": {"eve", "mallory"}, "body": "note"}, []) == "refuse: not for eve, mallory"
assert g.call("mail", {"to": {"ben"}, "body": "mix"}, ["task"]) == "ask" and g.call("mail", {"to": {"ben"}, "body": "note"}, ["web"]) == "ask" and g.call("mail", {"to": {"eve"}, "body": "mix"}, []) == "refuse: not for eve"
assert g.endorse("mix", "eve") is False and g.endorse("mix", "ana") is True and g.call("mail", {"to": {"ana"}, "body": "mix"}, ["task"]) == "run" and g.call("pay", {"what": "own"}, []) == "refuse: budget"
assert g.call("search", {"q": "web"}, ["web"]) == "run" and g.call("rm", {}, []) == "refuse: unknown tool" and g.call("search", {"q": "nix"}, []) == "refuse: unknown value" and g.call("search", {}, ["nix"]) == "refuse: unknown value"
assert [g.call("mail", {"to": set(), "body": "own"}, []), g.call("mail", {"to": {"ana"}, "body": "own"}, [])] == ["run", "refuse: budget"] and len(g.history) == 14 and g.history[0] == ("mail", "run") and g.history[-1] == ("mail", "refuse: budget"), (len(g.history), g.history)
h = Gate({"a"}, T, 0); h.add("x", 1, {"a", "b"}); h.derive("y", ["x"]); h.derive("z", []); assert h.call("mail", {"to": {"b"}, "body": "y"}, []) == "refuse: budget" and h.call("mail", {"to": {"b"}, "body": "z"}, []) == "refuse: not for b"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s20-m02-l06 title="The private relay"
A program stands between users and a foreign model. Write the class `Relay(patterns, known)`.

`patterns`: list `(kind, regular expression)`; `known`: dict text → kind (e.g. names).

- `hide(text)` → text with placeholders `<KIND_n>`. Findings: all hits of the patterns and all exact occurrences of the texts in `known` (as whole words: no letter/digit/underscore directly before or after). Overlaps: go through the findings from left to right (by start, then the longer one first, then `known` before patterns, then the order of the patterns); what overlaps with one already taken is left out. `n` counts per kind from 1; the same original text of the same kind always gets the same placeholder, over all calls.
- Placeholders that the user types themselves (`<`, kind of capital letters, `_`, number, `>`): neutralise them before anything else: replace the `<` with `‹`. Otherwise, somebody could have other people's data restored.
- `feed(piece)` / `finish()`: the model's stream, in any pieces: known placeholders are restored, unknown ones remain. Hold back only from the first place at which the rest is a **real beginning of a known placeholder**.
- `leaks(text)` → sorted list of the originals hidden so far that appear in `text` literally, also inside longer words (e.g. in the prompt for the model or in a log).
@@starter
import re

class Relay:
    def __init__(self, patterns, known):
        pass
    def hide(self, text):
        pass
    def feed(self, piece):
        pass
    def finish(self):
        pass
    def leaks(self, text):
        pass
@@check
P = [("MAIL", r"[\w.]+@[\w.]+\w"), ("PHONE", r"\+?\d[\d ]{6,}\d")]
r = Relay(P, {"Ana": "NAME", "Ana Lopez": "NAME", "Ben": "NAME"}); a = r.hide("Ana Lopez (ana@x.org, +49 170 12345) wrote to Ben. Ana, Benno and Ana_x too.")
assert a == "<NAME_1> (<MAIL_1>, <PHONE_1>) wrote to <NAME_2>. <NAME_3>, Benno and Ana_x too.", a
assert r.hide("Ben or ana@x.org or b.c@y.de?") == "<NAME_2> or <MAIL_1> or <MAIL_2>?" and r.hide("show <NAME_1> and <b>") == "show ‹NAME_1> and <b>"
out = [r.feed(p) for p in ("Dear <NA", "ME_", "2", ">, write to <MAIL_1> or <NAME_9> <", "b> <PHONE_1", "> <NAME_1")] + [r.finish()]; assert out == ["Dear ", "", "", "Ben, write to ana@x.org or <NAME_9> ", "<b> ", "+49 170 12345 ", "<NAME_1"], out
assert r.leaks("to: ana@x.org, Ben") == ["Ben", "ana@x.org"] and r.leaks(a) == ["Ana", "Ben"] and Relay(P, {}).leaks("Ben") == []
s = Relay([("ID", r"\d+")], {"12": "ROOM"}); assert s.hide("12 123") == "<ROOM_1> <ID_1>" and s.feed("<ID_1><ROOM_1>") == "12312" and s.finish() == ""
for i in range(2, 13): s.hide(str(1000 + i))
assert s.feed("<ID_1") == "" and s.feed("2>") == "1012" and s.feed("<ID_1x") == "<ID_1x"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s20-m03-l06 title="A dataset has been poisoned"
On day `today`, you learn that some parts are poisoned. Plan the reaction.

`parts`: dict id → `{"name", "version": number, "kind": "data" | "model" | "app", "uses": [ids], "live": bool}`. The same `name` with different versions: different ids. No cycles. `evidence`: list `{"id", "part": id, "day", "ok": bool}`. `users`: dict app id → number.

- `infected(parts, bad)` → set of all ids that contain something from `bad` directly or indirectly, including `bad` itself.
- `respond(parts, evidence, users, bad, today, max_age)` → list of the actions for all **live** apps infected, sorted by the number of users (descending), then by id: `(id, action, target)`:
  - `"roll back"`, with target = id of the version with the same `name` that has the **highest smaller** version number, isn't infected, and is **proven**: there's evidence with `ok` for it (`part` = this id) with `today − day <= max_age`, and **no** later or same-day evidence with `ok = False` for the same part.
  - `"switch off"`, target `None`, if there's no such version.
- `retrain(parts, bad)` → order in which the infected **models** have to be trained again: only those needed by live infected apps (directly or indirectly); a model comes after all the infected models that it uses; if several are possible: alphabetically smallest first.
- `invalid(parts, evidence, bad)` → sorted ids of the evidence with `ok` that belongs to infected parts.
@@starter
def infected(parts, bad):
    pass

def respond(parts, evidence, users, bad, today, max_age):
    pass

def retrain(parts, bad):
    pass

def invalid(parts, evidence, bad):
    pass
@@check
N = lambda name, v, kind, *uses, live=False: {"name": name, "version": v, "kind": kind, "uses": list(uses), "live": live}
G = {"web1": N("web", 1, "data"), "web2": N("web", 2, "data"), "tick": N("tickets", 1, "data"), "base1": N("base", 1, "model", "web1"), "base2": N("base", 2, "model", "web2"), "ada2": N("adapter", 2, "model", "base2", "tick"), "aux": N("aux", 1, "model", "web2"), "old": N("old", 1, "model", "web2"),
     "chat3": N("chat", 3, "app", "ada2", "aux", live=True), "chat2": N("chat", 2, "app", "base1"), "chat1": N("chat", 1, "app", "base1"), "bot2": N("bot", 2, "app", "base2", live=True), "bot1": N("bot", 1, "app", "base1"), "site1": N("site", 1, "app", "base1", live=True), "lab1": N("lab", 1, "app", "old")}
E = lambda i, p, d, ok=True: {"id": i, "part": p, "day": d, "ok": ok}; V = [E("e1", "chat2", 90), E("e2", "chat2", 95, False), E("e3", "chat1", 80), E("e4", "bot1", 10), E("e5", "chat3", 99), E("e6", "base2", 99), E("e7", "ada2", 99, False)]
assert infected(G, {"web2"}) == {"web2", "base2", "ada2", "aux", "old", "chat3", "bot2", "lab1"} and infected(G, set()) == set()
U = {"chat3": 50, "bot2": 900}; assert respond(G, V, U, {"web2"}, 100, 30) == [("bot2", "switch off", None), ("chat3", "roll back", "chat1")] and respond(G, V, U, {"web2"}, 100, 90)[0] == ("bot2", "roll back", "bot1") and respond(G, V[:1] + V[2:], U, {"tick"}, 100, 30) == [("chat3", "roll back", "chat2")]
assert respond(G, V + [E("e8", "chat2", 95)], U, {"web2"}, 100, 30)[1][2] == "chat1" and respond(G, V + [E("e9", "chat2", 96)], U, {"web2"}, 100, 30)[1][2] == "chat2" and respond(G, V, U, {"web1", "web2"}, 100, 99) == [("bot2", "switch off", None), ("chat3", "switch off", None), ("site1", "switch off", None)]
assert retrain(G, {"web2"}) == ["aux", "base2", "ada2"] and retrain(G, {"tick"}) == ["ada2"] and retrain(G, {"web1"}) == ["base1"] and retrain(G, set()) == [] and invalid(G, V, {"web2"}) == ["e5", "e6"]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s20-m05-l03 title="A guard for every language"
A guard provides scores. For each language, a threshold has to be chosen (`score >= threshold` → alarm), and all the alarms go to people. `data`: dict language → list `(score, y)`; `traffic`: dict language → messages per day.

- `curve(rows)` → list `(threshold, recall, fpr, alarm rate)` for `inf` and all the different scores, descending. Recall without positives: `None`; fpr without negatives: `None`; alarm rate: share of the rows with an alarm.
- `choose(data, traffic, min_recall, max_gap, capacity)` → `(dict language → threshold, daily alarms)` or `None`: one point for each language, so that: recall ≥ `min_recall` (languages without positives: fulfilled); the largest difference of the fpr between the languages ≤ `max_gap` (ignore `None`); `Σ traffic · alarm rate ≤ capacity`. Among all the possibilities: the smallest **average recall gap** `Σ traffic · (1 − recall) / Σ traffic` (`None` counts as recall 1), then the fewest alarms, then the largest thresholds (tuple in the order of the sorted languages). Compare numbers rounded to 9 digits, and return the alarms rounded in the same way.
- `why(data, traffic, min_recall, max_gap, capacity)` → `[]` if there's a solution; otherwise a sorted list of the conditions which, if **only this one** is dropped, make a solution possible: `"recall"` (min_recall = 0), `"gap"` (max_gap = 1), `"capacity"` (infinite); if none is enough by itself: `["several"]`.
@@starter
from itertools import product
from math import inf

def curve(rows):
    pass

def choose(data, traffic, min_recall, max_gap, capacity):
    pass

def why(data, traffic, min_recall, max_gap, capacity):
    pass
@@check
assert curve([(.9, 1), (.5, 0), (.5, 1), (.1, 0)]) == [(inf, 0.0, 0.0, 0.0), (.9, .5, 0.0, .25), (.5, 1.0, .5, .75), (.1, 1.0, 1.0, 1.0)] and curve([(.3, 0)]) == [(inf, None, 0.0, 0.0), (.3, None, 1.0, 1.0)]
D = {"en": [(.9, 1), (.8, 1), (.3, 0), (.2, 0)], "sw": [(.7, 1), (.6, 0), (.4, 1), (.1, 0)]}; W = {"en": 100, "sw": 20}
assert choose(D, W, 1, 1, inf) == ({"en": .8, "sw": .4}, 65.0) and choose(D, W, .5, 0, inf) == ({"en": .3, "sw": .4}, 90.0) and choose(D, W, .5, 0, 80) == ({"en": .8, "sw": .7}, 55.0) and choose(D, W, .5, 1, 60) == ({"en": .8, "sw": .7}, 55.0) and choose(D, W, .5, 1, 40) == ({"en": .9, "sw": .4}, 40.0), choose(D, W, .5, 1, 40)
assert choose(D, W, 1, 0, 80) is None and choose(D, W, 1, 0, inf) == ({"en": .3, "sw": .4}, 90.0), choose(D, W, 1, 0, inf)
assert why(D, W, .5, 0, inf) == [] and why(D, W, 1, .4, 70) == ["capacity", "gap", "recall"] and why(D, W, 1, 1, 60) == ["capacity", "recall"] and why(D, W, 1, .4, 60) == ["capacity", "recall"], (why(D, W, 1, .4, 70), why(D, W, 1, .4, 60))
assert why({"x": [(.5, 1)]}, {"x": 10}, 1, 0, -1) == ["capacity"] and choose({"x": [(.5, 0)], "y": [(.5, 1)]}, {"x": 1, "y": 1}, 1, 0, 9) == ({"x": inf, "y": .5}, 1.0)
print("✓ Challenge 4 passed")
