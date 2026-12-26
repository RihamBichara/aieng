@@meta
id: s19-m04-exam
title: "Infrastructure as Text Exam"

@@section intro
This exam checks whether you can bring many checks to one result, keep strangers off your machines, deliver from Git, tidy up temporary environments, and change cloud resources with a plan.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=predict lesson=s19-m04-l01
```python
from math import ceil
seconds = [20] * 30                                 # 30 jobs of 20 seconds
print(sum(ceil(s / 60) for s in seconds), sum(seconds) // 60)
```

@@options
- `10 10`
- `30 30`
+ `30 10`
- `10 30`
@@explain
Each job is rounded up to a whole minute: 30 minutes are billed for 10 minutes of work.

@@quiz x2 type=mc lesson=s19-m04-l01
Why does a final job need `if: always()`?

@@options
+ Otherwise it would be skipped after an error, and skipped counts as passed
- Otherwise it wouldn't start at night
- So that it always becomes green
- So that it runs first
@@explain
And it has to check the results itself, otherwise it's green for no reason.

@@quiz x3 type=debug lesson=s19-m04-l01
An evaluation as a matrix over 40 languages reports "429 Too Many Requests" in half of the jobs. Individually, every job works. What helps?

@@options
- `fail-fast: true`
- A second matrix
- A longer time limit
+ `max-parallel`, so that only a few jobs call the API at the same time
@@explain
40 jobs share one rate limit. Fewer at once take a little longer and finish.

@@quiz x4 type=mc lesson=s19-m04-l02
Which trigger gives a workflow secrets, although a stranger has opened the pull request?

@@options
- `pull_request`
+ `pull_request_target`
- `workflow_call`
- `schedule`
@@explain
It runs in the context of your main branch. As soon as it executes the stranger's code, the secrets are theirs.

@@quiz x5 type=debug lesson=s19-m04-l02
A workflow uses `some/action@v2`. Overnight, it starts sending environment variables to an unknown address, although nobody has changed the file. How is that possible?

@@options
- GitHub has changed the workflow
- The cache was full
+ The tag `v2` was moved to a different commit
- The runner was too old
@@explain
Pin with the full commit hash. And replace every secret that the workflow could see.

@@quiz x6 type=scenario lesson=s19-m04-l02
Twelve services have the same delivery workflow, copied. A security gap has to be closed in all of them. How do you avoid having to do it twelve times next time?

@@options
- One large repository for everything
- A script that copies the file at night
- Fewer services
+ One reusable workflow with inputs, called by all of them with a pinned version
@@explain
Then one change plus a proposal by a bot in each service is enough, and one of them tries it first.

@@quiz x7 type=scenario lesson=s19-m04-l02
A job on your own GPU runner needs access to one bucket. How does it get it?

@@options
+ A role of its own for this runner with exactly this right, valid for a short time
- The administrator key as an environment variable on the machine
- A public bucket
- The access keys in the workflow file
@@explain
Whatever's on the machine can be read by every job on it.

@@quiz x8 type=mc lesson=s19-m04-l03
What's the main advantage of pull deployment (GitOps) over push?

@@options
- It's always faster
- It needs no tests
+ The cluster's keys stay in the cluster, and changes by hand are noticed
- It works without Git
@@explain
The controller compares all the time. A pipeline only looks when it's running.

@@quiz x9 type=predict lesson=s19-m04-l03
```python
base = {"replicas": 1, "env": {"A": "1", "B": "2"}}
patch = {"env": {"B": "3"}}
wrong = {**base, **patch}
print(wrong["env"], wrong["replicas"])
```

@@options
- `{'A': '1', 'B': '3'} 1`
+ `{'B': '3'} 1`
- `{'A': '1', 'B': '2'} 1`
- `{'B': '3'} None`
@@explain
This merge isn't recursive: `A` is lost. That's why overlays go deep into the dicts.

@@quiz x10 type=debug lesson=s19-m04-l03
Somebody raises the memory limit in production by hand to stop a failure. Three minutes later, the failure is back. Self-heal is active. What would have been right?

@@options
- Switch off Argo CD for good
- Raise the limit further
- Restart the pods
+ Bring the change into Git, or visibly pause the synchronisation and catch up in Git afterwards
@@explain
The score applies. A quick commit is hardly slower than the change by hand, and it stays.

