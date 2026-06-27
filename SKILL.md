---
name: enterprise-saas-ui-design
description: Reusable frontend design workflow for enterprise SaaS dashboards, AI copilots, trace/knowledge/review pages, and screenshot-driven visual audits. Use when a user needs UI design docs, page recipes, design-token guidance, screenshot acceptance rules, or a high-fidelity showcase-page strategy for Vue, React, or plain HTML/CSS frontends.
---

# Enterprise SaaS UI Design

Use this skill for enterprise dashboards, support-ticket workbenches, AI copilot consoles,
trace views, knowledge pages, review flows, and any frontend that risks looking like a
generic admin panel.

## Read first

Read the playbook before proposing or changing UI:

1. `playbook/ui-reference-library.md`
2. `playbook/ui-style-guide.md`
3. `playbook/page-recipes.md`
4. `playbook/screenshot-acceptance-checklist.md`
5. `playbook/frontend-workflow.md`

If the target project has its own `docs/design/references/` or `docs/images/`, read those too.
Project-local references guide the implementation; the playbook supplies the reusable method.

## Working rules

- Write a page spec before implementation.
- Change one page at a time.
- Prefer a new ShowcaseView when a page needs a visual reset.
- Use local demo constants first when the goal is visual fidelity.
- Treat AI-generated references as layout and hierarchy guidance only.
- Treat Playwright screenshots as the only screenshot source of truth.
- Avoid copying open-source UI code; borrow structure, density, and token ideas only.

## Output contract

When asked to design or audit a frontend, produce:

1. page goal and user context
2. layout recipe
3. component roles
4. design tokens and visual rules
5. acceptance checklist
6. implementation sequencing

## Prompt shortcuts

Use the templates in `prompts/` for repeatable tasks:

- `prompts/01-design-audit-prompt.md`
- `prompts/02-page-spec-prompt.md`
- `prompts/03-showcase-view-prompt.md`
- `prompts/04-screenshot-review-prompt.md`

