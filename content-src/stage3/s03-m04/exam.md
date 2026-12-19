@@meta
id: s03-m04-exam
title: "Exploratory Data Analysis Exam"

@@section intro
This exam checks whether you can explore a new dataset systematically: establishing grain and keys, profiling columns, summarising distributions robustly, comparing groups without being fooled by group sizes or confounders, drawing honest charts and profiling text and conversation datasets for LLM work.

- **Part A:** 20 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=s03-m04-l01
A table of "orders" has `order_id` repeated on several rows with different `item` values. What is its grain?

@@options
- One row per order
+ One row per order line (order × item); counting rows counts items, not orders
- One row per customer
- It has no grain
@@explain
The key that is actually unique (order_id + item) defines the grain.

@@quiz x2 type=predict lesson=s03-m04-l01
```python norun
import pandas as pd
df = pd.DataFrame({"id": [1, 1, 2, 3], "v": [5, 5, 6, 7]})
print(df["id"].is_unique, df.duplicated().sum(), df.duplicated("id", keep=False).sum())
```

@@options
+ `False 1 2`
- `False 1 1`
- `True 0 0`
- `False 2 2`
@@explain
id 1 repeats; one row is an exact copy; `keep=False` marks both rows of the repeated key.

@@quiz x3 type=mc lesson=s03-m04-l01
Which first look is most informative for a 300-million-row table?

@@options
- `df.head(1000)`
+ A random sample for shapes and a profile, plus exact key and rare-value checks on the full data (SQL or chunks)
- Plot every column of the full table
- Skip profiling and start modelling
@@explain
`head` is not representative (often sorted by time or ID); exact counts matter for keys.

@@quiz x4 type=mc lesson=s03-m04-l01
What turns EDA findings into something reusable?

@@options
- Deleting the notebook
+ A decision log (finding → decision → reason) and automated checks that encode the rules found
- Screenshots of plots
- Memorising the data
@@explain
Logged decisions and checks feed cleaning code, data contracts and documentation.

@@quiz x5 type=predict lesson=s03-m04-l02
```python norun
import numpy as np
x = np.array([1, 2, 2, 3, 3, 3, 50])
print(np.median(x), round(x.mean(), 1))
```

@@options
+ `3.0 9.1`
- `3.0 3.0`
- `2.0 9.1`
- `9.1 3.0`
@@explain
The median ignores the 50; the mean is 64/7 ≈ 9.1.

@@quiz x6 type=mc lesson=s03-m04-l02
A histogram of transaction amounts is a single tall bar near zero and nothing else visible. What should you try first?

@@options
- Fewer bins
+ A log-scaled axis (or log-transformed values) and an ECDF to see the heavy tail
- A pie chart
- Removing all values above the median
@@explain
Heavy tails compress the bulk of the data on a linear axis.

@@quiz x7 type=mc lesson=s03-m04-l02
`value_counts()` of a `birth_year` column shows 1900 appearing 4,000 times while neighbouring years appear about 20 times. Most likely?

@@options
- A demographic anomaly
+ A default or placeholder value for unknown birth year
- Correct data from very old users
- Rounding of decimal years
@@explain
Isolated spikes at special values are classic placeholders; treat them as missing after checking the source.

@@quiz x8 type=mc lesson=s03-m04-l02
Why report p95/p99 latency instead of the mean?

@@options
- They are always smaller
+ Latency is right-skewed; percentiles describe what typical and worst-affected users experience, the mean describes nobody
- The mean can't be computed for latency
- Percentiles ignore slow requests
@@explain
SLOs are written in percentiles for this reason.

@@quiz x9 type=predict lesson=s03-m04-l03
```python norun
import pandas as pd
a = pd.Series([1, 2, 3, 4, 5])
b = pd.Series([5, 4, 3, 2, 1])
print(a.corr(b), a.corr(b ** 3, method="spearman"))
```

