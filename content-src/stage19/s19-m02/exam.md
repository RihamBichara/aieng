@@meta
id: s19-m02-exam
title: "Managed Services on Three Clouds Exam"

@@section intro
This exam checks whether you can choose between managed services on AWS, Google Cloud and Azure, serve a model in a suitable way, and calculate with quotas and reservations.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s19-m02-l01
What's a task definition in ECS?

@@options
- A running container
- A list of machines
+ The recipe for a task: image, CPU, memory, ports, roles; every change is a new revision
- A load balancer
@@explain
A service then says how many tasks of it should run.

@@quiz x2 type=predict lesson=s19-m02-l01
```python
from math import ceil
tasks, per_machine = 9, 4
print(ceil(tasks / per_machine), f"{tasks / (ceil(tasks / per_machine) * per_machine):.0%}")
```

@@options
+ `3 75%`
- `2 112%`
- `3 100%`
- `2 75%`
@@explain
A quarter of what you pay for is empty.

@@quiz x3 type=debug lesson=s19-m02-l01
A new task doesn't start: "unable to pull image: access denied". The task role may read from the registry. What's missing?

@@options
- A public image
- More memory
- A newer version of ECS
+ The right in the **execution** role, which fetches the image
@@explain
At that moment, your program and its role don't exist yet.

@@quiz x4 type=scenario lesson=s19-m02-l01
The control plane is at 1.35, the nodes at 1.34. The target is 1.37. In which order?

@@options
- Nodes to 1.37, then the control plane
+ Control plane to 1.36, then 1.37, then the nodes
- Control plane directly to 1.37
- Everything at the same time
@@explain
The control plane moves one version at a time. At the end, the nodes are three versions behind, which is just permitted; with 1.33, they'd have to be brought up in between.

@@quiz x5 type=mc lesson=s19-m02-l02
Which way of serving suits 300,000 texts that are all there on Friday evening?

@@options
- Real-time
- Serverless
- Shadow variant
+ Batch
@@explain
Inputs known, nobody's waiting, and afterwards everything is switched off.

@@quiz x6 type=debug lesson=s19-m02-l02
An endpoint reports "healthy", but the first requests after scaling fail with "model not loaded". Where's the mistake?

@@options
- In the clients
+ `/ping` answers 200 before the model is loaded
- In the region
- In the weights of the variants
@@explain
Readiness has to say something about the model, not about the web server.

@@quiz x7 type=predict lesson=s19-m02-l02
```python
start, seconds, requests = 480, 2, 5          # all arrive at once at an endpoint with zero machines
print(start + seconds, start + seconds * requests)
```

@@options
- `2 10`
- `480 480`
+ `482 490`
- `482 2400`
@@explain
Nearly all the waiting is the start. That's fine for recordings, but not for a chat.

@@quiz x8 type=scenario lesson=s19-m02-l02
In the bill, you find an endpoint with one GPU that has had no requests for four months. What do you set up so that this doesn't happen again?

@@options
+ A regular check that reports or removes endpoints without requests, and an owner on each one
- A larger budget
- A second endpoint as a reserve
- A shorter model name
@@explain
Forgotten machines are the most expensive ones.

@@quiz x9 type=mc lesson=s19-m02-l03
What applies to a role granted on a folder in Google Cloud?

@@options
- It only applies to the folder's name
- It has to be confirmed in each project
- It ends after a day
+ It applies to all projects and resources below it
@@explain
That's convenient, and that's how interns come to have access to production.

@@quiz x10 type=predict lesson=s19-m02-l03
```python
compute, wait, cores = .1, .9, 1
print((compute + wait) / compute * cores)      # requests at once until the CPU is busy
```

@@options
- `1.0`
+ `10.0`
- `0.1`
- `9.0`
@@explain
Nine tenths of the time a request is waiting. Ten of them fill one CPU.

@@quiz x11 type=debug lesson=s19-m02-l03
A container runs perfectly on your laptop at port 5000. On Cloud Run, the deployment fails: "failed to listen on the port". What's the cause?

@@options
- The image is too large
- The certificate is missing
+ The program ignores the variable `PORT`
- Cloud Run only knows Java
@@explain
Read the port from the environment, and listen on all addresses (`0.0.0.0`).

