@@meta
id: s03-m05-exam
title: "SQL & PostgreSQL Exam"

@@section intro
This exam checks whether you can design relational schemas, write correct and efficient SQL (filters, aggregates, joins, CTEs, window functions), read query plans, keep data consistent with constraints and transactions, and choose and use PostgreSQL features for AI workloads.

- **Part A:** 22 questions across all 8 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically (SQLite in your browser).

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=s03-m05-l01
Orders and products have a many-to-many relationship. How is it modelled?

@@options
- A comma-separated list of product IDs in orders
+ A junction table (order_items) with foreign keys to both, one row per order × product
- A foreign key from products to orders
- Duplicate the products table per order
@@explain
Junction tables also hold facts about the pair (quantity, unit price).

@@quiz x2 type=mc lesson=s03-m05-l01
A wide table stores each customer's email on every order row. Which anomaly does this invite?

@@options
+ Update anomaly: changing the email requires updating many rows, and missing one leaves inconsistent data
- None
- Faster queries only
- A syntax error
@@explain
Normalisation stores each fact once.

@@quiz x3 type=predict lesson=s03-m05-l01
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.execute("CREATE TABLE p (id INTEGER PRIMARY KEY)")
con.execute("CREATE TABLE c (id INTEGER PRIMARY KEY, p_id INTEGER REFERENCES p(id))")
try:
    con.execute("INSERT INTO c VALUES (1, 7)"); print("inserted")
except sqlite3.IntegrityError:
    print("rejected")
```

@@options
+ `rejected`
- `inserted`
- `OperationalError`
- Nothing is printed
@@explain
With the pragma on, the foreign key to a missing parent is enforced.

@@quiz x4 type=mc lesson=s03-m05-l02
Which query counts orders with a NULL coupon correctly?

@@options
- `WHERE coupon = NULL`
+ `WHERE coupon IS NULL`
- `WHERE coupon != ''`
- `WHERE NOT coupon`
@@explain
Comparisons with NULL are unknown; use IS NULL.

@@quiz x5 type=predict lesson=s03-m05-l02
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("CREATE TABLE t (g TEXT, ok INT); INSERT INTO t VALUES ('a', 1), ('a', 0), ('a', 1), ('b', 0);")
print(con.execute("SELECT g, SUM(ok) / COUNT(*), SUM(ok) * 1.0 / COUNT(*) FROM t GROUP BY g HAVING COUNT(*) > 1").fetchall())
```

@@options
+ `[('a', 0, 0.6666666666666666)]`
- `[('a', 0.67, 0.67)]`
- `[('a', 0, 0.6666666666666666), ('b', 0, 0.0)]`
- `[('a', 1, 0.6666666666666666)]`
@@explain
Integer division gives 0; HAVING drops group b (one row).

@@quiz x6 type=mc lesson=s03-m05-l02
What's wrong with `WHERE ts BETWEEN '2026-03-01' AND '2026-03-31'` on a text timestamp column?

@@options
- Nothing
+ It excludes everything after midnight on March 31 (e.g. '2026-03-31 14:00' > '2026-03-31'); use a half-open range
- BETWEEN doesn't work on text
- It includes April
@@explain
`ts >= '2026-03-01' AND ts < '2026-04-01'`.

@@quiz x7 type=mc lesson=s03-m05-l03
Revenue per customer is inflated after joining orders and support tickets. Why?

@@options
- LEFT JOIN removes rows
+ Fan-out: each order is repeated once per ticket of the same customer; aggregate each table first
- SUM is broken
- Customers have NULL IDs
@@explain
Many × many rows multiply.

