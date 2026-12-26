# AI Engineering Academy

A self-paced, interactive academy for becoming an AI engineer. It shows the full 23-stage roadmap. **Stage 1: Programming Fundamentals**, **Stage 2: Mathematics & ML Foundations**, **Stage 3: Data Engineering & Processing**, **Stage 4: Deep Learning & Neural Networks**, **Stage 5: Deep Learning Frameworks**, **Stage 6: LLM Fundamentals**, **Stage 7: LLM APIs & Model Integration**, **Stage 8: Prompt & Context Engineering**, **Stage 9: Embeddings & Vector Databases**, **Stage 10: Retrieval-Augmented Generation (RAG)**, **Stage 11: AI Agents & Agentic Systems**, **Stage 12: AI Frameworks & Orchestration**, **Stage 13: Model Fine-Tuning & Adaptation**, **Stage 14: Multimodal AI Engineering**, **Stage 15: AI Evaluation & Testing**, **Stage 16: AI Infrastructure & Inference Engineering**, **Stage 17: Backend Engineering for AI**, **Stage 18: MLOps & LLMOps**, **Stage 19: Cloud & DevOps**, **Stage 20: AI Security & Responsible AI**, **Stage 21: AI System Design & Architecture**, **Stage 22: Build Real-World Projects** and **Stage 23: Career Preparation** have full content, so **all 23 stages are complete**. They're open in any order (completion still follows the rules below).

## Open it

Double-click **`index.html`** (or drag it into Chrome, Edge, Firefox or Safari). No installation and no server needed.

- **Runnable code:** every Python example with a **▶ Run** button, and every exercise, runs in your browser using [Pyodide](https://pyodide.org) (real CPython compiled to WebAssembly). Pyodide is downloaded from `cdn.jsdelivr.net` the first time you press Run, so that needs an internet connection. Everything else works offline.
- **If your browser blocks local files** (rare), serve the folder instead:
  `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>. A local server is also the most reliable way to run Stages 2–4, whose bundles are larger and whose examples load NumPy, SciPy, pandas, scikit-learn, matplotlib (and, in Stage 3, pydantic, BeautifulSoup, lxml and fastparquet) into Pyodide (the first Run of a session takes a little longer while those packages download).
- **What can't run in the browser:** real network requests, threads/processes, subprocesses and pytest itself. Lessons show those examples with their real output, and exercises use fakes (fake HTTP clients and transports, plain-assert test runners). You run the real thing locally in the projects.

## How progress works

| What | Rule |
|---|---|
| Lesson complete | Knowledge check passed with **≥ 80%** *and* all practice exercises completed (auto-checked exercises tick themselves when their tests pass) |
| Module complete | All lessons complete *and* the module exam passed (≥ 80%) |
| Stage 1 complete | All 12 modules + the Stage 1 final exam + all 11 projects signed off against their acceptance criteria |
| Stage 2 complete | All 5 modules + the Stage 2 final exam + all 5 projects signed off |
| Stage 3 complete | All 7 modules + the Stage 3 final exam + all 4 projects signed off |
| Stage 4 complete | All 5 modules + the Stage 4 final exam + all 3 projects signed off |
| Stage 5 complete | All 5 modules + the Stage 5 final exam + all 3 projects signed off |
| Stage 6 complete | All 5 modules + the Stage 6 final exam + all 3 projects signed off |
| Stage 7 complete | All 5 modules + the Stage 7 final exam + all 3 projects signed off |
| Stage 8 complete | All 5 modules + the Stage 8 final exam + all 3 projects signed off |
| Stage 9 complete | All 5 modules + the Stage 9 final exam + all 3 projects signed off |
| Stage 10 complete | All 5 modules + the Stage 10 final exam + all 3 projects signed off |
| Stage 11 complete | All 5 modules + the Stage 11 final exam + all 3 projects signed off |
| Stage 12 complete | All 5 modules + the Stage 12 final exam + all 3 projects signed off |
| Stage 13 complete | All 5 modules + the Stage 13 final exam + all 3 projects signed off |
| Stage 14 complete | All 5 modules + the Stage 14 final exam + all 3 projects signed off |
| Stage 15 complete | All 5 modules + the Stage 15 final exam + all 3 projects signed off |
| Stage 16 complete | All 5 modules + the Stage 16 final exam + all 3 projects signed off |
| Stage 17 complete | All 5 modules + the Stage 17 final exam + all 3 projects signed off |
| Stage 18 complete | All 5 modules + the Stage 18 final exam + all 3 projects signed off |
| Stage 19 complete | All 5 modules + the Stage 19 final exam + all 3 projects signed off |
| Stage 20 complete | All 5 modules + the Stage 20 final exam + all 3 projects signed off |
| Stage 21 complete | All 5 modules + the Stage 21 final exam + all 3 projects signed off |
| Stage 22 complete | The 5 required projects signed off (8 more are optional; there are no lessons and no exam) |
| Stage 23 complete | All 5 modules + the Stage 23 final exam + all 3 projects signed off (the work counts, not whether there's a job offer) |
| Unlocking | Every stage with content, and its final exam, is open from the start (`ALL_STAGES_OPEN` in `app/app.js`; set it to `false` for sequential unlocking, where Stage N + 1 opens when Stage N is complete) |

- Quiz attempts, best scores, every incorrect answer, exercise completion, exam results (with weak concepts) and project milestones are **saved automatically** in your browser's local storage. Your exercise code is saved too.
- **Revision Center**: open mistakes grouped by lesson, a "practise my mistakes" quiz that clears them when answered correctly, weak-concept detection, and quick access to completed lessons.
- **All stages open:** you can study any stage with content, and take its final exam, in any order. Completion and the progress counters still follow the rules above. (With `ALL_STAGES_OPEN = false`, *Settings & Backup → Preview locked stages* comes back; it is stored separately as `aiea.preview` and never changes your progress data.)
- **Back up your progress** in *Settings & Backup → Export*. Local storage is per browser: clearing browser data or switching browsers or computers needs an export and import.

## Current content: Level 1 complete

- Learning engine: dashboard, roadmap (all stages with content open), stage, module and lesson pages, interactive widgets (execution stepper, interactive diagrams, slicing playground, predict-the-output), in-browser Python, quizzes with retries and mistake tracking, module exams with weak-concept reports, Revision Center, projects with milestone, acceptance and review tracking, export/import, light and dark themes, mobile layout.
- **All 12 modules of Level 1: 183 lessons.** Every lesson has the 11-part structure (objectives, prerequisites, concept, internal mechanics, visual, code walkthrough, real-world applications, comparison, common mistakes, three exercises from basic to challenge, and a knowledge check), and every module has an exam with auto-checked coding challenges.

  | Module | Lessons |
  |---|---|
  | 1 Python Fundamentals | 16 |
  | 2 Functions & Program Structure | 17 |
  | 3 Object-Oriented Programming | 19 |
  | 4 Advanced Python Concepts (incl. mypy/Pyright, YAML/CSV/XML, JSONL, SQL with sqlite3) | 21 |
  | 5 Concurrency & Asynchronous Python | 16 |
  | 6 Python Environments, Dependencies & Packaging | 10 |
  | 7 Data Structures & Algorithms | 15 |
  | 8 Git & GitHub | 12 |
  | 9 Operating Systems & Linux Fundamentals | 12 |
  | 10 HTTP, Networking & REST APIs | 19 |
  | 11 Clean Code & Software Engineering Practices | 13 |
  | 12 Software Testing with Python | 13 |

- **Stage 1 final exam**: 40 questions across all modules plus 4 integrative challenges.
- **11 cumulative projects**: a CLI task manager, an OO inventory manager, a concurrent API data collector, a reusable package, a data structures toolkit, a GitHub-managed repository, a terminal-only Linux operation project, an external REST API integration, a clean-code refactoring project, a complete pytest suite, and the final production-style application.
- The audit behind this content, with the full concept coverage matrix, is in [`docs/CURRICULUM-AUDIT.md`](docs/CURRICULUM-AUDIT.md).

## Current content: Level 2 complete

- **All 5 modules of Level 2: 73 lessons**, same 11-part structure, teaching each idea as intuition → formula → NumPy code → where it shows up in AI engineering. Everything is implemented from scratch in NumPy and compared with scikit-learn where relevant.

  | Module | Lessons |
  |---|---|
  | 1 Linear Algebra (vectors, dot products, cosine similarity, matrix multiplication, eigenvalues, PCA/SVD) | 15 |
  | 2 Calculus (derivatives, partial derivatives, the Jacobian, gradients, the chain rule, computational graphs) | 12 |
  | 3 Probability & Statistics (distributions, softmax, Bayes, naive Bayes, mean/variance, MLE, intervals, tests, A/B testing) | 16 |
  | 4 Machine Learning Fundamentals (k-NN, k-means, splits, leakage, CV, bias–variance, regularisation, losses, linear/logistic regression, metrics) | 19 |
  | 5 Deep Learning Fundamentals (neurons, backpropagation, gradient descent, optimisers, activations, vanishing gradients, a network from scratch, debugging) | 11 |

- Five module exams and the **Stage 2 final exam** (40 questions + 4 integrative challenges).
- **5 projects**: a linear algebra toolkit for embeddings, a gradient descent visualiser, a statistical evaluation report, ML from scratch vs scikit-learn, and a neural network from scratch for digit recognition.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-2-AUDIT.md`](docs/STAGE-2-AUDIT.md); the plan is in [`docs/STAGE-2-PLAN.md`](docs/STAGE-2-PLAN.md); the handover for Stages 3–23 is [`docs/HANDOVER-Stages-3-to-23.md`](docs/HANDOVER-Stages-3-to-23.md).

