# Stage 9 audit: Embeddings & Vector Databases

_Written 23 December 2026. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 28 in 5 modules | written, verified locally and in the browser |
| Exercises | 84 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 168 (6 per lesson) | exactly one correct option each |
| Widgets | 56 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 64 | all run without errors locally **and in Pyodide** |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage9-final` | 40 questions (8 per module, all 28 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s09-p1`, `s09-p2`, `s09-final`) | in `content-src/projects-stage9.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage9` is 2.1 MB |
| Engine and Stages 1–8 | `app/`, `index.html`, `tools/`, `content-src/stage1…8`, `data/stage1…8` | **identical** to the backup from before Stage 9 |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s09-m01 Embeddings & Embedding Models | 5 | 20.6 | 15 | 30 | 21 + 3 | 4.4 h |
| s09-m02 Similarity & Semantic Search | 5 | 19.7 | 15 | 30 | 21 + 3 | 4.5 h |
| s09-m03 Vector Indexes & Nearest Neighbors | 7 | 20.1 | 21 | 42 | 21 + 3 | 6.7 h |
| s09-m04 Vector Databases | 7 | 22.2 | 21 | 42 | 21 + 3 | 6.7 h |
| s09-m05 Metadata Filtering & Hybrid Search | 4 | 21.0 | 12 | 24 | 21 + 3 | 4.0 h |
| **Total** | **28** | range 18.6–24.3 | 84 | 168 | 105 + 15 | ≈ 26.3 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 28 lessons | **0 raised or failed**; 84 solutions pass, 84 bare starters fail |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges) |
| `check_exam.py`, Stage 8 (regression) | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage9` | **90 predict items, 0 problems, 0 need a human look** |
| `check_predicts.py content-src/stage8` (regression) | **88 predict items, 0 problems** |
| `structure.py stage9` | **0 errors**; quiz answer positions 66 / 80 / 77 / 90 |
| Browser harness (`s09-m01` … `s09-m05`) | **148/148 pass, 0 bare starters pass** (one check fixed, see below, then `s09-m01` was run again) |
| Browser exam challenges | **19/19 private solutions pass, 0 starters pass**; all 6 mismatched solutions are rejected |
| Page pass | stage page, 28 lessons, 5 exams, final exam and projects opened by script: no raw markup, no sideways overflow, no errors. Stage page, two lessons (one with Run), an exam, the final exam and the projects were also looked at |

After the full runs, one check in `s09-m01-l01` was changed and one `norun` section was added to `s09-m01-l03`. Both lessons were
checked again locally, and all of `s09-m01` again in the browser.

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage9/` and aren't shipped. Browser storage was
empty before testing and is empty again; all local servers were stopped.

### Library snippets (`norun`)

Python 3.11 virtualenv in a scratch folder: sentence-transformers 6.3.0, transformers 5.27.1, torch 2.16.0, openai 3.76.1,
faiss-cpu 1.16.1, qdrant-client 1.21.0, pymilvus 3.0.7, milvus-lite 3.2.2, chromadb 1.5.9, pinecone 11.1.0, weaviate-client 4.25.1.

| Snippets | How they were checked |
|---|---|
| Transformers pooling (`m01-l03`) | **run**: equal to `sentence-transformers` within 3·10⁻⁷; without the mask, it differs by up to 0.15 |
| FAISS (`m03-l02`, `l04`, `l06`), Qdrant in local mode (`m04-l03`, `m05-l03`), Milvus Lite (`m04-l05`), Chroma (`m04-l06`) | **run** with the real library |
| OpenAI (`m01-l05`), Pinecone (`m04-l02`) | real SDK against a **local stand-in server**: names, parameters and parsing, not the provider's behaviour |
| Weaviate (`m04-l04`, `m05-l04`) | **only** signatures and configuration objects of the real client. No server was available |
| pgvector (`m04-l07`) | **not run**: no Postgres on this computer. Written from the pgvector README |

No paid API was called.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Module-exam challenges | Project |
|---|---|---|---|---|
| What Are Embeddings? | m01-l01 | f1 | – | p1 |
| Dense & Sparse Embeddings | m01-l02 | f2, f3 | m01 c1 | p1 |
| Embedding Models | m01-l03–l05 | f4–f8, **c1** | m01 c2, c3 | p1 |
| Similarity Metrics | m02-l01, l02 | f9–f11 | m02 c1 | p1 |
| Cosine Similarity | m02-l03 | f12 | – | p1 |
| Semantic Search | m02-l04, l05 | f13–f16 | m02 c2, c3 | p1 |
| Vector Indexing | m03-l01–l04 | f17–f20 | m03 c1, c2 | p2 |
| Approximate Nearest Neighbors | m03-l05–l07 | f21–f24, **c2** | m03 c3 | p2 |
| Vector Databases (Pinecone, Qdrant, Weaviate, Milvus, Chroma) | m04-l01–l07 | f25–f32, **c3** | m04 c1–c3 | final |
| Metadata Filtering | m05-l01, l02 | f33–f36 | m05 c1, c2 | final |
| Hybrid Search | m05-l03, l04 | f37–f40, **c4** | m05 c3 | final |

## Promises honoured (handover Section 7.3)

- **Masked mean pooling from `hidden_states`:** `s09-m01-l03`.
- **First-stage retrieval with bi-encoders:** `s09-m01-l03`, `s09-m02-l04`.
- **BM25's weakness with synonyms:** `s09-m05-l03`, together with the opposite weakness of embeddings.
- **Few-shot examples by similarity:** `s09-m01-l01`, `s09-m02-l04`.
- **Batches for preparing data:** `s09-m01-l05`.
- **From Stage 3:** B-tree against vector index (`s09-m03-l01`), semantic duplicates against MinHash (`s09-m01-l01`, `s09-m03-l05`),
  pgvector (`s09-m04-l07`).

New promises made by Stage 9 are listed in `HANDOVER-Stages-10-to-23.md`, Section 7.3.

## Issues found and fixed

- **Found only in the browser:** a check in `s09-m01-l01` used `np.bincount` on 64-bit integers. It fails in Pyodide, where NumPy is
  32-bit, although the reader's solution is right.
- **Wrong expected values** worked out by hand, again the most common mistake. They were derived again before a check was changed.
- **Prose that didn't match its output** in a few demos (int8 memory, share of answers found). Corrected from the real output.
- **Slow demos** in module 3 were made smaller; every block now takes about a second or less locally.

## Not verified / known limits

- Weaviate and pgvector code hasn't run against a server, and Pinecone and OpenAI not against the real service (see the table above).
- Product facts (defaults, limits, consistency) come from the providers' documentation of 23 December 2026 and will age. The list with
  sources is in `STAGE-9-PLAN.md`.
- The vectors in the runnable examples are simulated or made by hand, and the lessons say so. Their numbers show mechanisms, not the
  quality of real models.
- Projects are specifications with acceptance criteria, reviewed by a person.