@@quiz x11 type=scenario lesson=s19-m04-l03
The new version needs an additional column in the database. In which order do you deliver?

@@options
+ First the migration that only adds the column (the old version keeps running with it), then the program
- First the program, then the migration
- Both at the same time
- The old version off, a day's break, the new one on
@@explain
Two waves. While updating, old and new run side by side on the same database.

@@quiz x12 type=mc lesson=s19-m04-l04
Why isn't the job "on closing" enough for tidying up previews?

@@options
- It isn't permitted
- It costs too much
+ It can fail or be cancelled, and then nobody ever looks again
- It only works for forks
@@explain
So there's also an expiry date and a sweeper that compares.

@@quiz x13 type=predict lesson=s19-m04-l04
```python
branch = "Feature/Search"
name = branch.lower().replace("/", "-")
print(name, name == "feature/search".replace("/", "-"))
```

@@options
- `Feature-Search False`
- `feature-search False`
- `feature/search True`
+ `feature-search True`
@@explain
Two different branches, one name. That's why a hash of the original is appended.

@@quiz x14 type=scenario lesson=s19-m04-l04
A preview of an agent sends real emails to customers when someone tries it out. What was missing?

@@options
- A shorter lifetime
+ Imitations for all tools with an effect on the outside world, and no production keys
- More memory
- A nicer address
@@explain
What the environment can't reach can't be triggered by mistake.

@@quiz x15 type=mc lesson=s19-m04-l05
Where does Terraform get the order in which resources are created?

@@options
+ From the references between the resources
- From the order in the file
- From the names, alphabetically
- From the file names
@@explain
Whoever uses another one's ID comes after it. What doesn't depend on anything runs at the same time.

@@quiz x16 type=debug lesson=s19-m04-l05
A plan shows for the database: `~ size: 100 → 200` and `~ zone: "a" → "b"  # forces replacement`. The aim was only a larger disk. What do you do?

@@options
- Apply, `~` means a change in place
- Apply with `-auto-approve`
+ Don't apply; take back the change of the zone, and plan again
- Delete the database first
@@explain
One field is enough for the whole resource to be deleted and created anew.

@@quiz x17 type=predict lesson=s19-m04-l05
```python
code = {0: "no change", 1: "error", 2: "changes"}
nights = [0, 0, 2, 2, 1]
print([n for n, c in enumerate(nights) if code[c] == "changes"])
```

@@options
- `[4]`
- `[0, 1]`
- `[2, 3, 4]`
+ `[2, 3]`
@@explain
In nights 2 and 3, reality differed from the files. Night 4 is an error, and that's something different from drift.

@@quiz x18 type=scenario lesson=s19-m04-l05
Ten buckets have been created with `count` from a list. The third one is no longer needed. What do you do before removing it from the list?

@@options
+ Switch to `for_each`, with `moved` for each bucket, until the plan is empty; then remove the third one
- Simply remove it, the plan will be fine
- Delete all ten and create nine
- Reverse the list
@@explain
With `count`, buckets 4 to 10 would all move up by one position, and as a bucket's name can't be changed, they'd be replaced.

@@quiz x19 type=mc lesson=s19-m04-l06
What's in Terraform's state?

@@options
- Only the names of the resources
+ The IDs and all the properties, including passwords in plain text
- Only encrypted data
- The files' source code
@@explain
Whoever can read it knows everything. Restrict the rights accordingly.

@@quiz x20 type=debug lesson=s19-m04-l06
After a crash of the pipeline, every plan ends with "Error acquiring the state lock". The job died two hours ago, and you've checked it. What do you do?

@@options
- Copy the state to a new bucket
- Wait until the lock expires
- Plan with `-lock=false` from now on
+ `force-unlock` with the ID shown, and then look at a plan to see what's half finished
@@explain
The lock doesn't expire. After a crash, a plan shows what was still done.

@@quiz x21 type=scenario lesson=s19-m04-l06
The state file was deleted by mistake; versions are switched on in the bucket. What's the best way?

@@options
- `apply`: Terraform will find everything by itself
- Import all 300 resources one by one
+ Restore the previous version of the file, and then plan
- Delete everything in the cloud
@@explain
`apply` with an empty register would create everything a second time. That's what the versions are for.

