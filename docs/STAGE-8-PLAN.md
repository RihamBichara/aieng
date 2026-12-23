# Stage 8 plan: Prompt & Context Engineering

_Written 22 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage8`._

## Audience and approach

Riham knows how models read prompts (Stage 6) and how to call them (Stage 7). Stage 8 is about **what to send** and **how to know that
it was good**. Prompt advice ages quickly, so each lesson teaches the lasting mechanism (priority, ambiguity, escaping, budgets,
ranking, data flow, paired statistics) and dates everything that belongs to a specific model.

Same lesson standard as Stage 7: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and
one flow widget, ≤ 26 KB.

**Browser vs local.** No model runs in the browser. Runnable code builds the engineering around the model: linters, renderers, parsers,
budget planners, BM25, registries, taint tracking, graders, statistics. Where a model is needed, a small **simulated** model with stated
rules or error rates is used, and the text says so. Simulations show consequences of assumptions; they aren't evidence about real models.
SDK code is `norun` and is executed with the real SDKs against the local fake server.

## Versions and facts (checked 22 December 2026)

Python 3.11 venv: openai 3.75.0, anthropic 2.25.0, google-genai 3.12.0, tiktoken 0.14.0, Jinja2 3.1.6.

| Topic | OpenAI | Anthropic | Google Gemini |
|---|---|---|---|
| Standing instructions | `developer` message or `instructions` (one turn) | `system` field; `role: "system"` messages inside the conversation on newer models | `system_instruction` |
| Examples | "a handful", diverse, in the developer message | 3–5, in `<example>` tags | "always include few-shot examples", consistent format |
| Long documents | context near the end of the developer message | documents first, question last | context first, question last |
| Amount of thinking | `reasoning.effort` | `effort` (thinking is adaptive) | `thinking_level` |
| Prefilled answers | – | rejected with 400 since the 4.6 models | – |
| Sampling parameters | not on reasoning models | – | ignored by Gemini 4 and recent Flash models |
| Compaction | `context_management=[{"type": "compaction", "compact_threshold": …}]` | `compact_20260112` (beta, default trigger 150,000, minimum 50,000) | – |
| Clearing tool results | – | `clear_tool_uses_20250919` (beta, default trigger 100,000, keeps 3) | – |
| Stored prompt objects | being retired; the documentation advises keeping prompts in code | – | – |

Injection: Anthropic's guide (untrusted text only in tool results, JSON-encoded, least privilege, screening); "Design Patterns for
Securing LLM Agents against Prompt Injections" (arXiv 2506.08837); CaMeL (arXiv 2503.18813).
Sources: developers.openai.com/api/docs, platform.claude.com/docs, ai.google.dev/gemini-api/docs, arxiv.org.

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s08-m01` Instructions, Examples & Reasoning (6) | **System & User Instructions** → l01 roles and priority · l02 clear instructions · **Few-Shot Prompting** → l03 formats · l04 selection and order · **Chain-of-Thought Concepts** → l05 room to think · l06 votes and chains |
| `s08-m02` Structured Prompts & Templates (5) | **Structured Prompting** → l01 tags and escaping · l02 output contracts · **Prompt Templates** → l03 rendering · l04 composition · l05 tests |
| `s08-m03` Managing the Context Window (7) | **Context Window Management** → l01 budget · l02 long conversations · **Context Compression** → l03 clearing and trimming · l04 compaction · **Context Selection & Retrieval** → l05 BM25 · l06 packing · l07 just-in-time |
| `s08-m04` Prompt Versions & Injection Defense (5) | **Prompt Versioning** → l01 registry · l02 releases · **Prompt Injection Defense** → l03 attack paths · l04 marking and screening · l05 privileges and data flow |
| `s08-m05` Context Engineering & Prompt Evaluation (6) | **Context Engineering** → l01 assembly · l02 memory · **Prompt Evaluation** → l03 test sets · l04 graders · l05 statistics · l06 improvement |

Total: 29 lessons, 5 module exams (21 questions + 3 challenges each), `stage8-final` (40 questions + 4 challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 8 adds |
|---|---|---|
| In-context learning, induction | `s06-m01-l02`, `s06-m03-l06` | formats, selection, order, balance |
| Chat templates, special tokens | `s06-m04-l04`, `s06-m02-l04` | the priority of roles, tags inside messages |
| Trailing spaces, tokenisation | `s06-m02-l05`, `s05-m04-l06` | whitespace rules in templates, stop sequences |
| Reasoning models | `s06-m05-l04`, `s07-m01-l01` | when more thinking pays off, votes, chains |
| JSON Schema, repair | `s07-m03-l01`–`l03` | contracts for free text, choosing the format |
| Context budgets, position effects | `s06-m03-l01`, `l02` | planners, protected parts, packing order |
| Prompt caching | `s07-m05-l02` | when compression is worth a lost prefix |
| Tool loop, approval | `s07-m03-l05`, `l06` | just-in-time context, data-flow rules |
| Mode, voting, A/B tests | `s02-m03-l09`, `l14`–`l16` | paired tests for prompts, bootstrap, sample size |
| Judge bias, win rates | `s06-m04-l05` | validating a judge, choosing graders |
| Splits, leakage, overfitting | `s02-m04-l06`–`l08`, `s03-m07-l07` | the same for prompts |

Left to later stages: embeddings and vector search (9), chunking, reranking and RAG evaluation (10), agents (11), prompt frameworks and
optimiser libraries (12), evaluation in depth (15), prompt tracing in production (18), security programmes and red teaming (20).

## Projects (`content-src/projects-stage8.yaml`)

1. `s08-p1` A Prompt Library with Tests (after `s08-m02`)
2. `s08-p2` An Assistant That Doesn't Forget (after `s08-m03`)
3. `s08-final` A Prompt Release Pipeline (after `s08-m05`)
