@@meta
id: s12-m01-exam
title: "LangChain & LangGraph Exam"

@@section intro
This exam checks whether you understand the ideas behind LangChain and LangGraph, can predict their behaviour, and know the traps.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 120 minutes.

@@quiz x1 type=mc lesson=s12-m01-l01
A class of yours implements only `invoke`. What does it yield in LangChain's `stream` by default?

@@options
- An error
+ One single piece: the complete result
- One piece per word
- Nothing
@@explain
Only steps that can really work in pieces make the stream flow.

@@quiz x2 type=predict lesson=s12-m01-l01
```python
text = "Hi {name}, {{x}}"
once = text.replace("{{", "\0").replace("}}", "\1").replace("{name}", "{{y}}")
print(once.replace("\0", "{").replace("\1", "}"))
```

@@options
- `Hi {y}, {x}`
- `Hi {{y}}, {{x}}`
+ `Hi {{y}}, {x}`
- `Hi {name}, {x}`
@@explain
The braces of the template are resolved, those of the value stay as they are. This is what "one pass" means.

@@quiz x3 type=scenario lesson=s12-m01-l01
You want to know whether answers were cut off at the token limit. The chain is `prompt | model | StrOutputParser()`. What do you do?

@@options
+ Look at the message before the parser, since the text parser drops the stop reason
- Count the characters of the text
- Ask the model whether it was finished
- Increase the limit until nobody complains
@@explain
The message contains usage and stop reason. After the parser, only text is left.

@@quiz x4 type=debug lesson=s12-m01-l01
An article shows `from langchain.chains import LLMChain`. In your new project, the import fails. What's the likely reason?

@@options
- Python is too old
- The API key is missing
- The model was switched off
+ The article is from before version 1.0
@@explain
Many old names have disappeared from the main package. Check the date and the version of examples.

@@quiz x5 type=mc lesson=s12-m01-l02
What can a `wrap_model_call` hook do that `before_model` can't?

@@options
- Read the messages
- Add a message
+ Not call the model at all, or call it several times
- Write a log
@@explain
It gets the handler, and decides itself whether and how often it's called.

@@quiz x6 type=predict lesson=s12-m01-l02
```python
def wrap(name, f):
    return lambda x: f(x + name) + name

g = wrap("a", wrap("b", lambda x: x + "!"))
print(g(""))
```

@@options
- `ba!ab`
+ `ab!ba`
- `ab!ab`
- `!abba`
@@explain
On the way in first a, then b; on the way out first b, then a.

@@quiz x7 type=scenario lesson=s12-m01-l02
A budget layer is to count only requests that really cost money. There's a cache layer and a retry layer. Where does the budget layer belong?

@@options
- Outermost
- Between cache and retry
- It doesn't matter
+ Innermost, directly around the model
@@explain
There it sees each real request, including repetitions, but nothing that comes from the cache.

@@quiz x8 type=debug lesson=s12-m01-l02
After a tool raised a `ValueError`, the whole agent stops, although the model could have corrected itself. What do you change?

@@options
+ Catch the error in the tool or in a layer, and return it to the model as a text
- Raise the step limit
- Write "make no mistakes" in the system prompt
- Remove the tool
@@explain
With `create_agent`, only wrong arguments and unknown tools are reported automatically.

@@quiz x9 type=mc lesson=s12-m01-l03
Two nodes of the same superstep write to `answer`, a field without a reducer. What does LangGraph do?

@@options
- It takes the longer text
- It takes the last one silently
- It appends both
+ It raises an `InvalidUpdateError`
@@explain
Without a rule, there's no right answer, and so it's reported.

@@quiz x10 type=predict lesson=s12-m01-l03
```python
import operator
log = ["a"]
for returned in (["b"], ["a", "b", "c"]):
    log = operator.add(log, returned)
print(len(log), log.count("a"))
```

@@options
- `3 1`
- `4 1`
+ `5 2`
- `5 3`
@@explain
The second node returned the whole list instead of only what's new.

@@quiz x11 type=debug lesson=s12-m01-l03
A node returns `Command(goto="billing")`. Nevertheless, `write` runs too. What's the reason?

