# Stage 11 audit: AI Agents & Agentic Systems

_Written 23 December 2026. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 26 in 5 modules | written, verified locally and in the browser |
| Exercises | 78 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 156 (6 per lesson) | exactly one correct option each |
| Widgets | 52 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 75 | all run without errors locally **and in Pyodide** |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage11-final` | 40 questions (8 per module, all 26 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s11-p1`, `s11-p2`, `s11-final`) | in `content-src/projects-stage11.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage11` is 1.9 MB |
| Engine and Stages 1–10 | `app/`, `index.html`, `tools/`, lessons and bundles of Stages 1–10 | **identical** to the backup from before Stage 11. Of the existing files, only `curriculum.yaml`, the generated `data/curriculum.js` and `README.md` changed |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s11-m01 Agents & Planning | 5 | 20.7 | 15 | 30 | 21 + 3 | 4.4 h |
| s11-m02 Tools & Execution | 4 | 23.4 | 12 | 24 | 21 + 3 | 3.7 h |
| s11-m03 Memory, State & Workflows | 6 | 21.9 | 18 | 36 | 21 + 3 | 5.3 h |
| s11-m04 Agents, Teams & People | 5 | 22.2 | 15 | 30 | 21 + 3 | 4.4 h |
| s11-m05 Reliable, Measured, Secure | 6 | 22.5 | 18 | 36 | 21 + 3 | 5.5 h |
| **Total** | **26** | range 18.8–25.7 | 78 | 156 | 105 + 15 | ≈ 23.3 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 26 lessons | **153 items, 0 raised or failed**; 78 solutions pass, 78 bare starters fail |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage11` | **84 predict items, 0 problems, 0 need a human look** |
| Stage 10 regression | 150 items, 0 failed; exams 0 problems; 89 predict items, 0 problems |
| `structure.py stage11` | **0 errors**; quiz answer positions 57 / 73 / 87 / 84 |
| Own ID check | 287 lesson IDs in lessons, exams and projects: all exist; no lesson points forward to a later one |
| Browser harness, all modules and exams | **172 jobs (75 examples, 78 exercises, 19 exam challenges), 0 failed, 0 starters pass**, in Python 3.12.1 on `emscripten`; a mismatched solution is rejected |
| Page pass | 53 Stage 11 pages opened by script, plus the unwritten Stage 12: no raw markup, no sideways overflow, no errors. The stage page, one lesson with Run, the final exam, the projects and Stage 12 were also looked at |

After the browser run, prose was added to two "real world" sections (`s11-m02-l01`, `s11-m05-l03`). No code changed. Both lessons were
checked again locally and the site was rebuilt.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage11/` and aren't shipped. Browser storage
was empty before testing and is empty again; the local servers were stopped.

### Library snippets (`norun`)

Python 3.11 virtualenv in a scratch folder: openai 3.76.1, anthropic 2.25.0, mcp 2.4.1, pydantic 2.14.4, httpx2 2.18.1, uvicorn 0.58.0,
jsonschema 4.26.0, numpy 2.4.6. All 3 snippets ran without errors: the Anthropic adapter (`s11-m01-l02`) with the **real SDK against a local
stand-in server**, the MCP server and client (`s11-m02-l02`) against each other in memory, and the separate process (`s11-m02-l04`). No paid API
was called.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| What Are AI Agents? | m01-l01 | f1, f2 | final |
| Agent Architecture | m01-l02, l03 | f3–f5 | p1 |
| Reasoning & Planning | m01-l04, l05 | f6–f8 | final |
| Tool Calling | m02-l01, l02 | f9–f12, c2 | p2 |
| Function Execution | m02-l03, l04 | f13–f16, c1 | p1, final |
| Short-Term & Long-Term Memory | m03-l01, l02 | f17, f18 | p1 (working memory) |
| Agent State Management | m03-l03, l04 | f19–f21, c1 | p1 |
| Workflow Orchestration | m03-l05, l06 | f22–f24, c3 | final |
| Single-Agent Systems | m04-l01 | f25 | p2 |
| Multi-Agent Systems | m04-l02, l03 | f26–f28 | final (optional comparison) |
| Human-in-the-Loop | m04-l04 | f29, f30, c1 | p1, final |
| Reflection & Self-Correction | m04-l05 | f31, f32 | final |
| Planning & Execution Loops | m05-l01 | f33 | final |
| Agent Reliability | m05-l02 | f34, c3 | final |
| Agent Evaluation | m05-l03, l04 | f35–f37, c4 | p2, final |
| Agent Security | m05-l05, l06 | f38–f40, c2 | final |

The four final challenges combine modules: an agent runtime that can stop and continue anywhere, a gateway for foreign tools, a workflow with
parallel steps and compensation, and a release decision from repeated runs.

## Promises honoured (handover Section 7.3)

- **From Stage 3:** transactions for agent state (`s11-m03-l03`, `s11-m05-l02`), traces with `explode` (`s11-m04-l01`), argument schemas
  (`s11-m02-l03`). Text-to-SQL and browsing tools are covered only as short practical rules in `s11-m02-l01`, not as a lesson of their own.
- **From Stage 6:** growing histories and prefix caching (`s11-m01-l03`, `s11-m03-l01`), tests out of reach of coding agents (`s11-m04-l05`),
  rewards for tool use (short, `s11-m05-l03`; in depth in Stage 13).
- **From Stage 7:** agents on top of the tool loop (`s11-m01-l02`), MCP (`s11-m02-l02`), durable execution (`s11-m03-l04`).
- **From Stage 8:** the model chooses the next step (`s11-m01-l01`), long prompts from many sources (`s11-m01-l03`), helpers with their own
  context (`s11-m04-l02`), agent security (`s11-m05-l05`, `l06`).
- **From Stages 9 and 10:** agents with the rights of the user (`s11-m05-l06`), search as one tool among several (`s11-m02-l01`), planning and
  memory beyond the search loop (`s11-m01-l05`, `s11-m03`).

New promises made by Stage 11 are listed in `HANDOVER-Stages-12-to-23.md`, Section 7.3.

## Issues found and fixed

- **Three gaps in the promises** (text-to-SQL, browsing tools, rewards) were found only at the end, because the oldest promises are in an older
  handover. The new handover says where to look.
- **Wrong expected values** worked out by hand, again the most common mistake. Each was derived again before a check was changed.
- **Loose asserts:** two checks accepted alternatives with `or`. They now demand one exact result.
- **Prose that didn't match its output** in `s11-m03-l05` and `s11-m04-l05`, corrected from the real output.
- **An example that couldn't run alone** in `s11-m04-l05`: a list was missing.

## Not verified / known limits

- Nothing ran against a real provider, and no real language model was used. Models in runnable examples are scripts, rules or simulations,
  and the lessons say so. Their numbers show mechanisms, not the quality of real agents.
- The defences are taught with simulated attacks. That proves the logic of the checks, not protection against real attackers.
- Product facts and published figures are as of 23 December 2026, and will age. Sources are in `STAGE-11-PLAN.md`.
- The report that SWE-bench Verified is contaminated was seen only in secondary sources. The remarks on self-correction research and
  Reflexion in `s11-m04-l05` weren't checked on the web.
- Projects are specifications with acceptance criteria, reviewed by a person.
