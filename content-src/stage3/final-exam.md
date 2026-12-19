@@meta
id: stage3-final
title: "Level 3 Final Examination: Data Engineering & Processing"

@@section intro
This exam covers all seven modules of Level 3: NumPy, pandas, data cleaning and feature engineering, exploratory data analysis, SQL, data formats, and pipelines with scraping, validation and dataset preparation. It mixes concept questions, code reading, debugging and realistic engineering scenarios, followed by four integrative coding challenges.

- **Part A:** 40 questions (five or six per module), each linked to the lesson to revise if you miss it.
- **Part B:** 4 challenges that combine several modules, checked automatically.

The pass mark is **80%**. Level 3 counts as complete when you pass this exam, finish every module and sign off every project. Suggested time: 3 hours, in one or several sittings.

@@quiz f1 type=predict lesson=s03-m01-l01
```python norun
import numpy as np
a = np.zeros((1000, 3), dtype=np.float32)
print(a.nbytes, a.astype(np.float64).nbytes)
```

@@options
+ `12000 24000`
- `3000 6000`
- `12000 12000`
- `24000 48000`
@@explain
float32 uses 4 bytes per value (3,000 values → 12,000 bytes); float64 uses 8.

@@quiz f2 type=predict lesson=s03-m01-l02
```python norun
import numpy as np
x = np.array([[1, 2, 3], [4, 5, 6]], dtype=np.int64)
print((x - x.mean(axis=0)).tolist())
```

@@options
+ `[[-1.5, -1.5, -1.5], [1.5, 1.5, 1.5]]`
- `[[-1.0, 0.0, 1.0], [-1.0, 0.0, 1.0]]`
- `[[-2.5, -1.5, -0.5], [0.5, 1.5, 2.5]]`
- A broadcasting error
@@explain
Column means [2.5, 3.5, 4.5] broadcast across both rows.

@@quiz f3 type=predict lesson=s03-m01-l03
```python norun
import numpy as np
a = np.arange(6)
b = a[1:4]
c = a[[1, 2, 3]]
b[0] = 100
c[1] = 200
print(a.tolist())
```

@@options
+ `[0, 100, 2, 3, 4, 5]`
- `[0, 100, 200, 3, 4, 5]`
- `[0, 1, 2, 3, 4, 5]`
- `[0, 1, 200, 3, 4, 5]`
@@explain
Basic slicing returns a view (writes reach `a`); fancy indexing returns a copy.

@@quiz f4 type=mc lesson=s03-m01-l04
You need per-user totals of 50 million event amounts stored as two NumPy arrays (`user_idx` integers 0..n_users-1 and `amount`). Which approach is fastest?

@@options
- A Python dict updated in a loop
+ `np.bincount(user_idx, weights=amount, minlength=n_users)`
- `np.unique` followed by a loop over users with boolean masks
- Converting to a list of tuples and sorting
@@explain
bincount does the group-sum in one vectorised pass.

@@quiz f5 type=mc lesson=s03-m01-l05
Why does `np.array([1.0, np.nan, 3.0]).mean()` return nan, and what's the fix?

@@options
+ NaN propagates through arithmetic; use `np.nanmean` (and report how many values were missing)
- It's a bug in NumPy; upgrade it
- The dtype is wrong; use int
- Mean only works on 2-D arrays
@@explain
nan-aware functions skip missing values explicitly.

@@quiz f6 type=scenario lesson=s03-m01-l06
A 40 GB array of embeddings must be scanned for vectors with norm above a threshold on a 16 GB machine. What's the right approach?

@@options
- `np.load` the whole file and filter
+ Memory-map the file (`np.load(..., mmap_mode="r")`) and process it in chunks of rows, collecting matching indices
- Convert it to CSV first
- Use float16 and hope it fits
@@explain
Chunked processing over a memory map keeps memory bounded.

