@@meta
id: s23-m01-exam
title: "Two Minutes to Convince Exam"

@@section intro
This exam checks whether you can choose and show your work so that a stranger understands and believes it.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 75 minutes.

@@quiz x1 type=scenario lesson=s23-m01-l01
A visitor opens your profile and sees 23 repositories, sorted by date. Your best one is number 17. What helps the most?

@@options
- A profile picture
- More commits on number 17
+ Pin the three that show the most, and archive or hide the noise
- A longer list of technologies in the profile
@@explain
Nobody scrolls to number 17. The choice is your job, not the visitor's.

@@quiz x2 type=mc lesson=s23-m01-l01
Which evidence shows best that you make decisions with reasons?

@@options
+ "I tried a vector database and took it out again, because 12,000 chunks fit into PostgreSQL"
- A list of eight technologies
- A certificate
- A large number of commits
@@explain
A rejected alternative with a reason can only be written by someone who has thought about it.

@@quiz x3 type=predict lesson=s23-m01-l01
```python
shows = {"a": {"rag", "eval"}, "b": {"rag"}, "c": {"sql"}}
full = set().union(*shows.values())
print(sorted(p for p in shows if set().union(*(shows[q] for q in shows if q != p)) == full))
```

@@options
- `['a']`
+ `['b']`
- `['a', 'b']`
- `['c']`
@@explain
Without `b`, everything is still shown. Without `a`, evaluation would be missing, without `c`, SQL.

@@quiz x4 type=debug lesson=s23-m01-l01
You find a key in the history of a repository that has been public for a year. You delete the file and push. What's still missing?

@@options
- Nothing
- A new README
- An entry in `.gitignore` is enough
+ Replace the key at the provider, because it counts as stolen
@@explain
Programs search public repositories for keys all the time. Only replacing it makes the old one worthless.

@@quiz x5 type=mc lesson=s23-m01-l01
What does "test your portfolio with three people" mean?

@@options
- Ask three friends whether they like it
+ Two minutes without an explanation, then ask what they understood, and note their words
- Have three experts correct the code
- Count the visitors
@@explain
What they misunderstand is the result. "Nice!" isn't one.

@@quiz x6 type=mc lesson=s23-m01-l02
Which first sentence is the best?

@@options
- "This project uses LangChain, FAISS and FastAPI."
- "A powerful, scalable AI platform."
- "My final project."
+ "Answers questions about a library's rules and shows the page the answer comes from."
@@explain
What goes in, what comes out, for whom.

@@quiz x7 type=predict lesson=s23-m01-l02
```python
readme = ["# App", "Uses tools", "## Setup", "## Limits"]
heads = [l.lower() for l in readme[1:] if l.startswith("#")]
print("install" in heads[0] or "setup" in heads[0], any("limit" in h for h in heads))
```

@@options
+ `True True`
- `False True`
- `True False`
- `False False`
@@explain
The installation comes first (that's a finding), and the limits are there (that's good).

@@quiz x8 type=scenario lesson=s23-m01-l02
Your system gets 6 of 6 test questions right. What's an honest statement?

@@options
- "100% accuracy"
- "Works perfectly"
+ "6 of 6; the set is still very small, the true value may well be below 70%"
- "Better than others"
@@explain
With six cases, even a system with 65% can easily look perfect.

@@quiz x9 type=debug lesson=s23-m01-l02
An engineer gave up after four minutes: "`.env` not found". What would have prevented this?

@@options
- A video about the architecture
+ Trying it in a fresh folder, following only the README, with an example file for the settings
- A larger font
- Mentioning that Docker is needed
@@explain
On your own computer, the file is there. Only a fresh copy shows that it's missing.

@@quiz x10 type=mc lesson=s23-m01-l02
Why do limits create trust?

@@options
- Because readers like mistakes
- Because they make the README longer
- Because they prevent questions
+ Because only somebody who has measured can say where it fails
@@explain
"5 of the 8 mistakes come from pictures" can't be guessed.

@@quiz x11 type=mc lesson=s23-m01-l03
Which question must every line of a resume survive?

@@options
- "Is it impressive?"
+ "How do you know?"
- "Is it long enough?"
- "Does everyone write it like this?"
@@explain
A line that can't be substantiated harms the others too.

@@quiz x12 type=predict lesson=s23-m01-l03
```python
before, after = 0.50, 0.60
print(f"{(after - before) * 100:.0f} points, {(after / before - 1) * 100:.0f} percent")
```

@@options
- `20 points, 10 percent`
- `10 points, 10 percent`
+ `10 points, 20 percent`
- `60 points, 20 percent`
@@explain
"From 50 to 60%" is clearer than either of them.

@@quiz x13 type=scenario lesson=s23-m01-l03
You have no job in AI yet, but two good projects. Where do they go?

@@options
+ At the top, labelled as projects, with evidence
- Under "work experience", as if it had been a job
- At the very end under hobbies
- Nowhere
@@explain
Projects are nothing to hide. Projects disguised as jobs are.

@@quiz x14 type=debug lesson=s23-m01-l03
The Arabic version of a resume says 2023–2025, the English one 2022–2025. What prevents this in future?

