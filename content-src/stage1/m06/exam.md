@@meta
id: m06-exam
title: "Module 6 Examination: Python Environments, Dependencies & Packaging"

@@section intro
This exam checks whether you can set up, structure, configure and reproduce a Python project professionally: interpreters, virtual environments, pip and version constraints, the import system, project layout, `pyproject.toml`, packaging, environment variables, configuration and lock files.

- **Part A:** 24 questions across all 10 lessons.
- **Part B:** 4 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 80 minutes.

@@quiz x1 type=debug lesson=m06-l01
`pip install rich` succeeds but `python app.py` fails with `ModuleNotFoundError: No module named 'rich'`. What's the most reliable fix?

@@options
- Restart the terminal
+ Use `python -m pip install rich`, so pip installs into the interpreter that runs `python`
- Install with sudo
- Rename app.py
@@explain
`pip` and `python` on PATH can belong to different interpreters.

@@quiz x2 type=predict lesson=m06-l01
What is printed?

```python
print(sorted(["3.9", "3.11", "3.10"]))
```

@@options
- `['3.9', '3.10', '3.11']`
+ `['3.10', '3.11', '3.9']`
- `['3.11', '3.10', '3.9']`
- An error
@@explain
Strings sort character by character, so "3.1…" comes before "3.9". Compare versions as tuples of ints.

@@quiz x3 type=mc lesson=m06-l02
What does activating a virtual environment change?

@@options
- The system-wide default Python
+ The current shell's PATH (venv's bin first), the VIRTUAL_ENV variable and the prompt
- It copies packages from the global Python
- Nothing; it only prints a message
@@explain
Activation is a per-shell convenience; `.venv/bin/python` works without it.

@@quiz x4 type=scenario lesson=m06-l02
A teammate commits `.venv/` to the repository "so everyone has the same packages". What's wrong, and what should happen instead?

@@options
- Nothing; it's a good practice
+ Venvs are large, machine-specific and contain absolute paths; ignore `.venv/` and commit the dependency declaration and lock file so anyone can recreate it
- Only the Windows Scripts folder should be committed
- It should be zipped first
@@explain
Commit the specification, not the environment.

@@quiz x5 type=predict lesson=m06-l03
Which versions satisfy `fastlib~=1.4.2`?

@@options
- 1.4.1 and 1.5.0
+ 1.4.2 and 1.4.9
- 1.5.0 and 2.0.0
- Only 1.4.2
@@explain
`~=1.4.2` means `>=1.4.2, ==1.4.*`.

@@quiz x6 type=mc lesson=m06-l03
Why do libraries declare version ranges while applications pin exact versions?

@@options
- PyPI rejects exact pins in libraries
+ Libraries must coexist with many other packages in users' environments; applications need identical, reproducible installs
- Ranges install faster
- Applications don't have dependencies
@@explain
Ranges maximise compatibility; pins maximise reproducibility.

@@quiz x7 type=debug lesson=m06-l10
`import json` in your project returns your own `json.py` helper instead of the standard library. Why?

@@options
- The standard library json was removed
+ The script's directory comes first on `sys.path`, so your `json.py` shadows the standard module
- You need `import stdlib.json`
- json must be installed with pip
@@explain
Never name modules after standard or installed packages.

@@quiz x8 type=scenario lesson=m06-l10
`python app/cli.py` fails with `ImportError: attempted relative import with no known parent package`. What's the right way to run it?

@@options
- Replace all relative imports with `sys.path` hacks
+ Run it as a module: `python -m app.cli` (or via an installed console script)
- Move cli.py to the project root
- Add `__init__.py` to the project root
@@explain
Running by path executes the file without its package context.

@@quiz x9 type=predict lesson=m06-l10
`settings.py` prints "loaded" at import. Three modules import it in one process. How many times is "loaded" printed?

@@options
- 3
+ 1
- 0
- It depends on import order
@@explain
Modules are cached in `sys.modules` after the first import.

@@quiz x10 type=mc lesson=m06-l05
What is the main benefit of the `src/` layout?

