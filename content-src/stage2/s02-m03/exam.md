@@meta
id: s02-m03-exam
title: "Probability & Statistics Exam"

@@section intro
This exam checks whether you can reason with uncertainty the way AI engineers must: distributions and softmax, conditional probability and Bayes, summaries of data, and estimation, intervals and tests for comparing models.

- **Part A:** 22 questions across all 16 lessons, each linked to the lesson to revise if you miss it.
- **Part B:** 3 coding challenges in NumPy/SciPy, checked automatically.

The pass mark is **80%**, and you can retake the exam as often as you like. Suggested time: 100 minutes.

@@quiz x1 type=mc lesson=s02-m03-l01
An agent makes 15 independent tool calls, each failing with probability 0.03. What is the probability at least one fails?

@@options
- 0.45
+ 1 − 0.97¹⁵ ≈ 0.37
- 0.03
- 0.97¹⁵ ≈ 0.63
@@explain
Complement rule: P(at least one) = 1 − P(none).

@@quiz x2 type=mc lesson=s02-m03-l02
Which statement is always true for random variables X and Y?

@@options
- E[XY] = E[X]·E[Y]
+ E[X + Y] = E[X] + E[Y]
- Var(X + Y) = Var(X) + Var(Y)
- E[X²] = (E[X])²
@@explain
Linearity of expectation needs no independence.

@@quiz x3 type=predict lesson=s02-m03-l02
```python norun
import numpy as np
v = np.array([0, 1, 5]); p = np.array([0.5, 0.3, 0.2])
print(v @ p)
```

@@options
+ `1.3`
- `2.0`
- `0.3`
- `6.0`
@@explain
0 + 0.3 + 1.0.

@@quiz x4 type=mc lesson=s02-m03-l03
The number of correct answers out of 100 independent questions, each correct with probability 0.75, has which mean and variance?

@@options
- 75 and 75
+ 75 and 18.75
- 0.75 and 0.1875
- 25 and 18.75
@@explain
Binomial: np and np(1 − p).

@@quiz x5 type=mc lesson=s02-m03-l04
Why can a probability density exceed 1?

@@options
- It can't; that's an error
+ A density is probability per unit; only areas under it are probabilities
- Because continuous variables have infinite values
- Because of rounding errors
@@explain
A narrow distribution has a tall density.

@@quiz x6 type=predict lesson=s02-m03-l04
```python norun
from scipy import stats
print(round(stats.norm(50, 10).cdf(70), 3))
```

@@options
- 0.841
+ 0.977
- 0.5
- 0.023
@@explain
70 is 2 SDs above the mean: Φ(2) ≈ 0.977.

@@quiz x7 type=mc lesson=s02-m03-l05
What does lowering an LLM's temperature from 1.0 to 0.2 do to its next-token distribution?

@@options
- Makes it uniform
+ Sharpens it toward the most likely tokens
- Removes the softmax
- Has no effect
@@explain
softmax(z/T) with small T magnifies logit differences.

@@quiz x8 type=debug lesson=s02-m03-l05
`np.exp(z) / np.exp(z).sum()` returns `nan` for logits around 900. Fix?

@@options
- Use float16
+ Subtract the maximum logit before exponentiating
- Divide the logits by 900
- Take the log first
@@explain
Softmax is shift-invariant; the max-shift prevents overflow.

@@quiz x9 type=mc lesson=s02-m03-l06
In a confusion table, P(predicted positive | actually positive) is…

@@options
- precision
+ recall (sensitivity)
- specificity
- accuracy
@@explain
The condition is the actual class.

@@quiz x10 type=scenario lesson=s02-m03-l06
Model B wins in every difficulty segment, but model A has the higher overall accuracy. How is that possible?

@@options
- It's impossible; there's a bug
+ Simpson's paradox: the models were evaluated on different mixes of easy and hard items
- B is overfitting
- Accuracy is not additive
@@explain
Aggregates can reverse subgroup trends when group sizes differ.

@@quiz x11 type=mc lesson=s02-m03-l07
1% of transactions are fraud. A detector has 90% recall and a 5% false-positive rate. Approximately what fraction of flagged transactions are fraud?

@@options
- 90%
+ About 15%
- 50%
- 5%
@@explain
0.009 / (0.009 + 0.0495) ≈ 0.154.

