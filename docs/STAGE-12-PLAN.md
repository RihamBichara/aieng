# Stage 12 plan: AI Frameworks & Orchestration

_Written 23 December 2026, after the lessons (it records the decisions; there was no plan file while the first modules were written). Source of truth for structure: `content-src/curriculum.yaml` → `stage12`._

## Audience and approach

Riham has built every mechanism already: templates, repair loops, retrieval, reducers, checkpoints, graphs, handoffs. Stage 12 shows how frameworks **package** these, what they do unasked, and how to choose one and leave it again.

Same lesson standard as Stage 11: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** No framework runs in Pyodide. Runnable examples and **all exercises rebuild the mechanism** in plain Python. Library code is `norun`, and was executed locally with fake models or a local stand-in server. No paid API is called.

## Versions used for the library code (23 December 2026)

| Package | Version | Package | Version |
|---|---|---|---|
| langchain / langchain-core | 1.7.1 / 1.9.6 | crewai | 1.15.54 |
| langgraph | 1.3.6 | autogen (AgentChat, Core) | 0.7.5 |
| llama-index-core / -workflows | 0.14.26 / 2.26.1 | agent-framework-core | 1.29.0 |
| haystack-ai | 3.6.0 | openai-agents | 0.29.0 |
| semantic-kernel | 1.48.0 | temporalio / prefect | 1.38.0 / 3.9.9 |
| pydantic-ai-slim | 2.84.0 | litellm | 1.115.0 |
| dspy | 3.5.1 | openai / anthropic | 3.76.1 / 2.25.0 |

## Facts (checked 23 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Requests for one question if the server always answers 500, default settings | 3: OpenAI SDK, LangChain agent, Pydantic AI, Agent Framework, AutoGen, LiteLLM and its Router. 9: CrewAI, LangChain with `.with_retry` (3 attempts). 12: LlamaIndex | measured with a stand-in server |
| Size of the messages for the same question (JSON) | 61 for SDK, LangChain, Pydantic AI, Agent Framework, LiteLLM; AutoGen 228; CrewAI 310; LlamaIndex 638 | measured |
| OpenAI Agents SDK | 10 turns by default; a failing tool is reported to the model without details; traces go to OpenAI unless switched off | tested, package source |
| AutoGen | maintenance mode; Microsoft names the Agent Framework as successor (1.0 in April 2026) | github.com/microsoft/autogen, learn.microsoft.com, visualstudiomagazine.com |
| CrewAI telemetry | documented, can be switched off | docs.crewai.com |
| LiteLLM | aliases, fallbacks, cooldowns, virtual keys, budgets; the documentation is inconsistent about some defaults, so they were read from the package | docs.litellm.ai |
| LiteLLM on PyPI | versions 1.82.7 and 1.82.8 were compromised on 24 March 2026 | snyk.io, heise.de, trendmicro.com |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s12-m01` LangChain & LangGraph (5) | **LangChain** → l01 pieces · l02 agents and middleware · **LangGraph** → l03 state and reducers · l04 threads and interrupts · l05 streams and subgraphs |
| `s12-m02` LlamaIndex & Haystack (5) | **LlamaIndex** → l01 query engine · l02 response modes · l03 workflows · **Haystack** → l04 typed components · l05 branches, loops, files |
| `s12-m03` Semantic Kernel, Pydantic AI & DSPy (5) | **Semantic Kernel** → l01 · **Pydantic AI** → l02 dependencies · l03 checked output · **DSPy** → l04 signatures · l05 optimisers |
| `s12-m04` CrewAI & AutoGen (4) | **CrewAI** → l01 crews · l02 flows · **AutoGen** → l03 teams · l04 runtimes, moving on |
| `s12-m05` Orchestration & Choice (5) | **Workflow Orchestration** → l01 schedules · l02 durable engines · **Framework Selection & Tradeoffs** → l03 gateways and retries · l04 what's really sent · l05 choosing and leaving |

Total: 24 lessons, 5 module exams (21 questions + 3 challenges each), `stage12-final` (40 questions + 4 challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 12 adds |
|---|---|---|
| Templates, escaping | `s08-m02-l01`, `l03` | how framework templates behave with missing and superfluous variables |
| Structured output and repair | `s07-m03-l02`, `l03` | output tools, retry counters, messages to the model |
| Retries, breakers, own gateway | `s07-m04-l02`, `s07-m05-l05`, `l06` | multiplication across layers, retry budgets, ready-made gateways |
| Improving prompts | `s08-m05-l06` | optimisers, selection bias, cost |
| Reducers, checkpoints, graphs | `s11-m03-l03`, `l04`, `l06` | LangGraph's rules and traps |
| Handoffs, lead and helpers | `s11-m04-l02`, `l03` | crews, group chats, swarms |
| Idempotency | `s07-m04-l03` | intervals, backfills, replay, versions of running workflows |
| Approvals | `s11-m04-l04` | interrupts, signals |

Left to later stages: fine-tuning (13), evaluation platforms (15), serving (17), monitoring (18), data protection (20).

## Projects (`content-src/projects-stage12.yaml`)

1. `s12-p1` One Application, Three Ways (after `s12-m03`)
2. `s12-p2` A Workflow That Survives Everything (after `s12-m05`)
3. `s12-final` A Framework Decision That Holds (after `s12-m05`)
