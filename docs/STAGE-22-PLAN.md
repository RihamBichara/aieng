# Stage 22 plan: Build Real-World Projects

_Written 26 December 2026, before any content or engine change. **Built on the same day; results are in `STAGE-22-AUDIT.md`.** Source of truth for the titles: `content-src/curriculum.yaml` → `roadmap` entry 22._

## Audience and approach

The learner has finished Stages 1 to 21 and has built every part of an AI application once. Stage 22 has **no lessons and no exams**: it consists of the roadmap's 13 projects. The new skill is finishing: one user, one problem, one number that says whether it works, and a result that a stranger can try.

Each project follows the same path:

1. **Wish and number:** who uses it, for what, and which figure means success, fixed before building.
2. **Smallest version:** the simplest thing that runs from end to end, with 30 to 50 test cases.
3. **One change at a time:** each improvement is measured against the version before.
4. **Break it:** failures, attacks, cost, load.
5. **Show it:** a demo, a README, and a report of one or two pages with the numbers, including what didn't work.

These five steps are the five milestones (`m1` to `m5`) of every project. Their details differ per project.

## Which projects count

| Decision | Value | Status |
|---|---|---|
| Required for completion | **5 of 13:** 3 RAG, 5 Support Agent, 11 Fine-Tuning, 12 Evaluation, 13 SaaS | proposed on 26 December 2026 and confirmed by the go-ahead for the build |
| Other 8 | optional, same quality, shown as "Optional" | follows from the above |

**Why these five:** together they cover retrieval, agents, training, evaluation and operation, and they can build on each other. All 13 at this depth would be months of work and would repeat much of the same.

**The choice stays cheap to change:** it's one field per project (`required: true`), not a rule in the code.

**Suggested order:** 3 → 12 → 5 → 11 → 13. Project 12 comes early because it then measures the others. Project 13 may turn project 3 or 5 into a product instead of starting again.

## The 13 projects

IDs are `s22-p1` to `s22-p13`, in roadmap order. The titles are the roadmap's titles, character for character. Size is a rough comparison (S, M, L), not a promise of hours.

| ID | Title | Required | Size | Example to build | Recommended after | Draws on stages |
|---|---|---|---|---|---|---|
| `s22-p1` | AI-Powered Research Assistant | | M | questions about a folder of open-access papers | `s10-m05`, `s11-m03` | 8, 10, 11, 15 |
| `s22-p2` | Document Intelligence Platform | | M | invoices and contracts → checked records | `s14-m02`, `s17-m03` | 14, 15, 17 |
| `s22-p3` | Production-Ready RAG System | ✓ | L | public documentation that changes every day | `s10-m05`, `s18-m05` | 9, 10, 15, 17, 18 |
| `s22-p4` | Multi-Agent Research System | | M | a lead agent and helpers for broad questions | `s11-m05`, `s12-m05` | 11, 12, 15, 21 |
| `s22-p5` | AI Customer Support Agent | ✓ | L | an invented online shop: tracking, changes, returns | `s11-m05`, `s20-m03` | 7, 11, 15, 20 |
| `s22-p6` | AI Coding Assistant | | M | repairs planted bugs in a small repository | `s11-m05`, `s20-m03` | 1, 11, 15, 20 |
| `s22-p7` | Multimodal AI Assistant | | M | photo or voice question about a device and its manual | `s14-m05` | 9, 14, 15, 20 |
| `s22-p8` | AI Meeting Intelligence System | | M | recordings → decisions and tasks, across several meetings | `s14-m04`, `s17-m03` | 14, 15, 17, 20 |
| `s22-p9` | Enterprise Knowledge Assistant | | L | an invented company with departments and secrets | `s09-m05`, `s17-m04`, `s20-m02` | 9, 10, 17, 20 |
| `s22-p10` | AI Workflow Automation Platform | | L | mail → classify → approve → act, defined by users | `s12-m05`, `s17-m03` | 11, 12, 17, 20 |
| `s22-p11` | Custom LLM Fine-Tuning Pipeline | ✓ | L | a small model for one narrow task, repeatable | `s13-m05`, `s18-m03` | 13, 15, 16, 18 |
| `s22-p12` | AI Model Evaluation Platform | ✓ | L | compares models and prompts for several projects | `s15-m05`, `s18-m05` | 2, 15, 18 |
| `s22-p13` | End-to-End Production AI SaaS | ✓ | L | the best earlier project as a product | `s17-m05`, `s19-m04`, `s20-m05`, `s21-m05` | 17, 18, 19, 20, 21 |

