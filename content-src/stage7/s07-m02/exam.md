@@meta
id: s07-m02-exam
title: "Authentication & Streaming Exam"

@@section intro
This exam checks whether you can keep API keys safe, build a proxy with signed tokens and limits, parse and accumulate event streams, relay them to users, and write a small FastAPI service.

- **Part A:** 21 questions across all 6 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s07-m02-l01
Which header does the Gemini API expect for an API key?

@@options
- `x-api-key`
- `Cookie`
+ `x-goog-api-key`
- `anthropic-version`
@@explain
OpenAI uses `Authorization: Bearer`, Anthropic accepts `x-api-key`.

@@quiz x2 type=scenario lesson=s07-m02-l01
A key was in a notebook that you shared with the whole company by e-mail. What's right?

@@options
+ Treat it as leaked: revoke it and create a new one
- Ask everyone to delete the e-mail
- Nothing, since it stayed in the company
- Rename the key
@@explain
You can't control copies. A new key costs a few minutes.

@@quiz x3 type=debug lesson=s07-m02-l01
`os.environ.get("OPENAI_API_KEY", "sk-proj-…")` is in the code "as a fallback for colleagues". What's the problem?

@@options
- `get` doesn't work with environment variables
- The variable name is wrong
- Fallbacks are slow
+ The key is now in the source code and in the Git history
@@explain
Stop with a clear message if the variable is missing.

@@quiz x4 type=mc lesson=s07-m02-l01
Why use a separate key for each application and environment?

@@options
- Providers limit the number of requests per key to one
+ A leak affects one application only, and costs can be assigned
- Keys expire after one use
- It makes requests faster
@@explain
You can also give each one its own spending limit.

@@quiz x5 type=mc lesson=s07-m02-l02
Which part of a request may come from the browser in a well-designed chat proxy?

@@options
- The system prompt
- The provider's model ID
- The output limit
+ The user's message
@@explain
Everything that costs money or steers the behaviour is decided on the server.

@@quiz x6 type=predict lesson=s07-m02-l02
```python
now, exp = 1000, 1000
print("valid" if now < exp else "expired")
```

@@options
- `valid`
+ `expired`
- nothing
- an error
@@explain
At the moment `exp`, the token isn't valid any more. Test such borders on purpose.

@@quiz x7 type=debug lesson=s07-m02-l02
A server decodes a token's payload, looks up the user in the database, and then checks the signature. What's wrong?

@@options
- The database is slow
- The signature must be decoded, too
+ It works with data that isn't verified yet
- Tokens need no signature
@@explain
Check the signature first. Before that, the payload is input from a stranger.

@@quiz x8 type=mc lesson=s07-m02-l02
Does a strict CORS configuration protect your chat endpoint from scripts that abuse it?

@@options
+ No, CORS is enforced by browsers, and a script isn't a browser
- Yes, completely
- Yes, if the endpoint uses HTTPS
- Only for POST requests
@@explain
You need tokens, quotas and output limits.

@@quiz x9 type=mc lesson=s07-m02-l03
A network chunk of a stream contains…

@@options
- exactly one event
- exactly one token
- at least one complete line
+ any number of bytes, possibly half an event or half a character
@@explain
Therefore, a parser needs a buffer.

@@quiz x10 type=predict lesson=s07-m02-l03
```python
raw = "data: a\ndata: b\n\ndata: c\n"
events = raw.split("\n\n")[:-1]
print(len(events))
```

@@options
- `0`
+ `1`
- `2`
- `3`
@@explain
Only the first event (with two data lines) is finished by a blank line. "c" is still open.

@@quiz x11 type=debug lesson=s07-m02-l03
A client for a compatible server crashes at the very end of each answer with a JSONDecodeError. What's the cause?

@@options
+ The last event is `[DONE]`, which isn't JSON
- The answer contains Unicode
- The server closes the connection too early
- The usage is missing
@@explain
Check for the end mark before you parse.

@@quiz x12 type=mc lesson=s07-m02-l03
What's the purpose of lines such as `: ping` in an event stream?

@@options
- They contain the token count
- They start a new event
+ They're comments that keep an idle connection open
- They report an error
@@explain
Parsers ignore them. They aren't progress for the user, though.

@@quiz x13 type=mc lesson=s07-m02-l04
What do you need the `index` of a content block or tool call for?

@@options
- To sort the answers by quality
+ To add each piece to the right block
- To compute the price
- To detect the language
@@explain
Pieces of several blocks may be interleaved.