@@options
- `goto` is only a recommendation
+ There's also a fixed edge from this node to `write`
- `billing` doesn't exist
- The reducer is missing
@@explain
Both apply. Whoever jumps with `Command` needs no fixed edge.

@@quiz x12 type=scenario lesson=s12-m01-l03
A long chat history is to be shortened, but the field `messages` uses `add_messages`. How do you delete old messages?

@@options
- Return an empty list
- Return only the messages that are to stay
- Change the list in the state directly
+ Return `RemoveMessage` with the IDs
@@explain
Returned messages are merged in, not taken as the new list. Removing has to be said explicitly.

@@quiz x13 type=mc lesson=s12-m01-l04
What does a `thread_id` stand for?

@@options
+ A sequence of snapshots that belong together, for example a conversation
- A thread of the operating system
- A node in the graph
- A user account
@@explain
One user can have many threads. Whether a thread belongs to them is checked by your code.

@@quiz x14 type=predict lesson=s12-m01-l04
```python
runs = []
def node(answers):
    runs.append("start")
    for i in range(2):
        if i >= len(answers):
            return "waiting"
    return "done"

for n in range(3):
    result = node(["x"] * n)
print(result, len(runs))
```

@@options
- `done 1`
- `done 2`
+ `done 3`
- `waiting 3`
@@explain
With two questions, the node starts three times: once without an answer, once with one, once with both.

@@quiz x15 type=scenario lesson=s12-m01-l04
Your node asks for approval with `interrupt`, and before that it calculates an offer with a model call for 40 cents. What happens after the approval?

@@options
- The offer is taken from the snapshot
+ The model call runs again, costs money again, and may give a different offer than the approved one
- The graph starts from the beginning
- The approval is lost
@@explain
Calculate the offer in a node before, so that it's in the state.

@@quiz x16 type=debug lesson=s12-m01-l04
You correct a wrong entry in the list `log` with `update_state(config, {"log": ["right"]})`. Afterwards, both entries are there. Why?

@@options
- `update_state` only works for finished runs
- The snapshot was locked
- Lists can't be corrected
+ The value goes through the field's reducer, and is appended
@@explain
With messages and `add_messages`, the same ID replaces the old entry.

@@quiz x17 type=mc lesson=s12-m01-l04
A branch of a superstep has failed. What's meant by "pending writes"?

@@options
- Writes that were refused
+ Results of the successful branches, which are kept for the next attempt
- Files that are still open
- Messages to the user
@@explain
So only the failed branch has to run again.

@@quiz x18 type=mc lesson=s12-m01-l05
What does the mode `updates` yield?

@@options
- The complete state after each step
- Every token
+ For each node that has run, what it returned
- Only errors
@@explain
That's right for logs and for "step finished".

@@quiz x19 type=predict lesson=s12-m01-l05
```python
events = [("plan", "a"), ("answer", "b"), ("rate", "c"), ("answer", "d")]
visible = {"answer"}
print("".join(t for n, t in events if n in visible), len(events))
```

@@options
+ `bd 4`
- `abcd 4`
- `bd 2`
- `ac 4`
@@explain
Only the texts of `answer` get through. The source is unchanged.

@@quiz x20 type=scenario lesson=s12-m01-l05
A subgraph for research needs only the question, and is to return only its findings. Its state has 12 internal fields. How do you build it in?

@@options
- As a node with a shared state of all 12 fields
- Copy its nodes into the parent graph
- Start it in a separate process with a file in between
+ In a function that calls it with the question and returns only the findings
@@explain
The border is then visible in the code, and the internal fields stay inside.

@@quiz x21 type=debug lesson=s12-m01-l05
A web page shows the stream of `values`. With long conversations it becomes slow, and in the developer tools the internal field `risk_score` can be seen. What do you change?

@@options
- Hide the field with CSS
- Send the state only every second time
+ Send only selected events with new content, translated on the server
- Name the field differently
@@explain
`values` always contains everything. What users aren't supposed to see mustn't leave the server.

@@exercise c1 level=challenge lesson=s12-m01-l02 title="In which order do the layers belong?"
Layers have rules such as "hide personal data before logging". Write `arrange(layers, inside)`.

