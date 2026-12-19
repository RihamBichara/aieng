@@meta
id: s03-m06-exam
title: "Data Formats Exam"

@@section intro
This exam checks whether you can read and write the formats AI data arrives in: JSON with awkward types and schemas, JSONL streams, messy CSV exports, namespaced XML and columnar Parquet datasets, and choose the right format for a job.

- **Part A:** 20 questions across all 5 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=predict lesson=s03-m06-l01
```python norun
import json
print(json.dumps({"b": 1, "a": [True, None]}, sort_keys=True, separators=(",", ":")))
```

@@options
+ `{"a":[true,null],"b":1}`
- `{"b":1,"a":[True,None]}`
- `{"a": [true, null], "b": 1}`
- `{'a': [True, None], 'b': 1}`
@@explain
Sorted keys, compact separators, JSON literals true/null.

@@quiz x2 type=mc lesson=s03-m06-l01
`json.dumps({"ts": datetime.now()})` raises TypeError. What's the robust fix?

@@options
- Convert the whole dict with str()
+ Pass a `default=` function that converts datetimes to ISO-8601 strings (and raises for unknown types)
- Use pickle instead
- Remove the timestamp
@@explain
Explicit conversion keeps the output valid and predictable.

@@quiz x3 type=mc lesson=s03-m06-l01
Which JSON Schema fragment requires `score` to be a number between 0 and 1?

@@options
+ `{"type": "number", "minimum": 0, "maximum": 1}`
- `{"type": "float", "range": [0, 1]}`
- `{"number": "0..1"}`
- `{"enum": [0, 1]}`
@@explain
`enum: [0, 1]` would allow only exactly 0 or 1.

@@quiz x4 type=mc lesson=s03-m06-l01
API orders each contain a list of items. Which call gives one row per item with the order id attached?

@@options
- `pd.json_normalize(orders)`
+ `pd.json_normalize(orders, record_path="items", meta=["id"])`
- `pd.DataFrame(orders).explode("id")`
- `pd.read_json(orders)`
@@explain
record_path selects the child list; meta copies parent fields.

@@quiz x5 type=mc lesson=s03-m06-l02
What makes JSONL suitable for logs and growing datasets?

@@options
+ Each line is an independent JSON object, so files can be appended, streamed and split, and one bad line doesn't break the rest
- It's binary and compressed
- It enforces a schema
- It supports SQL queries
@@explain
Line independence is the key property.

@@quiz x6 type=predict lesson=s03-m06-l02
```python norun
import json
rec = {"text": "a\nb", "lang": "fr"}
line = json.dumps(rec, ensure_ascii=False)
print("\n" in line, len(line.split("\n")))
```

@@options
+ `False 1`
- `True 2`
- `False 2`
- `True 1`
@@explain
The newline is escaped as backslash-n inside the string, so the record stays on one line.

@@quiz x7 type=scenario lesson=s03-m06-l02
A 50 GB `.jsonl.gz` of chat logs must be filtered to English conversations and written to a new file. What's the right approach?

@@options
- Decompress to disk, `json.load`, filter, dump
+ Stream with `gzip.open(..., "rt")`, parse each line, filter with a generator, write matching lines immediately
- Load into pandas in one call
- Convert to CSV first
@@explain
Streaming uses constant memory.

@@quiz x8 type=mc lesson=s03-m06-l02
Why record line numbers when parsing JSONL fails?

@@options
- To make the file smaller
+ So you can report and inspect the bad records, and decide whether the error rate is acceptable
- Line numbers are required by JSON
- To sort the file
@@explain
Tolerant parsing needs traceable errors.

@@quiz x9 type=predict lesson=s03-m06-l03
```python norun
import csv, io
print(next(csv.reader(io.StringIO('"a,b","c ""d""",e'))))
```

@@options
+ `['a,b', 'c "d"', 'e']`
- `['"a', 'b"', 'c ""d""', 'e']`
- `['a,b', 'c ""d""', 'e']`
- `['a', 'b', 'c "d"', 'e']`
@@explain
Quoted fields keep commas; doubled quotes become one.

@@quiz x10 type=mc lesson=s03-m06-l03
Text shows `Ã©` where `é` is expected. What happened?

@@options
- The font is missing
+ UTF-8 bytes were decoded as cp1252/latin-1 (mojibake); decode as UTF-8 or reverse with `.encode("cp1252").decode("utf-8")`
- The file is UTF-16
- The data contains emojis
@@explain
A classic signature of a wrong codec.

@@quiz x11 type=mc lesson=s03-m06-l03
How do you read `1.234,50` as the number 1234.5 with pandas?

@@options
- `pd.to_numeric` with defaults
+ `pd.read_csv(..., decimal=",", thousands=".")` (usually with `sep=";"`)
- `astype(float)`
- `encoding="latin-1"`
@@explain
Locale-specific separators must be declared.