@@options
+ `-1.0 -1.0`
- `-1.0 -0.9`
- `1.0 1.0`
- `0.0 -1.0`
@@explain
Perfectly decreasing; cubing keeps the order, so Spearman is still −1.

@@quiz x10 type=mc lesson=s03-m04-l03
Plan "vip" has the highest average spend, based on 4 customers; "pro" has 2,000 customers. How should you present this?

@@options
- Announce vip as the best plan
+ Show counts next to the averages (and preferably intervals or medians); a 4-customer average is unreliable
- Remove the pro plan
- Use the sum instead of the mean
@@explain
Small groups produce extreme averages by chance.

@@quiz x11 type=scenario lesson=s03-m04-l03
Hospital A has a higher overall death rate than hospital B, but lower death rates for both mild and severe cases. What explains this?

@@options
- Rounding errors
+ Simpson's paradox: A treats far more severe cases; compare within severity, or standardise to the same case mix
- Hospital A is worse
- Severe cases should be excluded
@@explain
Case mix confounds the aggregate comparison.

@@quiz x12 type=mc lesson=s03-m04-l03
You test 200 features against churn at p < 0.05 and find 11 "significant". What should you keep in mind?

@@options
- All 11 cause churn
+ About 10 would pass by chance alone; treat them as hypotheses and confirm on new data or correct for multiple comparisons
- p-values don't apply to churn
- Only the first feature tested is valid
@@explain
5% of 200 null features ≈ 10 false positives.

@@quiz x13 type=mc lesson=s03-m04-l04
Which is the correct object-oriented way to label the y-axis of an Axes `ax`?

@@options
- `plt.ylabel(ax, "ms")`
+ `ax.set_ylabel("latency (ms)")`
- `ax.ylabel = "ms"`
- `fig.ylabel("ms")`
@@explain
Axes methods use the `set_` prefix; `ax.set(ylabel=...)` also works.

@@quiz x14 type=mc lesson=s03-m04-l04
A bar chart of conversion rates uses a y-axis from 9.5% to 10.5%. What's wrong?

@@options
- Nothing
+ Bars encode value by length; a truncated axis exaggerates small differences. Start at zero (or use a dot plot if zooming is needed)
- Rates can't be plotted as bars
- The axis should be logarithmic
@@explain
Truncated bar axes are a classic misleading chart.

@@quiz x15 type=predict lesson=s03-m04-l04
```python norun
import matplotlib.pyplot as plt
fig, axes = plt.subplots(1, 3, sharey=True)
axes[0].set_ylim(0, 50)
print(axes[2].get_ylim())
```

@@options
+ `(0.0, 50.0)`
- `(0.0, 1.0)`
- `(-0.05, 0.05)`
- `None`
@@explain
With `sharey=True`, changing one panel's y-limits changes all of them.

@@quiz x16 type=scenario lesson=s03-m04-l04
You need to show 12 regions' weekly ticket volume over a year. Which design is clearest?

@@options
- One line chart with 12 coloured lines
+ Small multiples (a grid of 12 panels with shared axes), optionally highlighting the region of interest
- A pie chart per week
- A 3D surface plot
@@explain
Shared axes allow comparison without decoding 12 colours.

@@quiz x17 type=mc lesson=s03-m04-l05
Why look at the token-length tail of a RAG corpus before chunking?

@@options
- Long documents are always low quality
+ The tail drives context-window overflows, chunk counts and cost, and often hides concatenated or broken documents
- Tokens don't matter for retrieval
- Short documents can't be embedded
@@explain
p99 and max lengths decide chunking strategy and budget.

@@quiz x18 type=predict lesson=s03-m04-l05
```python norun
import pandas as pd
s = pd.Series(["ok", "", "   ", "N/A", "fine"])
print(s.str.strip().str.lower().isin(["", "n/a"]).sum())
```

@@options
+ `3`
- `2`
- `1`
- `4`
@@explain
The empty string, whitespace-only text and "N/A" (after lower-casing) are all placeholders.

