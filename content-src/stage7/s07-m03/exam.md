@@meta
id: s07-m03-exam
title: "Structured Outputs, Tools & Multimodal Exam"

@@section intro
This exam checks whether you can design strict schemas, explain constrained decoding, validate and repair extracted data, define tools, run a safe tool loop with approval, and send images, documents and audio with a known cost.

- **Part A:** 21 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s07-m03-l01
What's the difference between JSON mode and schema-enforced output?

@@options
- There's none
+ JSON mode gives valid JSON with any fields; a schema also fixes names and types
- JSON mode is slower
- A schema works only without streaming
@@explain
With a schema, the program can rely on the structure of a complete answer.

@@quiz x2 type=debug lesson=s07-m03-l01
OpenAI rejects a strict schema with the message that `additionalProperties` is missing in an inner object. The outer one has it. What do you do?

@@options
+ Add `additionalProperties: false` to every object, including nested ones
- Remove the outer one
- Set `strict` to `"yes"`
- Convert the inner object into a string
@@explain
The strict rules apply at each level.

@@quiz x3 type=scenario lesson=s07-m03-l01
An extraction schema has a required string field `phone`. In 15% of the results, there are phone numbers that don't occur in the text. What's the first fix?

@@options
- A regular expression for phone numbers
- A larger output limit
- A second required field
+ Allow `null` and describe when to use it
@@explain
The model needs an honest way to say "not there".

@@quiz x4 type=mc lesson=s07-m03-l02
At which point does constrained decoding act?

@@options
- During the training
- When the finished text is parsed
+ Between the logits and the choice of the next token
- In the tokenizer
@@explain
Forbidden tokens get −∞ before the softmax.

@@quiz x5 type=predict lesson=s07-m03-l02
```python
p = {"yes": 0.1, "no": 0.3, "maybe": 0.6}
allowed = ["yes", "no"]
total = sum(p[t] for t in allowed)
print({t: round(p[t] / total, 2) for t in allowed})
```

@@options
- `{'yes': 0.1, 'no': 0.3}`
+ `{'yes': 0.25, 'no': 0.75}`
- `{'yes': 0.4, 'no': 0.6}`
- `{'yes': 0.5, 'no': 0.5}`
@@explain
The mass is renormalised. The original preference for "maybe" is no longer visible in these numbers.

@@quiz x6 type=mc lesson=s07-m03-l02
Why is the first request with a new schema often slower?

@@options
- The model is trained on it
- The network has to warm up
- The answer is longer
+ The schema is compiled into tables of allowed tokens, which are then cached
@@explain
Later requests with the same schema use the cached result.

@@quiz x7 type=mc lesson=s07-m03-l03
Which check gives the strongest hint that an invoice was read correctly?

@@options
- The JSON is valid
- The model says it's 95% sure
+ The item amounts add up to the total
- The answer came quickly
@@explain
A wrong digit would almost always break the sum.

@@quiz x8 type=predict lesson=s07-m03-l03
```python
data = [(0.95, True), (0.9, True), (0.7, False), (0.6, True)]
kept = [ok for s, ok in data if s >= 0.7]
print(round(len(kept) / len(data), 2), round(1 - sum(kept) / len(kept), 2))
```

@@options
+ `0.75 0.33`
- `0.7 0.3`
- `0.75 0.25`
- `0.5 0.0`
@@explain
Three of four are accepted, and one of those three is wrong.

@@quiz x9 type=scenario lesson=s07-m03-l03
After a failed check, what belongs in the repair message?

@@options
- "Wrong, try again"
- Only the schema
- A threat
+ The exact field, value and rule, and the instruction to look at the source again
@@explain
And at most one or two such attempts.

@@quiz x10 type=mc lesson=s07-m03-l04
Who executes a function that a model "calls"?

@@options
- The model
- The provider, always
+ Your code
- The browser
@@explain
The model only writes a request. That's why validation and permissions are your job.

