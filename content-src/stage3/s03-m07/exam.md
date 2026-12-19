@@meta
id: s03-m07-exam
title: "Data Pipelines, Scraping and Dataset Preparation Exam"

@@section intro
This exam checks whether you can design reliable pipelines, collect web data responsibly, validate records and datasets, split without leakage, and prepare, document and version datasets for AI work.

- **Part A:** 22 questions across all 9 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 2 hours.

@@quiz x1 type=mc lesson=s03-m07-l01
A nightly job appends the day's cleaned records to a table. It crashed halfway yesterday and was rerun. What's wrong with the design, and what's the fix?

@@options
- Nothing, reruns are always safe
+ Appending isn't idempotent: the rerun duplicated the first half. Overwrite the day's partition (or upsert by key) instead
- The job should run twice a day
- The table needs more indexes
@@explain
Idempotent writes make retries safe.

@@quiz x2 type=mc lesson=s03-m07-l01
Why is `os.replace(tmp_path, final_path)` used at the end of a write?

@@options
- It compresses the file
+ The rename is atomic on the same filesystem: readers see either the old or the new file, never a half-written one
- It deletes old versions
- It's faster than write()
@@explain
Write to a temp file in the same folder, then rename.

@@quiz x3 type=scenario lesson=s03-m07-l01
An incremental load uses `updated_at > watermark`. Some source rows arrive late with timestamps slightly older than the watermark. How do you avoid missing them?

@@options
- Reload everything every time
+ Re-read a small overlap window before the watermark and upsert by key, so re-read rows are harmless
- Move the watermark forward before loading
- Ignore late rows
@@explain
Overlap plus idempotent upserts handle late data.

@@quiz x4 type=predict lesson=s03-m07-l02
```python norun
def numbers():
    for i in range(3):
        print("make", i, end="; ")
        yield i
def double(xs):
    for x in xs:
        yield x * 2
it = double(numbers())
print("start", end="; ")
print(next(it), end="; ")
print(next(it))
```

@@options
+ `start; make 0; 0; make 1; 2`
- `make 0; make 1; make 2; start; 0; 2`
- `start; 0; 2`
- `start; make 0; make 1; 0; 2`
@@explain
Chained generators pull one item at a time through the whole chain.

@@quiz x5 type=mc lesson=s03-m07-l02
Which errors should a pipeline retry automatically?

@@options
- All exceptions
+ Transient ones such as timeouts, connection resets, HTTP 429 and 503, with exponential backoff and a maximum number of attempts
- Only ValueError
- HTTP 400 and 404
@@explain
Permanent errors won't succeed on retry.

@@quiz x6 type=mc lesson=s03-m07-l02
An embedding cache is keyed by `sha256(text)`. After switching to a new embedding model, search quality collapses. Why?

@@options
- SHA-256 collisions
+ The cache key doesn't include the model name, so old-model vectors are returned for unchanged texts
- The new model is worse
- Caches can't store vectors
@@explain
Key by every input that affects the output.

@@quiz x7 type=predict lesson=s03-m07-l03
```python norun
from bs4 import BeautifulSoup
s = BeautifulSoup('<ul><li><a href="/a">A</a></li><li><a>B</a></li></ul>', "html.parser")
print([a.get("href") for a in s.select("li a")], len(s.select("a[href]")))
```

@@options
+ `['/a', None] 1`
- `['/a'] 1`
- `['/a', None] 2`
- An error for the missing href
@@explain
`get` returns None for a missing attribute; `a[href]` only matches elements that have the attribute.

@@quiz x8 type=mc lesson=s03-m07-l03
Which selector is most likely to survive a site redesign?

@@options
- `div:nth-of-type(14) > span:nth-of-type(2)`
- `.css-8k2jx1`
+ `[itemprop="price"]` or data from the page's JSON-LD
- `body > div > div > div > span`
@@explain
Semantic and structured markers are stable.

@@quiz x9 type=mc lesson=s03-m07-l03
Why convert headings to markers like `## Installation` when extracting pages for RAG?

@@options
- Markdown is required by vector databases
+ Chunking can split on sections and attach the section title as metadata, improving retrieval
- It makes the text shorter
- Headings are otherwise lost by BeautifulSoup
@@explain
Structure helps chunking and retrieval.

