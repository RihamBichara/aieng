@@meta
id: s23-m05-exam
title: "Out into the World Exam"

@@section intro
This exam checks whether you can contribute to a project, write about your work, search with a plan, and examine offers with a clear head.

- **Part A:** 21 questions across all lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 90 minutes.

@@quiz x1 type=mc lesson=s23-m05-l01
What do you look at first when judging a project for your first contribution?

@@options
- The number of stars
+ Whether contributions from outside have been merged recently, and whether strangers get answers
- The programming language of the website
- The age of the project
@@explain
Stars show how many know it, not whether there's room in the kitchen.

@@quiz x2 type=scenario lesson=s23-m05-l01
You'd like to repair a reported bug. What comes before "I'll do it"?

@@options
- Writing the solution and submitting it
- Asking for a reservation
- Waiting for a week
+ Reading the whole discussion, looking for an open pull request, and reproducing the bug
@@explain
Then your first comment already contains a contribution.

@@quiz x3 type=predict lesson=s23-m05-l01
```python
steps, n = 0, 256
while n > 1:
    n //= 2; steps += 1
print(steps)
```

@@options
+ `8`
- `256`
- `128`
- `7`
@@explain
Halving finds the guilty change among 256 in eight steps. `git bisect` works like this.

@@quiz x4 type=mc lesson=s23-m05-l01
A project has no licence file. What does this mean for you?

@@options
- Everything's permitted
- It's automatically public property
+ It isn't clear what may be done with it, so ask before you use or contribute
- Contributions are forbidden
@@explain
Without a licence, the author's rights apply in full in many countries.

@@quiz x5 type=debug lesson=s23-m05-l02
A correction of two lines comes with 300 reformatted ones. The reviewer doesn't answer. What do you do?

@@options
- Remind them daily
- Add another correction
- Explain why the formatting is better
+ Reduce the pull request to the two lines and the test
@@explain
The two important lines can't be found among the 300.

@@quiz x6 type=scenario lesson=s23-m05-l02
A maintainer asks: "Is this AI-generated? Did you test it?" Which answer is best?

