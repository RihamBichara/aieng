@@meta
id: s19-m03-exam
title: "Containers and Kubernetes Exam"

@@section intro
This exam checks whether you can build tidy images, keep a process in its box, and let Kubernetes place, update and connect your programs.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s19-m03-l01
A Dockerfile installs a compiler, compiles a library, and then runs it. How do you keep the compiler out of the final image?

@@options
- With `RUN rm -rf /usr/bin/gcc` at the end
- With a `.dockerignore` entry for `gcc`
+ With a second stage that only fetches the compiled result
- With a different tag
@@explain
Deleting later leaves the layer below as it is, and `.dockerignore` only concerns the folder you hand over.

@@quiz x2 type=predict lesson=s19-m03-l01
```python
mb = {"base": 45, "libs": 900, "src": 5}
have = {"base"}
order = ["base", "src", "libs"]
changed = order.index("src")
print(sum(mb[x] for x in order[changed:]))
```

@@options
- `5`
+ `905`
- `950`
- `900`
@@explain
The libraries' layer lies above the changed source code and so is new each time.

@@quiz x3 type=debug lesson=s19-m03-l01
A Dockerfile contains `ARG TOKEN` and `RUN pip install --extra-index-url https://$TOKEN@…`. The final image is public. What's the danger?

@@options
- None, `ARG` only exists while building
- The build becomes slower
- The token expires
+ The token can be read in the image's history
@@explain
Mount it with `--mount=type=secret`, for one command only, and replace the token that's already out.

@@quiz x4 type=scenario lesson=s19-m03-l01
A service only calls a model through an API. Its image is 6.2 GB. Where do you look first?

@@options
+ At the dependencies: probably PyTorch with CUDA is being installed although nobody needs it
- At the size of the source code
- At the network of the registry
- At the number of copies
@@explain
`docker history` shows the largest layer. An API client needs neither PyTorch nor CUDA.

@@quiz x5 type=mc lesson=s19-m03-l02
Why does a program as process number 1 often ignore `SIGTERM`?

@@options
- Containers have no signals
- Docker sends a different signal
+ For number 1, Linux only delivers signals for which the program has set up a handler
- Because Python doesn't know signals
@@explain
Outside a container, the same program would end at once.

@@quiz x6 type=predict lesson=s19-m03-l02
```python
quota, period, threads = 40, 100, 4          # ms of computing per 100 ms
work = 40
print(work / threads, period - quota / threads)
```

@@options
- `40.0 60.0`
- `10.0 60.0`
- `40.0 90.0`
+ `10.0 90.0`
@@explain
Four threads use up the budget after 10 ms. Then the container stands still for 90 ms, although it's allowed "0.4 CPUs".

@@quiz x7 type=debug lesson=s19-m03-l02
A training in a container ends with "bus error" as soon as the DataLoader has several workers. With `num_workers=0` it runs. What's the cause?

@@options
- The GPU is broken
+ The shared memory in the container is only 64 MB by default
- The data are damaged
- Too few CPU cores
@@explain
`--shm-size` raises it. In Kubernetes, you mount a volume in memory at `/dev/shm`.

@@quiz x8 type=scenario lesson=s19-m03-l02
After `docker compose up`, the API reports "connection refused" at every first start, and it works after a restart. What's the lasting solution?

@@options
- `sleep 30` before the API
- Start everything twice
- Put the API and the database into one container
+ A health check on the database and `condition: service_healthy`, plus retries in the API
@@explain
A fixed pause is sometimes too short and always too long. And as the database may also disappear later, the API has to be able to try again.

@@quiz x9 type=mc lesson=s19-m03-l03
What happens if you change a pod's label so that it no longer matches its ReplicaSet's selector?

@@options
+ The pod is let go, keeps running, and a replacement is started
- The pod is deleted
- The ReplicaSet changes its selector
- Nothing at all
@@explain
A practical way of examining a conspicuous pod at your leisure.

@@quiz x10 type=predict lesson=s19-m03-l03
```python
last, new, live = {"a": 1, "b": 2}, {"a": 1}, {"a": 1, "b": 2, "c": 3}
gone = [k for k in live if k in last and k not in new]
print({k: v for k, v in live.items() if k not in gone})
```

@@options
- `{'a': 1}`
- `{'a': 1, 'b': 2, 'c': 3}`
+ `{'a': 1, 'c': 3}`
- `{'c': 3}`
@@explain
You named `b` last time and leave it out now: deleted. `c` belongs to somebody else: it stays.