@@quiz x19 type=mc lesson=s03-m04-l05
In a chat fine-tuning set, many assistant answers end mid-sentence ("Your invoice lists each item, the tax and"). What's the likely cause and impact?

@@options
- Normal style; no impact
+ Truncation during export or generation; the model will learn to stop mid-sentence, so fix or drop them
- Encoding errors; re-encode as UTF-16
- Duplicates; deduplicate them
@@explain
Truncated targets teach truncated outputs.

@@quiz x20 type=mc lesson=s03-m04-l05
What is the quickest reliable way to catch "same question, different spacing and punctuation" duplicates?

@@options
- Exact string comparison
+ Normalise (lower-case, strip punctuation, collapse whitespace) and compare the normalised strings
- Compare string lengths
- Compare the first word only
@@explain
Normalisation catches cheap near-duplicates; hashing or embeddings catch harder ones.

@@exercise c1 level=challenge lesson=s03-m04-l01 title="Profile report with key check"
Write `profile_report(df, key)` returning `(profile, key_report)`:

- `profile`: a DataFrame indexed by column name (in `df` order) with columns `dtype` (string), `missing_pct` (rounded to 1 decimal), `n_unique` (non-missing distinct values), `min` and `max` (for numeric and datetime columns; missing otherwise) and `top` (most frequent non-missing value, ties broken by the smallest value; missing if all values are missing)
- `key_report`: a dict with `unique` (bool: no missing values in the key columns and no duplicated key combinations), `n_missing_key` (rows with any key column missing), `n_dup_rows` (rows whose key combination appears more than once, counting every such row) and `examples` (sorted list of up to 3 duplicated key values; for a multi-column key, tuples)

`key` is a column name or a list of column names.

@@starter
import numpy as np
import pandas as pd

def profile_report(df, key):
    pass
@@check
import numpy as np
import pandas as pd
df = pd.DataFrame({
    "order": [1, 1, 2, 3, 3, 4, np.nan],
    "line": [1, 2, 1, 1, 1, 1, 1],
    "sku": ["b", "a", "a", "b", None, "c", "c"],
    "ts": pd.to_datetime(["2026-01-03", "2026-01-01", None, "2026-01-02", "2026-01-02", "2026-01-05", "2026-01-04"]),
})
p, k = profile_report(df, ["order", "line"])
assert p.index.tolist() == ["order", "line", "sku", "ts"]
assert list(p.columns) == ["dtype", "missing_pct", "n_unique", "min", "max", "top"]
assert p.loc["order", "missing_pct"] == 14.3 and p.loc["order", "n_unique"] == 4
assert p.loc["order", "top"] == 1.0, "1 and 3 tie with two rows each; the smallest wins"
assert p.loc["sku", "top"] == "a" and pd.isna(p.loc["sku", "min"])
assert p.loc["ts", "min"] == pd.Timestamp("2026-01-01") and p.loc["ts", "max"] == pd.Timestamp("2026-01-05")
assert k == {"unique": False, "n_missing_key": 1, "n_dup_rows": 2, "examples": [(3.0, 1)]}
p2, k2 = profile_report(df.dropna(subset=["order"]).drop_duplicates(["order", "line"]), "order")
assert k2["unique"] is False and k2["n_dup_rows"] == 2 and k2["examples"] == [1.0]
p3, k3 = profile_report(pd.DataFrame({"id": [1, 2], "x": [None, None]}), "id")
assert k3 == {"unique": True, "n_missing_key": 0, "n_dup_rows": 0, "examples": []} and pd.isna(p3.loc["x", "top"])
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m04-l03 title="Standardised comparison across strata"
Write `standardised_rates(df, treatment, stratum, outcome)` to compare the treatment values fairly when they have different stratum mixes. Return a DataFrame indexed by treatment value (sorted) with columns:

