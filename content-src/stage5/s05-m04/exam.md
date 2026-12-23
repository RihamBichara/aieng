@@meta
id: s05-m04-exam
title: "Hugging Face Transformers, Datasets & Tokenizers Exam"

@@section intro
This exam checks whether you can use the Hugging Face stack correctly: the Hub, configs, revisions and Auto classes; model heads, outputs, masks and generation; the Trainer, its arguments and data collators; Datasets with batched maps, caching and streaming; preparing text for training (lengths, `group_texts`, packing); the tokenizer pipeline; and offsets, label alignment and long documents.

- **Part A:** 21 questions across all 7 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s05-m04-l01
What does `"model_type": "llama"` in `config.json` determine?

@@options
- The licence of the model
+ Which config class (and, through the Auto classes, which model class) `from_pretrained` uses
- The tokenizer's vocabulary
- The default dtype
@@explain
Auto classes are registries keyed by `model_type` and config classes.

@@quiz x2 type=mc lesson=s05-m04-l01
A config has `vocab_size=32000, hidden_size=2048, num_hidden_layers=16, intermediate_size=5632, num_attention_heads=16, num_key_value_heads=16`, untied embeddings and a LLaMA-style block. Roughly how large are its bf16 weights?

@@options
- About 0.5 GB
+ About 1.9 GB
- About 3.8 GB
- About 7.6 GB
@@explain
Per layer 4·d² + 3·d·5632 + 2d ≈ 51.4 M; × 16 ≈ 823 M, plus 2 × 32,000 × 2,048 ≈ 131 M for the embeddings and the untied head: ≈ 0.95 B parameters ≈ 1.9 GB in bf16.

@@quiz x3 type=scenario lesson=s05-m04-l01
An evaluation you ran last month can't be reproduced: the same script now gives different numbers. It loads `AutoModelForCausalLM.from_pretrained("org/model")`. What's the most likely cause and fix?

@@options
- Random seeds; set them
+ The repo's `main` branch was updated; pin `revision=<commit hash>` for the model and the tokenizer
- The Hub cache is corrupt
- The GPU changed
@@explain
Unpinned `main` silently follows the owner's updates.

@@quiz x4 type=mc lesson=s05-m04-l02
What happens when you pass `labels=input_ids` to a Hugging Face causal LM?

@@options
- The model predicts each token from itself
+ It computes next-token cross-entropy by shifting internally (logits at t vs labels at t+1), ignoring positions labelled `-100`
- It raises an error unless labels are shifted
- It computes a classification loss
@@explain
Don't shift the labels yourself.

@@quiz x5 type=predict lesson=s05-m04-l02
```python norun
import numpy as np
mask = np.array([[0, 0, 1, 1, 1], [1, 1, 1, 1, 1]])
pos = np.where(mask == 0, 1, mask.cumsum(-1) - 1)
print(pos[0].tolist(), pos[1].tolist())
```

@@options
+ `[1, 1, 0, 1, 2] [0, 1, 2, 3, 4]`
- `[0, 1, 2, 3, 4] [0, 1, 2, 3, 4]`
- `[0, 0, 0, 1, 2] [0, 1, 2, 3, 4]`
- `[1, 1, 1, 2, 3] [0, 1, 2, 3, 4]`
@@explain
With left padding, real tokens are numbered from 0; padding positions get a dummy value.

@@quiz x6 type=debug lesson=s05-m04-l02
Batched generation with a GPT-2 model gives sensible output for the longest prompt and garbage for shorter ones. The tokenizer uses `pad_token = eos_token` and default settings. What's the fix?

@@options
- Increase `max_new_tokens`
+ Set `tokenizer.padding_side = "left"` and pass the `attention_mask` to `generate()`
- Use `num_beams=4`
- Remove the pad token
@@explain
Right padding puts pad tokens between short prompts and their continuations.

@@quiz x7 type=mc lesson=s05-m04-l03
`per_device_train_batch_size=4`, `gradient_accumulation_steps=16`, one GPU, 64,000 training examples, 2 epochs. How many optimiser steps does the Trainer run?