@@quiz x11 type=debug lesson=s19-m03-l03
A home-made controller reacts to the message "document deleted" and removes it from the index. After months, there are 3,000 deleted documents in the index. What was missing?

@@options
- A faster queue
+ A regular comparison of the complete wanted state with the actual one
- More copies of the controller
- A longer log
@@explain
Messages get lost. The comparison finds what they missed.

@@quiz x12 type=scenario lesson=s19-m03-l03
A pod shows `ImagePullBackOff`. What do you check?

@@options
- The program's log
- The memory limit
- The liveness probe
+ Name, tag or digest of the image, and the right to fetch it
@@explain
The container never started, so there's no log either. The events in `describe` name the reason.

@@quiz x13 type=mc lesson=s19-m03-l04
What's the difference between `requests` and `limits` for memory?

@@options
- None, only the spelling
+ The scheduler reserves according to `requests`; whoever exceeds `limits` is killed
- `requests` applies at night, `limits` during the day
- `limits` is used by the scheduler, `requests` by the kernel
@@explain
A book for placing, a wall for running.

@@quiz x14 type=predict lesson=s19-m03-l04
```python
nodes = {"a": 3, "b": 4, "c": 8}                     # free GPUs
need = 3
print(min((free - need, n) for n, free in nodes.items() if free >= need)[1])
```

@@options
+ `a`
- `b`
- `c`
- `(0, 'a')`
@@explain
Packed tightly: the machine that fits exactly. `c` stays completely free for a large job.

@@quiz x15 type=debug lesson=s19-m03-l04
The event says: `0/6 nodes are available: 2 Insufficient nvidia.com/gpu, 4 node(s) had untolerated taint`. What does that mean?

@@options
- All 6 machines are broken
- 6 GPUs are missing
+ On 2 machines there are too few free GPUs, and the pod doesn't tolerate the taint on 4 others
- The pod asks for too much CPU
@@explain
Read it literally, group by group. Together that makes 6.

@@quiz x16 type=scenario lesson=s19-m03-l04
Evaluations should use the serving machines at night, but give way at once as soon as users come. What do you need?

@@options
- A second cluster
- Taints on all machines
- Guaranteed for the evaluations
+ A low priority class for the evaluations, and evaluations that save their progress
@@explain
Preemption makes room. Without saved progress, each interruption would be a new beginning.

@@quiz x17 type=mc lesson=s19-m03-l05
A model server needs up to 6 minutes to load. Which probe gives it this time without making later checks slower?

@@options
- Readiness with an interval of 6 minutes
+ Startup, with enough attempts
- Liveness with an interval of 6 minutes
- None is possible
@@explain
As long as the startup probe is running, the other two are silent. Afterwards they check at their own quick pace.

@@quiz x18 type=debug lesson=s19-m03-l05
An update has been standing still for 20 minutes: 8 old pods are running, 3 new ones never become ready. The users notice nothing. What has Kubernetes done?

@@options
- Rolled back automatically
- Deleted the old pods
+ Stopped the update; you have to roll back or repair it yourself
- Restarted the cluster
@@explain
The state is called "failed" after the deadline, but there's no automatic way back.

@@quiz x19 type=scenario lesson=s19-m03-l05
Your answers are streamed for up to 3 minutes. At each update, long answers break off after half a minute. What do you change?

@@options
+ Extend `terminationGracePeriodSeconds` beyond the longest answer, and accept nothing new during it
- Set `maxSurge` to 0
- Switch off the readiness probe
- Update less often
@@explain
The default of 30 seconds ends with `SIGKILL`, right in the middle of the sentence.

@@quiz x20 type=mc lesson=s19-m03-l06
What applies to `NetworkPolicy`?

@@options
- Policies are worked through from top to bottom
- A policy can forbid something that another one permits
- Without policies, everything is forbidden
+ Permissions add up; as soon as one policy selects a pod for a direction, only what's permitted is allowed there
@@explain
And only if the network plugin supports it. So test it.

@@quiz x21 type=scenario lesson=s19-m03-l06
You scale a gRPC service from 4 to 8 pods because 4 are overloaded. The new ones do nothing. Why?

