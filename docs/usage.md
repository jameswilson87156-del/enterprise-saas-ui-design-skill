# Usage

This repository packages a reusable enterprise SaaS UI design workflow.

## Recommended workflow

1. Read `SKILL.md`.
2. Read the playbook files in `playbook/`.
3. Put local AI reference images in the target project's `docs/design/references/`.
4. Keep the target project's screenshots in `docs/images/`.
5. Write a page spec before implementation.
6. Change only one page per iteration.
7. Build the app.
8. Capture real browser screenshots.
9. Review the screenshot against the checklist.
10. Commit only after the page passes.

## Why the repository exists

- keep enterprise SaaS visual standards consistent
- avoid generic admin-dashboard output from AI agents
- provide reusable prompts for audits and refactors
- enforce screenshot-driven acceptance

## Notes for project usage

- The playbook is reusable across projects.
- Each project should still keep its own references, screenshots, and scope-specific constraints.
- ShowcaseView is the preferred pattern when a page needs a visual reset before wiring real data.

