@@meta
id: m08-exam
title: "Module 8 Examination: Git & GitHub"

@@section intro
This exam checks whether you understand how Git models history and whether you can choose the right command in realistic team situations.

- **Part A:** 20 questions across all 12 lessons.
- **Part B:** 3 coding challenges that model Git's behaviour, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=m08-l01
Why does Git identify commits by a hash of their content?

@@options
- To make commits smaller
+ So any change to content or history changes the id, making history tamper-evident and identical content deduplicated
- Because GitHub requires it
- To sort commits by date
@@explain
Content addressing is the foundation of Git's integrity.

@@quiz x2 type=mc lesson=m08-l02
Which statement is true?

@@options
- GitHub works without Git
+ A clone contains the full history, so most Git commands work offline
- Git requires an internet connection to commit
- Branches exist only on GitHub
@@explain
Only fetch/pull/push need the network.

@@quiz x3 type=predict lesson=m08-l03
You `git add notes.py`, edit it again, then `git commit`. Run `git status`. What does it show for notes.py?

@@options
- Nothing; it's clean
+ Modified (not staged): the later edit wasn't part of the commit
- Staged
- Untracked
@@explain
The commit took the staged version.

@@quiz x4 type=mc lesson=m08-l03
Which command shows exactly what the next commit will contain?

@@options
- `git diff`
+ `git diff --staged`
- `git log -p`
- `git show`
@@explain
It compares HEAD with the index.

@@quiz x5 type=code lesson=m08-l04
What does `git status --short` line `A  src/cache.py` mean?

@@options
- cache.py was deleted
+ cache.py is a new file that has been staged
- cache.py is untracked
- cache.py is in conflict
@@explain
Left column = index status.

@@quiz x6 type=mc lesson=m08-l04
Which commit message best follows conventions?

@@options
- `Updated files`
+ `Retry failed feed downloads up to 3 times`
- `fix.`
- `I changed the downloader because it failed sometimes and also renamed a variable`
@@explain
Short, imperative, specific, one change.

@@quiz x7 type=predict lesson=m08-l05
HEAD → main; main and feature both point to C7. You run `git switch feature` and commit C8. Where does main point?

@@options
- C8
+ C7
- Nowhere
- It's deleted
@@explain
Only the checked-out branch moves.

@@quiz x8 type=scenario lesson=m08-l05
You checked out an old commit by hash to test something, made a useful commit, and want to keep it. What do you run before switching away?

@@options
- `git stash`
+ `git switch -c keep-experiment`
- `git reset --hard`
- `git push --force`
@@explain
A branch makes the detached commits reachable.

@@quiz x9 type=mc lesson=m08-l06
Base `limit = 5`, ours `limit = 10`, theirs `limit = 20`. What does a three-way merge do?

@@options
- Picks 20 because it's larger
- Picks ours automatically
+ Reports a conflict: both sides changed the same line differently
- Keeps 5
@@explain
Two different edits of the same region need a human decision.

@@quiz x10 type=debug lesson=m08-l06
A merge completed without conflicts, yet the tests fail with `NameError: name 'load_feeds' is not defined`. One branch renamed the function; the other added a call to the old name. What is this?

@@options
- A Git bug
+ A semantic conflict: textually clean, logically broken; tests catch it
- A detached HEAD
- A failed push
@@explain
Always test after merging.

@@quiz x11 type=mc lesson=m08-l07
Why must you not rebase commits that teammates have already pulled?

@@options
- Rebase is slow
+ Rebase creates new commits with new hashes; teammates' histories would diverge from the rewritten one
- Rebase deletes files
- GitHub forbids it
@@explain
The golden rule of rebasing.

@@quiz x12 type=scenario lesson=m08-l07
Your private branch has commits "Add parser", "wip", "fix typo", "oops". You want one clean commit before opening a PR. What do you use?