@@quiz x12 type=scenario lesson=s19-m02-l03
A service on Cloud Run is needed at night by nobody and during the day by everybody. The first users in the morning wait 25 seconds. The costs should stay low. What fits?

@@options
+ One minimum instance during working hours, zero at night
- A hundred minimum instances
- Concurrency 1
- A budget
@@explain
And make the start itself faster: a smaller image, loading less.

@@quiz x13 type=mc lesson=s19-m02-l04
What's the main advantage of a global address for models?

@@options
- It guarantees processing in the EU
- It's free
- Answers are always the same
+ Google can move a request to wherever there's room, so there are fewer 429s
@@explain
In exchange, you don't decide where it's processed.

@@quiz x14 type=predict lesson=s19-m02-l04
```python
shares = {3: 10, 2: 0, 1: 90}
x, total = 12, 0
for n in sorted(shares, reverse=True):
    total += shares[n]
    if total > x: break
print(n)
```

@@options
- `3`
+ `1`
- `2`
- `12`
@@explain
Users with a number below 10 get the new version, all others the old one. The one with 0% gets nobody.

@@quiz x15 type=scenario lesson=s19-m02-l04
A contract says: "Processing only within the EU." The service uses the global address because of better availability. What's right?

@@options
- Fine, since the bucket is in Frankfurt
- Fine, if the answers are in German
+ A breach of contract: the multi-region address of the EU has to be used, and a test should ensure it
- Fine, if nobody complains
@@explain
The address decides where it's computed.

@@quiz x16 type=mc lesson=s19-m02-l04
Which statement about a 429 with shared capacity is right?

@@options
+ It can come although you haven't exhausted any quota of your own
- It always means a programming error
- It's gone after a repetition without a pause
- It only comes with batch
@@explain
Repeat with growing pauses and some chance.

@@quiz x17 type=mc lesson=s19-m02-l05
What's the advantage of a deployment name in the code instead of a model name?

@@options
- It's shorter
- The model becomes faster
- No quota is needed
+ The model behind it can be exchanged without changing the code
@@explain
It's an alias. So write down which model it really was, for each answer.

@@quiz x18 type=predict lesson=s19-m02-l05
```python
capacity, level, cost = 6000, 5900, 800       # weighted tokens
accepted = level < capacity
print(accepted, level + cost)
```

@@options
- `False 5900`
- `False 6700`
+ `True 6700`
- `True 6000`
@@explain
As long as the level is below 100%, a request is accepted, even if it goes above it. The next ones then have to wait.

@@quiz x19 type=debug lesson=s19-m02-l05
Answers are sometimes empty, without any error. In the raw answer there's `finish_reason: "content_filter"`. What do you do?

@@options
- Repeat until it works
+ Handle this case in the code, count how often it occurs, and test the filter with your own texts
- Increase the quota
- Change the region
@@explain
In medicine or law, ordinary texts can trigger filters.

@@quiz x20 type=scenario lesson=s19-m02-l05
Load: 20 units at any time, up to 90 for an hour in the morning. What do you suggest?

@@options
- Reserve 90
- Reserve nothing, since the load varies
- Reserve 90 and switch off at night
+ Reserve about 20 and let the peak spill over to standard
@@explain
And measure whether the slower answers at the peak are acceptable.

@@quiz x21 type=mc lesson=s19-m02-l05
Why does a request with a short prompt and a long answer use so much reserved capacity?

@@options
- Because of the network
- Because short prompts are punished
+ Output tokens count several times as much as input tokens
- Because of the content filter
@@explain
They're produced one after the other (`s16-m01-l03`).

@@exercise c1 level=challenge lesson=s19-m02-l03 title="One building plan, three clouds"
Write `translate(plan, catalog, cloud, area)` → dict.

- `plan`: list of parts `{"name", "needs": set of properties, "uses": [names of other parts]}`.
- `catalog`: dict cloud → list of services `{"service", "has": set of properties, "areas": set, "effort": number, "price": number}`.
- For each part, choose the service of this cloud that's offered in `area` and has all the properties in `needs`: the one with the lowest `effort`; if equal, the lowest `price`; then the name.
- If there's none for at least one part: raise `LookupError` with the **sorted list** of the names of all such parts.
- Order of creation: a part only after everything it uses; if there's a choice, alphabetically. A circle or an unknown name in `uses`: `ValueError`. (Check this **before** the services.)
- Return `{"services": {part: service}, "order": [...], "price": sum, "identities": {part: sorted list of the services it must be allowed to use}}`; in `identities` only parts that use something, each service once.

