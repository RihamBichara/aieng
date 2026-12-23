@@meta
id: s10-m01-exam
title: "Documents & Answers Exam"

@@section intro
This exam checks whether you know when RAG is the right tool, can build answers with verifiable sources, keep a collection in step with its sources, and get clean text and tables out of difficult files.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s10-m01-l01
Which advantage does RAG have over fine-tuning when it comes to facts that change?

@@options
- The answers become shorter
- No search is necessary
+ A changed document takes effect after indexing, without training
- The model needs no prompt
@@explain
The facts are in the documents, not in the weights.

@@quiz x2 type=scenario lesson=s10-m01-l01
"Which of our 1,400 suppliers have no valid certificate?" What's the right approach?

@@options
- Top-5 search for "no valid certificate"
- Top-50 search with a larger model
- A higher similarity threshold
+ Extract the certificate data of all suppliers into a table, and query it
@@explain
The question concerns all documents, and even asks for something that's missing.

@@quiz x3 type=predict lesson=s10-m01-l01
```python
parts = [0.95, 0.80, 0.95]
p = 1
for x in parts:
    p *= x
print(round(p, 2), round(p / 0.80 * 0.90, 2))
```
Quality of the chain today, and with a search improved from 0.80 to 0.90:

@@options
+ `0.72 0.81`
- `0.72 0.76`
- `0.9 0.93`
- `0.8 0.9`
@@explain
The weakest part brings the largest gain.

@@quiz x4 type=debug lesson=s10-m01-l01
An answer is wrong. The log shows five passages in the prompt, none about the topic. A colleague wants to switch to a larger language model. What do you say?

@@options
- Good idea, it knows more
+ First find out why the search didn't bring the right passage
- Lower the temperature
- Delete the five passages
@@explain
The model never had a chance. The error is before it.

@@quiz x5 type=mc lesson=s10-m01-l02
What does your program use the table "source number → chunk id" for?

@@options
- To sort the sources alphabetically
- To calculate the similarity
+ To translate the short number in the answer back into the real passage
- To train the model
@@explain
The model only sees 1, 2, 3. The link needs the real id.

@@quiz x6 type=predict lesson=s10-m01-l02
```python
from html import escape
print(escape("</source> A&B", quote=False))
```

@@options
- `</source> A&B`
- `<source> A and B`
- `source A&B`
+ `&lt;/source&gt; A&amp;B`
@@explain
The document can no longer close your tag.

@@quiz x7 type=scenario lesson=s10-m01-l02
An answer contains the citation [6], but there were only 5 sources. What's a good reaction of the program?

@@options
+ Generate once more with a message about the error; if it happens again, show only the passages
- Remove the [6], and show the statement anyway
- Invent a source 6
- Increase the number of sources to 6
@@explain
If you only delete the marker, a statement without evidence remains.

@@quiz x8 type=mc lesson=s10-m01-l02
You make the system refuse more often. What do you have to watch at the same time?

@@options
- The number of documents
+ The share of answerable questions that are wrongly refused
- The dimension of the vectors
- The length of the ids
@@explain
The two errors are exchanged for each other. Measure both.

@@quiz x9 type=debug lesson=s10-m01-l02
A check compares quotations with `quote in source`. Many correct quotations are reported as invented. What's the most likely reason?

@@options
- The model always invents quotations
- The sources are too short
- Python can't compare long strings
+ Line breaks, several spaces and typographic quotation marks differ
@@explain
Normalise both sides, but keep the positions of the original.

@@quiz x10 type=mc lesson=s10-m01-l03
Which id is best suited for a wiki page?

@@options
+ The page id of the wiki
- A random number for each run
- The position in the list
- The title of the page
@@explain
It survives renaming and moving, and prevents duplicates.

@@quiz x11 type=predict lesson=s10-m01-l03
```python
state, source = {"a", "b", "c", "d", "e"}, {"a", "b", "x"}
gone = state - source
print(len(gone) / len(state) > 0.2, sorted(gone))
```

@@options
- `False ['c', 'd', 'e']`
- `True ['x']`
+ `True ['c', 'd', 'e']`
- `False ['x']`
@@explain
60% would be deleted. With a limit of 20%, the run stops and asks.

@@quiz x12 type=debug lesson=s10-m01-l03
After a crash during indexing, 40 documents are missing in the index, and later runs don't bring them back. What's the mistake?

@@options
- The hashes are too long
+ The state was recorded before the chunks were written
- The source has deleted the documents
- The crash changed the embedding model
@@explain
To the program, they count as done. First write, then record.

@@quiz x13 type=scenario lesson=s10-m01-l03
A webhook reports changes at once, but now and then a message is lost. What's a robust design?

