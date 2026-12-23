@@meta
id: stage7-final
title: "Stage 7 Final Exam"

@@section intro
This exam checks whether you can work with LLM APIs as an engineer: call and stream from several providers, protect keys, get checked structured output, run tools safely, send images and documents, survive errors and rate limits, and keep costs under control.

- **Part A:** 40 questions across all 5 modules, each linked to the lesson to revise if you miss it.
- **Part B:** 4 coding challenges that combine several modules, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 180 minutes.

@@quiz f1 type=mc lesson=s07-m01-l01
A chat API is stateless. What does that mean for your program?

@@options
- It can only ask one question per day
+ It must send everything the model should know with each request
- It must keep the connection open
- It can't use streaming
@@explain
The model remembers nothing between two requests, unless the provider stores the history for you.

@@quiz f2 type=predict lesson=s07-m01-l01
```python
history = 0
total = 0
for turn in range(3):
    history += 100          # the question
    total += history        # input of this request
    history += 200          # the answer
print(total)
```

@@options
- `300`
- `900`
+ `1200`
- `600`
@@explain
100 + 400 + 700. The input grows with every turn.

@@quiz f3 type=mc lesson=s07-m01-l02
In the OpenAI Responses API, what's in the `output` list?

@@options
+ Items of different types, such as messages, reasoning and function calls
- Always exactly one text
- Only the token usage
- The HTTP headers
@@explain
So don't blindly take `output[0]`. `output_text` collects the text parts.

@@quiz f4 type=debug lesson=s07-m01-l03
A request to the Anthropic Messages API is rejected with 400, although model, messages and key are right. The body has no other fields. What's missing?

@@options
- `temperature`
- `stream`
- `system`
+ `max_tokens`
@@explain
It's required there.

@@quiz f5 type=mc lesson=s07-m01-l04
How do you find the output tokens to be billed in a Gemini usage report?

@@options
- `total_output_tokens` alone
+ `total_output_tokens` plus the separately reported thinking tokens
- `total_input_tokens` minus the output
- They aren't reported
@@explain
Other providers include the thinking in the output number.

@@quiz f6 type=scenario lesson=s07-m01-l05
You move from a hosted API to an open-weight model behind an "OpenAI-compatible" server. What should you test first?

@@options
- Nothing, since compatible means identical
- Only the speed
+ The features you use, such as tools, schemas and streaming, since compatibility is often partial
- The colour of the interface
@@explain
The basic format fits, but single features may be missing or behave differently.

@@quiz f7 type=mc lesson=s07-m01-l06
What's the main benefit of your own client interface in front of several providers?

@@options
+ The rest of the program doesn't depend on one provider's format
- Answers get better
- Tokens get cheaper
- No tests are needed any more
@@explain
And you can put in a fake for tests.

@@quiz f8 type=scenario lesson=s07-m01-l06
An answer ends in the middle of a sentence, with status 200. What does your client look at?

@@options
- The date
- The number of messages
- The media type
+ The stop reason
@@explain
It probably says that the output limit was reached.

@@quiz f9 type=mc lesson=s07-m02-l01
An API key was committed to a public repository and deleted in the next commit. What now?

@@options
- Nothing, it's gone
+ Revoke the key and create a new one
- Make the repository private and keep the key
- Rename the key
@@explain
It's still in the history, and programs search for keys within seconds.

@@quiz f10 type=debug lesson=s07-m02-l02
A web app calls the provider directly from the browser, with the key in obfuscated JavaScript. What's the problem?

@@options
- Obfuscated code is slow
- Browsers can't send JSON
+ Every visitor can read the key in the network tab
- The key becomes invalid in the browser
@@explain
Keys belong on the server. The browser talks to your proxy.

@@quiz f11 type=predict lesson=s07-m02-l03
```python
raw = "data: a\ndata: b\n\ndata: c\n\n"
events = [e for e in raw.split("\n\n") if e]
print(len(events), events[0].count("data:"))
```