@@quiz x12 type=mc lesson=s02-m03-l07
In log-odds, how does Bayes' theorem combine a prior with independent pieces of evidence?

@@options
- By multiplying log-odds
+ By adding the log likelihood ratios to the prior log-odds
- By averaging probabilities
- By taking the maximum
@@explain
posterior log-odds = prior log-odds + Σ log LRᵢ.

@@quiz x13 type=mc lesson=s02-m03-l08
Why does multinomial Naive Bayes use Laplace smoothing?

@@options
- To speed up prediction
+ So a word unseen in a class doesn't give that class probability zero
- To remove stop words
- To make the classifier non-linear
@@explain
One zero factor would veto the class.

@@quiz x14 type=mc lesson=s02-m03-l09
Which constant minimises the mean absolute error to a set of values?

@@options
- The mean
+ The median
- The mode
- The maximum
@@explain
The mean minimises squared error instead.

@@quiz x15 type=predict lesson=s02-m03-l10
```python norun
import numpy as np
x = np.array([1.0, 3.0, 5.0])
print(np.var(x), np.var(x, ddof=1))
```

@@options
+ `2.6666666666666665 4.0`
- `4.0 2.6666666666666665`
- `2.0 3.0`
- `8.0 4.0`
@@explain
Squared deviations sum to 8: ÷3 and ÷2.

@@quiz x16 type=mc lesson=s02-m03-l10
A model scores 82% on a 400-example test set. Roughly what is the standard error of that accuracy?

@@options
- 0.2 points
+ About 1.9 points
- About 8 points
- 0.82 points
@@explain
√(0.82·0.18/400) ≈ 0.0192.

@@quiz x17 type=mc lesson=s02-m03-l11
Pearson correlation between a feature and a target is 0.02. What can you conclude?

@@options
- The feature is useless for any model
+ There's almost no linear relationship; a non-linear relationship is still possible
- The feature causes the target
- The data must be wrong
@@explain
Correlation only captures linear association.

@@quiz x18 type=mc lesson=s02-m03-l12
What does the central limit theorem justify?

@@options
- That all data is normally distributed
+ Treating sample means (and many averaged metrics) as approximately normal for large n, giving error bars
- That larger samples are always unbiased
- That the median equals the mean
@@explain
The CLT is about the distribution of averages.

@@quiz x19 type=mc lesson=s02-m03-l13
Training a classifier by minimising cross-entropy is equivalent to…

@@options
- minimising squared error of probabilities
+ maximum likelihood estimation under a categorical model of the labels
- maximising entropy
- Bayesian model averaging
@@explain
Cross-entropy is the categorical NLL.

@@quiz x20 type=mc lesson=s02-m03-l14
An error rate is 0 out of 60 cases. Which interval method gives a sensible upper bound?

@@options
- The Wald interval p̂ ± 1.96√(p̂(1 − p̂)/n)
+ The Wilson interval
- No interval is possible
- A t interval with 59 degrees of freedom
@@explain
Wald collapses to [0, 0]; Wilson gives roughly [0, 6%].

@@quiz x21 type=scenario lesson=s02-m03-l15
Two models are compared on the same 300 prompts. Which test is appropriate for the difference in mean scores?

@@options
- Welch two-sample t-test
+ A paired test (paired t-test or sign-flip permutation test on per-prompt differences)
- A chi-square test of the totals
- No test is needed
@@explain
Pairing removes variation due to prompt difficulty.

@@quiz x22 type=mc lesson=s02-m03-l16
Why is stopping an A/B test as soon as p < 0.05 problematic?

@@options
- It wastes traffic
+ Repeated peeking with optional stopping inflates the false-positive rate well above 5%
- p-values can only be computed once
- It always produces type II errors
@@explain
Fix the sample size in advance or use sequential methods.

@@exercise c1 level=challenge lesson=s02-m03-l07 title="Bayesian spam score from word likelihood ratios"
Write `spam_posterior(prior, word_lrs, words)` returning P(spam | words) where `prior` is P(spam), `word_lrs` is a dict mapping a word to its likelihood ratio P(word | spam)/P(word | ham), and `words` is the list of words in a message (unknown words are ignored; repeated words count each time). Work in **log-odds** so that it stays finite for very long messages, and return a float in [0, 1].

@@starter
import numpy as np

