@@meta
id: s03-m03-exam
title: "Data Cleaning & Transformation Exam"

@@section intro
This exam checks whether you can turn raw, messy tables into trustworthy features: handling missing values, duplicates and inconsistent text, outliers and invalid values, broken types and units, then scaling, encoding, engineering features and packaging every step in a leakage-free pipeline.

- **Part A:** 21 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s03-m03-l01
Sensor readings are missing more often when the device overheats, and overheating is what you want to predict. What kind of missingness is this, and what follows?

@@options
- MCAR; dropping rows is safe
- MAR; mean imputation removes all bias
+ MNAR (or at least informative); add a missing-indicator feature and don't assume imputation is neutral
- It isn't missingness, because the value is just late
@@explain
When missingness depends on the outcome or on the value itself, the fact that the value is missing carries signal.

@@quiz x2 type=predict lesson=s03-m03-l01
```python norun
import numpy as np, pandas as pd
s = pd.Series([1.0, np.nan, np.nan, 4.0])
print(s.interpolate().tolist(), s.ffill(limit=1).tolist())
```

@@options
+ `[1.0, 2.0, 3.0, 4.0] [1.0, 1.0, nan, 4.0]`
- `[1.0, 2.5, 2.5, 4.0] [1.0, 1.0, 1.0, 4.0]`
- `[1.0, 2.0, 3.0, 4.0] [1.0, 1.0, 1.0, 4.0]`
- `[1.0, nan, nan, 4.0] [1.0, 1.0, nan, 4.0]`
@@explain
Linear interpolation fills evenly between neighbours; `limit=1` forward-fills only one consecutive gap.

@@quiz x3 type=mc lesson=s03-m03-l01
Why compute the imputation median on the training split only?

@@options
- It is faster
+ Using test rows leaks information about the evaluation data into the features, making scores optimistic
- Medians can't be computed on test data
- The test split has no missing values
@@explain
Every learned statistic, including imputation values, belongs to training.

@@quiz x4 type=predict lesson=s03-m03-l02
```python norun
import pandas as pd
df = pd.DataFrame({"email": ["A@x.com", "a@x.com ", "b@x.com", "A@x.com"]})
print(df.duplicated().sum(), df["email"].str.strip().str.lower().duplicated().sum())
```

@@options
- `0 2`
+ `1 2`
- `1 1`
- `2 2`
@@explain
Only one row is an exact duplicate; after normalising, two rows repeat an earlier email.

@@quiz x5 type=mc lesson=s03-m03-l02
Two strings print identically ("café") but compare unequal. What is the most likely cause and fix?

@@options
- Trailing whitespace; use `.strip()`
+ Different Unicode compositions (é as one code point vs e + combining accent); normalise with `unicodedata.normalize("NFC", s)`
- Different fonts; nothing can be done
- One is bytes; decode it with latin-1
@@explain
Composed and decomposed forms render the same but differ byte for byte; NFC/NFKC normalisation fixes it.

@@quiz x6 type=scenario lesson=s03-m03-l02
A CRM has customers entered several times with typos in their names. What is a sound deduplication approach?

@@options
- `drop_duplicates()` on all columns
+ Normalise fields, block on a reliable key (e.g. normalised email or postcode), compare names with a similarity score within blocks, review borderline pairs and keep the merge decisions
- Delete all customers whose names are similar to any other name
- Keep the longest record of each first letter
@@explain
Blocking keeps comparisons tractable; similarity plus review handles typos without merging different people.

@@quiz x7 type=predict lesson=s03-m03-l03
```python norun
import numpy as np
x = np.array([10, 11, 12, 13, 14, 100.0])
q1, q3 = np.percentile(x, [25, 75])
iqr = q3 - q1
print(q1, q3, x[(x < q1 - 1.5 * iqr) | (x > q3 + 1.5 * iqr)].tolist())
```

@@options
+ `11.25 13.75 [100.0]`
- `11.0 14.0 [100.0]`
- `11.25 13.75 []`
- `10.0 14.0 [10.0, 100.0]`
@@explain
Linear-interpolated quartiles are 11.25 and 13.75; the fence is 17.5, so only 100 is flagged.

@@quiz x8 type=mc lesson=s03-m03-l03
Why can a single huge outlier escape a z-score > 3 rule in a small sample?

@@options
- z-scores ignore large values
+ The outlier inflates the standard deviation it is measured against (masking); robust scores based on the median and MAD don't have this problem
- z-scores only work for negative values
- Because NumPy rounds large numbers
@@explain
With n values the largest possible z-score is (n−1)/√n, so for small n no point can exceed 3.