@@options
+ `2 2`
- `3 1`
- `2 1`
- `1 3`
@@explain
A blank line ends an event. The first event has two data lines, which belong together.

@@quiz f12 type=debug lesson=s07-m02-l03
In streamed answers, some "é" and emojis appear as "�". The code runs `chunk.decode("utf-8", errors="replace")` for each network chunk. What's the fix?

@@options
- Another font
- Smaller chunks
- `errors="ignore"`
+ An incremental decoder that keeps incomplete bytes for the next chunk
@@explain
Characters of several bytes can be split between two chunks.

@@quiz f13 type=mc lesson=s07-m02-l04
When may you parse the JSON arguments of a streamed tool call?

@@options
- After the first piece
+ When the block is complete, and the stop reason is known
- Before the stream starts
- After each token
@@explain
Pieces in between aren't valid JSON.

@@quiz f14 type=mc lesson=s07-m02-l05
Which number describes best how fast a streamed answer feels?

@@options
- The total number of tokens
- The size of the server
+ The time to the first token
- The length of the prompt
@@explain
After that, the text only has to come faster than people read.

@@quiz f15 type=scenario lesson=s07-m02-l05
Users close the page during long answers. Your bill doesn't get smaller. What do you check?

@@options
+ Whether your server also cancels the request to the provider when the user disconnects
- Whether users have paid
- Whether the font loads
- Whether the answers are in Markdown
@@explain
Otherwise the model keeps writing for nobody.

@@quiz f16 type=mc lesson=s07-m02-l06
What does FastAPI do with a request body declared as a Pydantic model?

@@options
- It stores it in a database
- It translates it
- It sends it to the model unchanged
+ It validates it, and answers with 422 if it doesn't fit
@@explain
So your function only sees valid data.

@@quiz f17 type=mc lesson=s07-m03-l01
How do you express "this value may be missing in the document" in a strict schema?

@@options
- By leaving the field out of the schema
+ With a required field whose type allows `null`
- With the text "none"
- With a comment
@@explain
The model then has an honest way to say that there's no value.

@@quiz f18 type=mc lesson=s07-m03-l02
Which problem can constrained decoding **not** solve?

@@options
- Missing brackets
- Wrong field names
+ Wrong contents in a valid structure
- Text before the JSON
@@explain
The structure is guaranteed, the truth isn't.

@@quiz f19 type=scenario lesson=s07-m03-l03
Extractions with a confidence of at least 0.9 are accepted automatically. How do you know whether 0.9 is a good threshold?

@@options
- 0.9 is always good
- The model can tell you
- By trying it in production
+ By measuring error rate and coverage on labelled examples
@@explain
A number is only a probability if it has been checked against reality.

@@quiz f20 type=mc lesson=s07-m03-l04
What decides most whether a model uses a tool correctly?

@@options
+ A clear name and description of the tool and its parameters
- The programming language of the function
- The number of comments in the code
- The order of the letters in the ID
@@explain
The model sees only the definition, never the code.

@@quiz f21 type=debug lesson=s07-m03-l05
After a tool call, the next request is rejected: "tool result missing for call_2". What happened?

@@options
- The tool was too fast
- The result was too long
+ The model asked for several calls, and the program answered only the first
- The key has expired
@@explain
Each call needs exactly one result with its ID, also in case of an error.

@@quiz f22 type=mc lesson=s07-m03-l06
What does the user approve before an action with consequences?

@@options
- The model's plan in general
+ This one action with its exact arguments
- All actions of the day
- The system prompt
@@explain
If the arguments change, a new approval is needed.

@@quiz f23 type=predict lesson=s07-m03-l07
```python
import math
t = lambda w, h: math.ceil(w / 28) * math.ceil(h / 28)
print(t(560, 280), t(561, 280))
```

@@options
- `200 200`
- `156800 157080`
- `20 21`
+ `200 210`
@@explain
One pixel more starts a new column of 10 patches.

@@quiz f24 type=scenario lesson=s07-m03-l08
For a scanned PDF, `extract_text()` returns an empty string. What's a good way on?

