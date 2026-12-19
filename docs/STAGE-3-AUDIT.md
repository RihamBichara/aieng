# Stage 3 audit: Data Engineering & Processing

_Written 19 December 2026, after the last content change. Every number below comes from a tool run on that date._

## Summary

| Item | Count | Status |
|---|---|---|
| Lessons | 49 in 7 modules | written, verified locally and in the browser |
| Exercises | 147 (3 per lesson: basic, practical, challenge) | solutions pass; bare starters fail their checks (locally and in Pyodide) |
| Lesson quiz questions | 294 (6 per lesson) | exactly one correct option each (enforced by build) |
| Widgets | 98 (one predict + one flow per lesson) | predict answers re-run by `tools/check_predicts.py` |
| Runnable code examples | 146 (2–3 per lesson, several with plots) | all run without errors locally **and in Pyodide 0.26.4** |
| Module exams | 7 (20–22 questions + 3 challenges each) | every challenge solved by a private solution |
| Stage final exam `stage3-final` | 40 questions + 4 challenges | every challenge solved by a private solution |
| Projects | 4 (`s03-p1` … `s03-p3`, `s03-final`) | in `content-src/projects-stage3.yaml` |
| Build | `tools/build.py` | **Build OK (0 errors)**; Stage 3: 12 topic groups, 49 lessons placed |

## Per-module numbers

| Module | Lessons | Avg size (KB) | Code examples | Widgets | Exercises | Quiz Qs | Exam (Qs + challenges) | Study time |
|---|---|---|---|---|---|---|---|---|
| s03-m01 NumPy | 6 | 17.0 | 18 | 12 | 18 | 36 | 20 + 3 | 4.8 h |
| s03-m02 pandas | 8 | 17.9 | 24 | 16 | 24 | 48 | 22 + 3 | 6.7 h |
| s03-m03 Cleaning & Transformation | 8 | 20.9 | 24 | 16 | 24 | 48 | 21 + 3 | 7.0 h |
| s03-m04 Exploratory Data Analysis | 5 | 17.3 | 15 | 10 | 15 | 30 | 20 + 3 | 4.0 h |
| s03-m05 SQL & PostgreSQL | 8 | 20.8 | 23 | 16 | 24 | 48 | 22 + 3 | 6.8 h |
| s03-m06 Data Formats | 5 | 19.5 | 15 | 10 | 15 | 30 | 20 + 3 | 4.0 h |
| s03-m07 Pipelines, Scraping, Validation & Dataset Prep | 9 | 21.2 | 27 | 18 | 27 | 54 | 22 + 3 | 7.3 h |
| **Total** | **49** | 19.4 (range 15.2–24.5) | 146 | 98 | 147 | 294 | 147 + 21 | ≈ 41 h + exams and projects |

## Verification runs

| Tool | Command | Result |
|---|---|---|
| Lesson verifier | `verify_content.py` on all 49 `s03-*` lessons (IDs piped through `xargs`) | **293 items run, 0 raised or failed** (146 code blocks; 147 exercises, each solution passing its check and its bare starter failing it) |
| Exam checker | `check_exam.py content-src/stage3/s03-m0N/exam.md …/stage3/s03-m0N.py` for N = 1–7 | **3 challenges, 0 problems** for each module |
| Final exam checker | `check_exam.py content-src/stage3/final-exam.md …/stage3/stage3-final.py` | **4 challenges, 0 problems** |
| Predict checker | `check_predicts.py content-src/stage3` | **161 predict items, 0 problems, 0 need a human look** |
| Build | `build.py` | Build OK, 0 errors; 7 modules with exams, final exam 40 questions + 4 challenges, 4 projects; `data/stage3` is 3.7 MB |
| Cross-references | grep `Stage [0-9]+` and every backticked lesson ID / `lesson=` in Stage 3 sources | all stage numbers match the roadmap; **all lesson references resolve** |
| **Browser (new for Stage 3)** | an in-page harness calling `PyRunner.run` on every runnable block and every exercise (solution + check, then bare starter + check) from the built bundles | **146/146 code blocks run; 147/147 solutions pass after one fix; 0 bare starters pass**; 8 private exam solutions (the Pyodide-sensitive ones: fastparquet, SQLite window functions and savepoints, BeautifulSoup, Pydantic) pass in a fresh session |

The private exam solutions live outside the site, in `/Users/rihambichara/Documents/aieng-private/exam-solutions/stage3/`
(`s03-m01.py` … `s03-m07.py`, `stage3-final.py`). They are **not shipped**, and from that folder they all re-check
with 0 problems. They were run in the browser through `PyRunner.run` only, never pasted into the site's editors, so
nothing was saved to `aiea.code.v1`; local storage was restored to its original (empty) state afterwards.

## Coverage matrix: roadmap leaves → lessons → assessment

