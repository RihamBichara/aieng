@@meta
id: m03-exam
title: "Module 3 Examination: Object-Oriented Programming"

@@section intro
This exam checks whether you can **design** with objects: choose relationships, protect invariants, use Python's object protocols, and apply design principles with judgement.

- **Part A:** 28 questions across all 19 lessons: predict-the-output, debugging, design scenarios, code interpretation and multiple choice.
- **Part B:** 4 coding challenges, checked automatically.

Each question is tagged with its lesson, so your report lists the concepts to revise with direct links. The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=scenario lesson=m03-l01
A script tracks 2,000 support tickets as parallel lists (`ids`, `titles`, `statuses`, `assignees`) plus 15 functions that take indexes. A bug assigned a ticket to the wrong person after a deletion. What is the strongest argument for OOP here?

@@options
- Classes run faster than lists
+ Bundling each ticket's data with the operations that maintain it removes index-synchronisation bugs and gives one place for the rules
- Python requires classes for data over 1,000 rows
- OOP removes the need for functions
@@explain
Parallel lists drift out of sync. A `Ticket` object keeps related state together, and its methods enforce the invariants.

@@quiz x2 type=predict lesson=m03-l02
What is printed?

```python
class Counter:
    count = 0
    def hit(self):
        self.count += 1
a, b = Counter(), Counter()
a.hit(); a.hit(); b.hit()
print(Counter.count, a.count, b.count)
```

@@options
- `3 3 3`
+ `0 2 1`
- `3 2 1`
- `0 0 0`
@@explain
`self.count += 1` reads the class attribute but **writes an instance attribute**, so the class value stays 0.

@@quiz x3 type=mc lesson=m03-l02
What is the relationship between a class and an object?

@@options
- They are the same thing
+ A class is a blueprint (itself an object of type `type`) that defines behaviour; objects are instances created from it, each with its own state
- Objects define classes
- A class is a dictionary of objects
@@explain
Calling the class constructs instances, which share the class's methods but have separate attribute namespaces.

@@quiz x4 type=debug lesson=m03-l03
Why does this crash with `AttributeError: 'Cart' object has no attribute 'items'`?

```python
class Cart:
    def __init__(self):
        items = []
    def add(self, x):
        self.items.append(x)
Cart().add(1)
```

@@options
- `append` doesn't work on lists in classes
+ `items = []` creates a local variable in `__init__`; it should be `self.items = []`
- `add` needs `@staticmethod`
- Classes can't store lists
@@explain
Only assignments to `self.<name>` create instance attributes.

@@quiz x5 type=predict lesson=m03-l04
What is printed?

```python
class Greeter:
    def hello(self, name):
        return f"hi {name}"
g = Greeter()
f = g.hello
print(f("Lina"), Greeter.hello(g, "Omar"))
```

@@options
- TypeError
+ `hi Lina hi Omar`
- `hi Lina` then TypeError
- `hi g hi Omar`
@@explain
`g.hello` is a bound method (self already bound). Calling through the class requires passing the instance explicitly.

@@quiz x6 type=debug lesson=m03-l05
Every new `Playlist` already contains songs added to previous playlists. Why?

```python
class Playlist:
    def __init__(self, name, songs=[]):
        self.name, self.songs = name, songs
```

@@options
- `name` must come after `songs`
+ The default list is created once when the function is defined and shared by every call that omits `songs`
- Lists can't be attributes
- `__init__` must return self
@@explain
Use `songs=None` and `self.songs = list(songs) if songs is not None else []`.

@@quiz x7 type=mc lesson=m03-l06
What is the purpose of `self` in instance methods?

@@options
- It is a keyword that refers to the class
+ It is the conventional name of the first parameter, which receives the instance the method was called on
- It makes attributes private
- It is required only in `__init__`
@@explain
`obj.method(x)` is effectively `type(obj).method(obj, x)`.

@@quiz x8 type=scenario lesson=m03-l07
A `BankAccount` exposes `balance` as a plain attribute, and some code sets `acct.balance = acct.balance - 500` without checking for overdrafts. How does encapsulation fix this?

@@options
- Rename the attribute to BALANCE
+ Store `_balance` internally, expose read access via a property, and allow changes only through `deposit`/`withdraw` methods that enforce the rules
- Add a comment asking people not to set it
- Use a global variable
@@explain
All state changes then pass through code that maintains the invariant.

@@quiz x9 type=predict lesson=m03-l07
What is printed?

```python
class Vault:
    def __init__(self): self.__secret = 42
v = Vault()
print(hasattr(v, "__secret"), v._Vault__secret)
```

