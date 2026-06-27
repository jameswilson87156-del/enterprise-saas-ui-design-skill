# UI Reference Library

This playbook stores reusable visual references for enterprise SaaS and AI tool frontends.
Use it to set layout, hierarchy, density, and atmosphere before any implementation work.

## Use rules

- Use reference images to shape layout and information hierarchy.
- Never treat AI-generated images as real screenshots.
- Borrow composition and density, not source code.
- Keep project-local references and screenshots inside each project.

## 1. AI-generated visual references

Use these as the first visual anchor:

- dashboard overviews
- ticket workbenches
- trace / evidence chains
- knowledge / RAG pages
- human review flows

Do not use them for:

- proof of implementation
- code reuse
- production claims

Convert them by:

- reading structure before color
- mapping the main work area first
- keeping the first screen task-oriented
- using ShowcaseView when the page needs a visual reset

## 2. TailAdmin

- Source: TailAdmin / free-react-tailwind-admin-dashboard
- Borrow: deep admin shell, sidebar hierarchy, dashboard card density, status cards
- Do not borrow: React / Tailwind implementation, component code, template structure
- Convert to Vue + CSS: reuse shell rhythm, card spacing, and side-nav density

## 3. Tailwind-Admin

- Source: Tailwind-Admin / free-tailwind-admin-dashboard-template
- Borrow: SaaS / CRM / data-dashboard layout language
- Do not borrow: full template project, install flow, source code
- Convert to Vue + CSS: translate the page organization into local components and grid tracks

## 4. satnaing/shadcn-admin

- Source: satnaing/shadcn-admin
- Borrow: Vite dashboard shell, topbar, command search, card hierarchy
- Do not borrow: React / shadcn source, router setup, component library code
- Convert to Vue + CSS: keep the topbar minimal and the hierarchy crisp

## 5. Ticketfy

- Source: Pymmdrza/ticketfy
- Borrow: support-ticket semantics, queue, status filters, priority, notifications, action areas
- Do not borrow: React implementation, state management, code structure
- Convert to Vue + CSS: strengthen the ticket row, filters, priority chips, and action affordances

## 6. shadcnspace

- Source: shadcnspace / shadcnspace
- Borrow: dashboard blocks, card composition, settings and data-display block patterns
- Do not borrow: blocks, install flow, source code
- Convert to Vue + CSS: think in blocks first, then unify tokens and spacing

## 7. Competitive screenshots

- Borrow: density, hierarchy, brand feel, action placement
- Do not borrow: branding, copy, assets
- Convert to Vue + CSS: learn where the UI is dense, where it breathes, and where the main task lives

