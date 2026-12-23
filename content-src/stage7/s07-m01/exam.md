@@meta
id: s07-m01-exam
title: "Model Providers & Their APIs Exam"

@@section intro
This exam checks whether you can read and build requests for the three large providers and for compatible servers, keep a valid history, normalise stop reasons and token usage, and hide the differences behind one client.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s07-m01-l01
A model "remembers" your name in the third turn of a chat over a stateless API. How?

@@options
- The model was trained on the first turn
- The provider recognises your IP address
+ The application sent the earlier turns again
- The API key stores the conversation
@@explain
Every request must contain (or point to) everything the model should know.

@@quiz x2 type=scenario lesson=s07-m01-l01
A chat's bill grows much faster than the number of turns. What's the main reason?

@@options
+ Each turn sends the whole history again as input
- Answers get longer with every turn
- The price per token rises during a conversation
- System prompts are charged twice
@@explain
The sum of all inputs grows roughly with the square of the number of turns.

@@quiz x3 type=predict lesson=s07-m01-l01
```python
turns = 4
new = 100
print(sum(new * t for t in range(1, turns + 1)))
```

@@options
- `400`
- `100`
- `1600`
+ `1000`
@@explain
100 + 200 + 300 + 400: the input tokens of four turns when each adds 100 tokens.

@@quiz x4 type=mc lesson=s07-m01-l02
What does the `output` of an OpenAI response contain?

@@options
- Always exactly one message
+ A list of items of different types, such as reasoning, function calls and messages
- The text as a string
- One item per token
@@explain
Go through the list and check each item's type.

@@quiz x5 type=debug lesson=s07-m01-l02
`response.output[0].content[0].text` worked in the first tests and now raises an AttributeError with a reasoning model. Why?

@@options
- The SDK is too old
- The model returned no answer
- The key has expired
+ The first item is a reasoning item, not a message
@@explain
Use `output_text` or search for the item type.

@@quiz x6 type=mc lesson=s07-m01-l02
What do you have to decide before you use `previous_response_id`?

@@options
+ Whether the conversation may be stored at the provider
- How many GPUs the provider uses
- Which tokenizer to use
- Whether the answer is in JSON
@@explain
Server-side state needs stored responses. That's a question of data protection too.

@@quiz x7 type=scenario lesson=s07-m01-l02
A response has the status `incomplete` with the reason `max_output_tokens`, and the text is empty. What happened, most likely?

@@options
- The prompt was empty
- The model refused
+ The reasoning used up the whole output limit
- The network connection broke
@@explain
Reasoning tokens count towards the limit. Raise it or lower the effort.

@@quiz x8 type=mc lesson=s07-m01-l03
Which field is required in Anthropic's Messages API, but not in OpenAI's Responses API?

@@options
- `model`
- `temperature`
- `system`
+ `max_tokens`
@@explain
There's no default for the output limit.

@@quiz x9 type=predict lesson=s07-m01-l03
```python
u = {"input_tokens": 20, "cache_creation_input_tokens": 500, "cache_read_input_tokens": 1500}
print(u["input_tokens"], sum(u.values()))
```

@@options
- `2020 2020`
+ `20 2020`
- `20 1500`
- `520 2020`
@@explain
The model read 2,020 tokens; only 20 were neither written to nor read from the cache.

@@quiz x10 type=debug lesson=s07-m01-l03
An assistant message contains three `tool_use` blocks. Your code sends three user messages, one per result, each after its own API call. The first call already fails with a 400 error. What's the fix?

@@options
+ One user message with all three `tool_result` blocks
- Three assistant messages
- Sending the results as system messages
- Setting `is_error` to true
@@explain
All calls of a message must be answered in the message that follows directly.

@@quiz x11 type=mc lesson=s07-m01-l03
Why should you append `m.content` completely and unchanged to the history?

@@options
- To save tokens
- Because text blocks are signed
+ Because it may contain thinking and tool blocks that the next request needs
- Because the user wants to see everything
@@explain
Storing only the text loses the calls and breaks the conversation.

@@quiz x12 type=mc lesson=s07-m01-l04
What are "steps" in Gemini's Interactions API?

@@options
- Training steps of the model
+ The typed parts of a turn: thoughts, function calls, outputs
- Retries after an error
- Levels of thinking
@@explain
They correspond to OpenAI's items and Anthropic's blocks.