@@quiz x14 type=predict lesson=s07-m02-l04
```python
import json
text = '{"a": [1, 2'
try:
    print(json.loads(text))
except json.JSONDecodeError:
    print(json.loads(text + "]}"))
```

@@options
- `{'a': [1]}`
- `{'a': [1, 2`
- an error
+ `{'a': [1, 2]}`
@@explain
Closing the brackets makes it valid. But "2" might have become "25", so use it for display only.

@@quiz x15 type=scenario lesson=s07-m02-l04
A tool block in a stream is complete, but the message hasn't ended yet. Should your agent run the tool, which sends an e-mail, right now?

@@options
- Yes, that saves time
- Yes, if the JSON is valid
+ No, first wait for the end of the message and check the stop reason
- No, tools can't be streamed
@@explain
The message might still end with an error or a refusal.

@@quiz x16 type=mc lesson=s07-m02-l05
Two streams have the same total time. Stream A has a time to first token of 0.4 s, stream B of 6 s. What's true?

@@options
+ A feels faster to a reader, but for a program that needs the whole text they're equal
- B is cheaper
- A generates more tokens
- B has the better model
@@explain
Which measure counts depends on who's waiting.

@@quiz x17 type=debug lesson=s07-m02-l05
After users close the page, the provider's log shows that answers are generated to the end. What's missing?

@@options
- A higher rate limit
- A shorter prompt
- A second provider
+ The server must close the upstream stream when the client disconnects
@@explain
For example with `finally: upstream.close()` in the relay's generator.

@@quiz x18 type=scenario lesson=s07-m02-l05
The provider fails after 100 words were displayed. What's the best reaction?

@@options
- Send status 500
+ Send an error event, keep the partial text marked as incomplete, and offer a retry
- Append the answer of another model
- End the stream as if all was well
@@explain
The status 200 was sent long ago, and a second attempt would be a different text.

@@quiz x19 type=mc lesson=s07-m02-l06
Which status does FastAPI send if the JSON body doesn't fit the Pydantic model?

@@options
- 200
- 404
+ 422
- 502
@@explain
The body of the response lists the wrong fields.

@@quiz x20 type=debug lesson=s07-m02-l06
Inside an `async def` route, somebody wrote `time.sleep(2)`. What's the effect under load?

@@options
- Only this request waits
+ All requests of this process wait
- FastAPI reports an error
- The sleep is ignored
@@explain
It blocks the event loop. `await asyncio.sleep(2)` lets the others run.

@@quiz x21 type=mc lesson=s07-m02-l06
How do you replace the real model client in a test of a FastAPI app?

@@options
- By editing the route's source code
- By blocking the network
- With a second FastAPI app
+ With `app.dependency_overrides`
@@explain
The client must come from a dependency for that. It's dependency injection again.

@@exercise c1 level=challenge lesson=s07-m02-l03 title="Three dialects, one stream"
Write a generator `texts(chunks, dialect)` that reads byte chunks and yields normalised tuples **as early as possible**:

- `("text", str)` for each non-empty piece of visible text,
- finally exactly one of `("end", reason)` or `("error", message)`; then stop, without reading further chunks.

Dialects:

- `"chat"`: SSE with `data:` lines. Text in `choices[0].delta.content` (may be missing or `None`; `choices` may be empty); remember the last `finish_reason` that isn't `None`; `[DONE]` → `("end", finish_reason)`.
- `"responses"`: the type is in the JSON field `type` (`event:` lines may be missing). `response.output_text.delta` → text in `delta`; `response.completed` → `("end", "completed")`; `response.incomplete` → `("end", response.incomplete_details.reason)`; `response.failed` → `("error", response.error.message)`; `error` → `("error", message)` (field `message`).
- `"jsonl"`: one JSON object per line, ended by `\n` (no SSE): text in `message.content`; an object with `done: true` → `("end", done_reason)` (after its text, if it has any); an object with `error` → `("error", its value)`. Ignore blank lines.

For all: chunks can be cut anywhere (also inside characters and `\r\n`); unknown types and comments are ignored; if the data ends without an end mark, yield `("error", "stream ended early")`. If the chunk iterator raises an exception, yield `("error", <class name of the exception>)`.

@@starter
import codecs, json

def texts(chunks, dialect):
    pass
