# Stage 11 plan: AI Agents & Agentic Systems

_Written 23 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage11`._

## Audience and approach

Riham already has the raw material: the tool loop with approval and budgets (Stage 7), context, memory and injection defences (Stage 8), and a
search loop (Stage 10). Stage 11 turns this into **systems**: agents that plan, keep state, survive crashes, work with others and with people,
and whose reliability and safety can be measured.

Same lesson standard as Stage 10: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one
flow widget, ≤ 26 KB.

**Browser vs local.** No language model runs in the browser. A **fake model** (a script or a rule) takes its place, and the text says so. The
loop, the state, the scheduler, the policy and the evaluation around it are real. Library code is `norun` and is executed locally against the
fake LLM server or, for MCP, against a real server in memory. No threads in exercises.

## Versions and facts (checked 23 December 2026)

| Topic | Fact | Source |
|---|---|---|
| MCP specification | current revision `2026-07-28`: stateless, no `initialize` handshake, no sessions; version and capabilities in `_meta` of every request; `server/discover`; `resultType`; `input_required` results with a retry instead of requests from the server; tasks are an extension; roots, sampling and logging are deprecated; next revision planned for 30 March 2027 | modelcontextprotocol.io (changelog) |
| MCP Python SDK | 2.4.1, Python 3.11+: `from mcp.server import MCPServer`, `from mcp import Client` | pypi.org, tested locally |
| OWASP Top 10 for Agentic Applications | ASI01 goal hijack … ASI10 rogue agents; published 9 December 2025; principle of least agency | genai.owasp.org |
| Agents Rule of Two | at most two of: untrusted input, sensitive data or systems, changing state or communicating outside. Criticism: untrusted input plus changing state isn't harmless either | ai.meta.com, simonwillison.net |
| CaMeL | 77% of AgentDojo tasks solved with provable security, 84% undefended | arXiv 2503.18813 |
| Multi-agent research system | about 15× the tokens of a chat, single agents about 4×; +90.2% on an internal evaluation | anthropic.com/engineering |
| pass^k | probability that all k independent trials of a task succeed; pass^4 is far below pass^1 on τ-style benchmarks | arXiv 2603.04370 |
| SWE-bench Verified | reported as contaminated by OpenAI in February 2026 (seen in secondary sources only) | – |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s11-m01` Agents & Planning (5) | **What Are AI Agents?** → l01 · **Agent Architecture** → l02 parts · l03 instructions · **Reasoning & Planning** → l04 ReAct · l05 plans |
| `s11-m02` Tools & Execution (4) | **Tool Calling** → l01 toolsets · l02 MCP · **Function Execution** → l03 executor · l04 code and sandboxes |
| `s11-m03` Memory, State & Workflows (6) | **Short-Term & Long-Term Memory** → l01 working memory · l02 long-term · **Agent State Management** → l03 events and reducers · l04 checkpoints · **Workflow Orchestration** → l05 patterns · l06 graphs |
| `s11-m04` Agents, Teams & People (5) | **Single-Agent Systems** → l01 · **Multi-Agent Systems** → l02 lead and helpers · l03 handoffs and shared work · **Human-in-the-Loop** → l04 · **Reflection & Self-Correction** → l05 |
| `s11-m05` Reliable, Measured, Secure (6) | **Planning & Execution Loops** → l01 · **Agent Reliability** → l02 · **Agent Evaluation** → l03 outcomes and paths · l04 repeated runs · **Agent Security** → l05 threats · l06 permissions and tests |

Total: 26 lessons, 5 module exams (21 questions + 3 challenges each), `stage11-final` (40 questions + 4 challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 11 adds |
|---|---|---|
| Tool loop, tool definitions, parallel calls, approval | `s07-m03-l04`–`l06` | architecture around the loop, toolsets, MCP, an execution pipeline, approval policies |
| Idempotency, crash-safe steps | `s07-m04-l03` | checkpoints, replay, forks, compensation |
| Chains, votes | `s08-m01-l06` | workflows with branches, joins and loops |
| Context assembly, clearing, compaction | `s08-m05-l01`, `s08-m03-l03`, `l04` | working memory of long runs, helpers with their own context |
| Memory across sessions | `s08-m05-l02` | episodes, procedures, consolidation |
| Injection, taint, design patterns | `s08-m04-l03`–`l05` | rule of two, tool poisoning, permission engines, attack tests |
| Search loop with stopping rules | `s10-m04-l06` | search as one tool among several |
| Paired statistics, judges | `s08-m05-l03`–`l05` | outcomes, trajectories, pass^k |
| Reward hacking | `s06-m05-l04` | tests out of reach of coding agents |

Left to later stages: frameworks such as LangGraph and agent SDKs (12); training agents (13); evaluation platforms (15); serving (17);
tracing in operation (18); security and law in depth (20).

## Projects (`content-src/projects-stage11.yaml`)

1. `s11-p1` An Agent Runtime of Your Own (after `s11-m03`)
2. `s11-p2` An MCP Server That Agents Use Well (after `s11-m04`)
3. `s11-final` A Working Agent with a Safety and Reliability Report (after `s11-m05`)
