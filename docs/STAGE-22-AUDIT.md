# Stage 22 audit: Build Real-World Projects

_Written 26 December 2026. All numbers come from tool runs on that day._

## Summary

| Item | Count | Status |
|---|---|---|
| Projects | 13, in roadmap order, with the roadmap's titles | written, built, shown in the browser |
| Required for completion | 5: `s22-p3`, `s22-p5`, `s22-p11`, `s22-p12`, `s22-p13` | confirmed when the build was started; one field per project |
| Optional | 8 | marked as such, never block completion |
| Requirements / milestones / acceptance criteria / review items | 84 / 65 / 70 / 39 | each project: 6–8 / 5 / 5–6 / 3 |
| Links to earlier lessons | 52 | all exist, titles compared with the link texts |
| Lessons, exams | none, as planned | |
| Private references | 5, for the hard part of each required project | all run |
| Build | `tools/build.py` | **Build OK (0 errors)** |

## Engine changes (the first since Stage 5)

| Place | Change |
|---|---|
| `stageStats` | if a stage marks projects as `required: true`, only those count; without marks, all count as before |
| stage page, projects page, project page | "Required projects" and "Optional projects" apart; "5 required projects (0/5)" |
| recommendations | required projects first; optional ones once these are done |
| dashboard | a stage of projects only shows its projects, not "0/0 lessons"; the count of lessons covers all stages there |
| sidebar | list of projects; no link to a final exam if the stage has none |
| `#/final-exam/22` | says that the stage has no final exam and links to the projects |
| project cards | "After Stages 10 and 18" when the modules belong to other stages |
| settings | the text about completion mentions required projects |
| `tools/build.py` | reports unknown fields, unknown stages in `draws`, project titles that differ from the roadmap (stages without modules), and a stage in which no project is required |

## Verification runs

| Check | Result |
|---|---|
| Stages 1–21, old engine against new | **189 comparisons** (21 stages × 9 random states of progress), of `stageStats` and recommendations: **0 differences**; 48 of them with a complete stage |
| Completion of Stage 22 | right in all 6 cases: no project, 4 of 5, 5 of 5, the 8 optional ones only, all 13, one criterion missing |
| Recommendations | first the 5 required, then the 8 optional projects |
| Planted mistakes in a copy | wrong title, unknown field, unknown stage, no required project: **all 4 reported** |
| Comparison with the backup | only `app/app.js`, `tools/build.py`, `curriculum.yaml` (0 lines removed), `data/curriculum.js`, the new project file, and documents differ |
| Regression, Stage 21, locally | 135 items, 0 failed; 19 exam challenges, 0 problems |
| Regression, Stage 21, browser | 154 jobs, 0 failed, 0 starters pass, a mismatched solution is rejected |
| Page pass, 1024 and 375 pixels | 24 pages each (all 13 projects, stage and projects pages, dashboard, settings, parts of Stages 1, 21 and 23): no overflow, no raw markup, no script errors |
| Sign-off in the browser | refused while boxes are open; accepted afterwards; still there after a reload; withdrawn when a box is unticked |

The browser's storage was empty before testing and was cleared afterwards. Both local servers were stopped.

## Private references

In `/Users/rihambichara/Documents/aieng-private/reference/stage22/`, never shipped. They use scripted models and no outside services.

| File | Shows |
|---|---|
| `p03_rag.py` | deleted pages vanish from index and cache; two switches of the index during questions with 0 errors and 0 mixtures; a gate with three results |
| `p05_support.py` | attacks leave the database unchanged; approval bound to the amount; one refund in spite of a crash and repeats; removing any of 5 rules is noticed |
| `p11_tuning.py` | an unchanged run trains nothing; a planted test example stops the run; side effects lead to rejection; a resumed run equals an uninterrupted one |
| `p12_eval.py` | with 200 cases: false alarms 1.5%, a loss of 10 points found in 99.9%; with 30 cases mostly "can't tell"; 20 looks during a run raise false alarms from 2.2% to 5.8% |
| `p13_saas.py` | payment events in every order and repeated; a missing customer filter is noticed in each of 4 stores; deletion across all stores |

The figures of `p12` hold for its stated simulation (5% of the cases flip by chance), not in general.

## Facts checked on the web (26 December 2026, search extracts)

| Fact | Source |
|---|---|
| Kubernetes documentation: CC BY 4.0 | [kubernetes.io](https://kubernetes.io/docs/) (footer) |
| MDN Web Docs: CC BY-SA 2.5 or later | [MDN](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license) |
| arXiv: the licence is set per paper, most don't permit redistribution | [arXiv](https://info.arxiv.org/help/license/reuse.html) |
| CORD, about 1,000 receipts: CC BY 4.0 | [GitHub](https://github.com/clovaai/cord) |
| CUAD: listed as CC BY 4.0 | [Hugging Face](https://huggingface.co/datasets/cuad) (not confirmed at the project itself) |
| AMI Meeting Corpus: signals and transcripts CC BY 4.0 | [University of Edinburgh](https://groups.inf.ed.ac.uk/ami/download) |
| SmolLM2 (135M, 360M): Apache 2.0 | [Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) |
| Qwen3 0.6B: Apache 2.0 | [Hugging Face](https://huggingface.co/Qwen/Qwen3-0.6B-Base) |
| EU AI Act, Article 50: people must be told that they're dealing with an AI system, since 2 August 2026 | [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force) |
| Recording without everyone's consent is a crime in some countries (example: Germany) | [overview](https://www.cloudtalk.io/blog/is-call-recording-legal/) (secondary) |
| Payment providers offer test environments with published test cards | [Stripe](https://docs.stripe.com/testing) |
| Free hosting changes: official pages and users' reports contradict each other | [documentation](https://huggingface.co/docs/hub/en/spaces-overview), [forum](https://discuss.huggingface.co/t/cpu-basic-quota-limit-with-only-one-space/180646) |

Because of the last line, the projects name no free host and tell the learner to read the current terms.

## Not verified / known limits

- **Nobody has built any of the 13 projects completely.** The references cover the hard parts of five, in miniature. The eight optional ones have no reference.
- **The amount of work is an estimate** and may be far off.
- **No fine-tuning run was made on the 8 GB computer.** That small models suffice there is plausible, not measured.
- Sign-off is self-assessed, as in all stages.
- The size of the AMI corpus (about 100 hours) is from memory.
- Legal remarks are pointers, not advice.
