#!/usr/bin/env python3
"""
Check exam challenges against PRIVATE reference solutions (never ship these).

Usage: python3 tools/check_exam.py content-src/stage2/s02-m01/exam.md path/to/solutions.py
The solutions file defines SOLS = {"c1": "...code...", "c2": "..."}. For each challenge the
solution runs, then the challenge's @@check, in one namespace (as in the browser runner).
Also compiles every challenge starter.
"""
import linecache
import os
import sys
import traceback
from pathlib import Path

os.environ.setdefault("MPLBACKEND", "Agg")
sys.path.insert(0, str(Path(__file__).parent))
from build import parse_source, join, strip_code_fence  # noqa: E402


def main(exam_path: str, sol_path: str) -> int:
    doc = parse_source(Path(exam_path))
    ns_sol: dict = {}
    exec(Path(sol_path).read_text(encoding="utf-8"), ns_sol)
    sols = ns_sol["SOLS"]
    bad = 0
    for ex in doc["exercises"]:
        starter = strip_code_fence(join(ex.get("starter", [])))
        try:
            compile(starter, "<starter>", "exec")
        except SyntaxError as e:
            print(f"  {ex['id']}: STARTER DOES NOT COMPILE: {e}"); bad += 1
        check = strip_code_fence(join(ex.get("check", [])))
        if ex["id"] not in sols:
            print(f"  {ex['id']}: no private solution"); bad += 1; continue
        code = sols[ex["id"]]
        g = {"__name__": "__main__"}
        linecache.cache["<your code>"] = (len(code), None, code.splitlines(True), "<your code>")
        linecache.cache["<checks>"] = (len(check), None, check.splitlines(True), "<checks>")
        try:
            exec(compile(code, "<your code>", "exec"), g)
            exec(compile(check, "<checks>", "exec"), g)
            print(f"  {ex['id']}: solution passes")
        except BaseException:
            bad += 1
            print(f"  {ex['id']}: FAILED")
            traceback.print_exc(limit=3)
        # the starter alone must NOT pass (catches checks that pass trivially)
        g2 = {"__name__": "__main__"}
        try:
            exec(compile(starter, "<your code>", "exec"), g2)
            exec(compile(check, "<checks>", "exec"), g2)
            print(f"  {ex['id']}: WARNING the bare starter passes the check"); bad += 1
        except BaseException:
            pass
    print(f"{len(doc['exercises'])} challenges, {bad} problems")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