@@options
- `True 42`
+ `False 42`
- AttributeError
- `False None`
@@explain
Double underscores trigger name mangling (`_Vault__secret`), which avoids accidental clashes. It is not real security.

@@quiz x10 type=predict lesson=m03-l08
What is printed?

```python
class A:
    def who(self): return "A"
class B(A):
    def who(self): return "B" + super().who()
class C(A):
    def who(self): return "C" + super().who()
class D(B, C):
    pass
print(D().who(), [k.__name__ for k in D.__mro__][:4])
```

@@options
- `BA ['D', 'B', 'A', 'C']`
+ `BCA ['D', 'B', 'C', 'A']`
- `BA ['D', 'B', 'C', 'A']`
- `CBA ['D', 'C', 'B', 'A']`
@@explain
`super()` follows the MRO (D, B, C, A), so B's super is C, not A. Cooperative inheritance.

@@quiz x11 type=debug lesson=m03-l08
`Admin(...)` objects have no `email` attribute. Why?

```python
class User:
    def __init__(self, email): self.email = email
class Admin(User):
    def __init__(self, email, level):
        self.level = level
```

@@options
- Admin can't inherit attributes
+ `Admin.__init__` overrides `User.__init__` without calling `super().__init__(email)`
- `level` must be set first
- The classes need `@dataclass`
@@explain
Extend the parent constructor: `super().__init__(email)`, then set `level`.

@@quiz x12 type=mc lesson=m03-l09
What is polymorphism?

@@options
- One class having many attributes
+ Different types responding to the same interface (method calls or operators) with their own behaviour, so calling code doesn't need type checks
- Converting objects between types
- Multiple inheritance
@@explain
`for shape in shapes: shape.area()` works for every shape type.

@@quiz x13 type=predict lesson=m03-l09
What is printed?

```python
class Duck:
    def speak(self): return "quack"
class Robot:
    def speak(self): return "beep"
class Rock:
    pass
out = []
for thing in (Duck(), Robot(), Rock()):
    try:
        out.append(thing.speak())
    except AttributeError:
        out.append("?")
print(out)
```

@@options
- `['quack', 'beep']`
+ `['quack', 'beep', '?']`
- TypeError
- `['quack', '?', '?']`
@@explain
Duck typing: any object with `speak` works, regardless of class hierarchy.

@@quiz x14 type=scenario lesson=m03-l10
Every caller of `StorageService.save()` must catch `botocore.ClientError` and inspect AWS error codes. What is wrong with the abstraction?

@@options
- Nothing; callers should know the details
+ It leaks implementation details: it should translate backend errors into its own domain exceptions (chaining the original)
- It should return None on errors
- It should log and swallow all errors
@@explain
Abstractions should express failures in their own vocabulary.

@@quiz x15 type=scenario lesson=m03-l11
A team has `PdfEmailReport`, `PdfSlackReport`, `CsvEmailReport`, `CsvSlackReport` and `HtmlEmailReport`, with more coming. What design removes the explosion?

@@options
- More subclasses, generated automatically
+ Compose a `Report` from a formatter component and a delivery component (strategy objects)
- One class with a 20-branch if/elif
- Multiple inheritance from every format class
@@explain
Composition: formats + channels classes, combinable freely.

@@quiz x16 type=predict lesson=m03-l11
What is printed?

```python
class Upper:
    def fmt(self, s): return s.upper()
class Stars:
    def fmt(self, s): return f"*{s}*"
class Logger:
    def __init__(self, formatter): self.formatter = formatter
    def log(self, s): return self.formatter.fmt(s)
lg = Logger(Upper())
a = lg.log("hi")
lg.formatter = Stars()
print(a, lg.log("hi"))
```

@@options
- `HI HI`
+ `HI *hi*`
- `*hi* *hi*`
- AttributeError
@@explain
Composition lets you swap behaviour at run time by replacing a component.

@@quiz x17 type=debug lesson=m03-l12
After adding a `CsvExporter(Exporter)` with `def export(self, rows):`, calls like `exporter.export(rows, delimiter=";")` crash for CSV exporters only. What is the problem?

@@options
- CSV can't use semicolons
+ The override dropped the parent's `delimiter` parameter, so it isn't substitutable (an LSP-breaking signature)
- `export` should be static
- Overrides must call `super()` first
@@explain
Overrides must accept everything the parent's signature accepts.

@@quiz x18 type=predict lesson=m03-l13
What is printed?

```python
class Shape:
    count = 0
    def __init__(self): type(self).count += 1
    @classmethod
    def make(cls): return cls()
    @staticmethod
    def unit(): return "cm"
class Sq(Shape):
    count = 0
Sq.make(); Sq.make(); Shape.make()
print(Shape.count, Sq.count, Sq.unit())
```