@@check
import json
def cut(raw, n): return [raw[i:i + n] for i in range(0, len(raw), n)]
def allsame(raw, dialect, want):
    for n in (1, 2, 3, 5, 11, 64, 10_000):
        got = list(texts(cut(raw, n), dialect)); assert got == want, (dialect, n, got)
sse = lambda *o, nl="\n", ev=False: "".join((f"event: {x['type']}{nl}" if ev else "") + "data: " + (x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)) + nl * 2 for x in o).encode()
ch = lambda c=None, f=None: {"choices": [{"delta": {"content": c} if c is not None else {}, "finish_reason": f}]}
allsame(b": hi\n\n" + sse(ch(""), ch("Grü"), ch("ße 😀"), ch(None, "stop"), {"choices": [], "usage": {}}, "[DONE]", "garbage"), "chat", [("text", "Grü"), ("text", "ße 😀"), ("end", "stop")])
allsame(sse(ch("a"), ch("b", "length"), "[DONE]", nl="\r\n"), "chat", [("text", "a"), ("text", "b"), ("end", "length")])
allsame(sse(ch("a"), ch(None, "stop")), "chat", [("text", "a"), ("error", "stream ended early")])
d = lambda t: {"type": "response.output_text.delta", "delta": t}
allsame(sse({"type": "response.created"}, d("ä"), {"type": "response.new_thing", "delta": "no"}, d("b"), {"type": "response.completed", "response": {}}, ev=True), "responses", [("text", "ä"), ("text", "b"), ("end", "completed")])
allsame(sse(d("x"), {"type": "response.incomplete", "response": {"incomplete_details": {"reason": "max_output_tokens"}}}), "responses", [("text", "x"), ("end", "max_output_tokens")])
allsame(sse(d("x"), {"type": "response.failed", "response": {"error": {"code": "server_error", "message": "oops"}}}), "responses", [("text", "x"), ("error", "oops")])
allsame(sse({"type": "error", "message": "bad"}, d("x")), "responses", [("error", "bad")])
j = lambda *o: "".join(json.dumps(x, ensure_ascii=False) + "\n" for x in o).encode()
allsame(j({"message": {"content": "ü"}, "done": False}) + b"\n" + j({"message": {"content": "!"}, "done": True, "done_reason": "stop"}), "jsonl", [("text", "ü"), ("text", "!"), ("end", "stop")])
allsame(j({"message": {"content": ""}, "done": False}, {"error": "model not found"}), "jsonl", [("error", "model not found")]); allsame(b'{"message": {"content": "x"}, "done": tr', "jsonl", [("error", "stream ended early")]); allsame(b"", "chat", [("error", "stream ended early")])
def boom(): yield sse(ch("a")); raise ConnectionResetError("10.0.0.1")
assert list(texts(boom(), "chat")) == [("text", "a"), ("error", "ConnectionResetError")]
def after(): yield sse(ch("a"), "[DONE]"); raise AssertionError("don't read on after the end")
assert list(texts(after(), "chat"))[-1] == ("end", None)
g = texts(after(), "chat"); assert next(g) == ("text", "a")
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s07-m02-l02 title="Sessions that can be revoked"
Signed tokens are valid until they expire, even if a user logs out. Write a class `Sessions(secrets, clock, ttl=600, max_age=3600)` that solves this and supports the rotation of the secret. `secrets` is a dict key ID → bytes. The **last** entry is the current one, and all of them are accepted.

Token format: `kid + "." + body + "." + signature`: the body is URL-safe base64 without `=` of the JSON `{"sub", "sid", "iat", "exp"}`; the signature is the HMAC-SHA256 of `kid + "." + body` with that key, encoded in the same way.

- `login(user)` returns a token with a new session ID (`"s1"`, `"s2"`, … for each login) and `iat` = now, `exp` = now + ttl.
- `check(token)` returns `(user, sid)` or raises `PermissionError` with `"invalid"` (anything wrong with shape, key ID or signature), `"expired"` or `"revoked"`, in this order.
- `refresh(token)` checks the token in the same way and returns a new one with the same `sub`, `sid` and `iat`, signed with the current key, and `exp = min(now + ttl, iat + max_age)`. If now ≥ iat + max_age, raise `PermissionError("expired")`.
- `logout(token)` revokes the session (all tokens with this `sid`); a token that's invalid raises as in `check`, but for one that's expired or already revoked, nothing happens.
- `rotate(kid, secret)` adds a new current secret; `drop(kid)` removes one, and tokens signed with it become invalid. Dropping the current one raises `ValueError`.