@@quiz x9 type=scenario lesson=s03-m03-l03
An `age` column contains 0, 34, 41, 212 and −3. What should you do first?

@@options
- Winsorise everything to the 1st–99th percentile
+ Treat impossible values (negative, > 120) as invalid by domain rule (set them to missing, log them, ask the source), then think separately about real but extreme values
- Drop the column
- Replace all values with the median
@@explain
Invalid values are data errors; outliers may be real. They need different treatment.

@@quiz x10 type=predict lesson=s03-m03-l04
```python norun
import pandas as pd
s = pd.Series(["1,200", "3.5", "n/a", "7"])
print(pd.to_numeric(s.str.replace(",", "", regex=False), errors="coerce").tolist())
```

@@options
+ `[1200.0, 3.5, nan, 7.0]`
- `[1.2, 3.5, nan, 7.0]`
- `ValueError`
- `[1200, 3.5, 'n/a', 7]`
@@explain
Removing thousands separators then coercing turns unparseable values into NaN.

@@quiz x11 type=mc lesson=s03-m03-l04
A `weight` column mixes "70kg", "154 lb" and "68". What's the robust fix?

@@options
- Strip the letters and keep the numbers
+ Extract number and unit with a regex, convert each unit to one canonical unit, and decide (and record) what a unit-less value means
- Average the three formats
- Convert the column to category
@@explain
Silent unit mixing creates errors like 154 "kg"; make the unit explicit, then convert.

@@quiz x12 type=debug lesson=s03-m03-l04
`df["active"] = df["active"].astype(bool)` turns the strings "False" and "0" into `True`. Why, and what's the fix?

@@options
- A pandas bug; upgrade pandas
+ Any non-empty string is truthy; map explicit values, e.g. `.str.lower().map({"true": True, "1": True, "false": False, "0": False})`
- `astype(bool)` needs `errors="coerce"`
- The column must first be converted to int
@@explain
Casting isn't parsing. Map the known spellings and leave unknown ones as missing.

@@quiz x13 type=mc lesson=s03-m03-l05
A feature has a long right tail (income) and you'll feed it to a linear model. A common first step is:

@@options
- Min-max scale it
+ Apply a log transform (`np.log1p`), then standardise
- One-hot encode it
- Leave it; linear models are scale-invariant
@@explain
The log compresses the tail so a few huge values don't dominate; scaling then puts it on a common scale.

@@quiz x14 type=mc lesson=s03-m03-l05
Which model family usually needs **no** feature scaling?

@@options
- k-nearest neighbours
- Logistic regression with L2 regularisation
+ Decision trees and tree ensembles
- k-means
@@explain
Trees split on thresholds of one feature at a time, so monotone rescaling doesn't change them.

@@quiz x15 type=predict lesson=s03-m03-l06
```python norun
import pandas as pd
tr = pd.get_dummies(pd.Series(["a", "b", "a"]), dtype=int)
te = pd.get_dummies(pd.Series(["b", "c"]), dtype=int)
print(tr.columns.tolist(), te.columns.tolist())
```

@@options
+ `['a', 'b'] ['b', 'c']`
- `['a', 'b'] ['a', 'b']`
- `['a', 'b', 'c'] ['a', 'b', 'c']`
- `['a', 'b'] ['b']`
@@explain
`get_dummies` builds columns from whatever values it sees, so train and test disagree. Use a fitted `OneHotEncoder(handle_unknown="ignore")`.

@@quiz x16 type=scenario lesson=s03-m03-l06
A `merchant_id` column has 40,000 distinct values and you train a gradient-boosted model. Which encoding is most sensible?

@@options
- One-hot encode all 40,000 values
+ Target encoding computed out-of-fold with smoothing (or frequency encoding), with rare merchants grouped
- Label-encode in alphabetical order and treat it as a measurement
- Drop all categorical columns
@@explain
High cardinality needs compact encodings; target encoding must be out-of-fold to avoid leakage.

@@quiz x17 type=mc lesson=s03-m03-l07
Why encode hour of day with `sin(2π·h/24)` and `cos(2π·h/24)` instead of the raw number?

@@options
- It is required by scikit-learn
+ It keeps 23:00 and 00:00 close together, which a raw 0–23 number does not
- It removes missing values
- It makes the feature categorical
@@explain
Cyclical encoding maps the hour onto a circle so the wrap-around is continuous.

@@quiz x18 type=debug lesson=s03-m03-l07
A churn model uses "number of support tickets in the 30 days **after** the prediction date". Validation AUC is 0.99. What's wrong?

