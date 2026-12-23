#!/usr/bin/env python3
"""Run every predict widget and predict-type quiz and compare the printed output
with the option marked correct.

    python tools/check_predicts.py [path-or-folder ...]     (default: content-src/stage*)

Output comparison ignores runs of whitespace. Snippets get `import numpy as np` and
`import math` for free (widgets in lessons assume numpy is already imported).
Exit code 1 if any mismatch or error is found. Items whose marked answer is not
literal output (e.g. "an error") are reported as SKIP for a human to check.
"""
import contextlib
import io
import os
import re
import subprocess
import sys
import warnings
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
PRELUDE = "import numpy as np\nimport math\n"


def norm(s):
    return " ".join(s.replace("\\n", "\n").split())


NUM = re.compile(r"-?\d+(?:\.\d+)?(?:e[-+]?\d+)?")


def rounding_ok(out, expected):
    """True when the answer is the printed output rounded for readability (e.g. 0.6667 for
    0.6666666666666666): same words, and every number within half a unit of the answer's
    last shown decimal. Parenthetical remarks such as "(approximately)" are ignored."""
    expected = re.sub(r"\([^)]*\)", "", expected)
    a, b = NUM.findall(out), NUM.findall(expected)
    if not a or len(a) != len(b) or NUM.sub("#", norm(out)).replace(" ", "") != NUM.sub("#", norm(expected)).replace(" ", ""):
        return False
    for x, y in zip(a, b):
        if "e" in y.lower():
            tol = abs(float(y)) * 1e-3
        else:
            decimals = len(y.split(".")[1]) if "." in y else 0
            tol = 0.5 * 10 ** -decimals + 1e-12
        if abs(float(x) - float(y)) > tol:
            return False
    return True


# Stage 5+ predicts may use real frameworks. They can't run in the project venv (Python 3.9, no torch);
# set FRAMEWORK_PYTHON to an interpreter that has them, otherwise they're reported as FRAMEWORK skips.
FRAMEWORKS = {"torch", "tensorflow", "keras", "transformers", "datasets", "tokenizers", "accelerate", "safetensors"}
FRAMEWORK_PYTHON = os.environ.get("FRAMEWORK_PYTHON")


def run(code):
    buf = io.StringIO()
    g = {}
    with contextlib.redirect_stdout(buf), warnings.catch_warnings():
        warnings.simplefilter("ignore")
        exec(compile(PRELUDE + code, "<predict>", "exec"), g)
    return buf.getvalue()


def widgets(text):
    for m in re.finditer(r"@@widget predict\n(.*?)@@endwidget", text, re.S):
        spec = yaml.safe_load(m.group(1))
        if spec.get("mono") is False or "code" not in spec:   # prose/maths, not runnable Python
            continue
        yield spec.get("title", "?"), spec["code"], str(spec["options"][spec["answer"]])


def quizzes(text):
    for m in re.finditer(r"@@quiz (\S+) type=predict[^\n]*\n(.*?)(?=\n@@quiz |\n@@exercise |\n@@section |\Z)", text, re.S):
        body = m.group(2)
        code = re.search(r"```python(?: norun)?\n(.*?)```", body, re.S)
        opt = re.search(r"^\+ (.*)$", body, re.M)
        if code and opt:
            ans = opt.group(1).strip()
            if ans.startswith("`") and ans.endswith("`"):
                ans = ans[1:-1]
            yield m.group(1), code.group(1), ans


def main(args):
    targets = [Path(a) for a in args] or sorted(ROOT.glob("content-src/stage*"))
    files = []
    for t in targets:
        files += sorted(t.rglob("*.md")) if t.is_dir() else [t]
    bad = skipped = total = 0
    for f in files:
        text = f.read_text()
        for kind, items in (("widget", widgets(text)), ("quiz", quizzes(text))):
            for name, code, expected in items:
                total += 1
                try:
                    out = run(code)
                except ModuleNotFoundError as e:
                    if e.name not in FRAMEWORKS:
                        print(f"ERROR {f.name} {kind} {name}: ModuleNotFoundError: {e}")
                        bad += 1
                        continue
                    if not FRAMEWORK_PYTHON:
                        print(f"FRAMEWORK {f.name} {kind} {name}: needs {e.name}; set FRAMEWORK_PYTHON to check it")
                        skipped += 1
                        continue
                    p = subprocess.run([FRAMEWORK_PYTHON, "-W", "ignore", "-c", PRELUDE + code],
                                       capture_output=True, text=True, timeout=120)
                    if p.returncode != 0:
                        if "error" in expected.lower():
                            continue
                        print(f"ERROR {f.name} {kind} {name} (framework): {p.stderr.strip().splitlines()[-1] if p.stderr.strip() else p.returncode}")
                        bad += 1
                        continue
                    out = p.stdout
                except Exception as e:  # noqa: BLE001
                    if "error" in expected.lower():
                        continue
                    print(f"ERROR {f.name} {kind} {name}: {type(e).__name__}: {e}")
                    bad += 1
                    continue
                if norm(out) == norm(expected) or rounding_ok(out, expected):
                    continue
                if not out.strip() or any(w in expected.lower() for w in ("error", "true /", " then ")):
                    print(f"SKIP  {f.name} {kind} {name}: output {out.strip()!r} vs answer {expected!r}")
                    skipped += 1
                    continue
                print(f"MISMATCH {f.name} {kind} {name}:\n   printed: {out.strip()!r}\n   answer:  {expected!r}")
                bad += 1
    print(f"{total} predict items checked, {bad} problems, {skipped} need a human look")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