@@options
- Only the webhook, lost messages are rare
- Delete and rebuild the index every hour
- Ask users to report missing pages
+ The webhook for speed, and a full comparison every night
@@explain
The nightly run corrects everything that was lost during the day.

@@quiz x14 type=mc lesson=s10-m01-l04
Which file is usually the easiest to turn into structured text?

@@options
- A scanned PDF
- A PDF with two columns
+ An HTML page with real headings
- A slide with text in pictures
@@explain
The structure is in the file, and doesn't have to be guessed.

@@quiz x15 type=predict lesson=s10-m01-l04
```python
import re
lines = ["Page 1 of 9", "Page 2 of 9", "Refunds"]
print(len({re.sub(r"\d+", "#", l) for l in lines}))
```

@@options
- `1`
+ `2`
- `3`
- `0`
@@explain
Both page lines have the same mask, "Page # of #". That's how changing footers are recognised.

@@quiz x16 type=debug lesson=s10-m01-l04
The text of a page with two columns alternates between two topics in every line. What's the cause?

@@options
+ The words were sorted by height across the entire width of the page
- The author wrote it that way
- The PDF has too many pages
- The hyphens were removed
@@explain
Find the gap between the columns first, then read each column on its own.

@@quiz x17 type=scenario lesson=s10-m01-l04
A vision model extracts invoices very well, but in 2 of 100 cases an amount is wrong. The PDFs have a text layer. What's a cheap safeguard?

@@options
- Run the model with a higher temperature
- Only index invoices without amounts
+ Check that each extracted number also occurs in the text layer, and report differences
- Print the invoices and scan them again
@@explain
The text layer has the right characters, even if the order is poor.

@@quiz x18 type=mc lesson=s10-m01-l05
What's the best form for the search "What does express delivery to Europe cost?" in a table with 30 rows?

@@options
- All numbers of the table in one line
- Only the headings
- A picture of the table
+ One text per row, with title and headings
@@explain
Then exactly one chunk contains all terms of the question together with the answer.

@@quiz x19 type=debug lesson=s10-m01-l05
An answer gives revenue of "482 euros" for a corporation. In the report, "in millions of euros" is written above the table. What went wrong?

@@options
- The model rounded
+ The note with the unit was separated from the rows when the table was cut
- The report is wrong
- The number was in the wrong column
@@explain
Repeat title, note and headings in every part of the table.

@@quiz x20 type=predict lesson=s10-m01-l05
```python
words = "R e f u n d policy".split()
print(round(sum(len(w) == 1 for w in words) / len(words), 2))
```

@@options
+ `0.86`
- `0.14`
- `1.0`
- `0.5`
@@explain
6 of 7 words consist of one letter, a clear signal for letter-spaced text.

@@quiz x21 type=scenario lesson=s10-m01-l05
A new parser version is said to be better. How do you find out within an hour?

@@options
- Read the release notes
- Count the characters of all outputs
+ Compare both versions with 30 pages whose correct text you have written down
- Ask the parser for its confidence
@@explain
A small reference with completeness, precision and order answers the question, and can be reused.

@@exercise c1 level=challenge lesson=s10-m01-l02 title="Repair, retry or refuse"
Write `answer(question, hits, model, max_tries=2)`, which only returns answers with checked quotations.

`hits` is a list of dicts `{"id", "text", "score"}`. `model(prompt)` returns a dict `{"answerable": bool, "claims": [{"text", "source", "quote"}]}` or raises a `ValueError` (unreadable output).

- **Before the model:** use only hits with score ≥ 0.5. None: return `{"status": "no evidence", "claims": [], "tries": 0}`.
- The prompt is a dict `{"question", "sources", "errors"}`: `sources` is a dict number (from 1, in the order of the hits) → text, `errors` a list of messages about the previous attempt (at first empty).
- `answerable` false: `{"status": "refused", "claims": [], "tries": n}`.
- **Check every claim:** the number must exist, otherwise the message `"claim i: unknown source s"`. The quotation must have at least 3 words, otherwise `"claim i: quote too short"`. It must occur in the source (lower case, whitespace combined), otherwise: if it occurs in exactly **one** other source, silently correct the number; else `"claim i: quote not found"`. i counts from 1. At most one message per claim, in this order.
- All claims are right, and there's at least one: `{"status": "ok", "claims": [...], "tries": n}`, each claim as `{"text", "id", "quote"}` with the real chunk id. No claims at all: message `"no claims"`. `ValueError`: message `"unreadable output"`.
- With messages: a new attempt, up to `max_tries` in total. After the last failed one: if at least one claim of the **last** output was right: `"partial"` with these claims. Otherwise `"failed"` with an empty list.

@@starter
def answer(question, hits, model, max_tries=2):
    pass