@@quiz x13 type=predict lesson=s07-m01-l04
```python
u = {"total_input_tokens": 100, "total_output_tokens": 30, "total_thought_tokens": 270}
print(round(u["total_output_tokens"] / (u["total_output_tokens"] + u["total_thought_tokens"]), 2))
```

@@options
- `0.3`
- `0.9`
- `0.08`
+ `0.1`
@@explain
Only 10% of the billed output is visible. Thinking is reported separately, but costs the same.

@@quiz x14 type=scenario lesson=s07-m01-l04
A legacy script reads `candidates[0].content.parts[0].text`. Which API does it use, and what's sensible?

@@options
- OpenAI's Chat Completions; add a base URL
- Anthropic's Messages; add `max_tokens`
+ Gemini's `generateContent`; it still works, but new code should use the Interactions API
- vLLM's own format; it can't be migrated
@@explain
"candidates" and "parts" are the vocabulary of the older Gemini API.

@@quiz x15 type=mc lesson=s07-m01-l05
What does "OpenAI-compatible" promise?

@@options
+ That requests and responses have the same shape
- That the model gives the same answers
- That every field has an effect
- That the server is run by OpenAI
@@explain
Test each feature you rely on.

@@quiz x16 type=scenario lesson=s07-m01-l05
With a local server, `prompt_tokens` is exactly 4096 for every long document, and summaries never mention the first pages. What's going on?

@@options
- The documents are all equally long
- The model ignores the beginning on purpose
- The temperature is too low
+ The prompt is cut to the server's context length without an error
@@explain
Set the context length explicitly and compare the count with your own.

@@quiz x17 type=mc lesson=s07-m01-l05
A classifier answers "refund" with a log-probability of −0.7. How sure is it, roughly?

@@options
- 70%
+ 50%
- 7%
- 93%
@@explain
exp(−0.7) ≈ 0.5. That's a case for a person to look at.

@@quiz x18 type=mc lesson=s07-m01-l06
What's an adapter in a provider-neutral client?

@@options
- A faster network connection
- A fine-tuned copy of the model
+ Code that translates neutral requests and results to and from one provider's format
- A list of prices
@@explain
One adapter per provider, consisting of `build` and `parse`.

@@quiz x19 type=debug lesson=s07-m01-l06
A client maps stop reasons with `STOP.get(reason, "end")`. A provider adds a new reason for broken structured output, and wrong data reaches the database. What was the mistake?

@@options
- Using a dict
- Not retrying
- Reading the stop reason at all
+ The default counts unknown reasons as success
@@explain
Unknown values must become something like "other", which the application doesn't accept.

@@quiz x20 type=scenario lesson=s07-m01-l06
You want to test an application's error handling in CI, without keys and without costs. What does the design need?

@@options
+ A transport passed in from outside, so that tests can use a fake
- A cheaper model
- A second account at the provider
- A longer timeout
@@explain
Dependency injection. The fake returns exactly the errors you want to test.

@@quiz x21 type=mc lesson=s07-m01-l06
What's a good reason to use the provider's SDK directly, without a layer of your own?

@@options
- You want to switch providers often
- You need one place for costs and logging
+ A small program that uses one provider only
- You want to test without a network
@@explain
A layer pays off when there are several providers or shared concerns. For a small script it's extra work.

@@exercise c1 level=challenge lesson=s07-m01-l03 title="One history, two dialects"
A neutral history is a list of dicts:

- `{"role": "user", "text"}`
- `{"role": "assistant", "text", "calls": [{"id", "name", "args"}]}` (`calls` may be missing; `text` may be `""`)
- `{"role": "tool", "id", "text", "error"}` (`error` may be missing)

Write two functions that convert it to the messages part of a request:

