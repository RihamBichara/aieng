@@meta
id: s03-m02-exam
title: "Pandas Exam"

@@section intro
This exam checks whether you can do real data work in pandas: building and inspecting DataFrames, selecting and updating safely, reading messy files, transforming text and dates, grouping, joining without duplicating rows, reshaping, working with time series and keeping code fast.

- **Part A:** 22 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s03-m02-l01
What happens when you add two Series whose indexes are `["a", "b"]` and `["b", "c"]`?

@@options
- pandas raises an error
+ The result has labels a, b, c; only b is a real sum, a and c are NaN
- Values are added by position
- Only label b is returned
@@explain
Arithmetic aligns on labels and fills non-matching labels with NaN.

@@quiz x2 type=mc lesson=s03-m02-l01
An integer `age` column gains one missing value. What is its dtype after `pd.read_csv`, and how do you keep integers?

@@options
- int64; nothing to do
+ float64; convert with `.astype("Int64")`
- object; use `astype(int)`
- category; use `astype("int64")`
@@explain
NumPy ints can't hold NaN; pandas' nullable Int64 can.

@@quiz x3 type=predict lesson=s03-m02-l01
```python norun
import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": ["x", "y"]})
print(df.to_numpy().dtype)
```

@@options
+ `object`
- `int64`
- `<U1`
- `float64`
@@explain
Mixed column types force a common NumPy dtype, here object.

@@quiz x4 type=predict lesson=s03-m02-l02
```python norun
import pandas as pd
df = pd.DataFrame({"v": [5, 6, 7, 8]}, index=[10, 20, 30, 40])
print(df.loc[20:30, "v"].tolist(), df.iloc[1:3, 0].tolist())
```

@@options
+ `[6, 7] [6, 7]`
- `[6] [6, 7]`
- `[6, 7] [6]`
- `KeyError`
@@explain
loc slices include the end label (30); iloc excludes position 3.

@@quiz x5 type=debug lesson=s03-m02-l02
`df[df.score.isna()]["score"] = 0` leaves the missing scores in place and prints a warning. What's the correct line?

@@options
- `df[df.score.isna()].score = 0`
+ `df.loc[df["score"].isna(), "score"] = 0`
- `df.score[df.score.isna()].fillna(0)`
- `df.iloc[df.score.isna(), "score"] = 0`
@@explain
One `.loc` call with a row mask and a column label writes into `df`.

@@quiz x6 type=mc lesson=s03-m02-l02
Which expression keeps rows where `plan` is "pro" or "team" and `spend` is at least 100?

@@options
- `df[df.plan == "pro" or "team" and df.spend >= 100]`
+ `df[df["plan"].isin(["pro", "team"]) & (df["spend"] >= 100)]`
- `df.query("plan == ['pro'] & spend > 100")`
- `df[df["plan"].isin("pro", "team") & df["spend"] >= 100]`
@@explain
`isin` with a list, `&`, and parentheses around the comparison.

@@quiz x7 type=mc lesson=s03-m02-l03
Which `read_csv` options stop the country code "NA" (Namibia) from becoming missing while still treating empty fields as missing?

@@options
- `na_values=["NA"]`
+ `keep_default_na=False, na_values=[""]`
- `dtype=str`
- `na_filter=False`
@@explain
`na_filter=False` would also keep empty fields as empty strings instead of missing.

@@quiz x8 type=scenario lesson=s03-m02-l03
A 40 GB CSV of events must be summarised to revenue per country on a 16 GB laptop. Best approach in pandas?

@@options
- `pd.read_csv` and then `groupby`
+ Read with `usecols` and `chunksize`, sum per chunk and combine the partial sums
- Read every 10th row with `skiprows`
- Convert to JSON first
@@explain
Sums combine exactly across chunks; reading only needed columns cuts memory further.

@@quiz x9 type=predict lesson=s03-m02-l03
```python norun
import io
import pandas as pd
df = pd.read_csv(io.StringIO("id,code\n1,007\n2,042\n"), dtype={"code": "string"})
print(df["code"].tolist(), df["id"].dtype)
```

