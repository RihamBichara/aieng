# Stage 16 plan: AI Infrastructure & Inference Engineering

_Written 25 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage16`._

## Audience and approach

Riham already knows the parts: a working KV cache (`s04-m04-l04`), the roofline and why decoding is limited by memory (`s05-m05-l04`), parameter and memory estimates (`s06-m05-l05`, `l06`), prefix caching from the customer's side (`s07-m05-l02`), NF4 (`s13-m02-l04`). Stage 16 puts them together into a **machine that serves many people at once**: what an engine does in each step, why it's built that way, which numbers to measure, and which settings change them.

Same lesson standard as Stage 15: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** All exercises rebuild the mechanism in NumPy or plain Python: scheduler, block allocator, prefix tree, acceptance rule, rounding with a Hessian, load generator, sharded layers. Times come from **stated cost models**, not from measurements. Library code is `norun`. What can run on this Mac without a GPU (PyTorch, Transformers incl. its own continuous batching, safetensors, gguf, the OpenAI SDK against a local stand-in server) is executed. vLLM, SGLang, TensorRT-LLM and Ollama can't be executed here: their commands follow the official documentation and are marked as such in the audit.

## Facts (checked 25 December 2026)

| Topic | Fact | Source |
|---|---|---|
| Versions | vLLM 0.36.0 (25 Dec), SGLang 1.0.1 (22 Dec), TensorRT-LLM 1.3.0 (20 Nov; 1.4 as release candidate), Ollama 0.40.26 (24 Dec) | GitHub releases API |
| vLLM memory | on CUDA and ROCm the KV cache is sized from the memory measured free after warm-up, so `gpu_memory_utilization` defaults to 1.0; elsewhere 0.92 | vLLM docs, configuration/optimization |
| vLLM scheduling | chunked prefill on by default, running decodes first; pre-emption by recomputation; lower `max_num_batched_tokens` favours the time between tokens, higher the time to the first | same |
| vLLM prefix cache | hash per **full** block from parent hash, tokens and extras (adapter, image, salt); SHA-256 by default | vLLM docs, design/prefix_caching |
| vLLM disaggregation | experimental; separates the two latencies, "does not improve throughput" | vLLM docs, features/disagg_prefill |
| SGLang | radix tree; reservation for running requests = remaining tokens × `new_token_ratio`, starts at 0.7 and decays; `--mem-fraction-static` covers weights + cache; from 1.0 on unsupported settings are rejected at start | SGLang docs and release notes |
| TensorRT-LLM | PyTorch is the default backend since 1.0; radix tree with priorities 0–100; `free_gpu_memory_fraction` 0.9 of the memory that's **free**; `max_num_tokens` 8192 | TensorRT-LLM docs |
| Ollama | `OLLAMA_NUM_PARALLEL` 1 except for MLX; context × parallel requests; queue 512, then 503; context by video memory (4k under 24 GiB, 32k, 256k from 48 GiB), while the FAQ still says 4096 | docs.ollama.com (context-length, faq) |

**Versions run locally** (Python 3.11, one venv): torch 2.16.0, transformers 5.27.1, accelerate 1.16.0, safetensors 0.8.0, gguf 0.19.0, openai 3.76.1, httpx2 2.18.2, numpy 2.4.6.

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s16-m01` How an Answer Is Made (5) | **LLM Inference Fundamentals** → l01 the life of a request · l02 how fast can it get? · **Prefill vs Decode** → l03 two kinds of work · **KV Cache Management** → l04 what the cache costs · l05 keep, reuse, throw away |
| `s16-m02` Many Requests at Once (6) | **Continuous Batching** → l01 batches that never wait · l02 the scheduler's rules · **PagedAttention** → l03 blocks instead of reservations · l04 sharing blocks · **Speculative Decoding** → l05 guess and check · l06 when guessing pays |
| `s16-m03` Smaller Models (6) | **Quantization** → l01 numbers on a grid · l02 rounding with example data · l03 activations, FP8 and training for it · l04 formats and choice · **Model Pruning** → l05 leaving things out · **Knowledge Distillation** → l06 a small model learns from a large one |
| `s16-m04` Engines and Servers (6) | **Model Serving** → l01 a server around the engine · l02 the right model, the right adapter · **vLLM** → l03 · **SGLang** → l04 · **Ollama** → l05 · **TensorRT-LLM** → l06 |
| `s16-m05` Memory, Speed, Scale (5) | **GPU Memory Management** → l01 · **Latency & Throughput Optimization** → l02 measuring under load · l03 from traffic to a plan · **Distributed Inference Basics** → l04 one model on several GPUs · l05 many copies, and separate phases |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage16-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 16 adds |
|---|---|---|
| KV cache mechanism | `s04-m04-l04` | size per model, reuse, eviction, quantised cache |
| Roofline | `s05-m05-l04` | estimate per step for a mixed batch |
| Memory and speed estimate | `s06-m05-l06` | from a rough estimate to a measured plan |
| Prefix caching | `s06-m03-l01`, `s07-m05-l02` | the inside: hash chain, radix tree, isolation between customers |
| Rate limits, scheduling | `s07-m04-l05` | the other side: admission by tokens and memory |
| 4-bit blocks, NF4 | `s13-m02-l04` | rounding with example data, formats, activations |
| Distillation, reranker | `s04-m02-l02`, `s13-m04-l03` | temperature gradient, logits against answers, choosing between compressing ways |
| Merging adapters | `s13-m02-l05`, `s13-m03-l02` | many adapters in one batch, slots, order of merging and quantising |
| Percentiles | `s03-m04-l02` | open and closed load, goodput |
| Tensor/pipeline parallelism | `s05-m05-l02` | inference: no gradients, latency, cache per GPU |

