# Stage 23 plan: Career Preparation

_Written 26 December 2026, before any lesson. Nothing in this plan is built yet. Source of truth for the titles: `content-src/curriculum.yaml` → `roadmap` entry 23. It's the last stage._

## Audience and approach

The learner can build, evaluate, operate and defend AI systems, and has finished projects from Stage 22. What's missing is showing it to people who have two minutes, and performing under the conditions of an interview.

**Stage 23 teaches no new technology.** It turns what's there into evidence and practice. Every lesson follows one of two patterns:

- **Practice under conditions** (interviews): a task as it would be asked → a weak answer → a strong answer → what the interviewer learns from each → practise with a time limit.
- **Making it visible** (portfolio, applications): a weak example → what a stranger sees in it → a better version → a checklist → your own version.

**Honesty comes first.** Every line of a resume must survive the question "How do you know?". The stage teaches no tricks for appearing more experienced, and no answers to learn by heart.

**What can't be promised:** nobody can guarantee a job, and the course doesn't state chances, salaries or "secrets" of certain companies.

## Target market: Saudi Arabia, in Arabic and English

_Decided on 26 December 2026._ The lessons stay in English like the rest of the site. What changes:

| Lesson | What's specific |
|---|---|
| `s23-m01-l02` | a README with a short Arabic summary; a demo that handles Arabic text and right-to-left layout |
| `s23-m01-l03` | the resume in **two versions**, Arabic and English, with the same facts; which personal details are customary, which are optional, and what speaks against giving them |
| `s23-m01-l04` | an advertisement in Arabic and one in English for the same kind of role; terms that differ |
| `s23-m03-l01`, `l02` | explaining a concept in both languages, with a small glossary of technical terms (Arabic, English, and what people really say) |
| `s23-m04-l01` | one of the sick RAG systems fails because of Arabic text: spellings of the same letter, diacritics, attached prefixes, tokens per word |
| `s23-m05-l03` | choosing the language of an article by its readers |
| `s23-m05-l05` | where vacancies are found: the national platform Jadarat, companies' own pages, general job sites; programmes for graduates; what localisation quotas mean and don't mean |
| `s23-m05-l06` | probation, notice and the documented contract as **questions to ask**; data protection for applicants; signs of fraud and where to report it |

**No assumptions about the learner.** Citizens and residents have different ways and programmes. The lessons show both, and nobody has to state in the site which one applies.

**Still useful elsewhere:** what's specific to the country stands in marked boxes ("In Saudi Arabia"), so that the lessons also work for other countries and the boxes can be updated on their own.

**Technical check before writing:** Arabic passages need right-to-left blocks inside English pages. The build already turns `<div dir="rtl" lang="ar" markdown="1">` into correct HTML, with lists and bold text (tried on 26 December 2026; without `markdown="1"` the text stays raw). How it looks in the browser is still open: try one in a lesson, in an exercise's starter code and at 375 pixels, before eight lessons depend on it.

## Topic tree → lessons → modules

Order and titles as in the roadmap.

| Module | Roadmap leaf → lessons |
|---|---|
| `s23-m01` Two Minutes to Convince (4) | **Build a Strong GitHub Portfolio** → l01 three projects, chosen for a reason · l02 a README for a stranger · **Create an AI Engineering Resume** → l03 from work to lines with evidence · l04 one advertisement, one version |
| `s23-m02` Code While Somebody Watches (5) | **Master Python & SQL Interviews** → l01 thinking aloud: clarify, plan, test · l02 the patterns behind most Python tasks · l03 Python tasks from AI work · l04 SQL from joins to windows · l05 finding the mistake in somebody else's query and code |
| `s23-m03` Explain It, Design It (4) | **Learn ML & LLM Fundamentals** → l01 machine learning in two minutes · l02 language models, three questions deep · **Practice AI System Design** → l03 forty-five minutes, planned · l04 when the requirements change halfway |
| `s23-m04` Systems, Numbers, Stories (6) | **Understand RAG & Agent Architectures** → l01 a RAG system is ill · l02 an agent went astray · **Learn Inference Optimization** → l03 sums on a whiteboard · l04 which measure first? · **Study Production AI Case Studies** → l05 reading a case study critically · l06 telling your own failure |
| `s23-m05` Out into the World (6) | **Contribute to Open Source** → l01 finding a first contribution · l02 a pull request that gets read · **Write Technical Articles** → l03 one question, one number, one article · **Build in Public** → l04 small, regular, honest · **Apply for AI Engineer Roles** → l05 a search with a plan · l06 interviews, offers and fraud |

