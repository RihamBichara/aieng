# Stage 15 plan: AI Evaluation & Testing

_Written 25 December 2026, before the lessons. Source of truth for structure: `content-src/curriculum.yaml` → `stage15`._

## Audience and approach

Riham has met evaluation in nearly every stage: metrics and intervals (Stage 2), graders, judges and paired tests (Stage 8), search measures (Stage 9), evidence recall and faithfulness (Stage 10), agents and pass^k (Stage 11), release gates (Stage 13), blind baselines (Stage 14). Stage 15 must not repeat them. It adds what was missing each time: **planning** an evaluation, **trusting** the instruments, and **running** it for years, before and after release.

Same lesson standard as Stage 14: 10 sections + quiz, 2–3 runnable examples, 3 auto-checked exercises, 6 quiz questions, one predict and one flow widget, ≤ 26 KB.

**Browser vs local.** All exercises rebuild the mechanism in NumPy or plain Python. Models, judges, raters and users are simulated, with stated rules. Library code (pytest, Hypothesis, Inspect AI, DeepEval, Ragas, Phoenix, scikit-learn, OpenTelemetry) is `norun`, checked locally with fake models. No paid API is called.

## Facts (checked 25 December 2026)

| Topic | Fact | Source |
|---|---|---|
| OpenAI Evals | API and dashboard, datasets, prompt optimiser and graders shut down on 30 November 2026; OpenAI refers to Promptfoo | developers.openai.com (deprecations, guides/evals) |
| SWE-bench Verified | OpenAI stopped reporting it: at least 59.4% of the audited hard problems (27.6% of the set) had flawed tests, plus contamination; later it also withdrew its advice to use SWE-bench Pro (about 30% of tasks broken) | openai.com (two posts, read as search extracts), epoch.ai |
| Judges | in one study with five judge models, style bias was the largest (0.10–0.76), position bias at most 0.04; best agreement with people 71%, κ = 0.549 | arxiv.org/abs/2604.23178 |
| Why models invent | training and most evaluations reward guessing over admitting uncertainty | arxiv.org/abs/2509.04664 |
| Semantic entropy | entropy over meanings, not wordings; needs several answers per question | Nature 2024 (Farquhar et al.), arxiv.org/abs/2406.15927 |
| Telemetry | GenAI conventions moved to a repository of their own; event `gen_ai.evaluation.result`, status "development" | github.com/open-telemetry/semantic-conventions-genai |
| EU AI Act | obligations for stand-alone high-risk systems apply from 2 December 2027, in products from 2 August 2028 | europarl.europa.eu, law firm notes (not checked in the Official Journal) |

**Versions run locally** (Python 3.11, four separate venvs): inspect-ai 0.3.298, pytest 9.2.0, Hypothesis 6.179.0, scikit-learn 1.9.1, SciPy 1.17.1; deepeval 4.3.7; ragas 0.4.4; arize-phoenix-evals 5.1.2, langfuse 5.3.0, opentelemetry-sdk 1.46.2, krippendorff 0.9.0.

## Topic tree → lessons → modules

| Module | Roadmap leaf → lessons |
|---|---|
| `s15-m01` Why Evaluate, and Testing the Code (4) | **Why AI Evaluation Matters** → l01 what a demo doesn't show · l02 from a goal to a plan · **Unit & Integration Testing** → l03 unit tests around a model · l04 integration tests with real models |
| `s15-m02` Judges and Data (5) | **LLM-as-a-Judge** → l01 building a judge · l02 can you trust it? · **Golden Datasets** → l03 a golden dataset · **Evaluation Datasets** → l04 a sample of reality · l05 public benchmarks |
| `s15-m03` Judging Answers (6) | **Model Accuracy** → l01 comparing answers · l02 confidence · **Faithfulness & Groundedness** → l03 is it in the source? · **Relevance & Context Precision** → l04 on topic · **Hallucination Detection** → l05 without a source · l06 a detector in operation |
| `s15-m04` RAG, Agents and People (5) | **RAG Evaluation** → l01 which number means what? · **Agent Evaluation** → l02 where did it go wrong? · l03 simulated users · **Human Evaluation** → l04 guidelines and agreement · l05 many raters |
| `s15-m05` Evaluation in Operation (5) | **Regression Testing** → l01 what got worse? · l02 a suite for every change · **Online & Offline Evaluation** → l03 do offline numbers predict reality? · l04 experiments with users · **Evals & Observability** → l05 traces that can be judged |

Total: 25 lessons, 5 module exams (21 questions + 3 challenges each), `stage15-final` (40 + 4), 3 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 15 adds |
|---|---|---|
| pytest, mocks, coverage | `m12` | properties, metamorphic tests, mutation of a test suite, bands for pass rates |
| Fakes, recordings | `s07-m05-l06`, `s12-m05-l04` | which level for which error; age of recordings |
| Test sets, slices | `s08-m05-l03` | gold answers with key facts, disputes, sampling with weights |
| Judges, kappa, corrected rates | `s08-m05-l04` | writing and versioning a judge, evidence, scales, panels, drift, uncertainty of the correction |
| McNemar, bootstrap, power | `s08-m05-l05` | used, not explained again |
| nDCG, evidence recall, claims | `s09-m02-l05`, `s10-m05` | average precision, windows, contradiction, comparing tools |
| Agents: state, rules, pass^k | `s11-m05-l03`, `l04` | first error, process of elimination, simulated users |
| Release gate, non-inferiority | `s13-m05-l04` | flips, bisecting, selecting tests, sequential tests, cost |
| Canary | `s08-m04-l02` | proxies, interleaving, CUPED, logged choices |
| Traces | `s11-m01-l02`, `s11-m04-l01` | sampling traces for evaluation, alarms, from trace to test |

Left to later stages: operating tracing and dashboards (18), attacks and red teaming in depth (20).

## Promises to honour

Correlation of judge and people, scores as regression (`s02-m03-l11`, `s02-m04-l18`); embedding similarity as a measure (`s02-m01-l07`); clusters that show what to test (`s02-m04-l04`); natural distribution (`s05-m02-l03`); Simpson's paradox and judge length (`s03-m04-l03`); labels out of free text (`s03-m02-l04`); token F1 over spans (`s05-m04-l07`); contamination by n-grams (`s03-m07-l07`, `s06-m04-l01`); pinned versions and evaluation cache (`s03-m07-l02`, `l09`, `s05-m04-l01`); duplicates in distributed evaluation (`s05-m05-l01`); judges and win rates (`s06-m04-l05`); success rates for models, routers and fallbacks, schedulers and batches (`s07-m04-l05`, `s07-m05-l01`, `l03`–`l05`); whole evaluation systems (`s08-m05-l03`); tests for what types can't check (`s12-m02-l04`), quality behind test models (`s12-m03-l03`); conversation analytics (`s03-m05-l05`).

## Projects (`content-src/projects-stage15.yaml`)

1. `s15-p1` An Evaluation You Can Defend (after `s15-m02`)
2. `s15-p2` A Hallucination Detector with a Price (after `s15-m03`)
3. `s15-final` The Evaluation System of a Product (after `s15-m05`)