@@options
+ Send the pages as images or the PDF itself, or use text recognition
- Ask the model about the empty text
- Convert the PDF to audio
- Give up on all scans
@@explain
A scan has no text layer.

@@quiz f25 type=mc lesson=s07-m04-l01
Which error may be repeated unchanged after a pause?

@@options
- 401
- 400
+ 529
- 404
@@explain
Overload passes. The others need a change.

@@quiz f26 type=scenario lesson=s07-m04-l01
The error rate by HTTP status is 0%, but 6% of the answers can't be used. Where do you look?

@@options
- At the DNS server
+ At stop reasons, refusals and failed validations of successful responses
- At the price list
- At the rate limit
@@explain
Status 200 only says that the request was processed.

@@quiz f27 type=predict lesson=s07-m04-l02
```python
def attempts(browser, server, sdk_retries):
    return browser * server * (1 + sdk_retries)
print(attempts(2, 3, 2))
```

@@options
- `7`
- `12`
- `8`
+ `18`
@@explain
2 · 3 · 3. Retries in several layers multiply.

@@quiz f28 type=mc lesson=s07-m04-l02
Why do retries need a random part?

@@options
+ So that clients that failed together don't all return together
- So that nobody can predict the bill
- Because clocks are inexact
- So that the pauses are shorter
@@explain
Otherwise, waves of requests hit the server again and again.

@@quiz f29 type=mc lesson=s07-m04-l03
What turns "at least once" into exactly one effect?

@@options
- A faster network
- A longer timeout
+ An idempotency key that the receiver remembers
- A second model
@@explain
Repetitions are recognised and have no further effect.

@@quiz f30 type=debug lesson=s07-m04-l03
An agent restarts after a crash and books the same hotel again. The journal is written only at the end of the task. What's better?

@@options
- No restarts
- A shorter task
- Booking two hotels on purpose
+ An entry before and after each action, and a key that survives the restart
@@explain
Then it's known which actions were done, and which have an unknown outcome.

@@quiz f31 type=predict lesson=s07-m04-l04
```python
limits = {"requests": 100, "input": 200_000, "output": 20_000}
need = {"requests": 1, "input": 1000, "output": 400}
print(min(limits, key=lambda k: limits[k] / need[k]))
```

@@options
- `requests`
+ `output`
- `input`
- `400`
@@explain
100, 200 and 50 requests per minute are possible. The output limit binds.

@@quiz f32 type=mc lesson=s07-m04-l05
20 requests per second are allowed, and each takes 1.5 seconds. How many must be on the way at the same time to use that?

@@options
+ 30
- 20
- 13
- 1.5
@@explain
Little's law: 20 · 1.5.

@@quiz f33 type=mc lesson=s07-m05-l01
What makes an agent expensive, even with a low price per token?

@@options
- Its name
- The number of users per tool
+ Many calls, each with the whole growing history
- The temperature
@@explain
Calls × length of the input. Caching softens it.

@@quiz f34 type=debug lesson=s07-m05-l02
The cache hit rate is 0%. The system prompt begins with "Current time: 14:03:22". What do you do?

@@options
- Shorten the system prompt
- Round the time to milliseconds
+ Move the time to the end, into the last message
- Switch the cache off and on
@@explain
The prefix is different every second.

@@quiz f35 type=mc lesson=s07-m05-l03
What does the `custom_id` in a batch do?

@@options
- It lowers the price
+ It connects each result with its request, whatever the order
- It sets the priority
- It selects the model
@@explain
Results come back in any order, and some may fail.

@@quiz f36 type=scenario lesson=s07-m05-l03
An agent got into a loop at night and spent $400. Which measure would have stopped it?

@@options
- A monthly report
- A nicer dashboard
- A cheaper font
+ A budget per task, reserved before each call
@@explain
Reports show damage afterwards. A budget prevents it.

@@quiz f37 type=mc lesson=s07-m05-l04
What's a circuit breaker for?