- `n` (int): rows for the treatment
- `crude` (float): the plain mean of `outcome`
- `standardised` (float): the weighted average of the treatment's per-stratum means, using the stratum shares of the **whole** DataFrame as weights; strata the treatment never saw are excluded and the remaining weights are renormalised to sum to 1
- `missing_strata` (int): how many strata the treatment never saw

Round `crude` and `standardised` to 4 decimals.

@@starter
import pandas as pd

def standardised_rates(df, treatment, stratum, outcome):
    pass
@@check
import pandas as pd
rows = []
for t, s, n, k in [("A", "mild", 100, 5), ("A", "severe", 900, 270), ("B", "mild", 900, 63), ("B", "severe", 100, 35)]:
    rows += [{"hosp": t, "sev": s, "died": int(i < k)} for i in range(n)]
df = pd.DataFrame(rows)
r = standardised_rates(df, "hosp", "sev", "died")
assert r.index.tolist() == ["A", "B"] and r["n"].tolist() == [1000, 1000]
assert r["crude"].tolist() == [0.275, 0.098]
assert r["standardised"].tolist() == [0.175, 0.21], "on the same case mix (50/50), A is better"
assert r["missing_strata"].tolist() == [0, 0]
extra = pd.concat([df, pd.DataFrame([{"hosp": "C", "sev": "mild", "died": 0}] * 10)], ignore_index=True)
r2 = standardised_rates(extra, "hosp", "sev", "died")
assert r2.loc["C", "missing_strata"] == 1 and r2.loc["C", "standardised"] == 0.0
w_mild = 1010 / 2010
assert r2.loc["A", "standardised"] == round(w_mild * 0.05 + (1 - w_mild) * 0.3, 4)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m04-l05 title="Text dataset profile"
Write `text_profile(texts, max_tokens=512)` for a list of strings (possibly containing `None`). Treat `None` as `""`. Return a dict:

- `n`: number of texts
- `n_empty`: texts that are empty after stripping, or equal to `"n/a"` or `"-"` after stripping and lower-casing
- `n_exact_dups`: texts equal to an earlier text (exact string), not counting empty ones
- `n_norm_dups`: non-empty texts whose **normalised** form equals an earlier non-empty text's normalised form (normalise: lower-case, remove characters that are not word characters or whitespace, collapse whitespace, strip)
- `approx_tokens`: dict with `p50`, `p95` and `max` of `round(len(text) / 4)` over **non-empty** texts (use `numpy.percentile` with the default method; floats rounded to 1 decimal; `max` as int; all three `None` when there are no non-empty texts)
- `n_over_limit`: non-empty texts with approximate tokens > `max_tokens`
- `mojibake`: number of texts containing `Ã` followed by any character, or `â€`, or `\ufffd`

@@starter
import re
import numpy as np

def text_profile(texts, max_tokens=512):
    pass
@@check
texts = ["Reset my password", "reset my password!", "Reset my password", "", None, "  -  ", "N/A",
         "The cafÃ© was closed", "x" * 2400, "Where is my order?", "where is   my ORDER"]
r = text_profile(texts, max_tokens=500)
assert r["n"] == 11 and r["n_empty"] == 4
assert r["n_exact_dups"] == 1
assert r["n_norm_dups"] == 3, "'reset my password!', the exact copy and 'where is my ORDER'"
assert r["approx_tokens"]["max"] == 600 and type(r["approx_tokens"]["max"]) is int
assert r["approx_tokens"]["p50"] == 4.0
assert r["n_over_limit"] == 1 and r["mojibake"] == 1
import numpy as np
toks = [round(len(t) / 4) for t in texts[:3] + texts[7:]]
assert r["approx_tokens"]["p95"] == round(float(np.percentile(toks, 95)), 1)
assert text_profile([None, ""])["approx_tokens"] == {"p50": None, "p95": None, "max": None}
print("✓ Challenge 3 passed")