@@exercise c1 level=challenge lesson=s19-m04-l01 title="What has to be checked?"
Write `plan_checks(changed, services, everything, limit)` → sorted list of `(service, part, parts)` for a dynamic matrix.

- `changed`: list of paths. `services`: dict name → `{"paths": [prefixes], "uses": [services], "minutes": whole number}`. `everything`: list of prefixes that concern all the services (e.g. `".github/"`).
- A prefix matches a path if the path is equal to it or lies below it (whole path parts; a `/` at the end of the prefix means nothing).
- Files ending in `.md` never count.
- Concerned: services with a changed file, and all that use a concerned service directly or indirectly. If a changed file matches `everything`: all of them. The same if a changed file (not `.md`) belongs to **no** service and not to `everything` (better too much than too little).
- Each service concerned is split into `ceil(minutes / limit)` parts, at least 1: `(name, 1, parts)`, `(name, 2, parts)`, …
- More than 256 entries: instead, each service concerned has only one part. If that's still more than 256: `ValueError(number)`.

@@starter
def plan_checks(changed, services, everything, limit):
    pass

@@check
V = {"lib": {"paths": ["lib"], "uses": [], "minutes": 3}, "api": {"paths": ["services/api/"], "uses": ["search"], "minutes": 25}, "search": {"paths": ["services/search", "index"], "uses": ["lib"], "minutes": 10}, "web": {"paths": ["web"], "uses": [], "minutes": 0}}
go = lambda *c, limit=10: plan_checks(list(c), V, [".github/", "Makefile"], limit)
api = [("api", i, 3) for i in (1, 2, 3)]; every = api + [("lib", 1, 1), ("search", 1, 1), ("web", 1, 1)]
assert go("web/a.js") == [("web", 1, 1)] and go("services/search/x.py", "web/README.md") == api + [("search", 1, 1)] and go("lib/a.py") == api + [("lib", 1, 1), ("search", 1, 1)] and go("services/api") == api
assert go() == [] and go("README.md", ".github/x.md") == [] and go(".github/workflows/ci.yml") == every and go("Makefile") == every and go("Makefile2") == every and go("services/apis/x.py") == every and go("index/a", limit=5) == [("api", i, 5) for i in range(1, 6)] + [("search", 1, 2), ("search", 2, 2)]
many = {f"s{i:03}": {"paths": [f"s{i:03}"], "uses": [], "minutes": 20} for i in range(200)}; assert len(plan_checks(["x"], many, [], 10)) == 200 and plan_checks(["x"], many, [], 10)[0] == ("s000", 1, 1)
try: plan_checks(["x"], {f"s{i}": {"paths": [], "uses": [], "minutes": 1} for i in range(257)}, [], 10); raise AssertionError("must raise")
except ValueError as e: assert e.args[0] == 257
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s19-m04-l05 title="The guard in front of apply"
Write `judge(plan, rules)` → `(verdict, reasons)`; `verdict` is `"apply"`, `"ask"` or `"stop"`.

- `plan`: list of `{"address", "actions": list, "before": dict or None, "after": dict or None}`; the type is the part before the first `.`. `actions`: `["no-op"]`, `["create"]`, `["update"]`, `["delete"]`, `["delete", "create"]`, `["create", "delete"]`.
- `rules`: `{"data": set of types, "allow_destroy": set of addresses, "max_destroy": number, "public": list of (field, value), "price": dict type → monthly price per unit, "max_increase": number}`.
- Reasons, each a text; sorted:
  - `"stop: <address> loses data"`: deletion or replacement of a type in `data`, unless the address is in `allow_destroy`. Then instead `"ask: <address> loses data"`.
  - `"stop: <address> becomes public"`: a field from `public` has this value in `after`, and didn't have it in `before` (or `before` is `None`).
  - `"stop: <n> destroyed"`: more than `max_destroy` deletions and replacements in total.
  - `"ask: +<amount> per month"`: the price goes up by more than `max_increase`. Price of a state: `price.get(type, 0) · count` (`count` field, default 1; `None` costs nothing). The amount with two decimals. `no-op` doesn't count.
- `verdict`: `"stop"` if a reason starts with `stop`, otherwise `"ask"` if there's any reason, otherwise `"apply"`.

@@starter
def judge(plan, rules):
    pass