@@options
- `git merge --squash main`
+ `git rebase -i` with `fixup`/`squash` on the extra commits
- `git revert`
- `git stash`
@@explain
Interactive rebase rewrites your own local history.

@@quiz x13 type=mc lesson=m08-l08
After `git fetch`, which of these has changed?

@@options
- Your current branch
- Your working files
+ `origin/main` and other remote-tracking branches
- The remote repository
@@explain
Fetch only downloads.

@@quiz x14 type=debug lesson=m08-l08
Your push is rejected as non-fast-forward on `main`. A teammate suggests `git push --force`. Why is that wrong?

@@options
- Force-push is slower
+ It would overwrite and erase the teammate commits on the remote; pull/rebase and integrate them instead
- It doesn't work on GitHub
- It deletes your local branch
@@explain
Integrate first, then push normally.

@@quiz x15 type=mc lesson=m08-l09
Which repository setting ensures nobody merges into `main` without review and passing tests?

@@options
- `.gitignore`
+ Branch protection rules with required reviews and status checks
- Tags
- A larger CODEOWNERS file alone
@@explain
Protection rules enforce the gate.

@@quiz x16 type=scenario lesson=m08-l09
You found a typo in an open-source library's docs. You have no write access. What's the workflow?

@@options
- Email a patch to every maintainer
+ Fork, branch, commit, push to your fork, open a PR to the original
- Clone and push to main
- Open an issue and wait forever
@@explain
Forks enable contributions without write access.

@@quiz x17 type=predict lesson=m08-l10
`.gitignore` contains `logs/` and `!logs/keep.txt`. Is `logs/keep.txt` tracked by `git add .`?

@@options
- Yes, negation always wins
+ No: Git doesn't look inside an ignored directory, so the negation can't apply (use `logs/*` instead)
- Only on Linux
- Git reports a syntax error
@@explain
You can't re-include a file whose parent directory is excluded.

@@quiz x18 type=mc lesson=m08-l10
With Semantic Versioning and Conventional Commits, `1.6.3` followed by commits `fix: …` and `feat: …` becomes…

@@options
- 1.6.4
+ 1.7.0
- 2.0.0
- 1.6.5
@@explain
The highest change (feat) bumps minor and resets patch.

@@quiz x19 type=mc lesson=m08-l11
Which command undoes the last local, unpushed commit while keeping its changes staged?

@@options
- `git revert HEAD`
+ `git reset --soft HEAD~1`
- `git reset --hard HEAD~1`
- `git restore .`
@@explain
`--soft` moves only the branch pointer.

@@quiz x20 type=scenario lesson=m08-l12
A login bug appeared somewhere in the 400 commits since the last release, and you have a test reproducing it. What's the most efficient approach?

@@options
- Read all 400 diffs
+ `git bisect start; git bisect bad; git bisect good v2.3.0; git bisect run pytest tests/test_login.py`
- Revert all 400 commits
- `git stash`
@@explain
About 9 automated test runs find the first bad commit.

@@exercise c1 level=challenge lesson=m08-l06 title="Merge base and merge type"
Write `plan_merge(parents, ours, theirs)` where `parents` maps commit → list of parent commits. Return:

- `("up-to-date", ours)` if `theirs` is already reachable from `ours`;
- `("fast-forward", theirs)` if `ours` is reachable from `theirs`;
- otherwise `("three-way", base)` where `base` is the merge base: a common ancestor that is not an ancestor of any other common ancestor. If several qualify, return the smallest by string comparison.

@@starter
def plan_merge(parents, ours, theirs):
    pass
