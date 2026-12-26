# Stage 20 audit: AI Security & Responsible AI

_Written 26 December 2026. All numbers come from tool runs on that day._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson) | solutions pass; bare starters fail (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 57 | all run locally **and in Pyodide** |
| Snippets for your own computer (`norun`) | 28 (24 Python, 2 SQL, 2 YAML) | Python run with the real packages, SQL run in SQLite, YAML parsed |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage20-final` | 40 questions (all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s20-p1`, `s20-p2`, `s20-final`) | in `content-src/projects-stage20.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage20` is 2.1 MB |
| Engine and Stages 1–19 | `app/`, `index.html`, `tools/`, lessons and bundles | **identical** to the backup from before Stage 20, except `curriculum.yaml` (only additions), `data/curriculum.js` and `README.md` |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s20-m01 Attacks Through Text | 5 | 20.4 | 15 | 30 | 21 + 3 | 5.1 h |
| s20-m02 Data That Must Not Get Out | 7 | 20.0 | 21 | 42 | 21 + 3 | 7.1 h |
| s20-m03 Tools, Walls and Foreign Models | 6 | 22.6 | 18 | 36 | 21 + 3 | 6.1 h |
| s20-m04 Attacked, Unfair, Unexplained | 6 | 20.7 | 18 | 36 | 21 + 3 | 6.3 h |
| s20-m05 Rules and Guardrails | 4 | 24.0 | 12 | 24 | 21 + 3 | 3.9 h |
| **Total** | **28** | range 18.2–26.3 | 84 | 168 | 105 + 15 | ≈ 28 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **141 items, 0 raised or failed**, in Python 3.9 (`.venv`) and 3.11 |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| `check_predicts.py` on all files of the stage | **86 predict items, 0 problems, 0 need a human look** |
| `norun.py` | 24 Python snippets, all return code 0 |
| Regression | Stage 19: 140 items, 0 failed; 19 exam challenges, 0 problems |
| `structure.py stage20` | 0 errors; answer positions 63 / 79 / 89 / 82 |
| `cited_ids.py 20` and a list of all references within the stage | every ID exists, titles compared with the text around them |
| Browser harness | **160 jobs, 0 failed, 0 starters pass** (141 lesson items, 19 exam challenges); a mismatched solution is rejected. Three jobs took 4 to 6 seconds, only because NumPy was being loaded; repeated, they took 1, 18 and 137 ms |
| Page pass, 1024 pixels wide | 57 pages (all of Stage 20, plus the dashboard, Revision Center, Stages 19 and 21 and one Stage 19 lesson), 57 different titles: no raw markup, no overflow, no script errors |
| Page pass, 375 pixels wide | the same 57 pages: none wider than the screen |