@@options
- 32,000
+ 2,000
- 1,000
- 500
@@explain
16,000 micro-batches per epoch ÷ 16 = 1,000 steps per epoch, 2,000 in total (effective batch 64).

@@quiz x8 type=debug lesson=s05-m04-l03
A causal LM fine-tuned with `DataCollatorForLanguageModeling(tok, mlm=False)` and `tok.pad_token = tok.eos_token` never stops generating. Why?

@@options
- The learning rate was too high
+ The collator sets labels to `-100` wherever the token equals the pad id, which also masks every real EOS, so the model is never trained to emit EOS
- `mlm=False` disables training
- The tokenizer must pad on the left for training
@@explain
Use a dedicated pad token or build labels from the attention mask.

@@quiz x9 type=mc lesson=s05-m04-l03
What does `load_best_model_at_end=True` require?

@@options
- `bf16=True`
+ Evaluation and saving on matching schedules (`eval_strategy` and `save_strategy`), plus a `metric_for_best_model` (default: the evaluation loss)
- `save_total_limit=1`
- A test dataset
@@explain
The Trainer can only reload a checkpoint it saved at an evaluation point.

@@quiz x10 type=mc lesson=s05-m04-l04
Why are `datasets` transforms cached between runs of the same script?

@@options
- Results are stored on the Hub
+ Each result is stored in a cache file named after a fingerprint computed from the parent dataset's fingerprint and a hash of the transform and its arguments; the same pipeline produces the same fingerprints
- Python caches function calls automatically
- Arrow compresses repeated data
@@explain
Changing the function or its arguments changes the fingerprint and forces recomputation.

@@quiz x11 type=predict lesson=s05-m04-l04
```python norun
from datasets import Dataset
ds = Dataset.from_dict({"text": ["a b", "c d e"]})
out = ds.map(lambda b: {"n": [len(t.split()) for t in b["text"]]}, batched=True)
print(out.column_names, list(out["n"]))
```

@@options
+ `['text', 'n'] [2, 3]`
- `['n'] [2, 3]`
- `['text', 'n'] [5]`
- `['text'] [2, 3]`
@@explain
Without `remove_columns`, existing columns are kept and the new column is added (same number of rows).

@@quiz x12 type=scenario lesson=s05-m04-l04
You need 50,000 examples from a multi-terabyte Hub corpus to build a small training set, on a machine with 200 GB of disk. What do you do?

@@options
- `load_dataset(name)` then `select`
+ `load_dataset(name, split="train", streaming=True)`, shuffle with a buffer, `take(50_000)`, and save the result with `Dataset.from_list(...)` / `save_to_disk`
- Download all Parquet files and delete most of them
- Use `num_proc=64`
@@explain
Streaming downloads only what you iterate over.

@@quiz x13 type=mc lesson=s05-m04-l05
What is the main reason to append an EOS token to each document before `group_texts`?

@@options
- To make blocks the same length
+ So the model sees document boundaries and learns to predict the end of a text, which it needs to stop generating
- Because tokenizers require it
- To avoid dropping the remainder
@@explain
Blocks still span documents; the EOS marks the boundary.

@@quiz x14 type=predict lesson=s05-m04-l05
```python norun
docs = [[1, 2], [3, 4, 5], [6]]
stream = [t for d in docs for t in d + [0]]
block = 3
print([stream[i:i + block] for i in range(0, len(stream) // block * block, block)])
```

@@options
+ `[[1, 2, 0], [3, 4, 5], [0, 6, 0]]`
- `[[1, 2, 3], [4, 5, 6]]`
- `[[1, 2, 0], [3, 4, 5], [0, 6]]`
- `[[1, 2], [3, 4, 5], [6]]`
@@explain
9 tokens with EOS separators, cut into three full blocks of 3.

@@quiz x15 type=scenario lesson=s05-m04-l05
You pack short chat examples into 2,048-token rows for supervised fine-tuning, without any other change. A reviewer objects. What's their point, and the fix?