@@quiz x11 type=debug lesson=s07-m03-l04
A tool returns 4,000 database rows as JSON. The next answers are slow, expensive and wrong. What's the best change?

@@options
- Raise the output limit
+ Return a few relevant rows in readable form, with a hint on how to narrow the search
- Return the rows as an image
- Call the tool twice
@@explain
Results stay in the history and are paid for in each further round.

@@quiz x12 type=mc lesson=s07-m03-l04
Which parameter should **not** be filled in by the model?

@@options
- The search text
- The number of results
- The date range
+ The ID of the logged-in user
@@explain
It decides about access rights, so it comes from the session.

@@quiz x13 type=mc lesson=s07-m03-l05
Three tools were requested, one failed. How many results do you send?

@@options
- One
- Two
+ Three
- None
@@explain
The failed one gets an error text. Otherwise the next request is invalid.

@@quiz x14 type=scenario lesson=s07-m03-l05
A tool loop has no step limit. One night, a single request costs $90. What probably happened?

@@options
+ The model kept calling tools, and each round sent the growing history again
- The price of the model changed
- The API key was stolen by the model
- The tools were too fast
@@explain
Limit steps, budget and repetitions.

@@quiz x15 type=predict lesson=s07-m03-l05
```python
import json
a = json.dumps({"q": "x", "n": 1}, sort_keys=True)
b = json.dumps({"n": 1, "q": "x"}, sort_keys=True)
print(a == b)
```

@@options
- `False`
+ `True`
- an error
- `None`
@@explain
With sorted keys, equal arguments give equal texts, and so repetitions can be recognised.

@@quiz x16 type=mc lesson=s07-m03-l06
Which rule fits tools that change data?

@@options
- Run them in parallel, whenever possible
- Repeat them after each timeout
- Hide them from the user
+ Run them in order, with an idempotency key, and with approval if the consequences are serious
@@explain
Reading tools are much more harmless.

@@quiz x17 type=debug lesson=s07-m03-l06
The user approved "a refund for order A-17". The model then changed the amount in a new call, and the program ran it, since "refunds were approved". What's the mistake?

@@options
- Refunds can't be automated
- The model was too small
+ The approval wasn't tied to one call with its exact arguments
- The user should have answered faster
@@explain
Approve calls, not categories.

@@quiz x18 type=mc lesson=s07-m03-l07
What determines the token cost of an image?

@@options
+ Its width and height in pixels
- Its file size in bytes
- Its number of colours
- Its file name
@@explain
Patches or tiles are counted. A strongly compressed JPEG costs as much as a PNG of the same size.

@@quiz x19 type=scenario lesson=s07-m03-l07
An agent clicks at the coordinates that the model returns for a screenshot of 3840 × 2160. It always misses, towards the top left. Why?

@@options
- The model can't see screenshots
- The mouse is too fast
- PNG doesn't store coordinates
+ The provider shrank the image, and the coordinates refer to the smaller version
@@explain
Send a size that isn't resized, or scale the coordinates back.

@@quiz x20 type=mc lesson=s07-m03-l08
What do you do with a manual of 3,000 pages, about which users ask questions?

@@options
- Send it completely with each question
+ Find the relevant passages first and send only those
- Turn it into audio
- Send only the first page
@@explain
That's retrieval, the topic of Stage 10.

@@quiz x21 type=predict lesson=s07-m03-l08
```python
size = 24
print(size * 4 / 3 <= 32, (size + 3) * 4 / 3 <= 32)
```

@@options
- `True True`
- `False False`
+ `True False`
- `False True`
@@explain
24 MB become exactly 32 MB, 27 MB become 36 MB. (In reality, the rest of the request needs some room as well.)

@@exercise c1 level=challenge lesson=s07-m03-l02 title="A schema that writes itself"
You compile a small schema language into constrained output. A schema is one of:

- `("lit", text)`: exactly this text;
- `("int", max_digits)`: a whole number ≥ 0 without leading zeros (`0` alone is fine);
- `("enum", [texts])`: one of the texts (none is empty; one may be the beginning of another);
- `("seq", [schemas])`: one after the other;
- `("list", schema, max_items)`: `[` … `]` with items separated by `,` (no spaces; `[]` is allowed).

Write `allowed(schema, text)`. It returns `(chars, complete)`: the set of characters that may follow `text`, and whether `text` is already a complete value. If `text` isn't the beginning of any valid value, return `(set(), False)`.

Then write `generate(schema, vocab, score, max_steps=200)`: build a text token by token. At each step, the candidates are the non-empty tokens of `vocab` that keep the text a valid beginning, followed character by character, and the end (`None`) if the text is complete. Choose the candidate with the highest `score(text, token)`; if equal, the one that comes first in `vocab` (the end comes last). Return the finished text. If there's no candidate, or `max_steps` tokens don't suffice, raise `ValueError`.

@@starter
def allowed(schema, text):
    pass


def generate(schema, vocab, score, max_steps=200):
    pass
@@check
A = allowed; D = set("0123456789")
assert A(("lit", "ab"), "") == ({"a"}, False) and A(("lit", "ab"), "ab") == (set(), True) and A(("lit", "ab"), "x") == (set(), False) and A(("lit", ""), "") == (set(), True)
assert A(("int", 3), "") == (D, False) and A(("int", 3), "0") == (set(), True) and A(("int", 3), "12") == (D, True) and A(("int", 3), "123") == (set(), True) and A(("int", 3), "01") == (set(), False) and A(("int", 3), "1234") == (set(), False)
E = ("enum", ["bug", "bugfix", "other"]); assert A(E, "") == ({"b", "o"}, False) and A(E, "bug") == ({"f"}, True) and A(E, "bugf") == ({"i"}, False)
S = ("seq", [("lit", '{"n":'), ("int", 2), ("lit", ',"k":"'), E, ("lit", '"}')]); assert A(S, '{"n":4') == (D | {","}, False) and A(S, '{"n":42') == ({","}, False) and A(S, '{"n":4,"k":"bug') == ({"f", '"'}, False) and A(S, '{"n":4,"k":"bug"}') == (set(), True)
L = ("list", ("int", 2), 2); assert A(L, "") == ({"["}, False) and A(L, "[") == (D | {"]"}, False) and A(L, "[1") == (D | {",", "]"}, False) and A(L, "[1,") == (D, False) and A(L, "[1,2") == (D | {"]"}, False) and A(L, "[]") == (set(), True) and A(L, "[1,2]") == (set(), True) and A(L, "[1,2,") == (set(), False)
N = ("list", ("list", ("enum", ["a"]), 1), 2); assert A(N, "[[a],") == ({"["}, False) and A(N, "[[a]]") == (set(), True) and A(N, "[[") == ({"a", "]"}, False)
Q = ("seq", [("enum", ["a", "ab"]), ("enum", ["c", "bc"])]); assert A(Q, "ab") == ({"b", "c"}, False), "two ways to read 'ab'"
assert A(Q, "a") == ({"b", "c"}, False) and A(Q, "abc") == (set(), True) and A(Q, "abb") == ({"c"}, False)
import json
V = ['{', '"', '{"n":', '1', '12', '123', ',"', ',"k":"', 'k', '":"', 'bug', 'fix', '"}', '}', 'hello', '', 'oth', 'er', '4']
want = {'{"n":': 5, '12': 5, '123': 9, ',"k":"': 5, 'fix': 4, '"}': 3, 'bug': 3, 'hello': 99, '': 100}
out = generate(S, V, lambda text, t: want.get(t, 0)); assert out == '{"n":12,"k":"bugfix"}' and json.loads(out), out
assert generate(E, ["bug", "fix"], lambda x, t: 1) == "bugfix" and generate(E, ["bug", "fix"], lambda x, t: 2 if t is None else 1) == "bug", "the end is a candidate like the others"
assert generate(("int", 3), ["12", "1"], lambda x, t: 0) == "121", "three digits at most, and tokens must fit completely"
for a in ((("lit", "abc"), ["ab"], lambda x, t: 0), (("int", 50), ["1"], lambda x, t: 0, 10)):
    try:
        generate(*a); raise AssertionError("must raise ValueError")
    except ValueError:
        pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m03-l03 title="Two extractions, one record"
