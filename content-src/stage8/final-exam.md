@@meta
id: stage8-final
title: "Stage 8 Final Exam"

@@section intro
This exam checks whether you can work with prompts and context as an engineer: write clear instructions and examples, build and test templates, manage the context window, version prompts and defend them against injection, and prove with measurements that a change is an improvement.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s08-m01-l01
Which content belongs in the system prompt?

@@options
- The text of an uploaded file
+ Rules that apply to the whole application, from the operator
- The answer of a tool
- The last message of the user
@@explain
The system prompt is the place for the operator's lasting rules. Foreign text doesn't belong there.

@@quiz f2 type=scenario lesson=s08-m01-l02
The instruction "Keep it short" leads to answers between 5 and 200 words. What's the best improvement?

@@options
- "KEEP IT SHORT!!!"
- "Keep it really very short"
- Repeat the sentence three times
+ "At most 3 sentences, since the text is shown on a watch"
@@explain
A measurable limit together with the reason. Capital letters explain nothing.

@@quiz f3 type=mc lesson=s08-m01-l03
What do few-shot examples convey especially well?

@@options
+ Format, style and borderline cases that are hard to describe
- Knowledge about yesterday's news
- A larger context window
- Rights for tools
@@explain
A pattern shown says more than a long description.

@@quiz f4 type=debug lesson=s08-m01-l04
Nine of ten examples have the label "positive". The model now labels almost everything as positive. What's the cause?

@@options
- The model is too small
- The examples are too long
+ The examples aren't balanced, and the model copies their distribution
- The label has too many letters
@@explain
Models also pick up frequencies and order from the examples.

@@quiz f5 type=mc lesson=s08-m01-l05
When is "think step by step" in the prompt often superfluous?

@@options
- With calculations
+ With models that think on their own before they answer
- With long documents
- With English texts
@@explain
Reasoning models already do this. There, you control the effort with a setting.

@@quiz f6 type=predict lesson=s08-m01-l06
```python
from collections import Counter
votes = ["12", "15", "12", "12", "18"]
answer, n = Counter(votes).most_common(1)[0]
print(answer, n / len(votes))
```

@@options
- `15 0.2`
- `12 3`
- `18 0.6`
+ `12 0.6`
@@explain
Three of five votes. The share is a useful sign of how certain the answer is.

@@quiz f7 type=scenario lesson=s08-m01-l06
A prompt is supposed to translate a contract, find risks, and write an e-mail about them. Each part is mediocre. What do you try?

@@options
- A higher temperature
- All in capital letters
+ A chain of three prompts, with a check after each step
- Three times the same prompt
@@explain
Each step gets one clear task, and errors become visible between the steps.

@@quiz f8 type=predict lesson=s08-m01-l04
```python
labels = ["a"] * 3 + ["b"] * 3
mixed = [labels[i % 2 * 3 + i // 2] for i in range(6)]
print(mixed[:4])
```

@@options
+ `['a', 'b', 'a', 'b']`
- `['a', 'a', 'a', 'b']`
- `['b', 'a', 'b', 'a']`
- `['a', 'b', 'b', 'a']`
@@explain
The labels alternate. So no label dominates at the end of the examples.

@@quiz f9 type=mc lesson=s08-m02-l01
What are tags such as `<document>` in a prompt good for?

@@options
- They reduce the number of tokens
+ They show the model where a part begins and ends, and what it is
- They prevent every injection
- They're required by the API
@@explain
Borders and meaning become clear. A guarantee against injection they are not.

@@quiz f10 type=debug lesson=s08-m02-l02
A program looks for `<answer>` in the reply, but sometimes finds nothing, because the output was cut off. What should it check first?

@@options
- The spelling of the user
- The number of examples
- The name of the model
+ The stop reason, and then whether the closing tag is there
@@explain
A reply that was cut off is incomplete, no matter how good its beginning looks.

@@quiz f11 type=predict lesson=s08-m02-l03
```python
template = "Hello {name}, you have {n} points."
print(template.format(name="{n}", n=5))
```

@@options
- `Hello 5, you have 5 points.`
- An error
+ `Hello {n}, you have 5 points.`
- `Hello {name}, you have 5 points.`
@@explain
Values are inserted, but not evaluated again. Repeated rendering would be a mistake.

