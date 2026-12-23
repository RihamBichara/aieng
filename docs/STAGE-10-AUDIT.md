# Stage 10 audit: Retrieval-Augmented Generation (RAG)

_Written 23 December 2026. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 66 | all run without errors locally **and in Pyodide** |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage10-final` | 40 questions (8 per module, all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s10-p1`, `s10-p2`, `s10-final`) | in `content-src/projects-stage10.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage10` is 2.0 MB |
| Engine and Stages 1–9 | `app/`, `index.html`, `tools/`, lessons and bundles of Stages 1–9 | **identical** to the backup from before Stage 10. Only `curriculum.yaml` and the generated `data/curriculum.js` changed, by the new `stage10` block |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s10-m01 Documents & Answers | 5 | 22.0 | 15 | 30 | 21 + 3 | 4.8 h |
| s10-m02 Chunks & Storage | 5 | 19.5 | 15 | 30 | 21 + 3 | 4.5 h |
| s10-m03 Questions & Retrieval | 6 | 19.8 | 18 | 36 | 21 + 3 | 5.7 h |
| s10-m04 Advanced Retrieval | 7 | 20.9 | 21 | 42 | 21 + 3 | 6.6 h |
| s10-m05 Evaluation & Optimization | 5 | 20.3 | 15 | 30 | 21 + 3 | 4.8 h |
| **Total** | **28** | range 16.3–22.8 | 84 | 168 | 105 + 15 | ≈ 26.2 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **150 items, 0 raised or failed**; 84 solutions pass, 84 bare starters fail |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| `check_exam.py`, Stage 9 (regression) | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage10` | **89 predict items, 0 problems, 0 need a human look** |
| `check_predicts.py content-src/stage9` (regression) | **90 predict items, 0 problems** |
| `structure.py stage10` | **0 errors**; quiz answer positions 55 / 82 / 95 / 81 |
| Lesson references | every backticked lesson ID and every `lesson=` exists |
| Browser harness, all modules and exams | 169 jobs: 168 passed, 1 failed (see below). After the fix, `s10-m04` was run again: **37/37 pass** |
| Browser exam challenges | **19/19 private solutions pass, 0 starters pass**; a mismatched solution is rejected |
| Page pass | 58 pages opened by script (stage page, topics, lessons, exams, final exam, projects, and Stage 11, which is unwritten): no raw markup, no sideways overflow, no errors. The stage page, one lesson with Run, an exam, the final exam and the projects were also looked at |

After the browser run, one line of prose was added to `s10-m04-l03` and one sentence to `s10-m02-l04`. No code changed. Both
lessons were checked again locally.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage10/` and aren't shipped. Browser storage
was empty before testing and is empty again; all local servers were stopped.

### Library snippets (`norun`)

Python 3.11 virtualenv in a scratch folder: torch 2.16.0, transformers 5.27.1, sentence-transformers 6.3.0, openai 3.76.1,
anthropic 2.25.0, qdrant-client 1.21.0, langchain-text-splitters 1.2.0, langchain-core 1.9.6, networkx 3.6.1, pypdf 7.4.2,
pdfplumber 0.11.11, python-docx 1.2.0, rank-bm25 0.2.2, numpy 2.4.6.