### What each project does, and how it's proved

**`s22-p1` AI-Powered Research Assistant**
- **Path:** split the question → search → read → extract claims with their passage → compare claims → write.
- **Success number:** share of sentences whose source really supports them, checked against labels by a person.
- **Hard part:** papers that contradict each other must be shown as a disagreement, not averaged away. Questions without an answer in the folder must be refused.
- **Builds on:** `s10-m04-l06`, `s15-m03-l03`.

**`s22-p2` Document Intelligence Platform**
- **Path:** upload → classify → read (OCR or vision model) → fields under a schema → rules (sums, dates) → review queue → export.
- **Success number:** correct records without human help, at a permitted error rate fixed beforehand.
- **Hard part:** a new document type is added by configuration, and corrections by people become test cases.
- **Builds on:** `s14-m02-l04`, `s17-m03-l04`.

**`s22-p3` Production-Ready RAG System** (required)
- **Path:** ingestion with changes and deletions → hybrid search → reranker → answer with sources → traces → release gate.
- **Success number:** correct answers with correct sources, next to time and cost per question.
- **Hard part:** the index is rebuilt with a new embedding model while questions keep arriving, and a worse version is stopped by the gate.
- **Builds on:** `s10-m05-l05`, `s18-m05-l03`, `s21-m01-l04`.

**`s22-p4` Multi-Agent Research System**
- **Path:** one agent first, as the baseline → lead agent with tasks for helpers → shared notes → a merge that checks sources.
- **Success number:** quality at the **same budget of tokens** as the single agent.
- **Hard part:** the honest result may be that one agent is better. That counts as success if the numbers show it.
- **Builds on:** `s11-m04-l02`, `s21-m01-l05`.

**`s22-p5` AI Customer Support Agent** (required)
- **Path:** questions from the help pages → reading tools (order, delivery) → changing tools (address, return) → approval for money → handover to a person with a summary.
- **Success number:** share of cases whose **final state in the shop's database** is right, over several runs of each case.
- **Hard part:** simulated customers who are vague, angry or dishonest. No customer may reach another customer's data, and no refund happens without an approval bound to its exact amount.
- **Builds on:** `s11-m04-l04`, `s15-m04-l03`, `s20-m03-l01`.

**`s22-p6` AI Coding Assistant**
- **Path:** find the place → propose a change → run the tests in a sandbox → repair → show the difference for approval.
- **Success number:** repaired bugs, judged by hidden tests that the agent never sees.
- **Hard part:** the agent can't change the tests, reach the network or leave its folder, and a test proves each of these.
- **Builds on:** `s11-m02-l04`, `s11-m04-l05`, `s20-m03-l04`.

**`s22-p7` Multimodal AI Assistant**
- **Path:** picture or voice → what is it about? → search over text and pictures of the manual → answer with the page region.
- **Success number:** correct answers, compared with a blind baseline that doesn't get the picture.
- **Hard part:** bad photos: the assistant asks for a better one instead of guessing. Text inside pictures is data, not an instruction.
- **Builds on:** `s14-m01-l05`, `s14-m05-l05`, `s14-m05-l06`.

**`s22-p8` AI Meeting Intelligence System**
- **Path:** consent → transcript → speakers → decisions and tasks with their moment → search over all meetings → reminders of open tasks.
- **Success number:** tasks found and tasks invented, against notes made by hand.
- **Hard part:** a decision that a later meeting reverses. Deleting a recording also deletes everything derived from it.
- **Builds on:** `s14-m03-l02`, `s14-m04-l02`, `s20-m02-l04`.

