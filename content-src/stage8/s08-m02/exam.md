@@meta
id: s08-m02-exam
title: "Structured Prompts & Templates Exam"

@@section intro
This exam checks whether you can separate instructions from data, agree on output formats, render and compose templates safely, and test all of this without a model.

- **Part A:** 21 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s08-m02-l01
Which statement about tags in prompts is right?

@@options
- Only certain tag names work
+ Clear, consistent names help, and no name has a special power
- Tags must follow an official XML schema
- Tags make instructions inside them harmless
@@explain
Tags make borders and meaning visible. They're not a protection by themselves.

@@quiz x2 type=predict lesson=s08-m02-l01
```python
t = "1 < 2 & 3"
print(t.replace("&", "&amp;").replace("<", "&lt;"))
```

@@options
- `1 &amp;lt; 2 &amp; 3`
- `1 < 2 &amp; 3`
+ `1 &lt; 2 &amp; 3`
- `1 &lt; 2 & 3`
@@explain
`&` first, then `<`. So nothing is escaped twice.

@@quiz x3 type=scenario lesson=s08-m02-l01
You insert source code into a prompt. After escaping, the model copies `&lt;` into its answers. What's a good solution?

@@options
- Escape twice
- Remove all `<` from the code
- Tell the model that it's wrong
+ Leave the code unchanged, and frame it with a random boundary or send it as a tool result
@@explain
Code must stay as it is. So the frame has to be impossible to guess.

@@quiz x4 type=mc lesson=s08-m02-l01
Where does the question belong in a prompt with 100 pages of documents?

@@options
+ At the end, after the documents
- In the middle
- Only at the beginning
- In the file name of a document
@@explain
Documents first, question last. That's what all three large providers recommend (December 2026).

@@quiz x5 type=mc lesson=s08-m02-l02
Which part belongs to an output contract?

@@options
- The price per token
- The name of the user
+ What the output looks like if the question can't be answered
- The number of documents
@@explain
Form, allowed values, the no-answer case, and the reaction to errors.

@@quiz x6 type=debug lesson=s08-m02-l02
A parser takes the first number from the text. For the answer "Of 3 invoices, the total is 480", it returns 3. What's the right fix?

@@options
+ Agree on a marked place for the result, and read only this
- Take the last number instead
- Take the largest number
- Ask for shorter answers
@@explain
The other rules only fail with other sentences.

@@quiz x7 type=scenario lesson=s08-m02-l02
An answer should contain a page of Markdown text with code, and two labels. Which form is the most robust?

@@options
- One JSON object with the Markdown as a string
+ The text in one tag, and each label in a tag of its own
- Free text with the labels in the last sentence
- Two separate languages
@@explain
Long texts with quotes and line breaks suffer from JSON escaping.

@@quiz x8 type=mc lesson=s08-m02-l02
The stop reason says `stop_sequence`, and `</email>` is missing at the end. What does that mean?

@@options
- The answer is broken
- The output limit was reached
- The model has forgotten the tag
+ That's normal: the stop text itself isn't part of the output
@@explain
Append it before parsing.

@@quiz x9 type=mc lesson=s08-m02-l03
What's the danger of `template.format(user=user)` with a template from a customer?

@@options
- It's slow
+ The template can read attributes of the object, such as `{user.password}`
- It can only insert numbers
- It deletes the object
@@explain
Pass plain values only, or use a renderer without access to attributes.

@@quiz x10 type=predict lesson=s08-m02-l03
```python
import re
v = {"a": "{{b}}", "b": "2"}
print(re.sub(r"\{\{(\w+)\}\}", lambda m: v[m[1]], "{{a}}-{{b}}"))
```

@@options
- `2-2`
- `{{a}}-2`
+ `{{b}}-2`
- `{{b}}-{{b}}`
@@explain
One pass: the inserted text isn't searched again.

@@quiz x11 type=debug lesson=s08-m02-l03
The model writes: "The contract isn't quite clear, but probably …". The log shows an empty contract section. What should have happened?

@@options
+ Rendering should have failed because the value was missing
- The model should have asked more politely
- The template should contain a default contract
- The temperature should be lower
@@explain
A strict renderer stops before the call.

@@quiz x12 type=mc lesson=s08-m02-l03
Why does a good renderer refuse a Python `set` as a value?

@@options
- Sets can't contain text
- Sets are too large
- Sets are always empty
+ Its order isn't fixed, so the prompt could differ from process to process
@@explain
That harms the cache, snapshots and comparisons. Sort it into a list first.