@@options
+ Not to wait again and again for a provider that's known to be broken
- To save tokens in the prompt
- To check the grammar
- To encrypt the key
@@explain
And it gives the provider time to recover.

@@quiz f38 type=scenario lesson=s07-m05-l05
A router sends 80% of the requests to a small model. The bill falls by 60%, but complaints rise. What do you compute next?

@@options
- The number of tokens per complaint
- The router's age
+ The cost of the bad answers, and from it a new threshold
- The price of the large model in other countries
@@explain
Saved money must be compared with the damage by wrong answers.

@@quiz f39 type=mc lesson=s07-m05-l05
Why do you keep a conversation with the same model?

@@options
- Models are jealous
+ To keep the prompt cache and a consistent style
- The API demands it
- Tokens would be lost
@@explain
Moving up to a stronger model can be a sensible exception.

@@quiz f40 type=mc lesson=s07-m05-l06
How do you test reactions to a provider's outage?

@@options
- By waiting for the next outage
- By switching off your computer
- By reading the documentation
+ With a fake provider that fails on command, and a fake clock
@@explain
Fast, free, and the same result each time.

@@exercise c1 level=challenge lesson=s07-m01-l06 title="Moving a conversation"
Your main provider is down, and a running conversation with tools and images has to continue with another one. Write `move(messages, system, supports)`, which translates a history in the Anthropic style into input items in the OpenAI style.

**Input:** `messages` is a list of `{"role", "content"}`; `content` is a string or a list of blocks:
`{"type": "text", "text"}`, `{"type": "image", "source": {"type": "base64", "media_type", "data"}}`, `{"type": "thinking", …}`, `{"type": "tool_use", "id", "name", "input"}` (input is a dict), `{"type": "tool_result", "tool_use_id", "content", "is_error"}` (`content` is a string or a list of text blocks; `is_error` can be missing).

**Output:** a list of items:
- first `{"role": "developer", "content": system}`, if `system` isn't empty;
- texts and images of a message are collected into **one** item `{"role", "content": [parts]}`, with the parts `{"type": "input_text", "text"}` (user) or `{"type": "output_text", "text"}` (assistant), and `{"type": "input_image", "image_url": "data:…;base64,…"}`. Empty texts are left out;
- `tool_use` → `{"type": "function_call", "call_id", "name", "arguments"}` (JSON text with sorted keys);
- `tool_result` → `{"type": "function_call_output", "call_id", "output"}`; list contents are joined with line breaks; with `is_error`, `"ERROR: "` is put in front;
- thinking blocks are left out.

The order of the blocks is kept: if a message has text, then a tool call, then text again, there are three items.

**Repairs:** if a `tool_use` has no result anywhere in the later messages, add directly after the message's items a `function_call_output` with the output `"ERROR: no result (interrupted)"`, in the order of the calls. A `tool_result` without an earlier call is left out. If `supports` (a set) doesn't contain `"images"`, each image is replaced by the text part `"[image omitted]"`.

The input must not be changed.

@@starter
import json

def move(messages, system, supports):
    pass