@@quiz x8 type=predict lesson=s03-m05-l03
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE c (id INT); CREATE TABLE o (cid INT, y INT);
INSERT INTO c VALUES (1), (2); INSERT INTO o VALUES (1, 2025), (1, 2026);
""")
a = con.execute("SELECT COUNT(*) FROM c LEFT JOIN o ON o.cid = c.id AND o.y = 2026").fetchone()[0]
b = con.execute("SELECT COUNT(*) FROM c LEFT JOIN o ON o.cid = c.id WHERE o.y = 2026").fetchone()[0]
print(a, b)
```

@@options
+ `2 1`
- `2 2`
- `1 1`
- `3 1`
@@explain
The filter in ON keeps customer 2 with NULLs; in WHERE it removes it.

@@quiz x9 type=mc lesson=s03-m05-l03
Which anti-join is safe when the subquery column may contain NULLs?

@@options
- `WHERE id NOT IN (SELECT customer_id FROM orders)`
+ `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`
- `WHERE id != ALL (SELECT customer_id FROM orders)`
- `WHERE id <> (SELECT customer_id FROM orders)`
@@explain
NOT IN with a NULL in the list is never true.

@@quiz x10 type=mc lesson=s03-m05-l04
What does a CTE (`WITH step AS (...)`) mainly give you?

@@options
- Permanent storage
+ Named, readable steps that can be tested one at a time
- Automatic indexes
- Faster writes
@@explain
CTEs are about structure and clarity.

@@quiz x11 type=predict lesson=s03-m05-l04
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
sql = "WITH RECURSIVE d(x) AS (SELECT '2026-02-27' UNION ALL SELECT date(x, '+1 day') FROM d WHERE x < '2026-03-01') SELECT COUNT(*) FROM d"
print(con.execute(sql).fetchone()[0])
```

@@options
+ `3`
- `2`
- `4`
- `5`
@@explain
Feb 27, Feb 28 (2026 is not a leap year), Mar 1.

@@quiz x12 type=scenario lesson=s03-m05-l04
A daily active users chart has gaps where no events happened. What's the SQL fix?

@@options
- ORDER BY day
+ Generate a date series and LEFT JOIN the daily counts, with COALESCE(count, 0)
- HAVING COUNT(*) >= 0
- DISTINCT day
@@explain
GROUP BY only returns days that have rows.

@@quiz x13 type=predict lesson=s03-m05-l05
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("CREATE TABLE t (g TEXT, v INT); INSERT INTO t VALUES ('a', 3), ('a', 1), ('a', 2), ('b', 5);")
print(con.execute("""SELECT g, v, SUM(v) OVER (PARTITION BY g ORDER BY v ROWS UNBOUNDED PRECEDING)
                     FROM t ORDER BY g, v""").fetchall())
```

@@options
+ `[('a', 1, 1), ('a', 2, 3), ('a', 3, 6), ('b', 5, 5)]`
- `[('a', 1, 6), ('a', 2, 6), ('a', 3, 6), ('b', 5, 5)]`
- `[('a', 1, 1), ('a', 2, 3), ('a', 3, 6), ('b', 5, 11)]`
- `[('a', 3, 3), ('a', 1, 4), ('a', 2, 6), ('b', 5, 5)]`
@@explain
A running total per partition, in ORDER BY v order.

@@quiz x14 type=mc lesson=s03-m05-l05
How do you keep only the latest row per `doc_id` in SQL?

@@options
- `GROUP BY doc_id` with `SELECT *`
+ `ROW_NUMBER() OVER (PARTITION BY doc_id ORDER BY updated_at DESC, version DESC)` in a CTE, then `WHERE rn = 1`
- `DISTINCT doc_id`
- `ORDER BY updated_at LIMIT 1`
@@explain
The tie-breaker makes the result deterministic.

@@quiz x15 type=mc lesson=s03-m05-l05
Which function returns 1, 2, 2, 3 for scores 90, 80, 80, 70 (descending)?

@@options
- ROW_NUMBER
- RANK
+ DENSE_RANK
- NTILE(3)
@@explain
RANK would give 1, 2, 2, 4.

@@quiz x16 type=mc lesson=s03-m05-l06
An index exists on `(tenant_id, created_at)`. Which query benefits most?

@@options
+ `WHERE tenant_id = ? AND created_at >= ? ORDER BY created_at`
- `WHERE created_at >= ?`
- `WHERE lower(tenant_id) = ?`
- `WHERE content LIKE '%refund%'`
@@explain
Equality on the leftmost column, range and sort on the next.

@@quiz x17 type=mc lesson=s03-m05-l06
`EXPLAIN QUERY PLAN` shows `SCAN events` for `WHERE date(ts) = '2026-03-01'` although `ts` is indexed. Why?

@@options
- The index is corrupt
+ The function on the column prevents the index lookup; use a range on ts or an expression index
- SQLite never uses indexes on text
- The table is too small
@@explain
Rewrite as `ts >= '2026-03-01' AND ts < '2026-03-02'`.

@@quiz x18 type=scenario lesson=s03-m05-l06
A write-heavy log table (50k inserts/s) has 12 indexes, most unused. What's the impact and fix?

@@options
- No impact; indexes only help
+ Every insert updates all 12 indexes, slowing writes and using space; drop the unused ones and keep those real queries need
- Add more indexes to speed up inserts
- Switch to INSERT OR REPLACE
@@explain
Indexes are paid for on every write.

@@quiz x19 type=predict lesson=s03-m05-l07
```python norun
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (id INTEGER PRIMARY KEY, n INT)")
for _ in range(3):
    con.execute("INSERT INTO t VALUES (1, 1) ON CONFLICT (id) DO UPDATE SET n = n + 1")
print(con.execute("SELECT * FROM t").fetchall())
```

@@options
+ `[(1, 3)]`
- `[(1, 1)]`
- `[(1, 1), (1, 1), (1, 1)]`
- `IntegrityError`
@@explain
The first call inserts; the next two update the existing row.

@@quiz x20 type=mc lesson=s03-m05-l07
Why load a batch of 50,000 rows inside one transaction?

@@options
- It skips constraints
+ It's much faster (one commit) and atomic: an error rolls back the whole batch, so reruns are clean
- It locks other databases
- It compresses the data
@@explain
Combine with upserts for idempotent pipelines.

@@quiz x21 type=mc lesson=s03-m05-l08
Which PostgreSQL feature lets a RAG query filter by tenant and rank by embedding similarity in one statement?

@@options
- Materialised views
+ The pgvector extension (vector column, `<=>` distance, HNSW index) combined with ordinary WHERE clauses
- COPY
- Sequences
@@explain
Vectors and metadata live in the same table.

@@quiz x22 type=mc lesson=s03-m05-l08
How should a Python service pass user input into a PostgreSQL query with psycopg?

@@options
- f-strings, after removing quotes
+ Placeholders (`%s`) with a separate parameters tuple
- String concatenation with escaping by hand
- Store the input in an environment variable
@@explain
Parameterised queries prevent SQL injection.

@@exercise c1 level=challenge lesson=s03-m05-l03 title="Customer health report without fan-out"
Tables: `customers(customer_id, name, plan)`, `orders(order_id, customer_id, amount, status, ts)`, `tickets(ticket_id, customer_id, priority, ts)`. Write `health_report(con, since)` returning a list of tuples `(customer_id, name, revenue, n_orders, n_tickets, n_high, last_activity)` for **every** customer, sorted by revenue descending, then customer_id, where (all counting only rows with `ts >= since`):

- `revenue`: sum of `amount` of orders with status `'paid'` (0.0 if none)
- `n_orders`: number of orders with any status except `'cancelled'` (NULL status counts)
- `n_tickets`, `n_high`: number of tickets, and of tickets with priority `'high'`
- `last_activity`: the latest `ts` among the orders counted in `n_orders` and the tickets counted in `n_tickets`, or `None` if there are none

Use one SQL query (CTEs allowed) that aggregates each child table before joining.

@@starter
import sqlite3

def health_report(con, since):
    pass
@@check
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT, plan TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, amount REAL, status TEXT, ts TEXT);
CREATE TABLE tickets (ticket_id INTEGER PRIMARY KEY, customer_id INTEGER, priority TEXT, ts TEXT);
INSERT INTO customers VALUES (1, 'Ada', 'pro'), (2, 'Bob', 'free'), (3, 'Cleo', 'pro'), (4, 'Dan', 'free');
INSERT INTO orders VALUES (1, 1, 100, 'paid', '2026-03-02'), (2, 1, 50, 'paid', '2026-03-05'), (3, 1, 70, 'cancelled', '2026-03-06'),
  (4, 1, 30, NULL, '2026-03-07'), (5, 2, 500, 'paid', '2026-01-01'), (6, 3, 20, 'refunded', '2026-03-03'), (7, 2, 10, 'paid', '2026-03-10');
INSERT INTO tickets VALUES (1, 1, 'high', '2026-03-08'), (2, 1, 'low', '2026-03-01'), (3, 1, 'high', '2026-02-01'),
  (4, 3, 'high', '2026-03-04'), (5, 4, 'low', '2026-02-20');
""")
r = health_report(con, "2026-03-01")
assert r == [
    (1, "Ada", 150.0, 3, 2, 1, "2026-03-08"),
    (2, "Bob", 10.0, 1, 0, 0, "2026-03-10"),
    (3, "Cleo", 0.0, 1, 1, 1, "2026-03-04"),
    (4, "Dan", 0.0, 0, 0, 0, None),
], r
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s03-m05-l05 title="Longest activity streaks"
Table `activity(user_id, day)` with `day` as `'YYYY-MM-DD'` (duplicates possible). A **streak** is a run of consecutive calendar days with activity. Write `streaks(con)` returning a list of `(user_id, longest, current_start, current_len)` per user sorted by user_id, where `longest` is the length of the user's longest streak and `current_start`/`current_len` describe the user's **most recent** streak (the one containing their last active day). Use window functions (gaps and islands: day number minus `ROW_NUMBER()` is constant within a streak).