@@quiz x13 type=mc lesson=s08-m02-l04
What's the main reason to keep conditions in code instead of in the template?

@@options
- Templates can't contain conditions
+ Code can be tested, and the template stays readable
- The model reads conditions wrongly
- Conditions cost tokens
@@explain
The template only gets a simple flag.

@@quiz x14 type=scenario lesson=s08-m02-l04
Two prompts contain a similar paragraph about tone. One is for e-mails, the other for chat. Should it become a shared part?

@@options
- Yes, always share everything
- Yes, if a script finds it
+ Not necessarily: they may need to develop separately
- No, parts are forbidden for tone
@@explain
Share what must stay equal, not what's similar by chance.

@@quiz x15 type=debug lesson=s08-m02-l04
Since the section `customer` was moved from place 5 to place 2, the cache hit rate fell from 90% to 15%. Why?

@@options
- The section became longer
- Customers write more
- The cache was deleted
+ Everything after the customer text now differs between customers
@@explain
Only the identical beginning can be shared.

@@quiz x16 type=predict lesson=s08-m02-l04
```python
parts = {"a": "x {b}", "b": "y"}
print(parts["a"].replace("{b}", parts["b"]))
```

@@options
+ `x y`
- `x {b}`
- `x b`
- `y`
@@explain
The reference is replaced by the text of the shared part.

@@quiz x17 type=mc lesson=s08-m02-l05
Which error does a contract test find without a model?

@@options
- The instruction is hard to understand
- The model is too small
+ An example in the prompt shows a label that the parser doesn't know
- The users ask other questions than expected
@@explain
It sends all example answers through your own parser.

@@quiz x18 type=mc lesson=s08-m02-l05
Which statement is a useful property for tests with random values?

@@options
- "The prompt is good."
+ "The inserted value can be recovered exactly from the prompt."
- "The model answers in English."
- "The prompt has 500 characters."
@@explain
It must hold for each value, so any random value can test it.

@@quiz x19 type=scenario lesson=s08-m02-l05
Your snapshot tests fail every day, although nobody changes anything. The prompt contains "Today is 22 December 2026". What do you do?

@@options
- Switch the tests off
- Update the snapshots daily
- Remove the test for this prompt
+ Pass the date as a variable, and use a fixed date in the test
@@explain
Tests need fixed inputs. In production, the date belongs near the end of the prompt.

@@quiz x20 type=debug lesson=s08-m02-l05
An error appears only for reviews with an emoji and 9,000 characters. How do you find the cause fastest?

@@options
+ Shorten the input step by step as long as the error remains
- Read all 9,000 characters
- Forbid emojis
- Ask the model
@@explain
The smallest failing input usually shows the reason at once.

@@quiz x21 type=mc lesson=s08-m02-l05
All offline tests are green. What do you know?

@@options
- The answers are good
- The prompt is better than the old one
+ The prompt is built as intended, but the quality of the answers is still open
- The model isn't needed any more
@@explain
Quality needs a test set and a model (Module 5).

@@exercise c1 level=challenge lesson=s08-m02-l01 title="Read a structured prompt back"
Write `parse_prompt(text)` that turns a structured prompt into a tree, and `to_text(nodes)` that writes it again.

A node is either a text (`str`) or a dict `{"tag", "attrs", "children"}`. Grammar:

- Opening tag: `<name>` or `<name a="1" b="x y">`. Names: lower-case letters, digits, `_`; first a letter. Attributes are separated by one space; values stand in double quotes and don't contain `"`, `<` or `>`.
- Closing tag: `</name>`. Every tag must be closed in the right order.
- Everything else is text. A `<` that doesn't begin a valid tag raises `ValueError`, and so do wrong nesting, unclosed tags, a stray closing tag and an attribute that occurs twice. A `>` in the text is allowed.
- In texts and attribute values, `&lt;`, `&gt;`, `&quot;` and `&amp;` are decoded, each exactly once (`&amp;lt;` becomes `&lt;`). Any other `&` stays as it is.
- Neighbouring texts are one node, and empty texts don't occur. White space is kept.

`to_text` escapes `&`, `<` and `>` in texts, and also `"` in attribute values. So `parse_prompt(to_text(nodes)) == nodes` must hold for each tree in normal form (no empty or neighbouring texts). It must work for a nesting depth of 5,000: don't use recursion.