@@quiz x10 type=predict lesson=s03-m07-l04
```python norun
from urllib import robotparser
rp = robotparser.RobotFileParser()
rp.parse(["User-agent: *", "Disallow: /private", "Crawl-delay: 4"])
print(rp.can_fetch("Bot", "https://x.com/private/a"), rp.can_fetch("Bot", "https://x.com/private-notes"), rp.crawl_delay("Bot"))
```

@@options
+ `False False 4`
- `False True 4`
- `True True None`
- `False True None`
@@explain
Rules are path prefixes: `/private` also matches `/private-notes`. Use `/private/` to block only the folder.

@@quiz x11 type=mc lesson=s03-m07-l04
Which practice is part of polite crawling?

@@options
- Rotating User-Agents to avoid detection
+ Identifying your bot with a contact in the User-Agent, rate-limiting per host and honouring robots.txt
- Ignoring Retry-After headers
- Fetching every page twice to be sure
@@explain
Be identifiable, gentle and compliant.

@@quiz x12 type=scenario lesson=s03-m07-l04
You want product reviews from a retailer for a sentiment dataset. The retailer offers an API with review export under a licence. What do you do?

@@options
- Scrape the website anyway, since it's faster to write
+ Use the API under its licence terms, and still check personal-data rules before storing reviewer details
- Scrape and remove the retailer's name
- Buy a proxy service
@@explain
APIs first; privacy rules still apply.

@@quiz x13 type=predict lesson=s03-m07-l05
```python norun
from pydantic import BaseModel, Field, ValidationError
class M(BaseModel):
    qty: int = Field(ge=1)
for v in ["3", 0, "2.5"]:
    try:
        print(M(qty=v).qty, end=" ")
    except ValidationError as e:
        print(e.errors()[0]["type"], end=" ")
```

@@options
+ `3 greater_than_equal int_parsing`
- `3 0 2`
- `int_parsing greater_than_equal int_parsing`
- `3 greater_than_equal 2`
@@explain
"3" coerces; 0 violates ge=1; "2.5" isn't an integer string.

@@quiz x14 type=mc lesson=s03-m07-l05
Where do cross-field rules such as "check_out must be after check_in" belong in Pydantic?

@@options
- In a `Field(...)` constraint
+ In a `@model_validator(mode="after")`
- In `model_config`
- In the type hint
@@explain
Model validators see all validated fields.

@@quiz x15 type=mc lesson=s03-m07-l05
What should a batch loader do with records that fail validation?

@@options
- Stop the whole batch on the first failure, always
- Drop them silently
+ Keep them with their structured errors in a dead-letter store, count error types, and fail the batch above a threshold
- Coerce them to defaults
@@explain
Quarantine keeps evidence and lets good data flow.

@@quiz x16 type=mc lesson=s03-m07-l06
Which check needs dataset-level validation rather than per-record validation?

@@options
- `price` must be a number
- `email` must contain @
+ The share of missing `country` values must stay under 5%, and `order_id` must be unique across rows
- `status` must be one of three values
@@explain
Null shares and uniqueness are properties of the whole table.

@@quiz x17 type=mc lesson=s03-m07-l06
A producer renames `amount` to `amount_eur` in a dataset covered by a data contract at version 2.3.0. What should happen?

@@options
- Ship it as 2.3.1
+ It's a breaking change: publish 3.0.0 with notice and a migration period (or keep both columns for a while)
- Nothing; consumers will adapt
- Rename it back silently later
@@explain
Renames break consumers.

@@quiz x18 type=predict lesson=s03-m07-l06
```python norun
import pandas as pd
s = pd.Series(["a", "b", "a", None, None])
print(int(s.duplicated(keep=False).sum()), int((s.notna() & s.duplicated(keep=False)).sum()))
```

@@options
+ `4 2`
- `2 2`
- `4 4`
- `3 2`
@@explain
Missing values are duplicates of each other too; exclude them if they shouldn't count.

@@quiz x19 type=mc lesson=s03-m07-l07
A dataset grows weekly. Why assign splits by a salted hash of the user ID rather than re-running a random split?

@@options
- Hashes are more random
+ Each user keeps the same split forever and new users are distributed proportionally, so former training users never move into the test set
- It's required by scikit-learn
- It balances classes automatically
@@explain
Stable assignment prevents slow leakage.

@@quiz x20 type=scenario lesson=s03-m07-l07
A text classifier scores 0.97 on test but 0.80 on new data. You find that 18% of test texts have a near-duplicate in train. What do you change?