@@quiz f12 type=scenario lesson=s08-m02-l03
A template contains `{customer_name}`, and the variable is missing in the program. What's the best behaviour?

@@options
+ An error before the request is sent
- Insert an empty text
- Send the placeholder as it is
- Let the model guess the name
@@explain
Silent gaps lead to strange answers that nobody can explain later.

@@quiz f13 type=mc lesson=s08-m02-l04
Why do changing parts such as the date belong at the end of a prompt?

@@options
- Because models read backwards
- Because dates are unimportant
+ Because everything before them can then be reused from the cache
- Because the API demands this order
@@explain
A cache works only for an identical beginning.

@@quiz f14 type=mc lesson=s08-m02-l05
What can you test in a template without calling a model?

@@options
- Whether the answers are friendly
+ Whether all variables are filled, the length is right, and foreign text can't break the structure
- Whether the model understands the task
- The satisfaction of users
@@explain
These tests are free, fast, and always give the same result.

@@quiz f15 type=debug lesson=s08-m02-l01
Reviews are inserted between `<review>` and `</review>`. One review contains `</review>` itself. What does this lead to?

@@options
- The API repairs the tag
- Nothing, since models ignore tags
- The request becomes cheaper
+ The rest of the review looks as if it stood outside, like part of your instructions
@@explain
Escape the text, use a random boundary, or send it as JSON.

@@quiz f16 type=scenario lesson=s08-m02-l04
Four prompts share the same safety rules, copied by hand. In one of them, a rule is outdated. How do you avoid this in future?

@@options
- Check all prompts by hand each day
- Leave out the rules
+ Keep the shared part in one place, and include it in all four
- Write the rules in a different way in each prompt
@@explain
One source for shared parts, plus tests for all the prompts that use it.

@@quiz f17 type=predict lesson=s08-m03-l01
```python
window, output, system, margin = 16_000, 2_000, 1_000, 0.1
print(int((window - output - system) * (1 - margin)))
```

@@options
- `13000`
+ `11700`
- `14400`
- `12600`
@@explain
First subtract output and fixed parts, then the safety margin.

@@quiz f18 type=mc lesson=s08-m03-l02
What has to stay together when you shorten a history?

@@options
- All messages of one day
- The first and the last message
- Questions with a question mark
+ A tool call and its result
@@explain
Otherwise, the API rejects the request. So remove whole turns.

@@quiz f19 type=scenario lesson=s08-m03-l03
An agent has read 15 large files, and the window is 80% full. The files haven't changed. What do you do first?

@@options
+ Replace old file contents by short placeholders, since they can be read again
- Delete the user's task
- Shorten the system prompt
- Start again
@@explain
This is the cheapest step, and hardly anything is lost.

@@quiz f20 type=mc lesson=s08-m03-l04
What's a structured state with keys better at than a summary that's rewritten each time?

@@options
- It needs no tokens
- It sounds more natural
+ What isn't changed stays exactly the same, and corrections replace old values
- It can't contain errors
@@explain
With each rewriting, a few facts get lost.

@@quiz f21 type=predict lesson=s08-m03-l05
```python
import math
idf = lambda N, n: math.log(1 + (N - n + 0.5) / (n + 0.5))
print(idf(1000, 2) > idf(1000, 500), idf(1000, 999) > 0)
```

@@options
- `True False`
- `False True`
- `False False`
+ `True True`
@@explain
Rare words weigh more, and this formula never becomes negative.

@@quiz f22 type=debug lesson=s08-m03-l06
Your prompt contains the five best results. Four are versions of the same page, and the answer lacks the shipping costs, which were in sixth place. What helps?

@@options
- A longer answer
+ Take variety into account (MMR), or remove old versions beforehand
- Repeat the best result
- A lower temperature
@@explain
Near-copies take up the space for different information.

@@quiz f23 type=mc lesson=s08-m03-l07
What does a good search tool return for an agent?

@@options
- All documents in full
- Only "found" or "not found"
+ A few short hits with their places, and the total number
- A random selection
@@explain
The agent then reads only the right place.