After the browser run, one sentence of `s20-m03-l05` was made more precise (CVE number); its checks and the build were run again.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage20/` and aren't shipped. Browser storage was empty before testing and is empty again; both servers were stopped.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| Prompt Injection | m01-l01 to l03 | f1–f5, c1 | p1 |
| Jailbreak Attacks | m01-l04, l05 | f6–f8 | p1, final |
| Data Leakage | m02-l01, l02 | f9, f10 | p1 |
| Sensitive Data Protection | m02-l03, l04 | f11, f12 | final |
| PII Detection & Redaction | m02-l05 to l07 | f13–f16, c2 | p1 |
| Tool Execution Security | m03-l01, l02 | f17–f19 | p1 |
| Sandboxed Execution | m03-l03, l04 | f20, f21 | p1 |
| Model Supply Chain Security | m03-l05, l06 | f22–f24, c3 | final |
| Adversarial Attacks | m04-l01, l02 | f25–f27 | p2 |
| Bias & Fairness | m04-l03, l04 | f28, f29 | p2 |
| Explainability | m04-l05, l06 | f30–f32 | p2 |
| AI Governance | m05-l01, l02 | f33–f36 | final |
| Guardrails & Content Safety | m05-l03, l04 | f37–f40, c4 | final |

## Promises honoured

- **From Stage 3:** `allow_pickle` (`s20-m03-l05`), missing data per group (`s20-m04-l03`), personal data beyond patterns (`s20-m02-l05`), formulas in tables and hardened XML (`s20-m03-l02`), governance and origin of sources (`s20-m03-l06`, `s20-m05-l01`).
- **From Stage 4:** moderation with one threshold per category (`s20-m05-l03`), saliency, why attention isn't a reason, heads and the residual stream (`s20-m04-l06`), bias in embeddings (`s20-m04-l04`).
- **From Stage 5:** hooks (`s20-m04-l06`), pickles, `weights_only`, `trust_remote_code` (`s20-m03-l05`), offsets for redaction (`s20-m02-l05`).
- **From Stage 6:** injected special tokens (`s20-m01-l01`), the EU AI Act (`s20-m05-l01`).
- **From Stage 7:** injection in depth (`s20-m01`), a gateway that sees all prompts (`s20-m02-l05`).
- **From Stages 8 and 9:** rights at each fetch (`s20-m02-l01`, `s20-m03-l01`), keys, sandboxes, supply chains (`s20-m02-l03`, `s20-m03`), real deletion including backups (`s20-m02-l04`).
- **From Stages 11 to 13:** when the law requires supervision (`s20-m05-l01`), deleting stored conversations and what a model has learnt (`s20-m02-l04`), licences (`s20-m03-l06`), models trained on another model's answers (`s20-m04-l02`).
- **From Stages 17 and 18:** automatic security tests (`s20-m01-l03`, `l05`), checking streams (`s20-m05-l04`), records a law asks for (`s20-m05-l02`), storage time and deletion of traces (`s20-m02-l04`).

**New promises:** none in the lessons.

## Facts checked on the web (26 December 2026)

| Fact | Source |
|---|---|
| OWASP list for LLM applications 2026 | [OWASP](https://genai.owasp.org/top-10-for-llm-applications-2026/) |
| Dates of the EU AI Act after the Digital Omnibus | [European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), [timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act) |
| Fines, and the lower amount for small and medium-sized companies | [Article 99](https://artificialintelligenceact.eu/article/99/) |
| A deployer becomes the provider (Article 25) | [Bundesnetzagentur](https://bundesnetzagentur.de/EN/Areas/Digitalisation/AI/17_stakeh_respons/start.html) (search extract) |
| 72 hours for data breaches | [Article 33 GDPR, explained](https://www.thomashelbing.com/en/wissen/dsgvo-hub/einzelthemen/datenschutzverletzung/1.3.15.3-meldung-an-die-aufsichtsbehoerde) (search extract) |
| About 250 documents were enough for a backdoor in an experiment | [Anthropic](https://www.anthropic.com/research/small-samples-poison) (search extract) |
| Defences against injection fall to attackers who adapt | [arXiv 2510.09023](https://arxiv.org/abs/2510.09023) |
| `weights_only=True` is the default since PyTorch 2.6; CVE-2025-32434 before that | [PyTorch](https://docs.pytorch.org/docs/2.6/_sources/notes/serialization.rst.txt), [Red Hat](https://bugzilla.redhat.com/show_bug.cgi?id=2361314) (search extracts) |

## Issues found and fixed

- **Nine wrong references within the stage,** written from memory. A list with the real titles showed them.
- **About 15 wrong expected values** in checks. Each was derived again by hand before it was changed; most were ties and rounding.
- **A rule that depended on how a stream was cut up** (module 5 exam, challenge 3) was rewritten.
- **A demonstration that showed nothing:** in `s20-m04-l06`, a probe's direction had no effect; the difference of averages does (38% against 1%).
- **A notice box with a wrong name** (`:::warning`) would have appeared as plain text.
- **The first Python 3.11 run had checked nothing:** a package was missing, and only the item count showed it. It was repeated properly.

## Not verified / known limits

- **The lessons on law are simplified and aren't legal advice.** The official text on EUR-Lex couldn't be opened; the dates come from the Commission's pages, the articles from artificialintelligenceact.eu.
- **Python 3.14's stricter default for unpacking archives** is announced in Python's documentation; it wasn't tried out with 3.14.
- **Models, attackers and people are simulated,** with rules stated in the lessons. No attack was run against a real model, and there are no working jailbreak texts, on purpose.
- **Walls of a sandbox** (gVisor, microVMs, seccomp) are explained, not set up. The snippets show limits on processes and safe unpacking.
- **`model_signing`** didn't run in the test environment; the lesson signs with `cryptography` instead and only names the package.
- **SQL snippets** ran in SQLite, not in PostgreSQL.
- **Two lessons are longer than planned:** `s20-m05-l01` (26 KB) and `s20-m03-l05` (25 KB).
- Projects are specifications with acceptance criteria, reviewed by a person.