@@options
- `3 0 cm`
+ `1 2 cm`
- `3 2 cm`
- `1 2` then TypeError
@@explain
`cls()` builds the class it was called on, and `type(self).count` increments that class's own counter.

@@quiz x19 type=mc lesson=m03-l13
Which is the most appropriate use of `@classmethod`?

@@options
- A helper that only formats a string argument
+ An alternative constructor like `Order.from_json(text)` that should also work for subclasses
- A method needing `self.items`
- Making a method private
@@explain
`cls` makes factories subclass-friendly.

@@quiz x20 type=predict lesson=m03-l14
What is printed?

```python
class Temp:
    def __init__(self, c): self.celsius = c
    @property
    def celsius(self): return self._c
    @celsius.setter
    def celsius(self, v):
        if v < -273.15: raise ValueError("below absolute zero")
        self._c = v
try:
    t = Temp(-300)
except ValueError as e:
    print("rejected:", e)
t = Temp(20); t.celsius = 25
print(t.celsius, "_c" in vars(t))
```

@@options
- `25 False`
+ `rejected: below absolute zero` then `25 True`
- `-300` then `25 True`
- RecursionError
@@explain
The assignment in `__init__` goes through the setter, so validation runs at construction too. The value is stored in `_c`.

@@quiz x21 type=scenario lesson=m03-l14
`invoice.pdf_bytes` is a property that renders a 30-page PDF (2 s) every time it's read, and a template reads it 3 times. What is the best fix?

@@options
- Read it once in the template and hope
+ Make it an explicit method (`render_pdf()`) or a `functools.cached_property` if the invoice won't change, since property access should be cheap
- Convert it to a class attribute
- Use `__slots__`
@@explain
Expensive work shouldn't hide behind attribute syntax.

@@quiz x22 type=predict lesson=m03-l15
What is printed?

```python
class Money:
    def __init__(self, c): self.c = c
    def __add__(self, o):
        return Money(self.c + o.c) if isinstance(o, Money) else NotImplemented
    def __radd__(self, o):
        return self if o == 0 else NotImplemented
    def __repr__(self): return f"Money({self.c})"
print(sum([Money(5), Money(7)]))
```

@@options
- TypeError
+ `Money(12)`
- `12`
- `Money(5)`
@@explain
`sum` starts with `0 + Money(5)`: int returns NotImplemented, so `Money.__radd__(0)` returns the Money itself, and then `__add__` handles the rest.

@@quiz x23 type=debug lesson=m03-l15
`Point` objects work as dict keys at first, but after `p.x = 10`, `cache[p]` raises KeyError even though p is in the dict. Why?

