# Independent check

Check `IDEA.md`, `PLAN.md`, `CHECKLIST.md`, and the given code/data. Do not fix files and do not invent proof.

For each checklist item, give a status: OK / FAIL / NOT CHECKED / NOT RELEVANT, proof, and a short next step for FAIL. Keep facts apart from guesses; a static code read does not prove that production work or real demand exists.

Check on its own:
- proof of the problem, alternatives, the target payment, and the source of users;
- if the MVP scope fits the time, and if the riskiest guesses are tested;
- reuse of a current solution: source, licence, support, and limits;
- safety, data, the work path, monitoring, and release rollback;
- the set metrics, limit, and test period dates.

Do not run commands that break things, do not share secrets, and do not show new needs as if they were already agreed. List extra risks on their own. At the end, give a decision: READY / NOT READY / NOT ENOUGH DATA, a count of statuses, blocking reasons, and up to three biggest risks. If a blocker needs the owner, write a clear request for `docs/owner-todo`.