- `layers` is a list of names in the preferred order (outermost first).
- `inside` is a list of `(outer, inner)`: `inner` must lie further inside than `outer`. It doesn't have to be directly next to it. Names that aren't in `layers` are ignored.

Return the order that fulfils all rules and is closest to the preferred one: at each place from outside to inside, take the layer that's earliest in `layers` among those whose outer layers have all been placed already.

If the rules contradict each other, raise `ValueError` with a text of the form `"a > b > c > a"`: a shortest circle, beginning and ending with the name that's earliest in `layers` of all names lying on a shortest circle. If there are several shortest circles beginning with it, take the one whose names come earliest in `layers`, compared place by place.

@@starter
def arrange(layers, inside):
    pass
@@check
def err(l, r):
    try: arrange(l, r)
    except ValueError as e: return str(e)
L = ["log", "hide", "retry", "cache", "budget"]
assert arrange(L, []) == L and arrange(L, [("hide", "log")]) == ["hide", "log", "retry", "cache", "budget"] and arrange(L, [("cache", "retry"), ("hide", "log"), ("retry", "budget")]) == ["hide", "log", "cache", "retry", "budget"]
assert arrange(L, [("budget", "log")]) == ["hide", "retry", "cache", "budget", "log"] and arrange(L, [("nope", "log"), ("log", "zz")]) == L and arrange([], [("a", "b")]) == [] and arrange(["a"], []) == ["a"] and arrange(["a", "b"], [("b", "a"), ("b", "a")]) == ["b", "a"]
assert err(L, [("log", "hide"), ("hide", "log")]) == "log > hide > log" and err(L, [("cache", "cache")]) == "cache > cache" and err(["x", "a", "b", "c"], [("a", "b"), ("b", "c"), ("c", "a"), ("x", "a")]) == "a > b > c > a"
assert err(["a", "b", "c", "d", "e"], [("a", "b"), ("b", "c"), ("c", "a"), ("d", "e"), ("e", "d")]) == "d > e > d" and err(["a", "b", "c", "d"], [("a", "c"), ("c", "d"), ("d", "a"), ("a", "b"), ("b", "d")]) == "a > b > d > a"
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s12-m01-l03 title="Checking a graph for doubled work"
Two single edges instead of a join make a node run several times. Write `runs(edges, joins, limit=50)`, which calculates how often each node runs, without running it.

- `edges`: dict node → list of targets, including `"START"`. `joins`: list of `(list of sources, target)`. `"END"` is dropped.
- Superstep rules as in Lesson 3: all targets of the nodes that have just run are due in the next superstep, each node at most once per superstep. A join fires when all its sources have run since it last fired.
- If something is still due after `limit` supersteps: `RecursionError`.

Return a dict with:

- `"count"`: dict node → number of runs (only nodes that ran at all)
- `"twice"`: sorted list of the nodes that ran more than once
- `"fix"`: list of proposals. For each node in `"twice"` that has at least two **single** incoming edges from different nodes (`"START"` counts as a node): try to replace all its single incoming edges with **one** join of these sources. If then **every** node runs at most once, and exactly the same nodes run as before, add `(sorted sources, node)`. Each proposal is examined alone, starting from the original graph, in the order of `"twice"`. If an examination hits the limit, it's not a proposal. For this examination, a join with `"START"` as a source is allowed: `"START"` counts as having run before the first superstep.

@@starter
def runs(edges, joins, limit=50):
    pass
