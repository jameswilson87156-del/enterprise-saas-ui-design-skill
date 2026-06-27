# Enterprise SaaS UI Design Skill

Enterprise SaaS UI Design Skill is a reusable frontend design workflow for AI coding agents.
It helps Codex, Claude, Cursor, and similar tools design enterprise SaaS dashboards, AI
copilots, RAG consoles, trace pages, and human-review workbenches without collapsing into a
generic admin template.

## Why this exists

AI agents are very good at shipping UI that is technically valid and visually ordinary. This
repo keeps the work grounded in layout discipline, density, tokens, screenshot verification,
and page-by-page refactors.

## What is included

- `research/source-map.md` - durable source map for open-source UI resources, products,
  design systems, and AI workflow references
- `playbook/` - reusable rules for references, tokens, page recipes, acceptance, and workflow
- `prompts/` - copy/paste prompt templates for audit, spec, implementation, and review
- `docs/` - usage, install, workflow, FAQ, and resume positioning
- `examples/` - before/reference/after notes for one-page refactor loops
- `scripts/` - zero-dependency validation helpers
- `SKILL.md` - condensed skill entry point for AI coding agents

## Repository layout

```text
enterprise-saas-ui-design-skill/
  README.md
  LICENSE
  SKILL.md
  .gitignore
  research/
  playbook/
  prompts/
  examples/
  docs/
  scripts/
```

## Reading order

1. `SKILL.md`
2. `research/source-map.md`
3. `playbook/ui-reference-library.md`
4. `playbook/ui-style-guide.md`
5. `playbook/page-recipes.md`
6. `playbook/screenshot-acceptance-checklist.md`
7. `playbook/frontend-workflow.md`
8. `prompts/`
9. `docs/workflow.md`

## How to use

1. Read the skill and the source map.
2. Audit one page only.
3. Write a page spec before code.
4. Use a ShowcaseView when the existing page is visually polluted.
5. Build the page.
6. Capture real browser screenshots.
7. Review the screenshot against the checklist.
8. Commit only after the page passes.

## What this is not

- not a component library
- not a drop-in UI framework
- not a template copier
- not a screenshot generator
- not a promise of first-pass perfection

## Validation

No dependencies are required for the docs-only repo. Run:

```bash
node scripts/validate-skill-structure.js
node scripts/validate-project-design-docs.js D:\workhome\enterprise-ai-ticket-copilot
```

## Open-source intent

This repository is a public showcase of a reusable enterprise SaaS UI design workflow. Keep
project-local references and screenshots in each target project; use this repo as the method
library.

## License

MIT. See `LICENSE`.
