# Level 1 Curriculum Audit and Coverage Matrix

_Audit date: 16 December 2026. Scope: Level 1 (Stage 1) — Programming & Software Engineering Foundations, Modules 1–12, projects and final exam. Level 2 was not started._

## 1. Summary

| Item | Before the audit | After the audit |
|---|---|---|
| Modules with complete lessons | M1–M3 (52 lessons) | M1–M12 (183 lessons) |
| Module 4 | Lesson plan only: **no lesson files existed** | 21 lessons + exam (3 lessons added) |
| Modules 5–12 | Lesson plans only | 110 lessons + 8 exams (18 lessons added in the audit) |
| Module exams | M1–M3 | M1–M12 |
| Stage 1 final exam | Missing (`finalExamReady: false`) | 40 questions + 4 integrative challenges |
| Cumulative projects | 4 (p1, p2, p3, final) | 11 (8 module projects + the 3 originals; final project expanded) |
| Lesson IDs, quiz IDs, progress keys | — | All original IDs preserved; new lessons use new IDs (`m04-l19`…) appended to each module |

Every lesson follows the 11-part structure (objectives, prerequisites, concept, internal mechanics, visual, code walkthrough, real-world applications, comparison, common mistakes, three exercises — basic/practical/challenge — and a 6-question knowledge check mixing multiple choice, predict-the-output, debugging, code interpretation and scenario questions). Answers are revealed only after submission by the existing quiz engine; the 80% pass mark is unchanged.

Verification: `tools/build.py` builds all 12 modules plus the final exam with 0 errors; `tools/verify_content.py` runs 919 code examples and exercise solutions in Modules 4–12 with 0 failures; every exam challenge (M4–M12 and the final exam) was checked against a private reference solution; all exercise starters compile.

## 2. Findings in Modules 1–4

| Finding | Severity | Resolution |
|---|---|---|
| Module 4 had a lesson plan in `curriculum.yaml` but **no lesson sources at all** (`content-src/stage1/m04/` did not exist) | Critical | Wrote all 18 planned lessons, 3 supplementary lessons and the exam |
| No coverage of YAML anywhere in Level 1 | High (roadmap requirement) | `m04-l19` YAML, CSV and XML (PyYAML safe_load, YAML 1.1 pitfalls such as `NO`→False and `01234`→octal) |
| No JSONL / streaming serialisation | Medium | `m04-l14` Serialization, JSON and JSONL |
| No static type checking (mypy/Pyright) | Medium | `m04-l20` Static Type Checking with mypy and Pyright |
| Pydantic only planned at an introductory level | Medium | `m04-l13` expanded: validators, model validators, serialisation, settings-style config |
| No persistence beyond files; no SQL | Medium | `m04-l21` Persisting Data: SQL Fundamentals with sqlite3 (parameterised queries, transactions) |
| File I/O with `with open` / pathlib not covered before Module 4 | Low | Covered in `m04-l15`; M1–M3 content left unchanged (no rewriting of good content) |
| M1–M3 lessons, exercises and quizzes | — | Reviewed: builds clean (16, 17 and 19 lessons, each with ≥5 questions and 3 exercises, exams present); content kept unchanged so existing progress and quiz history remain valid |

## 3. Supplementary lessons added during the audit

