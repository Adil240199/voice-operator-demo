# Development rules

Follow these rules for any code change in this project.

## Product before code
- First understand the user, the task, the success test, and the MVP limits from `docs/`.
- Before you build, look for mature libraries, ready services, and open solutions. Do not build again what is already solved well and fits the licence and the needs.
- For borrowed solutions, check the licence, support, safety, and limits; keep the needed notices and name the source in the project docs.
- If you cannot move on without an owner decision, add a clear request to `docs/owner-todo` and keep doing independent work.
- Look for existing open-source solutions when you study the idea, choose the design, and before a big new feature. Write the sources and the decision in `docs/PLAN.md`; do not keep watching them when it is not tied to the current plan.

## Code
- Write the smallest clear code that solves the current task. Do not add features "for later", extra layers, extra tools, comments, or abstractions.
- **Clean Architecture:** keep business logic apart from screens and tools, but only when it makes changes simpler; do not add layers for the sake of the pattern.
- **SOLID:** use these rules where they reduce links between parts and make support easier; do not add template abstractions.
- **DRY:** remove real repeated code, but do not generalise before the same logic repeats.
- **KISS:** choose the simplest solution that is enough, and do not add features "for later".
- Name things by what they mean; remove dead code and short-term debug code. Use comments to explain reasons and limits, not to repeat the code.
- Check input data and rights on the side you trust; do not put secrets in code, in the client, or in logs.
- Keep the current style and rules of the repo. Change only what is needed.

## Documentation
- Write short text and do not repeat the same thing in several files: give each fact and decision one home, and link to it from other places.
- Keep only facts that matter for the next step; remove old, empty, and unneeded parts.
- Keep the run steps and a short use guide in README.md; keep product guesses, decisions, and owner tasks in the right files in docs/.
- For the project, check free hosting for the demo with the stack, the publish goal, business limits, sleep, and limits in mind. Write the advice and the reasons in docs/PLAN.md, and the owner steps in docs/owner-todo.

## Tech and AI
- Choose current, supported, stable versions from official sources. "The newest" is not an advantage by itself.
- Check support, safety, speed, available experts, cost, fit, and the risk of lock-in to one provider.
- Prefer mature parts. Use test technology only if it clearly improves a measured value and the risk is accepted with open eyes.
- Add AI if it improves the user result or clearly cuts proven costs. Think about quality, delay, cost, privacy, fallback, and the need for a human check.

## Support
- Remove tools, files, and settings that are no longer needed.
- Update the docs only when behaviour, run steps, a decision, or a limit changes.
- Do not keep blocking work hidden: write it in `docs/owner-todo` with context, the decision/access needed, what the owner must do, and what waiting will cost.
- Turn a repeatable process that helps several projects, or has already repeated, into a project skill `.cursor/skills/<name>/SKILL.md` before the next repeat; first check the list and grow a fitting skill. Update `docs/skills.md`. Do not make a skill for one-off work.
- Do not start subagents by default. Use skills for repeatable work; delegate only truly parallel or independent work, if it makes the work faster.