@@starter
def parse_prompt(text):
    pass


def to_text(nodes):
    pass
@@check
N = lambda tag, *children, **attrs: {"tag": tag, "attrs": attrs, "children": list(children)}
assert parse_prompt("Hi\n<doc id=\"1\" src=\"a &quot;b&quot;\">x &lt; y<b></b> > &amp;lt; & z</doc>") == ["Hi\n", N("doc", "x < y", N("b"), " > &lt; & z", id="1", src='a "b"')], parse_prompt("Hi\n<doc id=\"1\" src=\"a &quot;b&quot;\">x &lt; y<b></b> > &amp;lt; & z</doc>")
assert parse_prompt("") == [] and parse_prompt("a > b") == ["a > b"] and parse_prompt("<a1></a1>") == [N("a1")] and parse_prompt('<a k=""></a>') == [N("a", k="")]
assert to_text([N("a", "1 < 2 & \"3\"", k='"<')]) == '<a k="&quot;&lt;">1 &lt; 2 &amp; "3"</a>', to_text([N("a", "1 < 2 & \"3\"", k='"<')])
for bad in ("a < b", "<a>", "</a>", "<a><b></a></b>", "<A></A>", "<a x=1></a>", '<a x="1" x="2"></a>', "<a >x</a>", "<1></1>", '<a  x="1"></a>', "<a></a >", "<"):
    try: parse_prompt(bad); raise AssertionError(f"must raise ValueError: {bad}")
    except ValueError: pass
import random
R = random.Random(5)
def tree(d):
    out = []
    for _ in range(R.randint(0, 4)):
        if (not out or isinstance(out[-1], dict)) and R.random() < .5: out.append("".join(R.choice("a<>&\";lt qmp\n") for _ in range(R.randint(1, 8))))
        elif d: out.append({"tag": R.choice(["a", "b_1"]), "attrs": {k: R.choice(["", "x\"<&lt;", "&amp;quot; >"]) for k in R.sample(["p", "q"], R.randint(0, 2))}, "children": tree(d - 1)})
    return out
for _ in range(400):
    t = tree(3); assert parse_prompt(to_text(t)) == t, t
deep = "<a>" * 5000 + "x" + "</a>" * 5000; assert to_text(parse_prompt(deep)) == deep
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s08-m02-l02 title="Read the answer while it arrives"
Users should see the text of an answer at once, but only the part inside `<reply>…</reply>`. The rest (such as `<notes>` for your program) must never be shown. The answer arrives in pieces of any size. Write a class `ReplyStream(tags, show)`:

- `tags` is the list of tag names in the contract, `show` the name of the visible one. The tags don't contain each other and have no attributes.
- `feed(piece)` returns the new visible text (possibly `""`). Show text **as early as possible**, but never a part of the tag `</reply>`: hold back only the longest end of the visible text that could be the beginning of `</reply>`.
- Leading line breaks and spaces of the visible part are never shown. White space is otherwise shown at once.
- Outside the tags, only white space is allowed. Other text is ignored, but counted in `self.stray` (number of characters without white space). An incomplete tag at the end isn't counted until it's clear what it is. A text such as `<other>` or `< 3` outside the tags is stray text.
- Inside a tag, everything up to its closing tag is content, even `<notes>`.
- `finish()` returns `(values, problems)`: `values` maps each complete tag to its stripped content; `problems` is a sorted list of `"missing NAME"` (never opened), `"unclosed NAME"`, and `"repeated NAME"` (opened again after it was complete: the content is ignored and never shown, and the first one counts). Text held back at the end is lost for the display if the visible tag isn't closed. The rest of an incomplete tag outside is counted as stray.

The results mustn't depend on how the answer is cut into pieces.

@@starter
class ReplyStream:
    def __init__(self, tags, show):
        self.stray = 0

    def feed(self, piece):
        pass

    def finish(self):
        pass
@@check
def run(text, cuts=None, tags=("notes", "reply")):
    s = ReplyStream(list(tags), "reply"); out = [s.feed(p) for p in (cuts or [text])]; return "".join(out), s.finish(), s.stray, out
A = "Sure!\n<notes>a <reply>x</notes>\n<reply>\n Hi <b> & </rep you.\n</reply> end"
v, (vals, probs), stray, _ = run(A); assert v == "Hi <b> & </rep you.\n" and vals == {"notes": "a <reply>x", "reply": "Hi <b> & </rep you."} and probs == [] and stray == 8, (v, vals, probs, stray)
assert run(A, list(A))[:3] == run(A)[:3]
for i in range(len(A)):
    for j in range(i, len(A), 7): assert run(A, [A[:i], A[i:j], A[j:]])[:3] == run(A)[:3], (i, j)