| New lesson | Why it was added |
|---|---|
| `m04-l20` Static Type Checking with mypy and Pyright | Roadmap gap or depth needed for professional practice |
| `m04-l19` YAML, CSV and XML: Data Interchange Formats | Roadmap gap or depth needed for professional practice |
| `m04-l21` Persisting Data: SQL Fundamentals with sqlite3 | Roadmap gap or depth needed for professional practice |
| `m05-l12` The threading Module and Thread Pools | Roadmap gap or depth needed for professional practice |
| `m05-l13` The multiprocessing Module and Process Pools | Roadmap gap or depth needed for professional practice |
| `m05-l14` Race Conditions and Thread Safety | Roadmap gap or depth needed for professional practice |
| `m05-l15` Async Context Managers, Iterators and Generators | Roadmap gap or depth needed for professional practice |
| `m05-l16` Async Errors, Cancellation and Timeouts | Roadmap gap or depth needed for professional practice |
| `m06-l10` The Python Import System | Roadmap gap or depth needed for professional practice |
| `m08-l11` Undoing Changes Safely: restore, revert and reset | Roadmap gap or depth needed for professional practice |
| `m08-l12` git stash and Solving Real Git Problems | Roadmap gap or depth needed for professional practice |
| `m09-l12` Command-Line Utilities: grep, find and curl | Roadmap gap or depth needed for professional practice |
| `m10-l16` Cookies and Sessions | Roadmap gap or depth needed for professional practice |
| `m10-l17` Latency, Timeouts, Connection Pooling and Proxies | Roadmap gap or depth needed for professional practice |
| `m10-l18` CORS Fundamentals | Roadmap gap or depth needed for professional practice |
| `m10-l19` Resilient API Clients: Retries and Response Validation | Roadmap gap or depth needed for professional practice |
| `m11-l12` SOLID in Practice: Liskov, Interface Segregation and Dependency Inversion | Roadmap gap or depth needed for professional practice |
| `m11-l13` Maintainable Code and Avoiding Overengineering | Roadmap gap or depth needed for professional practice |
| `m12-l11` monkeypatch and Testing API Requests | Roadmap gap or depth needed for professional practice |
| `m12-l12` Testing Asynchronous Code | Roadmap gap or depth needed for professional practice |
| `m12-l13` Edge Cases and Maintainable Test Suites | Roadmap gap or depth needed for professional practice |

## 4. Roadmap concept coverage matrix

Status describes the state **before** the audit. "Final location" is where the concept is now taught (primary lesson first).

