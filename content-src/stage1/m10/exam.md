@@meta
id: m10-exam
title: "Module 10 Examination: HTTP, Networking & REST APIs"

@@section intro
This exam checks whether you understand how requests travel across the network, how HTTP works, how REST APIs are designed, and how to consume them robustly.

- **Part A:** 24 questions across all 19 lessons.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=m10-l01
Which part of `https://api.example.com/v1/items?page=2#top` is never sent to the server?

@@options
- `/v1/items`
- `page=2`
+ `#top`
- `api.example.com`
@@explain
Fragments stay in the client.

@@quiz x2 type=mc lesson=m10-l02
Your FastAPI service calls a payment API while handling a request. In that call, your service is…

@@options
- A server
+ A client
- A load balancer
- A DNS resolver
@@explain
Roles depend on who initiates.

@@quiz x3 type=scenario lesson=m10-l03
Your API works locally but not inside Docker (`--host 127.0.0.1`), even with the port published. Fix?

@@options
- Change DNS TTL
+ Bind to `0.0.0.0` inside the container
- Use port 443
- Disable TLS
@@explain
127.0.0.1 inside a container is the container itself.

@@quiz x4 type=predict lesson=m10-l03
Which address is private?

@@options
- 8.8.8.8
- 172.32.1.1
+ 172.20.1.1
- 93.184.215.14
@@explain
172.16.0.0/12 spans 172.16–172.31.

@@quiz x5 type=mc lesson=m10-l04
`curl` fails instantly with "Connection refused". What does that indicate?

@@options
- A firewall silently dropping packets
+ The host replied, but nothing is listening on that port
- DNS failure
- An expired certificate
@@explain
Drops cause timeouts; refusals are immediate.

@@quiz x6 type=mc lesson=m10-l05
What does TLS's certificate check protect against?

@@options
- Slow servers
+ Talking to an impostor server (man-in-the-middle)
- Invalid JSON
- Rate limiting
@@explain
It authenticates the server's identity.

@@quiz x7 type=debug lesson=m10-l05
A colleague "fixes" `CERTIFICATE_VERIFY_FAILED` with `verify=False` in production code. Why is this wrong?

@@options
- It's slower
+ It disables server authentication, so anyone intercepting traffic can impersonate the API and read secrets
- It breaks JSON parsing
- It only works for GET
@@explain
Fix the trust store or certificate instead.

@@quiz x8 type=mc lesson=m10-l06
Which methods are idempotent?

@@options
- POST and PATCH
+ GET, PUT and DELETE
- Only GET
- All methods
@@explain
Repeating them leaves the same state.

@@quiz x9 type=mc lesson=m10-l06
A logged-in user without the admin role calls an admin-only endpoint. Status?

@@options
- 401
+ 403
- 404
- 500
@@explain
Authenticated but not authorised.

@@quiz x10 type=predict lesson=m10-l07
```python
httpx.post(url, data={"q": "rag"})
```
Which Content-Type is sent?

@@options
- application/json
+ application/x-www-form-urlencoded
- text/plain
- multipart/form-data
@@explain
Use `json=` for JSON bodies.

@@quiz x11 type=mc lesson=m10-l16
Which cookie attribute prevents JavaScript from reading a session cookie?

@@options
- Secure
+ HttpOnly
- SameSite=None
- Path=/
@@explain
It blocks theft via XSS.

@@quiz x12 type=scenario lesson=m10-l17
A loop calls `httpx.get(url)` 500 times against the same API and is slow. Biggest easy win?

@@options
- Use HTTP/1.0
+ Create one `httpx.Client` and reuse it (keep-alive connection pooling)
- Increase the timeout
- Add `verify=False`
@@explain
Avoid a TCP+TLS handshake per request.

@@quiz x13 type=mc lesson=m10-l17
Why monitor p99 latency rather than only the average?

@@options
- p99 is always lower
+ The tail (slowest 1%) is what many users actually experience, and averages hide it
- APIs don't report averages
- p99 counts errors
@@explain
Pages with many calls almost always hit the tail.

@@quiz x14 type=mc lesson=m10-l18
Which statement about CORS is true?

