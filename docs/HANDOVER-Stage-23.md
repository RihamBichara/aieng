# Handover: completing the AI Engineering Academy, Stage 23

> **History.** Stage 23 is finished; for the time after it, see [`MAINTENANCE.md`](MAINTENANCE.md).

_Written 26 December 2026, after Stage 22 "Build Real-World Projects" was finished. It replaces `HANDOVER-Stages-22-to-23.md` for Stage 23 (keep that file as history; most of its rules still hold and are repeated here). Read the whole file before changing anything._

> **Older handovers:** `docs/` holds the ones for Stages 2 to 21 on (3–6 were restored from a backup on 22 December 2026). All of them are history.

---

## 0. TL;DR

- **Project:** a static website that takes Riham from Python to AI engineer. Open `index.html`, or serve the folder (Section 1.2).
  - **Real path:** `/Users/rihambichara/Documents/aieng-main`.
  - **Not a git repository.** Back up before large changes. Latest backup: `/Users/rihambichara/Documents/aieng-private/backups/aieng-main-2026-12-26-before-stage22.tgz` (it's the state **before** Stage 22, so make a new one before Stage 23). Commit only if Riham asks.
- **The site follows Riham's roadmap: 23 stages.** Stage N = roadmap section N, with the same title and topic tree (`content-src/curriculum.yaml` → `roadmap[].topics`).
- **Done:**
  - **Stage 1 Programming Fundamentals:** 183 lessons, 12 exams, a final exam, 11 projects.
  - **Stage 2 Mathematics & ML Foundations:** 73 lessons, 5 exams, a final exam, 5 projects.
  - **Stage 3 Data Engineering & Processing:** 49 lessons, 7 exams, a final exam, 4 projects.
  - **Stage 4 Deep Learning & Neural Networks:** 38 lessons, 5 exams, a final exam, 3 projects.
  - **Stage 5 Deep Learning Frameworks:** 31 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-5-PLAN.md`; audit: `docs/STAGE-5-AUDIT.md`.
  - **Stage 6 LLM Fundamentals:** 31 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-6-PLAN.md`; audit: `docs/STAGE-6-AUDIT.md`.
  - **Stage 7 LLM APIs & Model Integration:** 31 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-7-PLAN.md`; audit: `docs/STAGE-7-AUDIT.md`.
  - **Stage 8 Prompt & Context Engineering:** 29 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-8-PLAN.md`; audit: `docs/STAGE-8-AUDIT.md`.
  - **Stage 9 Embeddings & Vector Databases:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-9-PLAN.md`; audit: `docs/STAGE-9-AUDIT.md`.
  - **Stage 10 Retrieval-Augmented Generation (RAG):** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-10-PLAN.md`; audit: `docs/STAGE-10-AUDIT.md`.
  - **Stage 11 AI Agents & Agentic Systems:** 26 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-11-PLAN.md`; audit: `docs/STAGE-11-AUDIT.md`.
  - **Stage 12 AI Frameworks & Orchestration:** 24 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-12-PLAN.md`; audit: `docs/STAGE-12-AUDIT.md`.
  - **Stage 13 Model Fine-Tuning & Adaptation:** 25 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-13-PLAN.md`; audit: `docs/STAGE-13-AUDIT.md`.
  - **Stage 14 Multimodal AI Engineering:** 26 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-14-PLAN.md`; audit: `docs/STAGE-14-AUDIT.md`.
  - **Stage 15 AI Evaluation & Testing:** 25 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-15-PLAN.md`; audit: `docs/STAGE-15-AUDIT.md`.
  - **Stage 16 AI Infrastructure & Inference Engineering:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-16-PLAN.md`; audit: `docs/STAGE-16-AUDIT.md`.
  - **Stage 17 Backend Engineering for AI:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-17-PLAN.md`; audit: `docs/STAGE-17-AUDIT.md`.
  - **Stage 18 MLOps & LLMOps:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-18-PLAN.md`; audit: `docs/STAGE-18-AUDIT.md`.
  - **Stage 19 Cloud & DevOps:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-19-PLAN.md`; audit: `docs/STAGE-19-AUDIT.md`.
  - **Stage 20 AI Security & Responsible AI:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-20-PLAN.md`; audit: `docs/STAGE-20-AUDIT.md`.
  - **Stage 21 AI System Design & Architecture:** 28 lessons, 5 exams, a final exam, 3 projects. Plan: `docs/STAGE-21-PLAN.md`; audit: `docs/STAGE-21-AUDIT.md`.
  - **Engine:** all stages are open (`ALL_STAGES_OPEN = true` in `app/app.js`, Section 2). Changed in Stage 22 for the first time since Stage 5: required and optional projects, stages without modules (Section 2).
  - **Stage 22 Build Real-World Projects:** 13 projects (5 required, 8 optional), no lessons, no exams. Plan: `docs/STAGE-22-PLAN.md`; audit: `docs/STAGE-22-AUDIT.md`.
- **To do: Stage 23 Career Preparation,** the last one: guide-style lessons with quizzes, question banks, checklists and rubric exercises (Section 8). **Settle the open decisions with Riham first (Section 8.1).**
- **Never break existing progress.**
  - Progress lives in `localStorage` under `aiea.progress.v1`.
  - These IDs must never change: Stage 1 (`m01-l01`, …), Stages 2–21 (`sNN-mXX-lYY`, `sNN-mXX-exam`, `stageN-final`, `sNN-p1`, `sNN-p2`, `sNN-final`), Stage 22 (`s22-p1` … `s22-p13`).
- **Most important lessons from Stage 5** (details in Section 5):
  1. **Verify framework claims against real libraries.** A scratch virtualenv with torch/transformers caught several wrong "facts" (error texts, return types, RNG states and `weights_only`). Recipe in Section 1.4; `check_predicts.py` now supports it via `FRAMEWORK_PYTHON`.
  2. **Write the reference solution before trusting a check.** About ten expected values in checks and predict options were hand-computed wrong; every one was caught because the solution failed.
  3. **Make demos prove their prose.** Six examples printed output that didn't show what the text claimed. Re-read every sentence that interprets an output.
  4. **Stage 5 already teaches** the tokenizer pipeline and WordPiece (`s05-m04-l06`), `generate()` and logits processors (`s05-m04-l02`), the Trainer and collators (`s05-m04-l03`), packing (`s05-m04-l05`), memory budgets and ZeRO/FSDP (`s05-m03-l01`, `s05-m05-l02`), the decode roofline (`s05-m05-l04`) and FlashAttention's online softmax (`s05-m05-l05`). Stages 13 and 16 must **link back and build on these** (Section 7.3).
- **Most important lessons from Stage 6** (details in Section 5):
  1. **Use Python 3.11 for the framework venv** (Section 1.4). It gets current library versions; the system Python 3.9 doesn't.
  2. **Check NumPy re-implementations against the library** once per mechanism (GPT-2, BERT, RoPE scaling, parameter counts). It takes minutes and removes doubt.
  3. **Move the right answer in predict widgets.** The app doesn't shuffle widget options, and drafts tend to put the answer first.
  4. **Stage 6 already teaches** chat templates and assistant masks (`s06-m04-l04`), DPO/PPO/GRPO (`s06-m05-l02`–`l04`), memory and speed estimates (`s06-m05-l06`), licences (`s06-m05-l07`) and model choice with break-even (`s06-m05-l08`). Link back.
- **Most important lessons from Stage 7** (details in Section 5):
  1. **Stage 1 lesson IDs have no stage prefix** (`m10-l05`, not `s01-m10-l05`). All other stages have one (`s03-m07-l01`).
  2. **Test claims about SDKs and frameworks with a local fake server** (Section 1.4). It costs nothing and found wrong beliefs.
  3. **If a reference solution follows the spec and the check still fails, the spec itself may be wrong.** Fix the rule, don't loosen the test.
  4. **Stage 7 already teaches** the tool loop, approval and step limits (`s07-m03-l04`–`l06`), schemas and repair (`s07-m03-l01`–`l03`), prompt caching (`s07-m05-l02`), crash-safe steps (`s07-m04-l03`), routing (`s07-m05-l05`), fakes and recordings (`s07-m05-l06`) and basic FastAPI (`s07-m02-l06`). Stages 11, 12 and 17 must **link back and build on these**.
- **Most important lessons from Stage 8** (details in Section 5):
  1. **Let the solution compute expected values.** Almost every failed check was a number worked out by hand. Derive it again, then decide which side is wrong.
  2. **Assert one exact result.** An assert with two alternatives (`a or b`) usually hides that the rule isn't clear.
  3. **Say when a model is simulated,** and with which rules. A simulation shows what follows from assumptions, nothing more.
  4. **Stage 8 already teaches** BM25 (`s08-m03-l05`), packing and variety (`s08-m03-l06`), just-in-time fetching (`s08-m03-l07`), compaction (`s08-m03-l04`), memory (`s08-m05-l02`), injection defences (`s08-m04-l03`–`l05`), test sets, graders and paired statistics (`s08-m05-l03`–`l05`). Stages 9, 10, 11, 15 and 20 must **link back and build on these**.
- **Most important lessons from Stage 9** (details in Section 5):
  1. **Run every check in the browser too.** One correct solution failed only there, because NumPy is 32-bit in Pyodide.
  2. **Run database code against a real local mode** (Qdrant `:memory:`, Milvus Lite, Chroma, FAISS). It corrected several beliefs about defaults.
  3. **Go through the promises (Section 7.3) before the exams,** not at the end. One was missing until the last day.
  4. **Stage 9 already teaches** search evaluation with graded relevance (`s09-m02-l05`), thresholds (`s09-m02-l02`), exact and approximate search (`s09-m02-l04`, `s09-m03`), the five databases (`s09-m04`), filters and access rights (`s09-m05-l01`, `l02`) and hybrid search (`s09-m05-l03`, `l04`). Later stages must **link back and build on these**.
- **Most important lessons from Stage 10** (details in Section 5):
  1. **"0 failed" means nothing without the number of items.** One full run reported 0 failures because it had checked 0 items.
  2. **No threads in exercises.** They pass locally and can't be solved in the browser. Use `asyncio.gather`.
  3. **Compare a hard solution with an independent one** (a naive version, a library, random cases). It settles whether the solution or the expected value is wrong.
  4. **Stage 10 already teaches** the search loop with stopping rules (`s10-m04-l06`), corrective steps (`s10-m04-l07`), graphs (`s10-m04-l04`, `l05`), evidence recall and faithfulness (`s10-m05-l01`, `l02`), test sets (`s10-m05-l03`), caches and critical paths (`s10-m05-l04`) and release gates (`s10-m05-l05`). Stages 12, 15 and 18 must **link back and build on these**.
- **Most important lessons from Stage 11** (details in Section 5):
  1. **Check the promises of Stages 3 to 5 too.** They're only in `HANDOVER-Stages-5-to-23.md` Section 7.3. The quickest way: `grep -rn "Stage 12" content-src/stage[1-9] content-src/stage1[01]`.
  2. **The browser run can look stuck** while Pyodide downloads (about 110 seconds on a slow line). Look at `performance.getEntriesByType('resource')` before searching for an error.
  3. **Stage 11 already teaches** the parts of an agent (`s11-m01-l02`), MCP (`s11-m02-l02`), an execution pipeline (`s11-m02-l03`), reducers and checkpoints (`s11-m03-l03`, `l04`), a graph executor (`s11-m03-l06`), handoffs (`s11-m04-l03`), approvals (`s11-m04-l04`), pass^k (`s11-m05-l04`) and permissions (`s11-m05-l06`). Stage 12 should show how frameworks package exactly these, and Stages 15, 17, 18 and 20 must **link back and build on them**.
- **Most important lessons from Stage 12** (details in Section 5):
  1. **Run every library snippet from a file, with a fake model.** Real libraries rejected or contradicted several examples that looked right.
  2. **Measure what a framework does unasked** (requests, prompt size, telemetry) with a stand-in server. The differences are large.
  3. **Write the plan first.** Stage 12's plan was missing until the end, and one promise was nearly forgotten.
  4. **Stage 12 already teaches** checked output and test models (`s12-m03-l02`, `l03`), prompt optimisers and selection bias (`s12-m03-l05`), schedules and backfills (`s12-m05-l01`), durable replay (`s12-m05-l02`), gateways and retry budgets (`s12-m05-l03`), recorded requests as regression tests (`s12-m05-l04`), and adapters with contract tests (`s12-m05-l05`). Stages 15, 17 and 18 must **link back and build on these**.
- **Most important lessons from Stage 13** (details in Section 5):
  1. **Build and verify with the project's `.venv`,** not with the framework venv. A newer Markdown version silently changed Stage 1 bundles.
  2. **Compare with the backup before the browser run** (`diff -rq`). Only `curriculum.yaml`, `data/curriculum.js` and the new stage may differ.
  3. **Training demos must fit the browser.** Aim for under 1 second locally; Pyodide takes about 5 to 10 times as long.
  4. **Stage 13 already teaches** memory and cost of a run (`s13-m01-l05`), 4-bit blocks and scales (`s13-m02-l04`), serving many adapters (`s13-m03-l02`), distillation (`s13-m04-l03`), three sources of chance and the luck of the best (`s13-m05-l03`), non-inferiority and a gate as code (`s13-m05-l04`), RAG × fine-tuning (`s13-m05-l05`), running sums, retraining and lineage (`s13-m05-l06`). Stages 15, 16, 18 and 20 must **link back and build on these**.
- **Most important lessons from Stage 14** (details in Section 5):
  1. **An ID that exists can still be the wrong lesson.** Print the title next to every cited ID and compare it with the text around it. Nine pointers were wrong, and no tool noticed.
  2. **Test the check of a generative challenge with about 25 seeds,** and print the values behind each threshold before writing it.
  3. **Count the `norun` snippets** (one per lesson). A missing one looks like a pass.
  4. **Stage 14 already teaches** blind baselines and "does it really see?" (`s14-m01-l05`), evidence per field and review by a person (`s14-m02-l04`), word error rate and live transcription (`s14-m03-l03`), time until the first sound (`s14-m03-l05`), zero-shot and the modality gap (`s14-m04-l05`), diffusion and guidance (`s14-m05-l03`, `l04`), page search (`s14-m05-l05`) and instructions hidden in pictures (`s14-m05-l06`). Stages 16 and 20 must **link back and build on these**.
- **Most important lessons from Stage 15** (details in Section 5):
  1. **Measure a claim before you write it.** "A few control cases are enough" sounded right and was wrong.
  2. **Simulated judges and users need stated rules,** and checks with a band should be tried with about 25 seeds.
  3. **Look up Stage 2 IDs, don't remember them.** Three were wrong again, and only the comparison of titles found it.
  4. **Stage 15 already teaches** plans with limits (`s15-m01-l02`), tests around a model and bands for pass rates (`s15-m01-l03`, `l04`), judges and corrected rates (`s15-m02-l01`, `l02`), weighted samples (`s15-m02-l04`), calibration (`s15-m03-l02`), detectors and costs (`s15-m03-l06`), the ladder of oracle tests (`s15-m04-l01`), a suite with a memory and sequential tests (`s15-m05-l02`), proxies (`s15-m05-l03`), interleaving, CUPED and logged choices (`s15-m05-l04`), and sampled traces with alarms (`s15-m05-l05`). Stages 16, 17, 18, 20 and 21 must **link back and build on these**; for Stage 18 this matters most.
- **Most important lessons from Stage 16** (details in Section 5):
  1. **Run checks with one BLAS thread** (`OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1`). Several threads made small matrix products up to 80 times slower and hid which demos are really slow.
  2. **Simulations need a load near the limit.** Far below it, all rules look the same; far above it, only the queue is visible. Print a few loads, then choose.
  3. **Print every cited ID next to its title** before the browser run. Three citations led to a lesson with another subject.
  4. **Stage 16 already teaches** servers with health checks, draining and rejecting (`s16-m04-l01`), versions and adapters (`s16-m04-l02`), open load tests and goodput (`s16-m05-l02`), Little's law, capacity and price per token (`s16-m05-l03`), and routing with failover (`s16-m05-l05`). Stages 17, 18, 19 and 21 must **link back and build on these**.
- **Most important lessons from Stage 17** (details in Section 5):
  1. **A real PostgreSQL without an installation** makes SQL snippets honest: `pixeltable-pgserver` in the framework venv (Section 5, "New in Stage 17").
  2. **Look for loose checks** (`a or b` in an `assert`) before the exam is finished: they can accept wrong answers. Three were tightened.
  3. **The browser run finds real mistakes.** One solution cancelled a task without waiting for it: fine locally (Python 3.9 and 3.11), wrong in the browser (3.12). Wait for cancelled tasks, and put `await asyncio.sleep(0)` before a check that counts `asyncio.all_tasks()`.
  4. **Stage 17 already teaches** health and draining of a web service (`s17-m01-l01`), migrations without interruption (`s17-m03-l01`), jobs, dead letters, logs (`s17-m03-l04`–`l06`), sign-in, permissions, limits, attacks on APIs, SSRF, webhooks (`s17-m04`), a record per answer and prompt versions (`s17-m05-l03`), and degradation, capacity, rollouts, error budgets (`s17-m05-l04`). Stages 18 to 21 must **link back and build on these**.
- **Most important lessons from Stage 18** (details in Section 5):
  1. **An ID that exists can still be the wrong lesson,** again: two "Git" pointers led to the GIL and to asyncio. `cited_ids.py` (Section 1.3) prints all titles in a second; run it after each module, not only at the end.
  2. **Watch the size while writing.** Lessons near 26 KB cost several rounds of trimming. Aim for 23 KB.
  3. **Split long runs into parts that run side by side** (Section 5, "New in Stage 18"). All checks together then take well under a minute.
  4. **Stage 18 already teaches** run records and fair comparisons (`s18-m01-l03`, `l04`), one lock file per release (`s18-m03-l02`), registry and promotion (`s18-m03-l03`), champion and challenger, the way back (`s18-m03-l04`), pipelines that skip (`s18-m03-l06`), traces across programs and tail sampling (`s18-m04-l01`), burn-rate alarms (`s18-m04-l02`), attribution and forecast of costs (`s18-m04-l03`, `l04`), drift and late labels (`s18-m04-l05`, `l06`), GitHub Actions, OIDC and caches (`s18-m05-l01`), images by digest and canaries (`s18-m05-l02`), and gates with three results (`s18-m05-l03`). Stages 19 to 21 must **link back and build on these**.
- **Most important lessons from Stage 19** (details in Section 5):
  1. **References inside the stage go wrong too.** Eight pointed to the wrong lesson, written from memory after a break. Look the title up in `curriculum.yaml` each time, and list them after each module.
  2. **The phone check needs `innerWidth`.** On an emulated phone, the page grows with its content, so `scrollWidth > innerWidth` stays false.
  3. **A check that finds nothing may have looked at nothing.** One page pass ran on an empty page and reported "no problems". Always return the number of different titles as well.
  4. **Stage 19 already teaches** roles and policies (`s19-m01-l02`), networks and security groups (`s19-m01-l03`), identities without keys (`s19-m02-l03`), containers with few rights (`s19-m03-l02`), network policies and secrets in a cluster (`s19-m03-l06`), untrusted input in workflows (`s19-m04-l02`), secrets in Terraform's state (`s19-m04-l06`), scaling (`s19-m05-l03`, `l04`) and regions (`s19-m05-l05`). Stages 20 and 21 must **link back and build on these**.
- **Most important lessons from Stage 20** (details in Section 5):
  1. **List the titles before you cite.** Eight references in one module, written from memory, were wrong, the same mistake as in Stage 19.
  2. **A log with "0 failed" can hide a run that never started.** The first Python 3.11 run crashed on import in every process. Always add up the items (Section 5).
  3. **Check facts from memory on the web before the audit.** It takes a few searches, and one led to a more precise sentence in a lesson.
  4. **Stage 20 already teaches** labels that travel with data (`s20-m01-l02`), attackers with a budget (`s20-m01-l03`), all the ways out for data (`s20-m02-l01`), encryption with keys for keys (`s20-m02-l03`), deletion across all stores (`s20-m02-l04`), personal data (`s20-m02-l05`–`l07`), narrow rights for tools (`s20-m03-l01`), sandboxes (`s20-m03-l03`, `l04`), origin and signatures of models (`s20-m03-l06`), fairness (`s20-m04-l03`, `l04`), explanations (`s20-m04-l05`, `l06`), the EU AI Act (`s20-m05-l01`), evidence and logs (`s20-m05-l02`), guards and streams (`s20-m05-l03`, `l04`). Stage 21 did.
- **Most important lessons from Stage 21** (details in Section 5):
  1. **Give `verify_content.py` IDs, never paths.** With paths it runs nothing and reports "0 failed". It happened again; only the sum of the items showed it.
  2. **Rubric exercises work** (`kind=rubric`): they save their ticks and complete the lesson. The browser harness now skips and counts them.
  3. **Let the simulation decide the story.** Several "obvious" claims didn't appear in the output (a semantic cache that pays off, a threshold that helps), and the text had to change.
  4. **Stage 21 already teaches** estimates (`s21-m01-l01`), bottlenecks (`s21-m01-l02`), sizing RAG (`s21-m01-l03`, `l04`) and agents (`s21-m01-l05`, `l06`), tenants (`s21-m02-l03`, `l04`), shards and large runs (`s21-m03-l02`–`l04`), failures (`s21-m03-l05`, `l06`), cost and latency (`s21-m04-l01`–`l04`), growth (`s21-m04-l05`, `l06`), availability and targets (`s21-m05-l01`, `l02`), decisions (`s21-m05-l03`) and **a complete design in 45 minutes** (`s21-m05-l04`). Stage 23's "Practice AI System Design" must **link back and build on this**.
- **Most important lessons from Stage 22** (details in Section 5):
  1. **An engine change needs a comparison, not a glance.** The old and the new `app.js` ran side by side in Node with random progress: 189 comparisons, 0 differences.
  2. **Read the page as a learner of that stage.** The dashboard was only checked properly with invented progress for Stages 1 to 21; it said "0 lessons completed".
  3. **Even projects can be tested:** a small private reference for the hard part shows whether an acceptance criterion can be met.

---

## 1. Files and tools

```text
index.html                 loads app/ and data/*.js (works from file:// and from a local server)
app/app.js                 engine: routing, multi-stage index, dashboard, lessons, quizzes, exams, projects,
                           progress (with migration), ALL_STAGES_OPEN / preview toggle, rubric exercises
app/widgets.js             widgets: flow, stepper, predict, slicer
app/runner.js              Pyodide 0.26.4: loadPackagesFromImports, matplotlib → PNG, 8 s limit,
                           asyncio shim; exposes window.PyRunner.run(code, check)
content-src/
  curriculum.yaml          academy info; roadmap (23 entries); stage1 … stage22; add stage23
  projects.yaml            Stage 1 projects
  projects-stage2.yaml … projects-stage22.yaml  one file per stage
  stage1/mXX/*.md          Stage 1 lessons + exam.md; stage1/final-exam.md
  stageN/sNN-mXX/*.md      Stage 2–21 lessons + exam.md; stageN/final-exam.md
data/                      GENERATED by tools/build.py (never edit)
docs/
  STAGE-21-PLAN.md         latest plan (template for STAGE-N-PLAN.md)
  STAGE-21-AUDIT.md        latest audit (template for STAGE-N-AUDIT.md)
  STAGE-2…20-*, CURRICULUM-AUDIT.md (Stage 1)
  HANDOVER-Stage-23.md     this file (earlier handovers kept as history)
tools/
  build.py                 content-src → data; topic coverage and roadmap-drift checks per stage
  verify_content.py        runs every python block; each exercise: solution must pass AND bare starter must fail
  check_exam.py            exam challenges vs a PRIVATE solutions file; compiles starters; bare starter must fail
  check_predicts.py        re-runs predict widgets/questions; NEW: FRAMEWORK_PYTHON for torch/HF snippets
README.md                  user-facing guide ("Current content" sections per level)
```

### 1.1 Python environment for verification

The project's `.venv` (Python 3.9.6) is pinned close to Pyodide 0.26.4: numpy 1.26.4 (both), pandas 2.2.0 (both), pydantic 2.7.4 / 2.7.0, scikit-learn 1.6.1 / 1.4.2, scipy 1.13.1 / 1.12, matplotlib 3.9.4 / 3.5.2, fastparquet 2024.11 / 2024.2, sqlite 3.54 / 3.39. Stage 5 added no browser packages (NumPy and the standard library only).

- Python differs (3.9 locally, 3.12.1 in Pyodide): write 3.9-compatible syntax.
- pandas prints a harmless pyarrow `DeprecationWarning` on import; filter it when reading tool output.

### 1.2 Commands

```bash
.venv/bin/python tools/build.py                                    # must end "Build OK (0 errors)"
.venv/bin/python tools/verify_content.py s20-m01-l01               # one or more lesson ids
.venv/bin/python tools/check_exam.py content-src/stage20/s20-m01/exam.md /Users/rihambichara/Documents/aieng-private/exam-solutions/stage20/s20-m01.py
FRAMEWORK_PYTHON=/path/to/fwenv/bin/python .venv/bin/python tools/check_predicts.py content-src/stage20
```

- **zsh does not split `$var` into words.** Pipe IDs through `xargs`:
  `ls content-src/stage20/*/s20-*.md | xargs -n1 basename | sed 's/\.md$//' | xargs .venv/bin/python tools/verify_content.py`.
  "0 items run" means the IDs never reached the tool: it wants IDs, not file paths, and silently runs nothing for a path. Always check the total.
- The full Stage 5 verify (185 items) took under a minute locally.
- **Local server:** in Stage 5, starting `python3 -m http.server 8765 --bind 127.0.0.1` from the agent's shell (as a background command, in the project folder) worked; then the app preview **attaches** with the `academy` entry in `.claude/launch.json`. The preview tool itself still can't start a server there (macOS privacy on `~/Documents`).

### 1.3 Helper scripts (now kept, not lost)

Saved in `/Users/rihambichara/Documents/aieng-private/tools/` (outside the site):

| Script | Does |
|---|---|
| `chk.sh <ids>` | one lesson cycle: runs every block with output and timing, `verify_content.py`, `check_predicts.py`, and counts size/exercises/quizzes/sections/widgets. Set `FRAMEWORK_PYTHON` first if the lesson has framework predicts |
| `chkp.sh <ids>` | **new:** `chk.sh` for several lessons in parallel (at most about 8). Timings inflate under load; re-time slow blocks alone |
| `structure.py stageN` | **new:** run from `aieng-main` with `.venv/bin/python`: sections, counts, sizes, titles, lesson IDs, names, placeholders, exam counts, answer positions, and stage pointers that need a look |
| `blocks.py <ids>` | prints each runnable block's output (write prose from real output) |
| `failat.py <lesson-id> <exercise-id>` | runs one exercise's solution + check and prints the full traceback (verify only says "AssertionError") |
| `norun.py <ids>` | runs each `norun` block with `$FRAMEWORK_PYTHON`; self-contained snippets should run, ones using undefined names are expected to fail (read those) |
| `sols_server.py [stageN]` | serves `exam-solutions/stageN` on 127.0.0.1:8766 for the browser solution run (Section 6.2). Stop it afterwards |
| `fake_llm_server.py [log] [port]` | **new:** imitates the OpenAI, Anthropic and Gemini APIs on 127.0.0.1 (default port 9901), so that real SDK snippets run without keys or costs (Section 1.4). Stop it afterwards |
| `browser_harness.js` | **new:** the harness of Section 6.1 with exams and a mismatch test. Serve its folder copy on a local port, load it with a `<script>` tag in the page, then `__go(["s18-m01"], true)`; it reads the solutions from port 8766. The stage number (15) and the Stage 7 filter are fixed in the text: adapt them |
| `browser_server.py N` | **new:** serves the private solutions and the harness, already adapted to Stage N, on port 8766 (usage in its first lines). Replaces adapting the harness by hand |
| `cited_ids.py N` | **new:** prints every cited lesson ID with its title and the text around it, checks lesson titles against `curriculum.yaml`, and lists asserts with `or`. **References inside the same stage aren't shown:** list them separately (Section 5, "New in Stage 19") |
| `mk.py <stages>` | **new in Stage 21:** lists all lesson IDs with their titles, for example `mk.py 2 17` (run with `.venv/bin/python`). Use it before citing |
| `sub.py` | **new in Stage 21:** reads a Python list of `(lesson id, old, new)` from stdin and replaces; each old text must occur exactly once |
| `norun_files.py <ids>` | **new:** checks `norun` blocks that are files: Dockerfiles (`docker build --check`), Compose, Kubernetes (`kubeconform`), workflows (`actionlint`), Terraform (`tofu fmt` and `validate`). Needs `TOOLS=<folder with the programs>` |

### 1.4 Framework verification environment

PyTorch, `transformers`, `tokenizers`, `datasets`, `accelerate` aren't in `.venv` and can't run in Pyodide. Create a separate venv in a scratch folder (never inside `aieng-main`):

```bash
python3.11 -m venv fwenv          # 3.11 or newer; system python3 is 3.9 and gets old versions
fwenv/bin/pip install --upgrade pip
fwenv/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu
fwenv/bin/pip install pyyaml transformers tokenizers datasets accelerate trl tiktoken sentencepiece
```

Stage 6 used torch 2.16.0, transformers 5.27.1, tokenizers 0.23.3, datasets 5.2.0, accelerate 1.16.0, trl 1.20.0 (about 1.2 GB; it was in a scratch folder and may be gone). Small public Hub models worked for checks: `bert-base-uncased`, `gpt2`, `sshleifer/tiny-gpt2`. For Stages 7, 9, 10, 12 you may also want `sentence-transformers`, a vector DB client or framework packages (LangChain, LlamaIndex, …) in the same venv: install what you need, record versions in the audit. Never call paid APIs or send Riham's data anywhere; use fakes for API behaviour.

**SDK snippets without paid calls** (Stage 7): install `openai anthropic google-genai fastapi uvicorn httpx2` in the venv, start `fake_llm_server.py` in the background, and set

```bash
export OPENAI_API_KEY=test OPENAI_BASE_URL=http://127.0.0.1:9901/v1 ANTHROPIC_API_KEY=test ANTHROPIC_BASE_URL=http://127.0.0.1:9901 GEMINI_API_KEY=test GOOGLE_GEMINI_BASE_URL=http://127.0.0.1:9901
```

Then `norun.py <ids>` runs the snippets. For snippets that call a local Ollama server, start a second copy on port 11434 (only if no real one is running). The fake accepts nearly everything, so it proves that the SDK call is right, not that the provider would accept it. Versions used in Stage 8: openai 3.75.0, anthropic 2.25.0, google-genai 3.12.0, tiktoken 0.14.0, Jinja2 3.1.6 (Stage 7 also: fastapi 0.168.4).

`check_predicts.py` behaviour: a predict snippet that fails with `ModuleNotFoundError` for one of torch, tensorflow, keras, transformers, datasets, tokenizers, accelerate, safetensors is re-run with `FRAMEWORK_PYTHON`; without it, it's reported as `FRAMEWORK … needs a human look`. **Stage 9** used sentence-transformers 6.3.0, faiss-cpu 1.16.1, qdrant-client 1.21.0, pymilvus 3.0.7 with milvus-lite 3.2.2, chromadb 1.5.9 and pinecone 11.1.0, plus weaviate-client 4.25.1 in a **separate** venv. The Milvus Lite snippet in `s09-m04-l05` creates `demo.db` in the current folder: run it from a scratch folder, or remove it afterwards. The fake LLM server has no embeddings endpoint. **Stage 10** used sentence-transformers 6.3.0, openai 3.76.1, anthropic 2.25.0, qdrant-client 1.21.0, langchain-text-splitters 1.2.0, langchain-core 1.9.6, networkx 3.6.1, pypdf 7.4.2, pdfplumber 0.11.11 and python-docx 1.2.0. For `s10-m04-l03`, a small local proxy added `/v1/embeddings` to the fake server; it wasn't kept, so add the endpoint to `fake_llm_server.py` if you need it again. **Stage 11** used openai 3.76.1, anthropic 2.25.0, mcp 2.4.1, pydantic 2.14.4, httpx2 2.18.1, uvicorn 0.58.0, jsonschema 4.26.0 and numpy 2.4.6. The MCP snippet talks to a real server in memory, without a network. **Stage 13** used torch 2.16.0, transformers 5.27.1, tokenizers 0.23.3, datasets 5.2.0, accelerate 1.16.0, peft 0.22.0, trl 1.20.0, bitsandbytes 0.51.0 and sentence-transformers 6.3.0 in one Python 3.11 venv (scratch folder, may be gone). `s13-m04-l01`'s snippet needs `fake_llm_server.py` on port **8000**. Tiny `LlamaConfig` models with random weights are enough to check training code; only the tokenizer of `Qwen/Qwen3-8B` is downloaded, not its weights. **Stage 14** used torch 2.16.0, torchvision 0.29.2, torchaudio 2.11.1, transformers 5.27.1, diffusers 0.43.0, sentence-transformers 6.3.0, openai 3.76.1 (built on httpx2 2.18.2), google-genai 3.12.0, librosa 0.11.0, jiwer 4.0.0, soundfile 0.14.0 and pillow 13.0.0 in one Python 3.11 venv (scratch folder, may be gone). Tiny configs with random weights work for vision, speech and diffusion models too. `EncodecModel` crashed on this Mac (LSTM, "could not create a primitive"); `DacModel` works. **Stage 15** used four separate Python 3.11 venvs (scratch folders, may be gone): inspect-ai 0.3.298 with pytest 9.2.0, Hypothesis 6.179.0, scikit-learn 1.9.1 and SciPy 1.17.1; deepeval 4.3.7; ragas 0.4.4; arize-phoenix-evals 5.1.2 with langfuse 5.3.0, opentelemetry-sdk 1.46.2 and krippendorff 0.9.0. `s15-m02-l01`, `s15-m03-l03`, `s15-m04-l02` and `l03` need the DeepEval venv (with `DEEPEVAL_TELEMETRY_OPT_OUT=YES`), `s15-m04-l04` and `s15-m05-l05` the last one, all others the first.

Add module names to `FRAMEWORKS` in the tool if later stages need others (e.g. `sentence_transformers`, `langchain`).

### 1.5 Private exam solutions (important)

- Exam challenges ship with a starter and a check, **never a solution**.
- Reference solutions are files like `SOLS = {"c1": '''...code...''', "c2": ...}` (inside triple-quoted strings, **double every backslash**). They live **outside the site folder**:

```text
/Users/rihambichara/Documents/aieng-private/exam-solutions/
  stage2/ … stage21/  sNN-mXX.py per module, stageN-final.py   (all 0 problems)
```

- Re-check Stage 21 at any time:
  `for m in 1 2 3 4 5; do .venv/bin/python tools/check_exam.py content-src/stage21/s21-m0$m/exam.md /Users/rihambichara/Documents/aieng-private/exam-solutions/stage21/s21-m0$m.py | tail -1; done`
- Never copy these files into `aieng-main/`. Never paste them into the site's editors in the browser (the editor saves to `aiea.code.v1`).

---

## 2. Engine

- Every `stageN:` block in `curriculum.yaml` has: `id`, `title` (= roadmap title), `objective`, `passMark`, `finalSummary`, `finalDescription`, `topics` (roadmap tree; leaves hold lesson IDs and optional `exams:`; `extra: true` for additions; **parents with `children:`** for nested trees, as in Stage 5), `modules[{id,num,title,outcome,lessons[{id,title}]}]`.
- IDs: module `sNN-mXX`, lesson `sNN-mXX-lYY`, topics `sNN-t-…`, exams `sNN-mXX-exam`, final `stageN-final`, projects `sNN-p1…` and `sNN-final`.
- `build.py` checks: every lesson placed exactly once in `topics`; top-level titles and each parent's `children` titles equal the roadmap's, in order. It does **not** require a module's lessons to be contiguous in the tree, but keep modules in tree order (Stage 5 reordered modules so TF/Keras followed GPU training and Accelerate sat next to CUDA).
- Routes: `#/stage/N`, `#/lesson/<id>`, `#/exam/<module>`, `#/final-exam/N`, `#/projects/N`, `#/project/<id>`, `#/topic/<id>`.
- **Rubric exercises** (`kind=rubric` with `@@rubric` bullet items) exist for non-code topics (Stages 18–23).
- **Projects** (since Stage 22): `required: true` marks the ones that count; if a stage marks none, all count. `draws: [9, 10]` links to stages, `after:` may name modules of other stages. Unknown fields are build errors.
- **A stage without modules** has `modules: []` and no `topics`; its project titles must equal the roadmap's topics. It needs no final exam.
- Exam page titles come from `curriculum.yaml`, not from `title:` in `exam.md`.
- **All stages open** (`ALL_STAGES_OPEN = true`): a stage is visible as soon as it's built; final exams open as soon as published; unwritten stages show "Lessons for this stage are being written". Setting it to `false` restores sequential unlocking exactly. Because content is live once built, don't leave half-finished modules in `data/` for long.

---

## 3. Lesson and exam format (reuse exactly)

### 3.1 Lesson

```text
@@meta
id: s06-m01-l01
title: "…"
minutes: 50
covers: "comma-separated concepts (used by the audit)"

@@section objectives | prerequisites | concept | mechanics | visual | code | compare | realworld | mistakes | exercises
@@widget predict | flow | stepper | slicer  …  @@endwidget
@@exercise e1 level=basic|practical|challenge title="…"   (+ kind=rubric)
@@starter / @@hint / @@solution (markdown with a python fence) / @@check
@@quiz q1 type=mc|predict|debug|scenario|code|input
@@options  ("- wrong", "+ correct", exactly one +)   @@explain   (@@accept for input)
```

Every lesson has the 10 sections above (no others: the build accepts unknown names silently) plus the quiz; 2–3 runnable examples; 3 exercises (basic, practical, challenge) with starter, hint, solution and check (the check ends with `print("✓ …")`); 6 quiz questions mixing mc, predict, debug and scenario; one predict widget and one flow (or stepper/slicer) widget.

- **Size:** Stage 4 averaged 20.7 KB, Stage 5 25.4 KB (12 lessons above 26 KB, max 30.5 KB). Aim for ≤ 26 KB. The usual bloat is an exercise whose starter carries a whole engine: give the minimal base class, and merge examples that need the same class.
- `norun` blocks may use other languages (` ```c norun `, ` ```bash norun `) for CUDA, shell, YAML etc.
- Predict widgets whose options are prose (not printed output) need `mono: false` (the checker then skips them).
- Prerequisites must link **real** lesson IDs with a short reason (`grep -h "^id:\|^title:" content-src/stage5/s05-m04/*.md`).
- Two teaching patterns: technical (intuition → mechanism → code → "Where this shows up in AI engineering"); principles (bad version → problem → improved → trade-offs → scenario).
- **Framework stages pattern (Stage 5, reuse for 7, 9, 10, 12, 16, 17, 19):** real library code in `norun` blocks (written for current versions, verified where possible in the framework venv); runnable examples and **all exercises re-implement the mechanism** behind the API in NumPy/pure Python (an engine, a registry, a collator, a scheduler, a parser). Exercises are never "type this API call".

### 3.2 Widgets

Schemas: `HANDOVER-Stages-3-to-23.md` Section 3.2. Import what you use in predict snippets (only NumPy and math are pre-imported by the checker). Print on one line. Predict **quiz** code may import torch/transformers (checked with `FRAMEWORK_PYTHON`); predict **widgets** should stay NumPy-only (they're shown as runnable mental exercises).

### 3.3 Exams

- `exam.md` / `final-exam.md` start with `@@meta` (id `sNN-mXX-exam` or `stageN-final`), then `@@section intro`. No other sections.
- Each question has `lesson=<lesson-id>`. Module exam: 21 questions + 3 challenges. Final: 40 questions (8 per module) + 4 integrative challenges that don't repeat any lesson exercise or module challenge.
- Challenges: `@@exercise cN level=challenge lesson=<id> title="…"` with `@@starter` and `@@check` only; the check ends with `print("✓ Challenge N passed")`.
- Good challenge shapes from Stage 5: "simulate the system and compare with the simple equivalent" (sharded optimiser = DDP; accumulation = big batch; resumed run = uninterrupted run; blockwise attention = naive attention), and "calculator with an explicit spec" (memory plans, roofline decode throughput, job planning). Equivalence checks are robust and don't leak the solution.

---

## 4. Browser runtime (Pyodide 0.26.4)

- **Available and verified:** numpy 1.26.4, pandas 2.2.0, scipy 1.12, scikit-learn 1.4.2 (incl. `load_digits`), matplotlib 3.5.2, pydantic 2.7.0, jsonschema, beautifulsoup4, lxml, fastparquet, sqlite3 (3.39), sympy, networkx. The standard library's `hashlib`, `json`, `struct`, `pickle`, `tempfile`, `os` (an in-memory file system) and `unicodedata` all work (Stage 5 used them).
- **Not available:** pyarrow, openpyxl, PyTorch, TensorFlow, JAX, transformers, tokenizers, peft, CUDA, real HTTP or LLM APIs, Postgres, Redis, Docker, threads and processes, real pytest.
- **Packages load only from `import` lines** in the code being run (plus the check).
- **NumPy is 32-bit:** `dtype=np.intp` for index arrays; default int arrays are int32 (Stage 5 noted this where a printed dtype differs).
- **8-second limit**; small NumPy training loops run 3–5× slower than CPython. Stage 5's mechanism demos were tiny: 185 items in 21 s.

---

## 5. Pitfalls

Still true (earlier handovers): `@@` at the start of a line outside a fence is a directive; blocks run independently; never `sys.settrace(None)`; floats need `isclose`; no `or True` in asserts; starters must compile; calibrate thresholds against the reference solution; deterministic random cases; import optional engines explicitly; `np.intp` for indices; exam checks must reject plausible wrong answers; final challenges must be new; prerequisite IDs must exist; one-line predict output; SQLite 3.39 only; clean browser state after testing; run first, then write numbers; training demos are fragile (try several seeds); prose drifts from output; don't inspect source in checks.

New in Stage 5:

1. **Library facts must be executed, not remembered.** Wrong from memory: the dtype-mismatch error text, which RNG states load with `weights_only=True` (NumPy's fails, Python's and torch's don't), `datasets` 4.x returning `Column` objects instead of lists, Accelerate's scheduler stepping `num_processes` times. Check in the framework venv before writing.
2. **Expected values in checks:** view strides with a trailing size-1 dim, `named_parameters` order (own parameters before submodules), bucket flush order, register rounding, a ZeRO stage choice, `ln 50257` rounding (10.82, not 10.83), an online-softmax sum. All caught only because the private/reference solution failed. Never adjust a solution to fit a check without re-deriving which is right (torch was the referee several times).
3. **Demos must demonstrate.** A generation example that never hit EOS, a `from_logits` demo with a tiny gap, a "40% unseen" claim (really ≈ 60%), a random split that happened to look fine, an overhead demo with arrays too large to show overhead, a noisy "steepest slope" LR rule. Print the quantity the prose talks about.
4. **Personal data:** don't put Riham's (or anyone's) full name into examples; use historical or invented names.
5. **Version drift:** web-check versions at the start of each stage (Section 7); date them in the plan. Say "in recent versions" rather than inventing exact numbers you didn't verify.
6. **`mono: false`** for prose-option predict widgets, otherwise the checker tries to run them.
7. **Stage pointers:** with the stage list open while writing, Stages 5 and 6 had zero wrong pointers. Keep doing it and still run the check (Section 9 step 8).

New in Stage 6:

1. **"SyntaxError: Non-UTF-8 code" from `verify_content.py`** can hide the real failure: Python 3.9 trips over a long check line with non-ASCII text while printing a traceback. Shorten the line or use `failat.py` to see the assertion.
2. **Predict widgets:** vary `answer:`. `structure.py` prints the distribution for quizzes; look at the widgets as well.
3. **Quadratic helpers** in demos (re-counting words in a growing text) are the usual cause of slow blocks.
4. **A very fast browser run isn't an error**, but prove it: print `sys.platform` and break a solution slightly.
5. **Check demos of training methods over several seeds** (reward models, DPO, GRPO). A single seed can show the opposite of the point.

New in Stage 7:

1. **Stage 1 IDs** have no prefix; 13 references were wrong at first. Run an ID check over all backticked IDs after each module, not at the end.
2. **`structure.py`** reports a line `print("…")` in an exam quiz as an error if it isn't a challenge message. One known false alarm in `s07-m02`'s exam.
3. **A synchronous generator in a streaming response isn't closed promptly** when the client disconnects (tested with FastAPI and uvicorn). An asynchronous one is cancelled at once. Matters again in Stage 17.
4. **The OpenAI and Anthropic SDKs use `httpx2`**; a `MockTransport` must come from there.
5. **Checks that reuse a learning object** (adaptive limit, cascade) depend on earlier cases. Build a fresh one per case.
6. **Run independent checks in parallel** (`… & … & wait`, `chkp.sh` with up to 8 IDs): the full local run of Stage 7 plus the Stage 6 regression took 18 seconds. In the browser, three tabs can run the harness at once.
7. **Prices and model names are perishable.** They're dated in `s07-m01`, `s07-m03-l07`, `s07-m05-l01` and `l02`; refresh these four places together.

New in Stage 8:

1. **Expected values** again caused nearly all failed checks (about ten). In every case the solution was right.
2. **`structure.py`'s false alarm** (`print("…")` in an exam question) goes away if the question assigns the text to a variable and prints that.
3. **The fake server** now accepts provider-defined tools without an `input_schema` (memory tool).
4. **Browser harness:** 199 jobs in three tabs took 27 seconds. The first job waits about 16 s for Pyodide, and the first NumPy job 6–7 s for its download; time such a block again before calling it slow. The harness can be served from a small local server (with an `Access-Control-Allow-Origin` header for port 8765) and started with `eval` in each tab.
5. **Provider features that will age:** compaction, clearing and the memory tool (`s08-m03-l03`, `l04`, `s08-m05-l02`), roles and thinking settings (`s08-m01-l01`, `l05`). Refresh them together.

New in Stage 9:

1. **32-bit integers:** `np.bincount(y)` with an int64 array raises a `TypeError` in Pyodide. Use `np.unique(y, return_counts=True)` or cast to `np.intp`. The local run can't find this.
2. **Expected values and strict asserts:** the reference solution was right nearly every time. Where several results are allowed (ties), the exercise must say which one counts.
3. **Search demos need structure.** Purely random vectors have no real neighbours, so indexes look worse than they are. Use clusters or a low intrinsic dimension, and say so.
4. **Time of demos:** graph construction in pure Python is slow. A few thousand points are enough; keep blocks near one second locally.
5. **Browser run:** 173 jobs in three tabs took about 10 s each once Pyodide was cached.
6. **Facts that will age:** the model table in `s09-m01-l03` and `l04`, and the defaults and limits in `s09-m04-l02`–`l07`, `s09-m05-l01`, `l03`, `l04`. Sources are in `STAGE-9-PLAN.md`; refresh them together.
7. **Not run yet:** Weaviate and pgvector snippets. If Docker or Postgres is available one day, run `s09-m04-l04`, `s09-m05-l04` and `s09-m04-l07`.

New in Stage 10:

1. **Threads** (`ThreadPoolExecutor`, `threading.Barrier`) raise `RuntimeError: can't start new thread` in Pyodide. The local run can't find this. `asyncio.run` works there; test for simultaneous waiting with a counter, not a barrier.
2. **`verify_content.py` with file paths** runs nothing and reports 0 failures. Add up the "items run" of all lessons: Stage 10 has 150.
3. **`rm folder/*` in zsh** aborts if the folder is empty. Use `rm -f folder/file` or `setopt null_glob`.
4. **Speed:** all 28 lessons with six processes take about 9 seconds; exams and predicts can run beside them. In the browser, 169 jobs in one tab took 8 seconds.
5. **Facts that will age:** contextual retrieval figures and prices (`s10-m04-l01`), reranker limits (`s10-m03-l04`, `l05`), GraphRAG variants (`s10-m04-l05`), model names in the `norun` snippets. Sources are in `STAGE-10-PLAN.md`; refresh them together.

New in Stage 11:

1. **Expected values worked out by hand** were wrong again in several checks, and the solutions right. Two loose `or` asserts were replaced by one exact result.
2. **Slow downloads in the browser:** `python_stdlib.zip` and `pyodide.asm.wasm` took about 80 to 110 seconds, and curl was just as slow. The first job then looks very slow, and so does the first one that needs SQLite (5.9 seconds, then 1 to 7 ms). Time such blocks again before changing them.
3. **`structure.py` only checks IDs of the form `s0N-…`.** IDs of Stages 10 and later and Stage 1 IDs need an own check (a regular expression for `(sNN-)?mNN-lNN` against `curriculum.yaml`).
4. **Speed:** all 26 lessons (153 items), the exams and the predicts together take about 3 seconds in parallel. Add up the "items run" of the parts.
5. **Give each demo of a long run a scripted model** with a fixed list of answers. Then every path can be tested, including crashes and refusals.
6. **Facts that will age:** MCP revision and SDK names (`s11-m02-l02`), the OWASP list and the rule of two (`s11-m05-l05`, `l06`), token factors for several agents (`s11-m04-l02`), pass^k figures (`s11-m05-l04`), benchmarks (`s11-m05-l03`). Sources are in `STAGE-11-PLAN.md`; refresh them together. The next MCP revision is planned for 30 March 2027.

New in Stage 12:

1. **Frameworks don't share a venv.** CrewAI, Semantic Kernel, AutoGen, the Agent Framework, LlamaIndex/Haystack, Prefect/Temporal, LiteLLM and DSPy needed separate ones. Versions are in `STAGE-12-PLAN.md`. The venvs were in scratch folders and may be gone.
2. **`norun` snippets run with `python -c` can fail** where a library reads the source (CrewAI guardrails). Run them from a file.
3. **Set `HOME` to a scratch folder and switch telemetry off** when running frameworks. Some write files or connect to the internet at the first start.
4. **`from agents import *` followed by `from openai.types.responses import *`** hides `function_tool`. Import by name.
5. **Airflow wasn't installed.** If it's available one day, run the snippet in `s12-m05-l01`.
6. **Speed:** all lessons, exams and predicts plus the Stage 11 lessons run in parallel in well under a minute; the browser harness with 120 jobs and 19 challenges took 16 seconds in one tab.
7. **Facts that will age:** nearly every default in Stage 12: middleware and tool errors (`s12-m01-l02`), the recursion limit (`s12-m01-l03`), LlamaIndex's defaults (`s12-m02-l01`, `l02`), DSPy's prompt format (`s12-m03-l04`), measured requests and sizes (`s12-m05-l03`, `l04`), AutoGen's status (`s12-m04-l04`). Refresh them together.

New in Stage 13:

1. **Wrong environment for the build:** see Section 0. Always `.venv/bin/python tools/build.py`. The framework venv is for `norun` snippets and `FRAMEWORK_PYTHON` only.
2. **`np.bincount` and index arrays:** results of `Generator.choice` and `integers` are 64-bit. Cast with `.astype(np.intp)`, or the browser raises "Cannot cast array data".
3. **Time limit:** training loops with Adam over thousands of steps hit 8 seconds. Shrink the data, precompute `X.T @ X` for linear models, and confirm the conclusion with several seeds after shrinking.
4. **`verify_content.py` with file paths** ran nothing once more ("0 items run"). Expect 125 items for Stage 13.
5. **The backup has no top folder:** unpack into an empty folder and compare that folder with the project.
6. **Speed:** 49 lessons in 6 processes take about 6 seconds, all 25 `norun` snippets about 40 seconds with 4 processes, the browser harness about 30 seconds in 3 tabs.
7. **Facts that will age:** closed or changed fine-tuning offers (`s13-m05-l06`), defaults of TRL and PEFT (`s13-m01-l03`, `s13-m02-l02`, `l03`, `s13-m03-l03`, `s13-m05-l02`), terms on training with outputs (`s13-m04-l01`). OpenAI's shutdown dates around **14 January 2027** should be checked soon after that day. Sources are in `STAGE-13-PLAN.md`; refresh them together.

New in Stage 14:

1. **Wrong lesson behind a valid ID:** see Section 0. A ten-line script that prints `ID => title` for every prerequisite and every ID in brackets is enough.
2. **The OpenAI SDK 3.x is built on `httpx2`.** For a fake transport, `import httpx2 as httpx` and pass a client with `MockTransport`.
3. **`verify_content.py` with file paths** ran nothing yet again. Expect 131 items for Stage 14.
4. **Python 3.11 run:** the framework venv has no `markdown`. Put links to the `.venv` packages `markdown` and `yaml` in a scratch folder on `PYTHONPATH`, and don't build with it.
5. **Page pass by script:** `#/final-exam/14`, `#/projects/14`, `#/project/s14-p1`, `#/module/…`, `#/topic/…`. `ACADEMY_CURRICULUM` is circular once the app has loaded: fetch `data/curriculum.js` as text for the IDs. "Not found" also occurs in ordinary lesson text.
6. **Speed:** the browser harness with 150 jobs takes 10 seconds in 3 tabs. Locally, the `norun` snippets are the slow part: split them over several processes.
7. **Facts that will age, some within weeks:** OpenAI's speech output models end on **6 January 2027**, `gpt-image-2` on **10 February 2027**, `whisper-1` and the `gpt-4o` transcription models on **26 February 2027** (`s14-m03-l02`, `l04`, `s14-m05-l02`). Also the EU AI Act (`s14-m03-l05`, `s14-m05-l02`) and every model named in a lesson. Sources are in `STAGE-14-PLAN.md`; refresh them together.
8. **Stage 7, corrected on 25 December 2026:** `s07-m03-l07` (Gemini image tokens) and `s07-m03-l08` (audio tokens per second). Google's own pages still contradict each other on audio (25 or 32 per second).

New in Stage 15:

1. **Expected values** were wrong again in about ten checks, the solutions nearly always right. Print the solution's result, derive the rule again, then decide.
2. **Check statements about effects by measuring them** (how many control cases, how many users with CUPED, when an alarm goes off), with the numbers that are in the text.
3. **Evaluation tools don't share a venv well,** and send telemetry unless switched off. Set `HOME` to a scratch folder.
4. **`structure.py`'s two reports for Stage 15 are false alarms** (see the audit).
5. **Speed:** all lessons, exams and predicts in five parallel parts take a few seconds, all `norun` snippets with the Python 3.11 run 11 seconds, the browser harness (156 jobs, 3 tabs) 7 seconds.
6. **Expect 125 items** for Stage 15 and 82 predict items.
7. **Facts that will age:** OpenAI's evaluation platform is shut down (30 November 2026), advice on SWE-bench (`s15-m02-l05`), names in the OpenTelemetry conventions, still in development (`s15-m05-l05`), DeepEval's and Ragas's formulas and verdict names (`s15-m03-l03`, `s15-m04-l01`–`l03`). Sources are in `STAGE-15-PLAN.md`; refresh them together.

New in Stage 16:

1. **Set `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1`** for `verify_content.py`, `check_exam.py` and timings. Pyodide has one thread too.
2. **`norun.py` runs with `.venv`,** and only the snippets with `FRAMEWORK_PYTHON`. Started with the framework venv, it stops because `markdown` is missing, and prints no result line: count the lines, don't only look for errors.
3. **zsh stops at a pattern without a match** (`rm *.txt`), and doesn't split variables into words. Use Python or `xargs` for lists.
4. **Expected values** were wrong in about fifteen checks, mostly step-by-step simulations. Trace one case by hand, then correct the side that's wrong.
5. **`structure.py` only looks up lesson IDs of Stages 1–9** (`s0\d`). Check the others with a few lines that read `curriculum.yaml`.
6. **Transformers 5:** `cache.crop` rejects positive lengths. A cache can be saved with safetensors and loaded into another model (`s16-m05-l05`).
7. **Expect 140 items** for Stage 16 and 90 predict items. Everything runs in under a minute with three processes at once.
8. **Facts that will age quickly:** versions, flags and defaults of vLLM, SGLang, TensorRT-LLM and Ollama (`s16-m04-l03`–`l06`, `s16-m05-l01`, `l04`, `l05`). Sources are in `STAGE-16-PLAN.md`; none of these engines was run here.

New in Stage 17:

1. **PostgreSQL for `norun` snippets:** install `pixeltable-pgserver`, `psycopg[binary]`, `psycopg-pool` and `pgvector` in the framework venv, start the server with a data folder in the scratch directory, and pass the address as `DATABASE_URL`. Stop it afterwards. It was version 16; features of 18 and 19 weren't run.
2. **Redis snippets** run against `fakeredis` (with `lupa` for Lua scripts). RabbitMQ and Kafka weren't run at all.
3. **`check_exam.py` prints nothing but "FAILED"** for a wrong expected value: put the value behind the comma of the `assert`.
4. **Exercises can't use** threads, sockets, `hashlib.scrypt` or `pbkdf2_hmac` (missing or too slow in Pyodide). Simulated clocks and `asyncio` work well.
5. **Local SQLite is 3.39:** `RETURNING` and row values work; newer features don't.
6. **Lessons with SQL and prose get large:** two were over 26 KB. Remove a feature from an exercise rather than explanations.
7. **Expect 140 items** for Stage 17, 84 predict items and 28 `norun` snippets. All parts together run in under a minute; the first download of Pyodide in the browser pane can take over a minute, and later ones come from the cache. Frames in one page share a thread, so tabs are better for running parts side by side.
8. **Facts that will age:** versions of the libraries and servers, the drafts for `RateLimit` and `Idempotency-Key`, OWASP's recommendations (`s17-m04-l01`, `l05`). Sources are in `STAGE-17-PLAN.md`; refresh them together.

New in Stage 18:

1. **Run parts side by side:** `… | xargs -n 7 -P 4 sh -c '.venv/bin/python tools/verify_content.py "$@" > part-$$.log 2>&1' _`, one process per exam, and three browser tabs with different modules. Add up the item counts afterwards: 4 × 35 = 140.
2. **Python 3.11 for `verify_content.py`** needs `markdown`: put a link to the package from `.venv` in a scratch folder and set `PYTHONPATH` to it. Never build with it.
3. **No accounts for tool snippets:** MLflow with a local SQLite file, W&B with `mode="offline"`, Langfuse and LangSmith with transports in memory, DVC in a scratch repository, OpenTelemetry with exporters in memory. Set `DO_NOT_TRACK=1 DVC_NO_ANALYTICS=1 MLFLOW_DISABLE_TELEMETRY=true` and a scratch `HOME`.
4. **Checks with several rounds or windows** were wrong most often. Print the values per step from the solution, derive one by hand, then decide.
5. **`structure.py` reports a false error** ("print …") if an exam question contains a line that starts with `print("`.
6. **Expect 140 items** for Stage 18, 84 predict items, 28 `norun` snippets and 159 browser jobs.
7. **Facts that will age:** versions and defaults of all tools, LangSmith's storage times, OpenTelemetry's conventions for AI, advice for GitHub Actions. Sources are in `STAGE-18-PLAN.md`.
8. **Docker Desktop is installed** since 26 December 2026: engine 29.10.2 (linux/arm64), Compose 5.8.1, buildx 0.39.0, about 4 GB of memory for containers. Building and running were tested with `hello-world`. If the agent's shell doesn't find `docker`, add `/Applications/Docker.app/Contents/Resources/bin` to `PATH`. The Mac has 8 GB of memory and about 37 GB of free disk: use small images and memory limits, ask before large downloads, and remove only containers and images you made. Stage 18's Dockerfile (`s18-m05-l02`) was tested only on an empty base image (Stage 19 later downloaded `python:3.13-slim`, with Riham's agreement). **Dockerfile comments need a line of their own:** behind a command, they break the build. `docker buildx imagetools inspect --raw` shows an image's size without downloading it.

New in Stage 19:

1. **References within the stage:** `grep -oE "s20-m[0-9]+-l[0-9]+"` over the lessons, printed next to the title from `curriculum.yaml` and the line they stand in.
2. **Phone check:** set 375 pixels, open each page, and report it if `innerWidth > 376` **or** `scrollWidth > 376`. The usual cause is inline code of more than about 35 characters without a space.
3. **Page pass:** links to sections (`?sec=…`) multiply 55 pages to 362 and take over a minute in a hidden pane. Start it without waiting and poll a variable; never start a second pass in the same tab. Search for `\bNaN\b` with exact case ("tenant" contains "nan").
4. **Don't reload two tabs at the same moment:** `http.server` dropped the connection for `app.js`, and the page stayed empty.
5. **Python 3.11 for `verify_content.py`** needs links to `pygments` as well as `markdown`.
6. **Imitations and checkers:** `moto` (`mock_aws`) for boto3; OpenTofu with its built-in `terraform_data` for plans and state without a cloud. The programs were in a scratch folder and may be gone: OpenTofu 1.13.13, kubeconform 0.8.0, actionlint 1.7.12 (from GitHub; ask before downloading again).
7. **Docker:** the images `python:3.13-slim` and `alpine` are still there; Docker Desktop was stopped after the work (`docker desktop start`). There's no local cluster: Riham chose the small set of downloads.
8. **Expect 140 items** for Stage 19, 87 predict items, 28 `norun` snippets and 159 browser jobs.
9. **Facts that will age:** GPU prices, limits of Lambda and SageMaker, Google's and Azure's product names, Kubernetes versions. Sources are in `STAGE-19-PLAN.md`.

New in Stage 20:

1. **Prove that the Python 3.11 run ran.** `verify_content.py` needs `markdown` and `pygments`: put links to both packages of `.venv` in a scratch folder and set `PYTHONPATH` to it. Then compare the sum of "items run" with the 3.9 run.
2. **zsh stops at an empty pattern:** `rm -f folder/*.txt` ends the whole command if nothing matches.
3. **Containers are** `:::warn`, `:::info`, `:::key`, `:::lab`, `:::tip`. `:::warning` appears as plain text, and the build doesn't complain.
4. **Rules about streams must not depend on how the text is cut up.** Say how many characters are looked at, not how many pieces.
5. **Expected values:** about 15 were wrong and derived again by hand; most were ties and rounding. Say in the task how ties are decided.
6. **The browser's storage** can be empty at the start (`{}`): restoring then means clearing it.
7. **Expect 141 items** for Stage 20 (one lesson has a third example), 86 predict items, 28 `norun` snippets (24 Python, 2 SQL, 2 YAML) and 160 browser jobs (141 + 19). Seconds locally, under 10 seconds in three tabs.
8. **Packages used for the snippets** (Python 3.11, scratch folder, may be gone): numpy, scikit-learn, safetensors, picklescan, fairlearn, shap, cryptography, nh3, presidio, cyclonedx, pydantic. No torch was needed. `model_signing` failed there because `OpenSSL` was missing.
9. **Security content stays defensive:** families of attacks, toy targets, no texts that would work against a real model.
10. **Facts that will age:** the dates of the EU AI Act (already moved once by the Digital Omnibus), OWASP's list, Llama Guard's categories. Sources are in `STAGE-20-PLAN.md` and `STAGE-20-AUDIT.md`.

New in Stage 22:

1. **Testing the engine without a browser:** load `data/curriculum.js` and `app/app.js` in Node's `vm` with a stand-in for `document`, and replace the last `route();` by a line that hands out `stageStats` and `recommendations`. Compare with the version from the backup.
2. **BSD `sed`** (macOS) doesn't know `0,/pattern/`. A test that plants a mistake must check that the mistake is really there.
3. **Facts that will age:** offers for free hosting, licences of the named data sets, small models (`s22-p11`), the EU AI Act (`s22-p5`). Sources are in `STAGE-22-AUDIT.md`.

New in Stage 21:

1. **All checks at once take seconds:** write one line per job to a file and run it with `xargs -0 -n 1 -P 6` and one BLAS thread; one output file per job, then add up the items. 96 lesson jobs took 6 seconds, 28 snippets with real packages 7 seconds.
2. **Python 3.11 for `verify_content.py`** needs `markdown`, `pygments` **and** `yaml` on `PYTHONPATH`.
3. **Expect 135 items** for Stage 21 (56 examples + 79 exercises; the 5 rubric exercises have no check), 83 predict items, 28 `norun` snippets, 19 exam challenges and 154 browser jobs.
4. **Format of a rubric exercise:** `@@exercise e3 level=challenge kind=rubric title="…"`, the task, `@@rubric` with about ten "- " items, hints, and `@@solution` with a model answer; no starter, no check.
5. **Pseudocode for bad designs** belongs in a `text` block. `python norun` means "runs on your own computer" and gets checked.
6. **Don't open `.md` files of the local server in the browser:** they're downloaded instead of shown.
7. **Packages used for the snippets** (Python 3.11, scratch folder, may be gone): simpy, fakeredis, tenacity, psycopg, pgvector, pixeltable-pgserver, numpy, scipy, httpx, pydantic, networkx, opentelemetry-sdk, uhashring.
8. **Facts that will age:** prices of prompt caches, offers with guaranteed availability, defaults of pgvector. Sources are in `STAGE-21-AUDIT.md`.

---

## 6. Browser verification

### 6.1 Harness (run it for every stage)

With the local server running, open `http://127.0.0.1:8765` in a fresh page, snapshot storage (`window.__snap = JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])))`), then run this; poll `window.__res`.

```js
window.__res = {done: 0, total: 0, fails: [], starterPasses: [], slow: [], finished: false, t0: Date.now()};
(async () => {
  const mods = ["s07-m01", "s07-m02" /* … every module of the stage */];
  const jobs = [];
  for (const m of mods) {
    const txt = await (await fetch(`data/stage7/${m}.js?t=${Date.now()}`)).text();
    const json = JSON.parse(txt.slice(txt.indexOf('(') + 1, txt.lastIndexOf(')')));
    for (const [lid, L] of Object.entries(json.lessons)) {
      const div = document.createElement('div');
      div.innerHTML = (L.sections || []).map(s => s.html || '').join('\n');
      div.querySelectorAll('.code[data-run]').forEach((b, i) => {
        const src = b.querySelector('.code-src') ? b.querySelector('.code-src').value : b.querySelector('pre').innerText;
        jobs.push({id: `${lid} block${i}`, code: src});
      });
      (L.exercises || []).forEach(e => {
        const d = document.createElement('div'); d.innerHTML = e.solution;
        const src = d.querySelector('.code-src') ? d.querySelector('.code-src').value : d.querySelector('pre').innerText;
        jobs.push({id: `${lid} ${e.id}`, code: src, check: e.check, starter: e.starter});
      });
    }
  }
  window.__res.total = jobs.length;
  for (const j of jobs) {
    try {
      const t = Date.now();
      const r = await PyRunner.run(j.code, j.check || null);
      if (Date.now() - t > 3000) window.__res.slow.push([j.id, Date.now() - t]);
      if (!r.ok || (j.check && !r.checkOk)) window.__res.fails.push([j.id, (r.output || '').slice(-400)]);
      if (j.starter) { const s = await PyRunner.run(j.starter, j.check); if (s.ok && s.checkOk) window.__res.starterPasses.push(j.id); }
    } catch (err) { window.__res.fails.push([j.id, 'JS error ' + err]); }
    window.__res.done++;
  }
  window.__res.finished = true;
})();
```

### 6.2 Private solutions in the browser

Run `python3 aieng-private/tools/sols_server.py stage7` (background, from a shell), then in the page fetch `http://127.0.0.1:8766/`, take each challenge's `check` and `starter` from `json.exam.exercises` (module bundles) or `data/stageN/final.js` (`.exercises`), and call `PyRunner.run(solution, check)` and `PyRunner.run(starter, check)`. Expect every solution to pass and every starter to fail; also run one **mismatched** solution against a check to prove the runner really evaluates (it returns in a few ms when warm). **Stop the server afterwards.**

### 6.3 Visual pass and clean-up

Stage page, one lesson (click a Run button), a module exam, the final exam, the projects page, an unwritten stage; check console errors. Restore `localStorage` exactly to the snapshot (`localStorage.clear()` then re-set the snapshot's keys); visiting pages creates `aiea.progress.v1`. Stop the local server.

---

## 7. Stage plan

For every stage:
1. Copy the roadmap tree from `curriculum.yaml` → `roadmap[N-1].topics` into `stageN.topics`, titles character for character (nested `children` where the roadmap has them).
2. Plan 1–4 lessons per leaf; group into modules of about 5–9 lessons, in tree order.
3. Write `docs/STAGE-N-PLAN.md` (template `STAGE-21-PLAN.md`), including versions checked on the web (dated), the overlap table ("Builds on …") and browser vs `norun` decisions.

### 7.1 The stage list (use it for every "Stage N" pointer)

| N | Stage | N | Stage |
|---|---|---|---|
| 1 | Programming Fundamentals | 13 | Fine-Tuning & Adaptation |
| 2 | Mathematics & ML Foundations | 14 | Multimodal |
| 3 | Data Engineering & Processing | 15 | Evaluation & Testing |
| 4 | Deep Learning & Neural Networks | 16 | Infrastructure & Inference (KV cache, batching, quantisation, serving) |
| 5 | Deep Learning Frameworks (PyTorch, TF/Keras, Hugging Face, CUDA) | 17 | Backend for AI |
| 6 | LLM Fundamentals (tokenization, pretraining, post-training, RLHF/DPO) | 18 | MLOps & LLMOps (tracking, monitoring, CI/CD) |
| 7 | LLM APIs & Model Integration | 19 | Cloud & DevOps |
| 8 | Prompt & Context Engineering | 20 | Security & Responsible AI |
| 9 | Embeddings & Vector Databases | 21 | System Design |
| 10 | RAG | 22 | Capstone projects |
| 11 | AI Agents | 23 | Career (portfolio, interviews) |
| 12 | AI Frameworks & Orchestration | | |

### 7.2 What earlier stages cover (link back; don't re-teach)

- **Stage 1:** Python through OOP, iterators/generators (`m04-l01`–`l03`), decorators (`m04-l04`, `l05`), context managers (`m04-l06`, `l07`), exceptions (`m04-l08`, `l09`), type hints (`m04-l10`–`l12`), Pydantic (`m04-l13`), JSON/JSONL (`m04-l14`), files (`m04-l15`), logging (`m04-l16`), YAML/CSV/XML (`m04-l19`), sqlite3 (`m04-l21`), async and HTTP (m10), testing (m12), Big O (`m07-l02`).
- **Stage 2:** linear algebra, cosine similarity (`s02-m01-l07`), PCA/SVD (`s02-m01-l11`); calculus; probability, MLE, intervals, hypothesis and A/B tests (`s02-m03-l09`–`l16`), perplexity (`s02-m03-l13`); ML fundamentals and metrics incl. recall@k/MRR/nDCG (`s02-m04-*`); DL primer (`s02-m05-*`).
- **Stage 3:** NumPy, pandas, cleaning, EDA, SQL/PostgreSQL/pgvector intro (`s03-m05-*`), formats (`s03-m06-*`), pipelines, retries and caching, scraping, Pydantic validation, contracts, leak-free splits, dedup and PII masking, data cards (`s03-m07-l01`–`l09`), tokens vs chars/4 (`s03-m04-l05`).
- **Stage 4** (NumPy): perceptrons → MLPs → autodiff tape (`s04-m01-*`); losses, optimisers, norms (`s04-m02-*`); CNNs/RNNs/LSTMs (`s04-m03-*`); attention, KV cache, RoPE, the Transformer block, tiny LM with sampling (`s04-m04-*`); embeddings, contrastive sentence encoders, recall@k, LoRA (`s04-m05-*`).
- **Stage 5** (frameworks; NumPy re-implementations of each mechanism):
  - **m01 tensors & autograd:** dtypes, promotion, NumPy interop (`s05-m01-l01`); strides, views, broadcasting, einsum (`l02`); scalar autograd engine (`l03`); tensor autograd with unbroadcast, fused cross-entropy with `ignore_index` (`l04`); `no_grad`, `detach`, version counters, hooks, custom Functions, STE (`l05`).
  - **m02 modules, data, loops:** `nn.Module` registration, buffers, train/eval (`s05-m02-l01`); layer shapes, default init, `state_dict`, checkpoint conversion (`l02`); Dataset/DataLoader/collate/samplers (`l03`); padding, bucketing, workers, worker seeding, sharding iterables (`l04`); `torch.optim` groups, AdamW exactly, schedulers, optimiser state dicts (`l05`); the training loop, accumulation incl. token-weighted losses, early stopping (`l06`); debugging: initial loss, overfit a batch, NaNs, LR finder (`l07`).
  - **m03 GPU, checkpoints, Keras:** devices, async execution, memory budget 16 B/param, activation memory and checkpointing (`s05-m03-l01`); fp16/bf16, loss scaling, GradScaler (`l02`); MFU, Amdahl, profiling, `torch.compile` (`l03`); full checkpoints, pickle risk, safetensors format, atomic writes (`l04`); determinism, generator states, exact resumption, multi-seed reporting (`l05`); Keras 3 APIs and layouts (`l06`); compile/fit/callbacks, tf.data shuffle buffers (`l07`).
  - **m04 Hugging Face:** Hub, revisions, cache, configs → parameter counts, Auto registries, `trust_remote_code` (`s05-m04-l01`); heads, outputs, label shift and `-100`, left padding, position ids, `generate()` and logits processors, KV cache (`l02`); Trainer, TrainingArguments, collators incl. MLM 80/10/10, pad = eos pitfall, `compute_metrics` (`l03`); Datasets, Arrow, batched map, fingerprints, streaming (`l04`); length stats, `group_texts`, packing with boundaries, flat token arrays (`l05`); tokenizer pipeline, WordPiece, byte-level BPE vs SentencePiece, special tokens, resizing embeddings (`l06`); offsets, `word_ids`, label alignment, entity decoding, QA spans, sliding windows (`l07`).
  - **m05 scale & CUDA:** Accelerate (`s05-m05-l01`); DDP, ring all-reduce, DistributedSampler, ZeRO 1–3/FSDP memory, TP/PP in brief (`l02`); SMs, warps, blocks, occupancy (`l03`); roofline, decode is memory-bound, tiling, coalescing, tile/wave quantisation (`l04`); streams, caching allocator, OOM debugging, fusion, online softmax/FlashAttention (`l05`).

- **Stage 6** (LLMs from the inside, NumPy):
  - **m01 architectures:** what an LM computes, perplexity and bits per byte (`s06-m01-l01`); in-context learning, hallucination, calibration (`l02`); RMSNorm, SwiGLU, the modern block (`l03`); MoE (`l04`); encoder, decoder, encoder–decoder (`l05`); GPT-2 (`l06`); BERT and cross-encoders (`l07`).
  - **m02 tokenization:** BPE training (`s06-m02-l01`); byte-level codec and streaming decode (`l02`); WordPiece and Unigram (`l03`); vocabularies, special tokens and injection (`l04`); numbers, languages, code, trailing spaces (`l05`).
  - **m03 context:** budgets, cost, prefix caching (`s06-m03-l01`); needle tests and position effects (`l02`); RoPE (`l03`); PI, NTK, Llama 3, YaRN (`l04`); GQA, latent attention, windows (`l05`); induction heads, sinks (`l06`).
  - **m04 training:** data, MinHash/LSH, contamination (`s06-m04-l01`); scaling laws (`l02`); base → instruct (`l03`); chat templates and masks (`l04`); measuring instruction tuning, judge bias, win rates (`l05`).
  - **m05 alignment and choice:** reward models (`s06-m05-l01`); policy gradients, PPO, KL (`l02`); DPO (`l03`); GRPO, reasoning, reward hacking (`l04`); parameter counts (`l05`); memory, speed, GPUs (`l06`); licences (`l07`); model choice, break-even, cascades (`l08`).

- **Stage 7 (APIs):** provider APIs and one client (`s07-m01`); keys, proxies, SSE, streaming, FastAPI (`s07-m02`); schemas, constrained decoding, validation, tools, approval, images and documents (`s07-m03`); errors, retries, idempotency, rate limits, scheduling (`s07-m04`); cost, caching, budgets, batches, breakers, routing, gateway (`s07-m05`).

- **Stage 8 (prompts and context):**
  - **m01:** roles and priority (`s08-m01-l01`); clear instructions (`l02`); few-shot formats, selection and order (`l03`, `l04`); room to think (`l05`); votes and chains (`l06`).
  - **m02:** tags and escaping (`s08-m02-l01`); output contracts (`l02`); templates, composition and tests (`l03`–`l05`).
  - **m03:** token budgets (`s08-m03-l01`); long conversations (`l02`); clearing and trimming (`l03`); compaction (`l04`); BM25 (`l05`); packing with value, variety and order (`l06`); just-in-time context (`l07`).
  - **m04:** registry and releases (`s08-m04-l01`, `l02`); injection paths, marking and screening, privileges and data flow (`l03`–`l05`).
  - **m05:** context assembly (`s08-m05-l01`); memory (`l02`); test sets (`l03`); graders and judges (`l04`); paired statistics (`l05`); improvement without overfitting (`l06`).

- **Stage 9 (embeddings and vector search):**
  - **m01:** what vectors capture (`s09-m01-l01`); sparse vectors (`l02`); roles, limits, pooling, MaxSim (`l03`); choosing a model (`l04`); batches, cache, versions (`l05`).
  - **m02:** metrics (`s09-m02-l01`); thresholds (`l02`); centring and hubs (`l03`); exact search, passages to documents (`l04`); test sets and nDCG (`l05`).
  - **m03:** recall against work (`s09-m03-l01`); IVF (`l02`); truncation, int8, bits, rescoring (`l03`); PQ (`l04`); LSH (`l05`); HNSW (`l06`); tuning (`l07`).
  - **m04:** logs, segments, deletes (`s09-m04-l01`); Pinecone, Qdrant, Weaviate, Milvus, Chroma (`l02`–`l06`); choosing, pgvector, moving (`l07`).
  - **m05:** filter strategies (`s09-m05-l01`); metadata and rights (`l02`); rank fusion (`l03`); score fusion and tuning (`l04`).

- **Stage 10 (RAG):**
  - **m01:** when RAG helps (`s10-m01-l01`); answers with sources, refusing (`l02`); synchronising a collection (`l03`); layout and reading order (`l04`); tables, quality gate (`l05`).
  - **m02:** sizes and separators (`s10-m02-l01`); structure and meaning (`l02`); overlap (`l03`); what to embed, late chunking (`l04`); records, versions, switching (`l05`).
  - **m03:** follow-ups and filters (`s10-m03-l01`); decomposition, step-back, HyDE (`l02`); k, thresholds, MMR (`l03`); cross-encoder within a time limit (`l04`); language model as reranker (`l05`); hybrid retrieval for codes and real words (`l06`).
  - **m04:** contextual retrieval (`s10-m04-l01`); parent-child, auto-merging (`l02`); multi-query (`l03`); building a graph (`l04`); neighbourhoods, PageRank, communities (`l05`); search loop with budgets (`l06`); corrective RAG (`l07`).
  - **m05:** evidence recall and losses (`s10-m05-l01`); faithful, correct, complete (`l02`); test sets (`l03`); time, cost, semantic cache (`l04`); levers, release gate, tuning (`l05`).

- **Stage 11 (agents):**
  - **m01:** degrees of freedom, when an agent is worth it (`s11-m01-l01`); controller, model, tools, events (`l02`); instruction sources and priority (`l03`); ReAct, information gain (`l04`); plans as data, replanning (`l05`).
  - **m02:** toolsets and errors that help (`s11-m02-l01`); MCP, fingerprints (`l02`); validate, permit, run, shorten, record (`l03`); generated code and sandboxes (`l04`).
  - **m03:** clearing in jumps, notes (`s11-m03-l01`); facts, episodes, procedures (`l02`); event log and reducers (`l03`); checkpoints, pause, fork (`l04`); workflow patterns (`l05`); graphs and supersteps (`l06`).
  - **m04:** traces and levers for one agent (`s11-m04-l01`); lead and helpers (`l02`); handoffs and shared work (`l03`); approvals and autonomy (`l04`); self-correction with new information, protected tests (`l05`).
  - **m05:** long runs, standstill (`s11-m05-l01`); compensation, breakers (`l02`); final state and path (`l03`); pass^k, comparing (`l04`); threats, rule of two (`l05`); rights, attack tests (`l06`).

- **Stage 13 (fine-tuning):**
  - **m01:** choosing a base, bits per byte, successive halving (`s13-m01-l01`); new tokens, continued pretraining, longer context (`l02`); an SFT run and its checks (`l03`); learning rate, forgetting, replay, interpolation (`l04`); memory and time (`l05`).
  - **m02:** map of the methods (`s13-m02-l01`); alpha, rank, learning rate (`l02`); places, capacity, DoRA (`l03`); NF4, double quantisation (`l04`); QLoRA, three ways of merging, LoftQ (`l05`).
  - **m03:** what PEFT does (`s13-m03-l01`); many adapters, combining (`l02`); formats, windows, records (`l03`); contradictions, k-centre, learning curves (`l04`).
  - **m04:** grids, seeds, Magpie (`s13-m04-l01`); filter funnel, model collapse (`l02`); distillation, reranker (`l03`); mixtures by tokens, refusals (`l04`); tool calls, reasoning, agent runs (`l05`).
  - **m05:** preference pairs, length bias (`s13-m05-l01`); DPO in practice (`l02`); benefit with seeds and traffic (`l03`); damage, memorised texts, gate (`l04`); prompt, RAG or fine-tuning (`l05`); versions, monitoring, shutdown, deletion (`l06`).

- **Stage 14 (multimodal):**
  - **m01:** patches and the vision encoder (`s14-m01-l01`); projector or cross-attention (`l02`); resolution, tiles, positions (`l03`); boxes, points, crops (`l04`); blind baselines (`l05`).
  - **m02:** preparing scans (`s14-m02-l01`); reading a line, CTC (`l02`); vision models on pages (`l03`); fields with evidence (`l04`).
  - **m03:** spectrograms (`s14-m03-l01`); Whisper, invented sentences (`l02`); live transcription, word error rate (`l03`); codebooks, text to sound (`l04`); a voice in time (`l05`).
  - **m04:** sounds and thresholds (`s14-m04-l01`); speakers (`l02`); choosing frames (`l03`); finding moments (`l04`); one space for pictures and words (`l05`); searching with pictures (`l06`).
  - **m05:** families of image generators, latents (`s14-m05-l01`); ordering and checking images (`l02`); noise and denoising (`l03`); samplers, guidance, flow (`l04`); three ways to search pages (`l05`); answers from pages (`l06`).

- **Stage 15 (evaluation):**
  - **m01:** what a demo hides, rule of three (`s15-m01-l01`); goal, limits, plan (`l02`); properties, metamorphic and mutation tests (`l03`); k of n runs, contracts, recordings (`l04`).
  - **m02:** building a judge (`s15-m02-l01`); bias, corrected rate, drift (`l02`); golden cases (`l03`); strata, weights, streams (`l04`); contamination, harnesses, Rasch (`l05`).
  - **m03:** comparing answers (`s15-m03-l01`); calibration, risk and coverage (`l02`); claims and sources (`l03`); relevance, context precision (`l04`); semantic entropy (`l05`); a detector with costs (`l06`).
  - **m04:** RAG diagnosis (`s15-m04-l01`); the first wrong step (`l02`); simulated users (`l03`); guidelines, alpha (`l04`); Dawid–Skene (`l05`).
  - **m05:** flips, false discoveries, bisecting (`s15-m05-l01`); a suite for every change (`l02`); offline against online (`l03`); experiments (`l04`); traces, sampling, CUSUM (`l05`).

- **Stage 16 (infrastructure and inference):**
  - **m01:** life of a request (`s16-m01-l01`); limits of speed (`l02`); prefill and decode (`l03`); bytes per token of the cache (`l04`); reuse and eviction (`l05`).
  - **m02:** continuous batches (`s16-m02-l01`); budgets, priorities, pre-emption (`l02`); blocks (`l03`); shared pages and hash chains (`l04`); speculative decoding (`l05`); when it pays (`l06`).
  - **m03:** scales and groups (`s16-m03-l01`); GPTQ and activation-aware rounding (`l02`); activations, FP8, QAT (`l03`); formats, flips (`l04`); pruning, low rank (`l05`); distillation (`l06`).
  - **m04:** a server around the engine (`s16-m04-l01`); versions and many adapters (`l02`); vLLM (`l03`); SGLang (`l04`); Ollama (`l05`); TensorRT-LLM, choosing (`l06`).
  - **m05:** memory budget (`s16-m05-l01`); open load, goodput (`l02`); capacity and price (`l03`); tensor and pipeline parallelism (`l04`); routing, separate phases (`l05`).

- **Stage 17 (backend):**
  - **m01:** lifespan, middleware, clean-up order (`s17-m01-l01`); threads and the loop (`l02`); WSGI and Flask (`l03`); resources, cursors, stored idempotency (`l04`); compatible changes, versions, ETags (`l05`).
  - **m02:** resumable streams (`s17-m02-l01`); WebSockets (`l02`); task groups, deadlines, hedging (`l03`); bounded queues, micro-batches (`l04`); cache-aside, stampede (`l05`); Redis, locks, slots (`l06`).
  - **m03:** tables and migrations (`s17-m03-l01`); pools (`l02`); lost updates, locks, isolation (`l03`); jobs and leases (`l04`); retries, dead letters, fairness, batches (`l05`); queues and logs (`l06`); outbox, inbox (`l07`).
  - **m04:** passwords, sessions, JWT, rotation (`s17-m04-l01`); OpenID Connect, PKCE (`l02`); permissions (`l03`); limits by requests, tokens, places (`l04`); attacks on APIs (`l05`); SSRF, webhooks (`l06`).
  - **m05:** monolith or services (`s17-m05-l01`); deadlines, retry budgets, breakers (`l02`); the path of a question, versions, records (`l03`); degradation, capacity, rollouts (`l04`).

- **Stage 18 (MLOps):**
  - **m01:** the life of a model (`s18-m01-l01`); features as of a point in time, skew (`l02`); run records (`l03`); noise floor, fair comparisons (`l04`); MLflow tracking (`l05`); signatures, packed models (`l06`).
  - **m02:** live curves, offline runs (`s18-m02-l01`); searches, ASHA (`l02`); traces, masking, Langfuse (`l03`); prompt store, scores (`l04`); LangSmith's trees, datasets, experiments (`l05`).
  - **m03:** contracts of prompts (`s18-m03-l01`); lock files (`l02`); registry (`l03`); shadow, champion, the way back (`l04`); DVC (`l05`); pipelines that skip (`l06`).
  - **m04:** context across programs, tail sampling (`s18-m04-l01`); histograms, burn rate (`l02`); attribution (`l03`); unusual days, forecast (`l04`); drift (`l05`); late labels (`l06`).
  - **m05:** jobs, caches, OIDC, untrusted code (`s18-m05-l01`); digests, canary, database steps (`l02`); gates with evidence (`l03`); tests from errors, flaky tests (`l04`); retraining, feedback loops (`l05`).

- **Stage 19 (Cloud & DevOps):**
  - **m01:** objects, conditional writes (`s19-m01-l01`); policies, storage costs (`l02`); machines, networks (`l03`); spot (`l04`); functions, cold starts (`l05`); events that repeat (`l06`).
  - **m02:** ECS and EKS (`s19-m02-l01`); SageMaker (`l02`); Google Cloud, Cloud Run (`l03`); Vertex AI (`l04`); Azure (`l05`).
  - **m03:** images (`s19-m03-l01`); processes, signals (`l02`); controllers (`l03`); scheduler (`l04`); probes, updates (`l05`); services, settings, policies (`l06`).
  - **m04:** matrix, concurrency (`s19-m04-l01`); shared workflows, runners (`l02`); GitOps (`l03`); previews (`l04`); plan (`l05`); state (`l06`).
  - **m05:** choosing and paying for GPUs (`s19-m05-l01`); interruptible training (`l02`); autoscaler (`l03`); slow starts, reserve (`l04`); regions, recovery (`l05`).

- **Stage 20 (Security & Responsible AI):**
  - **m01:** doors for instructions, invisible characters (`s20-m01-l01`); labels (`l02`); learning attackers (`l03`); jailbreaks (`l04`); red teams in numbers (`l05`).
  - **m02:** ways out (`s20-m02-l01`); memorisation, differential privacy (`l02`); envelope encryption (`l03`); retention and deletion (`l04`); finding (`l05`), replacing (`l06`), re-identification (`l07`).
  - **m03:** capabilities (`s20-m03-l01`); outputs in HTML, tables, XML, terminals (`l02`); walls (`l03`); an agent's workspace (`l04`); pickles, safetensors (`l05`); manifests, signatures, parts lists (`l06`).
  - **m04:** adversarial examples (`s20-m04-l01`); poisoning, stealing models (`l02`); definitions of fairness (`l03`); language models, what helps (`l04`); Shapley values (`l05`); saliency, probes, residual stream (`l06`).
  - **m05:** the EU AI Act, roles, supervision (`s20-m05-l01`); evidence, logs that show changes (`l02`); categories, thresholds (`l03`); checking streams (`l04`).

- **Stage 21 (System Design):**
  - **m01:** estimates (`s21-m01-l01`); bottlenecks (`l02`); blocks and sizes of RAG (`l03`); fresh, permitted, replaceable (`l04`); freedom of agents (`l05`); a home for long runs (`l06`).
  - **m02:** catalogue and policy (`s21-m02-l01`); load over quotas (`l02`); degrees of separation (`l03`); fair shares, shuffle sharding (`l04`); layers of caches (`l05`); semantic cache (`l06`).
  - **m03:** truth and copies (`s21-m03-l01`); shards (`l02`); large runs (`l03`); leases, fencing (`l04`); reach of a failure, levels (`l05`); metastable failures (`l06`).
  - **m04:** cost model (`s21-m04-l01`); order of measures (`l02`); longest path (`l03`); tails, second attempts (`l04`); contention, coherence (`l05`); cells (`l06`).
  - **m05:** nines, common causes (`s21-m05-l01`); targets, policy, quality from samples (`l02`); Pareto, weights, value of a trial (`l03`); design document, review, decision records (`l04`).

### 7.3 Promises earlier stages make to later ones (honour them)

Stages 3 and 4 promises: see `HANDOVER-Stages-5-to-23.md` Section 7.3 (those to Stages 6–11 are fulfilled or listed in the audits; the ones to Stages 12–21 are open).

**Stage 5's promises** (new):

| Stage | Promised topic (Stage 5 lesson) |
|---|---|
| 7 | API sampling parameters = `generate()` arguments (`s05-m04-l02`); temperature 0 isn't bitwise deterministic (`s05-m03-l05`); token pricing with the provider's tokenizer (`s05-m04-l06`, `l05`); self-hosting open weights (`s05-m04-l01`); logits vs log-probabilities (`s05-m03-l07`) |
| 8 | tokenisation quirks (leading spaces, newlines) in prompts and stop sequences (`s05-m04-l06`) |
| 9 | embeddings from `hidden_states` with masked mean pooling (`s05-m04-l02`) |
| 10 | chunking with overlap = sliding windows (`s05-m04-l07`, `s05-m04` exam c2); document → chunks with batched map (`s05-m04-l04`); citations via offsets (`s05-m04-l07`); embedding-model length limits (`s05-m04-l05`) |
| 13 | **chat templates, prompt-token masking with `-100`, SFT packing with boundaries** (`s05-m04-l02`, `l05`); TRL `SFTTrainer` on top of the Trainer (`s05-m04-l03`); freezing, trainable-parameter counts, `target_modules` names (`s05-m01-l05`, `s05-m02-l01`); token-weighted accumulation (`s05-m02-l06`); recipes (`s05-m02-l05`); memory and ZeRO/FSDP for full fine-tuning (`s05-m03-l01`, `s05-m05-l02`); bf16 (`s05-m03-l02`); adding tokens + resizing (`s05-m04-l06`); initial-loss check for fine-tunes (`s05-m02-l07`); multi-seed comparisons (`s05-m03-l05`); FlashAttention for long context (`s05-m05-l05`) |
| 15 | evaluate on the natural distribution (`s05-m02-l03`); seeds and statistics (`s05-m03-l05`); `metric_for_best_model` and test-once (`s05-m04-l03`); duplicates in distributed evaluation (`s05-m05-l01`); pinned revisions (`s05-m04-l01`) |
| 16 | **decode roofline and batching** (`s05-m05-l04`, `s05-m05` exam c2); KV cache in `generate()` (`s05-m04-l02`); quantisation int8/FP8 (`s05-m03-l02`); CUDA graphs (`s05-m03-l03`); continuous batching vs padding (`s05-m02-l04`); tensor-parallel serving (`s05-m05-l02`); caching allocator ↔ PagedAttention (`s05-m05-l05`); fused kernels (`s05-m05-l05`); STE for QAT (`s05-m01-l05`); checkpoint conversion / GGUF (`s05-m02-l02`); edge export (`s05-m03-l06`) |
| 18 | `report_to` and training curves (`s05-m04-l03`, `s05-m02-l06`, `l07`); model registries and checkpoint metadata (`s05-m03-l04`); version pinning and stale caches (`s05-m03-l05`, `s05-m04-l04`) |
| 19 | cost from MFU (`s05-m03-l03`); pre-emptible GPUs and atomic checkpoints, object-store "latest" pointers (`s05-m03-l04`); interconnects (`s05-m05-l02`); hardware selection by bandwidth and precision (`s05-m05-l03`, `l04`); `accelerate launch` on clusters (`s05-m05-l01`); shared GPUs (`s05-m05-l05`) |
| 20 | pickle, `weights_only`, safetensors, `trust_remote_code` (`s05-m03-l04`, `s05-m04-l01`); PII redaction with NER offsets (`s05-m04-l07`); forward hooks for interpretability (`s05-m01-l05`) |

**Stage 6's promises** (new; Stage 5's to Stage 6 are all fulfilled, see `STAGE-6-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 7 | function calls, constrained output token by token (tokens spanning several grammar symbols), log-probabilities from APIs, setting the amount of thinking, UTF-8 split across HTTP chunks (← `s06-m02-l02`) |
| 8 | few-shot formats and why consistency helps (← `s06-m03-l06`), trailing whitespace in templates (← `s06-m02-l05`), clear instructions before fine-tuning |
| 9 | first-stage retrieval with bi-encoders, contrastively trained BERT-style models (← `s06-m01-l05`, `l07`) |
| 10 | cross-encoder reranking (← `s06-m01-l07`), retrieval instead of long contexts (← `s06-m03-l02`), cleaning document collections (← `s06-m04-l01`) |
| 11 | growing agent histories and prefix caching (← `s06-m03-l01`), rewards for tool use, tests out of reach of coding agents (← `s06-m05-l04`) |
| 13 | SFT and DPO in practice with TRL (← `s06-m04-l04`, `s06-m05-l03`), LoRA targets incl. GPT-2's `fan_in_fan_out`, reserved tokens, keeping RoPE scaling settings |
| 14 | Whisper as encoder–decoder, rotary positions for images and video |
| 15 | evaluation in depth: judges, win rates, contamination (← `s06-m04-l01`, `l05`) |
| 16 | serving MoE, KV-cache limits and quantisation, speculative decoding, quantisation methods, GGUF conversion, engine support for attention variants (← `s06-m05-l06`, `s06-m03-l05`) |
| 20 | special-token injection (← `s06-m02-l04`), EU AI Act in detail (← `s06-m05-l07`) |

**Stage 7's promises** (new; the earlier ones to Stage 7 are fulfilled, see `STAGE-7-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 9, 10 | retrieval instead of sending whole documents; an index over chunks with page markers (← `s07-m03-l08`); batches for preparing data (← `s07-m05-l03`) |
| 11 | agents on top of the tool loop, MCP (← `s07-m03-l04`–`l06`), durable execution (← `s07-m04-l03`) |
| 12 | ready-made gateways such as LiteLLM, and what frameworks do about retries (← `s07-m04-l02`, `s07-m05-l06`) |
| 14 | how pixels become vectors (← `s07-m03-l07`) |
| 15 | success rates for choosing models and routers, regular tests of a fallback, evaluation runs with schedulers and batches (← `s07-m04-l05`, `s07-m05-l01`, `l04`, `l05`) |
| 16 | parallelism of self-hosted models (← `s07-m04-l05`) |
| 17 | databases, deployment, scaling and background jobs around the FastAPI service (← `s07-m02-l06`) |
| 18 | traces of calls and tool rounds, without keys in them (← `s07-m02-l01`, `s07-m03-l05`) |
| 20 | prompt injection in depth (← `s07-m03-l06`, `l07`), protecting a gateway that sees all prompts (← `s07-m05-l06`) |

**Stage 8's promises** (new; the earlier ones to Stage 8 are fulfilled, see `STAGE-8-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 9 | embeddings as the answer to BM25's weakness with synonyms (← `s08-m03-l05`), choosing few-shot examples by similarity (← `s08-m01-l04`) |
| 10 | hybrid search and a model that sorts the best 50 (← `s08-m03-l05`), example selection as retrieval (← `s08-m01-l04`), faithfulness as a judge question (← `s08-m05-l04`), remedies when information is missing (← `s08-m05-l06`) |
| 11 | the model chooses the next step, unlike a chain (← `s08-m01-l06`); long system prompts from many sources (← `s08-m02-l04`); helpers with their own context (← `s08-m05-l01`); agent security (← `s08-m04-l05`) |
| 12 | template classes in frameworks (← `s08-m02-l03`), programs that improve prompts (← `s08-m05-l06`) |
| 13 | fine-tuning when instructions and examples aren't enough, or a style can't be described (← `s08-m01-l02`, `l03`, `s08-m05-l06`) |
| 15 | whole evaluation systems and continuous measurement (← `s08-m05-l03`) |
| 20 | access rights checked in code at each fetch (← `s08-m03-l07`); keys, sandboxes, supply chains, law (← `s08-m04-l05`) |

**Stage 9's promises** (new; the earlier ones to Stage 9 are fulfilled, see `STAGE-9-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 10 | splitting long documents, one vector per section (← `s09-m01-l03`, `s09-m02-l03`, `l04`); reranking the best 50–100 with a cross-encoder (← `s09-m01-l03`, `s09-m02-l05`, `s09-m05-l03`, `l04`); a second model that checks whether a hit is relevant (← `s09-m02-l02`); several formulations of a question (← `s09-m05-l03`); does better recall give better answers? (← `s09-m03-l07`). The final project `s09-final` is meant as the foundation |
| 16 | codebooks for the KV cache and weights (← `s09-m03-l04`) |
| 19 | consistency in distributed databases (← `s09-m04-l05`) |
| 20 | real deletion of personal data, incl. backups (← `s09-m04-l01`); agents with the rights of the user (← `s09-m05-l02`) |

**Stage 10's promises** (new; the earlier ones to Stage 10 are fulfilled, see `STAGE-10-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 11 | search as one tool among several (← `s10-m01-l01`); agents, planning and memory beyond the search loop (← `s10-m04-l06`) |
| 13 | a small cross-encoder that learns from a large model's judgements (← `s10-m03-l05`) |
| 14 | searching with pictures; diagrams that are described by a model and indexed (← `s10-m01-l04`) |

`STAGE-10-PLAN.md` also leaves these to later stages, without a promise in a lesson: RAG frameworks (12), fine-tuning embedding models (13), evaluation platforms (15), serving (16), security in depth (20). `s10-final` can be the foundation for Stage 17 projects.

**Stage 11's promises** (new; the earlier ones to Stage 11 are fulfilled, see `STAGE-11-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 12 | reducers per field (← `s11-m03-l03`); LangGraph as state, nodes, conditional edges, supersteps, checkpoints (← `s11-m03-l06`); handoffs as ready-made building blocks (← `s11-m04-l03`); runner, session, hooks and tools in agent SDKs (← `s11-m01-l02`) |
| 18 | collecting traces in operation (← `s11-m01-l02`) |
| 20 | when the law requires human supervision (← `s11-m04-l04`) |

**Stage 12's promises** (new; the earlier ones to Stage 12 are fulfilled, see `STAGE-12-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 13 | when an optimised prompt is enough and when fine-tuning is needed (← `s12-m03-l05`) |
| 15 | tests for contents that types can't check (← `s12-m02-l04`); evaluating real answers, since test models only check the plumbing (← `s12-m03-l03`) |
| 17 | dependency injection and middleware in FastAPI (← `s12-m03-l02`, `s12-m01-l02`); queues between services (← `s12-m02-l03`) |
| 18 | the number of repetitions as a value to monitor (← `s12-m03-l03`) |
| 20 | deleting stored threads, data protection (← `s12-m01-l04`) |

`STAGE-11-PLAN.md` also leaves these to later stages, without a promise in a lesson: training agents (13), evaluation platforms (15), serving (17), security in depth (20). The runtime from `s11-p1` is a good basis for a Stage 12 project: the same agent once with your runtime and once with a framework.

**Stage 13's promises** (new; the earlier ones to Stage 13 are fulfilled, see `STAGE-13-AUDIT.md`):

| Stage | Promised topic |
|---|---|
| 16 | formats and quantisation for operation, loading an adapter separately or merged (← `s13-m02-l04`, `l05`); engines that serve many adapters in one batch (← `s13-m03-l02`); support for a model, its tokenizer and RoPE settings (← `s13-m01-l01`, `l02`) |
| 18 | run records as a system (← `s13-m01-l03`); model registries and automatic retraining (← `s13-m05-l06`) |
| 19 | interruptible machines with checkpoints (← `s13-m01-l05`) |
| 20 | rights and laws in detail: deletion, licences, outputs as training data (← `s13-m05-l06`) |

`STAGE-13-PLAN.md` also leaves these to later stages, without a promise in a lesson: fine-tuning multimodal models (14), evaluation platforms (15), GGUF (16). `s13-final` can be the foundation for Stage 16 and 18 projects.

**Stage 14** makes no new promises in its lessons; the earlier ones to Stage 14 are fulfilled (see `STAGE-14-AUDIT.md`). `STAGE-14-PLAN.md` leaves these to later stages: evaluation platforms (15), serving multimodal models (16), deepfakes and law in depth (20). Fine-tuning multimodal models, which Stage 13's plan left to Stage 14, isn't covered. `s14-final` can be the foundation for Stage 17 projects.

**Stage 15** makes no new promises in its lessons; the earlier ones to Stage 15 are fulfilled (see `STAGE-15-AUDIT.md`), so rows for Stage 15 in the tables above are history. `STAGE-15-PLAN.md` leaves these to later stages: operating tracing and dashboards (18), attacks and red teaming in depth (20). `s15-final` can be the foundation for a Stage 18 project.

**Stage 16's promises** (new; the earlier ones to Stage 16 are fulfilled, see `STAGE-16-AUDIT.md`, so rows for Stage 16 in the tables above are history):

| Stage | Promised topic |
|---|---|
| 17 | the web service with database and queue around a model server (← `s16-m04-l01`) |
| 18 | dashboards and alerts for an engine's metrics (← `s16-m05-l03`) |
| 19 | renting GPUs and scaling automatically (← `s16-m05-l03`) |

`STAGE-16-PLAN.md` also leaves attacks in depth to Stage 20. `s16-final` can be the foundation for projects in Stages 17 to 19.

**Stage 17's promises** (new; the earlier ones to Stage 17 are fulfilled, see `STAGE-17-AUDIT.md`, so rows for Stage 17 in the tables above are history):

| Stage | Promised topic |
|---|---|
| 20 | automatic security tests in depth (← `s17-m04-l05`); checking inputs and outputs of a model (← `s17-m05-l03`) |

`STAGE-17-PLAN.md` also leaves these to later stages, without a promise in a lesson: dashboards, tracing products, CI/CD (18); containers, Kubernetes, managed databases, automatic scaling (19); prompt injection in depth, secrets management, law (20); large design tasks (21). `s17-final` can be the foundation for projects in Stages 18 to 21.

**Stage 18's promises** (new; the earlier ones to Stage 18 are fulfilled, see `STAGE-18-AUDIT.md`, so rows for Stage 18 in the tables above are history):

| Stage | Promised topic |
|---|---|
| 20 | which records laws ask for (← `s18-m01-l01`); storage time, access and deletion for traces (← `s18-m02-l03`) |

`STAGE-18-PLAN.md` also leaves these to later stages, without a promise in a lesson: Kubernetes, infrastructure as code, cloud services, automatic scaling (19); secrets management, supply chain attacks, law (20); designing whole platforms (21). `s18-final` can be the foundation for projects in Stages 19 to 21.

**Stage 19 makes no new promises** in its lessons; the earlier ones to Stage 19 are fulfilled (see `STAGE-19-AUDIT.md`), so rows for Stage 19 in the tables above are history. `STAGE-19-PLAN.md` leaves these to later stages: secrets, supply chain and law in depth (20); designing whole platforms (21). `s19-final` can be the foundation for a project in Stage 21.

**Stage 20 makes no new promises** in its lessons, and the earlier ones to Stage 20 are fulfilled (see `STAGE-20-AUDIT.md`), so rows for Stage 20 in the tables above are history. `STAGE-20-PLAN.md` leaves designing whole platforms to Stage 21. `s20-final` can be the foundation for a project in Stage 21.

**Stage 21 makes no new promises** in its lessons, and the earlier ones to Stage 21 are fulfilled (see `STAGE-21-AUDIT.md`), so rows for Stage 21 in the tables above are history. `s21-final` can be the foundation for a project in Stage 22.

**Stage 22's promise** to Stage 23: each project ends with a demo, a README and a report ("What to show"). "Build a Strong GitHub Portfolio", "Write Technical Articles" and "Build in Public" should start from exactly these.

### Stage 23

See Section 8. The topic tree is in `curriculum.yaml` → `roadmap`.

---

## 8. Stage 23 and open decisions

### 8.1 Open decisions (confirm with Riham)

1. Stage 22: **decided on 26 December 2026: 5 of 13 are required** (3, 5, 11, 12, 13).
2. Rubric (self-assessed) exercises for non-code topics: **used in Stage 21** as this handover foresaw (5 of 84: the last exercise of each module, with a model answer). Please confirm for Stage 23, which would need more of them.
3. The just-enough FastAPI lesson (`s07-m02-l06`) is an extra topic. **Decided on 22 December 2026: keep it.** Stage 17 built on it.
4. Commits: make the folder a git repository, with a branch per stage?
5. Make the browser harness a page or tool in the repo (e.g. `tools/browser-check.html`, excluded from `index.html`)?
6. Keep all stages open permanently, or switch `ALL_STAGES_OPEN` back to `false` later?
7. Keep a permanent framework venv (for example `/Users/rihambichara/Documents/aieng-private/fwenv`) instead of recreating it per stage? It's about 1 GB.
8. Move the helper scripts from `aieng-private/tools/` into `tools/` in the repo (they contain no private data)?
9. Stages 2–5 predict widgets mostly have the right answer first (Stage 4 and 5: always). Shuffle options in `app/widgets.js`, or change the files?
10. Correct the old stage numbers in Stage 1 (about 18), 2 and 4? See `STAGE-6-AUDIT.md`.
11. Cloud services: Stage 19 was built without accounts. **Decided on 26 December 2026:** Docker Desktop and a small set of downloads, no local cluster. Ask again if a later stage needs more.
12. **New:** two Stage 18 pages (`#/exam/s18-m02`, `#/final-exam/18`) are 15 pixels too wide on a phone, because the lesson title in a quiz badge can't wrap. One line in `app/styles.css` would fix it for all stages.

### 8.2 Before Stage 23

- **The 12 topics:** portfolio, resume, Python and SQL interviews, ML and LLM fundamentals, system design, RAG and agent architectures, inference optimisation, case studies, open source, articles, building in public, applying.
- **Ideas agreed as a direction** (26 December 2026): three strong projects instead of ten ordinary ones; a timed question bank that's checked automatically; explaining a concept in two minutes; diagnosing broken systems; calculations of memory, speed and cost; one article per project; a table to follow applications.
- **Don't teach the subjects again.** Link back: system design to `s21-m05-l04`, inference to Stage 16, statistics to Stage 2. Stage 23 adds practice under interview conditions.
- **No invented facts** about salaries, companies or success rates, and no invented quotations from interviews.
- **Stage 23:** guide-style lessons; practice as quizzes, interview question banks, rubric exercises and checklists. Search for job-market facts and date them.

---

## 9. Process per stage (as used for Stages 5 to 22)

1. **Back up** the folder (`tar czf …/aieng-private/backups/aieng-main-<date>-before-stageN.tgz --exclude=.venv .`).
2. **Check versions on the web** for the stage's libraries, SDKs and models; date them in the plan.
3. **Plan:** `docs/STAGE-N-PLAN.md` (tree → lessons → modules, overlap table, browser vs `norun`, packages, projects).
4. **Curriculum:** add the `stageN` block and `projects-stageN.yaml`; build.
5. **Set up the framework venv** if the stage uses libraries (Section 1.4).
6. **Module by module:**
   - verify library facts in the venv before writing them;
   - write each lesson; `aieng-private/tools/chk.sh <id>` (0 raised or failed, predicts OK); `norun.py` on lessons with framework snippets; `failat.py` to debug a failing check;
   - write the exam and private solutions; `check_exam.py` (0 problems); build.
7. **Final exam:** 40 questions + 4 new integrative challenges; private solutions; `check_exam.py`.
8. **Full local run:** `verify_content.py` over every lesson (via `xargs`); every exam with `check_exam.py`; `check_predicts.py` with `FRAMEWORK_PYTHON`; build; a script that checks every lesson has exactly the 10 sections, 3 exercises, 6 quizzes and 2 widgets; list every `Stage N` mention with context and compare with Section 7.1; resolve every backticked lesson ID and `lesson=`, and **compare its title with the text around it**.
9. **Browser run (Section 6):** harness, private solutions via `sols_server.py`, visual pass, restore `localStorage`, stop servers.
10. **Audit:** `docs/STAGE-N-AUDIT.md` (template `STAGE-21-AUDIT.md`) incl. a "Promises honoured" section.
11. **README:** add a "Current content: Level N complete" section and folder layout lines.
12. **Update this handover** (or write the next one) with the stage's promises and lessons learned. **Report** to Riham. Commit only if asked.

**Quality gates:** 0 build errors; 0 verify failures locally and in the browser; every bare starter fails; every exam challenge solved by a private solution (locally and in the browser); 0 predict mismatches (framework predicts run, not skipped); exact lesson structure; no placeholders, no `or True`; cross-stage references and lesson IDs correct; no personal names in examples.

**Pace that worked:** one lesson per write-and-verify cycle, exam right after its last lesson. Stage 5 needed about one fix per 1–2 lessons (mostly expected values and demos that didn't show their point).

---

## 10. State checklist (verify when you start)

- [ ] `.venv/bin/python tools/build.py` prints, among other lines:
  - Stage 5: `s05-m01: 5/5` … `s05-m05: 5/5`, each `exam=yes`; Stage 6: `s06-m01: 7/7`, `5/5`, `6/6`, `5/5`, `8/8`, `topics: 15 groups, 31 lessons placed`; Stage 7: `6/6`, `6/6`, `8/8`, `5/5`, `6/6`; Stage 8: `6/6`, `5/5`, `7/7`, `5/5`, `6/6`, `topics: 12 groups, 29 lessons placed`; Stage 9: `5/5`, `5/5`, `7/7`, `7/7`, `4/4`, `topics: 11 groups, 28 lessons placed`; Stage 10: `5/5`, `5/5`, `6/6`, `7/7`, `5/5`, `topics: 18 groups, 28 lessons placed`; Stage 11: `5/5`, `4/4`, `6/6`, `5/5`, `6/6`, `topics: 16 groups, 26 lessons placed`; Stage 12: `5/5`, `5/5`, `5/5`, `4/4`, `5/5`, `topics: 11 groups, 24 lessons placed`; Stage 13: `5/5`, `5/5`, `4/4`, `5/5`, `6/6`, `topics: 12 groups, 25 lessons placed`; Stage 14: `5/5`, `4/4`, `5/5`, `6/6`, `6/6`, `topics: 11 groups, 26 lessons placed`; Stage 15: `4/4`, `5/5`, `6/6`, `5/5`, `5/5`, `topics: 15 groups, 25 lessons placed`; Stage 16: `5/5`, `6/6`, `6/6`, `6/6`, `5/5`, `topics: 17 groups, 28 lessons placed`; Stage 17: `5/5`, `6/6`, `7/7`, `6/6`, `4/4`, `topics: 14 groups, 28 lessons placed`; Stage 18: `6/6`, `5/5`, `6/6`, `6/6`, `5/5`, `topics: 14 groups, 28 lessons placed`; Stage 19: `6/6`, `5/5`, `6/6`, `6/6`, `5/5`, `topics: 10 groups, 28 lessons placed`; Stage 20: `5/5`, `7/7`, `6/6`, `6/6`, `4/4`, `topics: 13 groups, 28 lessons placed`; Stage 21: `6/6`, `6/6`, `6/6`, `6/6`, `4/4`, `topics: 14 groups, 28 lessons placed`;
  - `final exam: 40 questions, 4 challenges` for each of the twenty-one stages;
  - `stage1: 11 projects` … `stage21: 3 projects`, `stage22: 13 projects`;
  - `Build OK (0 errors)`.
- [ ] Re-run the Stage 21 exam checks (Section 1.5): 5 × "3 challenges, 0 problems" and the final "4 challenges, 0 problems".
- [ ] `ls /Users/rihambichara/Documents/aieng-private/tools` shows the helpers of Section 1.3; recreate the framework venv (Section 1.4) if needed and run `FRAMEWORK_PYTHON=… check_predicts.py content-src/stage21`: 83 items, 0 problems, 0 need a human look.
- [ ] Open the site: `#/stage/21` shows its topics, 5 exams, 3 projects and the final exam; `#/stage/22` shows 5 required and 8 optional projects; `#/stage/23` says lessons are being written. Restore `localStorage` afterwards.
- [ ] Read `docs/STAGE-21-PLAN.md`, `docs/STAGE-21-AUDIT.md` and two Stage 21 lessons (e.g. `s21-m03-l06` and `s21-m05-l04`) to calibrate depth and style.
- [ ] Settle the open decisions for Stage 23 with Riham (Section 8.1), then write `docs/STAGE-23-PLAN.md`.