## Current content: Level 3 complete

- **All 7 modules of Level 3: 49 lessons**, same 11-part structure, aimed at turning raw, messy data into trustworthy, documented, ML-ready datasets. Everything runs in the browser, including SQLite, Parquet (via fastparquet), HTML parsing and Pydantic validation.

  | Module | Lessons |
  |---|---|
  | 1 NumPy (dtypes and memory, vectorisation, views and copies, group-wise aggregation, missing values and dates, memory-mapping and chunking) | 6 |
  | 2 pandas (Series and DataFrames, selection, I/O, str/dt accessors, groupby, merges, reshaping, time series and performance) | 8 |
  | 3 Data Cleaning & Transformation (missing data, duplicates and text normalisation, outliers, types and units, scaling, encoding, feature engineering, pipelines) | 8 |
  | 4 Exploratory Data Analysis (profiling, univariate and bivariate analysis, matplotlib, EDA for text and LLM datasets) | 5 |
  | 5 SQL & PostgreSQL (modelling, aggregation, joins, CTEs, window functions, indexes and plans, transactions and upserts, PostgreSQL) | 8 |
  | 6 Data Formats (JSON and JSON Schema, JSONL, CSV edge cases and encodings, XML, Parquet and columnar storage) | 5 |
  | 7 Pipelines, Scraping & Dataset Preparation (idempotent pipelines, Python pipelines, BeautifulSoup, responsible scraping, Pydantic, data contracts, leak-free splits, text datasets for LLMs, data cards and versioning) | 9 |

- Seven module exams and the **Stage 3 final exam** (40 questions + 4 integrative challenges).
- **4 projects**: analysing a real dataset with NumPy and pandas, a cleaning and EDA report, an analytics database in SQLite and PostgreSQL, and an end-to-end dataset pipeline with a data card.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-3-AUDIT.md`](docs/STAGE-3-AUDIT.md); the plan is in [`docs/STAGE-3-PLAN.md`](docs/STAGE-3-PLAN.md); the handover for Stages 4–23 is [`docs/HANDOVER-Stages-4-to-23.md`](docs/HANDOVER-Stages-4-to-23.md).

## Current content: Level 4 complete

- **All 5 modules of Level 4: 38 lessons**, same 11-part structure, building modern neural networks from the inside in NumPy: every layer has a hand-written backward pass that is checked against finite differences, and every training demo runs in the browser.

  | Module | Lessons |
  |---|---|
  | 1 Neural Network Foundations (perceptrons, MLPs, modular layers, width and depth, computational graphs, backpropagation, gradient checking, the training loop) | 7 |
  | 2 Training Deep Networks (losses, imbalance and label smoothing, contrastive losses, SGD and momentum, Adam/AdamW, schedules and clipping, dropout and early stopping, batch norm, layer norm and RMSNorm) | 9 |
  | 3 CNNs, RNNs, LSTMs & GRUs (convolution shapes, im2col, conv backward and pooling, ResNets, RNNs, BPTT and vanishing gradients, LSTMs, GRUs, bidirectional and seq2seq models) | 8 |
  | 4 Attention & Transformers (attention, scaled dot-product attention and masks, multi-head and grouped-query attention, causal attention and the KV cache, positional encodings incl. RoPE and ALiBi, the Transformer block, encoder/decoder families, training and sampling a tiny language model) | 8 |
  | 5 Embeddings & Transfer Learning (embedding layers, skip-gram with negative sampling, embedding geometry and sentence embeddings, feature extraction vs fine-tuning, fine-tuning without forgetting, adapters and LoRA) | 6 |

- Five module exams and the **Stage 4 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a neural-network library from scratch, image and sequence models from scratch, and a tiny Transformer language model built and explained.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-4-AUDIT.md`](docs/STAGE-4-AUDIT.md); the plan is in [`docs/STAGE-4-PLAN.md`](docs/STAGE-4-PLAN.md); the handover for Stages 5–23 is [`docs/HANDOVER-Stages-5-to-23.md`](docs/HANDOVER-Stages-5-to-23.md).