@@options
- They have no memory
- gRPC only works with 4 pods
+ The clients keep their old connections open, and a Service distributes connections, not requests
- The readiness probe is too quick
@@explain
Distribute per request with a proxy, or close connections regularly.

@@exercise c1 level=challenge lesson=s19-m03-l03 title="Again and again, with longer pauses"
A container ends, and the kubelet starts it again: with growing pauses. Write `restarts(runs, policy, until)` → dict.

- `runs`: list of `(seconds, code)`: how long the 1st, 2nd, … run lasts and with which code it ends. When the list is used up, the last entry repeats.
- `policy`: `"Always"`, `"OnFailure"` (only if code ≠ 0) or `"Never"`.
- The first run starts at 0. After an end, there's a pause: 10 s, then 20, 40, 80, 160, and at most 300. If a run lasted **at least** 600 s, the pause after it starts at 10 again.
- Look at the state at time `until`. A run that starts or ends exactly at `until` has already started or ended.
- Return: `"state"`: `"Running"`, `"Waiting"` (during a pause), `"Succeeded"` (not restarted, code 0) or `"Failed"` (not restarted, another code); `"restarts"`: number of starts apart from the first; `"last"`: code of the last run that ended (or `None`); `"up"`: seconds in which the container ran, up to `until`.

@@starter
def restarts(runs, policy, until):
    pass

@@check
assert restarts([(5, 1)], "Always", 0) == {"state": "Running", "restarts": 0, "last": None, "up": 0} and restarts([(5, 1)], "Always", 5) == {"state": "Waiting", "restarts": 0, "last": 1, "up": 5} and restarts([(5, 1)], "Always", 15) == {"state": "Running", "restarts": 1, "last": 1, "up": 5}
assert restarts([(5, 1)], "OnFailure", 100) == {"state": "Waiting", "restarts": 3, "last": 1, "up": 20}, restarts([(5, 1)], "OnFailure", 100)
assert restarts([(5, 1), (7, 0)], "OnFailure", 500) == {"state": "Succeeded", "restarts": 1, "last": 0, "up": 12} and restarts([(5, 3)], "Never", 9) == {"state": "Failed", "restarts": 0, "last": 3, "up": 5} and restarts([(5, 0)], "Always", 6)["state"] == "Waiting"
long = [(1, 1), (1, 1), (600, 1), (1, 1), (1, 1)]; assert restarts(long, "Always", 632)["state"] == "Waiting" and restarts(long, "Always", 642) == {"state": "Running", "restarts": 3, "last": 1, "up": 602} and restarts(long, "Always", 662)["state"] == "Waiting" and restarts(long, "Always", 663)["restarts"] == 4
assert restarts([(0, 1)], "Always", 10 + 20 + 40 + 80 + 160 + 300 + 299) == {"state": "Waiting", "restarts": 6, "last": 1, "up": 0} and restarts([(0, 1)], "Always", 910)["restarts"] == 7
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s19-m03-l04 title="Teams, quotas and whole groups"
Write `admit(queue, nodes, quota, borrow)` → `(running, waiting)`.