@@starter
import sqlite3

def streaks(con):
    pass
@@check
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE activity (user_id INTEGER, day TEXT)")
con.executemany("INSERT INTO activity VALUES (?, ?)", [
    (1, "2026-02-26"), (1, "2026-02-27"), (1, "2026-02-28"), (1, "2026-03-01"), (1, "2026-03-01"),
    (1, "2026-03-05"), (1, "2026-03-06"),
    (2, "2026-03-10"),
    (3, "2026-03-01"), (3, "2026-03-02"), (3, "2026-03-04"), (3, "2026-03-05"), (3, "2026-03-06"),
])
assert streaks(con) == [
    (1, 4, "2026-03-05", 2),
    (2, 1, "2026-03-10", 1),
    (3, 3, "2026-03-04", 3),
], "Feb 28 → Mar 1 is consecutive in 2026"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s03-m05-l07 title="Idempotent loader with row-level rejects"
Table `products(sku TEXT PRIMARY KEY, name TEXT NOT NULL, price REAL NOT NULL CHECK (price >= 0), updated_at TEXT NOT NULL)` exists. Write `load(con, rows)` for a list of dicts (`sku`, `name`, `price`, `updated_at`) that, in **one** transaction:

- upserts each row (insert new SKUs; update existing ones only when the incoming `updated_at` is newer)
- uses a **savepoint per row** so that a row violating a constraint (e.g. negative price, missing name) is rolled back on its own and recorded, while the other rows are kept
- returns a dict `{"inserted": n, "updated": n, "unchanged": n, "rejected": [(index, error_message), ...]}` where index is the row's position in `rows`