@@options
- Only one language
- Leaving out all dates
+ A small check that compares the numbers in both versions, before anything is sent
- Sending the versions to different people
@@explain
The facts have to be the same. A comparison of the numbers finds most deviations.

@@quiz x15 type=mc lesson=s23-m01-l03
Which detail never belongs in a resume?

@@options
- The city
- The languages you speak
- The year of a degree
+ The number of your ID or your bank account
@@explain
They're only needed when there's a contract, and in the wrong hands they do damage.

@@quiz x16 type=scenario lesson=s23-m01-l04
You meet the core of an advertisement, but not two of the seven requirements. What's sensible?

@@options
- Don't apply
+ Apply, name comparable experience, and prepare an answer for the two
- Claim both
- Apply without mentioning the core
@@explain
A list is often a wish. Real exclusions (permit, language, location) are something else.

@@quiz x17 type=mc lesson=s23-m01-l04
What may **never** change when you tailor?

@@options
- The order
- The choice of lines
- The words for the same thing
+ Facts, dates and numbers
@@explain
Another suitcase, the same wardrobe.

@@quiz x18 type=predict lesson=s23-m01-l04
```python
needs = {"python": 3, "sql": 2, "k8s": 1}
have = {"python", "k8s"}
print(round(sum(w for n, w in needs.items() if n in have) / sum(needs.values()), 2))
```

@@options
+ `0.67`
- `0.5`
- `0.33`
- `0.83`
@@explain
4 of 6 points. The figure helps in comparing advertisements; it isn't a probability of an invitation.

@@quiz x19 type=mc lesson=s23-m01-l04
A provider of interview courses publishes "the 10 most wanted skills". How do you use this?

@@options
- As a learning plan
- Not at all, it's certainly false
+ As a hint, with its sample and interest in mind, and compare it with advertisements you'd answer
- As a text for your resume
@@explain
The figures may be correct and still not describe your market.

@@quiz x20 type=scenario lesson=s23-m01-l04
A model has shortened your resume. How do you check the result?

@@options
- Ask the model whether everything is correct
- Look at the length
- Only read the first line
+ Find the source of every line in your stock, and compare the numbers
@@explain
The same check as with an answer in a RAG system: a line without a source is invented.

@@quiz x21 type=debug lesson=s23-m01-l04
A program reports that your resume covers "rag", though there's nothing about it. The text contains "file storage". What's the mistake?

@@options
- The weight is too high
+ It searches for letters inside words instead of whole words
- The resume is too short
- The text is in upper case
@@explain
sto-**rag**-e. Word boundaries solve it.

@@exercise c1 level=challenge lesson=s23-m01-l01 title="What do I build next?"
`shows`: dict project → set of skills with evidence. `needs`: list of advertisements, each a dict skill → weight. `ideas`: dict idea → `(days, set of skills)`.

- `demand(needs)` → dict skill → sum of its weights over all advertisements.
- `value(skills, needs)` → sum of the demand of the skills in the set (unknown ones count 0).
- `window(shows, needs, n)` → sorted list of the at most `n` projects with the highest value of their **combined** skills (tie: fewer projects, then alphabetically first list).
- `next_idea(shows, needs, ideas)` → name of the idea that adds the most demand per day (only skills that no project shows yet count; tie: fewer days, then name), or `None` if none adds anything.
- `plan(shows, needs, ideas, days)` → list of ideas, chosen one after the other as in `next_idea`, only from those that still fit into the remaining days. Each chosen one counts as shown afterwards.
@@starter
def demand(needs):
    pass

def value(skills, needs):
    pass

def window(shows, needs, n):
    pass

def next_idea(shows, needs, ideas):
    pass

def plan(shows, needs, ideas, days):
    pass
@@check
S = {"rag": {"search", "eval"}, "bot": {"search"}, "ops": {"deploy", "css"}}
N = [{"search": 3, "eval": 3, "sql": 2}, {"deploy": 3, "sql": 3, "agents": 1}, {"eval": 2}]
assert demand(N) == {"search": 3, "eval": 5, "sql": 5, "deploy": 3, "agents": 1} and demand([]) == {}
assert value({"eval", "css", "sql"}, N) == 10 and value(set(), N) == 0
assert window(S, N, 2) == ["ops", "rag"] and window(S, N, 3) == ["ops", "rag"] and window(S, N, 1) == ["rag"] and window(S, [], 2) == [] and window({}, N, 2) == [], window(S, N, 3)
I = {"reports": (5, {"sql", "eval"}), "helper": (1, {"agents"}), "big": (6, {"sql", "agents"}), "again": (1, {"search"}), "twin": (1, {"agents"})}
assert next_idea(S, N, I) == "helper" and next_idea(S, N, {"again": I["again"]}) is None and next_idea(S, N, {}) is None, next_idea(S, N, I)
assert plan(S, N, I, 6) == ["helper", "reports"] and plan(S, N, I, 5) == ["helper"] and plan(S, N, I, 0) == [] and len(S) == 3, plan(S, N, I, 6)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m01-l02 title="Is the README still true?"
A README contains numbers, and the measurement moves on. In the text, claims stand like this: `52 of 60 <!-- eval:right/total -->`, that is `A of B`, any number of spaces, and a comment `<!-- file:key1/key2 -->` (letters, digits, `_`; spaces inside the comment at the edges are allowed).

