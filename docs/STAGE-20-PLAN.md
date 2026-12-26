# Stage 20 plan: AI Security & Responsible AI

_Written 26 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage20`._

## Audience and approach

Riham can build, evaluate and operate AI applications and run them in a cloud (Stages 7 to 19). Security has come up in many places. Stage 20 brings it together and goes deeper: what an attacker wants, what a defence is really worth, what happens to personal data, where a model comes from, whom it treats worse, why it decides something, and which rules apply.

**Defensive only.** Attacks are described as far as a defender needs them: by family, with harmless toy targets. No working jailbreak texts, no tools for attacking other people's systems.

Same lesson standard as Stage 19: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB (aim: 20).

**Browser vs local.** Exercises rebuild the mechanism in plain Python or NumPy (labels that travel, redaction, key hierarchy, pickle scanner, manifest check, adversarial steps, Shapley values, release gate). Simulated models and attackers have stated rules. One `norun` block per lesson shows a real tool or format, run in a scratch environment (Python 3.11) where possible.

## Facts (checked 26 December 2026)

| Topic | Fact | Source |
|---|---|---|
| OWASP Top 10 for LLM Applications 2026 | LLM01 Prompt Injection, 02 Sensitive Information Disclosure, 03 Excessive Agency, 04 Supply Chain, 05 Data and Model Poisoning, 06 Unbounded Consumption, 07 Misinformation, 08 Hidden Context Exposure (was System Prompt Leakage), 09 Vector and Embedding Weaknesses, 10 Improper Output Handling | genai.owasp.org |
| Adaptive attacks | 12 published defences broken, most with success rates above 90%, although most had reported nearly zero | "The Attacker Moves Second", arXiv 2510.09023, USENIX Security 2026 |
| EU AI Act dates | prohibitions and AI literacy 2 February 2025; general-purpose models 2 August 2025; transparency (Article 50) 2 August 2026; new prohibition (sexual content without consent) and end of the transition for marking 2 December 2026; high risk by Annex III **2 December 2027**, in products (Annex I) **2 August 2028** | digital-strategy.ec.europa.eu, ai-act-service-desk.ec.europa.eu |
| Digital Omnibus | Regulation (EU) 2026/1744, in force since 27 July 2026. EUR-Lex timed out, so its text wasn't read | same |
| Fines | up to 35 million euros or 7% (prohibitions), 15 million or 3% (most other duties) | usercentrics.com (secondary) |
| NIST AI RMF | four functions: govern, map, measure, manage; profile for generative AI (AI 600-1) from July 2024; a revision is under way, its status is unclear | nist.gov, secondary |
| Safety classifiers | Llama Guard 4: 14 categories (S1–S14), based on MLCommons' hazards | developer.meta.com |
| Model signing | OpenSSF Model Signing: a signature over a manifest of all files; `model-signing` 1.1.1 | openssf.org, installed |
| Versions used | presidio 2.2.366, safetensors 0.8.0, picklescan 1.0.5, fairlearn 0.15.0, shap 0.51.0, scikit-learn 1.9.1, cryptography 50.0.2, cyclonedx-python-lib 11.14.0, defusedxml 0.7.1, nh3 0.3.8 | installed |

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s20-m01` Attacks Through Text (5) | **Prompt Injection** → l01 map and hidden channels · l02 labels that travel · l03 attackers who learn · **Jailbreak Attacks** → l04 families and conversations · l05 red teams in numbers |
| `s20-m02` Data That Must Not Get Out (7) | **Data Leakage** → l01 ways out · l02 what the model remembers · **Sensitive Data Protection** → l03 keys · l04 retention and deletion · **PII Detection & Redaction** → l05 finding · l06 replacing and restoring · l07 anonymity |
| `s20-m03` Tools, Walls and Foreign Models (6) | **Tool Execution Security** → l01 capabilities · l02 outputs that bite · **Sandboxed Execution** → l03 walls · l04 a workspace · **Model Supply Chain Security** → l05 files that run code · l06 origin |
| `s20-m04` Attacked, Unfair, Unexplained (6) | **Adversarial Attacks** → l01 tiny changes · l02 poison · **Bias & Fairness** → l03 definitions · l04 language models and remedies · **Explainability** → l05 contributions · l06 looking inside |
| `s20-m05` Rules and Guardrails (4) | **AI Governance** → l01 which rules · l02 evidence and incidents · **Guardrails & Content Safety** → l03 guards at both doors · l04 checking a stream |

Total: 28 lessons, 5 module exams (21 questions + 3 challenges each), `stage20-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 20 adds |
|---|---|---|
| Injection, marking, screening, taint | `s08-m04-l03` to `l05` | invisible channels, two-dimensional labels, attackers with a budget |
| Agent threats, permissions, attack tests | `s11-m05-l05`, `l06` | a ranked threat model, capabilities that can only shrink, success after k attempts |
| Sandboxes, containers | `s11-m02-l04`, `s19-m03-l02` | what each wall stops, archives, what may leave the workspace |
| API attacks, SSRF | `s17-m04-l05`, `l06` | output in tables, XML, terminals; tests that generate attacks |
| Pickle, safetensors, `trust_remote_code` | `s05-m03-l04`, `s05-m04-l01` | reading pickle opcodes, manifests, signatures, admission rules |
| Masking with patterns, NER offsets | `s03-m07-l08`, `s05-m04-l07` | checksums, joining detectors, measuring, reversible replacement |
| Tombstones, checkpoints, traces | `s09-m04-l01`, `s12-m01-l04`, `s18-m02-l03` | one deletion across all stores, with proof |
| Memorisation, canaries | `s13-m05-l04` | measuring exposure, membership inference, differential privacy |
| Thresholds, base rates | `s15-m03-l06` | one threshold per category, two languages, streams |
| Release gates | `s18-m05-l03` | evidence for a law, a log that shows changes |
| Licences, overview of the AI Act | `s06-m05-l07` | classes, roles, dates |

Left to later stages: designing whole platforms (21).

## Promises to honour

From Stage 3: `allow_pickle`, missing data by group, PII beyond patterns, formulas in CSV, hardened XML, governance of sources. Stage 4: imbalanced multi-label moderation, saliency, attention isn't a reason, heads and residual stream, bias in embeddings. Stage 5: hooks, pickles, `trust_remote_code`, NER offsets. Stage 6: special tokens, AI Act. Stage 7: injection in depth, a gateway that sees everything. Stage 8 and 9: rights at each fetch, real deletion. Stage 11: when supervision is mandatory. Stage 12: deleting threads. Stage 13: rights and deletion. Stage 17: automatic security tests, checking streams. Stage 18: records the law asks for, storage time for traces.

## Projects (`content-src/projects-stage20.yaml`)

1. `s20-p1` The Assistant Nobody Can Turn (after `s20-m03`)
2. `s20-p2` A Second Look at a Decision (after `s20-m04`)
3. `s20-final` Ready for the Audit (after `s20-m05`)