## Current content: Level 5 complete

- **All 5 modules of Level 5: 31 lessons**, same 11-part structure, turning the Stage 4 NumPy knowledge into fluency with PyTorch, Keras, Hugging Face and the GPU. Real framework code is shown as reading material (`norun`); every runnable example and exercise re-implements the mechanism behind an API (an autograd engine, `nn.Module`, `DataLoader`, a loss scaler, safetensors, generation, collators, WordPiece, all-reduce, a CUDA grid, tiled matmul) so it runs in the browser.

  | Module | Lessons |
  |---|---|
  | 1 Tensors & Autograd (NumPy to tensors and dtypes, shapes/strides/views/broadcasting, a scalar autograd engine, tensor autograd with broadcasting, no_grad/detach/hooks/custom Functions) | 5 |
  | 2 Modules, Data & Training Loops (nn.Module internals, layers/initialisation/state_dict, Datasets and DataLoaders, padding/bucketing/workers, optimisers and schedulers, the custom training loop, debugging training) | 7 |
  | 3 GPU Training, Checkpointing & Keras (devices and memory budgets, mixed precision and loss scaling, throughput/MFU/torch.compile, full-state checkpoints and safetensors, reproducibility and exact resumption, Keras 3 models, Keras training and tf.data) | 7 |
  | 4 Hugging Face Transformers, Datasets & Tokenizers (the Hub and Auto classes, heads/masks/generation, the Trainer and collators, Datasets, preparing data, the tokenizer pipeline, offsets/labels/long documents) | 7 |
  | 5 Accelerate, Distributed Training & CUDA (Accelerate, DDP/all-reduce/ZeRO/FSDP, threads/blocks/kernels, bandwidth/roofline/tiling, streams/allocator/OOMs/fusion) | 5 |

- Five module exams and the **Stage 5 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a micro-framework and its PyTorch twin, fine-tuning a Hugging Face model on your own data, and the Stage 4 tiny LM ported to PyTorch and trained properly (mixed precision, exact resumption, Accelerate) with a pretrained comparison. These run locally (PyTorch and a GPU are optional but help).
- No new browser packages: everything runnable uses NumPy and the standard library.
- `tools/check_predicts.py` accepts an optional `FRAMEWORK_PYTHON=/path/to/python` (an environment with torch and transformers) to verify framework predict questions; without it they're listed as needing a human look.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-5-AUDIT.md`](docs/STAGE-5-AUDIT.md); the plan is in [`docs/STAGE-5-PLAN.md`](docs/STAGE-5-PLAN.md); the handover for Stages 6–23 is [`docs/HANDOVER-Stages-6-to-23.md`](docs/HANDOVER-Stages-6-to-23.md).

## Current content: Level 6 complete

- **All 5 modules of Level 6: 31 lessons**, same 11-part structure, explaining large language models from the inside. Library code (`transformers`, `tokenizers`, `trl`) is reading material (`norun`); every runnable example and exercise builds the mechanism in NumPy or plain Python (BPE training, GPT-2 and BERT blocks, rotary scaling, scaling-law planning, chat masks, reward models, PPO, DPO, GRPO, parameter and cost calculators).

  | Module | Lessons |
  |---|---|
  | 1 Language Models & Transformer Architectures (what a language model computes, in-context learning and hallucination, the modern block, mixture of experts, encoder and decoder families, GPT, BERT) | 7 |
  | 2 Tokenization & Vocabulary (training BPE, byte-level BPE, WordPiece and Unigram, vocabularies and special tokens, effects on numbers, languages and code) | 5 |
  | 3 Context Windows, Positions & Attention (budgets and costs, long-context tests, RoPE, extending the context, attention variants, induction heads and attention sinks) | 6 |
  | 4 Pretraining & Instruction Tuning (data, scaling laws, from base model to assistant, chat data and masks, measuring the effect) | 5 |
  | 5 RLHF, DPO, Parameters & Model Choice (reward models, policy gradients and PPO, DPO, GRPO and reward hacking, counting parameters, memory and speed, licences, choosing a model) | 8 |

- Five module exams and the **Stage 6 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: your own tokenizer, a model selection report, and a tiny assistant from raw text to DPO. These run locally.
- No new browser packages: everything runnable uses NumPy and the standard library.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-6-AUDIT.md`](docs/STAGE-6-AUDIT.md); the plan is in [`docs/STAGE-6-PLAN.md`](docs/STAGE-6-PLAN.md).

## Current content: Level 7 complete

- **All 5 modules of Level 7: 31 lessons**, same 11-part structure, building software on top of language models. SDK code (`openai`, `anthropic`, `google-genai`, `fastapi`) is reading material (`norun`); every runnable example and exercise uses fake providers in plain Python, so no key, no account and no money is needed.

  | Module | Lessons |
  |---|---|
  | 1 Model Providers & Their APIs (anatomy of a call, OpenAI, Anthropic, Gemini, open-weight servers, one client for all) | 6 |
  | 2 Authentication & Streaming (keys and secrets, proxies and short-lived tokens, server-sent events, assembling a stream, cancellation, just-enough FastAPI) | 6 |
  | 3 Structured Outputs, Tools & Multimodal (JSON Schema, constrained decoding, validation and confidence, tools, the tool loop, approval, images, documents and audio) | 8 |
  | 4 Errors, Retries & Rate Limits (classifying errors, backoff and deadlines, idempotency, how limits work, client-side scheduling) | 5 |
  | 5 Cost, Routing & Fallbacks (token usage, prompt caching, budgets and batches, circuit breakers, routing, a tested gateway) | 6 |

- Five module exams and the **Stage 7 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a streaming chat service, document extraction with checks, and your own LLM gateway. These run locally.
- Model names, prices and limits are dated December 2026. Check the providers' pages before you rely on them.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-7-AUDIT.md`](docs/STAGE-7-AUDIT.md); the plan is in [`docs/STAGE-7-PLAN.md`](docs/STAGE-7-PLAN.md); the handover for Stages 8–23 is [`docs/HANDOVER-Stages-8-to-23.md`](docs/HANDOVER-Stages-8-to-23.md).