@@options
- Packing is never allowed in fine-tuning
+ Without boundaries each example attends to unrelated earlier examples in the row and positions don't start at 0; use position ids that restart per example and a block-diagonal (per-document) attention mask, which padding-free packing collators provide
- Rows must be 512 tokens
- Packing changes the tokenizer
@@explain
Packing is fine and efficient when boundaries are respected.

@@quiz x16 type=mc lesson=s05-m04-l06
Which statement about WordPiece is true?

@@options
- It can't produce `[UNK]`
+ It encodes each word greedily with the longest matching vocabulary piece, marks continuations with `##`, and turns the whole word into `[UNK]` if some part can't be matched
- It operates on raw bytes
- It marks spaces with `Ġ`
@@explain
Byte-level BPE (GPT-2) uses `Ġ` and has no unknown token.

@@quiz x17 type=predict lesson=s05-m04-l06
```python norun
from transformers import AutoTokenizer
tok = AutoTokenizer.from_pretrained("bert-base-uncased")
enc = tok("How old are you?", "I am fine.")
print(enc["token_type_ids"])
```

@@options
+ `[0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1]`
- `[0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]`
- `[1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]`
- `[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]`
@@explain
`[CLS] how old are you ? [SEP]` are segment 0 (7 tokens); `i am fine . [SEP]` are segment 1 (5 tokens).

@@quiz x18 type=debug lesson=s05-m04-l06
After adding 20 domain-specific tokens to a tokenizer, training crashes on the GPU with a device-side assertion in the embedding layer. What did you forget?

@@options
- To lowercase the new tokens
+ `model.resize_token_embeddings(len(tokenizer))`
- To retrain the tokenizer from scratch
- To set `padding_side`
@@explain
New ids exceed the embedding table until it's resized.

@@quiz x19 type=mc lesson=s05-m04-l07
In token classification with "first sub-word" labelling, which tokens get the label `-100`?

@@options
- Only padding
+ Special tokens, padding and every sub-word after the first one of each word
- The first sub-word of each word
- Every token labelled `O`
@@explain
Each word is then scored exactly once.

@@quiz x20 type=mc lesson=s05-m04-l07
With `max_length=384`, a 10-token question (plus 3 special tokens) and `stride=128`, how far apart are the starts of consecutive context windows?

@@options
- 384 tokens
- 128 tokens
+ 243 tokens
- 371 tokens
@@explain
Each window holds 384 − 13 = 371 context tokens and overlaps the previous one by 128, so it starts 371 − 128 = 243 tokens later.

@@quiz x21 type=scenario lesson=s05-m04-l07
A PII-redaction service uses a token-classification model. It must replace detected names in the original text with `[NAME]`, preserving everything else exactly. What do you use to know which characters to replace?

@@options
- `tokenizer.decode` of the predicted tokens
+ The fast tokenizer's `offset_mapping` (character spans in the original text) for the tokens of each predicted entity, merged per entity
- The `word_ids` alone
- Regular expressions on the decoded text
@@explain
Decoding normalised tokens loses case, accents and spacing; offsets point at the original characters.

@@exercise c1 level=challenge lesson=s05-m04-l02 title="Beam search with a length penalty"
Write `beam_search(next_logprobs, prompt, num_beams, max_new_tokens, eos_id, length_penalty=1.0)`.

- `next_logprobs(seq)` returns a 1-D NumPy array of **log-probabilities** for the next token given the token list `seq`.
- Keep up to `num_beams` live hypotheses, starting from `[prompt]` with score 0. At each step, extend every live hypothesis by every token, with score = parent score + log-probability; sort all candidates by score (highest first; ties broken by the token sequence, lexicographically smaller first) and walk down the list: a candidate ending in `eos_id` moves to the **finished** list, any other becomes a live hypothesis for the next step, until `num_beams` live hypotheses have been chosen.
- Stop after `max_new_tokens` steps (or when there are no live hypotheses); then add the remaining live hypotheses to the finished list.
- Each finished hypothesis is ranked by `score / (n_generated ** length_penalty)`, where `n_generated` counts generated tokens (including EOS). Return `(best_sequence, best_normalised_score)`; ties go to the hypothesis that finished first.