@@options
- "Why do you want to know?"
+ "An assistant drafted the tests; three fail without the change, see the output. I can explain every line"
- "No" (although it isn't true)
- Silence
@@explain
Open, factual, with evidence. That ends the mistrust.

@@quiz x7 type=mc lesson=s23-m05-l02
What proves that your change repairs something?

@@options
+ A test that fails without it and passes with it
- A long description
- The number of lines
- That the program starts
@@explain
If the test passes beforehand too, it doesn't check your change.

@@quiz x8 type=mc lesson=s23-m05-l03
Which title is the strongest?

@@options
- "My journey with embeddings"
- "Unlocking the potential of search"
+ "Our chunks were too long for tables: 12 cases"
- "Introduction to RAG, part 1"
@@explain
A finding, a basis, and you know immediately whether it concerns you.

@@quiz x9 type=predict lesson=s23-m05-l03
```python
n = 200
for p in (0.70, 0.76):
    print(round(1.96 * (p * (1 - p) / n) ** 0.5, 2), end=" ")
```

@@options
- `0.7 0.76`
- `0.01 0.01`
- `0.2 0.2`
+ `0.06 0.06`
@@explain
Both values are uncertain by about 6 points. "Rose from 70 to 76%" needs this remark.

@@quiz x10 type=scenario lesson=s23-m05-l03
You want to publish a comparison with data from your employer, "completely anonymised". What applies?

@@options
- Anonymised is always all right
+ Only with written permission; otherwise repeat the experiment with public data
- It's enough to leave out the name
- Publish it under another name
@@explain
Numbers and patterns can also be confidential.

@@quiz x11 type=mc lesson=s23-m05-l03
What decides the language of your article?

@@options
+ Who's supposed to read it
- Which language sounds more professional
- What the tool suggests
- The length
@@explain
For teams with Arabic products, a good Arabic text is often the rarer and more useful one.

@@quiz x12 type=mc lesson=s23-m05-l04
What makes a rhythm good?

@@options
- That it's daily
- That it's announced publicly
+ That it survives a bad week
- That it imitates others
@@explain
After three months, what counts is whether you're still there.

@@quiz x13 type=debug lesson=s23-m05-l04
Somebody publishes only successes, and gets likes but no conversations. What might help?

@@options
- More posts
+ Showing a mistake with a number, or asking a genuine question
- Longer texts
- Better photos
@@explain
You can only join in the conversation where something's open.

@@quiz x14 type=scenario lesson=s23-m05-l04
You've found a security gap in a library. What comes first?

@@options
- A post
- An article with an example
- A pull request with the title "Security gap!"
+ A confidential report by the route the project names for this
@@explain
Anything public also tells those who'd exploit it.

@@quiz x15 type=predict lesson=s23-m05-l05
```python
reached = [60, 15, 12, 3, 1]
print([round(b / a, 2) for a, b in zip(reached, reached[1:])])
```

@@options
+ `[0.25, 0.8, 0.25, 0.33]`
- `[0.25, 0.2, 0.05, 0.02]`
- `[4.0, 1.25, 4.0, 3.0]`
- `[0.25, 0.8, 0.33]`
@@explain
Four transitions. After the talk, three quarters get lost, and a quarter of the applications being answered is not bad at all.

@@quiz x16 type=mc lesson=s23-m05-l05
Two out of five applications with the new resume were answered, before it was two out of fifteen. What do you do?

@@options
- Announce the success
- Go back to the old one
+ Keep the new one, change nothing else, and collect more cases
- Change three things at the same time
@@explain
Five cases show hardly anything. But nothing speaks against keeping it.

@@quiz x17 type=scenario lesson=s23-m05-l05
Which message to a stranger in the field is the best?

@@options
- "Can you get me a job?"
- "Hi"
- Two pages about your life
+ "I read your article on X. One question: … If you don't have time, no problem"
@@explain
A concrete question that can be answered in two minutes, and an easy way of saying no.

@@quiz x18 type=mc lesson=s23-m05-l06
Which question to the company best shows whether a real system exists?

@@options
- "Do you like AI?"
+ "What does the system do today, who uses it, and what was the last thing that went wrong?"
- "How many employees do you have?"
- "Which framework do you use?"
@@explain
Whoever's running something can immediately tell you about a mishap.

@@quiz x19 type=scenario lesson=s23-m05-l06
"Congratulations, you've got the job! Please transfer 300 for the equipment, you'll get it back." You …

@@options
+ stop, save the messages and report it
- transfer it, it's little
- ask for a discount
- first send your identity document
@@explain
Whoever hires you pays you. There's no exception that begins like this.

@@quiz x20 type=debug lesson=s23-m05-l06
Somebody has "only installed, not started" a coding test, and yet their keys have been stolen. How's that possible?

@@options
- It isn't possible
- Because of the screen
+ Installation scripts are already executed during installation
- Because the test was wrong
@@explain
`postinstall` and similar run by themselves. So read first, and then run it only in a sandbox.

@@quiz x21 type=mc lesson=s23-m05-l06
When do you give your bank details to an employer?

@@options
- In the application
- Before the first talk, so that it's quicker
- When a messenger account asks for them
+ With the contract, after you've verified the employer
@@explain
Before that, nobody needs them.

@@exercise c1 level=challenge lesson=s23-m05-l02 title="The queue of the maintainers"
You maintain a project and have limited time. `prs`: list of dicts `{"id", "opened" (day), "lines", "agreed" (bool), "tests" (bool), "first" (bool, first contribution by this person), "files" (set)}`.

- `minutes(pr)` → effort: `5 + lines / 10` for at most 200 lines, otherwise `25 + (lines − 200) / 4`; plus 10 without tests; rounded up to whole minutes.
- `triage(pr)` → `"split"` for more than 400 lines, otherwise `"discuss"` if not agreed **and** more than 50 lines, otherwise `"tests"` if there are none, otherwise `"review"`.
- `conflicts(prs)` → sorted list of the pairs `(id, id)` (smaller ID first) with at least one common file.
- `plan(prs, today, budget)` → list of IDs for today: only `"review"`; order: first contributions first, then the longest waiting, then ID. Take every one that still fits into the budget (skip those that don't fit and carry on). Skip those that conflict with one already chosen.
- `waited(prs, today)` → dict decision → longest waiting time in days, only decisions that occur.
@@starter
def minutes(pr):
    pass

def triage(pr):
    pass

def conflicts(prs):
    pass

def plan(prs, today, budget):
    pass

def waited(prs, today):
    pass
@@check
p = lambda i, o, n, agreed=True, tests=True, first=False, files=("a",): {"id": i, "opened": o, "lines": n, "agreed": agreed, "tests": tests, "first": first, "files": set(files)}
assert minutes(p(1, 0, 14)) == 7 and minutes(p(1, 0, 200)) == 25 and minutes(p(1, 0, 202, tests=False)) == 36 and minutes(p(1, 0, 0)) == 5
assert [triage(x) for x in (p(1, 0, 500, tests=False), p(1, 0, 60, False, False), p(1, 0, 40, False, False), p(1, 0, 40, False), p(1, 0, 400))] == ["split", "discuss", "tests", "review", "review"]
Q = [p(1, 1, 100, files="ab"), p(2, 3, 14, first=True, files="c"), p(3, 2, 200, files="d"), p(4, 5, 30, files="be"), p(5, 0, 900, files="z"), p(6, 4, 20, files="f"), p(7, 1, 20, tests=False, files="g")]
assert conflicts(Q) == [(1, 4)] and conflicts([]) == []
assert plan(Q, 10, 60) == [2, 1, 3, 6], plan(Q, 10, 60)
assert plan(Q, 10, 30) == [2, 1, 6] and plan(Q, 10, 16) == [2, 6] and plan(Q, 10, 4) == [], (plan(Q, 10, 30), plan(Q, 10, 16))
assert waited(Q, 10) == {"review": 9, "split": 10, "tests": 9} and waited([], 1) == {}
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s23-m05-l03 title="Paired comparison for the article"
The same questions, two variants. `a` and `b`: lists of `True`/`False` (right?) for the same questions; `group`: list of the group per question.

- `pairs(a, b)` → `(only a right, only b right)`.
- `sign_p(a, b)` → two-sided exact sign test: with `n = only a + only b` and `k = min(…)`: `2 · Σ_{i≤k} C(n, i) / 2ⁿ`, at most 1.0 (4 decimals); for `n = 0`: 1.0.
- `bootstrap(a, b, rounds, seed)` → 95% interval of the difference (`b − a`, as shares): `random.Random(seed)`; per round, draw `n` indices with `rng.randrange(n)`; sort the differences; positions `int(0.025 · rounds)` and `int(0.975 · rounds) − 1`; 3 decimals each.
- `by_group(a, b, group)` → dict group → `(n, difference)` (3 decimals).
- `sentence(a, b, group, alpha=0.05)` → text: `"rose from X% to Y% on N questions"` (or `"fell"`; whole percentages via `round`) if `sign_p < alpha`, otherwise `"no clear difference on N questions (X% and Y%)"`; if there are groups in which the variant `b` is worse, followed by `"; worse in G1, G2"` (sorted).
@@starter
def pairs(a, b):
    pass

def sign_p(a, b):
    pass

def bootstrap(a, b, rounds, seed):
    pass

def by_group(a, b, group):
    pass

def sentence(a, b, group, alpha=0.05):
    pass
@@check
T, F = True, False
a = [T] * 50 + [F] * 20 + [T] * 2 + [F] * 28; b = [T] * 50 + [T] * 20 + [F] * 2 + [F] * 28; g = ["msa"] * 70 + ["names"] * 2 + ["dialect"] * 28
assert pairs(a, b) == (2, 20) and sign_p(a, b) == .0001 and sign_p([T], [T]) == 1.0 and sign_p([T, F], [F, T]) == 1.0 and sign_p([F] * 6, [T] * 6) == .0312, (sign_p(a, b), sign_p([F] * 6, [T] * 6))
lo, hi = bootstrap(a, b, 2000, 1); assert .08 < lo < .12 and .24 < hi < .29 and bootstrap(a, b, 2000, 1) == (lo, hi) and bootstrap([T], [T], 100, 0) == (0, 0), (lo, hi)
assert by_group(a, b, g) == {"msa": (70, .286), "names": (2, -1.0), "dialect": (28, 0.0)}
assert sentence(a, b, g) == "rose from 52% to 70% on 100 questions; worse in names", sentence(a, b, g)
assert sentence(b, a, ["x"] * 100) == "fell from 70% to 52% on 100 questions; worse in x" and sentence([T, F], [F, T], ["p", "q"]) == "no clear difference on 2 questions (50% and 50%); worse in p" and sentence([T], [T], ["x"]) == "no clear difference on 1 questions (100% and 100%)"
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s23-m05-l05 title="The search office"
Write a class `Search()` with the stages `"applied"`, `"answer"`, `"talk"`, `"technical"`, `"offer"`.

- `add(company, day, version, tailored)`: new application at the stage `"applied"`. `ValueError` if there's already an **open** one for this company.
- `move(company, day, stage)`: moves the open application forwards; `ValueError` if there's none open, if the stage doesn't lie **after** the current one, or if `day` is before the last event. Stages may be skipped.
- `close(company, day)`: closes it; the same errors for a missing one and for the day.
- `rate(stage, key=None, value=None)` → `(k, n)`: of the applications in which `key` (`"version"` or `"tailored"`) equals `value` (without `key`: all), how many reached `stage`? An open application that hasn't reached it yet doesn't count in `n`.
- `todo(today)` → list of `(company, what)`, sorted by company, for open ones: `"follow up"` if the last event was at least 10 days ago and the stage is `"applied"`; `"ask"` if it was at least 7 days ago and the stage is `"talk"` or `"technical"`; `"decide"` if the stage is `"offer"`.
- `week(start)` → dict `{"sent", "moved", "closed"}`: number of events on the days `start … start + 6`.
@@starter
class Search:
    def __init__(self):
        pass
@@check
def fails(f, *a):
    try: f(*a)
    except ValueError: return True
    return False
s = Search(); s.add("Acme", 1, 1, False); s.add("Beta", 2, 2, True); s.add("Core", 3, 2, True); s.add("Data", 3, 1, False)
assert fails(s.add, "Acme", 4, 1, True) and fails(s.move, "Zeta", 4, "answer") and fails(s.move, "Beta", 1, "answer")
s.move("Beta", 5, "talk"); assert fails(s.move, "Beta", 6, "answer") and fails(s.move, "Beta", 6, "talk") and fails(s.close, "Beta", 4)
s.move("Core", 6, "answer"); s.move("Core", 8, "offer"); s.close("Data", 9); assert fails(s.close, "Data", 10) and fails(s.move, "Data", 10, "answer")
assert s.rate("answer") == (2, 3) and s.rate("answer", "version", 2) == (2, 2) and s.rate("technical", "tailored", True) == (1, 1) and s.rate("answer", "tailored", False) == (0, 1) and s.rate("offer", "version", 9) == (0, 0)
assert s.todo(12) == [("Acme", "follow up"), ("Beta", "ask"), ("Core", "decide")] and s.todo(10) == [("Core", "decide")], s.todo(12)
assert s.week(1) == {"sent": 4, "moved": 2, "closed": 0} and s.week(8) == {"sent": 0, "moved": 1, "closed": 1}
s.add("Data", 20, 3, True); s.close("Data", 21); assert s.rate("answer", "version", 3) == (0, 1) and s.rate("applied") == (5, 5)
print("✓ Challenge 3 passed")
