# Stage 7 plan: LLM APIs & Model Integration

_Written 22 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage7`._

## Audience and approach

Riham can program, knows HTTP (Stage 1, m10) and understands models from the inside (Stages 4–6). Stage 7 is about
using models as a service. Every mechanism an SDK hides (event parsing, tool loop, retries, rate limiting, usage
accounting, routing) is **built in plain Python against fake providers**; real SDK code is shown next to it.

Same lesson standard as Stage 6: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions,
one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** There is no network, no key and no SDK in the browser: runnable code uses the standard library,
NumPy and Pydantic. `asyncio.run` works (the runner has a shim). Real SDK code is `norun`. It was run with the real
SDKs against a **local fake server** that speaks the providers' formats. No paid API was called.

## Versions (checked 22 December 2026)

Python 3.11 venv: openai 3.74.1, anthropic 2.24.0, google-genai 3.12.0, pydantic 2.14.4, fastapi 0.168.4, uvicorn 0.58.0, tiktoken 0.14.0.

Facts read from the official documentation on this date:

| | OpenAI | Anthropic | Google Gemini |
|---|---|---|---|
| Main API | Responses (`/v1/responses`) | Messages (`/v1/messages`) | Interactions (`/v1/interactions`), GA June 2026; `generateContent` is legacy but supported |
| Models used in snippets | `gpt-6.2-sol`, `gpt-6-luna` | `claude-opus-5-6`, `claude-haiku-5-5` | `gemini-helium` |
| Prices per 1M (in / out) | sol $2 / $10, luna $0.10 / $0.50 | opus $4 / $20, haiku $0.10 / $0.50 | helium $1.50 / $7.50 |
| Cache read | sol $0.10, luna $0.01 | 0.05× on Opus 5.6 | $0.075 |
| Cache write | 1.25× (30 min), 2.5× (12 h) | 1.25× (5 min), 2× (1 h) | free until 12 January 2027, then 1.25× |
| Minimum cacheable prefix | 1,024 tokens (GPT-5.6 and later) | 512 tokens (newest models) | 4,096 tokens (Gemini 4) |
| Image tokens | 32 px patches × model multiplier | 28 px patches | 258 per 768 px tile (default rule) |

Prices and IDs go stale within weeks. Lessons use them only as dated examples; exercises use invented price tables.
Sources: developers.openai.com/api/docs, platform.claude.com/docs, ai.google.dev/gemini-api/docs.

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s07-m01` Model Providers & Their APIs (6) | **OpenAI API** → l01 anatomy of a call · l02 Responses API · **Anthropic API** → l03 · **Google Gemini API** → l04 · **Open-Weight Models** → l05 compatible servers, sampling, log-probabilities · l06 provider-neutral client |
| `s07-m02` Authentication & Streaming (6) | **API Authentication** → l01 keys and secrets · l02 proxies and signed tokens · **Streaming Responses** → l03 SSE · l04 accumulating events · l05 latency, cancellation, errors · _Just-Enough FastAPI (extra)_ → l06 |
| `s07-m03` Structured Outputs, Tools & Multimodal (8) | **Structured Outputs** → l01 schemas · l02 constrained decoding · l03 validation and confidence · **Function & Tool Calling** → l04 definitions · l05 loop · l06 parallel calls, side effects · **Multimodal APIs** → l07 images · l08 documents, audio, files |
| `s07-m04` Errors, Retries & Rate Limits (5) | **Error Handling & Retries** → l01 classification · l02 backoff · l03 idempotency · **Rate Limits** → l04 how they work · l05 client-side scheduling |
| `s07-m05` Cost, Routing & Fallbacks (6) | **Token Usage & Cost Tracking** → l01 usage · l02 prompt caching · l03 budgets and batches · **Model Routing & Fallbacks** → l04 circuit breakers · l05 routing · l06 gateway and testing |

Total: 31 lessons, 5 module exams (21 questions + 3 challenges each), `stage7-final` (40 questions + 4 challenges), 3 projects.

The FastAPI lesson is an **extra topic** (handover decision 3: confirmed on 22 December 2026, it stays). To remove it, delete
its topic, lesson and the exam items that point to `s07-m02-l06`.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 7 adds |
|---|---|---|
| HTTP, headers, status codes, API keys | `m10-l05`–`l10` | provider headers, key hygiene, proxies |
| Retries, backoff | `m10-l19`, `s03-m07-l02` | `retry-after`, retry budgets, deadlines, unknown outcomes |
| Token bucket | `m10-l12` | two limits at once, reservations, scheduling |
| JSON Schema, Pydantic | `s03-m06-l01`, `s03-m07-l05`, `m04-l13` | strict dialects, constrained decoding, tool schemas |
| Incremental UTF-8 decoding | `s06-m02-l02` | the same problem in HTTP chunks |
| Sampling and `generate()` | `s04-m04-l08`, `s05-m04-l02` | which APIs still accept sampling parameters |
| Chat templates | `s06-m04-l04` | applied by the server behind the API |
| KV cache, prefix caching | `s04-m04-l04`, `s06-m03-l01` | breakpoints, minimums, write premiums, break-even |
| Model choice, cascades | `s06-m05-l08` | routers and fallbacks in code |
| Mocks | `m12-l07`, `m12-l11` | fakes and recorded responses for LLM calls |

Left to later stages: prompt design (8), agents (11), frameworks and LiteLLM-style gateways in depth (12), multimodal
models (14), evaluation (15), serving engines (16), production back ends (17), tracing (18), prompt injection in depth (20).

## Projects (`content-src/projects-stage7.yaml`)

1. `s07-p1` A streaming chat service (after `s07-m02`)
2. `s07-p2` Document extraction with checks (after `s07-m03`)
3. `s07-final` Your own LLM gateway (after `s07-m05`)