| Concept | Existing location (before) | Status before | Update needed | Final location |
|---|---|---|---|---|
| Python syntax, types, control flow, collections, comprehensions | M1 | Complete | No | m01-l01 … m01-l16 |
| Functions, scope/LEGB, closures, recursion, modules, packages | M2 | Complete | No | m02-l01 … m02-l17 |
| OOP: classes, inheritance, polymorphism, ABCs, dataclasses, dunders | M3 | Complete | No | m03-l01 … m03-l19 |
| Iterators, generators, decorators, context managers | M4 plan only | Missing | Yes | m04-l01 … m04-l07 |
| Exceptions and custom exceptions | M4 plan only | Missing | Yes | m04-l08, m04-l09; strategies in m11-l07 |
| Type hints, generics, Protocols | M4 plan only | Missing | Yes | m04-l10, m04-l11, m04-l12 |
| Static type checking (mypy, Pyright) | — | Missing | Yes (added) | m04-l20 |
| Pydantic (validation, serialisation, settings) | M4 plan (intro) | Partial | Yes (deepened) | m04-l13; used in m10-l15, m10-l19, final exam c1 |
| JSON serialisation | M4 plan only | Missing | Yes | m04-l14 |
| JSONL / NDJSON | — | Missing | Yes (added) | m04-l14; m10-l07 (application/x-ndjson) |
| YAML | — | Missing | Yes (added) | m04-l19; YAML config in final project and final exam c1 |
| CSV and XML | — | Missing | Yes (added) | m04-l19 |
| Files and pathlib | M4 plan only | Missing | Yes | m04-l15 |
| SQL fundamentals (sqlite3) | — | Missing | Yes (added) | m04-l21; integration tests in m12-l02 |
| Logging | M4 plan only | Missing | Yes | m04-l16; best practices in m11-l08 |
| Debugging, memory management, GC | M4 plan only | Missing | Yes | m04-l17, m04-l18 |
| Concurrency vs parallelism, sync vs async, blocking, I/O vs CPU bound | M5 plan | Missing | Yes | m05-l01 … m05-l03 |
| Threads, processes, GIL | M5 plan | Missing | Yes | m05-l04, m05-l05 |
| threading module, thread pools | — | Missing | Yes (added) | m05-l12 |
| multiprocessing, process pools | — | Missing | Yes (added) | m05-l13 |
| Race conditions, locks, thread safety | — | Missing | Yes (added) | m05-l14 |
| asyncio, coroutines, event loop, tasks, gather | M5 plan | Missing | Yes | m05-l06 … m05-l08 |
| Async context managers, iterators, generators | — | Missing | Yes (added) | m05-l15 |
| Async HTTP with httpx | M5 plan | Missing | Yes | m05-l09 |
| Async errors, cancellation, timeouts | — | Missing | Yes (added) | m05-l16 |
| Common async mistakes; choosing a concurrency model | M5 plan | Missing | Yes | m05-l10, m05-l11 |
| Installing Python, interpreters, venv, pip, version constraints | M6 plan | Missing | Yes | m06-l01 … m06-l03 |
| Import system (sys.path, packages, relative imports) | — | Missing | Yes (added) | m06-l10 |
| Project structure, src layout, pyproject.toml, editable installs, packaging | M6 plan | Missing | Yes | m06-l05, m06-l04, m06-l08 |
| Environment variables, .env, configuration management | M6 plan | Missing | Yes | m06-l06, m06-l07; shell side in m09-l07 |
| Reproducible environments, conflicts, uv (optional) | M6 plan | Missing | Yes | m06-l09 |
| Big O, arrays, linked lists, stacks, queues, hash tables | M7 plan | Missing | Yes | m07-l01 … m07-l07 |
| Trees, BSTs, heaps, graphs (BFS/DFS) | M7 plan | Missing | Yes | m07-l08 … m07-l11 |
| Searching, sorting, recursion/backtracking, choosing structures | M7 plan | Missing | Yes | m07-l12 … m07-l15 |
| Version control, Git vs GitHub, three areas, everyday commands | M8 plan | Missing | Yes | m08-l01 … m08-l04 |
| Branches, merging, conflicts, rebasing | M8 plan | Missing | Yes | m08-l05 … m08-l07 |
| Remotes, pull requests, collaborative workflows, .gitignore, commit conventions | M8 plan | Missing | Yes | m08-l08 … m08-l10 |
| Git undo workflows (restore, revert, reset, amend, reflog) | — | Missing | Yes (added) | m08-l11 |
| git stash, cherry-pick, bisect, troubleshooting | — | Missing | Yes (added) | m08-l12 |
| OS fundamentals, kernel, system calls, Linux distributions | M9 plan | Missing | Yes | m09-l01 |
| Shell, filesystem, files, permissions, processes, signals | M9 plan | Missing | Yes | m09-l02 … m09-l06 |
| Environment variables, PATH, pipes and redirection | M9 plan | Missing | Yes | m09-l07, m09-l08 |
| grep, find, curl | — | Missing | Yes (added) | m09-l12 |
| Running Python and package managers; bash scripting; cron; SSH | M9 plan | Missing | Yes | m09-l09 … m09-l11 |
| How the web works: URLs, client-server, IP/DNS, ports, TCP/UDP | M10 plan | Missing | Yes | m10-l01 … m10-l04 |
| HTTP, HTTPS/TLS, methods, status codes, headers | M10 plan | Missing | Yes | m10-l05 … m10-l07 |
| Content types, MIME, content negotiation, multipart | M10 plan (partial) | Partial | Yes (deepened) | m10-l07 |
| Cookies and sessions | — | Missing | Yes (added) | m10-l16 |
| Latency, timeouts, connection pooling, proxies | — | Missing | Yes (added) | m10-l17 |
| CORS | — | Missing | Yes (added) | m10-l18 |
| REST, endpoint design, auth (API keys, bearer tokens), JWT | M10 plan | Missing | Yes | m10-l08 … m10-l11 |
| Rate limiting, pagination, filtering, sorting; errors, OpenAPI, versioning | M10 plan | Missing | Yes | m10-l12, m10-l13 |
| Testing APIs with curl/Postman; consuming APIs with requests/httpx | M10 plan | Missing | Yes | m10-l14, m10-l15 |
| Resilient clients: retries, backoff, circuit breakers, response validation | — | Missing | Yes (added) | m10-l19 |
| Clean code, naming, separation of concerns, DRY/KISS/YAGNI | M11 plan | Missing | Yes | m11-l01 … m11-l03 |
| SOLID (all five principles) | M3 intro + M11 plan (S, O only) | Partial | Yes (added L/I/D) | m03-l19 (intro), m11-l04, m11-l12 |
| Modular architecture, dependency injection, error handling, logging | M11 plan | Missing | Yes | m11-l05 … m11-l08 |
| Refactoring, code review, technical debt, documentation/README | M11 plan | Missing | Yes | m11-l09 … m11-l11 |
| Maintainability and avoiding over-engineering | — | Missing | Yes (added) | m11-l13 |
| Why testing; unit/integration/E2E; test cases and assertions | M12 plan | Missing | Yes | m12-l01 … m12-l03 |
| pytest discovery, fixtures and scopes, parametrize | M12 plan | Missing | Yes | m12-l04 … m12-l06 |
| Mocking and test doubles | M12 plan | Missing | Yes | m12-l07 |
| monkeypatch and testing HTTP clients without the network | — | Missing | Yes (added) | m12-l11 |
| Testing exceptions | M12 plan | Missing | Yes | m12-l08 |
| Testing asynchronous code | — | Missing | Yes (added) | m12-l12 |
| Coverage, regression testing, mutation testing idea | M12 plan | Missing | Yes | m12-l09 |
| Test-driven development | M12 plan | Missing | Yes | m12-l10 |
| Edge cases, property-based testing, maintainable suites | — | Missing | Yes (added) | m12-l13 |