All 19 snippets ran without errors. Those that call OpenAI or Anthropic ran with the **real SDK against a local stand-in server**.
That proves names, parameters and parsing, not the provider's behaviour or the quality of the answers. No paid API was called.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Project |
|---|---|---|---|
| RAG Architecture | m01-l01, l02 | f1–f4 | final |
| Document Ingestion | m01-l03 | f5 | p1 |
| Document Parsing | m01-l04, l05 | f6–f8 | p1 |
| Text Chunking Strategies | m02-l01, l02 | f9–f11 | p1 |
| Overlapping Chunks | m02-l03 | f12, f13 | p1 |
| Embedding Generation | m02-l04 | f14 | p2 |
| Vector Storage | m02-l05 | f15, f16 | p1 |
| Query Transformation | m03-l01, l02 | f17–f19 | p2 |
| Retrieval Strategies | m03-l03 | f20 | p2 |
| Reranking | m03-l04, l05 | f21–f23 | p2 |
| Hybrid Retrieval | m03-l06 | f24 | p2 |
| Contextual Retrieval | m04-l01 | f25 | p2 |
| Parent-Child Retrieval | m04-l02 | f26 | p2 |
| Multi-Query Retrieval | m04-l03 | f27 | p2 |
| Graph RAG | m04-l04, l05 | f28, f29 | p2 (optional) |
| Agentic RAG | m04-l06, l07 | f30–f32 | – |
| RAG Evaluation | m05-l01–l03 | f33–f37 | final |
| Advanced RAG Optimization | m05-l04, l05 | f38–f40 | final |

The four final challenges combine modules: cleaning text while keeping positions, choosing sources within a budget, auditing answers,
and a small assistant.

## Promises honoured (handover Section 7.3)

- **From Stage 5:** sliding windows and offsets (`s10-m02-l03`, `s10-m01-l02`), documents to chunks with a batched map (`s10-m02-l05`),
  length limits (`s10-m02-l04`).
- **From Stage 6:** cross-encoder reranking (`s10-m03-l04`), retrieval instead of long contexts (`s10-m01-l01`, `s10-m03-l03`), cleaning
  collections (`s10-m02-l05`).
- **From Stage 7:** retrieval instead of whole documents (`s10-m01-l04`), batches for preparing data (`s10-m04-l01`).
- **From Stage 8:** hybrid search and sorting the best 50 (`s10-m03-l04`–`l06`), example selection as retrieval (`s10-m03-l03`),
  faithfulness as a judge question (`s10-m05-l02`), remedies for missing information (`s10-m04-l07`, `s10-m05-l05`).
- **From Stage 9:** long documents (`s10-m02-l01`), reranking (`s10-m03-l04`), checking the relevance of a hit (`s10-m04-l07`), several
  formulations (`s10-m04-l03`), does better recall give better answers (`s10-m05-l01`).
- **From Stages 2 and 3:** graphs and eigenvectors (`s10-m04-l04`, `l05`), recursive queries for parents (`s10-m04-l02`), splitting test
  questions by document (`s10-m05-l03`).

New promises made by Stage 10 are listed in `HANDOVER-Stages-11-to-23.md`, Section 7.3.

## Issues found and fixed

- **Found only in the browser:** exercise 2 of `s10-m04-l03` asked for a thread pool. Pyodide can't start threads, so no reader could have
  solved it on the site. It now uses `asyncio.gather`.
- **A check that checked nothing:** the first full run passed file paths to `verify_content.py` and reported "0 items run, 0 failed" for
  all 28 lessons. It was repeated with lesson IDs: 150 items.
- **Wrong expected values** worked out by hand, again the most common mistake. Each was derived again before a check was changed.
- **Prose that didn't match its output** in `s10-m05-l01`, corrected from the real output.
- **A final challenge whose rule wasn't clear:** `locate` couldn't tell spaces apart from positions alone, so its signature changed.
  `clean` agreed with an independent version on 20,000 random cases.

## Not verified / known limits

- Nothing ran against a real provider: no OpenAI, Anthropic or Cohere service.
- Product facts and published figures (contextual retrieval, LazyGraphRAG, Cohere limits) are the providers' own, as of 23 December 2026,
  and will age. Sources are in `STAGE-10-PLAN.md`.
- The formulas used by the Ragas library couldn't be confirmed, so the lessons don't state them as current.
- Models in runnable examples are rules or simulations, and the lessons say so. Their numbers show mechanisms, not the quality of real
  systems.
- Projects are specifications with acceptance criteria, reviewed by a person. None of the three requires agentic search; it's assessed by
  the lessons, the module exam and the final exam.