@@options
- It makes imports faster
+ The package isn't importable from the project root by accident, so tests run against the installed package and catch packaging errors
- It hides the code from users
- It's required for pyproject.toml
@@explain
It forces an (editable) install, matching how users get your code.

@@quiz x11 type=mc lesson=m06-l05
What belongs in a package's `__init__.py`?

@@options
- Database connections and configuration loading
+ Re-exports of the public API, `__all__` and metadata such as `__version__`
- All of the package's business logic
- Test code
@@explain
Keep it light: it runs on every import.

@@quiz x12 type=code lesson=m06-l04
In `pyproject.toml`, what does `digest = "digest.cli:main"` under `[project.scripts]` do?

@@options
- Runs `main()` when the package is imported
+ Creates a `digest` command on install that imports `digest.cli` and calls `main()`
- Defines a test entry point
- Sets the package version
@@explain
Console-script entry points become executables in the environment's bin directory.

@@quiz x13 type=predict lesson=m06-l04
After `pip install -e .`, you add a new function in `src/digest/ranking.py` and add `"rich>=13"` to `[project].dependencies`. Which change requires re-running pip?

@@options
- Neither
+ Only the new dependency (metadata)
- Only the new function
- Both
@@explain
Editable installs pick up code changes; dependency changes need pip to install them.

@@quiz x14 type=scenario lesson=m06-l04
Your production image contains pytest, mypy and ruff. How should the project be organised?

@@options
- Delete them in the Dockerfile
+ Keep runtime packages in `[project].dependencies` and dev tools in an optional extra or dependency group; install only runtime deps in production
- Pin them to older versions
- Put them in requirements.in
@@explain
Separate what the code needs to run from what developers need.

@@quiz x15 type=mc lesson=m06-l08
What's the difference between an sdist and a wheel?

@@options
- Wheels are for Windows only
+ An sdist contains source that must be built during installation; a wheel is pre-built and installs by unpacking
- They're identical formats
- sdists are for libraries, wheels for applications
@@explain
Wheels avoid build steps and compilers on the user's machine.

@@quiz x16 type=predict lesson=m06-l08
Which wheel can install on CPython 3.12, Windows 64-bit?

@@options
- `lib-2.0-cp312-cp312-manylinux_2_17_x86_64.whl`
- `lib-2.0-cp311-cp311-win_amd64.whl`
+ `lib-2.0-cp312-cp312-win_amd64.whl`
- `lib-2.0-cp312-cp312-macosx_11_0_arm64.whl`
@@explain
Python tag, ABI and platform must all match (or the wheel must be pure `py3-none-any`).

@@quiz x17 type=scenario lesson=m06-l08
You published version 2.3.0 with a missing data file. What do you do?

@@options
- Re-upload 2.3.0
+ Fix, release 2.3.1 (after testing the built wheel in a fresh venv), and optionally yank 2.3.0
- Ask users to copy the file manually
- Delete the project from the index
@@explain
Published versions are immutable.

@@quiz x18 type=predict lesson=m06-l06
What is printed?

```python
import os
os.environ["VERBOSE"] = "False"
print("on" if os.environ["VERBOSE"] else "off")
```

@@options
- `off`
+ `on`
- An error
- `False`
@@explain
Environment values are strings; any non-empty string is truthy. Parse booleans explicitly.

@@quiz x19 type=scenario lesson=m06-l06
A real API key was committed in `.env` and removed in the next commit. What must happen first?

@@options
- Nothing more; it's gone
+ Revoke/rotate the key at the provider: the old commit still contains it
- Rewrite the README
- Make the key longer
@@explain
Assume leaked secrets are compromised.

@@quiz x20 type=predict lesson=m06-l06
The shell exports `MODE=prod`; `.env` contains `MODE=dev`. After `load_dotenv()` with default arguments, what does `os.getenv("MODE")` return?

@@options
- `dev`
+ `prod`
- `None`
- An error
@@explain
`load_dotenv` doesn't override existing environment variables by default.

@@quiz x21 type=mc lesson=m06-l07
Why validate all configuration into one object at startup?

@@options
- It's faster to read
+ Problems (missing keys, wrong types, typos) fail immediately with clear messages, and the rest of the code can trust typed values
- Pydantic requires it
- So configuration can change during the run
@@explain
Fail fast; then pass a trusted, immutable settings object around.