@@options
- It prevents curl from calling your API
+ It's enforced by browsers to decide whether page JavaScript may read cross-origin responses
- It replaces authentication
- It only applies to GET
@@explain
Servers declare; browsers enforce.

@@quiz x15 type=debug lesson=m10-l18
The browser reports a CORS error for `fetch(..., {credentials: "include"})`; the server sends `Access-Control-Allow-Origin: *`. Fix?

@@options
- Add more wildcards
+ Return the explicit requesting origin from an allow-list plus `Access-Control-Allow-Credentials: true`
- Use HTTP instead of HTTPS
- Remove the Origin header
@@explain
Wildcards aren't allowed with credentials.

@@quiz x16 type=mc lesson=m10-l08
Which is the RESTful way to delete article 9?

@@options
- `GET /articles/9/delete`
- `POST /deleteArticle {"id": 9}`
+ `DELETE /articles/9`
- `PUT /articles?delete=9`
@@explain
Resource URL + method verb.

@@quiz x17 type=mc lesson=m10-l09
Which change is backward compatible?

@@options
- Renaming a response field
- Changing `id` from int to string
+ Adding a new optional query parameter
- Making an optional parameter required
@@explain
Additions that clients can ignore are safe.

@@quiz x18 type=scenario lesson=m10-l10
A background job needs to call your API with read-only access. What should it get?

@@options
- The admin's password
+ Its own API key (or client-credentials token) scoped to read-only, stored in a secret manager
- A shared key used by every service
- No authentication
@@explain
Least privilege, separate credentials.

@@quiz x19 type=predict lesson=m10-l11
Anyone who obtains a JWT can…

