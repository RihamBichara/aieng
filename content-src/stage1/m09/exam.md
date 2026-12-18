@@meta
id: m09-exam
title: "Module 9 Examination: Operating Systems & Linux"

@@section intro
This exam checks whether you can work confidently on a Linux machine: navigate, manage files, permissions and processes, use the shell's plumbing, script small tasks, and work remotely over SSH.

- **Part A:** 20 questions across all 12 lessons.
- **Part B:** 3 coding challenges that model shell and OS behaviour, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=m09-l01
What happens when Python calls `open("data.csv")`?

@@options
- Python reads the disk directly
+ It makes a system call; the kernel checks permissions and returns a file descriptor
- The shell opens the file for Python
- The file is copied into Python's memory immediately
@@explain
User-space programs reach hardware only through system calls.

@@quiz x2 type=mc lesson=m09-l01
Why do Docker containers start in about a second while a VM takes much longer?

@@options
- Containers have no filesystem
+ Containers share the host's kernel, so there's no operating system to boot
- Containers use Windows
- VMs are written in Python
@@explain
A container is an isolated group of processes.

@@quiz x3 type=predict lesson=m09-l02
```bash
GREETING=hi
echo '$GREETING' "$GREETING"
```

@@options
- `hi hi`
+ `$GREETING hi`
- `$GREETING $GREETING`
- An error
@@explain
Single quotes disable expansion; double quotes don't.

@@quiz x4 type=scenario lesson=m09-l02
You want `./deploy.sh` to run only if `pytest` succeeds. Which line?

@@options
- `pytest; ./deploy.sh`
- `pytest || ./deploy.sh`
+ `pytest && ./deploy.sh`
- `pytest | ./deploy.sh`
@@explain
`&&` checks the exit code.

@@quiz x5 type=predict lesson=m09-l03
```bash
cd /home/riham/project/src
cd ../../notes/./drafts/..
pwd
```

@@options
- `/home/riham/project/notes`
+ `/home/riham/notes`
- `/home/riham/notes/drafts`
- `/notes`
@@explain
Up two levels to /home/riham, into notes, drafts, then back up.

@@quiz x6 type=debug lesson=m09-l03
A test passes on macOS but fails on Linux CI with `FileNotFoundError: 'Data/Input.csv'`. The file is `data/input.csv`. Why?

@@options
- Linux can't read CSV
+ Linux filesystems are case-sensitive; macOS (by default) isn't
- CI has no disk
- The path is relative
@@explain
Match file-name case exactly.

@@quiz x7 type=predict lesson=m09-l04
`backup/` doesn't exist. You run `cp -r src backup` twice. What's inside `backup` afterwards?

@@options
- Only src's files
+ src's files plus a nested `src/` directory from the second run
- An error the second time; nothing changed
- An empty directory
@@explain
The second time, `backup` exists, so `src` is copied inside it.

@@quiz x8 type=mc lesson=m09-l04
Which command shows the last 100 lines of a log and keeps printing new ones?

@@options
- `head -n 100 -f app.log`
+ `tail -n 100 -f app.log`
- `cat -f app.log`
- `less -100 app.log`
@@explain
`-f` follows the file.

@@quiz x9 type=mc lesson=m09-l05
`ls -l` shows `-rw-r-----  riham devs  secrets.yaml`. Who can read it?

@@options
- Everyone
+ riham and members of the devs group
- Only riham
- Only root
@@explain
Owner rw-, group r--, others ---.

@@quiz x10 type=debug lesson=m09-l05
A teammate "fixed" a permission error on a shared server with `chmod -R 777 /srv/app`. What's wrong?

@@options
- Nothing; it's the standard fix
+ Any user can now modify or replace the application's files; grant access via ownership/group instead
- 777 removes execute permission
- It only works on directories
@@explain
Use the narrowest permissions that work.

@@quiz x11 type=mc lesson=m09-l06
What's the right way to stop a misbehaving service process (PID 4242)?

@@options
- `kill -9 4242` immediately
+ `kill 4242` (SIGTERM), wait, and use `kill -9` only if it doesn't exit
- Reboot the server
- Close the terminal
@@explain
Give it a chance to clean up.

@@quiz x12 type=scenario lesson=m09-l06
`uvicorn` refuses to start: "address already in use" on port 8000. First step?

@@options
- Reinstall Python
+ `lsof -i :8000` to find the process holding the port
- `chmod 777` the port
- Use `sudo uvicorn`
@@explain
Find the old process, then stop it.

@@quiz x13 type=predict lesson=m09-l07
```bash
export API_URL=https://api.example.com
DEBUG=1
python -c 'import os; print(os.getenv("API_URL"), os.getenv("DEBUG"))'
```

@@options
- `https://api.example.com 1`
+ `https://api.example.com None`
- `None None`
- `None 1`
@@explain
DEBUG was never exported.

@@quiz x14 type=mc lesson=m09-l07
Why does `which python` print the venv's interpreter after activation?

