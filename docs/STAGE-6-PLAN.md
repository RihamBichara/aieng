# Stage 6 plan: LLM Fundamentals

_Written 22 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage6`._

## Audience and approach

Riham has built a tiny transformer LM in NumPy (Stage 4) and knows PyTorch, the Hugging Face stack and
GPU basics (Stage 5). Stage 6 explains the models themselves: what they compute, how their
architectures differ, how text becomes tokens, what long contexts cost, how they are trained and
aligned, and how to size and choose one.

Same lesson standard as Stage 5: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises,
6 quiz questions, one predict and one flow widget. Target ≤ 26 KB per lesson.

**Browser vs local.** Everything runnable uses NumPy and the standard library. Real library code
(`tokenizers`, `transformers`, `trl`, `tiktoken`) is `norun` and was run in a separate environment.

## Versions (checked 22 December 2026)

Installed and used for verification (Python 3.11 venv, so current versions, unlike Stage 5's):
torch 2.16.0, transformers 5.27.1, tokenizers 0.23.3, datasets 5.2.0, accelerate 1.16.0, trl 1.20.0,
tiktoken 0.14.0, sentencepiece 0.2.3.

- TRL reached 1.0 in March 2026: `SFTTrainer`, `RewardTrainer`, `DPOTrainer`, `GRPOTrainer` are the stable core;
  other trainers live in `trl.experimental`.
- `transformers` v5 configs use `rope_parameters` (v4: `rope_scaling` and `rope_theta`).
- Chinchilla constants: the Epoch AI re-fit (Besiroglu et al., 2024): E 1.8172, A 482.01, α 0.3478, B 2085.43, β 0.3658.
- Licences and parameter counts are read from Hub metadata on this date (see the audit). Lessons avoid
  "best model" claims, which go stale in weeks, and teach how to check instead.

## Topic tree → lessons → modules

The roadmap has 15 leaves without children; modules follow the tree in order.

| Module | Roadmap leaf → lessons |
|---|---|
| `s06-m01` Language Models & Transformer Architectures (7) | **What Are LLMs?** → l01 what a language model computes · l02 in-context learning, hallucination, calibration · **Transformer Architecture** → l03 the modern block (recap `s04-m04-*`, RMSNorm, SwiGLU) · l04 mixture of experts · **Encoder & Decoder Models** → l05 three families, span corruption · **GPT Architecture** → l06 · **BERT Architecture** → l07 |
| `s06-m02` Tokenization & Vocabulary (5) | **Tokenization** → l01 BPE training · l02 byte-level BPE · l03 WordPiece and Unigram · **Vocabulary & Token IDs** → l04 vocabularies, special tokens · l05 effects on numbers, languages, code |
| `s06-m03` Context Windows, Positions & Attention (6) | **Context Windows** → l01 budgets and costs · l02 long-context tests · **Positional Encoding** → l03 RoPE frequencies (recap `s04-m04-l05`) · l04 PI, NTK, YaRN · **Self-Attention & Multi-Head Attention** → l05 variants (recap `s04-m04-l03`) · l06 induction heads, attention sinks |
| `s06-m04` Pretraining & Instruction Tuning (5) | **Pretraining & Post-Training** → l01 data · l02 scaling laws · l03 the pipeline · **Instruction Tuning** → l04 data, templates, masks · l05 effects and evaluation |
| `s06-m05` RLHF, DPO, Parameters & Model Choice (8) | **RLHF & DPO** → l01 reward models · l02 policy gradients, PPO, KL · l03 DPO · l04 GRPO, reasoning, reward hacking · **Model Parameters** → l05 counting · l06 memory and speed · **Open-Source vs Proprietary** → l07 licences · l08 choosing |

Total: 31 lessons, 5 module exams (21 questions + 3 challenges each), `stage6-final`
(40 questions + 4 integrative challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 6 adds |
|---|---|---|
| Attention, blocks, families, tiny LM, sampling | `s04-m04-*` | recap in a table; RMSNorm/SwiGLU/MoE, GPT-2 and BERT weight layouts |
| Perplexity | `s02-m03-l13`, `s04-m04-l08` | bits per byte, comparing across tokenizers |
| Tokenizer pipeline, WordPiece encoding | `s05-m04-l06` | **training** BPE, WordPiece and Unigram; byte-level codec |
| RoPE, ALiBi | `s04-m04-l05` | wavelengths, interpolation, NTK-aware and YaRN scaling |
| KV cache, GQA | `s04-m04-l03`, `l04` | cache budgets, latent attention |
| Dedup, PII, leakage | `s03-m07-*` | MinHash/LSH at corpus scale, contamination by n-grams |
| 6·N·D and MFU | `s04-m01-l04`, `s05-m03-l03` | Chinchilla optimum, run planning |
| `-100` labels, packing | `s05-m04-l02`, `l05` | chat templates and assistant-only masks (concept; practice in Stage 13) |
| `detach` | `s05-m01-l05` | DPO's frozen reference model |
| Config → parameters | `s05-m04-l01` | MoE, GQA with bias, KV memory, quantised sizes |

Left to later stages: API parameters and pricing (7), prompting (8), fine-tuning recipes and PEFT (13),
evaluation design (15), serving and quantisation methods (16), safety and regulation in depth (20).

## Projects (`content-src/projects-stage6.yaml`)

1. `s06-p1` Train your own tokenizer (after `s06-m02`)
2. `s06-p2` Model selection report (after `s06-m05`)
3. `s06-final` From raw text to a tiny aligned assistant (after `s06-m05`)
