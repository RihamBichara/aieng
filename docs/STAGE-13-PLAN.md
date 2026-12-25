# Stage 13 plan: Model Fine-Tuning & Adaptation

_Written 24 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage13`._

## Audience and approach

Riham already knows the mathematics of LoRA (`s04-m05-l06`), the Trainer (`s05-m04-l03`), chat templates and masks (`s06-m04-l04`) and the DPO loss (`s06-m05-l03`). Stage 13 is about **doing it**: choosing, sizing, preparing, running, proving, deciding.

Same lesson standard as Stage 12: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** torch, transformers, PEFT, TRL and bitsandbytes don't run in Pyodide. Runnable examples and **all exercises rebuild the mechanism** in NumPy or plain Python. Library code is `norun`, and is executed locally with tiny random models or small public ones. No paid API is called.

**Open models first.** OpenAI closed its self-serve fine-tuning on 15 December 2026, so no lesson depends on a provider's fine-tuning API.

## Versions used for the library code (24 December 2026)

torch 2.16.0 · transformers 5.27.1 · tokenizers 0.23.3 · datasets 5.2.0 · accelerate 1.16.0 · peft 0.22.0 · trl 1.20.0 · bitsandbytes 0.51.0 · sentence-transformers 6.3.0 (Python 3.11)

## Facts (checked 24 December 2026)

| Topic | Fact | Source |
|---|---|---|
| OpenAI fine-tuning | self-serve API and dashboard closed on 15 December 2026; existing models answer until their base model is shut down; fine-tuned gpt-4.1 and gpt-4.1-mini: 14 January 2027 | developers.openai.com (deprecations, supervised fine-tuning guide) |
| Bedrock, Vertex AI | tuning is offered for selected models (Nova, Llama, Claude 3 Haiku; several Gemini versions); lists change | docs.aws.amazon.com, docs.cloud.google.com |
| LoRA compared with full fine-tuning | equal on small and medium datasets if applied to all layers (especially MLP) and capacity suffices; best learning rate about 10 times higher; less tolerant of large batches; about 2/3 of the operations | thinkingmachines.ai/blog/lora |
| QLoRA | 4-bit NF4, double quantisation, paged optimisers; 65B on one 48 GB GPU; double quantisation saves about 0.37 bits per parameter | arxiv.org/abs/2305.14314 |
| New facts through fine-tuning | learned slowly; once learned, they raise the tendency to hallucinate | arxiv.org/abs/2405.05904 |
| LIMA | 1,000 curated examples | arxiv.org/abs/2305.11206 |
| Self-Instruct, Evol-Instruct, Magpie | generated instructions; step-by-step harder ones; questions drawn from the bare template | arxiv.org/abs/2212.10560, 2304.12244, 2406.08464 |
| Model collapse | replacing real data each generation leads to collapse; accumulating alongside real data avoids it | arxiv.org/abs/2404.01413 |
| Training on outputs of commercial models | Anthropic's terms forbid training competing models; check each provider | support.claude.com/en/articles/12326764 |
| TRL defaults | SFT: learning rate 2e-5, 3 epochs, `max_length` 1024, no packing, loss on the whole conversation for `messages`, on the completion for prompt–completion. DPO: 1e-6, beta 0.1 | read from the package, run on a tiny model |
| PEFT defaults | r = 8, alpha = 8, no dropout; Llama and GPT-2 targets chosen by architecture | read from the package |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s13-m01` Pretrained Models & SFT (5) | **Pretrained Models** → l01 starting point · l02 changing the base · **SFT** → l03 one run · l04 recipes, forgetting · l05 memory and time |
| `s13-m02` Parameter-Efficient Methods (5) | **Parameter-Efficient Fine-Tuning** → l01 map · **LoRA** → l02 alpha, rank, learning rate · l03 where and how much · **QLoRA** → l04 four bits · l05 training |
| `s13-m03` PEFT & Dataset Preparation (4) | **PEFT** → l01 what the library does · l02 many adapters · **Dataset Preparation** → l03 formats · l04 selection and amount |
| `s13-m04` Synthetic Data & Instruction Tuning (5) | **Synthetic Data Generation** → l01 generating · l02 filtering · l03 teacher and student · **Instruction Tuning** → l04 mixtures, turns, refusals · l05 tool calls, reasoning |
| `s13-m05` DPO, Evaluation & the Decision (6) | **DPO** → l01 pairs · l02 practice · **Fine-Tuning Evaluation** → l03 better? · l04 broken? · **When to Fine-Tune vs RAG** → l05 decision · l06 operation |

Total: 25 lessons, 5 module exams (21 questions + 3 challenges each), `stage13-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 13 adds |
|---|---|---|
| LoRA forward, backward, merging | `s04-m05-l06` | alpha and learning rate, choice of layers, capacity, DoRA, rsLoRA |
| Forgetting, rehearsal | `s04-m05-l05`, `s06-m04-l03` | choosing a recipe by two measurements |
| Trainer, collators, packing | `s05-m04-l03`, `l05` | a full SFT run, padding cost, first-step checks |
| Memory per parameter | `s05-m03-l01`, `s06-m05-l06` | calculator for full, LoRA, QLoRA |
| Templates, masks | `s06-m04-l04` | formats, tools, reasoning, several turns |
| DPO loss | `s06-m05-l03` | pairs, length bias, beta, stopping |
| Cleaning, splits, cards | `s03-m07-l07`–`l09` | selection, mixture, learning curves |
| Paired statistics, release gates | `s08-m05-l05`, `s10-m05-l05` | regressions of a model, not of a prompt |
| RAG or not | `s10-m01-l01` | the same decision seen from training, with costs |

Left to later stages: multimodal (14), evaluation platforms (15), quantisation for serving and GGUF (16), registries (18), law in detail (20).

## Projects (`content-src/projects-stage13.yaml`)

1. `s13-p1` A Dataset You Can Defend (after `s13-m04`)
2. `s13-p2` One Task, Four Ways (after `s13-m03`)
3. `s13-final` A Fine-Tuned Model, Ready for Release (after `s13-m05`)
