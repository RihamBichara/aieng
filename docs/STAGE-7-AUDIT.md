# Stage 7 audit: LLM APIs & Model Integration

_Written 22 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 31 in 5 modules | written, verified locally and in the browser |
| Exercises | 93 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 186 (6 per lesson) | exactly one correct option each |
| Widgets | 62 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 90 | all run without errors locally **and in Pyodide** |
| SDK code (`norun`) | 23 snippets (`openai`, `anthropic`, `google-genai`, `fastapi`) | executed against local fakes (see below) |
| Module exams | 5 (21 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage7-final` | 40 questions (8 per module, all 31 lessons covered) + 4 challenges | every challenge solved by a private solution |
| Projects | 3 (`s07-p1`, `s07-p2`, `s07-final`) | in `content-src/projects-stage7.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; `data/stage7` is 2.3 MB |
| Engine and Stages 1–6 | `app/`, `content-src/stage1…6`, `data/stage1…6` | **byte-identical** to the backup taken before Stage 7 |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|
| s07-m01 Model Providers & Their APIs | 6 | 21.3 | 18 | 36 | 21 + 3 | 4.9 h |
| s07-m02 Authentication & Streaming | 6 | 20.7 | 18 | 36 | 21 + 3 | 5.3 h |
| s07-m03 Structured Outputs, Tools & Multimodal | 8 | 20.7 | 24 | 48 | 21 + 3 | 7.5 h |
| s07-m04 Errors, Retries & Rate Limits | 5 | 19.3 | 15 | 30 | 21 + 3 | 4.5 h |
| s07-m05 Cost, Routing & Fallbacks | 6 | 21.5 | 18 | 36 | 21 + 3 | 5.6 h |
| **Total** | **31** | range 17.4–26.0 | 93 | 186 | 105 + 15 | ≈ 27.8 h + exams and projects |

## Verification runs

| Tool | Result |
|---|---|
| `verify_content.py` on all 31 lessons | **183 items run, 0 raised or failed** |
| `check_exam.py`, modules 1–5 and the final exam | **0 problems** (15 + 4 challenges; bare starters fail) |
| `check_exam.py`, Stage 6 exams (regression) | **0 problems** (15 + 4 challenges) |
| `check_predicts.py content-src/stage7` | **85 predict items, 0 problems, 0 need a human look** |
| `structure.py stage7` | 1 message, a false alarm: it takes a quiz line `print("valid" if now < exp else "expired")` in the module 2 exam for a challenge message |
| Lesson IDs | every backticked ID exists. 13 Stage 1 IDs had a wrong form (`s01-m10-l05` instead of `m10-l05`) and were corrected |
| Stage pointers | listed by `structure.py` and read against the roadmap: all correct |
| Browser harness (`s07-m01` … `s07-m05`) | **183/183 pass, 0 bare starters pass, none over 3 s** |
| Browser exam challenges | **19/19 private solutions pass, 0 starters pass**; a mismatched solution fails |
| Visual pass | stage page, 31 lessons, 5 exams, final exam, projects and Stage 8 opened: all render, no raw markup, no console errors |

Private solutions are in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage7/` and aren't shipped. Browser
storage was empty before testing and was restored to empty; all local servers were stopped.

### SDK verification

Python 3.11 virtualenv in a scratch folder: openai 3.74.1, anthropic 2.24.0, google-genai 3.12.0, fastapi 0.168.4,
uvicorn 0.58.0, pydantic 2.14.4.

- **No paid API was called.** The snippets ran with the real SDKs against a local fake server
  (`aieng-private/tools/fake_llm_server.py`). This checks names, parameters and response parsing in the SDK, **not** whether
  the real provider accepts the request.
- 22 of the 23 snippets run as they are. The transcription one (`s07-m03-l08`) opens a file that doesn't exist; it was run
  with a mock transport and an in-memory file.
- FastAPI snippets ran with the test client and a real uvicorn server, including a client that disconnects.
- Prices, model names, limits, error codes and token formulas come from the providers' documentation, read on 22 December 2026.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Final exam | Module-exam challenges | Project |
|---|---|---|---|---|
| OpenAI API | m01-l01, l02 | f1–f3, **c1** | m01 c1–c3 | final |
| Anthropic API | m01-l03 | f4, **c1** | m01 c1–c3 | final |
| Google Gemini API | m01-l04 | f5 | m01 c2 | final |
| Open-Weight Models | m01-l05, l06 | f6–f8 | m01 c3 | final |
| API Authentication | m02-l01, l02 | f9, f10 | m02 c2 | p1 |
| Streaming Responses | m02-l03–l05 | f11–f15, **c2** | m02 c1, c3 | p1 |
| Just-Enough FastAPI (extra) | m02-l06 | f16 | m02 c3 | p1 |
| Structured Outputs | m03-l01–l03 | f17–f19, **c3** | m03 c1, c2 | p2 |
| Function & Tool Calling | m03-l04–l06 | f20–f22, **c1** | m03 c3 | p2 |
| Multimodal APIs | m03-l07, l08 | f23, f24, **c1** | – | p2 |
| Error Handling & Retries | m04-l01–l03 | f25–f30, **c4** | m04 c1, c2 | final |
| Rate Limits | m04-l04, l05 | f31, f32 | m04 c3 | final |
| Token Usage & Cost Tracking | m05-l01–l03 | f33–f36, **c3** | m05 c1, c2 | final |
| Model Routing & Fallbacks | m05-l04–l06 | f37–f40, **c4** | m05 c3 | final |

## Promises honoured (handover Section 7.3)

- **Sampling parameters, temperature 0, amount of thinking:** `s07-m01`. **Log-probabilities:** `s07-m01-l05`, `s07-m03-l03`.
- **Self-hosting open weights:** `s07-m01-l05`. **UTF-8 split across HTTP chunks:** `s07-m02-l03`.
- **Constrained output with tokens spanning several grammar symbols:** `s07-m03-l02` (and the module 3 exam, c1).
- **Validation with a repair message, schemas for tools:** `s07-m03-l03`, `l04`.
- **Backoff for 429, idempotency:** `s07-m04-l02`, `l03`. **Batches keyed by `custom_id`, estimates before a job:** `s07-m05-l03`.
- **Prompt caching as a stored KV cache:** `s07-m05-l02`. **Routing with request features:** `s07-m05-l05`.
- **Pricing with the provider's own tokenizer:** `s07-m05-l01`.

New promises made by Stage 7 are listed in `HANDOVER-Stages-8-to-23.md`, Section 7.3.

## Issues found and fixed

- **A wrong belief about web frameworks:** a synchronous generator isn't closed promptly when the client disconnects. A test
  with a real server showed it; the text and code in `s07-m02-l05` and `l06` were corrected.
- **A flawed specification:** in the module 4 exam (c3), only the last request of a round raised the limit, so the speed
  crept up. The rule was changed, not the test loosened.
- **Wrong expected values** in several checks, found because the reference solution failed and re-derived by hand.
- **SDK change:** the SDKs now use `httpx2`; a mock transport from `httpx` is rejected (`s07-m05-l06`).

## Not verified / known limits

- No request went to a real provider. Model names, prices and limits change often; they are dated in the lessons.
- Token formulas for images were checked against the documentation's examples, not against real usage reports.
- Example prices and rates in cost calculations are illustrations.
- Projects are specifications with acceptance criteria, reviewed by a person.
- "Just-Enough FastAPI" is an extra topic outside the roadmap. It was confirmed on 22 December 2026 and stays.