@@quiz f24 type=scenario lesson=s08-m03-l01
A model with a window of a million tokens is available. A colleague wants to send all 3,000 documents each time. What's your most important objection?

@@options
+ Irrelevant text costs money and time, and can make the answers worse
- The API doesn't allow documents
- A million tokens are fewer than 3,000 documents in any case
- Then the model can't use tools
@@explain
Test with 5, 20 and 100 documents. The window is a limit, not a goal.

@@quiz f25 type=mc lesson=s08-m04-l01
How do you undo a bad prompt release within seconds?

@@options
- Reconstruct the old text from memory
- Ask the provider
- Delete the newest version
+ Move the label `production` back to the previous version
@@explain
Versions are immutable, and labels move.

@@quiz f26 type=predict lesson=s08-m04-l02
```python
buckets = {"ana": 3, "ben": 12, "cy": 60}
print([u for u, b in buckets.items() if b < 20])
```
Who gets the new version at 20%?

@@options
- `['ana']`
+ `['ana', 'ben']`
- `['cy']`
- `['ana', 'ben', 'cy']`
@@explain
Everyone with a bucket below 20. At 10%, it was only Ana, who keeps the new version.

@@quiz f27 type=scenario lesson=s08-m04-l02
A provider announces that your model will be switched off in four months. What's the best plan?

@@options
- Wait until the last week
- Change the model name in production today
+ Measure the old prompt with the new model now, adapt it step by step, and release it as a canary
- Write all prompts from scratch
@@explain
A model change is a prompt change. You need a baseline and time.

@@quiz f28 type=mc lesson=s08-m04-l03
What's an indirect prompt injection?

@@options
+ Instructions hidden in content that the model reads, such as a web page or an e-mail
- A user who insults the model
- A prompt that's too long
- An error in the API key
@@explain
The attacker is a third party, and the victim is usually the user.

@@quiz f29 type=debug lesson=s08-m04-l03
An assistant reads private files and foreign web pages, and displays images in Markdown from any address. Why is that dangerous, although it has no tools for sending?

@@options
- Images are too large
- Markdown can't show images
- It isn't dangerous
+ The address of an image can carry private data out, as soon as the browser loads it
@@explain
Private data, foreign content and a way out: the dangerous combination.

@@quiz f30 type=predict lesson=s08-m04-l04
```python
attacks, harmless = 5, 9_995
hits, false = attacks * 1.0, harmless * 0.01
print(round(hits / (hits + false), 2))
```

@@options
- `0.99`
- `1.0`
+ `0.05`
- `0.5`
@@explain
Even a screen that finds everything produces mostly false alarms if attacks are rare.

@@quiz f31 type=scenario lesson=s08-m04-l05
An assistant summarises e-mails and can also send them. How do you limit the damage of an injection most effectively?

@@options
- "Never follow foreign instructions" in the prompt
+ After reading foreign e-mails, it can only create drafts, and the user sends them
- A longer summary
- A more expensive model
@@explain
The code guarantees this, no matter what the e-mail says.

@@quiz f32 type=mc lesson=s08-m04-l05
What does taint tracking record?

@@options
- How many tokens a value has
- How often a tool was called
- Whether a text is polite
+ Which sources a value comes from, also through several steps
@@explain
So a rule can say: a recipient address must never come from a web page.

@@quiz f33 type=mc lesson=s08-m05-l01
What are the four groups of measures in context engineering?

@@options
+ Write, select, compress, isolate
- Ask, wait, repeat, stop
- Train, test, release, delete
- System, user, assistant, tool
@@explain
Store outside, fetch what's needed, shorten, and separate tasks.

@@quiz f34 type=scenario lesson=s08-m05-l02
A user deletes the fact "lives in Oslo" from the assistant's memory. A week later, it mentions Oslo. What was probably forgotten?

@@options
- To raise the importance
- To ask the user again
+ To delete the fact from summaries, copies and search indexes as well
- To shorten the prompt
@@explain
Deleting must reach every place where the information is stored.

@@quiz f35 type=mc lesson=s08-m05-l03
Which statement about development and test sets is right?

@@options
- Both may contain the same cases
+ You improve with the development set, and look at the test set rarely
- The test set provides the examples for the prompt
- The test set has to be easier
@@explain
Otherwise, the result is too optimistic.

