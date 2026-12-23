# Stage 10 plan: Retrieval-Augmented Generation (RAG)

_Written 23 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage10`._

## Audience and approach

Riham can already search: BM25 (`s08-m03-l05`), vectors, indexes, databases and fusion (Stage 9). Stage 10 is about everything around the
search: getting documents in, cutting them, asking better questions, sorting the hits, answering with sources, and **proving** that the
answers are right.

Same lesson standard as Stage 9: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and
one flow widget, ≤ 26 KB.

**Browser vs local.** No language model, embedding model or reranker runs in the browser. Runnable code builds the mechanism in plain
Python and NumPy. Where a model would decide, a small rule-based stand-in is used, and the text says so. Library code is `norun`, and is
executed in a scratch environment where possible.

## Versions and facts (checked 23 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Contextual retrieval | 50–100 tokens of context per chunk; top-20 failure rate 5.7% → 3.7% (embeddings), 2.9% (with BM25), 1.9% (with reranking). Measures whether the right chunk is found, not the answer | anthropic.com/news/contextual-retrieval |
| Cohere Rerank | `rerank-v4.0-pro` and `-fast`: 32,768 tokens for query and document together | docs.cohere.com |
| GraphRAG | local, global, DRIFT and basic search; global search is map-reduce over community reports | microsoft.github.io/graphrag |
| LazyGraphRAG | Microsoft reports quality comparable to global search at more than 700 times lower query cost | microsoft.com/research |
| Citations in the Claude API | `char_location` (plain text), `page_location` (PDF), `content_block_location`, `search_result_location` | platform.claude.com |
| Docling | 2.156.0 (2 December 2026) | pypi.org |
| Chunking | results differ between studies; structure-aware cutting is often better than fixed sizes (arXiv 2603.06976), and the embedding model can matter more | arxiv.org |
| CrossEncoder | sigmoid is the default for one output, unless the model's own configuration says otherwise | sbert.net |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s10-m01` Documents & Answers (5) | **RAG Architecture** → l01 parts and limits · l02 answers with sources · **Document Ingestion** → l03 · **Document Parsing** → l04 layout · l05 tables and quality |
| `s10-m02` Chunks & Storage (5) | **Text Chunking Strategies** → l01 sizes and separators · l02 structure and meaning · **Overlapping Chunks** → l03 · **Embedding Generation** → l04 · **Vector Storage** → l05 |
| `s10-m03` Questions & Retrieval (6) | **Query Transformation** → l01 follow-ups and filters · l02 decomposition, step-back, HyDE · **Retrieval Strategies** → l03 · **Reranking** → l04 cross-encoder · l05 language model · **Hybrid Retrieval** → l06 |
| `s10-m04` Advanced Retrieval (7) | **Contextual Retrieval** → l01 · **Parent-Child Retrieval** → l02 · **Multi-Query Retrieval** → l03 · **Graph RAG** → l04 building · l05 searching · **Agentic RAG** → l06 loop · l07 checking and correcting |
| `s10-m05` Evaluation & Optimization (5) | **RAG Evaluation** → l01 retrieval · l02 answers · l03 test sets · **Advanced RAG Optimization** → l04 time and cost · l05 systematic improvement |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage10-final` (40 questions + 4 challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 10 adds |
|---|---|---|
| HTML cleaning, hashes, idempotent pipelines | `s03-m07-l01`–`l03` | sync plans with deletions, versions of a whole pipeline |
| Near-duplicates | `s03-m07-l08`, `s06-m04-l01` | duplicates among hits |
| Sliding windows, offsets | `s05-m04-l07` | overlap, evidence spans, citations |
| PDFs sent to a model | `s07-m03-l08` | layout, tables, quality checks before indexing |
| BM25, packing, just-in-time context | `s08-m03-l05`–`l07` | choice and order of chunks for answers |
| Injection defences | `s08-m04-l03`–`l05` | documents as an untrusted source |
| Judges, paired statistics | `s08-m05-l03`–`l05` | faithfulness, citations, finding the guilty step |
| Prefixes, limits, cache | `s09-m01-l03`, `l05` | which text of a chunk is embedded |
| Thresholds, exact search, nDCG | `s09-m02-l02`, `l04`, `l05` | "I don't know", evidence recall |
| Segments, aliases, rights | `s09-m04-l01`, `l04`, `s09-m05-l02` | chunk records, switching a whole index |
| Rank fusion | `s09-m05-l03`, `l04` | several questions, several kinds of chunks |
| Cross-encoder | `s06-m01-l07` | two stages with a time budget |
| Tool loop | `s07-m03-l04`–`l06` | search as a tool, stopping rules |

Left to later stages: general agents and memory (11); frameworks such as LangChain and LlamaIndex (12); fine-tuning embedding models
and rerankers (13); images and page screenshots as a source (14); evaluation platforms (15); serving models (16); security in depth (20).

## Projects (`content-src/projects-stage10.yaml`)

1. `s10-p1` Documents to Chunks (after `s10-m02`)
2. `s10-p2` A Retrieval Laboratory (after `s10-m04`)
3. `s10-final` A RAG System with an Evaluation Report (after `s10-m05`)