@@quiz f7 type=predict lesson=s03-m02-l02
```python norun
import pandas as pd
s = pd.Series([10, 20, 30, 40], index=[3, 2, 1, 0])
print(s.loc[1], s.iloc[1], s.loc[2:0].tolist())
```

@@options
+ `30 20 [20, 30, 40]`
- `20 20 [30, 40]`
- `30 30 [20, 30, 40]`
- `20 30 [20, 30]`
@@explain
loc uses labels (inclusive slices); iloc uses positions.

@@quiz f8 type=mc lesson=s03-m02-l03
A CSV has a `zip` column with values like `01234`. After `pd.read_csv`, they show as 1234. How do you prevent this?

@@options
- Sort the file first
+ Pass `dtype={"zip": "string"}` (or str) so the column isn't parsed as a number
- Use `encoding="utf-8"`
- Set `index_col="zip"`
@@explain
Identifiers that look numeric must be read as text.

@@quiz f9 type=predict lesson=s03-m02-l05
```python norun
import pandas as pd
df = pd.DataFrame({"team": ["a", "a", "b", "b", "b"], "x": [1, 3, 2, 2, 8]})
print(df.groupby("team")["x"].transform("mean").tolist())
```

@@options
+ `[2.0, 2.0, 4.0, 4.0, 4.0]`
- `[2.0, 4.0]`
- `[1.0, 3.0, 2.0, 2.0, 8.0]`
- `[4.0, 4.0, 2.0, 2.0, 2.0]`
@@explain
transform returns one value per original row, aligned to the index.

@@quiz f10 type=scenario lesson=s03-m02-l06
After merging `orders` (10,000 rows) with `customers` on `customer_id`, the result has 10,480 rows. What happened, and how do you guard against it?

@@options
- pandas added random rows
+ Some customer_ids appear more than once in `customers`, multiplying matching orders; use `validate="many_to_one"` and fix the duplicates
- The merge dropped rows
- The index was reset
@@explain
Unexpected row growth after a merge means duplicate keys on the "one" side.

@@quiz f11 type=mc lesson=s03-m02-l07
Which operation turns a wide table with columns `jan`, `feb`, `mar` into rows of `(id, month, value)`?

@@options
- `pivot`
+ `melt(id_vars="id", var_name="month", value_name="value")`
- `crosstab`
- `groupby("id").sum()`
@@explain
melt goes wide → long; pivot goes long → wide.

@@quiz f12 type=predict lesson=s03-m02-l08
```python norun
import pandas as pd
s = pd.Series([1, 2, 3, 4], index=pd.date_range("2026-03-01", periods=4, freq="D"))
print(s.rolling(2).sum().tolist())
```

@@options
+ `[nan, 3.0, 5.0, 7.0]`
- `[1.0, 3.0, 5.0, 7.0]`
- `[3.0, 5.0, 7.0, nan]`
- `[nan, 3.0, 6.0, 10.0]`
@@explain
A 2-row window needs two values; the first position has only one.

@@quiz f13 type=mc lesson=s03-m03-l01
Missing income values occur mostly for younger users. Why is filling them with the global mean risky?

@@options
- The mean is slow to compute
+ The data isn't missing completely at random; mean imputation biases the column and hides the pattern. Consider group-wise imputation plus a missing indicator
- pandas doesn't allow it
- Means can't be computed with missing values
@@explain
Understand why data is missing before imputing.

@@quiz f14 type=predict lesson=s03-m03-l02
```python norun
import unicodedata
a, b = "Café", "Cafe\u0301"
print(a == b, unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b))
```

@@options
+ `False True`
- `True True`
- `False False`
- `True False`
@@explain
The same visible text can have different code points; normalise before comparing or deduplicating.

@@quiz f15 type=mc lesson=s03-m03-l03
Which rule is robust for flagging outliers in a skewed latency column?

@@options
- Mean ± 2 standard deviations
+ The IQR rule or a median/MAD-based robust z-score
- Removing the top 50%
- Values above the mean
@@explain
Median and IQR aren't dragged by the outliers themselves.