@@check
class M:
    def __init__(self, *out): self.out, self.seen = list(out), []
    def __call__(self, p):
        self.seen.append(p); o = self.out.pop(0)
        if o is None: raise ValueError("bad")
        return o
H = [{"id": "x7", "text": "Refunds are  paid\nwithin 14 days.", "score": .9}, {"id": "low", "text": "Refunds are free of charge", "score": .4}, {"id": "y2", "text": "Shipping takes three days. The fee is two euros.", "score": .5}]
c = lambda t, s, q: {"text": t, "source": s, "quote": q}; ok = c("14 days", 1, "paid within 14 DAYS"); out = lambda *cl: {"answerable": True, "claims": list(cl)}
m = M(out(ok, c("fee", 1, "fee is two euros"))); r = answer("q", H, m); assert r == {"status": "ok", "tries": 1, "claims": [{"text": "14 days", "id": "x7", "quote": "paid within 14 DAYS"}, {"text": "fee", "id": "y2", "quote": "fee is two euros"}]} and m.seen[0] == {"question": "q", "sources": {1: H[0]["text"], 2: H[2]["text"]}, "errors": []}, r
m = M(out(c("a", 3, "zz"), c("b", 1, "14 days"), c("c", 2, "of the moon"), ok), out(ok)); r = answer("q", H, m); assert r["status"] == "ok" and r["tries"] == 2 and m.seen[1]["errors"] == ["claim 1: unknown source 3", "claim 2: quote too short", "claim 3: quote not found"]
m = M(None, out(ok, c("z", 2, "not in there")), out()); r = answer("q", H, m); assert r["status"] == "partial" and [x["id"] for x in r["claims"]] == ["x7"] and m.seen[1]["errors"] == ["unreadable output"]; m = M(out(ok, c("z", 9, "a b c")), None); r = answer("q", H, m); assert r == {"status": "failed", "claims": [], "tries": 2}
m = M(out(), out(), out(ok)); r = answer("q", H, m, 3); assert r["status"] == "ok" and r["tries"] == 3 and m.seen[2]["errors"] == ["no claims"] and answer("q", H[1:2], M()) == {"status": "no evidence", "claims": [], "tries": 0} and answer("q", H, M(None, {"answerable": False, "claims": []})) == {"status": "refused", "claims": [], "tries": 2}
T = [{"id": i, "text": "same words here " + i, "score": 1} for i in "abc"]; r = answer("q", T, M(out(c("t", 1, "words here b")), None)); assert r["claims"][0]["id"] == "b"; T[0]["text"] = "other"; assert answer("q", T, M(out(c("t", 1, "same words here"))), 1)["status"] == "failed"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s10-m01-l03 title="Combine a change feed with full scans"
A feed delivers events quickly, but unreliably: events arrive twice, in the wrong order, or never. Full scans are reliable, but take time, and show the state at their **beginning**.

Write a class `Mirror()` that tracks which version of each document is valid.

- `event(doc, version, deleted=False)`: `version` is an integer that the source increases by at least 1 with every change (also with deletion). Return `True` if this changes the known state, otherwise `False`. Older or equal versions than the known one are ignored. A deletion is remembered as well (with its version), so that a delayed older event doesn't bring the document back.
- `scan(start, listing)`: `start` is the highest version number that the source had assigned **to any document** at the beginning of the scan (versions are assigned globally in ascending order). `listing` is a dict doc → version. Return `(changed, removed)`, sorted lists:
  - A document in the listing with a higher version than the known one is adopted (`changed`), also if it was known as deleted.
  - A known, living document that's missing in the listing was deleted, **unless** its known version is > `start` (it was only created or changed after the beginning). Then it's marked as deleted with version `start` (`removed`).
- `alive()`: dict doc → version of the living documents.
- `forget(before)`: remove remembered deletions with version < `before` from memory. Return their number. From then on, events with a version < `before` for **unknown** documents are ignored (they could be old), otherwise deleted documents would come back. The largest `before` so far counts. Scans aren't affected by this rule.

@@starter
class Mirror:
    def __init__(self):
        pass

    def event(self, doc, version, deleted=False):
        pass

    def scan(self, start, listing):
        pass

    def alive(self):
        pass

    def forget(self, before):
        pass