@@quiz x22 type=scenario lesson=m06-l07
`config.yaml` has a misspelled key `retires: 5`; the app silently uses the default retry count. What prevents this?

@@options
- Using TOML
+ Validating with a model that forbids unknown keys (`extra="forbid"`)
- Logging the config
- Removing defaults
@@explain
Unknown keys should be errors in configuration.

@@quiz x23 type=mc lesson=m06-l09
What does a lock file guarantee that version ranges don't?

@@options
- Faster imports
+ The exact same versions (and artifacts, with hashes) of every direct and transitive dependency on every install
- That packages have no bugs
- Compatibility with every Python version
@@explain
Ranges resolve differently over time; a lock pins the result.

@@quiz x24 type=scenario lesson=m06-l09
pip reports `ResolutionImpossible`: `old-plugin 0.3 depends on httpx<0.20` and your app requires `httpx>=0.27`. What's a sound resolution?

@@options
- `pip install --no-deps old-plugin`
+ Upgrade old-plugin to a version compatible with modern httpx, or replace/isolate it
- Install both httpx versions
- Delete the lock file
@@explain
Fix the incompatibility; don't bypass the resolver.

@@exercise c1 level=challenge lesson=m06-l03 title="A requirement checker"
Write `check(installed, requirements)` where `installed` maps lowercase package names to version strings and `requirements` is a list of strings like `"httpx>=0.27,<1"`, `"PyYAML==6.0.1"`, `"rich"` (no constraint) or `"pydantic~=2.6"`. Return a dict mapping each **normalised** requirement name (lowercase, `_`/`.` → `-`) to `"ok"`, `"missing"` or `"mismatch"`. Supported operators: `==`, `!=`, `>=`, `<=`, `>`, `<`, `~=` (versions compare as int tuples padded with zeros).

@@starter
def check(installed: dict[str, str], requirements: list[str]) -> dict[str, str]:
    pass