@@check
P = {"C1": [], "C2": ["C1"], "C3": ["C2"], "C4": ["C3"], "C5": ["C3"], "C6": ["C5"], "M7": ["C6", "C4"], "C8": ["C4"]}
assert plan_merge(P, "C6", "C4") == ("three-way", "C3")
assert plan_merge(P, "C3", "C6") == ("fast-forward", "C6")
assert plan_merge(P, "M7", "C4") == ("up-to-date", "M7")
assert plan_merge(P, "M7", "C8") == ("three-way", "C4")
P2 = {"A": [], "B": ["A"], "C": ["A"], "X": ["B", "C"], "Y": ["C", "B"]}   # criss-cross: two best bases
assert plan_merge(P2, "X", "Y") == ("three-way", "B")
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m08-l03 title="A tiny version-control system"
Implement `MiniGit` with:

- `write(path, text)` and `delete(path)` on the working directory;
- `add(path)` (stage content, or stage a deletion; `FileNotFoundError` if unknown);
- `commit(message)` → returns a commit id: the first 8 hex chars of `hashlib.sha1` over `repr((parent_id, sorted(snapshot.items()), message))`; raises `RuntimeError("nothing to commit")` if the index equals the last commit's snapshot. The current branch moves to the new commit;
- `branch(name)` creates a branch at the current commit; `switch(name)` changes the current branch and sets working dir and index to that commit's snapshot, but raises `RuntimeError("uncommitted changes")` if the working dir or index differs from the current commit;
- `log()` → list of messages from the current commit back to the first.

The repository starts on branch `main` with no commits (parent id `None`, empty snapshot).

@@starter
import hashlib

class MiniGit:
    pass
@@check
g = MiniGit()
g.write("a.py", "1"); g.add("a.py")
c1 = g.commit("first")
assert len(c1) == 8 and all(ch in "0123456789abcdef" for ch in c1)
g.branch("feature"); g.switch("feature")
g.write("b.py", "x"); g.add("b.py"); g.commit("add b")
assert g.log() == ["add b", "first"]
g.switch("main")
assert g.working == {"a.py": "1"} and g.log() == ["first"]
g.write("a.py", "2")
try:
    g.switch("feature"); raise AssertionError("expected RuntimeError")
except RuntimeError:
    pass
g.add("a.py"); g.commit("change a")
try:
    g.commit("again"); raise AssertionError("expected nothing to commit")
except RuntimeError:
    pass
g.delete("a.py"); g.add("a.py"); g.commit("remove a")
assert g.log() == ["remove a", "change a", "first"] and g.working == {}
h = MiniGit(); h.write("a.py", "1"); h.add("a.py")
assert h.commit("first") == c1, "ids must be deterministic"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m08-l10 title="Changelog from commit history"
Write `changelog(version, subjects)` that turns Conventional Commit subjects (newest first) into Markdown:

```text
## <version>

### ⚠ Breaking changes
- <description> (<scope>)

### Features
- <description> (<scope>)

### Fixes
- <description>
```

Rules: breaking commits (`!`) go **only** under Breaking changes; non-breaking `feat` under Features; `fix` and `perf` under Fixes; everything else (and non-conventional subjects) is omitted. Append ` (<scope>)` only when a scope exists. Keep input order within each section. Omit empty sections. Sections are separated by one blank line; the result has no trailing newline. If no section has entries, return `"## <version>\n\nNo notable changes."`.

@@starter
import re

def changelog(version: str, subjects: list[str]) -> str:
    pass
@@check
S = ["feat(cli): add --format csv", "fix: skip empty feeds", "docs: update README", "feat!: drop Python 3.9",
     "perf(ranking): cache scores", "random message", "fix(fetcher)!: rename timeout option"]
expected = """## 2.0.0

### ⚠ Breaking changes
- drop Python 3.9
- rename timeout option (fetcher)

### Features
- add --format csv (cli)

### Fixes
- skip empty feeds
- cache scores (ranking)"""
assert changelog("2.0.0", S) == expected, changelog("2.0.0", S)
assert changelog("1.0.1", ["docs: x", "chore: y"]) == "## 1.0.1\n\nNo notable changes."
assert changelog("1.1.0", ["feat: a"]) == "## 1.1.0\n\n### Features\n- a"
print("✓ Challenge 3 passed")