@@options
- Activation deletes the system Python
+ Activation prepends `.venv/bin` to PATH, and the first match wins
- Python remembers the last venv
- The shell caches it
@@explain
PATH order decides.

@@quiz x15 type=predict lesson=m09-l08
`app.py` writes "ok" to stdout and "warn" to stderr. Where does "warn" go with `python app.py > out.log 2>&1`?

@@options
- The terminal
+ out.log
- /dev/null
- Nowhere
@@explain
fd 1 is already the file when 2>&1 copies it.

@@quiz x16 type=mc lesson=m09-l08
Which pipeline counts the occurrences of each distinct line in `ips.txt`, most frequent first?

@@options
- `uniq -c ips.txt | sort`
+ `sort ips.txt | uniq -c | sort -rn`
- `wc -l ips.txt`
- `cat ips.txt | sort -rn`
@@explain
uniq needs sorted input.

@@quiz x17 type=mc lesson=m09-l12
How do you find every `.py` file under `src/` containing `TODO`, with line numbers?

@@options
- `find src -name TODO`
+ `grep -rn "TODO" src --include="*.py"`
- `curl src TODO`
- `grep -c TODO`
@@explain
Recursive grep with line numbers, limited to Python files.

@@quiz x18 type=debug lesson=m09-l09
`pip install httpx` succeeds but `python app.py` raises `ModuleNotFoundError: httpx`. Most likely cause?

@@options
- httpx is broken
+ `pip` belongs to a different Python than `python`; use `python -m pip install httpx`
- The file is not executable
- You need sudo
@@explain
Always tie pip to the interpreter you run.

@@quiz x19 type=mc lesson=m09-l10
What does `set -euo pipefail` give a bash script?

@@options
- Faster execution
+ It stops on errors, on unset variables, and when any pipeline stage fails
- Colored output
- Automatic retries
@@explain
Bash's "strict mode".

@@quiz x20 type=scenario lesson=m09-l11
Your laptop's SSH private key may have been copied by malware. What do you do?

@@options
- Change your laptop password only
+ Remove its public key from every server and service (GitHub, authorized_keys), then generate a new key pair
- Rename the key file
- chmod 600 the key again
@@explain
Revoke the compromised key everywhere.

@@exercise c1 level=challenge lesson=m09-l08 title="A tiny shell pipeline engine"
Implement `run_pipeline(command, files)` that executes a pipeline of these commands, separated by `|`, over in-memory text files (`files` maps names to text):

- `cat FILE` — the file's lines;
- `grep PATTERN` / `grep -v PATTERN` / `grep -i PATTERN` — keep (or drop) lines matching the regex (`-i` case-insensitive);
- `sort` / `sort -r` / `sort -n` / `sort -rn` — lexicographic or numeric (numeric uses the number at the start of each line, after any leading spaces; lines without one count as 0; ties keep input order);
- `uniq` / `uniq -c` — collapse adjacent duplicates; `-c` prefixes the count formatted as `f"{n:>7} {line}"`;
- `head -n N` / `tail -n N`;
- `wc -l` — a single line with the count.

Parse each stage with `shlex.split`. Return the output lines as a list. Raise `ValueError` for an unknown command and `FileNotFoundError` for a missing file. Only the first stage may be `cat`.

@@starter
import re, shlex

def run_pipeline(command: str, files: dict[str, str]) -> list[str]:
    pass
@@check
LOG = """10.0.0.1 GET /index 200
10.0.0.2 GET /api 500
10.0.0.1 POST /api 200
10.0.0.3 GET /index 404
10.0.0.1 GET /api 500
10.0.0.2 get /health 200"""
F = {"access.log": LOG}
assert run_pipeline("cat access.log | grep ' 500$' | wc -l", F) == ["2"]
assert run_pipeline("cat access.log | grep -i ' get ' | wc -l", F) == ["5"]
IPS = {"ips.txt": "10.0.0.1\n10.0.0.2\n10.0.0.1\n10.0.0.3\n10.0.0.1\n10.0.0.2"}
assert run_pipeline("cat ips.txt | sort | uniq -c | sort -rn | head -n 2", IPS) == ["      3 10.0.0.1", "      2 10.0.0.2"]
assert len(run_pipeline("cat access.log", F)) == 6
assert run_pipeline("cat access.log | tail -n 2", F) == LOG.splitlines()[-2:]
N = {"n.txt": "10 b\n9 a\n100 c\nx"}
assert run_pipeline("cat n.txt | sort", N) == ["10 b", "100 c", "9 a", "x"]
assert run_pipeline("cat n.txt | sort -n", N) == ["x", "9 a", "10 b", "100 c"]
assert run_pipeline("cat n.txt | sort -rn | head -n 2", N) == ["100 c", "10 b"]
assert run_pipeline("cat d.txt | uniq -c", {"d.txt": "a\na\nb\na"}) == ["      2 a", "      1 b", "      1 a"]
for bad, exc in (("cat missing.txt", FileNotFoundError), ("cat n.txt | awk 1", ValueError)):
    try:
        run_pipeline(bad, N); raise AssertionError(f"expected {exc.__name__}")
    except exc:
        pass
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m09-l05 title="Permission engine"
Write `can(user, groups, path, action, fs)` deciding whether `user` (member of the set `groups`) may perform `action` on `path`. `fs` maps absolute paths to `{"owner", "group", "mode" (int), "type": "file"|"dir"}`; every directory on the path is present. Rules:

- `root` may do anything;
- to reach `path`, the user needs **x** on every ancestor directory (`/` included);
- `"read"` needs **r** on the path; `"write"` needs **w** on the path; `"execute"` needs **x** on the path (and for files only);
- `"delete"` needs **w and x** on the **parent directory** (not on the file);
- the class is chosen as in Linux: owner bits if the user is the owner, else group bits if in the group, else others.

Return `True`/`False`; raise `FileNotFoundError` if `path` isn't in `fs`.

@@starter
import posixpath

def can(user, groups, path, action, fs):
    pass
@@check
FS = {
    "/": {"owner": "root", "group": "root", "mode": 0o755, "type": "dir"},
    "/srv": {"owner": "root", "group": "root", "mode": 0o755, "type": "dir"},
    "/srv/app": {"owner": "app", "group": "devs", "mode": 0o750, "type": "dir"},
    "/srv/app/run.sh": {"owner": "app", "group": "devs", "mode": 0o750, "type": "file"},
    "/srv/app/.env": {"owner": "app", "group": "app", "mode": 0o600, "type": "file"},
    "/srv/shared": {"owner": "root", "group": "devs", "mode": 0o775, "type": "dir"},
    "/srv/shared/notes.txt": {"owner": "lee", "group": "devs", "mode": 0o444, "type": "file"},
}
assert can("sam", {"devs"}, "/srv/app/run.sh", "execute", FS)
assert not can("sam", {"devs"}, "/srv/app/run.sh", "write", FS)
assert not can("sam", {"devs"}, "/srv/app/.env", "read", FS)
assert can("app", {"app"}, "/srv/app/.env", "read", FS)
assert not can("eve", {"guests"}, "/srv/app/run.sh", "read", FS), "no x on /srv/app for others"
assert can("sam", {"devs"}, "/srv/shared/notes.txt", "delete", FS), "delete depends on the directory"
assert not can("sam", {"devs"}, "/srv/shared/notes.txt", "write", FS)
assert not can("eve", {"guests"}, "/srv/shared/notes.txt", "delete", FS)
assert can("root", set(), "/srv/app/.env", "write", FS)
assert not can("app", {"devs"}, "/srv/app", "execute", FS), "execute applies to files only"
try:
    can("sam", {"devs"}, "/nope", "read", FS); raise AssertionError("expected FileNotFoundError")
except FileNotFoundError:
    pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m09-l10 title="Cron schedule calculator"
Write `next_runs(expr, start, count)` returning the next `count` `datetime` objects (strictly after `start`, at whole minutes) matching a 5-field cron expression `minute hour day-of-month month day-of-week`. Each field supports `*`, numbers, ranges `a-b`, lists `a,b`, and steps `*/n` or `a-b/n`. Day of week: 0 = Sunday … 6 = Saturday (7 also means Sunday). When **both** day-of-month and day-of-week are restricted (not `*`), a day matches if **either** matches (classic cron rule); otherwise both must match. Raise `ValueError` for out-of-range values or wrong field counts. Searching minute by minute is acceptable if you skip non-matching days and hours efficiently enough to find yearly schedules quickly.

@@starter
from datetime import datetime, timedelta

def next_runs(expr: str, start: datetime, count: int) -> list[datetime]:
    pass
@@check
from datetime import datetime
r = next_runs("30 6 * * 1-5", datetime(2026, 12, 18, 7, 0), 3)       # Friday after 06:30
assert r == [datetime(2026, 12, 21, 6, 30), datetime(2026, 12, 22, 6, 30), datetime(2026, 12, 23, 6, 30)], r
assert next_runs("*/15 * * * *", datetime(2026, 1, 1, 10, 7), 2) == [datetime(2026, 1, 1, 10, 15), datetime(2026, 1, 1, 10, 30)]
assert next_runs("0 0 1 1 *", datetime(2026, 6, 1), 1) == [datetime(2027, 1, 1, 0, 0)]
assert next_runs("0 9 13 * 5", datetime(2026, 2, 1), 3) == [datetime(2026, 2, 6, 9, 0), datetime(2026, 2, 13, 9, 0), datetime(2026, 2, 20, 9, 0)]
assert next_runs("0 12 * * 7", datetime(2026, 12, 14), 1) == [datetime(2026, 12, 20, 12, 0)]
assert next_runs("0 0 29 2 *", datetime(2026, 3, 1), 1) == [datetime(2028, 2, 29, 0, 0)]
for bad in ("60 * * * *", "* * * *", "0 25 * * *", "0 0 * 13 *"):
    try:
        next_runs(bad, datetime(2026, 1, 1), 1); raise AssertionError(f"accepted {bad}")
    except ValueError:
        pass
print("✓ Challenge 3 passed")