Excluded on purpose (later levels): FastAPI in depth, databases beyond SQL fundamentals, Docker, cloud, and any advanced AI/LLM topics. Level 1 lessons mention AI engineering only as motivating examples.

## 5. Projects

| Label | ID | Title | Recommended after | Status |
|---|---|---|---|---|
| Project 1 | `p1` | Python CLI Task Manager | M01, M02 | Existing (unchanged) |
| Project 2 | `p2` | Object-Oriented Inventory Manager | M01, M02, M03 | Existing (unchanged) |
| Project 3 | `p4` | Concurrent API Data Collector | M04, M05 | New |
| Project 4 | `p5` | Reusable Python Package | M06 | New |
| Project 5 | `p6` | Data Structures & Algorithms Toolkit | M07 | New |
| Project 6 | `p7` | A GitHub Repository for a Python Application | M08 | New |
| Project 7 | `p8` | Run a Python Project Entirely from the Terminal | M09 | New |
| Project 8 | `p3` | External REST API Integration | M01, M02, M04, M06, M10 | Existing (unchanged) |
| Project 9 | `p9` | Clean-Code Refactoring Project | M11, M12 | New |
| Project 10 | `p10` | A Complete pytest Suite | M12 | New |
| Final Project | `final` | Production-Style Python Application | M01, M02, M03, M04, M05, M06, M07, M08, M09, M10, M11, M12 | Existing, expanded |

Each project has requirements, milestones, acceptance criteria and sign-off; the final project and the refactoring project also have a code-review checklist. The final project now integrates YAML configuration, data-structure choices (hashing, heaps, LRU), SQLite storage, resilient async HTTP, operation from the Linux terminal (cron/systemd, log rotation, runbook) and a GitHub workflow, in addition to its original requirements.

## 6. Lesson-level map (final curriculum)