## Current content: Level 8 complete

- **All 5 modules of Level 8: 29 lessons**, same 11-part structure, deciding what a model gets to read and proving that the decision was good. No model runs in the browser: you build the engineering around it (renderers, budget planners, search, registries, graders, statistics). Where a model is needed, a small simulated one with stated rules is used.

  | Module | Lessons |
  |---|---|
  | 1 Instructions, Examples & Reasoning (roles and priority, clear instructions, few-shot formats and selection, room to think, votes and chains) | 6 |
  | 2 Structured Prompts & Templates (tags and escaping, output contracts, rendering, composition, tests) | 5 |
  | 3 Managing the Context Window (budgets, long conversations, clearing, compaction, BM25, packing, just-in-time context) | 7 |
  | 4 Prompt Versions & Injection Defense (registry, releases, attack paths, marking and screening, privileges and data flow) | 5 |
  | 5 Context Engineering & Prompt Evaluation (assembly, memory, test sets, graders, statistics, improving without overfitting) | 6 |

- Five module exams and the **Stage 8 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a prompt library with tests, an assistant that doesn't forget, and a prompt release pipeline. These run locally.
- Provider features are dated December 2026. Check the providers' pages before you rely on them.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-8-AUDIT.md`](docs/STAGE-8-AUDIT.md); the plan is in [`docs/STAGE-8-PLAN.md`](docs/STAGE-8-PLAN.md); the handover for Stages 9–23 is [`docs/HANDOVER-Stages-9-to-23.md`](docs/HANDOVER-Stages-9-to-23.md).

## Current content: Level 9 complete

- **All 5 modules of Level 9: 28 lessons**, same 11-part structure, from the first vector to a search service with access rights. No embedding model and no database runs in the browser: you build the mechanisms in NumPy and Python (indexes, compression, graphs, segments, filters, fusion), with simulated vectors where needed. Code for the real libraries is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Embeddings & Embedding Models (what vectors capture, dense and sparse, pairs and prefixes, choosing a model, batches and versions) | 5 |
  | 2 Similarity & Semantic Search (metrics, thresholds, hubs, exact search, evaluation) | 5 |
  | 3 Vector Indexes & Nearest Neighbors (recall against speed, IVF, int8 and bits, product quantisation, LSH, HNSW, tuning) | 7 |
  | 4 Vector Databases (logs and segments, Pinecone, Qdrant, Weaviate, Milvus, Chroma, choosing one including pgvector) | 7 |
  | 5 Metadata Filtering & Hybrid Search (filter strategies, access rights, rank fusion, score fusion) | 4 |

- Five module exams and the **Stage 9 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: an embedding model bake-off, your own vector index, and a search service with filters and hybrid ranking. These run locally.
- Product defaults and limits are dated December 2026. Check the providers' pages before you rely on them.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-9-AUDIT.md`](docs/STAGE-9-AUDIT.md); the plan is in [`docs/STAGE-9-PLAN.md`](docs/STAGE-9-PLAN.md); the handover for Stages 10–23 is [`docs/HANDOVER-Stages-10-to-23.md`](docs/HANDOVER-Stages-10-to-23.md).

## Current content: Level 10 complete

- **All 5 modules of Level 10: 28 lessons**, same 11-part structure, from a folder of documents to answers with checked sources and an evaluation report. No language model, embedding model or reranker runs in the browser: you build the mechanisms in Python and NumPy, with rules or simulations in place of a model where needed. Code for the real libraries is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Documents & Answers (when RAG helps, sources and honest refusals, keeping a collection up to date, page layout, tables) | 5 |
  | 2 Chunks & Storage (sizes, structure and meaning, overlap, what to embed, records and versions) | 5 |
  | 3 Questions & Retrieval (follow-ups, decomposition, choosing hits, cross-encoder and language-model reranking, hybrid retrieval) | 6 |
  | 4 Advanced Retrieval (contextual, parent-child, multi-query, Graph RAG, agentic and corrective RAG) | 7 |
  | 5 Evaluation & Optimization (evidence, faithful answers, test sets, time and cost, controlled improvement) | 5 |

- Five module exams and the **Stage 10 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: documents to chunks, a retrieval laboratory, and a RAG system with an evaluation report. These run locally.
- Product facts and published figures are dated December 2026. Check the providers' pages before you rely on them.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-10-AUDIT.md`](docs/STAGE-10-AUDIT.md); the plan is in [`docs/STAGE-10-PLAN.md`](docs/STAGE-10-PLAN.md); the handover for Stages 11–23 is [`docs/HANDOVER-Stages-11-to-23.md`](docs/HANDOVER-Stages-11-to-23.md).

## Current content: Level 11 complete

- **All 5 modules of Level 11: 26 lessons**, same 11-part structure, from a single tool loop to agents that plan, survive crashes, work with others and with people, and can be measured and defended. No language model runs in the browser: scripts and rules take its place, and the lessons say so. The loop, the state, the scheduler and the permissions around it are real. Code for the real libraries (Anthropic SDK, MCP) is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Agents & Planning (when an agent is worth it, its parts, instructions, ReAct, plans) | 5 |
  | 2 Tools & Execution (toolsets, MCP, the execution pipeline, code and sandboxes) | 4 |
  | 3 Memory, State & Workflows (working and long-term memory, events and reducers, checkpoints, patterns, graphs) | 6 |
  | 4 Agents, Teams & People (improving one agent, lead and helpers, handoffs, approvals, self-correction) | 5 |
  | 5 Reliable, Measured, Secure (long runs, compensation, outcomes and paths, repeated runs, threats, permissions) | 6 |

- Five module exams and the **Stage 11 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: an agent runtime, an MCP server, and a working agent with a safety and reliability report. These run locally.
- Product facts and published figures are dated December 2026. Check the providers' pages before you rely on them.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-11-AUDIT.md`](docs/STAGE-11-AUDIT.md); the plan is in [`docs/STAGE-11-PLAN.md`](docs/STAGE-11-PLAN.md); the handover for Stages 12–23 is [`docs/HANDOVER-Stages-12-to-23.md`](docs/HANDOVER-Stages-12-to-23.md).

## Current content: Level 12 complete