@@check
import copy, json
T = lambda t: {"type": "text", "text": t}; U = lambda i, n="get", **a: {"type": "tool_use", "id": i, "name": n, "input": a}; R = lambda i, c, **k: {"type": "tool_result", "tool_use_id": i, "content": c, **k}
IMG = {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": "QUJD"}}; I = lambda t: {"type": "input_text", "text": t}; O = lambda t: {"type": "output_text", "text": t}
assert move([{"role": "user", "content": "hi"}], "Be kind.", set()) == [{"role": "developer", "content": "Be kind."}, {"role": "user", "content": [I("hi")]}] and move([], "", set()) == []
H = [{"role": "user", "content": [IMG, T("What's this?")]}, {"role": "assistant", "content": [{"type": "thinking", "thinking": "hm", "signature": "x"}, T("Let me look."), U("c1", b=2, a=1), U("c2", "find"), T("")]},
     {"role": "user", "content": [R("c2", [T("x"), T("y")]), R("c1", "boom", is_error=True), T("Go on")]}, {"role": "assistant", "content": [T("A"), U("c3"), T("B")]}]
before = copy.deepcopy(H); r = move(H, "", {"images"})
assert r == [{"role": "user", "content": [{"type": "input_image", "image_url": "data:image/png;base64,QUJD"}, I("What's this?")]}, {"role": "assistant", "content": [O("Let me look.")]},
  {"type": "function_call", "call_id": "c1", "name": "get", "arguments": '{"a": 1, "b": 2}'}, {"type": "function_call", "call_id": "c2", "name": "find", "arguments": "{}"},
  {"type": "function_call_output", "call_id": "c2", "output": "x\ny"}, {"type": "function_call_output", "call_id": "c1", "output": "ERROR: boom"}, {"role": "user", "content": [I("Go on")]},
  {"role": "assistant", "content": [O("A")]}, {"type": "function_call", "call_id": "c3", "name": "get", "arguments": "{}"}, {"role": "assistant", "content": [O("B")]}, {"type": "function_call_output", "call_id": "c3", "output": "ERROR: no result (interrupted)"}], r
assert H == before, "the input must not be changed"
assert move(H[:1], "", set())[0]["content"] == [I("[image omitted]"), I("What's this?")]
assert move([{"role": "user", "content": [R("zz", "old"), T("hi")]}, {"role": "assistant", "content": [U("zz")]}], "", set()) == [{"role": "user", "content": [I("hi")]}, {"type": "function_call", "call_id": "zz", "name": "get", "arguments": "{}"}, {"type": "function_call_output", "call_id": "zz", "output": "ERROR: no result (interrupted)"}], "a result before its call doesn't count"
assert move([{"role": "assistant", "content": [{"type": "thinking", "thinking": "x"}]}], "", set()) == []
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m02-l05 title="A stream that survives a tunnel"
A user on a train loses the connection in the middle of an answer. The model goes on writing on the server, and the browser reconnects with the header `Last-Event-ID`. Write a class `Relay(clock, keep=60)`:

- `open(stream_id, owner)`: starts a stream. An existing ID raises `ValueError`.
- `publish(stream_id, text)`: adds a piece of text as an event with the number 1, 2, 3, … Empty texts are ignored. `finish(stream_id, reason)` adds the final event. After that, `publish` and `finish` raise `ValueError`.
- `read(stream_id, user, last_id=None)`: returns `(status, body)`:
  - `(404, b"")` for an unknown stream, **and** if `user` isn't the owner (don't reveal that it exists);
  - `last_id` is the text from the header. If it's `None` or not a whole number ≥ 0, start at the beginning. If it's larger than the number of the last event: also from the beginning;
  - otherwise `200`, and as `body` all events after `last_id` in the SSE format (UTF-8). If the stream isn't finished yet, and there's nothing new, the body is a comment: `b": wait\n\n"`. If it's finished and everything was already read: `(204, b"")` (this tells the browser not to reconnect).
- Format of an event: `id: 3`, then `event: delta` or `event: done`, then one `data: ` line per line of the text (separated by `\n`; for `done`, the reason), then a blank line.
- A finished stream is deleted `keep` seconds after `finish` (now ≥ time + keep), then it's unknown, and its ID can be used again.

Then write `replay(body)`: reads such a body and returns `(text, last_id, reason)`: the joined texts of the `delta` events, the last ID as text (`None` if there was none) and the reason of `done` or `None`. Comments are ignored.

@@starter
class Relay:
    def __init__(self, clock, keep=60):
        pass

    def open(self, stream_id, owner):
        pass

    def publish(self, stream_id, text):
        pass

    def finish(self, stream_id, reason):
        pass

    def read(self, stream_id, user, last_id=None):
        pass


def replay(body):
    pass