| Module | Lesson | Title | Status before the audit |
|---|---|---|---|
| M01 | `m01-l01` | How Python Runs Your Code | Complete (kept unchanged) |
| M01 | `m01-l02` | Variables and Assignment | Complete (kept unchanged) |
| M01 | `m01-l03` | Objects, References and Memory | Complete (kept unchanged) |
| M01 | `m01-l04` | Primitive Types: int, float, bool, str | Complete (kept unchanged) |
| M01 | `m01-l05` | Type Conversion and Type Checking | Complete (kept unchanged) |
| M01 | `m01-l06` | Mutable vs Immutable Objects | Complete (kept unchanged) |
| M01 | `m01-l07` | Operators and Expressions | Complete (kept unchanged) |
| M01 | `m01-l08` | Conditional Statements | Complete (kept unchanged) |
| M01 | `m01-l09` | Loops: for and while | Complete (kept unchanged) |
| M01 | `m01-l10` | break, continue and pass | Complete (kept unchanged) |
| M01 | `m01-l11` | String Manipulation and Formatting | Complete (kept unchanged) |
| M01 | `m01-l12` | Lists and Tuples | Complete (kept unchanged) |
| M01 | `m01-l13` | Dictionaries and Sets | Complete (kept unchanged) |
| M01 | `m01-l14` | Indexing and Slicing | Complete (kept unchanged) |
| M01 | `m01-l15` | List and Dictionary Comprehensions | Complete (kept unchanged) |
| M01 | `m01-l16` | Unpacking and Iterable Operations | Complete (kept unchanged) |
| M02 | `m02-l01` | Defining and Calling Functions | Complete (kept unchanged) |
| M02 | `m02-l02` | Parameters, Arguments, Positional and Keyword Arguments | Complete (kept unchanged) |
| M02 | `m02-l03` | Default Arguments | Complete (kept unchanged) |
| M02 | `m02-l04` | *args and **kwargs | Complete (kept unchanged) |
| M02 | `m02-l05` | Return Values | Complete (kept unchanged) |
| M02 | `m02-l06` | Local and Global Scope | Complete (kept unchanged) |
| M02 | `m02-l07` | The LEGB Rule | Complete (kept unchanged) |
| M02 | `m02-l08` | First-Class Functions | Complete (kept unchanged) |
| M02 | `m02-l09` | Lambda Functions | Complete (kept unchanged) |
| M02 | `m02-l10` | Higher-Order Functions | Complete (kept unchanged) |
| M02 | `m02-l11` | Closures | Complete (kept unchanged) |
| M02 | `m02-l12` | Recursion | Complete (kept unchanged) |
| M02 | `m02-l13` | Modules and Imports | Complete (kept unchanged) |
| M02 | `m02-l14` | Packages and Package Structure | Complete (kept unchanged) |
| M02 | `m02-l15` | The __name__ == "__main__" Pattern | Complete (kept unchanged) |
| M02 | `m02-l16` | Exploring the Standard Library | Complete (kept unchanged) |
| M02 | `m02-l17` | Organizing Code into Reusable Components | Complete (kept unchanged) |
| M03 | `m03-l01` | What Problem Does OOP Solve? | Complete (kept unchanged) |
| M03 | `m03-l02` | Classes and Objects | Complete (kept unchanged) |
| M03 | `m03-l03` | Attributes and Methods | Complete (kept unchanged) |
| M03 | `m03-l04` | Instance vs Class Attributes | Complete (kept unchanged) |
| M03 | `m03-l05` | Constructors and __init__ | Complete (kept unchanged) |
| M03 | `m03-l06` | self and cls | Complete (kept unchanged) |
| M03 | `m03-l07` | Encapsulation | Complete (kept unchanged) |
| M03 | `m03-l08` | Inheritance | Complete (kept unchanged) |
| M03 | `m03-l09` | Polymorphism | Complete (kept unchanged) |
| M03 | `m03-l10` | Abstraction | Complete (kept unchanged) |
| M03 | `m03-l11` | Composition vs Inheritance | Complete (kept unchanged) |
| M03 | `m03-l12` | Method Overriding | Complete (kept unchanged) |
| M03 | `m03-l13` | Class Methods and Static Methods | Complete (kept unchanged) |
| M03 | `m03-l14` | Properties, Getters and Setters | Complete (kept unchanged) |
| M03 | `m03-l15` | Dunder Methods | Complete (kept unchanged) |
| M03 | `m03-l16` | Dataclasses | Complete (kept unchanged) |
| M03 | `m03-l17` | Abstract Base Classes | Complete (kept unchanged) |
| M03 | `m03-l18` | Object Relationships | Complete (kept unchanged) |
| M03 | `m03-l19` | Introduction to SOLID | Complete (kept unchanged) |
| M04 | `m04-l01` | Iterables, Iterators and the Iterator Protocol | Planned, no content → written |
| M04 | `m04-l02` | Generators and yield | Planned, no content → written |
| M04 | `m04-l03` | Generator Expressions | Planned, no content → written |
| M04 | `m04-l04` | Decorators and the Closures Behind Them | Planned, no content → written |
| M04 | `m04-l05` | Writing Custom Decorators | Planned, no content → written |
| M04 | `m04-l06` | Context Managers and the with Statement | Planned, no content → written |
| M04 | `m04-l07` | Creating Custom Context Managers | Planned, no content → written |
| M04 | `m04-l08` | Exception Handling | Planned, no content → written |
| M04 | `m04-l09` | Custom Exceptions and Exception Propagation | Planned, no content → written |
| M04 | `m04-l10` | Type Hints | Planned, no content → written |
| M04 | `m04-l11` | Union, Optional and Generics | Planned, no content → written |
| M04 | `m04-l12` | Protocols and Structural Typing | Planned, no content → written |
| M04 | `m04-l20` | Static Type Checking with mypy and Pyright | Missing → added |
| M04 | `m04-l13` | Pydantic Fundamentals: Validation and Serialization | Planned, no content → written |
| M04 | `m04-l14` | Serialization, Deserialization, JSON and JSONL | Planned, no content → written |
| M04 | `m04-l19` | YAML, CSV and XML: Data Interchange Formats | Missing → added |
| M04 | `m04-l15` | File Handling and pathlib | Planned, no content → written |
| M04 | `m04-l21` | Persisting Data: SQL Fundamentals with sqlite3 | Missing → added |
| M04 | `m04-l16` | Logging | Planned, no content → written |
| M04 | `m04-l17` | Debugging | Planned, no content → written |
| M04 | `m04-l18` | Memory Management and Garbage Collection | Planned, no content → written |
| M05 | `m05-l01` | Concurrency vs Parallelism | Planned, no content → written |
| M05 | `m05-l02` | Synchronous vs Asynchronous Execution | Planned, no content → written |
| M05 | `m05-l03` | Blocking vs Non-Blocking; I/O-Bound vs CPU-Bound | Planned, no content → written |
| M05 | `m05-l04` | Threads and Processes | Planned, no content → written |
| M05 | `m05-l05` | The GIL | Planned, no content → written |
| M05 | `m05-l12` | The threading Module and Thread Pools | Missing → added |
| M05 | `m05-l13` | The multiprocessing Module and Process Pools | Missing → added |
| M05 | `m05-l14` | Race Conditions and Thread Safety | Missing → added |
| M05 | `m05-l06` | asyncio, Coroutines, async and await | Planned, no content → written |
| M05 | `m05-l07` | Event Loops | Planned, no content → written |
| M05 | `m05-l08` | Tasks, create_task and gather | Planned, no content → written |
| M05 | `m05-l15` | Async Context Managers, Iterators and Generators | Missing → added |
| M05 | `m05-l09` | Async HTTP Requests with httpx | Planned, no content → written |
| M05 | `m05-l16` | Async Errors, Cancellation and Timeouts | Missing → added |
| M05 | `m05-l10` | Common Async Mistakes | Planned, no content → written |
| M05 | `m05-l11` | Choosing Threading, Multiprocessing or asyncio | Planned, no content → written |
| M06 | `m06-l01` | Installing Python, Versions and Interpreter Paths | Planned, no content → written |
| M06 | `m06-l02` | Virtual Environments and venv | Planned, no content → written |
| M06 | `m06-l03` | pip, requirements.txt and Version Constraints | Planned, no content → written |
| M06 | `m06-l10` | The Python Import System | Missing → added |
| M06 | `m06-l05` | Python Project and Package Structure | Planned, no content → written |
| M06 | `m06-l04` | pyproject.toml and Editable Installs | Planned, no content → written |
| M06 | `m06-l08` | Packaging and Distribution Fundamentals | Planned, no content → written |
| M06 | `m06-l06` | Environment Variables and .env Files | Planned, no content → written |
| M06 | `m06-l07` | Configuration Management | Planned, no content → written |
| M06 | `m06-l09` | Reproducible Environments, Dependency Conflicts and uv | Planned, no content → written |
| M07 | `m07-l01` | What Are Data Structures? | Planned, no content → written |
| M07 | `m07-l02` | Time and Space Complexity, Big O | Planned, no content → written |
| M07 | `m07-l03` | Arrays, Dynamic Arrays and Amortized Cost | Planned, no content → written |
| M07 | `m07-l04` | Linked Lists | Planned, no content → written |
| M07 | `m07-l05` | Stacks | Planned, no content → written |
| M07 | `m07-l06` | Queues and Deques | Planned, no content → written |
| M07 | `m07-l07` | Hash Tables, Dictionaries and Sets | Planned, no content → written |
| M07 | `m07-l08` | Trees and Tree Traversal | Planned, no content → written |
| M07 | `m07-l09` | Binary Search Trees | Planned, no content → written |
| M07 | `m07-l10` | Heaps and Priority Queues | Planned, no content → written |
| M07 | `m07-l11` | Graphs, BFS and DFS | Planned, no content → written |
| M07 | `m07-l12` | Linear Search and Binary Search | Planned, no content → written |
| M07 | `m07-l13` | Sorting Algorithms | Planned, no content → written |
| M07 | `m07-l14` | Recursion and Backtracking | Planned, no content → written |
| M07 | `m07-l15` | Choosing Appropriate Data Structures | Planned, no content → written |
| M08 | `m08-l01` | Version Control and What Git Solves | Planned, no content → written |
| M08 | `m08-l02` | Git vs GitHub, Repositories | Planned, no content → written |
| M08 | `m08-l03` | Working Directory, Staging Area and Repository | Planned, no content → written |
| M08 | `m08-l04` | init, add, commit, status, log and diff | Planned, no content → written |
| M08 | `m08-l05` | Branches | Planned, no content → written |
| M08 | `m08-l06` | Merging and Merge Conflicts | Planned, no content → written |
| M08 | `m08-l07` | Rebasing Fundamentals | Planned, no content → written |
| M08 | `m08-l08` | Remotes: clone, fetch, pull and push | Planned, no content → written |
| M08 | `m08-l09` | Pull Requests and Collaborative Workflows | Planned, no content → written |
| M08 | `m08-l10` | .gitignore and Commit Conventions | Planned, no content → written |
| M08 | `m08-l11` | Undoing Changes Safely: restore, revert and reset | Missing → added |
| M08 | `m08-l12` | git stash and Solving Real Git Problems | Missing → added |
| M09 | `m09-l01` | Operating Systems and Linux Fundamentals | Planned, no content → written |
| M09 | `m09-l02` | Terminal, Shell and Command-Line Interfaces | Planned, no content → written |
| M09 | `m09-l03` | The Filesystem Hierarchy, Paths and Navigation | Planned, no content → written |
| M09 | `m09-l04` | Creating, Copying, Moving, Reading and Editing Files | Planned, no content → written |
| M09 | `m09-l05` | File Permissions, chmod and chown | Planned, no content → written |
| M09 | `m09-l06` | Processes and Process Management | Planned, no content → written |
| M09 | `m09-l07` | Environment Variables in the Shell | Planned, no content → written |
| M09 | `m09-l08` | Pipes and Input/Output Redirection | Planned, no content → written |
| M09 | `m09-l12` | Command-Line Utilities: grep, find and curl | Missing → added |
| M09 | `m09-l09` | Running Python Scripts and Package Managers | Planned, no content → written |
| M09 | `m09-l10` | Basic Bash Scripting | Planned, no content → written |
| M09 | `m09-l11` | SSH Fundamentals | Planned, no content → written |
| M10 | `m10-l01` | What Happens When You Visit a Website? | Planned, no content → written |
| M10 | `m10-l02` | Client-Server Architecture and How the Internet Works | Planned, no content → written |
| M10 | `m10-l03` | IP Addresses, Public vs Private, and DNS | Planned, no content → written |
| M10 | `m10-l04` | Ports, TCP and UDP | Planned, no content → written |
| M10 | `m10-l05` | HTTP, HTTPS, TLS and the Request-Response Lifecycle | Planned, no content → written |
| M10 | `m10-l06` | HTTP Methods and Status Codes | Planned, no content → written |
| M10 | `m10-l07` | Headers, Bodies, Content Types and JSON | Planned, no content → written |
| M10 | `m10-l16` | Cookies and Sessions | Missing → added |
| M10 | `m10-l17` | Latency, Timeouts, Connection Pooling and Proxies | Missing → added |
| M10 | `m10-l18` | CORS Fundamentals | Missing → added |
| M10 | `m10-l08` | What APIs Are and REST Architecture | Planned, no content → written |
| M10 | `m10-l09` | Endpoint Design, Path and Query Parameters | Planned, no content → written |
| M10 | `m10-l10` | Authentication vs Authorization, API Keys, Bearer Tokens | Planned, no content → written |
| M10 | `m10-l11` | JWT Fundamentals | Planned, no content → written |
| M10 | `m10-l12` | Rate Limiting, Pagination, Filtering and Sorting | Planned, no content → written |
| M10 | `m10-l13` | API Errors, Documentation, OpenAPI and Versioning | Planned, no content → written |
| M10 | `m10-l14` | Testing APIs with curl and Postman | Planned, no content → written |
| M10 | `m10-l15` | Consuming APIs with requests and httpx | Planned, no content → written |
| M10 | `m10-l19` | Resilient API Clients: Retries and Response Validation | Missing → added |
| M11 | `m11-l01` | Clean Code, Readability and Naming | Planned, no content → written |
| M11 | `m11-l02` | Separation of Concerns | Planned, no content → written |
| M11 | `m11-l03` | DRY, KISS and YAGNI | Planned, no content → written |
| M11 | `m11-l04` | SOLID in Practice: Single Responsibility and Open/Closed | Planned, no content → written |
| M11 | `m11-l12` | SOLID in Practice: Liskov, Interface Segregation and Dependency Inversion | Missing → added |
| M11 | `m11-l05` | Code Organization and Modular Architecture | Planned, no content → written |
| M11 | `m11-l06` | Dependency Injection Fundamentals | Planned, no content → written |
| M11 | `m11-l07` | Error Handling Strategies | Planned, no content → written |
| M11 | `m11-l08` | Logging Best Practices | Planned, no content → written |
| M11 | `m11-l09` | Refactoring | Planned, no content → written |
| M11 | `m11-l10` | Code Reviews and Technical Debt | Planned, no content → written |
| M11 | `m11-l11` | Documentation and README Files | Planned, no content → written |
| M11 | `m11-l13` | Maintainable Code and Avoiding Overengineering | Missing → added |
| M12 | `m12-l01` | Why Testing Matters | Planned, no content → written |
| M12 | `m12-l02` | Unit, Integration and End-to-End Tests | Planned, no content → written |
| M12 | `m12-l03` | Test Cases and Assertions | Planned, no content → written |
| M12 | `m12-l04` | pytest: Discovery and Test Functions | Planned, no content → written |
| M12 | `m12-l05` | Fixtures and Fixture Scopes | Planned, no content → written |
| M12 | `m12-l06` | Parameterized Tests | Planned, no content → written |
| M12 | `m12-l07` | Mocking, Mock Objects and Test Doubles | Planned, no content → written |
| M12 | `m12-l11` | monkeypatch and Testing API Requests | Missing → added |
| M12 | `m12-l08` | Testing Exceptions | Planned, no content → written |
| M12 | `m12-l12` | Testing Asynchronous Code | Missing → added |
| M12 | `m12-l09` | Code Coverage and Regression Testing | Planned, no content → written |
| M12 | `m12-l10` | Test-Driven Development | Planned, no content → written |
| M12 | `m12-l13` | Edge Cases and Maintainable Test Suites | Missing → added |

## 7. Remaining items

- The in-browser runner cannot open network connections, start threads/processes or run pytest itself. Lessons therefore show those examples as non-runnable code with their real output, and exercises use fakes (fake clients, fake transports, plain-assert test runners). Learners run real pytest, httpx and threading code locally as part of the projects.
- M1–M3 were reviewed but intentionally not rewritten, to preserve existing quiz history and progress. Their gaps (YAML, SQL, file handling) are covered in Module 4.
- The rendering of every new lesson in the browser was validated through the build and content verifier; a manual visual pass in the browser is still recommended for long tables on small screens.