- `claims(text)` → list `(a, b, file, key1, key2)` in the order of the text, numbers as `int`.
- `wilson(right, total)` → `(low, high)` with z = 1.96, 3 decimals (`(0.0, 1.0)` if `total` is 0).
- `stale(text, data)` → list of the indices of the claims whose numbers differ from `data[file][key1]` and `data[file][key2]`, or whose file or key is missing.
- `update(text, data)` → text in which every claim that exists in the data has the current numbers (everything else stays exactly as it is).
- `naked(text)` → list of the line numbers (from 1) with a percentage (`87%` or `87 %`) in a line without any `A of B`.
@@starter
def claims(text):
    pass

def wilson(right, total):
    pass

def stale(text, data):
    pass

def update(text, data):
    pass

def naked(text):
    pass
@@check
T = "Right for 52 of 60 <!-- eval:right/total --> questions.\nFaster: 87%\n9 of 10<!--ops:ok/all-->, that's 90 %\n1 of 2 <!-- gone:a/b --> and 3 of 4\n"
D = {"eval": {"right": 55, "total": 64}, "ops": {"ok": 9, "all": 10}}
assert claims(T) == [(52, 60, "eval", "right", "total"), (9, 10, "ops", "ok", "all"), (1, 2, "gone", "a", "b")], claims(T)
assert wilson(52, 60) == (.758, .931) and wilson(0, 0) == (0.0, 1.0) and wilson(6, 6)[0] == .61, (wilson(52, 60), wilson(6, 6))
assert stale(T, D) == [0, 2] and stale(T, {}) == [0, 1, 2] and stale("", D) == [] and stale(T, {**D, "gone": {"a": 1}}) == [0, 2]
new = update(T, D); assert new == T.replace("52 of 60", "55 of 64") and stale(new, D) == [2] and update(T, {}) == T, new
assert naked(T) == [2] and naked("100% sure\n5 of 5 = 100%") == [1] and naked("") == []
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m01-l04 title="Which version went where?"
Write a class `Versions(stock)`; `stock` is a dict ID → `{"en": str, "ar": str, "tags": set}` with true lines.

- `build(ad, n)`: `ad` is a dict tag → weight. Returns a list of at most `n` IDs, highest sum of the weights of its tags first (tie: by ID), without lines with the sum 0.
- `send(company, day, ids, language)`: records what was sent, with the **text as it was on that day** (a later correction of the stock doesn't change it). `ValueError` for an unknown ID, an unknown language, an empty list, or if the company already received something **on or after** this day.
- `sent(company, day)` → list of the texts of the last version sent on or before `day` (empty list if none).
- `correct(id, language, text)`: changes the stock.
- `affected(id)` → sorted list of the companies whose **last** version contains the line with this ID in a text that's no longer the current one.
- `untranslated()` → sorted IDs in which the numbers (whole numbers, Arabic-Indic digits too) differ between the two languages.
@@starter
class Versions:
    def __init__(self, stock):
        pass
@@check
def fails(f, *a):
    try: f(*a)
    except ValueError: return True
    return False
raw = {"a": {"en": "52 of 60 right", "ar": "٥٢ من ٦٠", "tags": {"rag", "eval"}}, "b": {"en": "400 tickets", "ar": "500 تذكرة", "tags": {"ops"}}, "c": {"en": "logo", "ar": "شعار", "tags": {"design"}}, "d": {"en": "12 tables", "ar": "12 جدولًا", "tags": {"sql", "eval"}}}
v = Versions(raw)
assert v.build({"eval": 2, "ops": 3, "sql": 1}, 5) == ["b", "d", "a"] and v.build({"eval": 2}, 1) == ["a"] and v.build({}, 3) == [], v.build({"eval": 2, "ops": 3, "sql": 1}, 5)
assert v.untranslated() == ["b"]
v.send("X", 3, ["a", "b"], "en"); v.send("Y", 4, ["b"], "ar"); v.send("Z", 4, ["b"], "en"); v.send("Z", 9, ["a"], "en")
assert fails(v.send, "X", 3, ["a"], "en") and fails(v.send, "X", 2, ["a"], "en") and fails(v.send, "Q", 1, ["zz"], "en") and fails(v.send, "Q", 1, ["a"], "fr") and fails(v.send, "Q", 1, [], "en") and v.sent("Q", 9) == []
v.correct("b", "en", "500 tickets")
assert v.sent("X", 5) == ["52 of 60 right", "400 tickets"] and v.sent("X", 2) == [] and v.sent("Z", 8) == ["400 tickets"] and v.sent("Z", 9) == ["52 of 60 right"]
assert v.affected("b") == ["X"] and v.affected("a") == [] and v.untranslated() == [], (v.affected("b"), v.untranslated())
v.send("X", 8, ["b"], "en"); assert v.affected("b") == [] and raw["b"]["en"] == "400 tickets"
print("✓ Challenge 3 passed")