Left to later stages: the HTTP service, queues and databases around it (17), dashboards and releases (18), renting GPUs, clusters and autoscaling (19), attacks in depth (20).

## Promises to honour

Memory from shapes (`s02-m01-l01`), counting m·n·p (`s02-m01-l08`), low-rank compression (`s02-m01-l11`), batching (`s02-m01-l12`), int8 needs a scheme (`s03-m01-l01`), percentiles (`s03-m01-l04`, `s03-m04-l02`), planning with rolling use (`s03-m02-l08`), caches keyed by content (`s03-m06-l01`, `s03-m07-l02`), activation checkpointing is for training only (`s04-m01-l03`, `l05`), distillation (`s04-m02-l02`), folding norms at export (`s04-m02-l08`), norms in higher precision (`s04-m02-l09`), separable convolutions (`s04-m03-l02`), PagedAttention (`s04-m04-l04`), adapters per customer (`s04-m05-l06`), straight-through estimator (`s05-m01-l05`), converting checkpoints (`s05-m02-l02`, `s06-m01-l06`), no padding (`s05-m02-l04`), FP8 (`s05-m03-l02`), CUDA graphs (`s05-m03-l03`), edge export (`s05-m03-l06`), tensor-parallel serving (`s05-m05-l02`), allocator (`s05-m05-l05`), MoE (`s06-m01-l04`), engine support and quantised cache (`s06-m03-l05`), quantisation and speculation (`s06-m05-l06`), parallelism of own models (`s07-m04-l05`), operating a server (`s07-m01-l05`), codebooks (`s09-m03-l04`), tokenizer and RoPE settings (`s13-m01-l01`, `l02`), formats, separate adapters (`s13-m02-l04`, `l05`), many adapters (`s13-m03-l02`).

## Projects (`content-src/projects-stage16.yaml`)

1. `s16-p1` An Engine in Miniature (after `s16-m02`)
2. `s16-p2` Half the Size, Same Quality? (after `s16-m03`)
3. `s16-final` A Service with a Promise (after `s16-m05`)