@@check
now = [0]; r = Relay(lambda: now[0]); r.open("s", "ann")
assert r.read("s", "ann") == (200, b": wait\n\n") and r.read("s", "bob") == (404, b"") == r.read("zz", "ann")
r.publish("s", "Hé"); r.publish("s", ""); r.publish("s", "a\n\nb"); assert r.read("s", "ann") == (200, "id: 1\nevent: delta\ndata: Hé\n\nid: 2\nevent: delta\ndata: a\ndata: \ndata: b\n\n".encode()), r.read("s", "ann")
assert r.read("s", "ann", "1") == (200, b"id: 2\nevent: delta\ndata: a\ndata: \ndata: b\n\n") and r.read("s", "ann", "2") == (200, b": wait\n\n")
for bad in ("9", "x", "-1", "", "1.5"): assert r.read("s", "ann", bad) == r.read("s", "ann"), bad
assert replay(r.read("s", "ann")[1]) == ("Héa\n\nb", "2", None) and replay(b": wait\n\n") == ("", None, None)
r.finish("s", "end"); assert r.read("s", "ann", "2") == (200, b"id: 3\nevent: done\ndata: end\n\n") and r.read("s", "ann", "3") == (204, b"") and replay(r.read("s", "ann", "1")[1]) == ("a\n\nb", "3", "end")
def fails(f):
    try: f()
    except ValueError: return True
assert fails(lambda: r.publish("s", "x")) and fails(lambda: r.finish("s", "x")) and fails(lambda: r.open("s", "ann"))
now[0] = 59; assert r.read("s", "ann")[0] == 200; now[0] = 60; assert r.read("s", "ann") == (404, b""); r.open("s", "bob"); assert r.read("s", "bob") == (200, b": wait\n\n") and r.read("s", "ann")[0] == 404
import random
R = random.Random(5); r.open("t", "u"); full, got, last, done = "", "", None, None
for i in range(300):
    if R.random() < .6: t = R.choice(["a", " ", "\n", "ü\n", "data: x", ": c", "\n\n", "id: 7"]); r.publish("t", t); full += t
    if R.random() < .4:
        s, b = r.read("t", "u", last)
        if R.random() < .7: t, l, done = replay(b); got += t; last = l or last
r.finish("t", "end"); t, last, done = replay(r.read("t", "u", last)[1]); assert got + t == full and done == "end" and r.read("t", "u", last)[0] == 204
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m03-l03 title="Extraction with a budget"
Write `extract(docs, models, schema, rules, budget)`, which extracts data from many documents, with checks, a repair and an escalation to a stronger model, without ever exceeding the budget.

