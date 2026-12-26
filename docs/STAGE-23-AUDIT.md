# Stage 23 audit: Career Preparation

_Written 26 December 2026. All numbers come from tool runs on that day. Target job market: Saudi Arabia, materials in Arabic and English (Riham's decision)._

## Summary

| Item | Count | Status |
|---|---|---|
| Modules / lessons | 5 / 25 | all written, all roadmap topics (12) covered with the roadmap's titles |
| Practice exercises | 75: 46 checked automatically, 29 written or spoken with a rubric and a model answer | all solutions pass, no bare starter passes |
| Quiz questions in lessons | 150 | exactly one right answer each; right answer in place 1–4: 25 / 38 / 49 / 38 |
| Module exams | 5, with 21 questions and 3 challenges each | built, solved |
| Final exam `stage23-final` | 40 questions (all 25 lessons), 4 challenges | built, solved |
| Projects | 3: `s23-p1`, `s23-p2`, `s23-final` | all three count for completion |
| Build | `tools/build.py` | **Build OK (0 errors)** |

## Coverage

| Roadmap topic | Lessons |
|---|---|
| Build a Strong GitHub Portfolio | `s23-m01-l01`, `l02` |
| Create an AI Engineering Resume | `s23-m01-l03`, `l04` |
| Master Python & SQL Interviews | `s23-m02-l01` to `l05` |
| Learn ML & LLM Fundamentals | `s23-m03-l01`, `l02` |
| Practice AI System Design | `s23-m03-l03`, `l04` |
| Understand RAG & Agent Architectures | `s23-m04-l01`, `l02` |
| Learn Inference Optimization | `s23-m04-l03`, `l04` |
| Study Production AI Case Studies | `s23-m04-l05`, `l06` |
| Contribute to Open Source | `s23-m05-l01`, `l02` |
| Write Technical Articles | `s23-m05-l03` |
| Build in Public | `s23-m05-l04` |
| Apply for AI Engineer Roles | `s23-m05-l05`, `l06` |

## Verification runs

| Check | Result |
|---|---|
| Examples and exercises, locally | 95 items, 0 failed |
| Exam challenges, locally | 19 (15 + 4), 0 problems |
| Predict widgets and questions | 78, 0 problems |
| Cited lesson IDs | all exist; 0 bad |
| Browser (Pyodide) | 114 jobs (examples, exercises, challenges): **0 failed**, 0 starters pass; a mismatched solution is rejected |
| Page pass, 1024 and 375 pixels | 50 and 48 pages: no overflow, no script errors. The one page with visible HTML (`s23-m01-l02`) shows it on purpose |
| Arabic text | right-to-left blocks, tables and mixed lines looked at in the browser; see the finding below |
| All 23 stages complete (simulated progress) | dashboard: "Everything available is complete. Great work!", 23 × "Complete", no recommendation left over |
| Comparison with the backup, before the CSS change | only `curriculum.yaml`, `data/curriculum.js` and the new files of Stage 23 (and documents) differ; the 87 older projects are identical |
| Regression, Stage 21, locally | 135 items, 0 failed |
| CSS change on older stages | 221 code blocks in 21 lessons from all stages with lessons: same size with and without the rule |
| Private solutions, personal details | not in the shipped files |

The browser's storage was empty before testing and was cleared afterwards. Both local servers were stopped.

## Engine change

One rule in `app/styles.css`: strings in coloured code have `unicode-bidi: isolate`. Before, two Arabic strings next to each other appeared in **reversed** order (`"b", "a"` instead of `"a", "b"`). The editors (plain text fields) and predict widgets can't be repaired this way; `s23-m04-l01` explains the trap, and its predict task puts each string on a line of its own.

## Facts and their sources

Checked by reading the page, unless something else is stated.

| Fact | Source |
|---|---|
| Probation in the contract, at most 180 days (Art. 53), only once with the same employer apart from exceptions (Art. 54); notice at least 30 / 60 days for indefinite contracts with monthly pay (Art. 75) | [HRSD](https://www.hrsd.gov.sa/en/node/5576001) |
| Tamheer: conditions, 3 to 6 months, 3,000 riyals | [HRDF](https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/) |
| Support for professional certificates | [HRDF](https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/) |
| 19911 for questions and complaints | [HRSD](https://www.hrsd.gov.sa/en/contact-us/communicate-ministry) |
| 1,000 repositories, 118 AI policies; 78 / 22 / 51 / 74% | [arXiv 2605.16706](https://arxiv.org/abs/2605.16706) |
| 67 projects, strategies from bans to conditions | [arXiv 2603.26487](https://arxiv.org/abs/2603.26487) |
| Three case studies | [OpenAI, 2 May 2025](https://openai.com/index/expanding-on-sycophancy/); [Anthropic, 17 September 2025](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues); [Anthropic, 13 June 2025](https://www.anthropic.com/engineering/built-multi-agent-research-system) |
| Coding tests with a hidden backdoor | [Kaspersky, 2024](https://kaspersky.com/blog/rat-in-coding-task-on-github/52525) |

**The lessons say openly that these are unconfirmed or secondary:** a quota for software or AI roles (nothing found), quotas for engineering professions (press only), Kollona Amn as the place to report fraud (press only).

## Not verified / known limits

- **No real person has used the interview rubrics or the projects.** Times per task are estimates.
- **No Arabic native editor has read the Arabic passages.** They're short; read them once critically.
- **The case studies are the companies' own accounts.** Nobody outside confirmed them; the lesson says so.
- The well-known case of an airline's chatbot isn't used, because its source couldn't be opened.
- The exact scope of rights under the data protection law was only found in secondary sources; the lesson mentions the law without details.
- Browser regression was run for Stage 23 only. The engine's JavaScript hasn't changed since Stage 22.
- Legal and financial remarks are questions to ask, not advice.