@@check
inst = {"httpx": "0.27.2", "pyyaml": "6.0.1", "pydantic": "2.8.2", "typing-extensions": "4.12.2"}
reqs = ["httpx>=0.27,<1", "PyYAML==6.0.1", "rich", "pydantic~=2.6", "typing_extensions!=4.12.2", "anyio>=4"]
assert check(inst, reqs) == {"httpx": "ok", "pyyaml": "ok", "rich": "missing", "pydantic": "ok", "typing-extensions": "mismatch", "anyio": "missing"}, check(inst, reqs)
assert check({"a": "1.4.9"}, ["a~=1.4.2"]) == {"a": "ok"} and check({"a": "1.5.0"}, ["a~=1.4.2"]) == {"a": "mismatch"}
assert check({"a": "2.0"}, ["a>1.9.9,<=2.0.0"]) == {"a": "ok"}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m06-l10 title="Simulate module lookup with caching"
Write a class `Importer(search_path, files)` where `files` maps file paths to module source descriptions (strings; their content doesn't matter). It has:

- `find(name)`: for dotted names like `"shop.pricing.tax"`, the module is found at `<dir>/shop/pricing/tax.py` or `<dir>/shop/pricing/tax/__init__.py` (package first) in the first directory of `search_path` where it exists; return the path or `None`;
- `import_module(name)`: returns the found path; it must first import every **parent** package (`"shop"`, then `"shop.pricing"`), must cache results in `self.modules` (a dict name → path) so each module is "loaded" only once, recording each actual load in `self.load_order`, and raises `ModuleNotFoundError(name)` if any part is missing.

@@starter
class Importer:
    def __init__(self, search_path: list[str], files: dict[str, str]):
        pass
@@check
FILES = {"/proj/shop/__init__.py": "", "/proj/shop/pricing/__init__.py": "", "/proj/shop/pricing/tax.py": "",
         "/venv/site/shop/__init__.py": "", "/proj/random.py": "", "/std/random.py": "", "/std/json/__init__.py": ""}
imp = Importer(["/proj", "/std", "/venv/site"], FILES)
assert imp.find("random") == "/proj/random.py" and imp.find("json") == "/std/json/__init__.py" and imp.find("nope") is None
assert imp.import_module("shop.pricing.tax") == "/proj/shop/pricing/tax.py"
assert imp.load_order == ["shop", "shop.pricing", "shop.pricing.tax"], imp.load_order
imp.import_module("shop.pricing.tax"); imp.import_module("shop")
assert imp.load_order == ["shop", "shop.pricing", "shop.pricing.tax"], "cached modules must not load again"
try:
    imp.import_module("shop.missing"); raise AssertionError("expected ModuleNotFoundError")
except ModuleNotFoundError:
    pass
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m06-l04 title="Audit a pyproject.toml"
Write `audit(pyproject_text) -> list[str]` returning a **sorted** list of problems found in a `pyproject.toml` (use `tomllib`):

- `"no build-system"` if `[build-system]` is missing or has no `build-backend`;
- `"no requires-python"` if `project.requires-python` is missing;
- `"unpinned: <dep>"` for each runtime dependency string with no version operator (`<`, `>`, `=`, `~`, `!`);
- `"dev tool in runtime deps: <name>"` for runtime dependencies whose package name (lowercased, before any operator or `[`) is one of `pytest`, `mypy`, `ruff`, `black`, `pre-commit`;
- `"bad script: <name>"` for each `[project.scripts]` value that doesn't match `module.path:function` (exactly one `:`, non-empty sides).

@@starter
import tomllib

def audit(pyproject_text: str) -> list[str]:
    pass
@@check
T = '''
[project]
name = "x"
version = "0.1.0"
dependencies = ["httpx>=0.27", "requests", "pytest>=8", "Ruff", "rich[jupyter]>=13"]
[project.scripts]
x = "x.cli:main"
broken = "x.cli.main"
[project.optional-dependencies]
dev = ["mypy"]
'''
assert audit(T) == sorted(["no build-system", "no requires-python", "unpinned: requests", "unpinned: Ruff",
                            "dev tool in runtime deps: pytest", "dev tool in runtime deps: ruff", "bad script: broken"]), audit(T)
GOOD = '''
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
[project]
name = "x"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27,<1"]
[project.scripts]
x = "x.cli:main"
'''
assert audit(GOOD) == []
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m06-l07 title="Layered settings with types"
Write `load(defaults, file_text, environ, cli)` returning a dict of settings:

1. `file_text` is YAML (may be empty → `{}`; non-mapping → `ValueError`);
2. environment variables prefixed `APP_` are stripped and lowercased; `APP_DB__HOST` → nested `{"db": {"host": ...}}`;
3. merge **deeply** (nested dicts are merged key by key, not replaced) with precedence defaults < file < env < cli; `None` values in `cli` are ignored;
4. finally convert: `port` and `db.port` (if present) to `int`, `debug` to `bool` (accepting `true/false/1/0/yes/no` strings, case-insensitive, or real bools); invalid values raise `ValueError`.

@@starter
import yaml

def load(defaults: dict, file_text: str, environ: dict, cli: dict) -> dict:
    pass
@@check
defaults = {"port": 8000, "debug": False, "db": {"host": "localhost", "port": 5432}}
file_text = "debug: true\ndb:\n  host: db.internal\n"
environ = {"APP_DB__PORT": "6543", "APP_PORT": "9000", "HOME": "/h"}
cfg = load(defaults, file_text, environ, {"debug": None, "port": 9100})
assert cfg == {"port": 9100, "debug": True, "db": {"host": "db.internal", "port": 6543}}, cfg
assert load(defaults, "", {"APP_DEBUG": "No"}, {})["debug"] is False
for bad_env in ({"APP_PORT": "eighty"}, {"APP_DEBUG": "maybe"}):
    try:
        load(defaults, "", bad_env, {}); raise AssertionError(f"should reject {bad_env}")
    except ValueError:
        pass
try:
    load(defaults, "- a\n- b", {}, {}); raise AssertionError("expected ValueError")
except ValueError:
    pass
assert defaults == {"port": 8000, "debug": False, "db": {"host": "localhost", "port": 5432}}, "don't mutate the defaults"
print("✓ Challenge 4 passed")
