# Stage 21 plan: AI System Design & Architecture

_Written 26 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage21`._

## Audience and approach

Riham has built every part of an AI application (Stages 7 to 20). Stage 21 asks the questions that come before building: how big does it get, which parts are needed, what breaks first, what does it cost, and why this design and not another one?

Every lesson follows the pattern for principles: **bad design → problem → better design → trade-offs → a realistic scenario**. Numbers decide, not taste: each design is backed by a small calculator or simulation.

Same lesson standard as Stage 20: 10 sections + quiz, 2 runnable examples, 3 exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB (aim: 20).

**Written design exercises.** The last lesson of each module ends with a design on paper, assessed by the learner with a rubric (`kind=rubric`, foreseen in the handover), with a model answer. All other 79 exercises are checked automatically.

**Browser vs local.** Exercises are calculators, planners and small simulations in plain Python with stated rules. One `norun` block per lesson shows a real library (SimPy, PostgreSQL with pgvector, Redis, tenacity, SciPy and others), run in a scratch environment (Python 3.11).

**Prices** in lessons are invented round numbers and say so, except where a source is given.

## Facts (checked 26 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Prompt cache, Anthropic | writing 1.25 × (5 minutes) or 2 × (1 hour) the input price, reading 0.1 ×; batch 50% off | platform.claude.com (search extract) |
| pgvector | filters are applied after the index scan; iterative scans since 0.8.0 (`hnsw.iterative_scan`), at most 20,000 tuples by default | postgresql.org |
| Shuffle sharding | each customer gets a combination of workers, from AWS Route 53 | Amazon Builders' Library |
| Static stability | enough capacity in place before a zone fails, instead of starting it afterwards | Amazon Builders' Library, AWS Well-Architected REL11-BP05 |
| Metastable failures | overload that sustains itself after the trigger has gone; 22 cases from 11 organisations; at least 4 of 15 large AWS outages | HotOS 2021, OSDI 2022 |
| Tokens of agents | about 4 × (agent) and 15 × (several agents) as many as a chat, by Anthropic's own data | anthropic.com (secondary extracts) |
| Availability of providers | 99.9% is contractual only for certain offers (OpenAI, enterprise); status pages show values between 99% and 99.9% for some 90-day periods | openai.com, status pages (search extracts) |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s21-m01` From a Wish to a Design (6) | **Designing Scalable AI Applications** → l01 requirements and estimates · l02 the bottleneck · **RAG System Design** → l03 blocks and sizes · l04 freshness, rebuilds, rights · **Agent System Design** → l05 shape and budget · l06 a platform for long runs |
| `s21-m02` Many Models, Many Customers (6) | **Model Routing Architecture** → l01 catalogue and policy · l02 distributing load over quotas · **Multi-Tenant AI Systems** → l03 shared or separate · l04 noisy neighbours · **Caching Strategies** → l05 layers and sizes · l06 semantic cache |
| `s21-m03` Data and Work, Spread Out (6) | **Database & Vector Storage Design** → l01 which store · l02 cutting data into pieces · **Distributed Task Processing** → l03 a large job in time · l04 workers that come and go · **Fault Tolerance & Retries** → l05 how far a failure reaches · l06 failures that feed themselves |
| `s21-m04` Cheaper, Faster, Bigger (6) | **Cost Optimization** → l01 a cost model · l02 choosing measures · **Latency Optimization** → l03 a time budget · l04 the slowest one in a hundred · **Horizontal Scaling** → l05 what limits growth · l06 cells |
| `s21-m05` Reliable, and Decided with Reasons (4) | **Reliability & Availability** → l01 counting nines · l02 targets that guide work · **AI Tradeoff Analysis** → l03 deciding when unsure · l04 a design review |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage21-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 21 adds |
|---|---|---|
| Little's law, capacity, price per token | `s16-m05-l03`, `s17-m05-l04` | estimates with ranges, the bottleneck across all parts, growth × 100 |
| Path of a question | `s17-m05-l03` | what changes with a hundred times the load |
| RAG parts, caches, critical path | Stage 10, `s10-m05-l04` | sizing the whole, freshness as a budget, rebuilding an index while running |
| Agents, limits, checkpoints | Stage 11, `s12-m05-l02` | choosing the shape from numbers, running thousands of sessions |
| Routing, breakers, gateway | `s07-m05-l04` to `l06`, `s12-m05-l03` | catalogue and policy as data, spreading load over quotas and regions |
| Tenants, limits, rights | `s09-m05-l02`, `s17-m04-l03`, `l04` | three degrees of separation, fair shares, shuffle sharding |
| Cache-aside, prompt cache, semantic cache | `s17-m02-l05`, `s07-m05-l02`, `s10-m05-l04` | hit rate from popularity and size, layers together, when a semantic cache harms |
| Shards, pgvector, choosing a database | `s09-m04` | several stores with one truth, resharding, scatter and gather |
| Jobs, leases, outbox | `s17-m03-l04` to `l07` | planning a large run, stragglers, re-balancing with fencing |
| Retries, budgets, degradation | `s07-m04-l02`, `s17-m05-l02`, `l04` | failure analysis, radius of a failure, metastable states |
| Costs and attribution | `s18-m04-l03`, `l04` | a model of costs before building, choosing measures under a quality limit |
| Hedging, streams | `s17-m02-l03` | percentiles along a path, fan-out, order of work |
| Autoscaling, regions | `s19-m05-l03`, `l05` | contention and coherence, cells, availability of combinations |
| Error budgets, burn rate | `s17-m05-l04`, `s18-m04-l02` | targets for quality, a policy with consequences |

## Promises to honour

- `s02-m01-l07`: a semantic cache returns a stored answer when a new prompt is similar enough → `s21-m02-l06`.
- `s17-m05-l03`: what changes with a hundred times the load → `s21-m01-l02`.
- Plans of Stages 17 to 20: designing whole platforms → `s21-m01-l06`, `s21-m05-l04`, projects.
- Stage 5's formulas for memory and Stage 4's for parameters and the KV cache → estimates in `s21-m01-l01`, `s21-m04-l02`.

## Projects (`content-src/projects-stage21.yaml`)

1. `s21-p1` Two Designs, One Decision (after `s21-m02`)
2. `s21-p2` Break It on Paper, Then for Real (after `s21-m04`)
3. `s21-final` The Platform for a Hundred Teams (after `s21-m05`)
