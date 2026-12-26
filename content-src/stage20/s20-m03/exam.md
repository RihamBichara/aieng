@@meta
id: s20-m03-exam
title: "Tools, Walls and Foreign Models Exam"

@@section intro
This exam checks whether you can keep tools within narrow rights, treat outputs as foreign data, choose and test walls, let an agent work in a workspace with a hatch, and check where models and packages come from.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s20-m03-l01
An agent passes a task on to a helper. Which rights may the helper have?

@@options
- All the rights of the user
- All the rights of the agent and additional ones that it asks for
+ At most those of the agent, better fewer
- The same as every other helper
@@explain
Rights only shrink on the way down.

@@quiz x2 type=scenario lesson=s20-m03-l01
An assistant may read emails and send emails. An attack makes it forward a confidential one. Which restriction helps the most without making it useless?

@@options
+ After reading foreign text, it may only send to addresses the user has confirmed
- A longer system prompt
- A smaller model
- Reading emails only at night
@@explain
The harmful combination is broken, both abilities stay.

@@quiz x3 type=predict lesson=s20-m03-l01
```python
parent = {"read": {"/docs", "/mail"}, "send": {"ana"}}
wish = {"read": {"/docs", "/keys"}, "delete": {"/docs"}}
print({k: sorted(v & parent.get(k, set())) for k, v in wish.items() if v & parent.get(k, set())})
```

@@options
- `{'read': ['/docs', '/keys'], 'delete': ['/docs']}`
- `{'read': ['/docs', '/mail'], 'send': ['ana']}`
- `{}`
+ `{'read': ['/docs']}`
@@explain
The intersection of what's wanted and what exists. Nobody can pass on what they don't have.

@@quiz x4 type=debug lesson=s20-m03-l01
An agent has a tool `run_sql(query)` with the service's account. A user gets other customers' data. Where's the mistake?

@@options
- SQL is too slow
+ The tool acts with the service's rights instead of the user's
- The model is too small
- The table lacks an index
@@explain
The "confused deputy": pass on the user's identity, and offer narrow tools.

@@quiz x5 type=mc lesson=s20-m03-l02
An answer by the model is put into a web page. What does it have to be treated as?

@@options
- Checked text, as the model is our own
- HTML that the browser will clean
+ Foreign data: escape it for the place where it goes
- A picture
@@explain
Where it's going decides which characters are dangerous.

@@quiz x6 type=predict lesson=s20-m03-l02
```python
import html
s = '<b>"A&B"</b>'
print(html.escape(s, quote=False).count("&"))
```

@@options
+ `5`
- `1`
- `4`
- `7`
@@explain
Two `<`, two `>` and the `&` itself: five times an `&` begins a replacement. Without `quote`, the quotation marks stay.

@@quiz x7 type=debug lesson=s20-m03-l02
A model's answers are exported as CSV. When opening it, a cell calculates something and loads an address. What was forgotten?

@@options
- The commas were escaped
- The file has no header row
- UTF-8 is missing
+ Cells that begin with `=`, `+`, `-` or `@` are taken as formulas by the spreadsheet
@@explain
Correct CSV isn't enough; the program that opens it has rules of its own.

@@quiz x8 type=mc lesson=s20-m03-l02
Why does a test that generates texts find more than ten handwritten examples?

@@options
- Because it's faster
+ Because it tries combinations that nobody thinks of, and then shrinks the counterexample
- Because it needs no rule
- Because random texts are always dangerous
@@explain
The rule "reading back gives the original" is the actual test.

@@quiz x9 type=mc lesson=s20-m03-l03
Which wall helps against an endless loop?

@@options
- No network
- Read-only files
+ A time limit from outside
- Separate users
@@explain
Each wall stops something of its own.

@@quiz x10 type=scenario lesson=s20-m03-l03
Strangers upload programs that are run on your shared machines. Which separation do you choose?

@@options
- One container for all
- A process with a time limit
- A list of forbidden words
+ A microVM per run
@@explain
A gap in the shared kernel would affect all the neighbours.

@@quiz x11 type=predict lesson=s20-m03-l03
```python
limit, out = 10, ""
for piece in ["12345", "6789", "abcdef"]:
    out += piece
    if len(out) > limit:
        out = out[:limit]
        break
print(out, len(out))
```

@@options
- `123456789abcdef 15`
+ `123456789a 10`
- `123456789 9`
- `12345 5`
@@explain
The output is cut while reading, before it fills anything.

@@quiz x12 type=debug lesson=s20-m03-l03
Containers are used again for the next customer. One of them finds a file that isn't theirs. What's the solution?

