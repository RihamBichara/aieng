# Stage 4 plan: Deep Learning & Neural Networks

_Written 20 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage4`._

## Audience and approach

Riham has finished Stage 1 (Python, OOP, testing), Stage 2 (linear algebra, calculus, probability,
ML fundamentals, and a deep-learning primer in `s02-m05`: the neuron, dense layers, initialisation,
backprop by hand and vectorised, mini-batch GD, learning rate and momentum, activations, vanishing
gradients, a two-layer net from scratch, debugging) and Stage 3 (data engineering). Stage 4 goes
from "I trained a two-layer net" to "I can build and reason about modern architectures": modular
networks, deep-learning losses and optimisers, normalisation, CNNs, RNNs/LSTMs/GRUs, attention and
transformers, embeddings and transfer learning.

Every lesson keeps the 11-part standard (10 sections + quiz), 2–3 runnable examples, 3 auto-checked
exercises (basic, practical, challenge) and 6 quiz questions, one predict widget and one flow widget.
Technical lessons go **intuition → mechanism → code → where it shows up in AI engineering**.

All runnable code is **NumPy only** (no frameworks in Pyodide), with tiny models that train in well
under a second warm. Frameworks (PyTorch, Hugging Face) appear only as `norun` snippets and are taught
in Stage 5.

## Topic tree → lessons → modules

The roadmap tree for Stage 4 is flat: 11 leaves. One **extra** leaf, "Regularisation & Normalisation"
(`extra: true`), holds dropout, batch norm and layer norm, which the roadmap doesn't list but which every
deep network needs (and which Stage 3 promised: `s03-m03-l05`, `s03-m04-l04`).

| Module | Roadmap leaf → lessons |
|---|---|
| `s04-m01` Neural Network Foundations (7) | **Perceptrons** → l01 perceptron and learning rule · l02 from perceptrons to MLPs (XOR, universal approximation, recap of `s02-m05`) · **Feedforward Neural Networks** → l03 modular layers (forward/backward objects, Sequential) · l04 width, depth, parameter counts, initialisation · **Forward & Backpropagation** → l05 computational graphs and reverse mode · l06 backprop through common ops + gradient checking · l07 the training loop end to end |
| `s04-m02` Losses, Optimizers & Regularisation (9) | **Loss Functions** → l01 DL losses (stable softmax CE, BCE with logits, Huber) · l02 imbalance, label smoothing, focal, multi-label · l03 contrastive and ranking (triplet, InfoNCE) · **Optimizers** → l04 SGD, momentum, Nesterov · l05 AdaGrad, RMSProp, Adam, AdamW · l06 schedules (warmup, cosine) and clipping · **Regularisation & Normalisation** (extra) → l07 dropout, early stopping, augmentation · l08 batch norm (forward/backward) · l09 layer norm and RMSNorm |
| `s04-m03` CNNs, RNNs, LSTMs & GRUs (8) | **CNNs & RNNs** → l01 convolution shapes · l02 conv layers with im2col · l03 conv backward and pooling · l04 architectures, receptive fields, residuals · l05 RNNs · l06 BPTT and vanishing gradients · **LSTMs & GRUs** → l07 LSTM · l08 GRU, bidirectional, seq2seq |
| `s04-m04` Attention & Transformers (8) | **Attention Mechanisms** → l01 seq2seq bottleneck → attention · l02 scaled dot-product attention and masks · l03 self- and multi-head attention · l04 causal attention, its gradient and O(n²) cost · **Transformer Architecture** → l05 positional encodings (sinusoidal, learned, RoPE) · l06 the transformer block (pre-LN) · l07 encoders, decoders, a full forward pass · l08 training and sampling a tiny LM |
| `s04-m05` Embeddings & Transfer Learning (6) | **Embeddings** → l01 embedding layers · l02 skip-gram with negative sampling · l03 geometry, pooling, sentence embeddings · **Transfer Learning** → l04 feature extraction vs fine-tuning · l05 freezing, discriminative LRs, forgetting · l06 pretrained models, adapters, choosing a strategy |

Total: 38 lessons, 5 module exams (20–22 questions + 3 challenges each), `stage4-final`
(40 questions + 4 integrative challenges), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 4 adds |
|---|---|---|
| Neuron, dense layer, forward pass | `s02-m05-l01`, `l02` | perceptron learning rule, modular layer objects, Sequential |
| Initialisation | `s02-m05-l03` | per-architecture choices, parameter counting, fan-in for conv |
| Backprop by hand / vectorised | `s02-m05-l04`, `l05` | computational graphs, reverse mode in general, gradient checking for any op |
| Mini-batch GD, LR, momentum | `s02-m05-l06`, `l07` | Nesterov, Adam/AdamW, schedules, clipping (recap only) |
| Activations, vanishing gradients | `s02-m05-l08`, `l09` | used in RNN/LSTM analysis; GELU/SiLU for transformers |
| Two-layer net, debugging | `s02-m05-l10`, `l11` | the full training loop with validation, checkpoints, early stopping |
| Cross-entropy, MSE/MAE | `s02-m04-l12`, `l13` | stable fused losses, BCE with logits, label smoothing, focal, contrastive |
| L1/L2 regularisation | `s02-m04-l10` | decoupled weight decay (AdamW), dropout, normalisation |
| Cosine similarity | `s02-m01-l07` | embeddings, InfoNCE, sentence embeddings |
| Scaling features | `s03-m03-l05` | batch/layer norm do the same for hidden activations |
| Training curves | `s03-m04-l04` | early stopping and reading DL curves |
| One-hot / embedding tables | `s03-m03-l06` | embedding layers and their sparse gradients |
| Perplexity | `s02-m03-l13` | LM validation metric in `s04-m04-l08` |

## Browser vs local

- Runs in the browser: NumPy only (plus matplotlib for plots). 32-bit default int in Pyodide: index
  arrays (`np.add.at`, embedding lookups, im2col indices, `np.bincount`) use `dtype=np.intp`.
- Every runnable example and check is tiny (≤ a few thousand parameters, ≤ a few hundred steps).
- `norun`: PyTorch/Hugging Face equivalents, GPU-scale numbers.

## Projects (`content-src/projects-stage4.yaml`)

1. `s04-p1` A neural-network library from scratch in NumPy (after `s04-m02`)
2. `s04-p2` Image and sequence models from scratch (after `s04-m03`)
3. `s04-final` A tiny transformer language model, built and explained, plus a transfer-learning comparison (after `s04-m05`)