@@options
+ `['007', '042'] int64`
- `[7, 42] int64`
- `['007', '042'] object`
- `['7', '42'] int64`
@@explain
Declaring the code column as string keeps leading zeros; id is still inferred as int64.

@@quiz x10 type=predict lesson=s03-m02-l04
```python norun
import pandas as pd
s = pd.Series(["Price: 12 USD", "Price: 7 EUR", "free"])
print(pd.to_numeric(s.str.extract(r"(\d+)", expand=False)).tolist())
```

@@options
+ `[12.0, 7.0, nan]`
- `[12, 7, 0]`
- `['12', '7', nan]`
- `[12, 7]`
@@explain
extract gives strings with NaN for non-matches; to_numeric turns them into floats.

@@quiz x11 type=mc lesson=s03-m02-l04
You have UTC-aware timestamps and want each user's local hour. Which call is right for a user in Paris?

@@options
- `ts.dt.tz_localize("Europe/Paris").dt.hour`
+ `ts.dt.tz_convert("Europe/Paris").dt.hour`
- `ts.dt.hour + 1`
- `pd.to_datetime(ts, utc=False).dt.hour`
@@explain
tz_convert changes the zone of aware timestamps (handling daylight saving); tz_localize is for naive ones, and +1 ignores summer time.

@@quiz x12 type=mc lesson=s03-m02-l04
Why is `df.apply(lambda r: r["a"] + r["b"], axis=1)` a bad idea on 5 million rows?

@@options
- It gives the wrong answer
+ It runs a Python function per row, building a Series each time, which is orders of magnitude slower than `df["a"] + df["b"]`
- `apply` can't access two columns
- It modifies `df` in place
@@explain
Prefer vectorised column expressions.

@@quiz x13 type=predict lesson=s03-m02-l05
```python norun
import pandas as pd
df = pd.DataFrame({"g": ["a", "b", "a", "b"], "v": [1, 2, 3, 6]})
print((df["v"] / df.groupby("g")["v"].transform("sum")).tolist())
```

@@options
+ `[0.25, 0.25, 0.75, 0.75]`
- `[0.25, 0.75]`
- `[0.1, 0.2, 0.3, 0.6]`
- `[1.0, 1.0, 1.0, 1.0]`
@@explain
Group a sums to 4, group b to 8; each row is divided by its group's sum.

@@quiz x14 type=mc lesson=s03-m02-l05
In a survey table, `df.groupby("country").size()` and `df.groupby("country")["age"].count()` give different numbers. Why?

@@options
- One of them is buggy
+ `size` counts rows; `count` counts non-missing `age` values
- `count` counts unique ages
- `size` excludes missing countries but count doesn't
@@explain
The difference is the number of missing ages per country.

@@quiz x15 type=scenario lesson=s03-m02-l05
You need a column with each order's rank (1 = largest) among its customer's orders. Which is best?

@@options
- Sort and use `df.index`
+ `df.groupby("customer")["amount"].rank(ascending=False, method="first")`
- `df["amount"].rank()`
- A loop over customers with `.loc`
@@explain
Group-wise rank is vectorised and aligned with the original rows.

@@quiz x16 type=predict lesson=s03-m02-l06
```python norun
import pandas as pd
a = pd.DataFrame({"k": [1, 1, 2]})
b = pd.DataFrame({"k": [1, 1, 3], "v": [10, 20, 30]})
print(len(a.merge(b, on="k", how="left")))
```

@@options
+ `5`
- `3`
- `4`
- `6`
@@explain
Key 1: 2 × 2 = 4 rows; key 2 has no match but is kept by the left join: 5.

@@quiz x17 type=mc lesson=s03-m02-l06
How do you list orders whose `product_id` doesn't exist in `products`?

@@options
- `orders.merge(products, how="inner")`
+ `orders[~orders["product_id"].isin(products["product_id"])]`
- `orders.dropna()`
- `pd.concat([orders, products]).drop_duplicates()`
@@explain
An anti-join; `merge(..., how="left", indicator=True)` filtered to `left_only` also works.