@@quiz f16 type=mc lesson=s03-m03-l06
A `city` column has 40,000 distinct values. Which encoding is usually a poor choice for a linear model?

@@options
+ One-hot encoding every value, creating 40,000 sparse columns, many seen only once
- Grouping rare cities into "other" before one-hot encoding
- Out-of-fold target encoding
- Hashing to a fixed number of buckets
@@explain
Very high cardinality needs grouping, hashing or encodings fitted carefully.

@@quiz f17 type=scenario lesson=s03-m03-l08
A teammate scales features with `StandardScaler().fit_transform(X)` and then splits into train and test. What's the issue?

@@options
- None
+ Test statistics leaked into the scaler; split first, then fit the scaler (inside a Pipeline) on the training data only
- StandardScaler needs categorical input
- Scaling must happen after model training
@@explain
Fit every learned transformation on training data only.

@@quiz f18 type=mc lesson=s03-m03-l07
Which feature leaks the target when predicting whether an order will be refunded?

@@options
- Day of week of the order
- Customer's number of previous orders
+ `refund_amount`, which is only filled after a refund happens
- Product category
@@explain
Features must be available at prediction time.

@@quiz f19 type=mc lesson=s03-m04-l01
What should the first pass of EDA on a new dataset produce?

@@options
- A trained model
+ A profile: shape, types, missing values, distinct counts, duplicates, ranges and obvious anomalies per column
- A presentation for executives
- A database schema
@@explain
Profile first, then dig into questions.

@@quiz f20 type=predict lesson=s03-m04-l02
```python norun
import numpy as np
x = np.array([1, 2, 3, 4, 100], dtype=np.float64)
print(np.mean(x), np.median(x))
```

@@options
+ `22.0 3.0`
- `3.0 22.0`
- `22.0 22.0`
- `20.0 3.0`
@@explain
One extreme value drags the mean; the median stays robust.

@@quiz f21 type=mc lesson=s03-m04-l03
Ice-cream sales and drowning incidents are strongly correlated. What's the right conclusion?

@@options
- Ice cream causes drowning
+ Correlation doesn't imply causation; a confounder (hot weather) likely drives both
- The data is wrong
- Drowning causes ice-cream sales
@@explain
Look for confounders before drawing causal conclusions.

@@quiz f22 type=mc lesson=s03-m04-l04
Which chart best shows the distribution of response latencies with a long right tail?

@@options
- A pie chart
+ A histogram (possibly with a log-scaled x axis) or a box plot
- A line chart over categories
- A 3-D bar chart
@@explain
Distributions call for histograms, densities or box plots.

@@quiz f23 type=scenario lesson=s03-m04-l05
Before fine-tuning on 200,000 support conversations, what text EDA is most useful?

@@options
- Counting how many conversations contain the letter "e"
+ Length distributions (in approximate tokens), language mix, duplicate and near-duplicate rates, and the most frequent templates or boilerplate
- Word clouds only
- Sorting conversations alphabetically
@@explain
These statistics drive filtering, dedup and budget decisions.