- **All 5 modules of Level 12: 24 lessons**, same 11-part structure, on nine frameworks, orchestration, and choosing. No framework runs in the browser: you rebuild the mechanism behind each one in Python. Code for the real libraries is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 LangChain & LangGraph (runnables, middleware, state and reducers, threads and interrupts, streams and subgraphs) | 5 |
  | 2 LlamaIndex & Haystack (query engines, response modes, events, typed components, branches and loops) | 5 |
  | 3 Semantic Kernel, Pydantic AI & DSPy (plugins and filters, dependencies, checked output, signatures, optimisers) | 5 |
  | 4 CrewAI & AutoGen (crews, flows, teams, runtimes and moving on) | 4 |
  | 5 Orchestration & Choice (schedules, durable engines, gateways and retries, what's really sent, choosing and leaving) | 5 |

- Five module exams and the **Stage 12 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: one application built three ways, a workflow that survives everything, and a framework decision with a proof of exit. These run locally.
- Versions, defaults and measured figures are dated December 2026. Frameworks change quickly, so check yours.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-12-AUDIT.md`](docs/STAGE-12-AUDIT.md); the plan is in [`docs/STAGE-12-PLAN.md`](docs/STAGE-12-PLAN.md); the handover for Stages 13–23 is [`docs/HANDOVER-Stages-13-to-23.md`](docs/HANDOVER-Stages-13-to-23.md).

## Current content: Level 13 complete

- **All 5 modules of Level 13: 25 lessons**, same 11-part structure, on adapting a model and proving that it was worth it. No model is trained in the browser: you rebuild each mechanism in Python. Code for TRL, PEFT and bitsandbytes is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Pretrained Models & Supervised Fine-Tuning (choosing a base, new tokens, one run, recipes, memory and time) | 5 |
  | 2 Parameter-Efficient Methods (the map, LoRA settings, where and how much, four bits, QLoRA) | 5 |
  | 3 PEFT & Dataset Preparation (the library, many adapters, formats, which and how many examples) | 4 |
  | 4 Synthetic Data & Instruction Tuning (generating, filtering, teacher and student, mixtures, tool calls) | 5 |
  | 5 Preference Data, Evaluation & Decision-Making (pairs, DPO, benefit, damage, prompt or RAG or fine-tuning, operation) | 6 |

- Five module exams and the **Stage 13 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a dataset you can defend, one task solved four ways, and a fine-tuned model ready for release. These run locally; a small GPU helps.
- Versions, defaults and provider offers are dated December 2026 (OpenAI closed its self-serve fine-tuning on 15 December 2026).
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-13-AUDIT.md`](docs/STAGE-13-AUDIT.md); the plan is in [`docs/STAGE-13-PLAN.md`](docs/STAGE-13-PLAN.md); the handover for Stages 14–23 is [`docs/HANDOVER-Stages-14-to-23.md`](docs/HANDOVER-Stages-14-to-23.md).

## Current content: Level 14 complete

- **All 5 modules of Level 14: 26 lessons**, same 11-part structure, on pictures, documents, speech, sound and video. No large model runs in the browser: you rebuild each mechanism in Python on small synthetic pictures and tones. Code for the real libraries is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Vision-Language Models & Image Understanding (patches, projectors, resolution, boxes and crops, does it really see?) | 5 |
  | 2 OCR & Document Intelligence (preparing scans, reading lines, vision models on pages, checked fields) | 4 |
  | 3 Speech (spectrograms, Whisper, live transcription, text to sound, a voice in time) | 5 |
  | 4 Audio, Video & Multimodal Embeddings (sounds, speakers, frames, moments, one space, searching with pictures) | 6 |
  | 5 Image Generation, Diffusion & Multimodal RAG (families, ordering and checking, noise, samplers, page search, answers from pages) | 6 |

- Five module exams and the **Stage 14 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a document reader that knows its limits, minutes from a recording, and answers from your pages, pictures and recordings. These run locally.
- Models, prices and shutdown dates are dated December 2026. Several speech and image APIs are being replaced in early 2027, so check yours.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-14-AUDIT.md`](docs/STAGE-14-AUDIT.md); the plan is in [`docs/STAGE-14-PLAN.md`](docs/STAGE-14-PLAN.md); the handover for Stages 15–23 is [`docs/HANDOVER-Stages-15-to-23.md`](docs/HANDOVER-Stages-15-to-23.md).

## Current content: Level 15 complete

- **All 5 modules of Level 15: 25 lessons**, same 11-part structure, on finding out whether an AI system is good enough, and noticing when it stops being so. Models, judges, raters and users are simulated with stated rules, so that everything runs in the browser without keys or costs. Code for the real tools is shown to run on your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Why Evaluate, and Testing the Code (what a demo hides, a plan, tests around a model, tests with real models) | 4 |
  | 2 Judges and Data (building and checking a judge, golden cases, a sample of reality, public benchmarks) | 5 |
  | 3 Judging Answers (comparing, confidence, sources, relevance, hallucinations, a detector in operation) | 6 |
  | 4 RAG, Agents and People (diagnosis, the first wrong step, simulated users, guidelines, many raters) | 5 |
  | 5 Evaluation in Operation (regressions, a suite for every change, offline and online, experiments, judged traces) | 5 |

- Five module exams and the **Stage 15 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: an evaluation you can defend, a hallucination detector with a price, and the evaluation system of a product. These run locally.
- Tools, benchmarks and shutdown dates are dated December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-15-AUDIT.md`](docs/STAGE-15-AUDIT.md); the plan is in [`docs/STAGE-15-PLAN.md`](docs/STAGE-15-PLAN.md); the handover for Stages 16–23 is [`docs/HANDOVER-Stages-16-to-23.md`](docs/HANDOVER-Stages-16-to-23.md).

## Current content: Level 16 complete

- **All 5 modules of Level 16: 28 lessons**, same 11-part structure, on running language models yourself, for many people at once. Schedulers, block managers, quantisers and routers are built in Python and run in the browser; times come from stated cost models. Commands for vLLM, SGLang, Ollama and TensorRT-LLM follow their documentation and need your own computer or a GPU.

  | Module | Lessons |
  |---|---|
  | 1 How an Answer Is Made (life of a request, limits of speed, prefill and decode, cost and reuse of the cache) | 5 |
  | 2 Many Requests at Once (continuous batches, scheduling, blocks, shared pages, speculative decoding) | 6 |
  | 3 Smaller Models (grids, example data, activations and FP8, formats, pruning, distillation) | 6 |
  | 4 Engines and Servers (server and adapters, vLLM, SGLang, Ollama, TensorRT-LLM and choosing) | 6 |
  | 5 Memory, Speed, Scale (memory budget, load tests, capacity, several GPUs, routing and separate phases) | 5 |