@@starter
import base64, hashlib, hmac, json

class Sessions:
    def __init__(self, secrets, clock, ttl=600, max_age=3600):
        pass
@@check
import base64, hashlib, hmac, json
now = [0]
def why(f):
    try: f()
    except PermissionError as e: return str(e)
    raise AssertionError("must raise PermissionError")
S = Sessions({"k1": b"one"}, lambda: now[0]); a = S.login("ann"); b = S.login("bob"); assert a.split(".")[0] == "k1" and "=" not in a
dec = lambda t: json.loads(base64.urlsafe_b64decode(t.split(".")[1] + "==")); assert dec(a) == {"sub": "ann", "sid": "s1", "iat": 0, "exp": 600}, dec(a)
kid, body, sig = a.split("."); want = base64.urlsafe_b64encode(hmac.new(b"one", f"k1.{body}".encode(), hashlib.sha256).digest()).rstrip(b"=").decode(); assert sig == want
assert S.check(a) == ("ann", "s1") and S.check(b) == ("bob", "s2")
fake = base64.urlsafe_b64encode(json.dumps({**dec(a), "sub": "root"}).encode()).rstrip(b"=").decode()
for bad in (f"k1.{fake}.{sig}", f"k9.{body}.{sig}", f"{body}.{sig}", a + "x", "", None, "a.b.c.d", "k1.ü.ü"): assert why(lambda: S.check(bad)) == "invalid", bad
now[0] = 599; S.rotate("k2", b"two"); assert S.check(a)[0] == "ann"; a2 = S.refresh(a); assert a2.startswith("k2.") and dec(a2) == {"sub": "ann", "sid": "s1", "iat": 0, "exp": 1199}
mixed = "k2." + a.split(".", 1)[1]; assert why(lambda: S.check(mixed)) == "invalid", "the key ID is part of the signed text"
now[0] = 600; assert why(lambda: S.check(a)) == "expired" and why(lambda: S.refresh(a)) == "expired" and S.check(a2) == ("ann", "s1")
S.logout(a); assert S.check(a2) == ("ann", "s1"), "an expired token can't log out a session"
S.logout(a2); assert why(lambda: S.check(a2)) == "revoked" and why(lambda: S.refresh(a2)) == "revoked"; S.logout(a2); assert why(lambda: S.check(a)) == "expired" and why(lambda: S.logout("x")) == "invalid"
c = S.login("ann"); assert S.check(c) == ("ann", "s3"), "a new login works after a logout"
S.drop("k1"); assert why(lambda: S.check(b)) == "invalid" and S.check(c)
try:
    S.drop("k2"); raise AssertionError("must raise ValueError")
except ValueError:
    assert S.check(c)
t0 = now[0]
for _ in range(6): now[0] += 590; c = S.refresh(c)
assert dec(c)["exp"] == t0 + 3600 and dec(c)["iat"] == t0; now[0] = t0 + 3600; assert why(lambda: S.check(c)) == "expired" and why(lambda: S.refresh(c)) == "expired"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s07-m02-l05 title="A streaming endpoint, end to end"
Write a class `ChatEndpoint(open_upstream, store, clock)` with a method `post(user, body)`. It returns `(status, payload)`; for status 200, the payload is a **generator** of SSE strings, otherwise a dict.

`open_upstream(messages)` returns a generator of dicts `{"type": "text", "text"}`, `{"type": "ping"}` and `{"type": "end", "stop", "output_tokens"}`, and may raise. `store` is a dict `chat_id → {"user", "messages": [...]}`.

