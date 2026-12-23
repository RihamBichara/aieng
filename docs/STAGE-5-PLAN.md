# Stage 5 plan: Deep Learning Frameworks

_Written 21 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage5`._

## Audience and approach

Riham has built everything in Stage 4 by hand in NumPy: modular layers, a tape-based autodiff,
losses, optimisers, CNNs, RNNs, attention, a tiny transformer LM, embeddings and LoRA. Stage 5
turns that knowledge into fluency with the frameworks used in industry: PyTorch, TensorFlow/Keras,
the Hugging Face libraries, Accelerate, and enough CUDA to reason about speed and memory.

Every lesson keeps the 11-part standard (10 sections + quiz), 2–3 runnable examples, 3 auto-checked
exercises and 6 quiz questions, one predict widget and one flow (or stepper) widget.

**Browser vs local.** PyTorch, TensorFlow, `transformers`, `datasets`, `tokenizers` and CUDA don't run
in Pyodide. So each lesson pairs:

- **`norun` framework code** (the real API, written for PyTorch 2.x, Keras 3, `transformers` v5), and
- **runnable NumPy / pure-Python re-implementations of the mechanism** behind that API: an autograd
  engine with broadcasting, `Module` registration via `__setattr__`, a `DataLoader` with samplers and
  collate functions, a `GradScaler`, float16 overflow, checkpoint/resume with RNG state, a mini Keras
  `fit` with callbacks, an Auto-class registry, a `generate` loop with left padding, a collator with
  `-100`, a columnar dataset with fingerprint caching, WordPiece encoding with offsets, label
  alignment, ring all-reduce, a CUDA grid simulator and tiled matmul traffic counting.

Exercises are always about the mechanism (runnable), never "type this PyTorch call".

## Versions (checked on the web, 21 December 2026)

- **PyTorch 2.x.** 2.10 shipped 21 January 2026; releases moved to about every two months in 2026.
  Lessons use stable 2.x APIs (`torch.compile`, `torch.amp.autocast`, `torch.amp.GradScaler`,
  `weights_only=True` default in `torch.load` since 2.6) and avoid version-specific claims.
- **Hugging Face `transformers` v5** (first major release in five years; PyTorch-first, with
  TensorFlow and Flax support removed; minor releases weekly). Lessons use APIs stable across v4/v5
  (`AutoTokenizer`, `AutoModelFor…`, `pipeline`, `Trainer`, `generate`), and say so where v5 differs.
- **Keras 3** (multi-backend: JAX, TensorFlow, PyTorch; 3.16 on PyPI in December 2026);
  **TensorFlow 2.20** (August 2025; `tf.lite` deprecated in favour of LiteRT).
- `datasets`, `tokenizers`, `accelerate`: APIs used are long-stable (`load_dataset`, `map`,
  `Accelerator.prepare`, `accumulate`, `gather_for_metrics`).

## Topic tree → lessons → modules

The roadmap tree has two parents with children (PyTorch: 7; Hugging Face Ecosystem: 4) and two leaves
(TensorFlow & Keras Basics, CUDA Fundamentals). Modules follow the tree in order:

| Module | Roadmap leaf → lessons |
|---|---|
| `s05-m01` Tensors & Autograd (5) | **Tensors** → l01 NumPy arrays → tensors (dtypes, devices, promotion, interop) · l02 shapes, views, strides, broadcasting · **Autograd** → l03 scalar autograd engine (`Value` with operator overloading, topological sort; extends `s04-m01-l05`) · l04 tensor autograd (unbroadcast, matmul, reductions, leaf/non-leaf, accumulation) · l05 `no_grad`, `detach`, in-place/version counters, hooks, custom `Function`s |
| `s05-m02` Modules, Data & Training Loops (7) | **nn.Module** → l01 registration, `named_parameters`, buffers, `train()/eval()` · l02 layers, default inits, `state_dict`, `ModuleList` pitfalls · **DataLoaders** → l03 `Dataset`, samplers, batching, `collate_fn` · l04 padding, bucketing, workers, worker seeding · **Custom Training Loops** → l05 `torch.optim` and schedulers (param groups, step order, state) · l06 the canonical train/eval loop, accumulation, clipping, metrics · l07 debugging loops |
| `s05-m03` GPU Training, Checkpointing & Keras (7) | **GPU Training** → l01 devices, transfers, memory budget · l02 mixed precision and loss scaling · l03 throughput, MFU, profiling, `torch.compile` · **Model Checkpointing** → l04 full-state checkpoints, safetensors vs pickle, atomic writes · l05 reproducibility and exact resumption · **TensorFlow & Keras Basics** → l06 Keras 3 models and layers · l07 `compile`/`fit`/callbacks and `tf.data` |
| `s05-m04` Hugging Face Transformers, Datasets & Tokenizers (7) | **Transformers** → l01 Hub, configs, Auto classes, revisions, `trust_remote_code` · l02 heads, masks, outputs, `generate` · l03 `Trainer` and data collators · **Datasets** → l04 Arrow, memory mapping, `map`, caching · l05 preparing data (tokenize, `group_texts`, formats, splits) · **Tokenizers** → l06 normalizer → pre-tokenizer → model → post-processor, WordPiece, special tokens · l07 offsets, `word_ids`, label alignment, overflow with stride |
| `s05-m05` Accelerate, Distributed Training & CUDA (5) | **Accelerate** → l01 `Accelerator`, `prepare`, accumulation, `gather_for_metrics` · l02 DDP, all-reduce, sharded samplers, ZeRO/FSDP memory · **CUDA Fundamentals** → l03 threads, warps, blocks, grids, kernels · l04 bandwidth, arithmetic intensity, roofline, tiling, coalescing, tile/wave quantisation · l05 CUDA from PyTorch: async execution, streams, caching allocator, OOMs, fusion, Triton |

Total: 31 lessons, 5 module exams (21 questions + 3 challenges each), `stage5-final`
(40 questions + 4 integrative challenges), 3 projects.

## Overlap decisions ("Builds on …", Stage 4 promises honoured)

| Concept | Earlier home | What Stage 5 adds |
|---|---|---|
| NumPy arrays, dtypes, memory | `s03-m01-*` | tensors, devices, dtype promotion differences, strides and views as PyTorch uses them |
| Layer forward/backward objects, `Sequential` | `s04-m01-l03` | `nn.Module` registration, `parameters()`, `state_dict`, buffers |
| Tape autodiff | `s04-m01-l05` | operator-overloading engine, broadcasting backward, leaf/non-leaf, hooks, custom Functions |
| Training loop | `s04-m01-l07` | PyTorch idioms, accumulation, AMP, metrics done right |
| Stable CE from logits | `s04-m02-l01` | `CrossEntropyLoss`, `ignore_index=-100` |
| Optimisers, param groups, schedules | `s04-m02-l05`, `l06` | `torch.optim` API, scheduler step order, optimizer `state_dict` |
| Dropout / BN modes | `s04-m02-l07`, `l08` | `model.train()/eval()` propagation, buffers |
| Conv / LSTM layers | `s04-m03-l02`, `l07` | `nn.Conv2d`, `nn.LSTM` shapes and gate order |
| Attention masks, model families, configs | `s04-m04-l02`, `l03`, `l05`, `l07`, `s04-m02-l09` | HF `attention_mask`, `AutoModelFor…`, config fields |
| Sampling | `s04-m04-l08` | `generate()` parameters and left padding |
| Model hubs, transfer | `s04-m05-l04` | the Hub, revisions, model cards |
| Memory per parameter, Adam state | `s04-m01-l04` | GPU memory budgets, ZeRO stages |
| Retries, caching by hash | `s03-m07-l02` | dataset fingerprints |
| Parquet, data cards | `s03-m06-l05`, `s03-m07-l09` | Arrow-backed Datasets, dataset cards |

Not taught here (later stages): BPE training (Stage 6), chat templates and PEFT/QLoRA (Stage 13), serving
and quantisation (Stage 16).

## Packages in the browser

NumPy only (plus `struct` / `hashlib` / `json` / `pickle` / `io` from the standard library). No new packages.

## Projects (`content-src/projects-stage5.yaml`)

1. `s05-p1` A micro-framework and its PyTorch twin (after `s05-m02`)
2. `s05-p2` Fine-tune a Hugging Face model on your own data (after `s05-m04`)
3. `s05-final` Your tiny LM in PyTorch, trained properly, plus a pretrained comparison (after `s05-m05`)