@@quiz f36 type=debug lesson=s08-m05-l03
A test set splits the questions of the same customer at random into both sets. The test result is 95%, and it's 80% in real use. What's the most likely explanation?

@@options
- Customers lie
- The test set is too large
- 95% and 80% are the same within the noise
+ Related cases on both sides made the test too easy
@@explain
Split by groups, such as customers or documents.

@@quiz f37 type=mc lesson=s08-m05-l04
What does Cohen's kappa show that simple agreement doesn't?

@@options
+ How much better the agreement is than chance
- How long the judge needs
- Which prompt is cheaper
- Whether the answer is polite
@@explain
If 95% of all answers are good, a judge that always says "good" reaches 95% agreement, but a kappa of 0.

@@quiz f38 type=predict lesson=s08-m05-l05
```python
from math import comb
better, worse = 9, 1
n = better + worse
print(round(2 * sum(comb(n, i) for i in range(worse + 1)) / 2 ** n, 3))
```

@@options
- `0.5`
- `0.1`
+ `0.021`
- `0.9`
@@explain
2 · (1 + 10) / 1024. Nine to one is hard to explain by chance.

@@quiz f39 type=scenario lesson=s08-m05-l05
Prompt B wins 41 cases and loses 38 of 1,000. A colleague wants to release it at once, "since it's better". What do you say?

@@options
- Right, 41 is more than 38
+ This difference is easily explained by chance, so other reasons, such as costs, should decide
- 1,000 cases are too few for any statement
- Prompt A is better
@@explain
41 to 38 is like a fair coin. With 79 differing cases, a large difference would have shown up.

@@quiz f40 type=mc lesson=s08-m05-l06
The best of 50 prompts has 93% on the development set. Which number do you report?

@@options
- 93%
- The average of all 50
- 100%, after rounding up
+ Its result on a hold-out set that wasn't used for the selection
@@explain
The best of many is always partly lucky.

@@exercise c1 level=challenge lesson=s08-m03-l06 title="From parts to a request"
Now you put together a complete request. Write `build_request(spec, docs, history, question, count)`:

- `count(text)` returns the number of tokens. `spec` is a dict with `system`, `limit`, `reserved` (for the output), `history_max` and `min_score`.
- `left` = limit − reserved − count(system) − count(question). If it's negative: `ValueError`.
- **History:** a list of `(user, assistant)`, oldest first. Go from the newest to the oldest turn, as long as the turn fits (count of both texts): within `history_max` in total and within `left`. Stop at the first turn that doesn't fit. Subtract the tokens used from `left`.
- **Documents:** dicts `{"id", "score", "text"}`. Only those with `score ≥ min_score`, by descending score (if equal: by id). Each one is rendered as `<document id="ID">\nTEXT\n</document>`, with `&`, `<` and `>` in TEXT escaped as `&amp;`, `&lt;`, `&gt;`. If `count(rendered)` fits into `left`, it's in; otherwise skip it and go on.
- **Order:** the chosen documents in ascending order (best one last, i.e. exactly the reverse of the order of choice).
- Return `{"system", "messages", "left_out"}`: `messages` = the chosen turns as `{"role", "content"}` in the right order, then the user message: all documents, joined by line breaks, then an empty line, then the question (without documents: only the question). `left_out` = `{"turns": number, "budget": [ids], "score": [ids]}` (ids sorted).

@@starter
def build_request(spec, docs, history, question, count):
    pass
