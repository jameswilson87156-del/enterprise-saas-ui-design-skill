# Enterprise SaaS UI Design Skill

Enterprise SaaS UI Design Skill is a reusable frontend design workflow for AI coding agents.
It helps Codex, Claude, and similar agents design enterprise SaaS dashboards, AI copilots,
RAG consoles, trace pages, and human-review workbenches without collapsing into a generic
admin template.

## Why this exists

AI agents are very good at shipping UI that is technically valid and visually ordinary.
This skill exists to solve the recurring problems:

- pages drift into plain backend admin layouts
- visual hierarchy is too weak for product screenshots
- screenshot review is missing or informal
- no page-by-page refactor discipline
- AI-generated reference images are confused with real screenshots

## Core capabilities

- UI reference library
- design tokens and visual rules
- page recipes for common enterprise screens
- screenshot acceptance checklist
- ShowcaseView workflow for visual-first refactors
- page-by-page frontend refactor workflow

## Best fit scenarios

- AI Copilot Dashboard
- RAG Knowledge Base
- Agent Trace
- Human Review
- Ticket Workbench
- SaaS Admin Console

## How to use

1. Prepare `docs/design/references` in the target project.
2. Read the target project's `SKILL.md`.
3. Run a design audit before writing code.
4. Generate a page spec first.
5. Change one page at a time.
6. Verify with real browser screenshots.

## Repository layout

```text
enterprise-saas-ui-design-skill/
├─ README.md
├─ SKILL.md
├─ .gitignore
├─ playbook/
│  ├─ ui-reference-library.md
│  ├─ ui-style-guide.md
│  ├─ page-recipes.md
│  ├─ screenshot-acceptance-checklist.md
│  └─ frontend-workflow.md
├─ prompts/
│  ├─ 01-design-audit-prompt.md
│  ├─ 02-page-spec-prompt.md
│  ├─ 03-showcase-view-prompt.md
│  └─ 04-screenshot-review-prompt.md
├─ examples/
│  └─ README.md
└─ docs/
   └─ usage.md
```

## Boundaries

- No ready-made UI framework is bundled.
- No third-party template code is copied.
- AI-generated images are reference material only.
- The skill does not guarantee perfect UI on the first pass.
- Human screenshot review is required.

## Open-source intent

This repository is meant to be a public showcase of a reusable enterprise SaaS UI design
workflow. Keep project-local references and screenshots in each target project; use this repo
as the method library.