- `body` needs `chat_id` and `text` (both non-empty strings). Otherwise `(422, {"error": "invalid"})`. If the chat belongs to another user, `(404, {"error": "not found"})`. An unknown `chat_id` starts a new chat (it's stored only when the answer has started).
- The endpoint opens the upstream with the stored messages plus the new user message (`{"role", "content"}` only), and reads until the first **non-empty text** or `end`. If an exception occurs before that, or the stream runs out: close the upstream, store nothing, and return `(502, {"error": "unavailable"})`.
- Then it returns 200 and the generator. The user message is stored at this moment. The generator yields `event: text` with the data `{"text": …}` for each non-empty text (including the first), and then `event: done` with the data `{"stop": …, "ttft_ms": …, "tokens": …}`, where `ttft_ms` is the rounded time in ms from the call of `post` to the first text (or `None` if there was no text). If there's an exception, or the stream runs out without `end`: `event: error` with `{"message": "interrupted"}`.
- In every case (also if the client leaves and the generator is closed), the assistant's text so far is stored as `{"role": "assistant", "content": text, "status": s}` with s = `"complete"` (only for `end` with stop `"end"`), `"cut"` (other stop reasons), `"failed"` or `"cancelled"`, and the upstream is closed. An answer with empty text isn't stored, and in that case the user message is removed again.

Note: a generator that was never started doesn't run its `finally` block on `close()`. You don't have to handle that case: the tests always call `next` at least once.

Format of an event: `event: NAME\ndata: JSON\n\n` with `json.dumps(…, ensure_ascii=False)`.

@@starter
import json

class ChatEndpoint:
    def __init__(self, open_upstream, store, clock):
        pass

    def post(self, user, body):
        pass
@@check
import json
now, seen, closed = [0.0], [], []
def upstream(*items):
    def open_(messages):
        seen.append(messages)
        def g():
            try:
                for i in items:
                    now[0] += .25
                    if isinstance(i, Exception): raise i
                    yield i
            finally: closed.append(1)
        return g()
    return open_
T = lambda s: {"type": "text", "text": s}; P = {"type": "ping"}; E = lambda s="end", n=7: {"type": "end", "stop": s, "output_tokens": n}
ev = lambda n, **d: f"event: {n}\ndata: {json.dumps(d, ensure_ascii=False)}\n\n"
store = {}
def post(items, text="hi", user="ann", chat="c1"):
    now[0] = 0.0; closed.clear(); seen.clear(); return ChatEndpoint(upstream(*items), store, lambda: now[0]).post(user, {"chat_id": chat, "text": text})
s, g = post([P, T(""), T("Grü"), T("ße"), E()]); assert s == 200 and store["c1"]["messages"] == [{"role": "user", "content": "hi"}], store
assert list(g) == [ev("text", text="Grü"), ev("text", text="ße"), ev("done", stop="end", ttft_ms=750, tokens=7)] and closed == [1]
assert store["c1"] == {"user": "ann", "messages": [{"role": "user", "content": "hi"}, {"role": "assistant", "content": "Grüße", "status": "complete"}]}, store
s, g = post([T("a"), E("max_tokens")], "more"); assert seen == [[{"role": "user", "content": "hi"}, {"role": "assistant", "content": "Grüße"}, {"role": "user", "content": "more"}]], seen
assert list(g)[-1] == ev("done", stop="max_tokens", ttft_ms=250, tokens=7) and store["c1"]["messages"][-1] == {"role": "assistant", "content": "a", "status": "cut"}
n = len(store["c1"]["messages"])
for items in ([ConnectionError()], [P, T(""), TimeoutError()], [], [P]): assert post(items) == (502, {"error": "unavailable"}) and closed == [1] and len(store["c1"]["messages"]) == n, items
def down(m): raise ConnectionError
assert ChatEndpoint(down, store, lambda: 0).post("ann", {"chat_id": "new", "text": "x"}) == (502, {"error": "unavailable"}) and "new" not in store
for b in ({}, {"chat_id": "c1"}, {"chat_id": "c1", "text": ""}, {"chat_id": 5, "text": "x"}): assert ChatEndpoint(down, store, lambda: 0).post("ann", b) == (422, {"error": "invalid"}), b
assert post([T("x"), E()], user="eve") == (404, {"error": "not found"}) and seen == []
s, g = post([T("a"), T("b"), ConnectionError("10.0.0.1")], chat="c2"); assert list(g) == [ev("text", text="a"), ev("text", text="b"), ev("error", message="interrupted")] and store["c2"]["messages"][-1]["status"] == "failed" and closed == [1]
s, g = post([T("a")], chat="c3"); assert list(g)[-1] == ev("error", message="interrupted") and store["c3"]["messages"][-1] == {"role": "assistant", "content": "a", "status": "failed"}
s, g = post([T("a"), T("b"), T("c"), E()], chat="c4"); next(g); next(g); g.close(); assert store["c4"]["messages"][-1] == {"role": "assistant", "content": "ab", "status": "cancelled"} and closed == [1], store["c4"]
s, g = post([P, E("refusal", 0)], chat="c1"); assert list(g) == [ev("done", stop="refusal", ttft_ms=None, tokens=0)] and len(store["c1"]["messages"]) == n, "no empty answers in the history"
print("✓ Challenge 3 passed")