- Five module exams and the **Stage 16 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: an engine in miniature, smaller versions of a model compared honestly, and a service with a promise. These run locally or on a rented GPU.
- Engine versions, settings and defaults are dated December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-16-AUDIT.md`](docs/STAGE-16-AUDIT.md); the plan is in [`docs/STAGE-16-PLAN.md`](docs/STAGE-16-PLAN.md); the handover for Stages 17–23 is [`docs/HANDOVER-Stages-17-to-23.md`](docs/HANDOVER-Stages-17-to-23.md).

## Current content: Level 17 complete

- **All 5 modules of Level 17: 28 lessons**, same 11-part structure, on the program around the model: a service with accounts, stored conversations, streams that survive a broken line, jobs, limits and protection. Mechanisms are built in Python and run in the browser, with simulated time; SQL runs on SQLite. Snippets for FastAPI, Flask, PostgreSQL, Redis and others are for your own computer.

  | Module | Lessons |
  |---|---|
  | 1 A Service That Behaves (start and stop, threads and the loop, Flask, interfaces, compatible changes) | 5 |
  | 2 Streams, Waiting, Caches (resumable streams, WebSockets, many tasks at once, overload, caches, Redis) | 6 |
  | 3 Data, Jobs, Messages (tables and migrations, pools, simultaneous changes, jobs, queues and logs, outbox) | 7 |
  | 4 Protecting the Service (sessions and tokens, OpenID Connect, permissions, limits, attacks, unknown addresses and callers) | 6 |
  | 5 The Whole System (one program or many, calls between services, the path of a question, failures and load) | 4 |

- Five module exams and the **Stage 17 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a chat back end that forgets nothing, attacks on your own service, and a complete AI product. These run on your own computer.
- Versions and defaults are dated December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-17-AUDIT.md`](docs/STAGE-17-AUDIT.md); the plan is in [`docs/STAGE-17-PLAN.md`](docs/STAGE-17-PLAN.md); the handover for Stages 18–23 is [`docs/HANDOVER-Stages-18-to-23.md`](docs/HANDOVER-Stages-18-to-23.md).

## Current content: Level 18 complete

- **All 5 modules of Level 18: 28 lessons**, same 11-part structure, on the time after the first experiment: runs that can be repeated, versions of prompts, models and data, traces, costs, drift, and a pipeline that checks and delivers each change. Mechanisms are built in Python and run in the browser, with simulated time. Snippets for MLflow, Weights & Biases, Langfuse, LangSmith, DVC, OpenTelemetry and others are for your own computer; none needs an account.

  | Module | Lessons |
  |---|---|
  | 1 Runs You Can Trust (lifecycle, features, run records, fair comparisons, MLflow) | 6 |
  | 2 Tools for Runs and Traces (Weights & Biases, searches, Langfuse, LangSmith) | 5 |
  | 3 Versions of Everything (prompt contracts, releases, registry, champion and challenger, DVC) | 6 |
  | 4 Seeing What Happens (traces, metrics and alarms, costs, drift, late labels) | 6 |
  | 5 Changes Without Fear (pipelines, delivery, evaluation gates, tests from errors, retraining) | 5 |

- Five module exams and the **Stage 18 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a laboratory notebook that can't lie, a night shift with secret faults, and the way from commit to user and back. These run on your own computer.
- Versions and defaults are dated December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-18-AUDIT.md`](docs/STAGE-18-AUDIT.md); the plan is in [`docs/STAGE-18-PLAN.md`](docs/STAGE-18-PLAN.md); the handover for Stages 19–23 is [`docs/HANDOVER-Stages-19-to-23.md`](docs/HANDOVER-Stages-19-to-23.md).

## Current content: Level 19 complete

- **All 5 modules of Level 19: 28 lessons**, same 11-part structure, on where AI applications run: rented storage and computers, managed services on three clouds, containers, Kubernetes, infrastructure as text, and GPUs, load and failure. Mechanisms are built in Python and run in the browser, with simulated time. Snippets for boto3, Docker, Kubernetes, GitHub Actions and Terraform are for your own computer. No cloud account is needed.

  | Module | Lessons |
  |---|---|
  | 1 Renting Computers and Storage (S3, EC2, spot machines, Lambda, events) | 6 |
  | 2 Managed Services on Three Clouds (ECS and EKS, SageMaker, Google Cloud, Vertex AI, Azure) | 5 |
  | 3 Containers and Kubernetes (images, processes, controllers, scheduler, updates, network) | 6 |
  | 4 Infrastructure as Text (workflows, delivery, previews, plan, state) | 6 |
  | 5 GPUs, Load and Failure (choice and price, interruptible training, scaling, slow starts, regions) | 5 |

- Five module exams and the **Stage 19 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a cluster in a notebook, everything from one repository, and a platform that survives a bad day. These run on your own computer.
- Versions, limits and prices are dated December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-19-AUDIT.md`](docs/STAGE-19-AUDIT.md); the plan is in [`docs/STAGE-19-PLAN.md`](docs/STAGE-19-PLAN.md); the handover for Stages 20–23 is [`docs/HANDOVER-Stages-20-to-23.md`](docs/HANDOVER-Stages-20-to-23.md).

## Current content: Level 20 complete

- **All 5 modules of Level 20: 28 lessons**, same 11-part structure, on protecting AI applications and the people they affect: attacks through text, data that must not get out, tools and foreign models, unfair or unexplained decisions, rules and guardrails. The content is **defensive**: attacks are explained by family, with harmless toy targets, and every lesson is about how to notice and stop them. Mechanisms are built in Python and run in the browser; snippets for Presidio, cryptography, scikit-learn, SHAP and others are for your own computer.

  | Module | Lessons |
  |---|---|
  | 1 Attacks Through Text (hidden instructions, labels, learning attackers, jailbreaks, red teams) | 5 |
  | 2 Data That Must Not Get Out (ways out, memorisation, keys, deletion, finding and replacing personal data, anonymity) | 7 |
  | 3 Tools, Walls and Foreign Models (rights, outputs, sandboxes, pickles, signatures) | 6 |
  | 4 Attacked, Unfair, Unexplained (adversarial examples, poisoning, fairness, explanations) | 6 |
  | 5 Rules and Guardrails (EU AI Act, evidence, categories and thresholds, streams) | 4 |

- Five module exams and the **Stage 20 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: an assistant nobody can turn, a second look at a decision about people, and an application ready for the audit. These run on your own computer.
- Laws, dates and versions are as of December 2026. The lessons on law aren't legal advice.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-20-AUDIT.md`](docs/STAGE-20-AUDIT.md); the plan is in [`docs/STAGE-20-PLAN.md`](docs/STAGE-20-PLAN.md); the handover for Stages 21–23 is [`docs/HANDOVER-Stages-21-to-23.md`](docs/HANDOVER-Stages-21-to-23.md).

## Current content: Level 21 complete