@@options
+ A fresh container per task, and a reserve of unused ones against the waiting time
- Faster containers
- Deleting `/tmp` once a week
- More memory
@@explain
Cleaning up is easily incomplete. New is always clean.

@@quiz x13 type=mc lesson=s20-m03-l04
In what order do you check a path?

@@options
- Compare the beginning, then open
- Open, then compare
+ Resolve `..` and links, then compare whole parts
- Only check the length
@@explain
Otherwise, `/work/../etc` looks as if it lay inside.

@@quiz x14 type=predict lesson=s20-m03-l04
```python
entries = {"a.txt": 10, "../b.txt": 10, "/c.txt": 10, "d/../e.txt": 10}
print([n for n in entries if n.startswith("/") or n.split("/")[0] == ".."])
```

@@options
- `['../b.txt']`
- `['../b.txt', '/c.txt', 'd/../e.txt']`
- `[]`
+ `['../b.txt', '/c.txt']`
@@explain
`d/../e.txt` stays inside. But this short check misses `d/../../x`; you have to walk through all the parts.

@@quiz x15 type=debug lesson=s20-m03-l04
An agent's sandbox needs a key for an API. It's an environment variable there, and foreign text has stolen it. What would have been better?

@@options
- A longer key
+ The proxy outside adds the key; there's only a placeholder in the sandbox
- The key in a file with a dot at the beginning of its name
- The key encoded in Base64
@@explain
What isn't there can't be stolen.

@@quiz x16 type=scenario lesson=s20-m03-l04
Among the changes of an agent is a new `conftest.py`. Why does it deserve special attention?

@@options
- It's too long
- The name is unusual
+ It runs by itself during the next test, outside the agent's sandbox
- Tests are never changed
@@explain
Sort changes by what they have an effect on later.

@@quiz x17 type=mc lesson=s20-m03-l05
Which statement about pickle is right?

@@options
+ A pickle file is a program that can call any function when loaded
- It's dangerous only if it's large
- A scanner makes it safe
- Only files from the internet contain instructions
@@explain
The calls are part of the format.

@@quiz x18 type=mc lesson=s20-m03-l05
What does a strict safetensors reader check about the offsets?

@@options
- That they're sorted alphabetically
- That they're prime numbers
- Nothing, they're only a hint
+ That the ranges fit the shape and follow each other without gaps up to the end
@@explain
Gaps could be hiding places, overlaps a sign of manipulation.

@@quiz x19 type=mc lesson=s20-m03-l06
A folder's signature is checked, but only the files listed are compared. What remains unnoticed?

@@options
- A changed file
- A missing file
+ An additional file
- A wrong key
@@explain
An additional `modeling.py` would be loaded without a warning.

@@quiz x20 type=scenario lesson=s20-m03-l06
A model recommends a package that nobody on the team knows. What's the right order?

@@options
- Install it, then test it
+ Check whether it exists, since when, by whom, and whether there's a known one with a similar name; then have it admitted
- Trust it, as the model knows many packages
- Search for the package in the model
@@explain
Invented names get registered by attackers. Existing alone proves nothing.

@@quiz x21 type=debug lesson=s20-m03-l06
A weakness is reported in a base model. It takes three weeks until it's clear which services use it. What was missing?

@@options
- A faster network
- A signature
- A new model
+ An up-to-date list of what's in what, down to models and data
@@explain
With the graph, it's a query.

@@exercise c1 level=challenge lesson=s20-m03-l03 title="A plan with walls"
A run needs abilities, and there are environments. Write `choose(task, envs, facts)` → `(name of the environment, sorted list of the rights to be given)`, or `(None, reason)`.

`task`: `{"needs": set of rights (texts), "origin": "own" | "model" | "stranger", "reads_foreign": bool, "shared": bool, "seconds": number}`. `envs`: dict name → `{"level": 1…4, "offers": set, "start": seconds, "price": per second}`. `facts`: `{"network": set of rights that lead outside, "secret": set of rights that give access to secrets}`.

1. If the needs contain both something from `network` and something from `secret`, and `reads_foreign` or the origin isn't `own`: `(None, "split the task")`.
2. Minimum level: `own` 1, `model` 2, `stranger` 3; plus 1 if `reads_foreign`, plus 1 if `shared` **and** the origin isn't `own`; at most 4.
3. Environments that reach the level and offer everything that's needed. None reaches the level: `(None, "no wall is strong enough")`; none of those offers everything: `(None, "missing: " + rights)`: the rights which **none** of the strong enough ones offers, sorted, `", "`; if this is empty: `(None, "missing: combination")`.
4. The one with the smallest price `(start + seconds) * price`; with the same price: higher level, then alphabetically.
@@starter
def choose(task, envs, facts):
    pass