@@starter
def translate(plan, catalog, cloud, area):
    pass

@@check
X = lambda s, e, p, a="eu us", *h: {"service": s, "has": set(h), "areas": set(a.split()), "effort": e, "price": p}
C = {"A": [X("S3", 1, 2, "eu us", "objects"), X("Fargate", 2, 9, "eu us", "container", "http"), X("Lambda", 1, 1, "eu us", "http", "zero"), X("EC2", 5, 5, "eu us", "container", "gpu", "http"), X("SQS", 1, 1, "eu us", "queue")], "G": [X("GCS", 1, 2, "eu us", "objects"), X("Run", 1, 4, "eu us", "container", "http", "zero"), X("RunGPU", 1, 8, "us", "container", "gpu", "http"), X("GKE", 5, 9, "eu us", "container", "gpu"), X("PubSub", 1, 1, "eu us", "queue"), X("Tasks", 1, 1, "eu us", "queue")]}
Q = lambda n, needs, *u: {"name": n, "needs": set(needs.split()), "uses": list(u)}
P = [Q("api", "container http", "jobs", "files", "archive"), Q("worker", "container gpu", "jobs", "files"), Q("jobs", "queue"), Q("files", "objects"), Q("archive", "objects")]
assert translate(P, C, "A", "eu") == {"services": {"api": "Fargate", "worker": "EC2", "jobs": "SQS", "files": "S3", "archive": "S3"}, "order": ["archive", "files", "jobs", "api", "worker"], "price": 19, "identities": {"api": ["S3", "SQS"], "worker": ["S3", "SQS"]}}
g = translate(P, C, "G", "eu"); assert g["services"] == {"api": "Run", "worker": "GKE", "jobs": "PubSub", "files": "GCS", "archive": "GCS"} and translate(P, C, "G", "us")["services"]["worker"] == "RunGPU" and translate([], C, "A", "eu") == {"services": {}, "order": [], "price": 0, "identities": {}}
def err(kind, *a):
    try: translate(*a)
    except kind as e: return e.args[0]
    raise AssertionError("must raise")
assert err(LookupError, P + [Q("z", "quantum"), Q("b", "queue gpu")], C, "A", "eu") == ["b", "z"] and err(LookupError, P, C, "A", "moon") == ["api", "archive", "files", "jobs", "worker"]
err(ValueError, [Q("a", "quantum", "b"), Q("b", "queue", "a")], C, "A", "eu"); err(ValueError, [Q("a", "queue", "ghost")], C, "A", "eu")
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s19-m02-l02 title="Moving house without breaking anything"
An endpoint changes over from an old to a new version in steps. Write `rollout(old, batches, capacity, load, alarm)`.

- `old`: number of machines with the old version. `batches`: list of percentages, increasing, the last one 100: share of the **traffic** that goes to the new version in each step.
- In a step with share `p`, the new side needs `ceil(p · load[i] / 100 / capacity)` machines (at least 1) and the old side `ceil((100 − p) · load[i] / 100 / capacity)`, where `load[i]` is the load in step `i` (requests per second) and `capacity` what one machine manages.
- New machines are only ever added during the rollout, never removed. **No old machine is removed until step 100 has been completed without an alarm** (so that the way back is immediate).
- `alarm(i, share, load_on_new)` → `True` if something is wrong in step `i`; `load_on_new = p · load[i] / 100`. At an alarm: all the traffic goes back to the old side at once; new machines are removed.
- If the old machines couldn't carry the **whole** load of a step alone (`load[i] > old · capacity`), the way back would be blocked: stop **before** this step. The result is then `"blocked"`, and the traffic goes back to the old side as well.
- Return `{"result": "done" | "rolled back" | "blocked", "step": index at which it ended, "peak": most machines at the same time, "machine_steps": sum over the completed steps **and** the step with the alarm of all machines running, "final": (old, new) machines at the end}`.
- `"done"`: `final` is `(0, new)`.

@@starter
from math import ceil

def rollout(old, batches, capacity, load, alarm):
    pass

