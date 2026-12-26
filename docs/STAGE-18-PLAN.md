# Stage 18 plan: MLOps & LLMOps

_Written 25 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage18`._

## Audience and approach

Riham can train and fine-tune models, build and evaluate AI applications, and run the service around them (Stages 13, 15, 16, 17). Stage 18 is about **time**: what happens between the first experiment and the day a model is switched off, and how changes reach users without fear.

Same lesson standard as Stage 17: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** Exercises rebuild the mechanism in plain Python (run store, signature check, successive halving, trace exporter, prompt cache, registry, content-addressed store, pipeline lock, tail sampler, burn-rate alert, budget, drift score, label join, job graph, gate). No threads, sockets or processes; time is simulated with a stated clock. Real libraries are in `norun` blocks and are executed locally: MLflow with a local SQLite file, W&B offline, Langfuse and LangSmith with in-memory transports, DVC in a scratch repository, OpenTelemetry in memory, prometheus-client. No account is used and nothing is sent anywhere.

## Facts (checked 25 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Versions used | MLflow 3.19.0, wandb 0.32.0, langfuse 5.3.0, langsmith 0.18.3, DVC 3.68.0, prometheus-client 0.27.0, OpenTelemetry SDK 1.46.2 | installed |
| MLflow | a logged parameter can't be changed; a run that ends with an exception is `FAILED`; registering an identical prompt text creates a new version; default store is a local SQLite file | executed |
| MLflow signatures | column order is repaired, extra columns are ignored; missing columns, text and **whole numbers for `double`** are rejected | executed |
| MLflow stages | deprecated since 2.9 in favour of aliases; the call still works in 3.19 | executed |
| W&B | changing a config value raises `ConfigError`; steps must not go back; offline runs are uploaded with `wandb sync` | executed, docs.wandb.ai |
| Langfuse | server v4: web, worker, PostgreSQL, ClickHouse, Redis, object storage; core under MIT licence, some add-ons need a licence key; `get_prompt` has a cache and a `fallback` | langfuse.com, executed |
| LangSmith | base traces are kept 14 days, extended ones 180 days for the cloud since 14 September 2026 (400 before); feedback upgrades a trace; `LANGSMITH_TRACING_SAMPLING_RATE` | docs.langchain.com |
| DVC | taken over by lakeFS in November 2025, still open source; cache `files/md5/xx/…`; `repro` uses `dvc.lock` and a run cache | lakefs.io, dvc.org, executed |
| OpenTelemetry for AI | conventions still "Development", now in a repository of their own; `gen_ai.provider.name` replaced `gen_ai.system` | opentelemetry.io |
| GitHub Actions | a full commit hash is the only immutable way to name an action; avoid `pull_request_target` with foreign code; OIDC needs `id-token: write` | docs.github.com |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s18-m01` Runs You Can Trust (6) | **Lifecycle** → l01 idea to retirement · l02 same numbers in training and use · **Experiment Tracking** → l03 what a run records · l04 comparing runs · **MLflow** → l05 tracking · l06 packing models |
| `s18-m02` Tools for Runs and Traces (5) | **Weights & Biases** → l01 live curves, offline · l02 searching, stopping early · **Langfuse** → l03 traces · l04 prompts and scores · **LangSmith** → l05 trees, datasets, experiments |
| `s18-m03` Versions of Everything (6) | **Prompt Versioning** → l01 contracts · l02 one release · **Model Versioning** → l03 registry · l04 champion and challenger · **Data Versioning (DVC)** → l05 files · l06 pipelines |
| `s18-m04` Seeing What Happens (6) | **Tracing & Observability** → l01 traces across programs · l02 metrics and alarms · **Cost Monitoring** → l03 attribution · l04 anomalies, forecast · **Model Monitoring** → l05 drift · l06 late labels |
| `s18-m05` Changes Without Fear (5) | **CI/CD** → l01 checks · l02 delivery · **Automated Evaluation Pipelines** → l03 the gate · l04 from errors to tests · l05 retraining |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage18-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 18 adds |
|---|---|---|
| Prompt versions, labels, canary | `s08-m04-l01`, `l02` | contracts with the code, one lock for all parts, reading prompts from a server |
| Dataset hashes, version numbers | `s03-m07-l09` | storage by content, pipelines that skip what's unchanged |
| Run records | `s13-m01-l03` | a store for many runs, queries, comparison |
| Chance between seeds, best of many | `s13-m05-l03` | the noise floor of a project, fair tables of runs |
| Successive halving | `s13-m01-l01` | asynchronous stopping rules in a sweep |
| Register with lineage, CUSUM | `s13-m05-l06`, `s15-m05-l05` | promotion as a transaction, drift of inputs, late labels |
| Spans, choosing traces by hash | `s15-m05-l05` | context across programs, deciding after the end of a trace |
| Flips, sequential tests, memory for answers | `s15-m05-l01`, `l02` | the pipeline around them: jobs, evidence, decisions |
| Costs of a call, budgets | `s07-m05-l01`, `l03` | attribution, unusual days, forecast |
| Error budgets, rollouts | `s17-m05-l04` | burn-rate alarms, promoting one artifact |
| Schedules, backfills | `s12-m05-l01` | features as of a point in time, retraining |

Left to later stages: Kubernetes, infrastructure as code, cloud services and automatic scaling (19); secrets management, supply chain attacks and law in depth (20); designing whole platforms (21).

## Promises to honour

Orchestrators, feature pipelines, stores, skew, drift of features (`s03-m03-l05`, `l08`, `s03-m06-l05`, `s03-m07-l01`, `l06`); usage queries and dashboards (`s03-m05-l02`, `l04`, `l05`); structured logs (`s03-m06-l02`); `report_to` and curves (`s05-m04-l03`, `s05-m02-l06`); model registries and pinned versions (`s05-m03-l04`, `l05`); stale caches (`s05-m04-l04`); traces without keys (`s07-m02-l01`, `s07-m03-l05`); traces in operation (`s11-m01-l02`); repetitions as a value to monitor (`s12-m03-l03`); run records, registries, retraining (`s13-m01-l03`, `s13-m05-l06`); dashboards for an engine (`s16-m05-l03`); prompt versions, containers and pipelines (`s17-m05-l03`, `l04`).

## Projects (`content-src/projects-stage18.yaml`)

1. `s18-p1` A Laboratory Notebook That Can't Lie (after `s18-m03`)
2. `s18-p2` The Night Shift (after `s18-m04`)
3. `s18-final` From Commit to User, and Back (after `s18-m05`)