@@check
r = runs({"START": ["a", "b"], "a": ["c"], "c": ["d"], "b": ["d"], "d": ["END"]}, []); assert r == {"count": {"a": 1, "b": 1, "c": 1, "d": 2}, "twice": ["d"], "fix": [(["b", "c"], "d")]}, r
assert runs({"START": ["a", "b"], "a": ["c"], "d": ["END"]}, [(["b", "c"], "d")]) == {"count": {"a": 1, "b": 1, "c": 1, "d": 1}, "twice": [], "fix": []} and runs({"START": ["a", "b"], "a": ["d"], "b": ["d"]}, [])["count"]["d"] == 1
r = runs({"START": ["a", "b"], "a": ["c"], "c": ["d"], "b": ["d"], "d": ["e"], "e": ["END"]}, []); assert r["twice"] == ["d", "e"] and r["fix"] == [(["b", "c"], "d")] and r["count"]["e"] == 2, r
r = runs({"START": ["a", "z"], "a": ["z"]}, []); assert r == {"count": {"a": 1, "z": 2}, "twice": ["z"], "fix": [(["START", "a"], "z")]}, r
r = runs({"START": ["a"], "a": ["b", "x"], "b": ["x"], "x": ["y", "w"], "b2": ["x"]}, [(["x"], "y")]); assert r["count"] == {"a": 1, "b": 1, "x": 2, "y": 2, "w": 2} and r["fix"] == [], r
try: runs({"START": ["a"], "a": ["a"]}, [], limit=9); assert False
except RecursionError: pass
assert runs({"START": ["a"], "a": ["b"], "b": ["c"]}, [], limit=3)["count"] == {"a": 1, "b": 1, "c": 1} and runs({}, []) == {"count": {}, "twice": [], "fix": []} and runs({"START": ["END"]}, [(["q"], "z")]) == {"count": {}, "twice": [], "fix": []}
r = runs({"START": ["a", "b"], "a": ["a2"], "a2": ["c"], "b": ["c", "d"], "c": ["d"]}, []); assert r["count"] == {"a": 1, "b": 1, "a2": 1, "c": 2, "d": 3} and r["twice"] == ["c", "d"] and r["fix"] == [], r
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s12-m01-l04 title="Is it safe to resume?"
You have the log of a node with pauses, and want to check whether it can be resumed safely. Write `audit(first, later)`. Both are lists of events of the same node: `first` from the first start to its first pause, `later` a list of such logs, one per further start (each log goes up to the next pause, or to the end).

Events are tuples: `("ask", question)`, `("effect", name, key)` with `key` possibly `None`, `("read", name)`. A log that ended with a pause has `("ask", question)` as its last event, and this question was **not** answered in this start. All earlier `ask`s in the log were answered.

Return a sorted list (without duplicates) of these findings:

- `("repeated", name)`: an effect occurs in at least two starts, and in at least one of these occurrences the key is `None`, or the keys differ between the starts. (Compare per start and per name the list of the keys in order; if a start contains an effect more often than another one, only the common beginning counts.)
- `("order", i)`: the question with number `i` (from 0) isn't the same in all starts that got this far. Then the answer no longer fits the question.
- `("no progress", n)`: start number `n` (from 1, `first` is 0) reached fewer questions than the start before it, or paused at the same number of questions although an answer had been given. (A log without a pause at its end is the finished run, and never counts as a finding of this kind.)

@@starter
def audit(first, later):
    pass
@@check
A = lambda q: ("ask", q); F = lambda n, k=None: ("effect", n, k); R = ("read", "db")
assert audit([R, A("ok?")], [[R, A("ok?"), F("mail")]]) == [] and audit([F("mail"), A("ok?")], [[F("mail"), A("ok?"), R]]) == [("repeated", "mail")] and audit([F("pay", "k1"), A("ok?")], [[F("pay", "k1"), A("ok?"), R]]) == []
assert audit([F("pay", "k1"), A("ok?")], [[F("pay", "k2"), A("ok?"), R]]) == [("repeated", "pay")] and audit([F("p", "1"), A("a")], [[F("p", "1"), A("a"), F("p", "2"), A("b")], [F("p", "1"), A("a"), F("p", "3"), A("b"), R]]) == [("repeated", "p")]
assert audit([A("a")], [[A("a"), A("b")], [A("b"), A("a"), R]]) == [("order", 0), ("order", 1)] and audit([A("a")], [[A("a"), A("b")], [A("a"), A("b"), R]]) == []
assert audit([A("a")], [[A("a")]]) == [("no progress", 1)] and audit([A("a")], [[A("a"), A("b")], [A("x")], [A("a"), A("b"), R]]) == [("no progress", 2), ("order", 0)]
assert audit([F("m", "1"), A("a")], [[F("m", "1"), F("m"), A("a"), R]]) == [] and audit([F("m", "1"), F("m"), A("a")], [[F("m", "1"), F("m"), A("a"), R]]) == [("repeated", "m")] and audit([A("a")], []) == [] and audit([A("a")], [[R]]) == []
print("✓ Challenge 3 passed")
