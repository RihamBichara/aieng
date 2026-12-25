# Stage 17 audit: Backend Engineering for AI

_Written 25 December 2026. Numbers come from tool runs on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 56 | all run locally **and in Pyodide** |
| Library snippets (`norun`) | 28 (one per lesson) | all executed locally: PostgreSQL snippets against a real server, Redis snippets against `fakeredis` |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage17-final` | 40 questions (all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s17-p1`, `s17-p2`, `s17-final`) | in `content-src/projects-stage17.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage17` is 2.2 MB |
| Engine and Stages 1–16 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 17, except `curriculum.yaml`, `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s17-m01 A Service That Behaves | 5 | 20.3 | 15 | 30 | 21 + 3 | 4.8 h |
| s17-m02 Streams, Waiting, Caches | 6 | 21.4 | 18 | 36 | 21 + 3 | 5.9 h |
| s17-m03 Data, Jobs, Messages | 7 | 23.6 | 21 | 42 | 21 + 3 | 6.8 h |
| s17-m04 Protecting the Service | 6 | 22.1 | 18 | 36 | 21 + 3 | 5.8 h |
| s17-m05 The Whole System | 4 | 23.2 | 12 | 24 | 21 + 3 | 3.8 h |
| **Total** | **28** | range 17.5–26.0 | 84 | 168 | 105 + 15 | ≈ 27 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **140 items, 0 raised or failed**, in the project's `.venv` (Python 3.9) and in Python 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| Own check of starters | all 103 (84 + 19) compile and fail |
| `check_predicts.py content-src/stage17` | **84 predict items, 0 problems, 0 need a human look** |
| `norun.py` on all 28 lessons | 28 snippets, all return code 0 |
| Regression | Stage 16: 140 items, 0 failed; 5 module exams, 0 problems |
| `structure.py stage17` | 0 errors; quiz answer positions 58 / 83 / 92 / 80 |
| Own ID check | every cited lesson exists; each title was printed next to the reason for citing it, and all fit |
| Browser harness | **159 jobs, 0 failed, 0 starters pass**: 140 lesson items and 19 exam challenges; a mismatched solution is rejected; none over 3 seconds. The first run found one mistake (below) |
| Page pass | 60 pages opened by script (all lessons, topics, exams, projects, the final exam, the unwritten Stage 18, the dashboard): no raw markup, no sideways overflow, no script errors. The stage page, one lesson (with Run), the final exam and Stage 18 were also looked at |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage17/` and aren't shipped. Browser storage was empty before testing and is empty again; the local servers and the scratch PostgreSQL were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| FastAPI | m01-l01, l02 | f1–f4 | p1, final |
| Flask | m01-l03 | f5 | none |
| REST APIs | m01-l04, l05 | f6–f8, c3 | p1 |
| WebSockets & Streaming | m02-l01, l02 | f9–f12, c2 | p1 (streams) |
| Async Processing | m02-l03, l04 | f13–f15, c2 | p1, final |
| Redis & Caching | m02-l05, l06 | f16, f17, c3 | final (if a number justifies it) |
| PostgreSQL | m03-l01 to l03 | f18–f21, c4 | p1 |
| Background Jobs | m03-l04, l05 | f22–f24, c1 | p1, final |
| Message Queues | m03-l06, l07 | f25–f27, c1 | p1 (outbox) |
| Authentication & Authorization | m04-l01 to l03 | f28–f31, c3 | p2, final |
| Rate Limiting | m04-l04 | f32, c2 (budget) | p2, final |
| API Security | m04-l05, l06 | f33, f34, c1 | p2 |
| Microservices Basics | m05-l01, l02 | f35, f36 | final |
| AI Application Architecture | m05-l03, l04 | f37–f40, c4 | final |

## Promises honoured

- **From Stage 3:** an endpoint around a fitted pipeline (`s17-m01-l01`), tables for AI products and an index for conversations (`s17-m03-l01`), usage without lost updates (`s17-m03-l03`), connection pools (`s17-m03-l02`), Pydantic at the entrance (`s17-m01-l03`, `s17-m04-l05`).
- **From Stage 7:** databases, jobs, deployment and growth, as announced in the just-enough lesson (`s17-m03`, `s17-m05-l04`).
- **From Stage 12:** middleware and dependencies (`s17-m01-l01`), queues between services (`s17-m03-l06`).
- **From Stage 16:** the web service around a model server (`s17-m05-l03`, `s17-m05-l04`).

**New promises** to later stages: security tests in depth (`s17-m04-l05`) and checking inputs and outputs of a model (`s17-m05-l03`) → Stage 20.

## Issues found and fixed

- **A solution that only worked locally:** in `s17-m03-l04`, exercise 3 cancelled a task without waiting for it. Python 3.9 and 3.11 hid this; the browser's Python 3.12 didn't. The solution now waits, and all checks that count remaining tasks give cancelled ones a moment to end.
- **Expected values** in several checks were wrong. Each was derived again by hand before it was changed.
- **Loose checks** (`a or b`) in three places could have accepted wrong answers and were made exact.
- **A demo of an SQL injection** that didn't actually leak anything got an input that does.
- **Two lessons over the size limit** were shortened by removing features from an exercise.

## Not verified / known limits

- **RabbitMQ and Kafka weren't run.** Their settings follow the official documentation as read on 25 December 2026.
- **PostgreSQL was version 16,** the one available without an installation; the current versions are 19 and 18.7. **Redis** was imitated by `fakeredis`, including Lua scripts.
- **No real sign-in provider, model provider or load** was used. Times come from simulated clocks or from short local runs.
- **Flask** isn't required by a project, only by exercises and exams.
- The security lessons are defensive and show attacks only on code in the lesson. They don't replace a review by a specialist.
- Projects are specifications with acceptance criteria, reviewed by a person.