- `queue`: list of jobs in the order of the queue: `{"name", "team", "workers", "gpus"}` (`gpus` per worker). `nodes`: dict name → free GPUs (don't change it). `quota`: dict team → GPUs.
- For each job in turn, it's either started completely or not at all:
  1. **Quota:** the team's use, including this job, may be at most its quota. With `borrow=True` it may exceed it, as long as the use of **all** teams, including this job, is at most the sum of all quotas. Otherwise it waits with the reason `"quota"`.
  2. **Placing:** each worker goes completely onto one machine. If the whole job fits onto a single machine, take the one with the fewest free GPUs (on a tie by name). Otherwise go through the machines from the most free GPUs to the fewest (on a tie by name), and put as many workers as possible onto each until all have a place. If that's not enough: reason `"room"`, and nothing is taken.
- A waiting job doesn't hold up the following ones.
- `running`: dict job → `{machine: number of workers}` (only machines with workers). `waiting`: dict job → reason.

@@starter
def admit(queue, nodes, quota, borrow):
    pass

@@check
J = lambda n, team, w, g=1: {"name": n, "team": team, "workers": w, "gpus": g}
N, Q = {"a": 8, "b": 4, "c": 4}, {"x": 8, "y": 8}
assert admit([J("j1", "x", 4), J("j2", "y", 8), J("j3", "x", 4)], N, Q, False) == ({"j1": {"b": 4}, "j2": {"a": 8}, "j3": {"c": 4}}, {}) and N == {"a": 8, "b": 4, "c": 4}
assert admit([J("big", "x", 12), J("s", "x", 2)], N, Q, False) == ({"s": {"b": 2}}, {"big": "quota"}) and admit([J("big", "x", 12), J("s", "y", 4), J("t", "y", 1), J("u", "x", 1)], N, Q, True) == ({"big": {"a": 8, "b": 4}, "s": {"c": 4}}, {"t": "room", "u": "quota"})
assert admit([J("w", "x", 2, 3), J("v", "y", 2, 4)], {"a": 5, "b": 5, "c": 5}, Q, False) == ({"w": {"a": 1, "b": 1}}, {"v": "room"}) and admit([J("w", "x", 3, 2)], {"a": 5, "b": 6, "c": 9}, Q, False) == ({"w": {"b": 3}}, {})
assert admit([J("w", "x", 1, 8), J("r", "x", 8)], {"a": 7, "b": 7}, Q, False) == ({"r": {"a": 7, "b": 1}}, {"w": "room"}) and admit([], {}, {}, True) == ({}, {}) and admit([J("p", "x", 5, 1)], {"a": 2, "b": 3, "c": 1}, Q, False) == ({"p": {"b": 3, "a": 2}}, {})
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s19-m03-l06 title="Who notices the new setting?"
Write `effect(before, after, workloads)` → dict workload → one of `"nothing"`, `"by itself"`, `"stale"`, `"rollout"`, `"broken"`.

- `before`, `after`: dict name of the ConfigMap or Secret → dict key → value.
- `workloads`: dict name → `{"env": [(object, key, optional)], "env_all": [object], "files": [object], "rereads": bool, "stamp": [object]}`; missing keys: empty, or `False`.
  - `env`: individual keys as environment variables; `env_all`: all of an object's keys as variables; `files`: mounted as a folder; `rereads`: does the program reread its files when they change? `stamp`: objects whose checksum is in the pod template.
- **`"broken"`** (first rule): the next pod that starts wouldn't come up: an object in `env_all`, `files` or `stamp` is missing in `after`, or an `env` key that isn't optional is missing (the object or the key).
- **`"rollout"`**: the content of an object in `stamp` differs between `before` and `after` (missing in `before` counts as different).
- Otherwise look at what was changed. A **variable** has changed if the value of an `env` entry differs (missing = `None`), or the content of an object in `env_all`. A **file** has changed if the content of an object in `files` differs.
  - Variable changed, or file changed without `rereads`: `"stale"` (the running pods keep working with the old value).
  - Only files changed, with `rereads`: `"by itself"`.
  - Nothing changed: `"nothing"`.

@@starter
def effect(before, after, workloads):
    pass

@@check
B = {"cfg": {"k": "5", "m": "s"}, "sec": {"key": "1"}, "gone": {"z": "1"}}; A = {"cfg": {"k": "8", "m": "s"}, "sec": {"key": "1"}, "new": {"n": "1"}}
W = {"a": {"env": [("cfg", "k", False)]}, "b": {"env": [("cfg", "m", False)]}, "c": {"env_all": ["cfg"]}, "d": {"files": ["cfg"], "rereads": True}, "e": {"files": ["cfg"]}, "f": {"env": [("cfg", "k", False)], "stamp": ["cfg"]}, "g": {"env": [("gone", "z", False)]}, "h": {"env": [("gone", "z", True)]}, "i": {"files": ["sec"], "stamp": ["sec"]}, "j": {}, "k": {"env": [("cfg", "zz", True)]}, "l": {"env": [("cfg", "zz", False)]}, "m": {"files": ["cfg"], "rereads": True, "env": [("cfg", "k", False)]}, "n": {"stamp": ["new"]}, "o": {"stamp": ["cfg"], "files": ["gone"]}, "p": {"files": ["new", "sec"], "rereads": True}}
got = effect(B, A, W); assert got == dict(a="stale", b="nothing", c="stale", d="by itself", e="stale", f="rollout", g="broken", h="stale", i="nothing", j="nothing", k="nothing", l="broken", m="stale", n="rollout", o="broken", p="by itself"), got
assert effect(B, B, {"x": W["f"], "y": W["g"]}) == {"x": "nothing", "y": "nothing"}
print("✓ Challenge 3 passed")