def spam_posterior(prior, word_lrs, words):
    pass
@@check
import numpy as np
lrs = {"free": 8.0, "winner": 12.0, "meeting": 0.2, "report": 0.25}
assert np.isclose(spam_posterior(0.3, lrs, []), 0.3)
assert np.isclose(spam_posterior(0.3, lrs, ["free"]), (0.3 / 0.7 * 8) / (1 + 0.3 / 0.7 * 8))
assert np.isclose(spam_posterior(0.5, lrs, ["free", "meeting"]), 1.6 / 2.6)
assert np.isclose(spam_posterior(0.5, lrs, ["free", "free", "unknownword"]), 64 / 65)
long_spam = spam_posterior(0.5, lrs, ["winner"] * 2000)
long_ham = spam_posterior(0.5, lrs, ["meeting"] * 2000)
assert np.isfinite(long_spam) and np.isclose(long_spam, 1.0) and np.isclose(long_ham, 0.0)
print("✓ Challenge 1 passed")

@@exercise c2 level=challenge lesson=s02-m03-l14 title="Evaluation report with intervals"
Write `eval_report(correct, groups)` where `correct` is a 0/1 array and `groups` an array of segment labels (strings). Return a dict mapping each segment (and the key `"ALL"` for everything) to a tuple `(n, accuracy, lo, hi)` where `(lo, hi)` is the 95% **Wilson** interval (z = 1.959964). Segments must appear sorted alphabetically, followed by `"ALL"` last (dict order).

@@starter
import numpy as np

def eval_report(correct, groups):
    pass
@@check
import numpy as np
correct = np.array([1] * 45 + [0] * 5 + [1] * 30 + [0] * 20 + [1] * 10)
groups = np.array(["en"] * 50 + ["fr"] * 50 + ["de"] * 10)
r = eval_report(correct, groups)
assert list(r) == ["de", "en", "fr", "ALL"]
n, acc, lo, hi = r["en"]
assert n == 50 and np.isclose(acc, 0.9)
z = 1.959964; p = 0.9; d = 1 + z * z / 50
c = (p + z * z / 100) / d; h = z * np.sqrt(p * (1 - p) / 50 + z * z / (4 * 2500)) / d
assert np.isclose(lo, c - h) and np.isclose(hi, c + h)
n_de, acc_de, lo_de, hi_de = r["de"]
assert acc_de == 1.0 and np.isclose(hi_de, 1.0) and 0.6 < lo_de < 0.75, "10/10 still leaves real uncertainty"
assert r["ALL"][0] == 110 and np.isclose(r["ALL"][1], 85 / 110)
print("✓ Challenge 2 passed")

@@exercise c3 level=challenge lesson=s02-m03-l15 title="Compare two classifiers with McNemar's test"
Two classifiers were run on the same examples. Write `mcnemar(y, pred_a, pred_b)` returning `(b, c, p)` where b = number of examples A got right and B got wrong, c = number A got wrong and B got right, and p is the two-sided **exact** McNemar p-value: under H₀ the disagreements split like Binomial(b + c, 0.5), so p = min(1, 2·P(X ≤ min(b, c))) with X ~ Binomial(b + c, 0.5). If b + c = 0, p = 1.0.

@@starter
import numpy as np
from scipy import stats

def mcnemar(y, pred_a, pred_b):
    pass
@@check
import numpy as np
from scipy import stats
y = np.array([1, 0, 1, 1, 0, 1, 0, 0, 1, 1] * 10)
pa = y.copy(); pb = y.copy()
pa[:5] = 1 - pa[:5]
pb[5:25] = 1 - pb[5:25]
b, c, p = mcnemar(y, pa, pb)
assert (b, c) == (20, 5), f"got b={b}, c={c}"
assert np.isclose(p, min(1, 2 * stats.binom.cdf(5, 25, 0.5)))
assert p < 0.01
assert mcnemar(y, y, y) == (0, 0, 1.0)
b2, c2, p2 = mcnemar(y, pb, pa)
assert (b2, c2) == (5, 20) and np.isclose(p2, p)
b3, c3, p3 = mcnemar(np.zeros(4), np.array([0, 1, 0, 1]), np.array([1, 0, 1, 0]))
assert (b3, c3) == (2, 2) and p3 == 1.0
print("✓ Challenge 3 passed")