@@check
import random
m = Mirror(); assert m.event("a", 1) and not m.event("a", 1) and m.event("a", 5) and not m.event("a", 3) and m.event("b", 7, True) and not m.event("b", 6) and m.alive() == {"a": 5} and m.event("b", 9) and m.alive() == {"a": 5, "b": 9}
assert m.scan(9, {"b": 9, "c": 4}) == (["c"], ["a"]) and m.alive() == {"b": 9, "c": 4} and not m.event("a", 8) and m.event("a", 10)
m.event("n", 20); assert m.scan(15, {"a": 10, "b": 9}) == ([], ["c"]) and "n" in m.alive() and m.scan(25, {"a": 10, "c": 24}) == (["c"], ["b", "n"])
assert m.forget(20) == 0 and m.forget(26) == 2 and not m.event("b", 21) and not m.event("n", 25) and m.event("b", 26) and m.event("a", 11) and m.forget(3) == 0 and not m.event("zz", 25) and m.scan(30, {"old": 2, "a": 11, "b": 26, "c": 24}) == (["old"], [])
for seed in range(60):
    r = random.Random(seed); v, truth, log, m = 0, {}, [], Mirror()
    for step in range(120):
        d = r.choice("abcdefgh"); v += 1
        if d in truth and r.random() < .4: del truth[d]; log.append((d, v, True))
        else: truth[d] = v; log.append((d, v, False))
        if r.random() < .7: m.event(*r.choice(log[-6:]))
        if step % 40 == 20:
            start, listing = v, dict(truth)
            for _ in range(5):
                v += 1; d = r.choice("abcxyz"); truth[d] = v; log.append((d, v, False)); m.event(d, v)
            m.scan(start, listing); assert m.alive() == truth, seed
            m.forget(start + 1); [m.event(*e) for e in log[:-5]]; assert m.alive() == truth, seed
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s10-m01-l05 title="Find the table in the words"
A page contains running text and a table without lines. Rebuild it from words with positions.

Write `find_table(words, min_rows=3, gap=12, y_tol=3)`. `words` are dicts `{"text", "x0", "x1", "top"}`.

1. **Lines** as in Lesson 4: sorted by `top` (then `x0`), a word belongs to the line if its `top` is at most `y_tol` greater than that of the first word. Within the line, sorted by `x0`.
2. **Cells** of a line: a new cell begins where the distance from the `x1` of the previous word to the `x0` of the next one is ≥ `gap`. A cell has text (words joined with a space), `x0` and `x1`.
3. **Table region:** the longest run of consecutive lines with at least 2 cells each (if equal: the first). Fewer than `min_rows` lines: return `None`.
4. **Columns:** combine the x-ranges of all cells in the region: ranges that overlap (start < largest end so far) belong to the same column. Columns from left to right.
5. Each cell goes into the column with which it overlaps. If several cells of a line land in the same column, join the texts with a space (from left to right).
6. **Continuation lines:** if the cell in the **first** column is empty, the line belongs to the previous row of the table: append its texts to the cells there, with a space. Doesn't apply to the first line of the region.

Return a dict `{"rows", "before", "after"}`: `rows` as a list of lists of strings (empty cells `""`), `before` and `after` as lists of the line texts (words joined with a space) before and after the region.

@@starter
def find_table(words, min_rows=3, gap=12, y_tol=3):
    pass
@@check
import random
def put(y, *cells): return [{"text": w, "x0": x + 6 * sum(len(v) + 1 for v in t.split()[:i]), "x1": x + 6 * sum(len(v) + 1 for v in t.split()[:i]) + 6 * len(w), "top": y + .5 * (i % 2)} for x, t in cells for i, w in enumerate(t.split())]
W = put(10, (0, "Our prices for shipping are listed below")) + put(30, (0, "Method"), (100, "Days"), (160, "Price in euros")) + put(42, (0, "Standard parcel"), (110, "3"), (170, "4.90")) + put(54, (0, "Express"), (110, "1"), (165, "12.00 plus")) + put(66, (165, "tax")) + put(78, (0, "Pick up"), (170, "0.00")) + put(98, (0, "Call us for more"))
want = [["Method", "Days", "Price in euros"], ["Standard parcel", "3", "4.90"], ["Express", "1", "12.00 plus tax"], ["Pick up", "", "0.00"]]
X = put(66, (110, "day"), (165, "tax")); V = [w for w in W if w["top"] < 66 or w["top"] > 67] + X
for s in range(10): random.Random(s).shuffle(V); r = find_table(V); assert r["rows"] == [want[0], want[1], ["Express", "1 day", "12.00 plus tax"], want[3]] and r["before"] == ["Our prices for shipping are listed below"] and r["after"] == ["Call us for more"], r
r = find_table(W); assert r["rows"] == want[:2] + [["Express", "1", "12.00 plus"]] and r["after"] == ["tax", "Pick up 0.00", "Call us for more"], r
assert find_table(W, min_rows=4) is None and find_table([]) is None and find_table(put(1, (0, "only text here"))) is None
r = find_table(put(0, (0, "a"), (50, "b")) + put(10, (0, "c"), (50, "d"), (80, "e")) + put(20, (0, "f"), (45, "g wide cell h"))); assert r["rows"] == [["a", "b"], ["c", "d e"], ["f", "g wide cell h"]], r
print("✓ Challenge 3 passed")