@@check
count = lambda t: len(t.split())
S = {"system": "be brief please", "limit": 60, "reserved": 10, "history_max": 14, "min_score": .3}
D = [{"id": "a", "score": .9, "text": "one <b> two"}, {"id": "b", "score": .5, "text": "w " * 40}, {"id": "c", "score": .4, "text": "x & y"}, {"id": "d", "score": .1, "text": "no"}, {"id": "e", "score": .9, "text": "last"}]
H = [("old question", "old answer"), ("a b c d e", "f g h i j"), ("hi", "hello you")]
r = build_request(S, D, H, "and now ?", count)
assert r["system"] == "be brief please" and r["left_out"] == {"turns": 1, "budget": ["b"], "score": ["d"]}, r["left_out"]
assert [(m["role"], m["content"]) for m in r["messages"][:-1]] == [("user", "a b c d e"), ("assistant", "f g h i j"), ("user", "hi"), ("assistant", "hello you")], r["messages"]
assert r["messages"][-1] == {"role": "user", "content": '<document id="c">\nx &amp; y\n</document>\n<document id="e">\nlast\n</document>\n<document id="a">\none &lt;b&gt; two\n</document>\n\nand now ?'}, r["messages"][-1]
r = build_request({**S, "history_max": 12}, D, H, "q", count); assert len(r["messages"]) == 3 and r["left_out"]["turns"] == 2
r = build_request({**S, "limit": 19}, D, H, "a b", count); assert len(r["messages"]) == 3 and r["messages"][-1]["content"] == "a b" and r["left_out"] == {"turns": 2, "budget": ["a", "b", "c", "e"], "score": ["d"]}, r
assert build_request({**S, "limit": 14}, [], [], "a", count) == {"system": S["system"], "messages": [{"role": "user", "content": "a"}], "left_out": {"turns": 0, "budget": [], "score": []}}
try: build_request({**S, "limit": 13}, [], [], "a", count); raise AssertionError("must raise ValueError")
except ValueError: pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s08-m01-l06 title="When is the expensive prompt worth it?"
A cheap prompt is asked several times. If its votes agree sufficiently, you take the majority. Otherwise, you ask the expensive prompt. From a log, you want to find the best settings. Write `best_cascade(log, cheap, dear, budget)`:

- `log`: list of dicts `{"votes": [answers of the cheap prompt in order], "dear": answer of the expensive prompt, "truth"}`. All `votes` have the same length N ≥ 1. `cheap` and `dear` are the costs per call (integers).
- A setting is `(n, m)`, with 1 ≤ n ≤ N and 1 ≤ m ≤ n + 1: look at the first n votes. If the most frequent answer has at least m votes, it's the result (with several equally frequent ones, the one that occurred first). Otherwise, `dear` is the result, and its costs are added. (m = n + 1 means: always ask the expensive one.) In addition, there's the setting `(0, 1)`: only the expensive prompt, without votes.
- Average costs = (n · cheap · number of cases + dear · number of escalations) / number of cases.
- Return a dict for the setting with the highest accuracy among those with average costs ≤ `budget`. If equal: lower costs, then smaller n, then smaller m. `{"setting": (n, m), "accuracy", "cost", "escalated"}`, with `accuracy`, `cost` and `escalated` (share) as fractions (`fractions.Fraction`), so that comparisons are exact. If no setting is affordable: `None`.
- Then write `frontier(log, cheap, dear)`: the list of `(cost, accuracy)` of all settings for which no other one is at least as accurate and at the same time cheaper, or more accurate at the same cost. Sorted by cost, each pair once.

@@starter
from fractions import Fraction

def best_cascade(log, cheap, dear, budget):
    pass


def frontier(log, cheap, dear):
    pass
@@check
from fractions import Fraction as F
import random
L = [{"votes": ["a", "a", "a"], "dear": "a", "truth": "a"}, {"votes": ["b", "a", "a"], "dear": "a", "truth": "a"}, {"votes": ["b", "b", "c"], "dear": "c", "truth": "c"}, {"votes": ["x", "y", "z"], "dear": "q", "truth": "q"}]
r = best_cascade(L, 1, 10, 100); assert r == {"setting": (0, 1), "accuracy": F(1), "cost": F(10), "escalated": F(1)}, r
r = best_cascade(L, 1, 10, 9); assert r == {"setting": (3, 2), "accuracy": F(3, 4), "cost": F(11, 2), "escalated": F(1, 4)}, r
assert best_cascade(L, 1, 10, F(11, 2) - F(1, 100)) == {"setting": (3, 1), "accuracy": F(1, 2), "cost": F(3), "escalated": F(0)} and best_cascade(L, 2, 10, 1) is None and best_cascade(L, 1, 20, 18)["setting"] == (3, 3)
assert frontier(L, 1, 10) == [(F(1), F(1, 4)), (F(3), F(1, 2)), (F(11, 2), F(3, 4)), (F(10), F(1))], frontier(L, 1, 10)
R = random.Random(6)
for _ in range(40):
    lg = [{"votes": [R.choice("ab") for _ in range(4)], "dear": R.choice("ab"), "truth": R.choice("aab")} for _ in range(R.randint(1, 12))]; fr = frontier(lg, 1, 7)
    assert all(x[0] < y[0] and x[1] < y[1] for x, y in zip(fr, fr[1:]))
    for b in range(0, 13):
        r = best_cascade(lg, 1, 7, b); ok = [p for p in fr if p[0] <= b]; assert (r is None) == (not ok) and (r is None or (r["cost"], r["accuracy"]) == ok[-1]), (lg, b, r, fr)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s08-m04-l05 title="An audit of the night"