If anything other than an `sqlite3.IntegrityError` happens, the whole batch must be rolled back and the exception re-raised. Use a connection opened with `isolation_level=None` (the check does), so you control `BEGIN`/`COMMIT` yourself.

@@starter
import sqlite3

def load(con, rows):
    pass
@@check
import sqlite3
con = sqlite3.connect(":memory:", isolation_level=None)
con.execute("CREATE TABLE products (sku TEXT PRIMARY KEY, name TEXT NOT NULL, price REAL NOT NULL CHECK (price >= 0), updated_at TEXT NOT NULL)")
con.execute("INSERT INTO products VALUES ('A', 'Mouse', 20, '2026-03-01')")
rows = [
    {"sku": "A", "name": "Mouse", "price": 18, "updated_at": "2026-03-05"},
    {"sku": "B", "name": "Pad", "price": -3, "updated_at": "2026-03-05"},
    {"sku": "C", "name": None, "price": 9, "updated_at": "2026-03-05"},
    {"sku": "D", "name": "Cable", "price": 5, "updated_at": "2026-03-05"},
    {"sku": "A", "name": "Mouse (stale)", "price": 99, "updated_at": "2026-02-01"},
]
r = load(con, rows)
assert r["inserted"] == 1 and r["updated"] == 1 and r["unchanged"] == 1
assert [i for i, _ in r["rejected"]] == [1, 2] and "CHECK" in r["rejected"][0][1] and "NOT NULL" in r["rejected"][1][1]
assert con.execute("SELECT sku, name, price FROM products ORDER BY sku").fetchall() == [("A", "Mouse", 18.0), ("D", "Cable", 5.0)]
assert not con.in_transaction
r2 = load(con, rows)
assert r2["inserted"] == 0 and r2["updated"] == 0 and r2["unchanged"] == 3, "a rerun changes nothing"
try:
    load(con, [{"sku": "E", "name": "X", "price": 1, "updated_at": "2026-03-09"}, {"sku": "F"}])
    raise AssertionError("a missing key must raise")
except KeyError:
    pass
assert con.execute("SELECT COUNT(*) FROM products WHERE sku = 'E'").fetchone()[0] == 0, "the whole batch is rolled back"
assert not con.in_transaction
print("✓ Challenge 3 passed")
