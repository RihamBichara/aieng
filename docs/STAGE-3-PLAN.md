# Stage 3 plan: Data Engineering & Processing

_Written 19 December 2026. Source of truth for structure: `content-src/curriculum.yaml` → `stage3`._

## Audience and approach

Riham has finished Stage 1 (Python, JSON/CSV/YAML basics, sqlite3 basics, Pydantic, generators,
testing) and Stage 2 (NumPy as a maths tool, statistics, the ML workflow and leakage). Stage 3
turns that into **data engineering**: getting from raw, messy data to trustworthy, documented,
ML-ready datasets.

Every lesson keeps the 11-section standard, 2–3 runnable examples, 3 auto-checked exercises
(basic, practical, challenge) and a 6-question quiz. Technical lessons go **intuition → mechanism
→ code → where it shows up in AI engineering**. Principle lessons (pipeline design, responsible
scraping, documentation) go **bad example → problem → improved version → trade-offs → scenario**.

## Topic tree → lessons → modules

The roadmap tree for Stage 3 is flat: 12 leaves, no children. Titles are the roadmap's,
character for character (`build.py` enforces it). Small leaves share a module and an exam; the
exam is shown under the last leaf of its module.

| Module | Roadmap leaf → lessons |
|---|---|
| `s03-m01` NumPy for Data (6) | **NumPy** → l01 dtypes, shape and memory · l02 vectorisation and ufuncs · l03 indexing, masks, views and copies · l04 aggregations, axes and group-wise operations · l05 missing values, dates and structured arrays · l06 saving, memory-mapping and chunking |
| `s03-m02` Pandas (8) | **Pandas** → l01 Series and DataFrames · l02 loc, iloc and filters · l03 reading and writing · l04 column operations, `str` and `dt` · l05 groupby · l06 merge, join, concat · l07 pivot, melt, crosstab · l08 time series and performance |
| `s03-m03` Data Cleaning & Transformation (8) | **Data Cleaning** → l01 missing data · l02 duplicates, categories, text normalisation · l03 outliers and invalid values · l04 fixing types, dates and units · **Data Transformation** → l05 scaling · l06 encoding categoricals · l07 feature engineering · l08 pipelines and ColumnTransformer |
| `s03-m04` Exploratory Data Analysis (5) | **Exploratory Data Analysis** → l01 workflow and profiling · l02 univariate · l03 relationships · l04 matplotlib · l05 EDA for text and LLM datasets |
| `s03-m05` SQL & PostgreSQL (8) | **SQL & PostgreSQL** → l01 relational modelling · l02 filtering, aggregating, grouping · l03 joins · l04 subqueries and CTEs · l05 window functions · l06 indexes and query plans · l07 transactions, upserts, integrity · l08 PostgreSQL for AI engineers |
| `s03-m06` Data Formats (5) | **JSON & JSONL** → l01 nesting, schemas, flattening · l02 JSONL datasets and streams · **CSV, XML & Parquet** → l03 CSV edge cases · l04 XML · l05 columnar storage and Parquet |
| `s03-m07` Pipelines, Scraping, Validation & Dataset Preparation (9) | **Data Pipelines** → l01 ETL/ELT, idempotency · l02 building pipelines in Python · **Web Scraping** → l03 BeautifulSoup · l04 responsible scraping · **Data Validation** → l05 Pydantic records · l06 DataFrame validation and data contracts · **Dataset Preparation** → l07 leak-free splits · l08 text datasets for LLMs · l09 documentation and versioning |

Total: 49 lessons, 7 module exams (about 20 questions + 3 challenges each), `stage3-final`
(40 questions + 4 challenges), 4 projects.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 3 adds |
|---|---|---|
| JSON, JSONL, CSV, YAML, XML basics | Stage 1 `m04-l14`, `m04-l19` | nested JSON flattening, JSON Schema, streaming JSONL, CSV dialects and encodings, namespaced XML, Parquet |
| sqlite3 basics (CREATE, INSERT, SELECT, parameters) | Stage 1 `m04-l21` | modelling, joins, CTEs, window functions, indexes, plans, transactions, PostgreSQL |
| Pydantic | Stage 1 `m04-l13` | validators for messy real records, error reports, quarantining bad rows |
| Generators | Stage 1 `m04-l02` | streaming pipelines and chunked processing |
| NumPy maths, broadcasting | Stage 2 `s02-m01` | NumPy as a data tool: dtypes, memory, views, nan-functions, datetime64, memmap |
| Mean, variance, correlation | Stage 2 `s02-m03-l09`–`l11` | used inside EDA, not re-taught |
| Splits, leakage, CV | Stage 2 `s02-m04-l06`–`l08` | group and time splits, duplicate leakage, splits for LLM datasets |
| Scaling inside CV | Stage 2 `s02-m04-l07` | ColumnTransformer pipelines with mixed column types |
| Embeddings, pgvector | — | previewed in `s03-m05-l08`; taught in Stage 9 |

## Browser vs local (checked in Pyodide 0.26.4 on 19 Dec 2026)

- Runs in the browser: numpy 1.26, pandas 2.2.0, scikit-learn, matplotlib 3.5, `sqlite3`
  (**SQLite 3.39**: window functions, CTEs, `->>`, RETURNING, UPSERT, STRICT, RIGHT/FULL JOIN all work;
  `jsonb()`, `string_agg`, `concat` and ordered aggregates do not), **fastparquet** (no pyarrow),
  beautifulsoup4 with `html.parser`, lxml, jsonschema, pydantic 2.7, `xml.etree`.
- `norun` + `text` output: PostgreSQL-only features (JSONB, GIN, `EXPLAIN ANALYZE`, `COPY`, pgvector,
  psycopg, SQLAlchemy against Postgres), real HTTP (`requests`/`httpx` against live sites),
  orchestrators (Airflow, Prefect, Dagster), pandera, Great Expectations, DVC.
- Content is written to run on Python 3.9–3.12 (local verification uses 3.9 with versions pinned to
  Pyodide's: numpy 1.26.4, pandas 2.2.0, pydantic 2.7).

## Projects (`content-src/projects-stage3.yaml`)

1. `s03-p1` Analysing a real dataset with NumPy and pandas (after `s03-m02`)
2. `s03-p2` Cleaning, transformation and EDA report (after `s03-m04`)
3. `s03-p3` An analytics database in SQLite and PostgreSQL (after `s03-m05`)
4. `s03-final` End-to-end pipeline: collect, validate, clean, store and publish an ML-ready dataset with a data card (after all modules)

## Python packages for verification

Stage 2's list, plus fastparquet, beautifulsoup4, lxml, html5lib, jsonschema; pinned
`numpy==1.26.4 pandas==2.2.0 pydantic==2.7.*`.