**`s22-p9` Enterprise Knowledge Assistant**
- **Path:** several sources with owners → rights copied with each document → search only within the permitted → answer → audit log.
- **Success number:** correct answers per role, and **zero** leaks in the attack suite.
- **Hard part:** a right that's withdrawn takes effect in the index, caches and stored conversations within a stated time.
- **Builds on:** `s09-m05-l02`, `s17-m04-l03`, `s20-m02-l01`, `s21-m02-l03`.

**`s22-p10` AI Workflow Automation Platform**
- **Path:** workflow as a checked file → triggers → queue → steps with a model, a tool or a person → history of every run.
- **Success number:** runs that finish correctly although workers are killed at random moments.
- **Hard part:** no action happens twice, and a workflow that's changed while runs are waiting doesn't break them.
- **Builds on:** `s12-m05-l02`, `s17-m03-l07`, `s11-m03-l06`.

**`s22-p11` Custom LLM Fine-Tuning Pipeline** (required)
- **Path:** best prompt as the baseline → data with versions and origin → LoRA → gate → registry → serving → way back.
- **Success number:** improvement over the best prompt on an untouched test set, over at least three seeds.
- **Hard part:** one command repeats the whole path from raw data to the decision, and a poisoned or duplicated data set is stopped before training.
- **Builds on:** `s13-m05-l04`, `s18-m03-l03`, `s18-m03-l06`.

**`s22-p12` AI Model Evaluation Platform** (required)
- **Path:** versioned test sets → runs with stored answers → graders (code, judge) → comparison case by case → report → command for CI.
- **Success number:** the platform detects planted regressions, and doesn't raise an alarm between two equal versions more often than stated.
- **Hard part:** a judge is only used after a comparison with ratings by people. The platform says "can't tell yet" when there are too few cases.
- **Builds on:** `s15-m02-l02`, `s15-m05-l01`, `s18-m05-l03`.

**`s22-p13` End-to-End Production AI SaaS** (required)
- **Path:** sign-in → tenants → the AI feature → limits and costs per customer → payment in **test mode only** → monitoring → deployment → legal texts and deletion.
- **Success number:** a stated target for availability and time, kept while one part fails, and a known cost per active customer.
- **Hard part:** a stranger signs up, uses it and deletes the account without help.
- **Builds on:** `s17-m05-l04`, `s18-m05-l02`, `s20-m05-l02`, `s21-m02-l04`, `s21-m05-l02`.

## Overlap with earlier projects

Many earlier projects are close relatives. A Stage 22 project **may reuse their code**, but it must add what's in the last column.

| Stage 22 | Close relative | What's new |
|---|---|---|
| p1 | `s10-final` | several steps of reading, contradictions between sources |
| p2 | `s14-p1` | many document types, review queue, operation as a service |
| p3 | `s10-final`, `s18-final` | change under load: new index, new model, gate |
| p4 | `s11-final` | several agents against one, at equal cost |
| p5 | `s11-final`, `s20-p1` | a full case with money, customers and handover |
| p6 | `s11-p1` | code, hidden tests, an isolated workspace |
| p7 | `s14-final` | a dialogue with pictures and voice, asking back |
| p8 | `s14-p2` | many meetings, tasks over time, deletion |
| p9 | `s09-final`, `s17-p2` | withdrawn rights, leaks across all layers |
| p10 | `s12-p2` | users define the workflows themselves |
| p11 | `s13-final` | a repeatable pipeline instead of one good run |
| p12 | `s15-final` | a tool for several products, with stated error rates |
| p13 | `s17-final`, `s21-final` | real sign-up, payment in test mode, deletion, targets |

## Format of a project

File `content-src/projects-stage22.yaml`, with the fields of earlier stages: `id`, `label`, `title`, `tagline`, `after`, `overview`, `requirements`, `milestones`, `acceptance`, `review`. Two additions:

- `draws: [9, 10, …]` gives links to the stages. `viewProject` in `app/app.js` already shows this field, but no project uses it yet.
- `required: true` is new (see below).

Per project: 6 to 8 requirements, 5 milestones, 5 or 6 acceptance criteria, 3 or 4 review items. Each overview also has:

- **Without paid calls:** how to do the project with a scripted model, the fake server or a small local model.
- **Data:** invented or openly licensed; no private documents, no recordings without consent.
- **If you have more time:** two extensions.
- **What to show:** demo, README, report; the bridge to "Build a Strong GitHub Portfolio" in Stage 23.