@@starter
import numpy as np

def beam_search(next_logprobs, prompt, num_beams, max_new_tokens, eos_id, length_penalty=1.0):
    pass
@@check
import numpy as np
EOS = 3
def lp(seq):
    last = seq[-1]
    table = {0: [0.0, 0.6, 0.4, 0.0], 1: [0.0, 0.0, 0.1, 0.9], 2: [0.0, 0.5, 0.0, 0.5]}
    p = np.array(table.get(last, [0.25] * 4))
    with np.errstate(divide="ignore"):
        return np.log(p)
seq1, s1 = beam_search(lp, [0], num_beams=1, max_new_tokens=5, eos_id=EOS)
assert seq1 == [0, 1, 3] and np.isclose(s1, (np.log(0.6) + np.log(0.9)) / 2), (seq1, s1)
seq2, s2 = beam_search(lp, [0], num_beams=2, max_new_tokens=5, eos_id=EOS, length_penalty=1.0)
assert seq2 == [0, 1, 3], seq2
seq3, s3 = beam_search(lp, [0], num_beams=2, max_new_tokens=5, eos_id=EOS, length_penalty=0.0)
assert seq3 == [0, 1, 3] and np.isclose(s3, np.log(0.6 * 0.9))
def lp2(seq):
    if len(seq) == 1:
        return np.log(np.array([1e-9, 0.55, 0.45 - 2e-9, 1e-9]))
    if seq[-1] == 1:
        return np.log(np.array([1e-9, 0.34, 0.33, 0.33 - 2e-9]))
    if seq[-1] == 2:
        return np.log(np.array([1e-9, 1e-9, 1e-9, 1.0 - 3e-9]))
    return np.log(np.array([1e-9, 0.5, 0.5 - 2e-9, 1e-9]))
g, _ = beam_search(lp2, [0], 1, 3, EOS)
b, _ = beam_search(lp2, [0], 2, 3, EOS, length_penalty=0.0)
assert g[:2] == [0, 1] and b == [0, 2, 3], (g, b)
none, sc = beam_search(lambda s: np.log(np.array([0.5, 0.5, 1e-12, 1e-12])), [1], 2, 3, EOS)
assert len(none) == 4 and none[0] == 1, "without EOS, the best live hypothesis is returned after max_new_tokens"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s05-m04-l04 title="Chunking documents with a batched map"
Write `chunk_batch(batch, tokenize, max_tokens, overlap)`, a function suitable for `datasets.map(..., batched=True, remove_columns=...)`:

