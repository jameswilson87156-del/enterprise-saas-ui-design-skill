---
name: enterprise-saas-ui-design
description: Reusable frontend design workflow for enterprise SaaS dashboards, AI copilots, trace/knowledge/review pages, and screenshot-driven visual audits. Use when a user needs UI design docs, page recipes, design-token guidance, screenshot acceptance rules, or a high-fidelity showcase-page strategy for Vue, React, or plain HTML/CSS frontends.
---

# Enterprise SaaS UI Design

This skill helps AI coding agents produce enterprise SaaS UI that feels like a real product
instead of a generic backend shell.

## When to use

Use this skill for:

- AI Copilot dashboards
- Ticket workbenches
- Trace consoles
- Knowledge / RAG pages
- Human review centers
- SaaS admin consoles that need stronger visual direction

## Read first

Read these in order before proposing or changing UI:

1. `research/source-map.md`
2. `playbook/ui-reference-library.md`
3. `playbook/ui-style-guide.md`
4. `playbook/page-recipes.md`
5. `playbook/screenshot-acceptance-checklist.md`
6. `playbook/frontend-workflow.md`

If the target project has its own `docs/design/references/` or `docs/images/`, read those too.
Those files are the project-local truth. This skill repository is the reusable method.

## Working rules

- Write a page spec before implementation.
- Change one page at a time.
- Prefer a new ShowcaseView when the existing page is visually polluted.
- Use local demo constants first when the goal is visual fidelity.
- Treat AI-generated references as hierarchy and density guidance only.
- Treat Playwright screenshots as the only screenshot source of truth.
- Avoid copying open-source UI code; borrow structure, density, and token ideas only.
- Do not claim capabilities that are not implemented.
- Do not push until the page passes manual screenshot review.

## Default workflow

1. Audit the current page.
2. Extract visible problems by shell, sidebar, topbar, card, density, logo, and tokens.
3. Write the page spec.
4. Decide whether to patch the existing page or create a ShowcaseView.
5. Implement one page only.
6. Run the build.
7. Capture real screenshots.
8. Review the screenshots against the checklist.
9. Commit only after the page passes.

## Output contract

When asked to design or audit a frontend, produce:

1. page goal and user context
2. layout recipe
3. component roles
4. design tokens and visual rules
5. acceptance checklist
6. implementation sequence

## Prompt shortcuts

- `prompts/01-design-audit-prompt.md`
- `prompts/02-page-spec-prompt.md`
- `prompts/03-showcase-view-prompt.md`
- `prompts/04-screenshot-review-prompt.md`
- `prompts/05-page-by-page-refactor-prompt.md`
- `prompts/06-visual-regression-prompt.md`

## Validation helpers

- `scripts/validate-skill-structure.js`
- `scripts/validate-project-design-docs.js`

## Boundary notes

- No UI framework is bundled.
- No third-party template code is copied.
- AI-generated images are reference material only.
- Human screenshot review is required.