- **All 5 modules of Level 21: 28 lessons**, same 11-part structure, on the questions that come before building: how big does it get, which parts are needed, what breaks first, what does it cost, and why this design and not another one? Each lesson goes from a bad design through its problem to a better one and its trade-offs. Calculators, planners and simulations are built in Python and run in the browser; snippets for SimPy, PostgreSQL with pgvector, Redis, tenacity, SciPy and others are for your own computer.

  | Module | Lessons |
  |---|---|
  | 1 From a Wish to a Design (estimates, bottlenecks, RAG and agent designs) | 6 |
  | 2 Many Models, Many Customers (routing, quotas, tenants, noisy neighbours, caches) | 6 |
  | 3 Data and Work, Spread Out (stores, shards, large runs, workers, failures) | 6 |
  | 4 Cheaper, Faster, Bigger (cost models, time budgets, tails, limits of growth, cells) | 6 |
  | 5 Reliable, and Decided with Reasons (nines, targets, decisions under uncertainty, reviews) | 4 |

- **Designs on paper:** the last exercise of each module is a written design. You assess it yourself with a rubric and compare it with a model answer. All the other exercises are checked automatically.
- Five module exams and the **Stage 21 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: two designs and one decision, a system that you break on purpose, and a platform for a hundred teams. These run on your own computer.
- Prices and loads in the lessons are invented and labelled so. Product facts are as of December 2026.
- The audit with coverage matrix and verification numbers is in [`docs/STAGE-21-AUDIT.md`](docs/STAGE-21-AUDIT.md); the plan is in [`docs/STAGE-21-PLAN.md`](docs/STAGE-21-PLAN.md); the handover for Stages 22–23 is [`docs/HANDOVER-Stages-22-to-23.md`](docs/HANDOVER-Stages-22-to-23.md).

## Current content: Level 22 complete

- **13 real-world projects**, one for each roadmap topic, without lessons or exams. **Required:** Production-Ready RAG System, AI Customer Support Agent, Custom LLM Fine-Tuning Pipeline, AI Model Evaluation Platform, End-to-End Production AI SaaS. The other eight are optional.
- **Suggested order:** RAG system → evaluation platform → support agent → fine-tuning pipeline → SaaS. The evaluation platform then measures the others, and the SaaS can turn one of them into a product.
- Every project has one number that decides about success, five milestones (wish and number, smallest version, one change at a time, break it, show it), acceptance criteria that can be observed, links to the lessons it builds on, and a way to do it **without paid calls or a cloud account**.
- **To change which projects are required,** edit `required: true` in `content-src/projects-stage22.yaml` and rebuild. If a stage marks no project, all of its projects are required.
- The audit is in [`docs/STAGE-22-AUDIT.md`](docs/STAGE-22-AUDIT.md); the plan is in [`docs/STAGE-22-PLAN.md`](docs/STAGE-22-PLAN.md); the handover for Stage 23 is [`docs/HANDOVER-Stage-23.md`](docs/HANDOVER-Stage-23.md).

## Current content: Level 23 complete

- **All 5 modules of Level 23: 25 lessons**, same 11-part structure, on the way from the course into work, for the job market in **Saudi Arabia, in Arabic and English**.

  | Module | Lessons |
  |---|---|
  | 1 Two Minutes to Convince (portfolio, README, resume, advertisements) | 4 |
  | 2 Code While Somebody Watches (thinking aloud, patterns, AI tasks, SQL, reviews) | 5 |
  | 3 Explain It, Design It (foundations, LLM questions, design interviews) | 4 |
  | 4 Systems, Numbers, Stories (diagnosis, estimates, case studies, own failures) | 6 |
  | 5 Out into the World (open source, articles, building in public, search, offers and fraud) | 6 |

- **Practice you assess yourself:** 29 of the 75 exercises are written or spoken, with a rubric and a model answer. The other 46 are checked automatically.
- Five module exams and the **Stage 23 final exam** (40 questions + 4 integrative challenges).
- **3 projects**: a portfolio that a stranger understands, eight mock interviews, and a four-week search. Nothing has to be sent or published to complete them.
- People and companies in the examples are invented. Country facts stand in boxes "In Saudi Arabia" with a date. They're pointers, not legal advice.
- The audit is in [`docs/STAGE-23-AUDIT.md`](docs/STAGE-23-AUDIT.md); the plan is in [`docs/STAGE-23-PLAN.md`](docs/STAGE-23-PLAN.md). **What has to be refreshed, and when,** is in [`docs/MAINTENANCE.md`](docs/MAINTENANCE.md).

## Folder layout