o = run("", ["<rep", "ly> ", " a", "b<", "/", "reply", "x</reply>"])[3]; assert o == ["", "", "a", "b", "", "", "</replyx"], o
o = run("", ["<reply>a</reply", ">"])[3]; assert o == ["a", ""]
v, (vals, probs), stray, _ = run("<reply>one</reply><reply>two</reply><notes>x"); assert v == "one" and vals == {"reply": "one"} and probs == ["repeated reply", "unclosed notes"] and stray == 0, (v, vals, probs)
v, (vals, probs), stray, _ = run("x < 3 <other>y</other> <not"); assert (v, vals, probs) == ("", {}, ["missing notes", "missing reply"]) and stray == 3 + 16 + 4, stray
v, (vals, probs), stray, _ = run("<reply>abc</rep"); assert v == "abc" and probs == ["missing notes", "unclosed reply"] and vals == {} and stray == 0
v, r, stray, _ = run("<<reply>a</reply>"); assert v == "a" and stray == 1 and r[0] == {"reply": "a"}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s08-m02-l04 title="Order the sections for the cache"
A request is built from sections. Some of them have to stand in a certain order, but the rest is free. Find the order with the most cache hits. Write `best_order(sections, before, traffic)`:

- `sections`: dict name → number of tokens (at most 8 sections).
- `before`: list of pairs `(a, b)`: a must stand somewhere before b.
- `traffic`: list of requests in order of time; each one is a dict name → version (text). The same version means the same content. Each request contains all sections.

For an order, the cache works like this: a request reads the longest beginning (in whole sections) that has occurred in **any earlier** request: all versions up to this place must be identical in the same earlier request. `reused(order)` is the sum of the tokens read over all requests.

Return `(order, reused)` with the most reused tokens; if several orders are equal, the alphabetically smallest list. If the conditions can't be met, raise `ValueError`.

It must work for 8 sections with 1,000 requests in a few seconds. Trying all 40,320 orders with all requests is too slow: think about what the number of tokens read at a certain place depends on. (Hint: only on the **set** of the sections up to there.)

@@starter
def best_order(sections, before, traffic):
    pass
@@check
import time, random, itertools
def brute(sections, before, traffic):
    best = None
    for o in itertools.permutations(sorted(sections)):
        if any(o.index(a) > o.index(b) for a, b in before): continue
        seen, total = set(), 0
        for r in traffic:
            for k in range(1, len(o) + 1):
                if tuple(r[s] for s in o[:k]) in seen: total += sections[o[k - 1]]
            for k in range(1, len(o) + 1): seen.add(tuple(r[s] for s in o[:k]))
        if best is None or total > best[1]: best = (list(o), total)
    return best
S = {"role": 100, "docs": 5000, "user": 300, "q": 20}
T = [{"role": "r", "docs": f"d{i // 4}", "user": f"u{i % 2}", "q": f"q{i}"} for i in range(8)]
assert best_order(S, [], T) == brute(S, [], T) and best_order(S, [], T)[0][:2] == ["role", "docs"], best_order(S, [], T)
assert best_order(S, [("q", "docs")], T) == brute(S, [("q", "docs")], T)
R = random.Random(2)
for _ in range(25):
    n = R.randint(1, 5); names = R.sample("abcdefg", n); sec = {x: R.randint(1, 9) * 100 for x in names}
    tr = [{x: str(R.randint(0, 2)) for x in names} for _ in range(R.randint(0, 12))]; b = [tuple(sorted(R.sample(names, 2))) for _ in range(R.randint(0, 2))] if n > 1 else []
    assert best_order(sec, b, tr) == brute(sec, b, tr), (sec, b, tr)
for b in ([("role", "q"), ("q", "role")], [("q", "q")]):
    try: best_order(S, b, T); raise AssertionError("must raise ValueError")
    except ValueError: pass
big = {f"s{i}": 100 + i for i in range(8)}; tr = [{f"s{i}": str(R.randint(0, i)) for i in range(8)} for _ in range(1000)]
t = time.time(); o, n = best_order(big, [("s7", "s0")], tr); assert time.time() - t < 5 and o.index("s7") < o.index("s0")
print("✓ Challenge 3 passed")