@@check
F = {"network": {"net", "mail"}, "secret": {"keys", "crm"}}
E = {"proc": {"level": 1, "offers": {"cpu", "keys", "net", "disk"}, "start": 0, "price": 1}, "box": {"level": 2, "offers": {"cpu", "net", "disk"}, "start": 1, "price": 1}, "gv": {"level": 3, "offers": {"cpu", "disk", "crm"}, "start": 1, "price": 2}, "vm": {"level": 4, "offers": {"cpu", "net", "gpu"}, "start": 5, "price": 2}}
T = lambda needs, origin="own", foreign=False, shared=False, s=10: {"needs": set(needs), "origin": origin, "reads_foreign": foreign, "shared": shared, "seconds": s}
assert choose(T({"cpu", "keys", "net"}), E, F) == ("proc", ["cpu", "keys", "net"]) and choose(T({"net", "keys"}, foreign=True), E, F) == (None, "split the task") == choose(T({"mail", "crm"}, "model"), E, F)
assert choose(T({"cpu"}, "model"), E, F) == ("box", ["cpu"]) and choose(T({"cpu"}, "stranger"), E, F) == ("gv", ["cpu"]) and choose(T({"cpu"}, "stranger", True, True), E, F) == ("vm", ["cpu"]) and choose(T({"cpu"}, shared=True), E, F)[0] == "proc" and choose(T({"cpu"}, "model", True), E, F)[0] == "gv"
assert choose(T({"disk", "wings", "gpu"}, "stranger"), E, F) == (None, "missing: wings") and choose(T({"disk", "gpu"}, "stranger"), E, F) == (None, "missing: combination") and choose(T({"cpu"}, "stranger"), {"proc": E["proc"]}, F) == (None, "no wall is strong enough")
assert choose(T({"cpu"}, s=1), {"a": {**E["box"], "start": 1}, "b": {**E["gv"], "start": 0}, "c": {**E["gv"], "start": 0}}, F)[0] == "b" and choose(T(set()), E, F) == ("proc", [])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s20-m03-l01 title="Tokens that shrink"
A token is `{"caveats": list of texts, "seal": hex}`. The seals form a chain, so that **anyone** can add a restriction, but nobody can remove one.