@@quiz x12 type=mc lesson=s03-m06-l03
Why is `on_bad_lines="skip"` risky in a production import?

@@options
- It's slow
+ Rows disappear silently; you should log or count them and fail above a threshold
- It converts types
- It changes the delimiter
@@explain
Silent data loss is the worst kind.

@@quiz x13 type=predict lesson=s03-m06-l04
```python norun
import xml.etree.ElementTree as ET
r = ET.fromstring('<r xmlns:x="urn:x"><x:a k="1">hi</x:a><a>no</a></r>')
print([e.text for e in r.findall("x:a", {"x": "urn:x"})], [e.text for e in r.findall("a")])
```

@@options
+ `['hi'] ['no']`
- `['hi', 'no'] []`
- `[] ['hi', 'no']`
- `['hi'] []`
@@explain
Only the prefixed element is in the urn:x namespace; the unprefixed one has no namespace here.

@@quiz x14 type=mc lesson=s03-m06-l04
How do you get the `href` attribute of a `<link>` element `el` with ElementTree?

@@options
- `el.href`
+ `el.get("href")`
- `el.text["href"]`
- `el.find("href").text`
@@explain
Attributes live in `el.attrib`; `get` returns None if missing.

@@quiz x15 type=scenario lesson=s03-m06-l04
You must parse XML documents uploaded by users. What do you use?

@@options
- `xml.etree.ElementTree` directly, since it's in the standard library
+ defusedxml, which blocks entity-expansion and external-entity attacks
- A regular expression
- `eval`
@@explain
Untrusted XML requires a hardened parser.

@@quiz x16 type=mc lesson=s03-m06-l04
Which approach processes a 5 GB XML dump with bounded memory?

@@options
- `ET.parse` then `findall`
+ `ET.iterparse` with `elem.clear()` after each record
- `pd.read_xml` on the whole file
- Loading it into a string first
@@explain
Streaming parse plus clearing processed elements.

@@quiz x17 type=mc lesson=s03-m06-l05
Why is Parquet usually much faster than CSV for analytical queries?

@@options
- It's stored in memory
+ It's columnar, compressed and typed: queries read only needed columns and skip row groups using statistics
- It uses SQL internally
- It has no schema
@@explain
Fewer bytes read, no parsing of text into types.

@@quiz x18 type=mc lesson=s03-m06-l05
After `pd.read_parquet(path, filters=[("amount", ">", 1000)])` you see rows with amount 5. Why?

@@options
- The file is corrupt
+ Filters prune row groups by min/max statistics; rows inside a kept group still need an exact mask
- Parquet rounds numbers
- Filters only work on strings
@@explain
Apply `df[df["amount"] > 1000]` afterwards (unless your engine does row-level filtering).

@@quiz x19 type=scenario lesson=s03-m06-l05
A daily job writes thousands of 50 KB Parquet files. Analysts complain that queries are slow. What do you change?

@@options
- Switch to CSV
+ Batch and compact into fewer, larger files (tens to hundreds of MB), partitioned by date
- Partition by user ID
- Remove compression
@@explain
The small-files problem is per-file overhead.

@@quiz x20 type=mc lesson=s03-m06-l05
Which format fits an append-only stream of LLM request logs that must later be analysed cheaply?

@@options
- One growing CSV forever
+ Collect as JSONL as events arrive, then compact periodically into partitioned Parquet for analysis
- XML
- One Parquet file rewritten on every request
@@explain
Each format where it's strongest.

@@exercise c1 level=challenge lesson=s03-m06-l01 title="Flatten and validate tool-call logs"
Each log record (a dict) describes one LLM call with `id`, `model`, `usage` (`{"prompt": int, "completion": int}`) and `tool_calls` (a list of `{"name": str, "arguments": str}`, where `arguments` is a **JSON string**). Write `tool_call_table(records)` returning `(calls, rejects)`:

