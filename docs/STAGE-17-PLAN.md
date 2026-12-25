# Stage 17 plan: Backend Engineering for AI

_Written 25 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage17`._

## Audience and approach

Riham can write a small FastAPI app (`s07-m02-l06`), read a stream (`s07-m02-l03`), use SQL and transactions (`s03-m05`), retry safely (`s07-m04-l02`, `l03`) and knows what stands behind a model server (`s16-m04-l01`). Stage 17 builds the **program around the model**: a service with accounts, stored conversations, streams that survive a broken line, jobs, queues, limits and protection.

Same lesson standard as Stage 16: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** Exercises rebuild the mechanism in plain Python (lifespan, WSGI, cursor, event log, frames, bounded queue, cache, lease, partition log, outbox, token rotation, PKCE, limiter, breaker). SQL runs on SQLite; where PostgreSQL behaves differently, the lesson says so. No threads, sockets or processes in exercises; time is simulated with a stated clock. Real libraries are in `norun` blocks and were executed locally: FastAPI, Flask, websockets, SQLAlchemy, psycopg against a real PostgreSQL 16 in a scratch folder, redis-py against fakeredis (with Lua), PyJWT, argon2. No broker was run: RabbitMQ and Kafka follow their documentation.

## Facts (checked 25 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Versions of servers | PostgreSQL 19 (19 Nov 2026) and 18.7; Redis 8.12.2; Valkey 9.2.2; RabbitMQ 4.4.2; NATS 2.15.4 | postgresql.org, GitHub releases API |
| Redis licence | Redis 8: RSALv2, SSPLv1 or AGPLv3; Valkey: BSD | redis.io/legal/licenses |
| FastAPI streams | `fastapi.sse.EventSourceResponse` and `ServerSentEvent` since 0.135; `data` is always JSON-encoded | FastAPI docs, executed |
| FastAPI order | dependencies with `yield` close after the stream **and** after background tasks | executed, 0.168.5 |
| Threads for `def` routes | 40 per process (AnyIO's default limiter) | executed |
| Pools | SQLAlchemy 5 + 10 overflow, 30 s timeout; psycopg_pool 4 connections, 30 s; PostgreSQL `max_connections` 100 | executed |
| Celery | acknowledges **before** the work by default (`task_acks_late=False`), prefetch 4 | executed, 5.7.0 |
| RabbitMQ | quorum queues: delivery limit 20 by default since 4.0; without a dead-letter exchange the message is dropped | RabbitMQ blog and release notes |
| Header drafts | `RateLimit`/`RateLimit-Policy` (draft 12) and `Idempotency-Key` (draft 09) are still drafts, November 2026 | IETF datatracker |
| Passwords | OWASP minimum for Argon2id: 19 MiB, 2 passes, 1 lane; argon2-cffi's default is 64 MiB, 3, 4 | OWASP cheat sheet, executed |
| API risks | OWASP API Security Top 10, edition 2023, is the current one | owasp.org |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s17-m01` A Service That Behaves (5) | **FastAPI** → l01 start, serve, stop · l02 threads and the loop · **Flask** → l03 · **REST APIs** → l04 resources, pages, keys · l05 changing without breaking |
| `s17-m02` Streams, Waiting, Caches (6) | **WebSockets & Streaming** → l01 resuming a stream · l02 WebSockets · **Async Processing** → l03 many things at once · l04 more than fits · **Redis & Caching** → l05 a cache you can believe · l06 shared memory |
| `s17-m03` Data, Jobs, Messages (7) | **PostgreSQL** → l01 tables and migrations · l02 pools · l03 two at the same time · **Background Jobs** → l04 leases · l05 failing and repeating · **Message Queues** → l06 queues and logs · l07 outbox |
| `s17-m04` Protecting the Service (6) | **Authentication & Authorization** → l01 passwords, sessions, tokens · l02 OpenID Connect · l03 permissions · **Rate Limiting** → l04 · **API Security** → l05 typical attacks · l06 unknown addresses and callers |
| `s17-m05` The Whole System (4) | **Microservices Basics** → l01 one program or many · l02 calls between services · **AI Application Architecture** → l03 the path of a question · l04 failures and load |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage17-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 17 adds |
|---|---|---|
| FastAPI basics, DI | `s07-m02-l06`, `m11-l06` | lifetime of resources, order of clean-up, threads |
| REST, status codes, pagination | `m10-l06`–`l13` | cursors, stored idempotency, compatible change |
| SSE | `s07-m02-l03`, `l05` | event log, resuming, heartbeat |
| Retries, idempotency as a client | `s07-m04-l02`, `l03` | the server's side |
| Rate limits as a client | `s07-m04-l04`, `l05` | enforcing them, atomically and by cost |
| Semantic and prompt caches | `s10-m05-l04`, `s07-m05-l02` | ordinary caches: expiry, stampede, invalidation |
| SQL, transactions, indexes | `s03-m05-l06`–`l08` | pools, migrations, lost updates in a service |
| Durable steps, checkpoints | `s11-m03-l04`, `s12-m05-l02` | leases and dead letters in an ordinary database |
| JWT | `m10-l11` | rotation, theft detection, revocation |
| Row filters in vector search | `s09-m05-l02` | rights in every query, row-level security |
| Admission, draining | `s16-m04-l01` | the same for the web service |
| Circuit breakers, fallbacks | `s07-m05-l04` | retry amplification, deadlines across services |

Left to later stages: dashboards, tracing products, CI/CD (18); containers, Kubernetes, managed databases, autoscaling (19); prompt injection in depth, secrets management, law (20); large design interviews (21).

## Promises to honour

Endpoint around a fitted pipeline (`s03-m03-l08`), relational schemas for AI products (`s03-m05-l01`), index for a conversation (`s03-m05-l06`), usage metering without lost updates (`s03-m05-l07`), connection pools (`s03-m05-l08`), Pydantic in FastAPI (`s03-m07-l05`), databases, deployment, scaling, background jobs (`s07-m02-l06`), middleware (`s12-m01-l02`), queues between services (`s12-m02-l03`), dependency injection (`s12-m03-l02`), the web service around an engine (`s16-m04-l01`).

## Projects (`content-src/projects-stage17.yaml`)

1. `s17-p1` A Chat Back End That Forgets Nothing (after `s17-m03`)
2. `s17-p2` Break In, Then Lock the Door (after `s17-m04`)
3. `s17-final` An AI Product, Ready for Users (after `s17-m05`)