- `batch` is a dict with columns `"doc_id"` and `"text"` (lists);
- `tokenize(text)` returns `(token_ids, offsets)` with character offsets into `text`;
- split each document's tokens into windows of at most `max_tokens` tokens, where each window starts `max_tokens - overlap` tokens after the previous one, and the last window ends at the document's last token (`0 <= overlap < max_tokens`, else `ValueError`); a document with no tokens yields no chunks;
- return a dict of equal-length lists: `"input_ids"` (the window's tokens), `"doc_id"`, `"chunk_index"` (0, 1, … per document), `"char_start"`, `"char_end"` (from the first token's start to the last token's end) and `"text"` (`text[char_start:char_end]`).

@@starter
def chunk_batch(batch, tokenize, max_tokens, overlap):
    pass
@@check
def tok(text):
    ids, offs, pos = [], [], 0
    for w in text.split():
        s = text.index(w, pos); ids.append(len(w)); offs.append((s, s + len(w))); pos = s + len(w)
    return ids, offs
batch = {"doc_id": ["a", "b", "c"], "text": ["w0 w1 w2 w3 w4 w5 w6", "", "x y"]}
out = chunk_batch(batch, tok, max_tokens=3, overlap=1)
assert set(out) == {"input_ids", "doc_id", "chunk_index", "char_start", "char_end", "text"}
assert len({len(v) for v in out.values()}) == 1, "all columns have the same length"
assert out["doc_id"] == ["a", "a", "a", "c"] and out["chunk_index"] == [0, 1, 2, 0]
assert out["text"] == ["w0 w1 w2", "w2 w3 w4", "w4 w5 w6", "x y"], out["text"]
assert out["char_start"][1] == 6 and out["char_end"][1] == 14 and out["input_ids"][3] == [1, 1]
o2 = chunk_batch({"doc_id": [1], "text": ["a b c d e f g h"]}, tok, 4, 0)
assert o2["text"] == ["a b c d", "e f g h"]
o3 = chunk_batch({"doc_id": [1], "text": ["a b c d e"]}, tok, 4, 2)
assert o3["text"] == ["a b c d", "c d e"], o3["text"]
for bad in (3, -1):
    try:
        chunk_batch(batch, tok, 3, bad)
        raise AssertionError("bad overlap must raise ValueError")
    except ValueError:
        pass
assert chunk_batch({"doc_id": [], "text": []}, tok, 3, 1) == {"input_ids": [], "doc_id": [], "chunk_index": [], "char_start": [], "char_end": [], "text": []}
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s05-m04-l07 title="NER decoding with averaged sub-word scores"
Write `decode_ner(logits, word_ids, offsets, text, id2label)` implementing the "average" aggregation strategy:

- `logits` has shape `(T, C)` (one row per token); `word_ids` and `offsets` are per token (`None` word ids for special tokens);
- convert logits to probabilities with a softmax per token; for each word, **average the probabilities** over its tokens, pick the label with the highest average (`id2label` maps label ids to BIO strings), and record that average probability as the word's score; the word's span runs from its first token's start to its last token's end;
- merge words into entities with BIO rules (`B-X` starts an entity; `I-X` continues an entity of type X, otherwise starts one; `O` ends it);
- return a list of dicts `{"type", "start", "end", "text", "score"}` where `score` is the **mean** of the words' scores in that entity.

@@starter
import numpy as np

def decode_ner(logits, word_ids, offsets, text, id2label):
    pass
@@check
import numpy as np
id2label = {0: "O", 1: "B-PER", 2: "I-PER", 3: "B-LOC", 4: "I-LOC"}
text = "Ada Lovelace met Grace in New York"
word_ids = [None, 0, 1, 1, 2, 3, 4, 5, 6, None]
offsets = [(0, 0), (0, 3), (4, 8), (8, 12), (13, 16), (17, 22), (23, 25), (26, 29), (30, 34), (0, 0)]
L = np.full((10, 5), -2.0)
def boost(t, c, v=3.0):
    L[t, c] = v
boost(1, 1); boost(2, 2); boost(3, 0, 3.5); L[3, 2] = 3.0
boost(4, 0); boost(5, 1); boost(6, 0); boost(7, 3); boost(8, 4)
ents = decode_ner(L, word_ids, offsets, text, id2label)
got = [(e["type"], e["text"]) for e in ents]
assert got == [("PER", "Ada Lovelace"), ("PER", "Grace"), ("LOC", "New York")], got
def sm(v):
    e = np.exp(v - v.max()); return e / e.sum()
p_love = (sm(L[2]) + sm(L[3])) / 2
assert np.isclose(ents[0]["score"], (sm(L[1])[1] + p_love[2]) / 2), "average probabilities over sub-words, then over words"
assert ents[0]["start"] == 0 and ents[0]["end"] == 12 and ents[2]["start"] == 26 and ents[2]["end"] == 34
L2 = L.copy(); L2[7] = -2.0; L2[7, 4] = 3.0
assert [(e["type"], e["text"]) for e in decode_ner(L2, word_ids, offsets, text, id2label)][-1] == ("LOC", "New York"), "I-X with no open X entity starts one"
assert decode_ner(np.zeros((2, 5)), [None, None], [(0, 0), (0, 0)], "", id2label) == []
print("✓ Challenge 3 passed")