@@check
no = lambda i, p, l: False
assert rollout(4, [10, 50, 100], 100, [300, 300, 300], no) == {"result": "done", "step": 2, "peak": 7, "machine_steps": 5 + 6 + 7, "final": (0, 3)}
seen = []
def bad(i, p, l): seen.append((i, p, l)); return p >= 50
assert rollout(4, [10, 50, 100], 100, [300, 400, 300], bad) == {"result": "rolled back", "step": 1, "peak": 6, "machine_steps": 11, "final": (4, 0)} and seen == [(0, 10, 30.0), (1, 50, 200.0)]
assert rollout(4, [10, 50, 100], 100, [300, 401, 100], no) == {"result": "blocked", "step": 1, "peak": 5, "machine_steps": 5, "final": (4, 0)} and rollout(1, [100], 10, [11], no) == {"result": "blocked", "step": 0, "peak": 1, "machine_steps": 0, "final": (1, 0)}
assert rollout(4, [50, 60, 100], 100, [400, 100, 100], no) == {"result": "done", "step": 2, "peak": 6, "machine_steps": 18, "final": (0, 2)} and rollout(2, [100], 100, [0], no)["final"] == (0, 1)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s19-m02-l05 title="The switchboard"
Several deployments of the same model stand behind one switchboard. Write a class `Switchboard(deployments, factor)`.

- `deployments`: list of `{"name", "area", "tpm", "price", "reserved"}`: `tpm`: weighted tokens per minute; `price` per million weighted tokens; `reserved`: `True`/`False` (already paid for).
- Each deployment has a bucket with room for `tpm`, which refills evenly (`tpm / 60` per second) and is full at the beginning (time 0).
- `route(t, inp, out, area=None)` → `(name, 0)` or `(None, wait)`. Need: `inp + factor · out`.
  - Suitable: `area is None` or the same area, and not blocked at `t`. If a request needs more than the `tpm` of **every** deployment permitted by its area: `ValueError("too large")`.
  - Among those with enough in the bucket: reserved ones first, then the cheapest, then the name. Take the need out of the bucket.
  - If none has enough: `(None, wait)`: seconds until the first suitable one (also counting the time until the end of a block) has enough, if nothing else happens, rounded to 3 places. While blocked, a bucket refills as well.
- `report(t, name, retry_after)`: the provider answered 429: blocked until `t + retry_after` (a longer existing block stays), and its bucket is empty at `t`.
- `cost()` → dollars for everything that went to deployments that aren't reserved, rounded to 6 places.

@@starter
class Switchboard:
    def __init__(self, deployments, factor):
        pass

@@check
D = lambda n, a, tpm, p, r=False: {"name": n, "area": a, "tpm": tpm, "price": p, "reserved": r}
S = Switchboard([D("std-eu", "eu", 600, 2), D("ptu", "eu", 1200, 9, True), D("std-us", "us", 6000, 1)], 4)
assert S.route(0, 200, 100, "eu") == ("ptu", 0) and S.route(0, 200, 100, "eu") == ("ptu", 0) and S.route(0, 200, 100, "eu") == ("std-eu", 0) and S.route(0, 200, 100, "eu") == (None, 30.0) and S.route(0, 200, 100) == ("std-us", 0) and S.cost() == round(600 * 2e-6 + 600 * 1e-6, 6)
assert S.route(15, 200, 25, "eu") == ("ptu", 0) and S.route(15, 0, 50, "eu") == (None, 5.0) and S.route(20, 0, 50, "eu") == ("std-eu", 0)
S.report(100, "ptu", 30); assert S.route(100, 1000, 0, "eu") == (None, 50.0) and S.route(100, 600, 0, "eu") == ("std-eu", 0) and S.route(100, 200, 0, "eu") == (None, 20.0) and S.route(120, 400, 0, "eu") == (None, 10.0) and S.route(130, 600, 0, "eu") == ("ptu", 0)
S.report(200, "std-us", 60); S.report(210, "std-us", 5); assert S.route(230, 5000, 0) == (None, 30.0) and S.route(260, 5000, 0) == ("std-us", 0)
for a in (("eu", 1201), (None, 6001)):
    try: S.route(300, a[1], 0, a[0]); raise AssertionError("must raise")
    except ValueError as e: assert e.args[0] == "too large"
assert S.route(1000, 1201, 0) == ("std-us", 0) and S.route(1000, 1200, 0) == ("ptu", 0)
print("✓ Challenge 3 passed")