```
index.html              the app
app/                    engine (app.js), widgets, Python runner, styles
data/                   compiled content bundles: generated, don't edit by hand
content-src/            the lesson sources: edit these
  curriculum.yaml       roadmap, modules and lesson lists
  projects.yaml         Stage 1 projects (stage defaults to 1)
  projects-stage2.yaml  Stage 2 projects (projects-stageN.yaml for later stages)
  projects-stage3.yaml  Stage 3 projects
  projects-stage4.yaml  Stage 4 projects
  projects-stage5.yaml  Stage 5 projects
  projects-stage6.yaml  Stage 6 projects
  projects-stage7.yaml  Stage 7 projects
  projects-stage8.yaml  Stage 8 projects
  projects-stage9.yaml  Stage 9 projects
  projects-stage10.yaml Stage 10 projects
  projects-stage11.yaml Stage 11 projects
  projects-stage12.yaml Stage 12 projects
  projects-stage13.yaml Stage 13 projects
  projects-stage14.yaml Stage 14 projects
  projects-stage15.yaml Stage 15 projects
  projects-stage16.yaml Stage 16 projects
  projects-stage17.yaml Stage 17 projects
  projects-stage18.yaml Stage 18 projects
  projects-stage19.yaml Stage 19 projects
  projects-stage20.yaml Stage 20 projects
  projects-stage21.yaml Stage 21 projects
  projects-stage22.yaml Stage 22 projects (required and optional; the stage has no lessons)
  projects-stage23.yaml Stage 23 projects
  stage1/m01/*.md       one file per lesson, plus exam.md (m01 … m12)
  stage1/final-exam.md  the Stage 1 final exam
  stage2/s02-m01/*.md   Stage 2 lessons (s02-m01 … s02-m05), each module with exam.md
  stage2/final-exam.md  the Stage 2 final exam (id stage2-final)
  stage3/s03-m01/*.md   Stage 3 lessons (s03-m01 … s03-m07), each module with exam.md
  stage3/final-exam.md  the Stage 3 final exam (id stage3-final)
  stage4/s04-m01/*.md   Stage 4 lessons (s04-m01 … s04-m05), each module with exam.md
  stage4/final-exam.md  the Stage 4 final exam (id stage4-final)
  stage5/s05-m01/*.md   Stage 5 lessons (s05-m01 … s05-m05), each module with exam.md
  stage5/final-exam.md  the Stage 5 final exam (id stage5-final)
  stage6/s06-m01/*.md   Stage 6 lessons (s06-m01 … s06-m05), each module with exam.md
  stage6/final-exam.md  the Stage 6 final exam (id stage6-final)
  stage7/s07-m01/*.md   Stage 7 lessons (s07-m01 … s07-m05), each module with exam.md
  stage7/final-exam.md  the Stage 7 final exam (id stage7-final)
  stage8/s08-m01/*.md   Stage 8 lessons (s08-m01 … s08-m05), each module with exam.md
  stage8/final-exam.md  the Stage 8 final exam (id stage8-final)
  stage9/s09-m01/*.md   Stage 9 lessons (s09-m01 … s09-m05), each module with exam.md
  stage9/final-exam.md  the Stage 9 final exam (id stage9-final)
  stage10/s10-m01/*.md  Stage 10 lessons (s10-m01 … s10-m05), each module with exam.md
  stage10/final-exam.md the Stage 10 final exam (id stage10-final)
  stage11/s11-m01/*.md  Stage 11 lessons (s11-m01 … s11-m05), each module with exam.md
  stage11/final-exam.md the Stage 11 final exam (id stage11-final)
  stage12/s12-m01/*.md  Stage 12 lessons (s12-m01 … s12-m05), each module with exam.md
  stage12/final-exam.md the Stage 12 final exam (id stage12-final)
  stage13/s13-m01/*.md  Stage 13 lessons (s13-m01 … s13-m05), each module with exam.md
  stage13/final-exam.md the Stage 13 final exam (id stage13-final)
  stage14/s14-m01/*.md  Stage 14 lessons (s14-m01 … s14-m05), each module with exam.md
  stage14/final-exam.md the Stage 14 final exam (id stage14-final)
  stage15/s15-m01/*.md  Stage 15 lessons (s15-m01 … s15-m05), each module with exam.md
  stage15/final-exam.md the Stage 15 final exam (id stage15-final)
  stage16/s16-m01/*.md  Stage 16 lessons (s16-m01 … s16-m05), each module with exam.md
  stage16/final-exam.md the Stage 16 final exam (id stage16-final)
  stage17/s17-m01/*.md  Stage 17 lessons (s17-m01 … s17-m05), each module with exam.md
  stage17/final-exam.md the Stage 17 final exam (id stage17-final)
  stage18/s18-m01/*.md  Stage 18 lessons (s18-m01 … s18-m05), each module with exam.md
  stage18/final-exam.md the Stage 18 final exam (id stage18-final)
  stage19/s19-m01/*.md  Stage 19 lessons (s19-m01 … s19-m05), each module with exam.md
  stage19/final-exam.md the Stage 19 final exam (id stage19-final)
  stage20/s20-m01/*.md  Stage 20 lessons (s20-m01 … s20-m05), each module with exam.md
  stage20/final-exam.md the Stage 20 final exam (id stage20-final)
  stage21/s21-m01/*.md  Stage 21 lessons (s21-m01 … s21-m05), each module with exam.md
  stage21/final-exam.md the Stage 21 final exam (id stage21-final)
  stage23/s23-m01/*.md  Stage 23 lessons (s23-m01 … s23-m05), each module with exam.md
  stage23/final-exam.md the Stage 23 final exam (id stage23-final)
docs/                   audits, plans, coverage matrices, MAINTENANCE.md and the old handovers
tools/build.py          compiles content-src → data (data/curriculum.js, data/stageN/*.js)
tools/verify_content.py runs every code example and checks every exercise (solution passes, bare starter fails)
tools/check_exam.py     checks exam challenges against a private solutions file (never shipped)
tools/check_predicts.py re-runs predict widgets/questions and compares with the marked answer (Stage 2+)
```

## Editing or adding content

Requirements: `pip install markdown pygments pyyaml` to build. To verify everything: also `pydantic httpx` (Stage 1) and `numpy scipy pandas scikit-learn matplotlib sympy` (Stage 2), plus `beautifulsoup4 lxml jsonschema fastparquet` (Stage 3). Pin versions close to Pyodide 0.26.4's (numpy 1.26.4, pandas 2.2.0, pydantic 2.7) so local results match the browser. A virtual environment is recommended:

```bash
python3 -m venv .venv && .venv/bin/pip install markdown pygments pyyaml pydantic httpx numpy scipy pandas scikit-learn matplotlib sympy beautifulsoup4 lxml jsonschema fastparquet
```

```bash
python3 tools/build.py                         # rebuild data/ after editing content-src/
python3 tools/verify_content.py                # run all examples and test all reference solutions
python3 tools/verify_content.py m10-l15        # or just some lessons
python3 tools/verify_content.py s02-m05-l10    # Stage 2 ids are prefixed with the stage
python3 tools/check_exam.py content-src/stage2/s02-m05/exam.md /private/path/s02-m05.py   # SOLS = {"c1": "code", ...}
python3 tools/check_predicts.py content-src/stage2
```

### Lesson source format

A lesson is a Markdown file split by `@@` directives:

```
@@meta
id: m01-l02
title: Variables and Assignment
minutes: 45
covers: "Topic 3"

@@section objectives        (also: prerequisites, concept, mechanics, visual,
...markdown...               code, compare, realworld, mistakes, exercises)

@@widget stepper            (also: flow, slicer, predict; YAML config)
...yaml...
@@endwidget

@@exercise e1 level=basic title="Trace the bindings"      (level: basic | practical | challenge)
...prompt markdown...
@@starter
...starter code...
@@hint
...one hint per @@hint...
@@solution
...markdown with code...
@@check
...python asserts run after the learner's code...

@@quiz q1 type=predict      (mc | predict | debug | scenario | code | input)
...prompt markdown...
@@options
- wrong option
+ correct option
@@explain
...explanation...
@@accept                    (input questions only: one accepted answer per line)
```

Code fences tagged ```` ```python ```` get Run/Edit buttons; add `norun` for fragments that aren't meant to run (or that need the network, threads or processes). Lines starting with `@@` are directives, so never start a line with `@@` outside a code fence (for example in diff output inside a check). In `exam.md` and `final-exam.md`, tag questions and challenges with `lesson=m01-l05` so wrong answers map to lessons to revise. Callouts: `:::tip`, `:::warn`, `:::info`, `:::key`, `:::deep` … `:::`.
