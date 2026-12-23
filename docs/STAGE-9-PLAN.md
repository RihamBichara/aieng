# Stage 9 plan: Embeddings & Vector Databases

_Written 23 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage9`._

## Audience and approach

Riham already knows the maths (cosine in `s02-m01-l07`), has trained a small sentence encoder (`s04-m05-l03`) and has built BM25
(`s08-m03-l05`). Stage 9 is about **using** embeddings at scale: which model, which score, which index, which database, which filters,
and how to prove that the search finds the right things.

Same lesson standard as Stage 8: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and
one flow widget, ≤ 26 KB.

**Browser vs local.** No embedding model and no database runs in the browser. Runnable code builds the mechanism in NumPy and plain
Python: indexes, quantisers, graphs, segments, planners, fusion. Where text must become a vector, a small hand-made or simulated space
is used, and the text says so. Database code is `norun`; where a local mode exists, it's executed against the real library.

## Versions and facts (checked 23 December 2026)

| Topic | Fact | Source |
|---|---|---|
| OpenAI | `text-embedding-3-small` 1,536 dimensions, `-3-large` 3,072; `dimensions` parameter; max input 8,192 tokens | developers.openai.com |
| Gemini | `gemini-embedding-2`: up to 3,072 dimensions, normalised also when truncated, 8,192 tokens, task written into the text; `gemini-embedding-001`: `task_type` field | ai.google.dev |
| Voyage | `voyage-4` family: 32,000 tokens; 1,024 by default, 256–2,048; vectors of the 4 series are compatible with each other | mongodb.com/docs/voyageai |
| pgvector 1.0 | HNSW `m` 16, `ef_construction` 64, `ef_search` 40; index limits 2,000 (`vector`) and 4,000 (`halfvec`) dimensions; iterative scans on by default for HNSW since 1.0; IVFFlat probes default to √lists | GitHub README |
| Pinecone | eventually consistent; log sequence numbers per namespace; upsert ≤ 1,000 records or 2 MB; `top_k` ≤ 10,000; 40 KB metadata per record | docs.pinecone.io |
| Qdrant | filter-aware graph edges only for payload fields indexed before the graph is built; `full_scan_threshold` 10,000 KB; `ef_construct` derived from `indexing_effort` since 1.21; fusion `rrf` and `dbsf` | qdrant.tech |
| Weaviate | pre-filtering with an allow-list; filter strategies `sweeping`, `acorn`, `pathseer`; hybrid default `relativeScoreFusion`; server default `alpha` 0.75, but clients differ | docs.weaviate.io |
| Milvus 3.0 | consistency levels strong, bounded (default), session, eventually; Lite 3.x supports HNSW and IVF, no roles, no product quantisation | milvus.io |
| Chroma | HNSW with `space` **l2** by default, `ef_construction` 100, `ef_search` 100, `max_neighbors` 16 | docs.trychroma.com |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s09-m01` Embeddings & Embedding Models (5) | **What Are Embeddings?** → l01 · **Dense & Sparse Embeddings** → l02 · **Embedding Models** → l03 pairs, prefixes, limits · l04 choosing · l05 batches, cache, versions |
| `s09-m02` Similarity & Semantic Search (5) | **Similarity Metrics** → l01 when the ranking changes · l02 thresholds · **Cosine Similarity** → l03 centring, hubs · **Semantic Search** → l04 exact search · l05 metrics |
| `s09-m03` Vector Indexes & Nearest Neighbors (7) | **Vector Indexing** → l01 trade-off · l02 IVF · l03 truncation, int8, bits · l04 PQ · **Approximate Nearest Neighbors** → l05 LSH · l06 HNSW · l07 tuning |
| `s09-m04` Vector Databases (7) | _Inside_ (extra) → l01 · **Pinecone** → l02 · **Qdrant** → l03 · **Weaviate** → l04 · **Milvus** → l05 · **Chroma** → l06 · _Choosing_ (extra) → l07 |
| `s09-m05` Metadata Filtering & Hybrid Search (4) | **Metadata Filtering** → l01 strategies · l02 metadata and rights · **Hybrid Search** → l03 rank fusion · l04 score fusion and tuning |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage9-final` (40 questions + 4 challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 9 adds |
|---|---|---|
| Cosine, top-k | `s02-m01-l07` | when measures disagree, hubs, thresholds |
| Word vectors, pooling, contrastive training, anisotropy, recall@k, MRR | `s04-m05-l02`, `l03` | using finished models, prefixes, hard negatives, choice, evaluation with graded relevance |
| Bi-encoder vs cross-encoder | `s06-m01-l07` | first-stage retrieval at scale |
| BM25, inverted index | `s08-m03-l05` | sparse vectors in general, fusion with dense search |
| MinHash LSH for sets | `s03-m07-l08`, `s06-m04-l01` | hyperplane LSH for vectors |
| k-means | Stage 2 | cells of an index, codebooks |
| B-tree indexes, pgvector preview | `s03-m05-l06`, `l08` | approximate indexes, filters, versions |
| Batching, caching | `s03-m07-l02`, `s07-m05-l03` | embedding pipelines and re-embedding |
| Paired statistics | `s08-m05-l05` | comparing two searches |

Left to later stages: chunking, query transformation, reranking and RAG evaluation (10); image and audio embeddings (14); GPU serving
(16); operating databases in the cloud (19); security in depth (20).

## Projects (`content-src/projects-stage9.yaml`)

1. `s09-p1` An Embedding Model Bake-Off (after `s09-m02`)
2. `s09-p2` Your Own Vector Index (after `s09-m03`)
3. `s09-final` A Search Service with Filters and Hybrid Ranking (after `s09-m05`)