@@options
- Train longer
+ Cluster near-duplicates (normalised hash or MinHash) and split by cluster, then re-evaluate
- Remove the test set
- Use a bigger model
@@explain
Cross-split duplicates inflated the score.

@@quiz x21 type=mc lesson=s03-m07-l08
What does LSH add to MinHash for near-duplicate detection?

@@options
- Exact Jaccard values for all pairs
+ A way to find candidate pairs without comparing every pair, by bucketing signature bands
- Language detection
- PII masking
@@explain
Only documents sharing a band bucket are compared.

@@quiz x22 type=mc lesson=s03-m07-l09
Which artefact lets someone verify that the files they downloaded are exactly dataset version 2.1.0?

@@options
- The README's prose description
+ The manifest of file hashes (and the version ID derived from it)
- The changelog
- The licence
@@explain
Content hashes make versions verifiable.

@@exercise c1 level=challenge lesson=s03-m07-l03 title="Extract articles from a listing page"
Write `extract_articles(html, page_url)` for a blog listing page. Each article is an `article` element (ignore any inside `nav`, `aside` or `footer`). For each article return a dict:

- `title`: text of the first `h2` or `h3` inside it (stripped, inner whitespace collapsed to single spaces)
- `url`: the `href` of the first `a[href]` inside the heading, else the first `a[href]` in the article, resolved against `page_url`, fragment removed
- `date`: the `datetime` attribute of the first `time` element, or `None`
- `tags`: list of stripped texts of elements with class `tag`, in order, without duplicates (case-insensitive: keep the first spelling)
- `summary`: text of the first `p` (inner whitespace collapsed), or `""`

Skip articles that have no title or no link. Deduplicate by `url`, keeping the first. Return the list in page order.

@@starter
from urllib.parse import urljoin, urldefrag
from bs4 import BeautifulSoup

def extract_articles(html, page_url):
    pass
@@check
html = """
<nav><article><h2><a href="/nav-item">Nav item</a></h2></article></nav>
<main>
  <article><h2> <a href="/posts/rag-tips#top">RAG   tips</a> </h2><time datetime="2026-03-01">1 Mar</time>
    <span class="tag">RAG</span><span class="tag">rag</span><span class="tag"> Search </span><p>How to   chunk docs.</p></article>
  <article><h3>Evals</h3><a href="evals">read more</a><p>Measure it.</p></article>
  <article><h2>No link here</h2><p>Skipped.</p></article>
  <article><p>No title</p><a href="/x">x</a></article>
  <article><h2><a href="https://blog.ex.com/posts/rag-tips">RAG tips (again)</a></h2></article>
</main>
<aside><article><h2><a href="/ad">Ad</a></h2></article></aside>
"""
got = extract_articles(html, "https://blog.ex.com/posts/")
assert got == [
    {"title": "RAG tips", "url": "https://blog.ex.com/posts/rag-tips", "date": "2026-03-01", "tags": ["RAG", "Search"], "summary": "How to chunk docs."},
    {"title": "Evals", "url": "https://blog.ex.com/posts/evals", "date": None, "tags": [], "summary": "Measure it."},
], got
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m07-l07 title="Leak-free split assignment"
Write `assign_splits(records, test_pct=20, salt="v1")` where each record is a dict with `id` (string), `user` and `text`. Records belong to the same **group** if they share a user or have the same normalised text (lowercase, keep only letters, digits and spaces, collapse whitespace), transitively. Each group's key is its smallest `id`; the group goes to `"test"` if `int(sha256(f"{salt}:{key}").hexdigest(), 16) % 100 < test_pct`, otherwise `"train"`. Return a dict `id → split`.

@@starter
import hashlib
import re

def assign_splits(records, test_pct=20, salt="v1"):
    pass
@@check
import hashlib, re
recs = [
    {"id": "r05", "user": "ana", "text": "Reset my password"},
    {"id": "r02", "user": "bo", "text": "reset my PASSWORD!"},
    {"id": "r09", "user": "bo", "text": "Where is my order"},
    {"id": "r01", "user": "cy", "text": "Cancel subscription"},
    {"id": "r07", "user": "di", "text": "Hello there"},
    {"id": "r03", "user": "ed", "text": "hello   there"},
    {"id": "r04", "user": "fa", "text": "Unique question"},
]
out = assign_splits(recs, test_pct=50)
assert set(out) == {r["id"] for r in recs}
assert out["r05"] == out["r02"] == out["r09"], "ana-bo-bo chain is one group"
assert out["r07"] == out["r03"]
def h(k, salt="v1"):
    return "test" if int(hashlib.sha256(f"{salt}:{k}".encode()).hexdigest(), 16) % 100 < 50 else "train"