Total: **25 lessons**, 5 module exams, `stage23-final`, 3 projects. The lesson titles are working titles.

## Exercises: what a program can check, and what it can't

| Module | Exercises | Checked automatically | Self-assessed with a rubric |
|---|---|---|---|
| m01 | 12 | 4 | 8 |
| m02 | 15 | 15 | 0 |
| m03 | 12 | 8 | 4 |
| m04 | 18 | 12 | 6 |
| m05 | 18 | 6 | 12 |
| **Total** | **75** | **45** | **30** |

- **Automatic ones** are real tasks: interview problems in Python and SQL (SQLite in the browser), a diagnosis from given traces, sums about memory and cost, a program that compares a resume with an advertisement, statistics about one's own applications.
- **Rubric ones** have 8 to 12 observable points and a model answer. "The first sentence says what the project does and for whom" is a point; "the README is good" isn't.
- **The learner's real documents stay outside the site.** Resume, applications and salary expectations belong in the learner's own files. The editors in the site are for invented examples only.

## Exams

The engine demands an exam for each module and a final exam as soon as a stage has modules. The usual format stays, so **no engine change is needed**:

- Module exams: 21 questions + 3 challenges. The questions are mostly scenarios ("What does the interviewer want to know here?"), never opinions about taste.
- `stage23-final`: 40 questions + 4 challenges, built like a day of interviews: Python, SQL, diagnosis, sums.
- **A time limit** is stated in the task and measured by the learner. The site has no clock, and doesn't need one for this.

## Overlap decisions ("Builds on …")

| Concept | Earlier home | What Stage 23 adds |
|---|---|---|
| README, documentation | `m11-l11` | the same page, read by a recruiter and by an engineer |
| Git, pull requests, commits | `m08-l09`, `m08-l10`, `m11-l10` | contributing to a project whose people you don't know |
| Data structures, complexity | `m07-l02`, `m07-l15` | recognising the pattern and explaining it aloud |
| Async, streaming, retries | `m05-l08`, `s07-m02-l04`, `s07-m04-l02` | as a task of 30 minutes |
| SQL | `s03-m05-l03` to `l06` | speed, edge cases (`NULL`, ties), explaining a plan |
| ML and statistics | `s02-m04-l07`, `s02-m04-l09`, `s02-m04-l16` | explaining in two minutes, with an example and a limit |
| Attention, training, sampling | `s04-m04-l02`, `s06-m04-l03`, `s06-m01-l02` | follow-up questions down to the third level |
| Design in 45 minutes | `s21-m05-l04`, `s21-m01-l01` | the conversation: time, questions, changed requirements |
| Errors in RAG and agents | `s15-m04-l01`, `s15-m04-l02`, `s10-m05-l01` | finding the cause from few hints, choosing the next check |
| Memory, speed, price | `s16-m05-l01`, `s16-m05-l03`, `s06-m05-l06` | the same sums without a computer, rounded sensibly |
| Failures | `s21-m03-l05`, `s18-m05-l04` | a story in three minutes: what happened, what I did, what changed |
| Intervals, few cases | `s02-m03-l14` | "8 rejections" says little: what one's own numbers can show |
| Sandboxes, foreign code | `s20-m03-l03`, `s20-m03-l05` | a coding test from an unknown sender is foreign code |

## Promises to honour

- **Stage 22:** each project ends with a demo, a README and a report ("What to show"). Portfolio (`s23-m01-l01`, `l02`), articles (`s23-m05-l03`) and building in public (`s23-m05-l04`) start from exactly these.
- **Lessons:** a search through all 973 content files found no open promise to Stage 23. Two mentions fit and are linked: `m08-l02` (a GitHub profile shows projects to employers) and `s21-m05-l04` (a design in 45 minutes, also in an interview).
- **Stage 21's handover note:** "Practice AI System Design" links back to `s21-m05-l04` and builds on it.