@@quiz f24 type=predict lesson=s03-m05-l02
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (g TEXT, v INTEGER)")
con.executemany("INSERT INTO t VALUES (?, ?)", [("a", 1), ("a", None), ("b", 3)])
print(con.execute("SELECT COUNT(*), COUNT(v), SUM(v), AVG(v) FROM t").fetchone())
```

@@options
+ `(3, 2, 4, 2.0)`
- `(3, 3, 4, 1.33...)`
- `(2, 2, 4, 2.0)`
- `(3, 2, None, None)`
@@explain
COUNT(column), SUM and AVG ignore NULLs; COUNT(*) counts rows.

@@quiz f25 type=mc lesson=s03-m05-l03
You need every customer, including those without orders, with their order count. Which query is correct?

@@options
- `SELECT c.id, COUNT(*) FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.id`
+ `SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id`
- `SELECT c.id, COUNT(*) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id`
- `SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id`
@@explain
LEFT JOIN keeps all customers, and COUNT(o.id) gives 0 for those without orders (COUNT(*) would give 1).

@@quiz f26 type=mc lesson=s03-m05-l05
Which SQL computes each user's running total of purchase amounts in time order?

@@options
- `SELECT user_id, SUM(amount) FROM p GROUP BY user_id`
+ `SELECT user_id, ts, SUM(amount) OVER (PARTITION BY user_id ORDER BY ts) FROM p`
- `SELECT user_id, ts, SUM(amount) OVER () FROM p`
- `SELECT user_id, MAX(amount) FROM p GROUP BY ts`
@@explain
A window with PARTITION BY and ORDER BY gives a cumulative sum per user.

@@quiz f27 type=scenario lesson=s03-m05-l06
`SELECT * FROM events WHERE user_id = ? AND ts >= ?` is slow on 50 million rows, and `EXPLAIN QUERY PLAN` shows `SCAN events`. What do you add?

@@options
- An index on `ts` only
+ A composite index on `(user_id, ts)`, matching the equality column first and the range column second
- More RAM
- `ORDER BY RANDOM()`
@@explain
Equality columns first, then the range column.

@@quiz f28 type=debug lesson=s03-m05-l07
This loader sometimes leaves orders without their items after a crash. What's the fix?

```python norun
for order in orders:
    con.execute("INSERT INTO orders VALUES (?, ?)", (order["id"], order["customer"]))
    con.commit()
    con.executemany("INSERT INTO items VALUES (?, ?, ?)", order["items"])
    con.commit()