@@quiz x18 type=mc lesson=s03-m02-l06
What does `pd.merge_asof(events, prices, on="ts", by="sku")` attach to each event?

@@options
- The price with the closest timestamp, before or after
+ The latest price for the same SKU at or before the event time (both tables sorted by ts)
- The average price
- Every price of that SKU
@@explain
Direction defaults to "backward"; pass `allow_exact_matches=False` to exclude equal timestamps.

@@quiz x19 type=predict lesson=s03-m02-l07
```python norun
import pandas as pd
wide = pd.DataFrame({"m": ["a", "b"], "x": [1, 2], "y": [3, 4]})
print(len(wide.melt(id_vars="m")), wide.melt(id_vars="m").columns.tolist())
```

@@options
+ `4 ['m', 'variable', 'value']`
- `2 ['m', 'x', 'y']`
- `4 ['m', 'x', 'y']`
- `6 ['m', 'variable', 'value']`
@@explain
2 rows × 2 value columns = 4 rows with default names variable and value.

@@quiz x20 type=mc lesson=s03-m02-l07
When should you use `pivot_table` instead of `pivot`?

@@options
- When the data is already wide
+ When (index, columns) pairs can repeat and must be aggregated
- When you need a MultiIndex
- Never; they're identical
@@explain
pivot raises on duplicate pairs; pivot_table aggregates them with `aggfunc`.

@@quiz x21 type=predict lesson=s03-m02-l08
```python norun
import pandas as pd
s = pd.Series([1, 1, 1], index=pd.to_datetime(["2026-05-01", "2026-05-01", "2026-05-04"]))
print(s.resample("D").sum().tolist())
```

@@options
+ `[2, 0, 0, 1]`
- `[2, 1]`
- `[1, 1, 1]`
- `[2, nan, nan, 1]`
@@explain
resample covers every day in the range; empty days sum to 0.

@@quiz x22 type=mc lesson=s03-m02-l08
Which change usually saves the most memory for a 10-million-row log with a `model` column holding 6 distinct names?

@@options
- Setting `model` as the index
+ Converting `model` to `category`
- Converting `model` to `string`
- Sorting by `model`
@@explain
Categories store small integer codes plus 6 labels instead of 10 million Python strings.

@@exercise c1 level=challenge lesson=s03-m02-l06 title="Customer summary with safe joins"
Write `customer_summary(customers, orders)`. `customers` has `customer_id` (unique) and `segment`; `orders` has `order_id`, `customer_id` and `amount` (some orders reference unknown customers; some customers have no orders). Return a DataFrame with **one row per customer** (in the order of `customers`, default index 0…n−1) and columns `customer_id`, `segment`, `n_orders` (int, 0 if none), `total` (float, 0.0 if none), `avg_order` (NaN if none) and `share_of_segment` (the customer's total ÷ the segment's total, 0.0 when the segment total is 0). Also return the number of orders with unknown customers. Return `(summary, n_orphans)`. Use `validate=` on your merge.

@@starter
import pandas as pd

def customer_summary(customers, orders):
    pass
@@check
import numpy as np
import pandas as pd
customers = pd.DataFrame({"customer_id": [3, 1, 2, 4], "segment": ["smb", "ent", "smb", "ent"]})
orders = pd.DataFrame({"order_id": range(6), "customer_id": [1, 1, 2, 9, 3, 2],
                       "amount": [100.0, 50.0, 10.0, 999.0, 30.0, 20.0]})