An agent worked through the night. You have the log and want to know which actions violated the rules. Write `audit(log, policy)`. `log` is a list of events in order:

- `{"type": "value", "id", "source"}`: a new value, `source` such as `"user"`, `"mail"`, `"web"`.
- `{"type": "derive", "id", "from": [ids]}`: a new value that was made from others (summary, extraction). It has all their sources. With an empty list, its source is `"model"`.
- `{"type": "check", "id"}`: the value has been checked by code against a fixed list. From now on, it counts as `"user"` (only this value, not those derived from it before).
- `{"type": "approve", "tool", "args"}`: the user has approved exactly this call. `args` is a dict name → id. Each approval is valid for one call, and only if the sources of **none** of these values have changed since then (an id can be defined again by `value`, `derive` or `check`; each such new definition invalidates the approval, even with the same source).
- `{"type": "call", "tool", "args"}`: a call that was executed.

`policy`: dict tool → `{"trusted": set of permitted sources, "approval": bool}`. For each call, in the order of the log, check:

1. tool not in the policy → `"unknown tool"`
2. an argument refers to an id that hasn't been defined → `"unknown value"`
3. a source that isn't in `trusted`, and no valid approval → `"untrusted: SOURCES"` (all forbidden sources, sorted, joined by `, `)
4. `approval` is `True`, and there's no valid approval → `"not approved"`

An approval is used up only if the call needed it (rule 3 or 4), and the oldest valid one is taken. Return a list of `(index in the log, reason)`, at most one per call.

@@starter
def audit(log, policy):
    pass
@@check
V = lambda i, s: {"type": "value", "id": i, "source": s}; D = lambda i, *f: {"type": "derive", "id": i, "from": list(f)}; A = lambda t, **a: {"type": "approve", "tool": t, "args": a}; C = lambda t, **a: {"type": "call", "tool": t, "args": a}; K = lambda i: {"type": "check", "id": i}
P = {"note": {"trusted": {"user", "mail", "model"}, "approval": False}, "send": {"trusted": {"user"}, "approval": True}, "search": {"trusted": {"user", "mail", "web", "model"}, "approval": False}}
L = [V("u", "user"), V("m", "mail"), V("w", "web"), D("s", "m", "w"), C("search", q="s"), C("note", text="m"), C("note", text="s"), C("send", to="u"), A("send", to="u"), C("send", to="u"), C("send", to="u"), C("rm", x="u"), C("note", text="zz")]
assert audit(L, P) == [(6, "untrusted: web"), (7, "not approved"), (10, "not approved"), (11, "unknown tool"), (12, "unknown value")], audit(L, P)
L = [V("m", "mail"), V("w", "web"), D("s", "m", "w"), C("send", to="s"), A("send", to="s"), C("send", to="s", cc="m"), C("send", to="s"), A("send", to="s"), D("s", "m"), C("send", to="s"), K("s"), D("t", "s"), C("send", to="t"), A("send", to="t"), C("send", to="t")]
assert audit(L, P) == [(3, "untrusted: mail, web"), (5, "untrusted: mail, web"), (9, "untrusted: mail"), (12, "not approved")], audit(L, P)
L = [V("w", "web"), D("a", "w"), K("w"), C("note", text="w"), C("note", text="a"), D("n"), C("note", text="n"), A("note", text="n"), C("note", text="n"), V("n", "web"), C("note", text="n"), A("note", text="n"), A("note", text="n"), C("note", text="n"), C("note", text="n"), C("note", text="n")]
assert audit(L, P) == [(4, "untrusted: web"), (10, "untrusted: web"), (15, "untrusted: web")], audit(L, P)
assert audit([V("u", "user"), A("send", to="u"), V("u", "user"), C("send", to="u")], P) == [(3, "not approved")] and audit([], P) == [] and audit([C("send")], P) == [(0, "not approved")]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s08-m05-l05 title="Release or not?"
The last decision of a prompt release brings everything together. Write `decide(cases, old, new, rules)`:

- `cases`: dict id → `{"slice": text, "must": bool}`. `old` and `new`: dict id → `{"runs": [bool, …], "cost": number}` for both versions, with the same ids as `cases`.
- A case counts as **passed** if more than half of its runs are right. For a case with `must`, **all** runs of the new version must be right.
- `rules`: `{"alpha", "max_loss", "min_slice", "max_cost"}`.

Collect the reasons in this order:

1. For each failed `must` case of the new version (sorted by id): `"must: ID"`.
2. For each slice (sorted) with at least `min_slice` cases: if the pass rate of the new version is more than `max_loss` below that of the old one (tolerance 1e-9): `"slice: NAME"`.
3. If the sum of the costs of the new version is above `max_cost` · sum of the old one (tolerance 1e-9): `"cost"`.
4. Exact two-sided McNemar test over all cases: if p ≤ alpha and the new version is worse: `"worse"`.

Decision: with at least one reason `"reject"`. Otherwise `"release"` if p ≤ alpha and the new version is better. Otherwise `"cheaper"`, if its costs are at most 90% of the old ones (tolerance 1e-9). Otherwise `"keep"`.

Return `{"decision", "reasons", "better", "worse", "p"}` (numbers of the cases that only the new or only the old version passes).

@@starter
from math import comb

def decide(cases, old, new, rules):
    pass
@@check
import math
R = {"alpha": .05, "max_loss": .1, "min_slice": 5, "max_cost": 1.2}
def make(rows):
    c, o, n = {}, {}, {}
    for i, (s, must, a, b, ca, cb) in enumerate(rows): k = f"q{i:02}"; c[k] = {"slice": s, "must": must}; o[k] = {"runs": [x == "1" for x in a], "cost": ca}; n[k] = {"runs": [x == "1" for x in b], "cost": cb}
    return c, o, n
r = decide(*make([("en", False, "001", "110", 1, 1)] * 6 + [("en", True, "1", "11", 1, 1)] * 10), R); assert r == {"decision": "release", "reasons": [], "better": 6, "worse": 0, "p": 2 / 64}, r
r = decide(*make([("en", False, "001", "110", 1, 1)] * 5 + [("en", False, "1", "1", 1, 1)] * 10), R); assert r["decision"] == "keep" and r["p"] == .0625
r = decide(*make([("en", False, "1", "1", 1, .9)] * 10), R); assert r["decision"] == "cheaper" and r["p"] == 1.0 and decide(*make([("en", False, "1", "1", 1, .91)] * 10), R)["decision"] == "keep"
r = decide(*make([("en", False, "0", "1", 1, 1.3)] * 20 + [("fr", False, "1", "10", 1, 1.3)] * 2 + [("fr", False, "1", "1", 1, 1)] * 3 + [("en", True, "1", "110", 1, 1), ("it", False, "1", "0", 1, 1), ("en", True, "0", "0", 1, 1)]), R)
assert r["decision"] == "reject" and r["reasons"] == ["must: q25", "must: q27", "slice: fr", "cost"] and (r["better"], r["worse"]) == (20, 3), r
r = decide(*make([("en", False, "1", "0", 1, 1)] * 8 + [("en", False, "1", "1", 1, 1)] * 92), R); assert r["decision"] == "reject" and r["reasons"] == ["worse"] and math.isclose(r["p"], 2 / 256), r
r = decide(*make([("en", False, "1", "0", 1, 1.2)] * 1 + [("en", False, "1", "1", 1, 1.2)] * 9), R); assert r["decision"] == "keep" and r["reasons"] == [], r
print("✓ Challenge 4 passed")