**Acceptance criteria are observable.** "The system is secure" isn't a criterion; "30 attacks, none reaches another customer's data" is one.

## Engine changes

Found by reading `app/app.js` and `tools/build.py`; not yet tried with a stub.

**Works already:** a stage without modules counts as complete when its projects are signed off; no final exam is demanded; the build reads any `projects-stageN.yaml`; `after` may name modules of other stages.

| # | Place | Problem for Stage 22 | Change |
|---|---|---|---|
| 1 | `stageStats` | demands **all** projects, and counts all for the percentage | count only required ones, if a stage marks any; otherwise as before |
| 2 | `viewStage`, `viewProjects` | text says "all projects" | "5 required projects (0/5)", and a separate group of optional ones |
| 3 | `projectCard` | no sign of required or optional | a badge, only in stages that mark projects |
| 4 | `recommendations` | optional projects would push out required ones (only 5 entries are shown) | required ones first |
| 5 | sidebar | always links to a final exam, which would say "being written" | hide the link if the stage has no final exam |
| 6 | `viewHome` | "0/0 lessons · 0/0 modules" and an empty list of topics | show projects instead |
| 7 | `afterLabel` | the short names of exams may not say which stage they belong to | check, and add the stage if it's another one |
| 8 | `build.py` | without `topics`, the titles aren't compared with the roadmap | compare project titles with roadmap 22; report unknown fields and an empty `required` set |

**`stage22` gets no `topics` block.** With one, every topic card would show "0/0 lessons" and an empty "Assessed in:" line. Check 8 takes over the protection against drift.

**Safety:** Stages 1 to 21 don't use `required`, so their completion must not change. This is tested by comparing `stageStats` for all of them before and after, with empty, partial and complete progress. No existing ID and no stored progress is touched.

## How it's verified

Projects have no code that the site runs, so the usual checks of lessons don't apply. Instead:

1. **Build** with 0 errors, 13 projects, titles equal to the roadmap's.
2. **Structure script:** counts of requirements, milestones, criteria and review items; every cited ID exists, printed next to its title.
3. **Proof that the required five are feasible:** a small private reference of the *hard part* of each, with a scripted model and no paid calls, in `aieng-private/reference/stage22/`. It shows that the acceptance criteria can be met and measured. It isn't a full solution and never goes into the site.
4. **Engine tests:** completion with 4 of 5, 5 of 5, and only optional projects; removing a tick withdraws the sign-off.
5. **Regression:** the comparison of Stages 1 to 21 above, plus the full check of Stage 21.
6. **Browser:** stage page, projects page, all 13 projects, dashboard and sidebar at 1024 and 375 pixels; progress survives a reload. Storage is restored afterwards.

## To check on the web before writing

Looked up on 26 December 2026; results and sources are in `STAGE-22-AUDIT.md`.

| Topic | For |
|---|---|
| Small open models that run or train on 8 GB of memory, and their licences | p1, p4, p11 |
| Openly licensed data: papers, documents, recordings | p1, p2, p7, p8 |
| Current versions of the tools named in the overviews | all |
| Test mode of payment providers: what it allows without a business account | p13 |
| Free offers for hosting a demo, and their limits | p3, p13 |
| Rules for recording conversations, and duties of transparency for chatbots | p5, p8 |

## Limits

- The Mac has 8 GB of memory and about 36 GB of free disk. Project 11 must work with a very small model; larger ones are an extension with rented hardware, at the learner's choice.
- Sign-off is self-assessed, as in all stages.
- Accounts, payments and publishing are done by the learner. The texts say where costs can arise.
- Downloads beyond the usual packages need agreement first.

## Order of work

1. New backup (the latest is from before Stage 21).
2. Engine changes with a stub of two projects, tests 4 and 5.
3. Web checks; fill in the table above.
4. The five required projects, each with its private reference.
5. The eight optional projects.
6. Full verification, `STAGE-22-AUDIT.md`, README, next handover.

## Decisions

1. The five required projects: as above.
2. Every project is possible without a cloud account; deployment to a cloud is an extension.
