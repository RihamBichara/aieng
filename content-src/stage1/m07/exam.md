@@meta
id: m07-exam
title: "Module 7 Examination: Data Structures & Algorithms"

@@section intro
This exam checks whether you can reason about complexity, implement the core structures and algorithms, and choose the right tool for an engineering problem.

- **Part A:** 26 questions across all 15 lessons.
- **Part B:** 4 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 110 minutes.

@@quiz x1 type=mc lesson=m07-l01
What distinguishes an abstract data type from a data structure?

@@options
- Nothing; they're synonyms
+ An ADT specifies operations and behaviour (e.g. a queue); a data structure is a concrete implementation (e.g. a deque or ring buffer)
- ADTs are faster
- Data structures can't be implemented in Python
@@explain
The same ADT can have several implementations with different costs.

@@quiz x2 type=predict lesson=m07-l02
What's the time complexity?

```python
def f(items):
    out = []
    for x in items:
        if x not in out:
            out.append(x)
    return out
```

@@options
- O(n)
- O(n log n)
+ O(n²)
- O(1)
@@explain
`x not in out` scans a list inside a loop. Use a set for membership.

@@quiz x3 type=scenario lesson=m07-l02
Doubling the input size makes a job about 4× slower. What's the likely complexity, and what happens at 8× the size?

@@options
- O(n): 8× slower
+ O(n²): about 64× slower
- O(log n): barely slower
- O(2ⁿ): it never finishes
@@explain
Quadratic growth: (8)² = 64.

@@quiz x4 type=mc lesson=m07-l03
Why is appending to a Python list O(1) amortized?

@@options
- Lists are linked lists
+ The underlying array over-allocates and grows geometrically, so expensive resizes are rare enough to average out
- Appends never copy
- Python preallocates a million slots
@@explain
Occasional O(n) resizes, constant average cost.

@@quiz x5 type=mc lesson=m07-l04
Which operation is O(1) in a doubly linked list (with references to head, tail and the node) but O(n) in a dynamic array?

@@options
- Access the k-th element
+ Remove a given node from the middle
- Binary search
- Sort
@@explain
Rewiring prev/next is constant; arrays must shift elements.

@@quiz x6 type=predict lesson=m07-l05
What is printed?

```python
s = []
for ch in "abc":
    s.append(ch)
s.pop()
s.append("d")
print("".join(reversed(s)), s.pop())
```

@@options
- `cba c`
+ `dba d`
- `abd d`
- `dba a`
@@explain
After the operations, s = ['a', 'b', 'd']; reversed join = "dba"; pop returns "d".

@@quiz x7 type=debug lesson=m07-l06
A job worker uses `queue.pop(0)` on a list and slows down as the backlog grows. Fix?

@@options
- Sort the list first
+ Use `collections.deque` and `popleft()` (O(1))
- Use `queue.pop()`
- Use a set
@@explain
`pop(0)` shifts all remaining elements.

@@quiz x8 type=mc lesson=m07-l07
Why must dictionary keys be hashable and immutable?

@@options
- To save memory
+ The key's hash determines its bucket; if the key changed after insertion, it would be in the wrong bucket and lookups would fail
- Python forbids mutable objects in dicts entirely
- So keys can be sorted
@@explain
Mutable containers like lists can be values but not keys.

@@quiz x9 type=scenario lesson=m07-l07
An embedding cache keyed by `hash(text)` misses every time after the service restarts. Why, and what's the fix?

@@options
- The cache is too small
+ String hashes are randomised per process; use a stable digest like `hashlib.sha256(text.encode()).hexdigest()`
- Embeddings change every restart
- Use `id(text)`
@@explain
Built-in hash values aren't stable across runs.

@@quiz x10 type=predict lesson=m07-l08
Post-order traversal of `A(B(D, E), C)` produces:

@@options
- A B D E C
- D B E A C
+ D E B C A
- A B C D E
@@explain
Left subtree, right subtree, then the node.

@@quiz x11 type=mc lesson=m07-l08
Which traversal visits a tree level by level, and which structure does it use?

@@options
- In-order with a stack
+ Level-order (breadth-first) with a queue
- Pre-order with a heap
- Post-order with a set
@@explain
FIFO order processes shallower nodes first.

@@quiz x12 type=scenario lesson=m07-l09
User ids (always increasing) are inserted into a plain BST; lookups gradually become slow. Why?