@@check
C = lambda a, acts, before=None, after=None: {"address": a, "actions": acts.split(), "before": before, "after": after}
R = {"data": {"db", "bucket"}, "allow_destroy": {"db.old"}, "max_destroy": 2, "public": [("acl", "public-read"), ("cidr", "0.0.0.0/0")], "price": {"gpu": 1000, "db": 50.5}, "max_increase": 100}
assert judge([], R) == ("apply", []) and judge([C("app.a", "create", None, {}), C("app.b", "delete", {}, None), C("db.x", "no-op", {"count": 9}, {"count": 9}), C("db.x2", "create", None, {})], R) == ("apply", [])
assert judge([C("db.main", "delete create", {}, {}), C("db.old", "delete", {}, None)], R) == ("stop", ["ask: db.old loses data", "stop: db.main loses data"]) and judge([C("db.old", "create delete", {}, {})], R) == ("ask", ["ask: db.old loses data"])
assert judge([C("gpu.t", "update", {"count": 1}, {"count": 3}), C("db.old", "update", {}, {"count": 3})], R) == ("ask", ["ask: +2101.00 per month"]) and judge([C("gpu.t", "create", None, {}), C("gpu.u", "delete", {}, None)], R) == ("apply", []) and judge([C("db.a", "update", {}, {"count": 3})], R)[0] == "ask" and judge([C("db.a", "update", {}, {"count": 2})], R)[0] == "apply"
assert judge([C("bucket.b", "update", {"acl": "private"}, {"acl": "public-read"}), C("bucket.c", "update", {"acl": "public-read"}, {"acl": "public-read", "x": 1}), C("fw.r", "create", None, {"cidr": "0.0.0.0/0"})], R) == ("stop", ["stop: bucket.b becomes public", "stop: fw.r becomes public"])
assert judge([C(f"app.{i}", "delete", {}, None) for i in range(3)], R) == ("stop", ["stop: 3 destroyed"])
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s19-m04-l06 title="Moving without collisions"
Addresses in the state are to be renamed, one `state mv` after the other. The target must be free at each move. Write `moves(renames, addresses)` → list of `(from, to)`.

- `renames`: dict old → new. `addresses`: set of all the addresses in the state.
- `old == new`: ignore. An unknown `old`: `KeyError(old)`. Two with the same target: `ValueError(target)`. Target occupied by an address that isn't being moved away itself: `ValueError(target)`. (Check in this order, in each case the alphabetically first.)
- Always carry out the alphabetically first move (by `old`) whose target is free at the moment.
- If there's none, but some are left, they only consist of circles: take the alphabetically first `old` left and move it to `"tmp.<n>"` first (`n` from 0, the first number whose address is free at the moment). From then on, this move is called `(tmp.<n>, target)`, and in the comparison, it still counts under its original `old`.
- `addresses` isn't changed.

@@starter
def moves(renames, addresses):
    pass

@@check
assert moves({"s[0]": 's["api"]', "s[1]": 's["db"]'}, {"s[0]", "s[1]", "x"}) == [("s[0]", 's["api"]'), ("s[1]", 's["db"]')] and moves({"a": "b", "b": "c", "c": "d"}, {"a", "b", "c"}) == [("c", "d"), ("b", "c"), ("a", "b")] and moves({"a": "a"}, {"a"}) == [] and moves({}, set()) == []
A = {"a", "b", "tmp.0"}; assert moves({"a": "b", "b": "a"}, A) == [("a", "tmp.1"), ("b", "a"), ("tmp.1", "b")] and A == {"a", "b", "tmp.0"}
assert moves({"a": "b", "b": "c", "c": "a", "x": "y", "p": "q", "q": "p"}, set("abcxpq")) == [("x", "y"), ("a", "tmp.0"), ("c", "a"), ("b", "c"), ("tmp.0", "b"), ("p", "tmp.0"), ("q", "p"), ("tmp.0", "q")]
for args, kind, want in ((({"z": "b", "y": "b"}, {"a"}), KeyError, "y"), (({"a": "n", "b": "n"}, {"a", "b", "m"}), ValueError, "n"), (({"a": "m"}, {"a", "m"}), ValueError, "m"), (({"a": "m", "m": "m"}, {"a", "m"}), ValueError, "m")):
    try: moves(*args); raise AssertionError("must raise")
    except kind as e: assert e.args[0] == want
print("✓ Challenge 3 passed")