- `calls`: a DataFrame with one row per tool call and columns `id`, `model`, `total_tokens` (prompt + completion of the parent record), `tool` (the call's name) and one column per argument key, named `arg.<key>` (missing keys are NaN), sorted by `id` then the call's position, with a default index. Column order: the five fixed columns, then the argument columns sorted by name.
- `rejects`: a list of `(id, position, reason)` for tool calls whose `arguments` isn't valid JSON (`reason = "invalid JSON"`) or doesn't decode to an object (`reason = "not an object"`). Rejected calls don't appear in `calls`. Records without tool calls contribute nothing.

@@starter
import json
import pandas as pd

def tool_call_table(records):
    pass
@@check
import numpy as np
import pandas as pd
records = [
    {"id": "r2", "model": "large", "usage": {"prompt": 100, "completion": 20},
     "tool_calls": [{"name": "search", "arguments": '{"query": "refund policy", "k": 3}'},
                    {"name": "get_order", "arguments": '{"order_id": "1182"}'}]},
    {"id": "r1", "model": "small", "usage": {"prompt": 50, "completion": 5},
     "tool_calls": [{"name": "search", "arguments": '{"query": "hours"'}, {"name": "noop", "arguments": "[1, 2]"},
                    {"name": "search", "arguments": '{"query": "opening hours"}'}]},
    {"id": "r3", "model": "small", "usage": {"prompt": 10, "completion": 1}, "tool_calls": []},
]
calls, rejects = tool_call_table(records)
assert list(calls.columns) == ["id", "model", "total_tokens", "tool", "arg.k", "arg.order_id", "arg.query"]
assert calls["id"].tolist() == ["r1", "r2", "r2"] and calls.index.tolist() == [0, 1, 2]
assert calls["tool"].tolist() == ["search", "search", "get_order"]
assert calls["total_tokens"].tolist() == [55, 120, 120]
assert calls.loc[0, "arg.query"] == "opening hours" and np.isnan(calls.loc[0, "arg.k"]) and calls.loc[1, "arg.k"] == 3
assert rejects == [("r1", 0, "invalid JSON"), ("r1", 1, "not an object")]
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m06-l03 title="Repair a messy CSV export"
Write `read_export(data)` for CSV **bytes** from a spreadsheet export. The file may start with a UTF-8 BOM, may be UTF-8 or cp1252 (try UTF-8 first), uses either `;` or `,` as the delimiter (whichever appears more often in the header line), and uses `,` as the decimal separator when the delimiter is `;` (otherwise `.`). Columns whose name ends in `_id` must stay strings. Values `""`, `"-"` and `"n/a"` are missing. Rows with the wrong number of fields are dropped and counted. Return `(df, info)` with `info = {"encoding": ..., "delimiter": ..., "bad_rows": n}`, where encoding is `"utf-8-sig"`, `"utf-8"` or `"cp1252"`.

@@starter
import io
import pandas as pd

def read_export(data):
    pass
@@check
import pandas as pd
d1 = "\ufeffcustomer_id;name;amount\n007;Zoë;1234,5\n010;Ana;-\n011;Bad;1;2\n".encode("utf-8")
df, info = read_export(d1)
assert info == {"encoding": "utf-8-sig", "delimiter": ";", "bad_rows": 1}
assert df["customer_id"].tolist() == ["007", "010"] and df["name"].tolist() == ["Zoë", "Ana"]
assert df["amount"].tolist()[0] == 1234.5 and pd.isna(df["amount"].iloc[1])
d2 = "order_id,city,total\n00042,Besançon,12.5\n00043,Zürich,n/a\n".encode("cp1252")
df2, info2 = read_export(d2)
assert info2 == {"encoding": "cp1252", "delimiter": ",", "bad_rows": 0}
assert df2["order_id"].tolist() == ["00042", "00043"] and df2["city"].tolist() == ["Besançon", "Zürich"]
assert df2["total"].dtype.kind == "f"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m06-l05 title="From XML feed to a partitioned Parquet dataset"
Write `feed_to_parquet(xml_text, out_dir)` for an XML document whose root contains `<item>` elements in the namespace `urn:example:feed`. Each item has attributes `id` and `lang`, and child elements `published` (ISO date `YYYY-MM-DD`), `title` and optionally `words` (integer). Build a DataFrame with columns `id`, `lang`, `published` (string), `month` (`"YYYY-MM"`), `title`, `words` (nullable integer `Int64`), keep only items with a non-empty title, and write it with `engine="fastparquet"` to `out_dir` **partitioned by `month`**. Return a dict with `n_items` (written), `months` (sorted list of month values) and `words_by_lang` (dict `lang → total words`, missing words count as 0, values as Python ints).

@@starter
import xml.etree.ElementTree as ET
import fastparquet  # imported so the browser runtime loads the Parquet engine
import pandas as pd

def feed_to_parquet(xml_text, out_dir):
    pass
@@check
import os, tempfile
import fastparquet
import pandas as pd
xml = """<feed xmlns="urn:example:feed">
<item id="1" lang="en"><published>2026-02-27</published><title>Evals 101</title><words>1200</words></item>
<item id="2" lang="fr"><published>2026-03-02</published><title>RAG en pratique</title></item>
<item id="3" lang="en"><published>2026-03-15</published><title>  </title><words>50</words></item>
<item id="4" lang="en"><published>2026-03-20</published><title>Agents</title><words>800</words></item>
</feed>"""
out = os.path.join(tempfile.mkdtemp(), "feed")
r = feed_to_parquet(xml, out)
assert r == {"n_items": 3, "months": ["2026-02", "2026-03"], "words_by_lang": {"en": 2000, "fr": 0}}, r
assert all(type(v) is int for v in r["words_by_lang"].values())
assert sorted(n for n in os.listdir(out) if n.startswith("month=")) == ["month=2026-02", "month=2026-03"]
back = pd.read_parquet(out, engine="fastparquet")
assert sorted(back["id"].tolist()) == ["1", "2", "4"]
print("✓ Challenge 3 passed")