- `to_openai(history)` → the `input` list for the Responses API: `{"role", "content"}` for texts (skip empty assistant texts); each call becomes `{"type": "function_call", "call_id", "name", "arguments"}` with the arguments as a JSON string (`json.dumps(args)`); each tool message becomes `{"type": "function_call_output", "call_id", "output"}`; for errors, the output is `"ERROR: "` + text.
- `to_anthropic(history)` → the `messages` list: user texts and assistant messages without calls keep a string `content`; an assistant message with calls gets a block list (a text block only if the text isn't empty); consecutive tool messages become one user message with `tool_result` blocks (`"is_error": True` only for errors), and a **user message directly after tool results is added to that same message** as a text block.

Both raise `ValueError` if a tool message answers an ID that isn't open, or if calls are still open when a user or assistant message follows, or at the end. A call is open from its assistant message until its result. Neither function changes the input.

@@starter
import json

def to_openai(history):
    pass


def to_anthropic(history):
    pass
@@check
import json, copy
U = lambda t: {"role": "user", "text": t}; T = lambda i, t, **k: {"role": "tool", "id": i, "text": t, **k}
A = lambda t, *c: {"role": "assistant", "text": t, "calls": [{"id": i, "name": n, "args": a} for i, n, a in c]}
h = [U("hi"), A("", ("1", "f", {"x": 1}), ("2", "g", {})), T("2", "two"), T("1", "bad", error=True), U("and now?"), {"role": "assistant", "text": "done"}, U("ok"), A("look", ("3", "f", {})), T("3", "3!", error=False), A("fine")]
keep = copy.deepcopy(h); o, a = to_openai(h), to_anthropic(h); assert h == keep, "don't modify the input"
assert o == [{"role": "user", "content": "hi"}, {"type": "function_call", "call_id": "1", "name": "f", "arguments": '{"x": 1}'}, {"type": "function_call", "call_id": "2", "name": "g", "arguments": "{}"},
    {"type": "function_call_output", "call_id": "2", "output": "two"}, {"type": "function_call_output", "call_id": "1", "output": "ERROR: bad"}, {"role": "user", "content": "and now?"}, {"role": "assistant", "content": "done"}, {"role": "user", "content": "ok"},
    {"role": "assistant", "content": "look"}, {"type": "function_call", "call_id": "3", "name": "f", "arguments": "{}"}, {"type": "function_call_output", "call_id": "3", "output": "3!"}, {"role": "assistant", "content": "fine"}], o
assert a == [{"role": "user", "content": "hi"}, {"role": "assistant", "content": [{"type": "tool_use", "id": "1", "name": "f", "input": {"x": 1}}, {"type": "tool_use", "id": "2", "name": "g", "input": {}}]},
    {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "2", "content": "two"}, {"type": "tool_result", "tool_use_id": "1", "content": "bad", "is_error": True}, {"type": "text", "text": "and now?"}]},
    {"role": "assistant", "content": "done"}, {"role": "user", "content": "ok"}, {"role": "assistant", "content": [{"type": "text", "text": "look"}, {"type": "tool_use", "id": "3", "name": "f", "input": {}}]},
    {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "3", "content": "3!"}]}, {"role": "assistant", "content": "fine"}], a
c = ("1", "f", {})
for bad in ([U("a"), T("1", "x")], [U("a"), A("", c)], [U("a"), A("", c), U("b")], [U("a"), A("", c), A("b")], [U("a"), A("", c), T("1", "x"), T("1", "x")], [U("a"), A("", c, ("2", "f", {})), T("1", "x"), U("b")]):
    for f in (to_openai, to_anthropic):
        try:
            f(bad)
        except ValueError:
            continue
        raise AssertionError((f.__name__, "must raise ValueError for", bad))
assert to_openai([]) == [] == to_anthropic([])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m01-l06 title="Three responses, one result"
Write `parse(provider, r)` for `"openai"` (Responses), `"anthropic"` (Messages) and `"gemini"` (Interactions). Return a dict with:

- `text`: all visible text joined (for OpenAI: `output_text` parts of `message` items);
- `calls`: a list of `(id, name, args)` with `args` as a dict; for OpenAI use `call_id`;
- `stop`, by the first rule that fits:
  1. `"refused"`: OpenAI: any `refusal` part in a message, or incomplete with the reason `content_filter`; Anthropic: `refusal`;
  2. `"length"`: OpenAI: status `incomplete` with the reason `max_output_tokens`; Anthropic: `max_tokens`; Gemini: status `incomplete`;
  3. `"tools"`: OpenAI: status `completed` with at least one call; Anthropic: `tool_use`; Gemini: `requires_action`;
  4. `"end"`: OpenAI and Gemini: `completed`; Anthropic: `end_turn` or `stop_sequence`;
  5. `"other"`;
- `usage`: `(input, cached, output)` with all input tokens, the cached part, and all output tokens including thinking. Missing or `None` fields count as 0.