@@options
- Hash collisions
+ Sorted insertions create a degenerate tree with height ≈ n, so operations become O(n)
- The tree has too many leaves
- BSTs can't store ints
@@explain
Use a balanced tree, a dict (if order isn't needed), or a sorted list.

@@quiz x13 type=mc lesson=m07-l09
Which query does a BST support efficiently that a hash table doesn't?

@@options
- Exact key lookup
+ All keys in a range, in sorted order
- Counting items
- Updating a value
@@explain
Hash tables don't maintain order.

@@quiz x14 type=predict lesson=m07-l10
```python
import heapq
h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
print(h[0], heapq.heappop(h), heapq.heappop(h))
```

@@options
+ `1 1 3`
- `5 5 1`
- `1 1 5`
- `8 8 5`
@@explain
`heapq` is a min-heap: the smallest is at index 0 and popped first.

@@quiz x15 type=scenario lesson=m07-l10
You need the 10 best-scoring items from a stream of 50 million. Which approach is best?

@@options
- Store all and sort
+ A min-heap bounded to 10 items (`heapq.nlargest(10, stream)`)
- A BST of all items
- A dict of scores
@@explain
O(n log k) time, O(k) memory.

@@quiz x16 type=mc lesson=m07-l11
Which algorithm finds the shortest path (fewest edges) in an unweighted graph?

@@options
- DFS
+ BFS
- Binary search
- Heap sort
@@explain
BFS explores in order of distance.

@@quiz x17 type=debug lesson=m07-l11
A DFS over a dependency graph recurses forever on some inputs. What's missing?

@@options
- A queue
+ A visited set (the graph contains cycles)
- Sorting the edges
- An adjacency matrix
@@explain
Without tracking visited vertices, cycles cause infinite loops.

@@quiz x18 type=scenario lesson=m07-l11
Build steps depend on each other; you need a valid run order and must reject circular dependencies. Which algorithm?

@@options
- BFS shortest path
+ Topological sort (Kahn's algorithm or DFS-based)
- Binary search
- Merge sort
@@explain
If not all vertices can be ordered, there's a cycle.

@@quiz x19 type=predict lesson=m07-l12
At most how many comparisons does binary search need on 1,024 sorted items?

@@options
- 1,024
- 512
+ About 11
- 2
@@explain
log₂(1024) = 10, plus one final check.

@@quiz x20 type=mc lesson=m07-l12
What does `bisect.bisect_left(a, x)` return for a sorted list `a`?

@@options
- Whether x is in a
+ The first index at which x could be inserted while keeping `a` sorted (before any equal elements)
- The last index of x
- The number of elements greater than x
@@explain
It's the lower bound; `bisect_right` gives the upper bound.

@@quiz x21 type=mc lesson=m07-l13
Which sorting algorithm guarantees O(n log n) in the worst case and is stable?

@@options
- Quick sort
+ Merge sort
- Selection sort
- Bubble sort
@@explain
Quick sort can degrade to O(n²) and isn't stable; merge sort is both guaranteed and stable.

@@quiz x22 type=code lesson=m07-l13
Sort employees by department ascending, then salary **descending**.

@@options
- `sorted(e, key=lambda x: (x.dept, x.salary), reverse=True)`
+ `sorted(e, key=lambda x: (x.dept, -x.salary))`
- `sorted(e, key=lambda x: x.salary).sort(key=dept)`
- `sorted(e, reverse=(False, True))`
@@explain
Negate the numeric key whose direction differs.

@@quiz x23 type=mc lesson=m07-l14
What makes naive recursive Fibonacci exponential, and what fixes it?

@@options
- Deep recursion; fix with a bigger recursion limit
+ Overlapping subproblems recomputed many times; fix with memoisation (e.g. `lru_cache`)
- Using integers; fix with floats
- Two base cases; fix with one
@@explain
Caching makes each subproblem computed once: O(n).

@@quiz x24 type=debug lesson=m07-l14
A backtracking solution records `result.append(path)` and ends with every entry empty. Why?

@@options
- The base case never triggers
+ It appends references to the same mutable list, which is undone as the search backtracks; append a copy (`list(path)`)
- Recursion depth exceeded
- path should be a set
@@explain
Copy shared mutable state when recording solutions.

@@quiz x25 type=scenario lesson=m07-l15
For each user, a rate limiter must keep timestamps of the last minute: add at one end, expire from the other, count the rest. Which structure?

@@options
- A heap per user
+ A deque per user, stored in a dict keyed by user id
- A sorted list per user with insort
- A single global set
@@explain
Timestamps arrive in order: O(1) append and O(1) expiry at the other end.

@@quiz x26 type=mc lesson=m07-l15
Which combination gives O(1) average lookup, insertion and removal *and* O(1) uniform random selection?

@@options
- A heap and a list
+ A list of items plus a dict mapping item → index (swap-with-last on removal)
- A BST
- A deque
@@explain
The list provides random indexing; the dict provides O(1) position lookup.

@@exercise c1 level=challenge lesson=m07-l07 title="An LRU cache from scratch"
Implement `LRUCache(capacity)` with `get(key)` (returns the value or `None`, and marks the key as most recently used) and `put(key, value)` (insert or update, marking it most recent; if over capacity, evict the **least** recently used key). Both must be O(1). **Don't use `OrderedDict` or `functools`**: combine a plain dict with your own doubly linked list (sentinel nodes recommended). Also expose `keys()` returning keys from most to least recently used.

@@starter
class LRUCache:
    pass
@@check
c = LRUCache(2)
c.put("a", 1); c.put("b", 2)
assert c.get("a") == 1 and c.keys() == ["a", "b"]
c.put("c", 3)
assert c.get("b") is None and c.keys() == ["c", "a"]
c.put("a", 10)
assert c.get("a") == 10 and c.keys() == ["a", "c"]
c.put("d", 4)
assert c.get("c") is None and c.keys() == ["d", "a"]
import inspect, time
src = inspect.getsource(LRUCache)
assert "OrderedDict" not in src and "lru_cache" not in src
big = LRUCache(1000)
start = time.perf_counter()
for i in range(100_000):
    big.put(i, i); big.get(i - 500)
assert time.perf_counter() - start < 2.0, "operations must be O(1)"
assert len(big.keys()) == 1000
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m07-l11 title="Shortest route in a transit network"
Write `shortest_route(connections, start, goal)` where `connections` is a list of `(station_a, station_b)` undirected links. Return the list of stations on a shortest route (fewest hops) from `start` to `goal`, or `None` if unreachable. If several shortest routes exist, return the one that is **lexicographically smallest** as a list (explore neighbours in sorted order with BFS to achieve this). `start == goal` returns `[start]`.

@@starter
from collections import deque

def shortest_route(connections, start, goal):
    pass
@@check
LINKS = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E"), ("C", "F"), ("F", "E"), ("X", "Y")]
assert shortest_route(LINKS, "A", "E") == ["A", "B", "D", "E"], shortest_route(LINKS, "A", "E")
assert shortest_route(LINKS, "E", "A") == ["E", "D", "B", "A"]
assert shortest_route(LINKS, "A", "Y") is None and shortest_route(LINKS, "A", "A") == ["A"]
assert shortest_route(LINKS, "A", "Q") is None
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m07-l13 title="Merge sorted runs and count inversions"
An **inversion** is a pair of indexes `i < j` with `a[i] > a[j]`; it measures how unsorted a list is (e.g. disagreement between two rankings). Write `sort_and_count(a)` returning `(sorted_list, inversions)` in **O(n log n)** using merge sort: while merging, when you take an element from the right half, every remaining element in the left half forms an inversion with it.

@@starter
def sort_and_count(a: list) -> tuple[list, int]:
    pass
@@check
import random, time
assert sort_and_count([2, 4, 1, 3, 5]) == ([1, 2, 3, 4, 5], 3)
assert sort_and_count([]) == ([], 0) and sort_and_count([1]) == ([1], 0) and sort_and_count([3, 2, 1]) == ([1, 2, 3], 3)
assert sort_and_count([1, 1, 1]) == ([1, 1, 1], 0), "equal elements are not inversions"
rng = random.Random(4)
data = [rng.randint(0, 50) for _ in range(300)]
brute = sum(1 for i in range(len(data)) for j in range(i + 1, len(data)) if data[i] > data[j])
assert sort_and_count(data) == (sorted(data), brute)
big = list(range(40_000, 0, -1))
start = time.perf_counter()
assert sort_and_count(big)[1] == 40_000 * 39_999 // 2
assert time.perf_counter() - start < 3.0, "must be O(n log n)"
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m07-l15 title="A leaderboard"
Implement `Leaderboard` supporting:

- `add_score(player, points)`: adds points to the player's total (new players start at 0);
- `top(k)`: the k best players as `(player, total)` sorted by total descending, then name ascending;
- `rank(player)`: 1-based rank in that order (raise `KeyError` for unknown players);
- `reset(player)`: removes the player.

`add_score` and `reset` should be O(1) average; `top(k)` should use `heapq.nsmallest`/`nlargest` with an appropriate key (O(n log k)). `rank` may be O(n).

@@starter
import heapq

class Leaderboard:
    pass
@@check
lb = Leaderboard()
for p, s in [("riham", 50), ("omar", 70), ("sara", 50), ("ali", 20), ("riham", 25)]:
    lb.add_score(p, s)
assert lb.top(3) == [("riham", 75), ("omar", 70), ("sara", 50)], lb.top(3)
assert lb.rank("riham") == 1 and lb.rank("sara") == 3 and lb.rank("ali") == 4
lb.add_score("ali", 30)
assert lb.top(5) == [("riham", 75), ("omar", 70), ("ali", 50), ("sara", 50)]
lb.reset("omar")
assert lb.rank("ali") == 2 and lb.top(1) == [("riham", 75)]
try:
    lb.rank("omar"); raise AssertionError("expected KeyError")
except KeyError:
    pass
assert lb.top(0) == []
print("✓ Challenge 4 passed")