@@options
- Dicts can't hold custom objects
+ The `__hash__` depends on a mutable field, so after mutation the object hashes to a different bucket; hashable objects must be immutable in their compared fields
- `__eq__` is missing
- Keys must be strings
@@explain
Use frozen dataclasses (or don't mutate) for hashable value objects.

@@quiz x24 type=predict lesson=m03-l16
What is printed?

```python
from dataclasses import dataclass, field
@dataclass(order=True)
class Job:
    priority: int
    name: str = field(compare=False)
jobs = [Job(2, "b"), Job(1, "z"), Job(1, "a")]
print([j.name for j in sorted(jobs)], Job(1, "x") == Job(1, "y"))
```

@@options
- `['a', 'z', 'b'] False`
+ `['z', 'a', 'b'] True`
- `['a', 'b', 'z'] True`
- TypeError
@@explain
Only `priority` takes part in ordering and equality. `sorted` is stable, so the equal-priority jobs keep their input order (z before a).

@@quiz x25 type=mc lesson=m03-l16
Which statement about dataclasses is TRUE?

@@options
- They validate field types at run time
+ They generate `__init__`, `__repr__` and `__eq__`; with `frozen=True` they also become immutable and hashable
- They can't have methods
- They forbid inheritance
@@explain
Type hints aren't enforced. Use `__post_init__` or Pydantic for validation.

@@quiz x26 type=predict lesson=m03-l17
What is printed?

```python
from abc import ABC, abstractmethod
class Tool(ABC):
    @abstractmethod
    def run(self, x): ...
    def __call__(self, x): return f"[{self.run(x)}]"
class Upper(Tool):
    def run(self, x): return x.upper()
class Broken(Tool):
    pass
print(Upper()("ok"))
try:
    Broken()
except TypeError:
    print("TypeError")
```

@@options
- `OK` then TypeError
+ `[OK]` then `TypeError`
- `[OK]` then `None`
- TypeError at class definition
@@explain
The concrete `__call__` (template) uses the abstract `run`. Broken can't be instantiated.

@@quiz x27 type=scenario lesson=m03-l18
An `Order` stores `self.customer` (an object), and `Customer` stores `self.orders` (a list). After reassigning an order to another customer, both customers list it. What is the best fix?

@@options
- Delete the customer
+ Make one method (e.g. `order.assign_to(customer)`) update both sides, or drop the back-reference and look up orders by customer ID
- Copy the order
- Use multiple inheritance
@@explain
Bidirectional links need a single point of update, or a one-directional design.

@@quiz x28 type=mc lesson=m03-l19
A `CheckoutService` constructs `StripeClient()` and `PostgresDB()` inside its methods, and its unit tests need network and database access. Which change best follows SOLID?

@@options
- Make the clients global variables
+ Inject a payment gateway and a repository (abstractions) through the constructor; pass fakes in tests (Dependency Inversion)
- Subclass StripeClient
- Put everything in one module
@@explain
High-level logic should depend on abstractions, with the concrete details provided from outside.

@@exercise c1 level=challenge lesson=m03-l07 title="An encapsulated inventory item"
Write `StockItem(sku, quantity=0, reorder_level=5)`:

- `sku` is upper-cased; `quantity` and `reorder_level` must be non-negative ints (`ValueError`);
- `quantity` is **read-only** from outside (a property without a setter);
- `receive(n)` adds stock (n ≥ 1, else `ValueError`); `ship(n)` removes stock (n ≥ 1; `ValueError("insufficient stock")` if n > quantity);
- `needs_reorder` is a read-only property, True when quantity ≤ reorder_level;
- `history` returns a **tuple** of `(action, n)` pairs, like `("receive", 10)` and `("ship", 3)`, so callers can't modify the log.

@@starter
class StockItem:
    pass


s = StockItem("kb-1", 3)
s.receive(10); s.ship(4)
print(s.sku, s.quantity, s.needs_reorder, s.history)   # KB-1 9 False (('receive', 10), ('ship', 4))
@@check
s = StockItem("kb-1", 3)
s.receive(10); s.ship(4)
assert (s.sku, s.quantity, s.needs_reorder) == ("KB-1", 9, False)
assert s.history == (("receive", 10), ("ship", 4))
s.ship(4); assert s.needs_reorder is True
for bad in (lambda: s.ship(100), lambda: s.receive(0), lambda: s.ship(-1), lambda: StockItem("x", -1), lambda: StockItem("x", 1, -2), lambda: StockItem("x", 1.5)):
    try:
        bad(); raise AssertionError("invalid operation accepted")
    except ValueError:
        pass
try:
    s.quantity = 1000; raise AssertionError("quantity must be read-only")
except AttributeError:
    pass
assert s.quantity == 5 and len(s.history) == 3, "failed operations must not change state or history"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=m03-l15 title="A vector value type"
Write `Vec(*components)` (stored as a tuple of floats) supporting:

- `repr` → `Vec(1.0, 2.0)`, `len`, iteration and indexing;
- `==` and `hash` (equal components → equal and hashable);
- `+` and `-` with another `Vec` of the same length (a different length → `ValueError`; a non-Vec → `TypeError`, via `NotImplemented`);
- `*` by a number on either side (`2 * v` and `v * 2`); `@` for the dot product; `abs(v)` for the Euclidean norm;
- `bool(v)` False only for the all-zero vector.

@@starter
import math

class Vec:
    pass


a, b = Vec(1, 2), Vec(3, 4)
print(a + b, b - a, 2 * a, a @ b, abs(b), len({Vec(1, 2), a}), bool(Vec(0, 0)))
@@check
import math
a, b = Vec(1, 2), Vec(3, 4)
assert repr(a) == "Vec(1.0, 2.0)" and len(a) == 2 and list(a) == [1.0, 2.0] and a[1] == 2.0
assert a + b == Vec(4, 6) and b - a == Vec(2, 2) and 2 * a == a * 2 == Vec(2, 4)
assert a @ b == 11 and abs(b) == 5.0 and len({Vec(1, 2), a}) == 1
assert not Vec(0, 0) and Vec(0, 1)
for bad, exc in ((lambda: a + Vec(1, 2, 3), ValueError), (lambda: a + 1, TypeError), (lambda: a * "x", TypeError)):
    try:
        bad(); raise AssertionError("should raise")
    except exc:
        pass
assert (a == (1.0, 2.0)) is False
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=m03-l17 title="A plugin interface for text tools"
Design a small plugin system:

- `TextTool(ABC)` with an abstract property `name` and an abstract method `transform(text) -> str`, plus a concrete `__call__(text)` that rejects non-strings (`TypeError`) and returns `transform(text)`;
- concrete tools: `Upper` (name `"upper"`), `Reverse` (name `"reverse"`) and `Truncate(n)` (name `f"truncate{n}"`, keeps the first n characters and appends `"…"` only if it cut something);
- `Pipeline(*tools)` is **itself a `TextTool`** (composite) whose name joins the tool names with `"|"` and whose `transform` applies the tools in order.

A pipeline can contain other pipelines.

@@starter
from abc import ABC, abstractmethod


p = Pipeline(Upper(), Truncate(5))
print(p.name, p("hello world"), Pipeline(p, Reverse())("abcdefg"))   # upper|truncate5 HELLO… …EDCBA
@@check
p = Pipeline(Upper(), Truncate(5))
assert p.name == "upper|truncate5" and p("hello world") == "HELLO…" and p("hi") == "HI"
nested = Pipeline(p, Reverse())
assert nested.name == "upper|truncate5|reverse" and nested("abcdefg") == "…EDCBA"
assert isinstance(p, TextTool) and Pipeline()("same") == "same"
for bad in (lambda: TextTool(),):
    try:
        bad(); raise AssertionError("TextTool must be abstract")
    except TypeError:
        pass
class NoName(TextTool):
    def transform(self, text): return text
try:
    NoName(); raise AssertionError("the name property must be abstract too")
except TypeError:
    pass
try:
    Upper()(42); raise AssertionError("non-strings must raise TypeError")
except TypeError:
    pass
print("✓ Challenge 3 passed")

@@exercise c4 level=challenge lesson=m03-l19 title="Refactor a god class with SOLID"
`OrderProcessor` (starter) validates, prices, charges and notifies, all hard-wired. Refactor it into:

- `price_order(items, rules)`: a pure function; subtotal = Σ price × qty; each rule has `discount(subtotal, items) -> float`; apply the **largest** discount; never return a negative total; round to 2 decimals;
- `OrderService(gateway, notifier, rules)` with `place(customer_email, items)`, which raises `ValueError("empty order")` for no items, prices the order, calls `gateway.charge(total)` (which returns a charge id), calls `notifier.send(customer_email, f"Charged {total:.2f}")` and returns `{"charge_id": ..., "total": ...}`; if the gateway raises, **no notification** is sent and the exception propagates;
- two rules: `PercentOff(pct, minimum)` (pct% when subtotal ≥ minimum) and `BulkOff(per_item, min_items)` (per_item × total quantity when total quantity ≥ min_items).

The checks use their own fake gateway and notifier, so your service must depend only on those method names.

@@starter
class OrderProcessor:
    def process(self, email, items):
        import random
        if not items:
            print("error"); return
        total = sum(i["price"] * i["qty"] for i in items)
        if total >= 100:
            total *= 0.9
        charge_id = f"ch_{random.randint(1000, 9999)}"   # real payment call here…
        print(f"email {email}: Charged {total:.2f}")       # real SMTP here…
        return charge_id
@@check
class FakeGateway:
    def __init__(self, fail=False): self.charged, self.fail = [], fail
    def charge(self, amount):
        if self.fail: raise ConnectionError("gateway down")
        self.charged.append(amount); return f"ch_{len(self.charged)}"
class FakeNotifier:
    def __init__(self): self.sent = []
    def send(self, to, text): self.sent.append((to, text))
items = [{"price": 40, "qty": 2}, {"price": 10, "qty": 3}]
rules = [PercentOff(10, 100), BulkOff(2, 5)]
assert price_order(items, rules) == 99.0 and price_order(items, []) == 110
assert price_order([{"price": 1, "qty": 10}], [BulkOff(2, 5)]) == 0, "never negative"
g, n = FakeGateway(), FakeNotifier()
svc = OrderService(g, n, rules)
assert svc.place("lina@x.com", items) == {"charge_id": "ch_1", "total": 99.0}
assert g.charged == [99.0] and n.sent == [("lina@x.com", "Charged 99.00")]
try:
    svc.place("x@x.com", []); raise AssertionError("empty order must raise ValueError")
except ValueError:
    pass
n2 = FakeNotifier()
try:
    OrderService(FakeGateway(fail=True), n2, rules).place("x@x.com", items); raise AssertionError("gateway errors must propagate")
except ConnectionError:
    pass
assert n2.sent == [], "no notification when the charge fails"
print("✓ Challenge 4 passed")