- `docs`: list of `(id, text)`. `models`: list of `(name, price, call)` from cheap to expensive; `call(prompt)` returns a string; each call costs exactly `price` (whole numbers). 
- `schema`: field → `(type, nullable)` with the types `"str"`, `"int"` or `"bool"`. `rules`: list of `(field, message, test)`; `test(value)` → bool, only called for values that aren't `None`.
- **Check of an answer**, giving a list of problems: if it isn't JSON: `["not valid JSON"]`; if it isn't an object: `["not an object"]`. Otherwise, in the order of the schema: `"<field>: missing"`, `"<field>: null not allowed"` or `"<field>: expected <type>"` (a bool isn't an int), then `"<field>: unexpected"` for unknown fields (alphabetical order). Only if there are no problems so far: `"<field>: <message>"` for each broken rule, in the order of the rules.
- **Procedure per document:** first model with the prompt `text`. If there are problems, once more the **same** model with `text + "\n\nYour last answer: " + answer + "\nProblems: " + "; ".join(problems)`. If there are still problems, the next model, starting again with the plain `text`, and so on (at most 2 calls per model).
- **Fair budget:** first, every document gets its **first call** of the first model, in the order of `docs`. Only then come repairs and escalations, document by document in the order of `docs`, each until it's finished. Before each call: if spent + price > budget, this document is given up (status `"budget"`), but later documents may still have cheaper calls left.
- Return `{"results": {id: {"status", "data", "model", "calls", "problems"}}, "spent"}`: status `"ok"` (then `problems` is `[]`), `"failed"` (all models tried) or `"budget"`; `data` is the dict or `None`; `model` is the successful model or `None`; `problems` are the last known ones (`[]` if there was no call).

@@starter
import json

def extract(docs, models, schema, rules, budget):
    pass
@@check
import json
S = {"no": ("str", False), "total": ("int", False), "vat": ("int", True)}; RU = [("total", "must be positive", lambda v: v > 0), ("no", "must have 4 digits", lambda v: len(v) == 4)]
def world(script):
    log = []
    def make(name, price):
        def call(prompt):
            d = prompt.split("|")[0]; log.append((name, prompt)); x = script[d][sum(1 for n, p in log if n == name and p.split("|")[0] == d) - 1 + (2 if name == "B" else 0)]
            return x if isinstance(x, str) else json.dumps(x)
        return name, price, call
    return [make("A", 1), make("B", 10)], log
good = {"no": "2031", "total": 5, "vat": None}
M, log = world({"d1": [good]}); assert extract([("d1", "d1|text")], M, S, RU, 99) == {"results": {"d1": {"status": "ok", "data": good, "model": "A", "calls": 1, "problems": []}}, "spent": 1}
M, log = world({"d1": ["oops", good]}); r = extract([("d1", "d1|text")], M, S, RU, 99); assert r["results"]["d1"]["calls"] == 2 and r["spent"] == 2 and log[1] == ("A", "d1|text\n\nYour last answer: oops\nProblems: not valid JSON"), log
def problems(x): M, _ = world({"d": [x] * 4}); return extract([("d", "d|")], M, S, RU, 99)["results"]["d"]
p = problems({"zz": 1, "total": True, "aa": 2, "vat": "x"}); assert p == {"status": "failed", "data": None, "model": None, "calls": 4, "problems": ["no: missing", "total: expected int", "vat: expected int", "aa: unexpected", "zz: unexpected"]}, p
assert problems({"no": None, "total": -1, "vat": 1})["problems"] == ["no: null not allowed"] and problems({"no": "1", "total": -1, "vat": 1})["problems"] == ["total: must be positive", "no: must have 4 digits"] and problems([1])["problems"] == ["not an object"]
bad = {**good, "total": 0}; M, log = world({"d1": [bad, bad, good], "d2": [good], "d3": [bad, good]}); D = [("d1", "d1|x"), ("d2", "d2|x"), ("d3", "d3|x")]
r = extract(D, M, S, RU, 99); assert [(n, p.split("|")[0]) for n, p in log] == [("A", "d1"), ("A", "d2"), ("A", "d3"), ("A", "d1"), ("B", "d1"), ("A", "d3")] and r["spent"] == 15 and r["results"]["d1"]["model"] == "B" and log[4][1] == "d1|x", log
M, log = world({"d1": [bad, bad, good], "d2": [good], "d3": [bad, good]}); r = extract(D, M, S, RU, 12); x = r["results"]; assert (x["d1"]["status"], x["d1"]["calls"], x["d1"]["problems"]) == ("budget", 2, ["total: must be positive"]) and x["d3"]["status"] == "ok" and r["spent"] == 5, r
M, log = world({"d1": [bad] * 4, "d2": [good], "d3": [good]}); r = extract(D, M, S, RU, 2); x = r["results"]; assert x["d3"] == {"status": "budget", "data": None, "model": None, "calls": 0, "problems": []} and x["d1"]["status"] == "budget" and x["d2"]["status"] == "ok" and r["spent"] == 2 and list(x) == ["d1", "d2", "d3"]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s07-m05-l06 title="What happened last night?"
You're looking at the log of a gateway after a bad night. `log` is a list of attempts (in any order): `{"t", "request", "feature", "model", "kind", "seconds", "cost"}`. `t` is the start in seconds, `kind` is `"ok"`, `"wait"`, `"retry"`, `"account"` or `"request"`. An attempt ends at `t + seconds`. Several attempts can belong to one `request`; the request has succeeded if any of its attempts is `"ok"`.

Write `incident(log, gap=60, min_failures=3)` returning a dict:

- `requests`, `failed`: the number of different requests, and how many of them didn't succeed.
- `outages`: per model, look at its attempts sorted by `t`. A **series** is a sequence of `"retry"` failures of this model, without an `"ok"` of the same model in between; other kinds are skipped and don't interrupt it. If the time between two neighbouring failures of a series is more than `gap`, a new series begins. Series with at least `min_failures` failures are outages: `{"model", "start", "end", "failures", "rescued"}`; `start` is the `t` of the first and `end` the end time of the last failure; `rescued` is the number of **different** requests with a failure in this series that succeeded in the end. Sorted by `start`, then `model`.
- `amplification`: attempts / requests, rounded to 2 decimals.
- `slowest`: `(request, seconds)` with the longest time from its first start to the end of its last attempt (if equal: the smaller request ID).
- `wasted`: the cost of all attempts that weren't `"ok"`.
- `per_feature`: feature → `(p50, p95)` of the total duration of the **successful** requests (from the first start to the end of the first `"ok"` attempt). Quantile q of n sorted values: the value at index `ceil(q · n) − 1`. Features without successful requests are left out.
- `alerts`: a sorted list of the models that had at least one `"account"` attempt.

An empty log gives 0 for numbers, `None` for `slowest`, and empty lists and dicts.

@@starter
import math

def incident(log, gap=60, min_failures=3):
    pass
@@check
import random
A = lambda t, r, m, k, s=1, c=0, f="chat": {"t": t, "request": r, "feature": f, "model": m, "kind": k, "seconds": s, "cost": c}
assert incident([]) == {"requests": 0, "failed": 0, "outages": [], "amplification": 0, "slowest": None, "wasted": 0, "per_feature": {}, "alerts": []}
L = [A(0, "r1", "main", "ok", 2, 5), A(10, "r2", "main", "retry", 5, 1), A(16, "r2", "main", "retry", 5, 1), A(20, "r3", "main", "wait"), A(22, "r2", "back", "ok", 3, 7), A(30, "r4", "main", "retry", 5), A(36, "r4", "back", "account"), A(50, "r5", "main", "ok", 4, 5, "sum"), A(60, "r6", "main", "retry", 9, 2, "sum"), A(65, "r7", "main", "request", 1, 0, "sum")]
random.Random(1).shuffle(L); r = incident(L)
assert (r["requests"], r["failed"]) == (7, 4) and r["outages"] == [{"model": "main", "start": 10, "end": 35, "failures": 3, "rescued": 1}] and r["amplification"] == 1.43 and r["slowest"] == ("r2", 15) and r["wasted"] == 4 and r["per_feature"] == {"chat": (2, 15), "sum": (4, 4)} and r["alerts"] == ["back"], r
F = [A(t, f"q{i}", "m", "retry", 2) for i, t in enumerate([0, 60, 120, 181, 200, 210])]; assert [(o["start"], o["end"], o["failures"]) for o in incident(F)["outages"]] == [(0, 122, 3), (181, 212, 3)] and len(incident(F, gap=61)["outages"]) == 1 and incident(F, min_failures=4)["outages"] == []
F += [A(5, "z", "n", "retry"), A(6, "z", "n", "retry"), A(7, "z", "n", "ok"), A(8, "y", "n", "retry")]; assert all(o["model"] == "m" for o in incident(F)["outages"]) and incident(F, min_failures=2)["outages"][1]["rescued"] == 1
P = [A(i, f"p{i:03}", "m", "ok", i + 1, f="x") for i in range(100)]; assert incident(P)["per_feature"] == {"x": (50, 95)} and incident(P)["slowest"] == ("p099", 100)
r = incident([A(0, "b", "m", "ok", 5), A(1, "a", "m", "ok", 5), A(20, "c", "m", "ok", 2), A(20, "c", "k", "retry", 3)]); assert r["slowest"] == ("a", 5) and r["per_feature"]["chat"] == (5, 5)
print("✓ Challenge 4 passed")