```

@@options
+ Insert each order and its items in one transaction (e.g. `with con:` around both inserts), so they commit or roll back together
- Commit more often
- Remove the foreign key
- Use `executescript`
@@explain
Related writes belong in one atomic transaction.

@@quiz f29 type=mc lesson=s03-m05-l08
Why is PostgreSQL often the database behind AI applications, beyond SQLite?

@@options
- It's the only database that supports SQL
+ It handles many concurrent writers, has rich types (JSONB, arrays) and extensions such as pgvector for vector search
- It doesn't need a schema
- It runs inside the browser
@@explain
Concurrency, types and extensions make it a strong default for services.

@@quiz f30 type=predict lesson=s03-m06-l01
```python norun
import json
print(json.loads('{"a": 1, "a": 2, "b": [1.0, 2]}'))
```

@@options
+ `{'a': 2, 'b': [1.0, 2]}`
- `{'a': 1, 'b': [1.0, 2]}`
- A ValueError for the duplicate key
- `{'a': [1, 2], 'b': [1.0, 2]}`
@@explain
Python's json keeps the last duplicate key silently, a reason to validate inputs.

@@quiz f31 type=mc lesson=s03-m06-l02
Why is JSONL preferred over one big JSON array for a 20 GB training dataset?

@@options
- JSONL is smaller
+ Each line is independent: you can stream, append, shard and skip bad lines without loading everything
- JSON arrays can't hold objects
- JSONL is binary
@@explain
Line independence enables streaming.

@@quiz f32 type=mc lesson=s03-m06-l03
A CSV from a European spreadsheet looks like `name;amount` / `Zoë;1.234,50`. Which read is right?

@@options
- `pd.read_csv(path)`
+ `pd.read_csv(path, sep=";", decimal=",", thousands=".", encoding=...)` with the encoding checked (UTF-8 or cp1252)
- `pd.read_json(path)`
- `pd.read_csv(path, sep=",")`
@@explain
Delimiter, decimal, thousands and encoding must match the export.

@@quiz f33 type=mc lesson=s03-m06-l04
`root.findall("entry")` returns nothing for an Atom feed. What's the usual cause?

@@options
- The feed is empty
+ The default namespace: tags are `{http://www.w3.org/2005/Atom}entry`; use a prefix map or `{*}entry`
- findall needs a full path from the document root
- XML is case-insensitive
@@explain
Namespaces change tag names.

@@quiz f34 type=mc lesson=s03-m06-l05
Why does reading 3 of 80 columns from Parquet take a fraction of the time of reading the CSV equivalent?

@@options
- Parquet is cached in memory
+ It's columnar: only those columns' compressed chunks are read, and types need no text parsing
- CSV files are always corrupt
- Parquet has fewer rows
@@explain
Column pruning plus compression and stored types.

@@quiz f35 type=mc lesson=s03-m07-l01
Which property makes a pipeline safe to rerun for a past day after a bug fix?

@@options
- It uses many threads
+ Its steps are idempotent and partitioned: rerunning a day overwrites that day's outputs deterministically from the kept raw data
- It appends logs
- It runs at night
@@explain
Idempotency plus kept raw data make backfills safe.

@@quiz f36 type=mc lesson=s03-m07-l04
What should a responsible crawler do when a server responds `429 Too Many Requests` with `Retry-After: 120`?

@@options
- Retry immediately from another IP
+ Wait at least 120 seconds before retrying that host, and lower its request rate
- Ignore it and continue
- Switch to parallel requests
@@explain
Respect the server's signal.

@@quiz f37 type=predict lesson=s03-m07-l05
```python norun
from pydantic import BaseModel, ConfigDict, ValidationError
class M(BaseModel):
    model_config = ConfigDict(extra="forbid")
    id: int
try:
    M.model_validate({"id": "7", "idd": 8})
except ValidationError as e:
    print([(x["loc"], x["type"]) for x in e.errors()])
```

@@options
+ `[(('idd',), 'extra_forbidden')]`
- `[(('id',), 'int_parsing'), (('idd',), 'extra_forbidden')]`
- `[]`
- `[(('id',), 'int_type')]`
@@explain
"7" coerces to 7 in lax mode; the extra key is forbidden.

@@quiz f38 type=mc lesson=s03-m07-l06
Every record in today's batch passes validation, but the batch has 3% of its usual size. Which check catches this?

@@options
- A regex on emails
+ A table-level volume check (row count within expected bounds)
- A Pydantic type check
- A uniqueness check
@@explain
Volume anomalies need dataset-level checks.

@@quiz f39 type=scenario lesson=s03-m07-l07
You're building an evaluation set for a RAG assistant by generating questions from documentation pages, and a tuning set from the same pages. What prevents leakage?

@@options
- Shuffling questions randomly into both sets
+ Splitting by source document (group split), so no page contributes to both sets, and deduplicating similar questions
- Using a larger evaluation set
- Removing the system prompt
@@explain
Group by the entity that carries the answer.

@@quiz f40 type=mc lesson=s03-m07-l09
Which change to a published dataset requires a new major version?

@@options
- Fixing 10 mislabelled examples
- Adding 500 new examples
+ Changing the split assignment or renaming a field
- Correcting a typo in the data card
@@explain
Breaking changes (schema, splits, label definitions) bump the major version.

@@exercise c1 level=challenge lesson=s03-m02-l08 title="A daily model-usage report"
Write `daily_report(df, window=7)` for an LLM request log with columns `ts` (datetime64), `model` (string), `latency_ms` (float), `tokens` (int) and `ok` (bool). Return one row per model and **calendar day**, from that model's first to its last active day **including days without requests**, with columns:

- `model`, `date` (the day, as a datetime at midnight)
- `requests` (int64; 0 on empty days)
- `error_rate`: share of requests with `ok == False`, rounded to 4 decimals (NaN on empty days)
- `p95_latency`: `np.percentile(..., 95)` of that day's latencies (default linear interpolation), rounded to 1 decimal (NaN on empty days)
- `tokens` (int64; 0 on empty days)
- `tokens_<window>d` (int64): rolling sum of `tokens` over the last `window` calendar days including the current one (the column for `window=7` is `tokens_7d`)

Sort by `model` then `date`, with a default index. Don't modify the input.

@@starter
import numpy as np
import pandas as pd

def daily_report(df, window=7):
    pass
@@check
import numpy as np
import pandas as pd
df = pd.DataFrame({
    "ts": pd.to_datetime(["2026-03-01 09:00", "2026-03-01 12:00", "2026-03-01 18:00", "2026-03-03 10:00",
                          "2026-03-01 08:00", "2026-03-02 08:00", "2026-03-02 09:00", "2026-03-09 07:00"]),
    "model": ["small", "small", "small", "small", "large", "large", "large", "small"],
    "latency_ms": [100.0, 200.0, 400.0, 150.0, 900.0, 1000.0, 1100.0, 120.0],
    "tokens": [10, 20, 30, 40, 500, 600, 700, 5],
    "ok": [True, False, True, True, True, True, False, True],
})
before = df.copy()
r = daily_report(df)
pd.testing.assert_frame_equal(df, before)
assert list(r.columns) == ["model", "date", "requests", "error_rate", "p95_latency", "tokens", "tokens_7d"], list(r.columns)
assert r["model"].tolist() == ["large"] * 2 + ["small"] * 9 and r.index.tolist() == list(range(11))
assert r["date"].tolist()[2] == pd.Timestamp("2026-03-01") and r["date"].tolist()[-1] == pd.Timestamp("2026-03-09")
assert r["requests"].tolist() == [1, 2, 3, 0, 1, 0, 0, 0, 0, 0, 1] and str(r["requests"].dtype) == "int64"
assert r.loc[1, "error_rate"] == 0.5 and r.loc[2, "error_rate"] == 0.3333 and np.isnan(r.loc[3, "error_rate"])
assert r.loc[1, "p95_latency"] == 1095.0 and r.loc[2, "p95_latency"] == 380.0 and np.isnan(r.loc[5, "p95_latency"])
assert r["tokens"].tolist() == [500, 1300, 60, 0, 40, 0, 0, 0, 0, 0, 5]
assert r["tokens_7d"].tolist() == [500, 1800, 60, 60, 100, 100, 100, 100, 100, 40, 45] and str(r["tokens_7d"].dtype) == "int64"
r2 = daily_report(df, window=2)
assert "tokens_2d" in r2.columns and r2["tokens_2d"].tolist()[2:5] == [60, 60, 40]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m03-l08 title="A leak-free cleaner"
Write a class `Cleaner(numeric, categorical, min_count=2)` with `fit(df)` (returns `self`) and `transform(df)`:

- `fit` learns from the training data only: for each numeric column its median, Q1 and Q3 (`Series.quantile`, default interpolation, ignoring missing values); for each categorical column the categories that occur at least `min_count` times and, among them, the most frequent one (ties → alphabetically smallest) as the fill value.
- `transform` returns a **new** DataFrame with the same index and, for each numeric column `c` in order, `c` (missing filled with the train median, then clipped to `[Q1 - 1.5·IQR, Q3 + 1.5·IQR]`) followed by `c_missing` (int64, 1 where the value was missing before filling); then each categorical column (missing → fill value; categories not kept at fit time → `"other"`).
- `transform` before `fit` raises `RuntimeError`.

@@starter
import pandas as pd

class Cleaner:
    pass
@@check
import numpy as np
import pandas as pd
train = pd.DataFrame({"age": [20, 30, 40, 50, None, 1000.0], "city": ["Paris", "Lyon", "Paris", None, "Lyon", "Nice"]})
test = pd.DataFrame({"age": [None, 5000.0, 35.0], "city": ["Nice", "Oslo", None]}, index=[10, 11, 12])
c = Cleaner(["age"], ["city"])
try:
    c.transform(test); raise AssertionError("must raise before fit")
except RuntimeError:
    pass
assert c.fit(train) is c
out = c.transform(test)
assert list(out.columns) == ["age", "age_missing", "city"] and out.index.tolist() == [10, 11, 12]
# train age: median 40, Q1 30, Q3 50, IQR 20 -> upper fence 80
assert out["age"].tolist() == [40.0, 80.0, 35.0]
assert out["age_missing"].tolist() == [1, 0, 0] and str(out["age_missing"].dtype) == "int64"
assert out["city"].tolist() == ["other", "other", "Lyon"], "Lyon and Paris tie at 2 -> Lyon; Nice is rare"
assert test["age"].isna().sum() == 1, "input not modified"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m05-l07 title="Load nested JSONL into SQL and rank customers"
Write `load_orders(con, jsonl_text)` and `customer_ranking(con)`.

`load_orders` creates (if they don't exist) `orders(order_id INTEGER PRIMARY KEY, customer TEXT NOT NULL, created TEXT NOT NULL)` and `items(order_id INTEGER NOT NULL REFERENCES orders(order_id), sku TEXT NOT NULL, qty INTEGER NOT NULL CHECK (qty > 0), price REAL NOT NULL CHECK (price >= 0), PRIMARY KEY (order_id, sku))`. Each non-blank line is a JSON object with `order_id`, `customer`, `created` and `items` (a list of `{"sku", "qty", "price"}`). Each order is loaded **atomically**: if the line isn't valid JSON, lacks a field, or violates a constraint, nothing of that order is written (an existing version stays) and its 1-based line number is recorded. An order whose `order_id` already exists replaces the stored customer, created date and **all** its items. Return `{"loaded": n, "rejected": [line numbers]}`.

`customer_ranking(con)` returns a list of `(customer, revenue, rank)` where revenue is the sum of `qty * price` over the customer's items rounded to 2 decimals, and rank is computed with `RANK()` over revenue descending (ties share a rank), ordered by rank then customer.

@@starter
import json
import sqlite3

def load_orders(con, jsonl_text):
    pass

def customer_ranking(con):
    pass
@@check
import sqlite3
con = sqlite3.connect(":memory:")
batch1 = "\n".join([
    '{"order_id": 1, "customer": "ana", "created": "2026-03-01", "items": [{"sku": "A", "qty": 2, "price": 10.0}, {"sku": "B", "qty": 1, "price": 5.5}]}',
    '{"order_id": 2, "customer": "bo", "created": "2026-03-01", "items": [{"sku": "A", "qty": 1, "price": 25.5}]}',
    '',
    '{"order_id": 3, "customer": "cy", "created": "2026-03-02", "items": [{"sku": "A", "qty": 0, "price": 1.0}]}',
    '{"order_id": 4, "customer": "di", "created": "2026-03-02", "items": [{"sku": "C", "qty": 1, "price": 3.0}, {"sku": "C", "qty": 2, "price": 3.0}]}',
    '{"order_id": 5, "customer": "ed", "items": []}',
    'not json',
    '{"order_id": 6, "customer": "cy", "created": "2026-03-03", "items": [{"sku": "Z", "qty": 3, "price": 4.0}]}',
])
r = load_orders(con, batch1)
assert r == {"loaded": 3, "rejected": [4, 5, 6, 7]}, r
assert customer_ranking(con) == [("ana", 25.5, 1), ("bo", 25.5, 1), ("cy", 12.0, 3)]
batch2 = "\n".join([
    '{"order_id": 1, "customer": "ana", "created": "2026-03-05", "items": [{"sku": "D", "qty": 1, "price": 100.0}]}',
    '{"order_id": 2, "customer": "bo", "created": "2026-03-05", "items": [{"sku": "A", "qty": -1, "price": 1.0}]}',
])
assert load_orders(con, batch2) == {"loaded": 1, "rejected": [2]}
assert con.execute("SELECT COUNT(*) FROM items WHERE order_id = 1").fetchone()[0] == 1
assert con.execute("SELECT created FROM orders WHERE order_id = 1").fetchone()[0] == "2026-03-05"
assert customer_ranking(con) == [("ana", 100.0, 1), ("bo", 25.5, 2), ("cy", 12.0, 3)]
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=s03-m07-l01 title="Validated incremental ingestion"
Write `ingest(fetch, store, state, max_reject_rate=0.2)`. Define a Pydantic model for records with `id` (int, at least 1), `email` (string matching `^[^@\s]+@[^@\s]+\.[a-z]{2,}$`), `amount` (float, at least 0) and `updated_at` (datetime). Then:

1. call `fetch(state.get("watermark", ""))` to get a list of raw dicts
2. validate each; invalid records become dead letters `{"id": raw.get("id"), "fields": [sorted list of error locations joined with "."]}`
3. if the share of invalid records is above `max_reject_rate`, raise `ValueError` and change **nothing** (neither `store` nor `state`)
4. otherwise deduplicate valid records by `id`, keeping the latest `updated_at`; write each to `store[id]` as `{"id", "email", "amount", "updated_at"}` with `updated_at` as an ISO string (`datetime.isoformat()`), but only if the store has no record for that id or its stored `updated_at` is older
5. append the dead letters to `state["dead_letters"]` (create the list if needed) and set `state["watermark"]` to the max of the old watermark and the newest valid `updated_at` (ISO string)
6. return `{"fetched": n, "valid": n_valid_before_dedup, "rejected": n_invalid, "written": n_written}`

An empty fetch returns all zeros and leaves the watermark unchanged.

@@starter
from datetime import datetime
from pydantic import BaseModel, Field, ValidationError

def ingest(fetch, store, state, max_reject_rate=0.2):
    pass
@@check
source = [
    {"id": 1, "email": "a@x.com", "amount": 10, "updated_at": "2026-03-01T10:00:00"},
    {"id": 2, "email": "b@x.com", "amount": "5.5", "updated_at": "2026-03-01T11:00:00"},
    {"id": 1, "email": "a2@x.com", "amount": 12, "updated_at": "2026-03-01T12:00:00"},
    {"id": 3, "email": "bad", "amount": -1, "updated_at": "2026-03-01T12:30:00"},
    {"id": 4, "email": "d@x.com", "amount": 1, "updated_at": "2026-03-01T09:00:00"},
]
seen_since = []
def fetch(since):
    seen_since.append(since)
    return [r for r in source if r["updated_at"] > since]
store, state = {}, {}
res = ingest(fetch, store, state)
assert res == {"fetched": 5, "valid": 4, "rejected": 1, "written": 3}, res
assert store[1] == {"id": 1, "email": "a2@x.com", "amount": 12.0, "updated_at": "2026-03-01T12:00:00"}
assert state["watermark"] == "2026-03-01T12:00:00"
assert state["dead_letters"] == [{"id": 3, "fields": ["amount", "email"]}]
source.append({"id": 5, "email": "e@", "amount": 1, "updated_at": "2026-03-02T00:00:00"})
source.append({"id": "x", "email": "f@x.com", "amount": 1, "updated_at": "2026-03-02T01:00:00"})
snapshot_store, snapshot_state = dict(store), {k: (list(v) if isinstance(v, list) else v) for k, v in state.items()}
try:
    ingest(fetch, store, state, max_reject_rate=0.5); raise AssertionError("must raise")
except ValueError:
    pass
assert store == snapshot_store and state == snapshot_state, "nothing changes on a rejected batch"
source.append({"id": 2, "email": "b@x.com", "amount": 7, "updated_at": "2026-03-01T10:30:00"})
assert ingest(lambda since: [source[-1]], store, state)["written"] == 0, "older version is not written"
assert ingest(lambda since: [], store, state) == {"fetched": 0, "valid": 0, "rejected": 0, "written": 0}
print("✓ Challenge 4 passed")
