# From idea to product

A compact process for a small IT product. Goal — check demand and ship a safe MVP in about a month, then decide from data if it is worth more work.

## 1. Check the idea before you build

Fill in `IDEA.md`: who the user is, what the sharp task is, how he solves it now, who pays, and why the solution is better than the alternatives. Talk to people in the target group and study direct/indirect rivals, prices, reviews, and ways to reach customers. Look for proof of behaviour and will to pay, not only praise for the idea.

Look for ready products, libraries, and open code before you design your own solution. For reuse, check the fit, the licence, support activity, safety, the cost to adapt, and the limits. In `PLAN.md`, write the chosen solution and a link to the source. Do not copy code with a licence that does not fit or is unknown.

Repeat this search at three points: when you study the market, before you choose the stack/design, and before you build a big new feature. In a working product, review the approach at quarterly planning or when a risk changes a lot. Do not run a full weekly check of repos: check only what can replace or speed up a clear planned task. Run the `solution-scout` skill and write in `PLAN.md` the date, search words, useful candidates/links, and the decision: use, adapt, use as a model, or do not use.

Set one measurable demand test and one reason to stop the idea. If you have no access to users or a key tool yet, first lower that risk. Do not start a full product only because the build looks fun.

## 2. Define the smallest product

The MVP serves one group, one main task, and one main path to the result. Write who pays, for what, and which first sales channel you will test. Choose the value metric and the success limit before launch; it depends on the product model, so do not take someone else's number without a reason.

In the first three days, test the most dangerous guesses: demand, data/integration access, tech risk, and launch needs. If a risk does not go away in time, cut the scope, choose a simpler solution, or stop the work.

## 3. Ship in four weeks

| When | Result |
|---|---|
| Days 1–3 | Interviews/notes, a study of alternatives and prices, risk checks. Decision: build, cut, or stop. |
| Week 1 | MVP, metrics, price/payment model, and plan are set. A test deploy of the main path is ready. |
| Week 2 | The full path works. Real target users test it. |
| Week 3 | Only must-have features are done, and main-path bugs are fixed. No new features. |
| Week 4 | Ready checks, release to production, a check of the path and of monitoring. |

A month is a limit on scope, not a promise for any idea. Certification, a long buy cycle, hard integrations, and high trust needs may need a separate step. Do not hide them behind a simple checklist.

## 4. Test the product in the market

Before launch, write in `PLAN.md` the test length and review date (usually 30–90 days, with the buy cycle in mind), the time/money limit, the target users, the metric, the success limit, and the data source. Check use and return, sales/payment, and the cost to reach and serve users — choose only metrics that fit the product model.

At the end of the period, choose one:
- **Grow** — there is a set demand sign and the money works.
- **One small iteration** — the sign is unclear, but there is a clear testable reason and a new date/limit.
- **Move to pet projects** — the limit is not met, the channel or the money is not proven, or the next step costs more than its value. Stop new features, write down support/archiving and lessons.

Do not extend the test on its own and do not change the success test after the fact.

## How to use the files

1. `IDEA.md` — user, market, problem, and testable guesses.
2. `PLAN.md` — decisions, reused solutions, monthly steps, business model, and the test.
3. `CHECKLIST.md` — ready tests that fit; proof is a must.
4. `BACKLOG.md` — everything that is not in the promised MVP.
5. `AUDIT-PROMPT.md` — an independent check before launch and before the test decision.
6. `RETRO.md` — release results and lessons.
7. `skills.md` — rules for reusing skills.

The general code rules are in the root `AGENTS.md`. Questions the agent cannot solve without the owner go in `owner-todo`. Keep documents short: fill in the parts that fit this idea, and remove parts that do not fit, with a reason.

## Skills instead of repeated instructions

At the start of an idea or a move to the next launch step, run the `product-cycle` skill.

If the same work process is needed in several projects or has already repeated, make it a project skill in `.cursor/skills/<name>/SKILL.md` before the next repeat. A skill must have clear start rules, short steps, and an expected result; the general rules stay in `AGENTS.md`. Keep a short list of skills and use cases in `docs/skills.md`. Do not make a skill for a one-off task and do not copy similar skills.

By default, work with one agent and the right skills. Add more agents only if the work can really run in parallel or needs independent expert eyes; skills keep the process, agents help do separate work.