## Projects (`content-src/projects-stage23.yaml`)

1. `s23-p1` **Three Projects a Stranger Understands** (after `s23-m01`): pinned repositories, each with a README, demo and numbers, tested with three people who have two minutes.
2. `s23-p2` **Eight Interviews Before the First** (after `s23-m04`): eight practice interviews of at least four kinds with another person or a recording, each with a rubric, a log of weak points, and a comparison of the first and the last.
3. `s23-final` **The Search** (after `s23-m05`): resume, ten chosen advertisements, tailored applications, one contribution or article, and a review of the numbers every week. **Complete when the work is done, not when there's a job:** offers don't lie in the learner's hands alone.

All three are required. Sending applications, publishing and contacting people is always the learner's own decision and action.

## Facts (searched 26 December 2026, from search extracts)

| Topic | What was found | Source and its weight |
|---|---|---|
| Skills in advertisements | one analysis of 390 advertisements for AI engineers: evaluation 56%, agents 50%, RAG 26%; another of 3,449: Python 71%, LLMs 66% | [KDnuggets](https://kdnuggets.com/the-ai-skills-that-actually-show-up-in-job-postings-right-now) and [DEV](https://dev.to/gnana_6392e836fd500a957dc/ai-engineer-skills-companies-want-in-2026-3449-posting-analysis-5f9l), among others: small or commercial samples, partly contradictory. Which page gives which figure must be checked before a lesson cites it |
| Course of interviews | often four or five rounds: coding with and without AI help, sometimes a task for home, design of an LLM application, conversation about own projects | [DevOps.com](https://devops.com/what-candidate-data-shows-about-software-engineer-interviews-at-ai-companies), [tech interview guides](https://www.techinterview.org/post/3233476824/ai-engineer-interview-rag-agents-evals/): reports by candidates, different at each company |
| AI help in interviews | allowed in some rounds, forbidden in others | the same: **always ask beforehand** |
| Structured interviews | highest mean validity (0.42) in a re-analysis from 2022; work samples lower than previously thought | [SIOP](https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance) and other secondary sources on Sackett et al. |
| Pinned repositories | at most six, together with gists | [GitHub Docs](https://docs.github.com/en/enterprise-server@3.18/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile) (page for GitHub Enterprise Server) |
| AI-written contributions | of 118 policies found in 1,000 popular repositories, 78% allow AI help, 22% discourage it, 51% demand disclosure | [arXiv 2605.16706](https://arxiv.org/abs/2605.16706) or [arXiv 2603.26487](https://arxiv.org/abs/2603.26487): assign to the right one before citing |
| Fraud with coding tests | false recruiters spread malware through repositories and tests; active in 2026 | [Kaspersky](https://kaspersky.com/blog/rat-in-coding-task-on-github/52525), [Slashdot](https://it.slashdot.org/story/26/02/15/062259/fake-job-recruiters-hid-malware-in-developer-coding-challenges) |

### Saudi Arabia (searched 26 December 2026, from search extracts)

| Topic | What was found | Source and its weight |
|---|---|---|
| Jadarat | national platform for public and private vacancies; sign-in through Nafath | [guide by a job site](https://wdeftksa.com/sa/guides/jadarat); official address to check: jadarat.sa |
| Localisation quotas | 30% for 46 engineering professions (decision of 31 December 2025); 35% for 94 technical engineering professions from 9 May 2027. **Whether software or AI roles are among them wasn't found** | [EY](https://taxnews.ey.com/news/2026-0167-saudi-arabia-announces-increase-in-saudization-rates-for-roles-in-the-engineering-and-procurement-sectors), [Saudi Gazette](https://saudigazette.com.sa/article/666085/saudi-arabia/saudization-rate-raises-to-35-for-94-technical-engineering-professions-effective-may-9-2027) |
| Labour law, since February 2025 | probation up to 180 days if it's in the contract; notice by the employee 30 days, by the employer 60 days (contracts without an end date) | [Pinsent Masons](https://www.pinsentmasons.com/out-law/analysis/saudi-arabia-labor-law-amendments-fair-treatment-employment), [BCLP](https://www.bclplaw.com/en-US/events-insights-news/saudi-arabias-evolving-labor-landscape-a-consolidated-legal-update.html): law firms, not the text of the law |
| Data protection (PDPL) | enforced since 14 September 2024, supervised by SDAIA; changes to the regulations were under consultation in October 2026 | [CMS](https://cms.law/en/int/expert-guides/cms-expert-guide-to-data-protection-and-cyber-security-laws/saudi-arabia), [Akin](https://www.akingump.com/print/v2/content/1137625/saudi-data-and-ai-authority-proposes-amendments-to-implementing-regulations-of-the-pdpl-10-key-proposed-changes.pdf) |
| Resume | one to two pages, often both languages; nationality is customary; on a photo, date of birth and marital status the guides **contradict each other** | [Sabbar](https://sabbar.com/en/blog/arabic-cv-doc-saudi-arabia), [VisualCV](https://visualcv.com/international/saudi-arabia-cv): sellers of templates and job sites |
| Requirements in advertisements | single advertisements ask for LLMs in operation, Kubernetes and knowledge of PDPL and SDAIA's rules, often with five or more years of experience | [example](https://www.shecodes.io/jobs/ai-engineer-innovationteam-51c5e1): single cases, no statistics |
| Programmes for graduates | Tamheer (training at an employer, for Saudi graduates), run by HRDF; conditions and amounts weren't confirmed | [HRDF, guide for individuals 2026](https://www.hrdf.org.sa/media/beyozfrm/programs-guide-for-individuals-2026-ar.pdf) (to be read before writing) |
| Fraud | warning signs: fees for applying, demands for bank details or codes, only messaging apps; reports to the ministry (19911) or through "Kollona Amn" | [Al-Watan](https://www.alwatan.com.sa/article/1158269) |

**A trap in the sources:** one article with "five signs of false job offers" comes from the **Emirati** ministry with a similar name. It mustn't be cited as a Saudi rule.

**Must come from the official source before a lesson states it** (hrsd.gov.sa, hrdf.org.sa, jadarat.sa, qiwa.sa, sdaia.gov.sa): periods in the labour law, conditions of programmes, quotas for software professions, numbers for reporting fraud. Each box carries the date of its check.

**Still to check before the lessons:** the originals behind the figures above; how application systems really read documents, since many claims about them come from sellers; three to five public case studies with enough detail for `s23-m04-l05`; rules on automated decisions about applicants.

## Rules for the content

- **Invented people and companies** in all examples. No quotations "from a real interview" unless there's a source.
- **Figures about the job market** always come with date, sample and source, and are treated as an example of reading statistics critically.
- **Country-specific facts only in marked boxes,** with date and official source. Outside of them, the lessons hold anywhere.
- **Arabic texts** are written in clear standard Arabic and proofread separately; technical terms follow the glossary.
- **No legal or salary advice.** Lessons show which questions to ask, and where.
- **Fair to everyone:** advice doesn't depend on a perfect career, much free time or a famous university.

## How it's verified

1. The usual checks: `verify_content.py` with **IDs**, `check_exam.py` with private solutions, `check_predicts.py`, structure, cited IDs next to their titles, build.
2. Rubric exercises: every point observable, model answer fulfils every point, starter example fails several of them.
3. Interview tasks: each solved by at least two different solutions, so that a check doesn't demand one style.
4. Browser: harness for all modules, one rubric exercise ticked through, page pass at 1024 and 375 pixels, completion of the **last** stage (what does the dashboard say when all 23 are complete?).
5. Regression: Stage 22's engine tests and Stage 21's lessons.

## Order of work

1. New backup.
2. Look up what's listed as "still to check", the Saudi facts from official sources; try right-to-left blocks.
3. `stage23` block and projects; one lesson of each pattern first (`s23-m02-l03`, `s23-m01-l02`), to settle style and size (≤ 20 KB; these lessons should be shorter than technical ones).
4. Module by module, with exam and private solutions.
5. Final exam, projects, full verification.
6. `STAGE-23-AUDIT.md`, README, and a closing document instead of a handover: what has to be refreshed regularly in all 23 stages, and when.

## Decisions and assumptions

1. **Country:** Saudi Arabia; documents and practice in Arabic and English (decided on 26 December 2026).
2. **Thirty rubric exercises** are more than in any other stage. The plan assumes that's fine, since five were used in Stage 21.