- `mint(key, caveats)` → token: seal₀ = HMAC-SHA-256(`key`, `b"root"`); for each caveat: next seal = HMAC-SHA-256(previous seal as **bytes**, caveat as UTF-8). The token contains the last one in hex.
- `narrow(token, caveat)` → new token with one more caveat, without knowing the key (don't change the old one).
- `check(key, token, call)` → `"ok"` or the reason: first the chain (constant-time comparison): `"forged"`. Then each caveat in order; the first one that fails: `"no: <caveat>"`.

Caveats: `"tool = a,b"` (`call["tool"]` is one of them), `"path under /x/y"` (`call["path"]` after resolving `.` and `..` is this folder or below it; without `path` or if it isn't absolute: fails), `"before 100"` (`call["now"]` smaller), `"at most 50 amount"` (field `amount`, missing: counts as 0). An unknown kind of caveat always fails, too (safe by default).
@@starter
import hashlib, hmac, posixpath, re

def mint(key, caveats):
    pass

def narrow(token, caveat):
    pass

def check(key, token, call):
    pass
@@check
K = b"secret"; C = lambda **k: {"tool": "read", "now": 5, **k}
t = mint(K, ["tool = read,write"]); u = narrow(narrow(t, "path under /w/a"), "before 10"); assert u == mint(K, ["tool = read,write", "path under /w/a", "before 10"]) and len(t["caveats"]) == 1 and mint(K, [])["seal"] == hmac.new(K, b"root", hashlib.sha256).hexdigest()
assert check(K, t, C()) == "ok" and check(K, t, C(tool="delete")) == "no: tool = read,write" and check(K, u, C(path="/w/a/x")) == "ok" and check(K, u, C(path="/w/a/../b")) == check(K, u, C(path="/w/ab")) == check(K, u, C()) == check(K, u, C(path="w/a")) == "no: path under /w/a" and check(K, u, C(path="/w/a/./", now=10)) == "no: before 10"
assert check(K, {"caveats": u["caveats"][:1], "seal": u["seal"]}, C()) == "forged" and check(b"other", t, C()) == "forged" and check(K, {"caveats": ["tool = delete"], "seal": t["seal"]}, C(tool="delete")) == "forged"
v = narrow(t, "at most 50 euros"); assert check(K, v, C(euros=50)) == "ok" and check(K, v, C(euros=51)) == "no: at most 50 euros" and check(K, v, C()) == "ok" and check(K, narrow(t, "only on Mondays"), C()) == "no: only on Mondays" and check(K, narrow(t, "path under /"), C(path="/any")) == "ok"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s20-m03-l06 title="The door to the registry"
Write `gate(folder, manifest, rules, now)` → `{"verdict", "problems", "digest"}`.

`folder`: dict path → bytes. `manifest`: `{"files": {path: SHA-256 hex}, "signer", "source", "licence", "base": list of digests}`. `rules`: `{"signers": {signer: day of expiry}, "sources": [prefixes], "licences": set, "known": set of digests, "convert": [endings], "code": [endings], "reviewed": set of SHA-256 of permitted code files, "exceptions": {problem: (owner, last day)}}`.

Problems (texts):

- `"changed <p>"`, `"missing <p>"`, `"additional <p>"`.
- `"signer"`: unknown, or `now` > day of expiry. `"source"`: the source doesn't begin with any of the prefixes. `"licence"`: not in `licences`. `"base <first 8 characters>"` for each base digest that isn't in `known`.
- `"executable format <p>"`: a file in the folder whose path (in lower case) ends with one of `convert`, **or** whose content begins with the byte `0x80` followed by a byte from 2 to 5 (a pickle under a different name).
- `"unreviewed code <p>"`: ending from `code`, and the hash of the content isn't in `reviewed`.

Exceptions apply up to and including the last day, and remove the problem; but never for `changed`, `missing`, `additional`. `problems` is sorted. `verdict`: `"refuse"` for one of these three or `signer`; otherwise `"convert"` if there are **only** problems with the format; otherwise `"review"` if there are any; otherwise `"admit"`. `digest`: SHA-256 in hex of the lines `"<path> <hash>\n"` of the folder's **real** content, sorted by path.
@@starter
import hashlib

def gate(folder, manifest, rules, now):
    pass
@@check
H = lambda b: hashlib.sha256(b).hexdigest(); base = H(b"base")
R = {"signers": {"lab": 50}, "sources": ["https://hub.example/lab/"], "licences": {"mit"}, "known": {base}, "convert": [".pt", ".pkl"], "code": [".py"], "reviewed": {H(b"good")}, "exceptions": {}}
F = {"m.safetensors": b"{}", "x.py": b"good"}; M = lambda f, **k: {"files": {p: H(b) for p, b in f.items()}, "signer": "lab", "source": "https://hub.example/lab/m", "licence": "mit", "base": [base], **k}
assert gate(F, M(F), R, 50) == {"verdict": "admit", "problems": [], "digest": H("".join(f"{p} {H(F[p])}\n" for p in sorted(F)).encode())}
g = gate({"m.safetensors": b"!", "n.py": b"good"}, M(F), R, 1); assert g["verdict"] == "refuse" and g["problems"] == ["additional n.py", "changed m.safetensors", "missing x.py"] and gate(F, M(F), R, 51)["problems"] == ["signer"] and gate(F, M(F, signer="who"), R, 1)["verdict"] == "refuse"
P = {"A.PT": b"zip", "w.safetensors": b"\x80\x04..", "ok.bin": b"\x80\x09"}; g = gate(P, M(P), R, 1); assert g["verdict"] == "convert" and g["problems"] == ["executable format A.PT", "executable format w.safetensors"]
Q = {**P, "e.py": b"evil"}; g = gate(Q, M(Q, licence="?", source="https://evil.example/https://hub.example/lab/", base=[base, "f" * 64]), R, 1); assert g["verdict"] == "review" and g["problems"] == ["base ffffffff", "executable format A.PT", "executable format w.safetensors", "licence", "source", "unreviewed code e.py"]
X = {**R, "exceptions": {"unreviewed code e.py": ("ana", 10), "additional e.py": ("ana", 99)}}; Z = {"e.py": b"evil"}; assert gate(Z, M(Z), X, 10)["verdict"] == "admit" and gate(Z, M(Z), X, 11)["problems"] == ["unreviewed code e.py"] and gate(Z, M({}), X, 1)["verdict"] == "refuse" and gate({}, M({}), R, 1)["digest"] == H(b"")
print("✓ Challenge 3 passed")