@@options
- Change its claims freely
+ Read its claims (they're only base64url-encoded), but not modify them without the signing key
- Nothing at all
- Extend its expiry
@@explain
Signed, not encrypted.

@@quiz x20 type=mc lesson=m10-l12
Why can offset pagination return duplicate items?

@@options
- Offsets are rounded
+ Items inserted before the current offset shift positions between page requests
- Servers cache pages
- Limits are ignored
@@explain
Cursor pagination avoids this.

@@quiz x21 type=mc lesson=m10-l13
What should a 500 error response contain?

@@options
- The full Python traceback
+ A generic message in the standard error format with a request id; details go to server logs
- Nothing (empty body) and a 200 status
- The SQL query that failed
@@explain
Debuggable without leaking internals.

@@quiz x22 type=mc lesson=m10-l14
How do you print only the HTTP status code with curl?

@@options
- `curl -I URL`
+ `curl -sS -o /dev/null -w "%{http_code}" URL`
- `curl --status URL`
- `curl -v URL | grep status`
@@explain
Discard the body, format the status.

@@quiz x23 type=debug lesson=m10-l15
Code calls `r = client.get(url); data = r.json()["items"]` and crashes with KeyError during an outage. Best fix?

@@options
- Wrap everything in `try/except Exception: pass`
+ Call `r.raise_for_status()` before parsing, and validate the body with a model
- Increase the timeout
- Use requests instead of httpx
@@explain
Don't parse error bodies as success data.

@@quiz x24 type=mc lesson=m10-l19
Which request is safe to retry automatically after a timeout?

@@options
- POST /payments without an idempotency key
+ PUT /articles/17 with the full new representation
- POST /emails/send
- Any request, always
@@explain
Idempotent requests can be repeated safely.

@@exercise c1 level=challenge lesson=m10-l05 title="A tiny HTTP/1.1 server core"
Write `handle_raw(raw: bytes, routes: dict) -> bytes` that parses a raw HTTP/1.1 request, dispatches it and serialises the response. `routes` maps `(METHOD, path)` to a function `fn(query: dict, body) -> (status, payload)` where `body` is the parsed JSON (or `None` if there's no body) and `payload` is JSON-serialisable or `None`.

Rules:
- malformed request line, or a JSON body that doesn't parse, or a body with a `Content-Type` other than `application/json` → `400` (`415` for the wrong content type);
- the path exists with another method → `405` with header `Allow: <sorted methods, comma-space separated>`; unknown path → `404`;
- query parameters are parsed with `parse_qsl` into a dict;
- response format: `HTTP/1.1 <status> <reason>\r\n`, then `Content-Type: application/json` and `Content-Length: <n>` headers (only if payload is not `None`), any extra headers, a blank line, then the compact JSON body (`separators=(",", ":")`). Use `http.HTTPStatus(status).phrase` for the reason. Error payloads are `{"error": "<phrase>"}`.

@@starter
import json
from http import HTTPStatus
from urllib.parse import urlsplit, parse_qsl

def handle_raw(raw: bytes, routes: dict) -> bytes:
    pass
@@check
def get_article(query, body):
    return (200, {"id": 17, "lang": query.get("lang", "en")})
def create_article(query, body):
    if not body.get("title"):
        return 422, {"error": "title required"}
    return 201, {"id": 18, "title": body["title"]}
def delete_article(query, body):
    return 204, None
ROUTES = {("GET", "/articles/17"): get_article, ("DELETE", "/articles/17"): delete_article, ("POST", "/articles"): create_article}
r = handle_raw(b"GET /articles/17?lang=fr HTTP/1.1\r\nHost: x\r\n\r\n", ROUTES)
assert r.startswith(b"HTTP/1.1 200 OK\r\nContent-Type: application/json\r\n"), r
head, _, body = r.partition(b"\r\n\r\n")
assert json.loads(body) == {"id": 17, "lang": "fr"} and f"Content-Length: {len(body)}".encode() in head
r = handle_raw(b'POST /articles HTTP/1.1\r\nContent-Type: application/json\r\nContent-Length: 17\r\n\r\n{"title": "RAG"}', ROUTES)
assert r.startswith(b"HTTP/1.1 201 Created\r\n") and r.endswith(b'{"id":18,"title":"RAG"}')
assert handle_raw(b"DELETE /articles/17 HTTP/1.1\r\n\r\n", ROUTES) == b"HTTP/1.1 204 No Content\r\n\r\n"
r = handle_raw(b"PUT /articles/17 HTTP/1.1\r\n\r\n", ROUTES)
assert r.startswith(b"HTTP/1.1 405 Method Not Allowed\r\n") and b"Allow: DELETE, GET\r\n" in r
assert handle_raw(b"GET /nope HTTP/1.1\r\n\r\n", ROUTES).startswith(b"HTTP/1.1 404 Not Found")
assert handle_raw(b"GARBAGE\r\n\r\n", ROUTES).startswith(b"HTTP/1.1 400 Bad Request")
assert handle_raw(b"POST /articles HTTP/1.1\r\nContent-Type: application/json\r\n\r\n{bad", ROUTES).startswith(b"HTTP/1.1 400")
assert handle_raw(b"POST /articles HTTP/1.1\r\nContent-Type: text/plain\r\n\r\nhello", ROUTES).startswith(b"HTTP/1.1 415")
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m10-l19 title="A resilient fetch with retries, deadline and validation"
Write `resilient_get(send, path, model, *, attempts=4, base=0.5, cap=8.0, deadline=10.0, sleep, clock, rng)`. `send(path)` returns `(status, headers, body)` or raises `ConnectionError`/`TimeoutError` (transport failures). Behaviour:

- 2xx → validate `body` with the Pydantic `model` and return the instance; a `ValidationError` → raise `ValueError("invalid response")` (no retry);
- 429 or 500/502/503/504 or a transport failure → retry; the wait is `float(headers["Retry-After"])` when that header is present (headers is a dict; for transport failures use backoff), otherwise `rng.uniform(0, min(cap, base * 2**n))` for the n-th failure (n from 0);
- before sleeping, if `clock() - start + wait > deadline` raise `TimeoutError("deadline")`;
- any other status → raise `RuntimeError(f"HTTP {status}")` immediately;
- after `attempts` failed tries, raise `RuntimeError("gave up")` (do **not** sleep after the last attempt).

Call `sleep(wait)` to wait (the tests use a fake clock that advances when you sleep).

@@starter
from pydantic import BaseModel, ValidationError

def resilient_get(send, path, model, *, attempts=4, base=0.5, cap=8.0, deadline=10.0, sleep, clock, rng):
    pass
@@check
import random
from pydantic import BaseModel
class Article(BaseModel):
    id: int
    title: str
class Clock:
    def __init__(self): self.t, self.sleeps = 0.0, []
    def now(self): return self.t
    def sleep(self, s): self.sleeps.append(round(s, 3)); self.t += s
def script(*outcomes):
    it = iter(outcomes)
    def send(path):
        o = next(it)
        if isinstance(o, Exception): raise o
        return o
    return send
c = Clock()
send = script(ConnectionError("reset"), (503, {}, {}), (429, {"Retry-After": "2"}, {}), (200, {}, {"id": 1, "title": "RAG"}))
a = resilient_get(send, "/a/1", Article, sleep=c.sleep, clock=c.now, rng=random.Random(0))
assert a == Article(id=1, title="RAG") and len(c.sleeps) == 3 and c.sleeps[2] == 2.0
assert c.sleeps[0] <= 0.5 and c.sleeps[1] <= 1.0
c = Clock()
try:
    resilient_get(script((404, {}, {})), "/x", Article, sleep=c.sleep, clock=c.now, rng=random.Random(0)); raise AssertionError
except RuntimeError as e:
    assert "404" in str(e) and c.sleeps == []
c = Clock()
try:
    resilient_get(script((200, {}, {"id": "x"})), "/x", Article, sleep=c.sleep, clock=c.now, rng=random.Random(0)); raise AssertionError
except ValueError as e:
    assert "invalid" in str(e)
c = Clock()
try:
    resilient_get(script(*[(503, {}, {})] * 4), "/x", Article, sleep=c.sleep, clock=c.now, rng=random.Random(0)); raise AssertionError
except RuntimeError as e:
    assert "gave up" in str(e) and len(c.sleeps) == 3
c = Clock()
try:
    resilient_get(script((429, {"Retry-After": "6"}, {}), (429, {"Retry-After": "6"}, {}), (200, {}, {"id": 1, "title": "t"})),
                  "/x", Article, sleep=c.sleep, clock=c.now, rng=random.Random(0)); raise AssertionError
except TimeoutError as e:
    assert "deadline" in str(e) and c.sleeps == [6.0]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m10-l12 title="Rate-limited API gateway"
Implement `Gateway(limits, clock)` that sits in front of an API. `limits` maps a plan name to `(capacity, refill_per_second)` (token bucket per API key). Methods:

- `register(api_key, plan)`;
- `request(api_key, cost=1)` → returns `(status, headers)`: unknown key → `(401, {})`; allowed → `(200, {"RateLimit-Limit": str(capacity), "RateLimit-Remaining": str(int(tokens_left))})`; refused → `(429, {"Retry-After": str(seconds), "RateLimit-Limit": …, "RateLimit-Remaining": "0"})` where `seconds` is the time until enough tokens exist, **rounded up to a whole second** (minimum 1). A `cost` larger than the capacity → `(413, {})`.

Each key has its own bucket, starting full when registered (at the current clock time).

@@starter
import math

class Gateway:
    pass
@@check
t = [0.0]
gw = Gateway({"free": (5, 0.5), "pro": (100, 10)}, clock=lambda: t[0])
gw.register("k_free", "free"); gw.register("k_pro", "pro")
assert gw.request("nope") == (401, {})
statuses = [gw.request("k_free")[0] for _ in range(6)]
assert statuses == [200, 200, 200, 200, 200, 429]
s, h = gw.request("k_free")
assert s == 429 and h["Retry-After"] == "2" and h["RateLimit-Remaining"] == "0" and h["RateLimit-Limit"] == "5"
t[0] = 2.0
s, h = gw.request("k_free")
assert s == 200 and h["RateLimit-Remaining"] == "0"
assert gw.request("k_pro", cost=50) == (200, {"RateLimit-Limit": "100", "RateLimit-Remaining": "50"})
assert gw.request("k_pro", cost=500) == (413, {})
t[0] = 2.05
s, h = gw.request("k_pro", cost=60)
assert s == 429 and h["Retry-After"] == "1"
print("✓ Challenge 3 passed")