You extract each document **twice** (with different prompts) and combine the results. Write `combine(a, b, text, rules)`:

- `a` and `b` are flat dicts with the same keys: field → `{"value", "quote"}`; `value` may be `None`. `rules` maps a field to a function value → bool (not every field has one; `None` values aren't checked).
- A side is **supported** in a field if its value is `None`, or if its quote occurs in `text` (whitespace normalised to single spaces, on both sides) and `str(value)` occurs in the quote, and the rule (if there's one) returns `True`. A rule that raises an exception counts as `False`.
- Decide each field:
  1. both values equal and both supported → status `"agree"`, this value;
  2. both values equal, but at least one isn't supported → `"review"`, value `None`;
  3. values differ, exactly one side is supported, and its value isn't `None` → `"single"`, this value;
  4. values differ, both supported, one is `None` → `"single"`, the value that isn't `None`;
  5. otherwise → `"review"`, value `None`.
- Return `{"fields": {name: (status, value)}, "score", "action"}`: `score` is the mean over the fields with agree = 1, single = 0.5, review = 0; `action` is `"accept"` if there's no `"review"` and score ≥ 0.8, otherwise `"check"`.

Then write `report(results, truth)`: lists of `combine` results and dicts of true values. Return a dict per field: `{"accuracy", "coverage", "wrong"}`: `coverage` is the share of documents in which the field's status isn't `"review"`; `accuracy` is the share of correct values **among those** (`None` if there are none); `wrong` is the list of document indices with a wrong value among those.

@@starter
def combine(a, b, text, rules):
    pass


def report(results, truth):
    pass
@@check
F = lambda v, q="": {"value": v, "quote": q}
text = "Invoice 2031\nCustomer:   Ada Ltd\nTotal: 47.50 EUR\nDue 2026-05-01"
R = {"total": lambda v: v > 0, "due": lambda v: len(v) == 10}
a = {"no": F("2031", "Invoice 2031"), "customer": F("Ada Ltd", "Customer: Ada  Ltd"), "total": F(47.5, "Total: 47.50 EUR"), "due": F("2026-05-01", "Due 2026-05-01"), "vat": F(None)}
r = combine(a, a, text, R); assert r == {"fields": {"no": ("agree", "2031"), "customer": ("agree", "Ada Ltd"), "total": ("agree", 47.5), "due": ("agree", "2026-05-01"), "vat": ("agree", None)}, "score": 1.0, "action": "accept"}, r
one = lambda x, y, name="no": combine({name: x}, {name: y}, text, R)["fields"][name]
assert one(F("2013", "Invoice 2031"), F("2031", "Invoice 2031")) == ("single", "2031") and one(F("2031", "Invoice 2031"), F(None)) == ("single", "2031")
assert one(F("2013", "Invoice 2013"), F(None)) == ("review", None), "null against an unsupported value"
assert one(F("2031", "Invoice 2031"), F("Ada", "Customer: Ada")) == ("review", None) and one(F("99", "x"), F("98", "y")) == ("review", None) and one(F("2031", "Invoice 2031"), F("2031", "No. 2031")) == ("review", None)
assert one(F(-1, "x"), F(47.5, "Total: 47.50 EUR"), "total") == ("single", 47.5) and one(F("47.5", "47.50"), F("47.5", "47.50"), "total") == ("review", None), "a rule that raises counts as False"
b = {**a, "no": F(None), "vat": F(None)}; r = combine(a, b, text, R); assert r["score"] == 0.9 and r["action"] == "accept" and r["fields"]["no"] == ("single", "2031")
b2 = {k: F(None) for k in a}; r = combine(a, b2, text, R); assert r["score"] == 0.6 and r["action"] == "check"
b3 = {**a, "no": F("1", "?")}; a3 = {**a, "no": F("2", "?")}; r = combine(a3, b3, text, R); assert r["score"] == 0.8 and r["action"] == "check", "a field for review is never accepted"
rs = [{"fields": {"x": ("agree", 1), "y": ("review", None)}}, {"fields": {"x": ("single", 2), "y": ("review", None)}}, {"fields": {"x": ("review", None), "y": ("review", None)}}, {"fields": {"x": ("agree", None), "y": ("review", None)}}]
rep = report(rs, [{"x": 1, "y": 1}, {"x": 5, "y": 1}, {"x": 1, "y": 1}, {"x": None, "y": 1}]); assert rep == {"x": {"accuracy": 2 / 3, "coverage": .75, "wrong": [1]}, "y": {"accuracy": None, "coverage": 0.0, "wrong": []}}, rep
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m03-l05 title="An assistant with rights"
Write `assist(model, tools, session, approve, question, max_steps=6)`, a tool loop with permissions.

`tools` maps a name to a dict: `fn`, `params` (parameter name → Python type), `kind` (`"read"` or `"write"`), optionally `role` (a role that the user needs) and `context` (names of session values that are passed on in addition). `session` is `{"user", "roles": [...], ...}`. `model(messages, tool_names)` returns `{"text", "calls": [{"id", "name", "args"}], "stop"}`; `tool_names` is the sorted list of tools that this user may use, or `[]` in the final call. `approve(user, name, args)` → bool.

- Start: `messages = [{"role": "user", "text": question}]`. Append `{"role": "assistant", "text", "calls"}` after each answer, and one `{"role": "tool", "id", "text", "error"}` per call **in the order of the calls**.
- For each call, the first rule that applies gives the result (`error` is `True` for 1 to 4 and 6):
  1. a tool that's unknown **or** not allowed for the user → `"unknown tool"` (don't reveal which);
  2. arguments: the names must be exactly the keys of `params`, otherwise `"bad arguments: "` + the missing and unexpected names together, sorted, joined by `", "`;
  3. wrong types → `"bad types: "` + sorted names (a `bool` isn't an `int`; an `int` is fine for `float`);
  4. `kind == "write"` and `approve(...)` is false → `"declined by the user"`;
  5. run `fn(**args, **context values)` → `str(result)`;
  6. an exception → `"tool failed"`.
- **All reading calls** of a round run before the writing calls; within both groups, the order stays the same. The approval for a writing call is requested directly before it would run.
- If a writing call of the round was declined or failed (rules 4 or 6), all later writing calls of the **same round** that would run are skipped: `"skipped: an earlier action didn't happen"`, `error: True` (without asking for approval).
- Stop reasons: `"end"` → finished. `"tools"` → run. Others → finished, run nothing.
- After `max_steps` answers with `"tools"`: one last call with `[]` as tools.
- Return `{"answer", "status", "messages", "actions"}`: status `"done"`, `"limit"` or the unusual stop reason; `actions` is the list of `(name, args)` of the writing calls that succeeded.

@@starter
def assist(model, tools, session, approve, question, max_steps=6):
    pass
@@check
log, asked = [], []
def script(*answers):
    seen = []
    def model(ms, names): seen.append(([dict(m) for m in ms], names)); return answers[min(len(seen), len(answers)) - 1]
    model.seen = seen; return model
def fn(name, fail=False):
    def f(**k):
        log.append((name, k))
        if fail: raise RuntimeError("secret")
        return f"{name} ok"
    return f
T = {"get": {"fn": fn("get"), "params": {"id": int}, "kind": "read", "context": ["user"]}, "rate": {"fn": fn("rate"), "params": {"x": float, "s": str}, "kind": "read"},
     "pay": {"fn": fn("pay"), "params": {"eur": float}, "kind": "write"}, "boom": {"fn": fn("boom", True), "params": {}, "kind": "write"}, "wipe": {"fn": fn("wipe"), "params": {}, "kind": "write", "role": "admin"}}
C = lambda i, n, **a: {"id": i, "name": n, "args": a}; W = lambda *c: {"text": "", "calls": list(c), "stop": "tools"}; E = {"text": "bye", "calls": [], "stop": "end"}; S = {"user": "ann", "roles": []}
def go(*answers, ok=lambda u, n, a: True, session=S, **k):
    log.clear(); asked.clear(); m = script(*answers); r = assist(m, T, session, lambda *a: (asked.append(a), ok(*a))[1], "q", **k); return r, m, [(x["text"], x["error"]) for x in r["messages"] if x["role"] == "tool"]
r, m, t = go(E); assert r["answer"] == "bye" and r["status"] == "done" and m.seen[0][1] == ["boom", "get", "pay", "rate"], m.seen
r, m, t = go(W(C("1", "pay", eur=5), C("2", "get", id=7), C("3", "wipe"), C("4", "zap")), E)
assert t == [("pay ok", False), ("get ok", False), ("unknown tool", True), ("unknown tool", True)] and log == [("get", {"id": 7, "user": "ann"}), ("pay", {"eur": 5})] and r["actions"] == [("pay", {"eur": 5})] and asked == [("ann", "pay", {"eur": 5})], (t, log)
assert [x["id"] for x in m.seen[1][0][-4:]] == ["1", "2", "3", "4"]
r, m, t = go(W(C("1", "get", idx=1, user="eve"), C("2", "get", id=True), C("3", "rate", x=1, s=2), C("4", "rate", x="1", s=2), C("5", "rate", x=1, s="a")), E)
assert [x[0] for x in t] == ["bad arguments: id, idx, user", "bad types: id", "bad types: s", "bad types: s, x", "rate ok"] and [e for _, e in t] == [True] * 4 + [False], t
r, m, t = go(W(C("1", "pay", eur=1), C("2", "pay", eur=2), C("3", "pay", eur=3), C("4", "get", id=1), C("5", "pay", x=1)), E, ok=lambda u, n, a: a["eur"] != 2)
assert t == [("pay ok", False), ("declined by the user", True), ("skipped: an earlier action didn't happen", True), ("get ok", False), ("bad arguments: eur, x", True)] and len(asked) == 2 and [n for n, _ in log] == ["get", "pay"] and r["actions"] == [("pay", {"eur": 1})], (t, asked, log)
r, m, t = go(W(C("1", "boom"), C("2", "pay", eur=1)), W(C("3", "pay", eur=9)), E); assert t == [("tool failed", True), ("skipped: an earlier action didn't happen", True), ("pay ok", False)] and r["actions"] == [("pay", {"eur": 9})], "only the same round is affected"
r, m, t = go(W(C("1", "wipe")), E, session={"user": "root", "roles": ["admin"]}); assert t == [("wipe ok", False)] and "wipe" in m.seen[0][1]
r, m, t = go({"text": "cut", "calls": [C("1", "pay", eur=1)], "stop": "length"}); assert r["status"] == "length" and log == [] and r["answer"] == "cut"
r, m, t = go(W(C("1", "get", id=1)), W(C("2", "get", id=2)), {"text": "partly", "calls": [C("3", "pay", eur=1)], "stop": "tools"}, max_steps=2); assert r["status"] == "limit" and r["answer"] == "partly" and m.seen[-1][1] == [] and [n for n, _ in log] == ["get", "get"]
print("✓ Challenge 3 passed")
