#!/usr/bin/env python3
"""
Runs every runnable Python example in the lesson sources and every exercise's
reference solution against its automatic checks.

Usage: python3 tools/verify_content.py [FILTER ...]
  FILTER matches a file name (m01-l03, s02-m01-l04, exam) or a folder (stage2, s02-m03).
  No filter = every stage. Stage 2+ needs numpy, scipy, pandas, scikit-learn, matplotlib.
Examples that are *meant* to fail should contain an error comment; the report
lists every block that raised so a human can confirm it was intentional.
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from build import parse_source, join, strip_code_fence, SRC  # noqa: E402

FENCE = re.compile(r"^```(python|py)([^\n]*)\n(.*?)^```[ \t]*$", re.M | re.S)


def run(code: str, stdin: str = "Riham\n42\n3\nyes\n") -> tuple[int, str]:
    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False) as f:
        f.write(code)
    try:
        env = dict(os.environ, MPLBACKEND="Agg")   # figures render off-screen, as in the browser
        p = subprocess.run([sys.executable, f.name], input=stdin, capture_output=True, text=True, timeout=60, env=env)
        return p.returncode, (p.stdout + p.stderr)
    except subprocess.TimeoutExpired:
        return 99, "TIMEOUT"


def last_line(out: str) -> str:
    lines = [l for l in out.strip().splitlines() if l.strip()]
    return lines[-1] if lines else ""


def main(filters):
    files = sorted(SRC.glob("stage*/**/*.md"))
    total = errs = 0
    for f in files:
        rel = f.relative_to(SRC).as_posix()
        if filters and not any(x in f.name or f"{x}/" in rel + "/" or rel.startswith(x + "/") for x in filters):
            continue
        doc = parse_source(f)
        raw = "\n".join(join(s["md"]) for s in doc["sections"].values())
        print(f"\n=== {f.name}")
        for i, m in enumerate(FENCE.finditer(raw)):
            if "norun" in m.group(2):
                continue
            total += 1
            rc, out = run(m.group(3))
            if rc != 0:
                errs += 1
                first = m.group(3).strip().splitlines()[0][:60]
                print(f"  block {i:2d} raised: {last_line(out)[:110]}   | {first}")
        for ex in doc["exercises"]:
            sol = join(ex.get("solution", []))
            blocks = [b.group(3) for b in FENCE.finditer(sol)]
            check = strip_code_fence(join(ex.get("check", [])))
            if not check:
                continue
            if not blocks:
                print(f"  exercise {ex['id']}: no reference solution shipped (exam challenge), skipped")
                continue
            starter = strip_code_fence(join(ex.get("starter", [])))
            def program(with_starter):
                pre = ("try:\n    exec(_starter, _g)\nexcept BaseException:\n    pass\n") if with_starter else ""
                return ("import sys, io, contextlib\n"
                        f"_starter = {starter!r}\n"
                        "_g = {'__name__': '__main__'}\n" + pre +
                        f"_sol = {chr(10).join(blocks)!r}\n"
                        "import linecache\n"
                        "linecache.cache['<your code>'] = (len(_sol), None, _sol.splitlines(True), '<your code>')\n"
                        "exec(compile(_sol, '<your code>', 'exec'), _g)\n"
                        f"_chk = {check!r}\n"
                        "linecache.cache['<checks>'] = (len(_chk), None, _chk.splitlines(True), '<checks>')\n"
                        "exec(compile(_chk, '<checks>', 'exec'), _g)\n"
                        "print('__CHECK_OK__')\n")
            total += 1
            rc, out = run(program(False))
            if "__CHECK_OK__" not in out:
                rc, out = run(program(True))
            if "__CHECK_OK__" not in out:
                errs += 1
                print(f"  EXERCISE {ex['id']} solution FAILED its check: {last_line(out)[:140]}")
            else:
                print(f"  exercise {ex['id']}: solution passes check")
            # the untouched starter must fail the check, or the check proves nothing
            bare = ("_g = {'__name__': '__main__'}\n"
                    f"_s = {starter!r}\n"
                    "exec(compile(_s, '<your code>', 'exec'), _g)\n"
                    f"exec(compile({check!r}, '<checks>', 'exec'), _g)\n"
                    "print('__CHECK_OK__')\n")
            rc, out = run(bare)
            if "__CHECK_OK__" in out:
                errs += 1
                print(f"  EXERCISE {ex['id']}: the bare starter already passes the check")
    print(f"\n{total} items run, {errs} raised or failed (review the intentional ones above)")


if __name__ == "__main__":
    main(sys.argv[1:])