assert out["r05"] == h("r02") and out["r07"] == h("r03") and out["r01"] == h("r01") and out["r04"] == h("r04")
many = [{"id": f"x{i:04d}", "user": f"u{i % 300}", "text": f"text {i % 450}"} for i in range(1200)]
o2 = assign_splits(many)
norm = lambda t: " ".join(re.sub(r"[^a-z0-9 ]", " ", t.lower()).split())
users = {}
texts = {}
for r in many:
    users.setdefault(r["user"], set()).add(o2[r["id"]])
    texts.setdefault(norm(r["text"]), set()).add(o2[r["id"]])
assert all(len(v) == 1 for v in users.values()) and all(len(v) == 1 for v in texts.values())
assert assign_splits(list(reversed(recs)), test_pct=50) == out, "independent of record order"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m07-l09 title="Build a documented chat dataset"
Write `build_dataset(examples, system_prompt, min_chars=10, max_tokens=200)` where each example is a dict with `id`, `question` and `answer`. Process them in order:

1. strip both fields; reject with reason `"too_short"` if either has fewer than `min_chars` characters
2. mask PII in both fields: emails (`[\w.+-]+@[\w-]+\.[\w.-]+`) → `<EMAIL>`, then phone-like runs (`\+?\d[\d ()-]{7,}\d`) → `<PHONE>`; count masked items in total
3. reject as `"duplicate"` if the lowercased, whitespace-collapsed masked question was already kept
4. build `{"messages": [system, user, assistant]}` with roles `"system"`, `"user"`, `"assistant"`; reject as `"too_long"` if the total characters of the three contents divided by 4 (integer division) exceeds `max_tokens`
5. keep the rest

Return a dict with `lines` (list of JSON strings, `ensure_ascii=False`, one per kept example), `report` (`{"input": n, "kept": n, "too_short": n, "duplicate": n, "too_long": n, "pii_masked": n}`, PII counted only for examples that passed step 1), and `version_id`: the first 12 hex characters of the SHA-256 of `"\n".join(lines)` (UTF-8).

@@starter
import hashlib
import json
import re

def build_dataset(examples, system_prompt, min_chars=10, max_tokens=200):
    pass
@@check
import hashlib, json
ex = [
    {"id": 1, "question": "  How do I reset my password?  ", "answer": "Open Settings, then Security, then Reset."},
    {"id": 2, "question": "Hi", "answer": "Hello! How can I help you today?"},
    {"id": 3, "question": "Email me at ana@example.com please", "answer": "Sure, we will write to you shortly."},
    {"id": 4, "question": "how do I   RESET my password?", "answer": "Use the Reset button in Security settings."},
    {"id": 5, "question": "Call +33 6 12 34 56 78 about my refund", "answer": "An agent will call you. " * 40},
    {"id": 6, "question": "Where is order 1182? Mail bo@ex.org", "answer": "It ships tomorrow; tracking goes to bo@ex.org today."},
]
r = build_dataset(ex, "You are a support assistant.")
assert r["report"] == {"input": 6, "kept": 3, "too_short": 1, "duplicate": 1, "too_long": 1, "pii_masked": 4}, r["report"]
first = json.loads(r["lines"][0])
assert first == {"messages": [{"role": "system", "content": "You are a support assistant."},
                              {"role": "user", "content": "How do I reset my password?"},
                              {"role": "assistant", "content": "Open Settings, then Security, then Reset."}]}
assert json.loads(r["lines"][1])["messages"][1]["content"] == "Email me at <EMAIL> please"
assert json.loads(r["lines"][2])["messages"][2]["content"] == "It ships tomorrow; tracking goes to <EMAIL> today."
assert r["version_id"] == hashlib.sha256("\n".join(r["lines"]).encode("utf-8")).hexdigest()[:12]
assert build_dataset(ex, "You are a support assistant.")["version_id"] == r["version_id"]
print("✓ Challenge 3 passed")