@@options
- The model is overfitting because of too many trees
+ Target leakage: the feature uses information that isn't available at prediction time
- AUC is the wrong metric
- 30 days is too short a window
@@explain
Features must be computed only from data available before the prediction point.

@@quiz x19 type=mc lesson=s03-m03-l08
What does `cross_val_score(pipeline, X, y, cv=5)` do with the imputers and scalers inside the pipeline?

@@options
- Fits them once on all of X, then cross-validates the model
+ Refits them in every fold on that fold's training part only
- Skips them during cross-validation
- Fits them on the validation fold
@@explain
The whole pipeline is cloned and refitted per fold, which is what prevents leakage.

@@quiz x20 type=predict lesson=s03-m03-l08
```python norun
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
p = Pipeline([("sc", StandardScaler()), ("m", Ridge())])
print(sorted(k for k in p.get_params() if k.startswith("m__alpha") or k == "sc__with_mean"))
```

@@options
+ `['m__alpha', 'sc__with_mean']`
- `['alpha', 'with_mean']`
- `['m.alpha', 'sc.with_mean']`
- `[]`
@@explain
Pipeline parameters are named `step__param`, which is what GridSearchCV uses.

@@quiz x21 type=scenario lesson=s03-m03-l08
A trained pipeline is saved with joblib. Six months later the service upgrades scikit-learn. What should have been saved alongside the model?

@@options
- Nothing; pickles are version-independent
+ The scikit-learn version, the training-data version and the expected input columns, so you can detect incompatibility and retrain or re-export
- The test set only
- A screenshot of the notebook
@@explain
Pickles aren't guaranteed across versions; metadata lets you check and reproduce.

@@exercise c1 level=challenge lesson=s03-m03-l02 title="Clean and deduplicate a contact list"
Write `clean_contacts(df)` for a DataFrame with `name`, `email`, `country` and `signup` (strings). Return a cleaned DataFrame where:

- `name`: Unicode NFKC-normalised, whitespace collapsed to single spaces, stripped, title-cased
- `email`: stripped and lower-cased; values without exactly one `@` become missing (`None` or NaN)
- `country`: mapped to ISO codes using the dict `COUNTRY` given in the starter (match after stripping and lower-casing); unknown values become missing
- `signup`: parsed with format `"%Y-%m-%d"` (invalid → `NaT`)
- rows with a missing email are kept, but among rows with the same **non-missing** email only the one with the **earliest** signup is kept (ties: the first in the original order)

Return rows in their original relative order with a default index, plus the number of rows removed as duplicates: `(clean, n_removed)`.

@@starter
import unicodedata
import numpy as np
import pandas as pd

COUNTRY = {"france": "FR", "fr": "FR", "united states": "US", "usa": "US", "us": "US", "germany": "DE", "de": "DE"}

def clean_contacts(df):
    pass
@@check
import pandas as pd
raw = pd.DataFrame({
    "name": ["  ada   LOVELACE", "Ada Lovelace", "ｊｏｈｎ doe", "Marie  curie", "Bob", "Eve"],
    "email": ["ADA@x.com ", "ada@x.com", "john@y.org", "marie@z.fr", "bob-at-mail", "eve@x.com"],
    "country": [" France", "FR", "usa", "Atlantis", "de", "US"],
    "signup": ["2026-03-01", "2026-01-15", "2026-02-30", "2026-05-01", "2026-01-01", "2026-04-04"],
})
c, n = clean_contacts(raw)
assert n == 1
assert c.index.tolist() == [0, 1, 2, 3, 4]
assert c["name"].tolist() == ["Ada Lovelace", "John Doe", "Marie Curie", "Bob", "Eve"]
assert c["email"].tolist()[:3] == ["ada@x.com", "john@y.org", "marie@z.fr"] and pd.isna(c["email"].iloc[3])
assert c["country"].tolist()[:2] == ["FR", "US"] and pd.isna(c["country"].iloc[2]) and c["country"].iloc[3] == "DE"
assert c["signup"].iloc[0] == pd.Timestamp("2026-01-15"), "the earliest of the two Ada rows is kept"
assert pd.isna(c["signup"].iloc[1]), "2026-02-30 is not a date"
assert raw["email"].iloc[0] == "ADA@x.com ", "don't modify the input"
dup_missing = pd.DataFrame({"name": ["a", "b"], "email": ["bad", "bad"], "country": ["fr", "fr"], "signup": ["2026-01-01", "2026-01-02"]})
c2, n2 = clean_contacts(dup_missing)
assert n2 == 0 and len(c2) == 2, "missing emails are never treated as duplicates of each other"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m03-l03 title="Group-wise robust outlier repair"
Write `repair(df, group, col, threshold=3.5)` that returns a **copy** of `df` with two new columns:

- `f"{col}_outlier"` (bool): True where the robust z-score within the row's group exceeds `threshold` in absolute value. The robust z-score is `0.6745 * (x - median) / MAD`, where median and MAD (median absolute deviation) are computed per group. If a group's MAD is 0, use the mean absolute deviation times 1.2533 in the denominator **without** the 0.6745 factor (that is, `z = (x - median) / (1.2533 * meanAD)`); if that is also 0, no row of the group is an outlier.
- `f"{col}_clean"` (float): the original value where it is not an outlier and not missing; otherwise the median of the group's **non-outlier** values.

Missing values are never outliers. Don't use Python loops over rows.

@@starter
import numpy as np
import pandas as pd

def repair(df, group, col, threshold=3.5):
    pass
@@check
import numpy as np
import pandas as pd
df = pd.DataFrame({
    "g": ["a"] * 6 + ["b"] * 5 + ["c"] * 3,
    "v": [10, 11, 9, 10, 12, 80, 5, 5, 5, 5, 40, 7, np.nan, 7],
})
r = repair(df, "g", "v")
assert "v_outlier" not in df.columns
assert r["v_outlier"].tolist() == [False] * 5 + [True] + [False] * 4 + [True] + [False] * 3
assert r["v_clean"].tolist()[:6] == [10.0, 11.0, 9.0, 10.0, 12.0, 10.0]
assert r["v_clean"].tolist()[10] == 5.0
assert r["v_clean"].tolist()[11:] == [7.0, 7.0, 7.0], "missing value is filled with the group median"
assert r["v_outlier"].dtype == bool
const = pd.DataFrame({"g": ["z"] * 3, "v": [2.0, 2.0, 2.0]})
assert repair(const, "g", "v")["v_outlier"].tolist() == [False, False, False]
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m03-l08 title="A leakage-safe target encoder"
Write a scikit-learn compatible transformer `SmoothedTargetEncoder(cols, alpha=10.0)` (subclass `BaseEstimator` and `TransformerMixin`; `__init__` only stores its arguments). For each column in `cols`:

- `fit(X, y)` stores the global mean of `y` as `self.global_mean_` and, per category, the **smoothed mean** `(sum_y + alpha * global_mean) / (count + alpha)` in `self.maps_[col]` (a dict)
- `transform(X)` returns a **new** DataFrame where each column in `cols` is replaced by its encoding; unseen or missing categories get `global_mean_`; other columns are unchanged
- `fit_transform(X, y)` must **not** use the fitted maps on the training rows themselves: it returns **out-of-fold** encodings computed with `KFold(n_splits=5, shuffle=True, random_state=0)` (each row encoded by maps fitted on the other folds), and still leaves the estimator fitted on all rows

@@starter
import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.model_selection import KFold

class SmoothedTargetEncoder(BaseEstimator, TransformerMixin):
    pass
@@check
import numpy as np
import pandas as pd
from sklearn.base import clone
X = pd.DataFrame({"city": ["a", "a", "a", "b", "b", "c"], "n": [1, 2, 3, 4, 5, 6]})
y = pd.Series([1, 1, 0, 0, 0, 1])
enc = SmoothedTargetEncoder(["city"], alpha=2.0).fit(X, y)
assert np.isclose(enc.global_mean_, 0.5)
assert np.isclose(enc.maps_["city"]["a"], (2 + 2 * 0.5) / (3 + 2))
assert np.isclose(enc.maps_["city"]["c"], (1 + 1) / 3)
T = enc.transform(pd.DataFrame({"city": ["b", "zzz", None], "n": [0, 0, 0]}))
assert np.allclose(T["city"], [(0 + 1) / 4, 0.5, 0.5]) and T["n"].tolist() == [0, 0, 0]
assert clone(enc).get_params() == {"cols": ["city"], "alpha": 2.0}
rng = np.random.default_rng(0)
Xb = pd.DataFrame({"id": [f"u{i}" for i in range(400)]})      # every category unique: pure noise
yb = pd.Series(rng.integers(0, 2, 400))
e2 = SmoothedTargetEncoder(["id"], alpha=1.0)
oof = e2.fit_transform(Xb, yb)
assert np.allclose(oof["id"], yb.mean(), atol=0.05), "out-of-fold: unique ids are unseen in the other folds"
inner = e2.transform(Xb)
assert abs(np.corrcoef(inner["id"], yb)[0, 1]) > 0.9, "the fitted maps (all rows) memorise the noise, which is why fit_transform must be out-of-fold"
assert len(e2.maps_["id"]) == 400
print("✓ Challenge 3 passed")
