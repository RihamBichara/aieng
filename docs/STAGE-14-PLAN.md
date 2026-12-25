# Stage 14 plan: Multimodal AI Engineering

_Written 25 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage14`._

## Audience and approach

Riham already knows convolutions and patches (`s04-m03-l01`, `l02`), attention and cross-attention (`s04-m04`), the CLIP loss (`s04-m02-l03`), RoPE (`s06-m03-l03`), how images and audio are sent to an API (`s07-m03-l07`, `l08`), page layout (`s10-m01-l04`) and retrieval with MaxSim (`s09-m01-l03`). Stage 14 opens the boxes: how pixels, sound and time become tokens, what gets lost on the way, how pictures and speech are produced, and how to measure all of it.

Same lesson standard as Stage 13: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** torch, transformers, diffusers and real media files aren't used in the browser. Runnable examples and **all exercises rebuild the mechanism** in NumPy or plain Python, on small synthetic pictures and tones. Library code is `norun`, checked locally with tiny random models. No paid API is called.

**Few provider details.** Speech and image APIs are being replaced at the moment (see below). Lessons teach what stays, and name dated facts in few places.

## Facts (checked 25 December 2026)

| Topic | Fact | Source |
|---|---|---|
| OpenAI speech output | `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` shut down on 6 January 2027; replacement `gpt-realtime-2.1-mini` over the Realtime API; users must be told that the voice is generated | developers.openai.com (text-to-speech, deprecations) |
| OpenAI transcription | `gpt-transcribe` for files, `gpt-live-transcribe` for live audio; `whisper-1`, the `gpt-4o-…transcribe` models and `gpt-4o-transcribe-diarize` shut down on 26 February 2027 (the only ones with word times, subtitles, speakers); files up to 25 MB | developers.openai.com (speech-to-text, realtime-transcription, deprecations) |
| OpenAI images | `gpt-image-2.6-sunburst` / `-flare` are current; `gpt-image-2` shuts down on 10 February 2027 | developers.openai.com (image-generation, deprecations) |
| Gemini tokens | default since Gemini 3: 1,120 per image, 70 per video frame, 560 per PDF page; video sampled at 1 frame per second (static) or chosen by the model (agentic); audio 25 per second on one page, 32 on another | ai.google.dev (media-resolution, video-understanding, audio) |
| Gemini Embedding 2 | text, images, video, audio, documents in one space; 3,072 dimensions, can be shortened | ai.google.dev (embeddings) |
| Qwen3-VL | patch 16, merge 2 × 2, 2 frames per temporal patch, DeepStack, interleaved M-RoPE, times as text | config files on huggingface.co, arxiv.org/abs/2511.21631 |
| Whisper | 30 s = 3,000 frames → 1,500 positions; turbo: 32 encoder, 4 decoder layers, 128 mel bands; thresholds 0.6 / −1.0 / 2.4 | config on huggingface.co, openai/whisper |
| Whisper's inventions | about 1% of the segments contained invented sentences | arxiv.org/abs/2402.08021 |
| ColPali | 1,024 page vectors of 128 numbers, MaxSim; pooling keeps most of the quality | arxiv.org/abs/2407.01449 |
| FLUX.2 [dev] | 32 billion parameters, flow matching, non-commercial licence | model card on huggingface.co |
| EU AI Act, Article 50 | transparency duties apply since 2 August 2026; marking of generated content for older systems since 2 December 2026 | artificialintelligenceact.eu, law firm notes (not checked in the Official Journal) |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s14-m01` Vision-Language Models & Image Understanding (5) | **Vision-Language Models** → l01 pixels to tokens · l02 connecting to a language model · l03 resolution and positions · **Image Understanding** → l04 boxes, points, crops · l05 does it really see? |
| `s14-m02` OCR & Document Intelligence (4) | **OCR & Document Intelligence** → l01 preparing · l02 reading a line, CTC · l03 vision models on pages · l04 checked fields |
| `s14-m03` Speech (5) | **Speech-to-Text** → l01 spectrogram · l02 Whisper · l03 live, and measuring · **Text-to-Speech** → l04 text to sound · l05 a voice in time |
| `s14-m04` Audio, Video & Multimodal Embeddings (6) | **Audio Understanding** → l01 sounds · l02 speakers · **Video Understanding** → l03 frames · l04 moments · **Multimodal Embeddings** → l05 one space · l06 searching with pictures |
| `s14-m05` Image Generation, Diffusion & Multimodal RAG (6) | **Image Generation Models** → l01 families, latents · l02 ordering and checking · **Diffusion Models** → l03 noise · l04 samplers, guidance, flow · **Multimodal RAG** → l05 three ways · l06 answers from pages |

Total: 26 lessons, 5 module exams (21 questions + 3 challenges each), `stage14-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 14 adds |
|---|---|---|
| Patches = convolution with stride | `s04-m03-l01`, `l02` | the whole encoder, token counts, merging |
| Cross-attention | `s04-m04-l01`, `l02` | against a projector: cost, where pictures enter |
| RoPE | `s06-m03-l03` | three axes for time, height, width |
| Images and audio through APIs | `s07-m03-l07`, `l08` | why the rules are as they are; grounding, crops |
| Layout, tables, quality gate | `s10-m01-l04`, `l05` | scans: OCR, CTC, vision models, evidence per field |
| CLIP loss | `s04-m02-l03` | use: zero-shot, modality gap, search |
| MaxSim, thresholds, nDCG | `s09-m01-l03`, `s09-m02` | page pictures, mixed collections |
| U-Net, transposed convolution | `s04-m03-l03`, `l04` | their place in diffusion |
| Paired statistics, judges | `s08-m05-l04`, `l05` | blind baselines, character and word errors |
| Faithfulness, evidence recall | `s10-m05` | evidence as a page region |

Left to later stages: evaluation platforms (15), serving multimodal models (16), deepfakes and law in depth (20).

## Promises to honour

Patches and projectors (`s04-m03-l01`, `l02`, `l04`), U-Nets (`s04-m03-l03`, `l04`), cross-attention as conditioning (`s04-m04-l01`, `l02`), CLIP (`s04-m02-l03`), few labels with pretrained encoders (`s04-m05-l04`), interpolation between latent vectors (`s02-m01-l02`), Whisper (`s06-m01-l05`), rotary positions for images and video (`s06-m03-l03`), pixels to vectors (`s07-m03-l07`), searching with pictures, described diagrams (`s10-m01-l04`).

## Projects (`content-src/projects-stage14.yaml`)

1. `s14-p1` A Document Reader That Knows Its Limits (after `s14-m02`)
2. `s14-p2` Minutes from a Recording (after `s14-m04`)
3. `s14-final` Ask Your Pages, Pictures and Recordings (after `s14-m05`)