**Safety rule:** `calls` must be empty unless `stop` is `"tools"`. (Broken arguments of a cut-off call must therefore never be parsed.) Skip unknown items, blocks and steps. Raise `ValueError` for other providers.

@@starter
import json

def parse(provider, r):
    pass
@@check
import json
msg = lambda *c: {"type": "message", "content": list(c)}; ot = lambda t: {"type": "output_text", "text": t}; fc = lambda a: {"type": "function_call", "id": "fc_9", "call_id": "c1", "name": "f", "arguments": a}
O = lambda st, *o, why=None, **u: {"status": st, "incomplete_details": {"reason": why} if why else None, "output": list(o), "usage": u or None}
r = parse("openai", O("completed", {"type": "reasoning", "summary": []}, msg(ot("A"), ot("B")), {"type": "new"}, msg(ot("C")), input_tokens=10, input_tokens_details={"cached_tokens": 4}, output_tokens=7)); assert r == {"text": "ABC", "calls": [], "stop": "end", "usage": (10, 4, 7)}, r
r = parse("openai", O("completed", msg(ot("wait")), fc('{"a": [1]}'))); assert r == {"text": "wait", "calls": [("c1", "f", {"a": [1]})], "stop": "tools", "usage": (0, 0, 0)}, r
r = parse("openai", O("incomplete", fc('{"a": [1'), why="max_output_tokens")); assert r["stop"] == "length" and r["calls"] == [], "never parse the arguments of a cut-off call"
assert parse("openai", O("incomplete", why="content_filter"))["stop"] == "refused" and parse("openai", O("completed", msg({"type": "refusal", "refusal": "no"})))["stop"] == "refused"
assert parse("openai", O("failed"))["stop"] == "other" and parse("openai", O("incomplete", why="new_reason"))["stop"] == "other" and parse("openai", O("queued", fc("{}")))["calls"] == []
tu = {"type": "tool_use", "id": "t1", "name": "g", "input": {"b": 2}}
N = lambda st, *c, **u: {"stop_reason": st, "content": list(c), "usage": u}
r = parse("anthropic", N("tool_use", {"type": "thinking", "thinking": "hm"}, {"type": "text", "text": "x"}, tu, input_tokens=5, cache_read_input_tokens=90, cache_creation_input_tokens=None, output_tokens=8)); assert r == {"text": "x", "calls": [("t1", "g", {"b": 2})], "stop": "tools", "usage": (95, 90, 8)}, r
assert [parse("anthropic", N(s, tu))["stop"] for s in ("end_turn", "stop_sequence", "max_tokens", "refusal", "pause_turn")] == ["end", "end", "length", "refused", "other"]
assert parse("anthropic", N("max_tokens", tu))["calls"] == [] and parse("anthropic", N("end_turn", input_tokens=1, cache_creation_input_tokens=9, output_tokens=1))["usage"] == (10, 0, 1)
G = lambda st, *s, **u: {"status": st, "steps": list(s), "usage": u}; mo = lambda *c: {"type": "model_output", "content": list(c)}
r = parse("gemini", G("requires_action", {"type": "thought"}, {"type": "function_call", "id": "g1", "name": "h", "arguments": {"c": 3}}, total_input_tokens=50, total_cached_tokens=None, total_output_tokens=4, total_thought_tokens=16)); assert r == {"text": "", "calls": [("g1", "h", {"c": 3})], "stop": "tools", "usage": (50, 0, 20)}, r
r = parse("gemini", G("completed", mo({"type": "text", "text": "p"}, {"type": "image", "data": "…"}), {"type": "?"}, mo({"type": "text", "text": "q"}))); assert r["text"] == "pq" and r["stop"] == "end"
assert parse("gemini", G("incomplete", {"type": "function_call", "id": "g", "name": "h", "arguments": {}})) == {"text": "", "calls": [], "stop": "length", "usage": (0, 0, 0)} and parse("gemini", G("failed"))["stop"] == "other"
try:
    parse("acme", {}); raise AssertionError("must raise ValueError")
except ValueError:
    pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m01-l01 title="Keep the chat within its limits"
Long chats need a rule for what to send. Write a class `Chat(send, count, context, max_output, system="")`:

- `count(text)` returns the tokens of a text; `send(system, messages, max_output)` returns `{"text", "stop"}` or raises.
- `ask(text)` builds the messages to send: the history plus the new user message, where messages are `{"role", "content"}`. The budget is `context − max_output` tokens for system plus all messages (add up `count` of each content). While it's exceeded, drop the **oldest turn** (a user message and its answer) from what is **sent**. The full history stays stored. If the new message alone doesn't fit, raise `ValueError` and store nothing.
- With `stop == "end"`, store the user message and the answer, and return the text.
- With `stop == "length"`, ask for a continuation up to **2** times: send the same messages plus the assistant's text so far, plus `{"role": "user", "content": "Continue exactly where you stopped."}`. Join the parts. The budget for a continuation includes these two messages, too (drop old turns again if needed; if even that isn't enough, stop continuing). If it's still cut off at the end, return the joined text and set `self.cut = True` (otherwise `ask` sets it to `False`). The history stores the question and the joined text only, never the "Continue" messages.
- With any other stop reason, raise `RuntimeError` and store nothing. If `send` raises, store nothing.
- `self.history` is the full list of stored messages; `self.dropped` is the number of messages left out in the **last request sent**.

@@starter
class Chat:
    def __init__(self, send, count, context, max_output, system=""):
        pass

    def ask(self, text):
        pass
@@check
log, script = [], []
def send(system, messages, max_output):
    log.append([dict(m) for m in messages]); r = script.pop(0)
    if isinstance(r, Exception): raise r
    return {"text": r[0], "stop": r[1]}
count = lambda t: len(t.split())
U = lambda t: {"role": "user", "content": t}; A = lambda t: {"role": "assistant", "content": t}; CONT = U("Continue exactly where you stopped.")
c = Chat(send, count, context=20, max_output=5, system="be nice")            # 15 for system and messages, 13 for messages
script += [("a1 a1", "end"), ("a2 a2", "end"), ("a3", "end")]
assert c.ask("q1 q1 q1") == "a1 a1" and log[-1] == [U("q1 q1 q1")] and c.dropped == 0 and c.cut is False
c.ask("q2 q2 q2"); assert log[-1] == [U("q1 q1 q1"), A("a1 a1"), U("q2 q2 q2")] and c.dropped == 0
c.ask("q3 q3 q3 q3"); assert log[-1] == [U("q2 q2 q2"), A("a2 a2"), U("q3 q3 q3 q3")] and c.dropped == 2 and len(c.history) == 6, (log[-1], c.dropped)
n = len(log)
try:
    c.ask("w " * 14); raise AssertionError("must raise ValueError")
except ValueError:
    assert len(log) == n and len(c.history) == 6
script += [("w", "end")]; c.ask("w " * 13); assert len(log[-1]) == 1 and c.dropped == 6 and len(c.history) == 8, "exactly at the limit is fine"
for bad, kind in [(("x", "refused"), RuntimeError), (ConnectionError("down"), ConnectionError)]:
    script += [bad]
    try:
        c.ask("again"); raise AssertionError("must raise")
    except kind:
        assert len(c.history) == 8
d = Chat(send, count, 20, 5); script += [("one two ", "length"), ("three ", "length"), ("four", "end")]
assert d.ask("go") == "one two three four" and d.cut is False and d.history == [U("go"), A("one two three four")]
assert log[-2] == [U("go"), A("one two "), CONT] and log[-1] == [U("go"), A("one two three "), CONT], log[-1]
script += [("p ", "length"), ("q ", "length"), ("r ", "length")]; n = len(log); assert d.ask("more") == "p q r " and d.cut is True and len(log) == n + 3 and d.history[-1] == A("p q r ") and len(d.history) == 4
assert log[-3] == [U("go"), A("one two three four"), U("more")] and log[-1][0] == U("go"), log[-1]
e = Chat(send, count, 14, 4); script += [("h h h", "end"), ("k k", "length"), ("l", "end")]; e.ask("g g"); assert e.ask("m") == "k kl" and log[-1] == [U("m"), A("k k"), CONT] and e.dropped == 2, "a continuation needs room as well"
f = Chat(send, count, 10, 4); script += [("k k", "length")]; n = len(log); assert f.ask("m") == "k k" and f.cut is True and len(log) == n + 1, "no room to continue"
script += [("fine", "end")]; f.ask("m"); assert f.cut is False
g = Chat(send, count, 20, 5); script += [("k ", "length"), ("x", "refused")]
try:
    g.ask("m"); raise AssertionError("must raise")
except RuntimeError:
    assert g.history == []
print("✓ Challenge 3 passed")