| Roadmap leaf | Lessons | Exam questions | Exam challenge | Final exam | Project |
|---|---|---|---|---|---|
| **NumPy** | m01-l01–l06 | m01 x1–x20 | c1 (latest value per id), c2 (vectorised forward fill), c3 (streaming histogram) | f1–f6 | p1 |
| **Pandas** | m02-l01–l08 | m02 x1–x22 | c1 (safe joins), c2 (retention cohorts), c3 (sessionise click streams) | f7–f12, **c1** (daily model-usage report) | p1 |
| **Data Cleaning** | m03-l01–l04 | m03 x1–x12 | c1 (clean and dedupe contacts), c2 (group-wise robust outliers) | f13–f15 | p2 |
| **Data Transformation** | m03-l05–l08 | m03 x13–x21 | c3 (leakage-safe target encoder) | f16–f18, **c2** (leak-free cleaner) | p2 |
| **Exploratory Data Analysis** | m04-l01–l05 | m04 x1–x20 | c1 (profile report), c2 (standardised rates), c3 (text profile) | f19–f23 | p2 |
| **SQL & PostgreSQL** | m05-l01–l08 | m05 x1–x22 | c1 (health report without fan-out), c2 (streaks), c3 (idempotent loader) | f24–f29, **c3** (JSONL → SQL + ranking) | p3 |
| **JSON & JSONL** | m06-l01–l02 | m06 x1–x8 | c1 (tool-call logs) | f30, f31 | final |
| **CSV, XML & Parquet** | m06-l03–l05 | m06 x9–x20 | c2 (messy CSV export), c3 (XML → partitioned Parquet) | f32–f34 | final |
| **Data Pipelines** | m07-l01–l02 | m07 x1–x6 | — | f35, **c4** (validated incremental ingestion) | final |
| **Web Scraping** | m07-l03–l04 | m07 x7–x12 | c1 (extract articles) | f36 | final |
| **Data Validation** | m07-l05–l06 | m07 x13–x18 | — | f37, f38, **c4** | p3, final |
| **Dataset Preparation** | m07-l07–l09 | m07 x19–x22 | c2 (leak-free splits), c3 (documented chat dataset) | f39, f40 | final |

Every roadmap leaf has lessons, module-exam questions and final-exam coverage; the two leaves without a
module-exam challenge (Data Pipelines, Data Validation) are covered by final-exam challenge c4 and by the final project.

## Issues found and fixed during writing

These are worth knowing when writing later stages (they are repeated as pitfalls in the handover):

- **Pyodide loads packages only from `import` lines.** `df.to_parquet(..., engine="fastparquet")` without
  `import fastparquet` failed in the browser ("Missing optional dependency"), and passed locally. It also passed in the
  browser *if an earlier block had imported fastparquet*, so a warm session hides the bug. Fixed by importing the engine
  explicitly in every block, starter and check that uses Parquet; `pd.read_html` got an explicit `import lxml` too.
- **32-bit NumPy in Pyodide:** `np.bincount` on int64 codes (from `rng.integers`) raises
  "Cannot cast array data from dtype('int64') to dtype('int32')" in the browser only. Fixed with
  `np.asarray(codes, dtype=np.intp)`, and the hint now explains it. NumPy's default int is int32 in Pyodide.
- **SQLite version gap:** Pyodide has SQLite 3.39, the local venv 3.54. Everything taught (window functions, CTEs,
  `->>`, RETURNING, UPSERT, STRICT, RIGHT/FULL JOIN) exists in 3.39; newer features (`string_agg`, ordered aggregates,
  `jsonb()`) were avoided.
- **Hand-computed expected values were wrong** about 15 times (event averages, rolling-window counts, a 49- vs
  50-character sentence, a good-record count of 197 vs 198, Jaccard values, an email regex that eats a trailing full
  stop, a `/private` vs `/privacy` prefix, Python's `robotparser` using first-match rather than longest-match). All
  were caught by `verify_content.py`, `check_exam.py` or `check_predicts.py`.
- **Library behaviour surprises:** pandas strips a UTF-8 BOM itself but the `csv` module doesn't; an all-`None`
  column becomes float NaN in a DataFrame (checks use `pd.isna`); `get_text(" ", strip=True)` doesn't collapse
  whitespace *inside* a text node; `urljoin` against a URL without a trailing slash resolves relative links one level
  higher; `julianday` differences need rounding before comparing; fastparquet returns partition columns as categoricals.
- **Duplicated tasks across assessments:** the first draft of final-exam c1 repeated the Module 2 exam's sessionisation
  challenge. Replaced with an integrative daily report (groupby + NumPy percentiles + calendar reindex + rolling sums).
- **Wrong prerequisite IDs** in early drafts (e.g. regex lessons that don't exist in Stage 1, Pydantic taught in
  Stage 1 `m04-l13`). Fixed after mapping Stage 1–2 lesson IDs; the ID-resolution check above now guards this.

## Not verified / known limits

- Exam challenges in the browser: 8 of 25 private solutions were run through `PyRunner.run` (the ones relying on
  Pyodide-specific packages or SQLite features); the other 17 use plain Python/pandas/NumPy and were verified locally.
- PostgreSQL-only material (JSONB, `EXPLAIN ANALYZE`, `COPY`, pgvector) and real network code (`requests`, real
  robots.txt fetching), pandera, Great Expectations, DuckDB, DVC and pyarrow appear as `norun` blocks; their exact
  output wasn't executed.
- First-run timings in the browser include package downloads (pandas ≈ 10 s, matplotlib ≈ 13 s on the first block that
  imports them); execution itself stays well under the 8-second limit (heaviest warm run measured ≈ 1 s).
- Projects are specifications with acceptance criteria; they're reviewed by a human, not auto-checked.