s, orphans = customer_summary(customers, orders)
assert orphans == 1
assert s["customer_id"].tolist() == [3, 1, 2, 4] and s.index.tolist() == [0, 1, 2, 3]
assert list(s.columns) == ["customer_id", "segment", "n_orders", "total", "avg_order", "share_of_segment"]
assert s["n_orders"].tolist() == [1, 2, 2, 0] and s["n_orders"].dtype.kind == "i"
assert s["total"].tolist() == [30.0, 150.0, 30.0, 0.0]
assert np.isclose(s.loc[1, "avg_order"], 75.0) and np.isnan(s.loc[3, "avg_order"])
assert np.allclose(s["share_of_segment"], [0.5, 1.0, 0.5, 0.0])
s2, o2 = customer_summary(pd.DataFrame({"customer_id": [7], "segment": ["x"]}), orders.iloc[:0])
assert o2 == 0 and s2["share_of_segment"].tolist() == [0.0] and s2["n_orders"].tolist() == [0]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m02-l07 title="Monthly retention cohorts"
Write `retention(events)` for a DataFrame with `user` and `ts` (datetime). A user's **cohort** is the month (`"YYYY-MM"`) of their first event. For each cohort and each month offset k = 0, 1, 2, … (months since the cohort month), compute the share of the cohort's users active (at least one event) in that month. Return a DataFrame indexed by cohort string (sorted), with integer columns 0…K (K = largest offset observed in the data), values rounded to 3 decimals and 0.0 where no user was active. Column 0 is always 1.0.

@@starter
import pandas as pd

def retention(events):
    pass
@@check
import pandas as pd
ev = pd.DataFrame({
    "user": ["a", "a", "b", "b", "c", "a", "d", "d", "c"],
    "ts": pd.to_datetime(["2026-01-05", "2026-02-10", "2026-01-20", "2026-01-25", "2026-02-01",
                          "2026-04-01", "2026-02-14", "2026-03-30", "2026-02-28"]),
})
r = retention(ev)
assert r.index.tolist() == ["2026-01", "2026-02"]
assert r.columns.tolist() == [0, 1, 2, 3]
assert r.loc["2026-01"].tolist() == [1.0, 0.5, 0.0, 0.5]
assert r.loc["2026-02"].tolist() == [1.0, 0.5, 0.0, 0.0]
ev2 = pd.DataFrame({"user": ["x", "x", "y"], "ts": pd.to_datetime(["2025-12-31", "2026-01-01", "2025-12-01"])})
r2 = retention(ev2)
assert r2.loc["2025-12"].tolist() == [1.0, 0.5], "December → January is offset 1 across the year boundary"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m02-l08 title="Sessionise click streams"
Write `sessionize(clicks, gap_minutes=30)` for a DataFrame with `user`, `ts` (datetime) and `page`. A new session starts at a user's first click and whenever more than `gap_minutes` minutes have passed since that user's previous click (a gap of exactly `gap_minutes` stays in the same session). Return a DataFrame with one row per session and columns `user`, `session` (1, 2, … per user, in time order), `start`, `end`, `n_clicks`, `duration_min` (float) and `first_page`, sorted by `user` then `session`, with a default index. No Python loop over rows.

@@starter
import pandas as pd

def sessionize(clicks, gap_minutes=30):
    pass
@@check
import pandas as pd
clicks = pd.DataFrame({
    "user": ["u1", "u1", "u2", "u1", "u1", "u2", "u1"],
    "ts": pd.to_datetime(["2026-06-01 10:00", "2026-06-01 10:20", "2026-06-01 09:00", "2026-06-01 10:50",
                          "2026-06-01 11:21", "2026-06-01 09:05", "2026-06-01 09:59"]),
    "page": ["home", "cart", "home", "pay", "home", "faq", "landing"],
}).sample(frac=1, random_state=3)
s = sessionize(clicks)
assert list(s.columns) == ["user", "session", "start", "end", "n_clicks", "duration_min", "first_page"]
assert s[["user", "session"]].values.tolist() == [["u1", 1], ["u1", 2], ["u2", 1]]
assert s["n_clicks"].tolist() == [4, 1, 2]
assert s["first_page"].tolist() == ["landing", "home", "home"]
assert s["duration_min"].tolist() == [51.0, 0.0, 5.0]
assert s.index.tolist() == [0, 1, 2]
assert len(sessionize(clicks, gap_minutes=20)) == 4
print("✓ Challenge 3 passed")
