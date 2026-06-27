# Source Map and Research Notes

Checked on: 2026-06-27

## 1. Research scope

This map covers four source groups:

- open-source dashboard and admin UI resources
- real SaaS and AI product UI references
- design system and token references
- AI coding agent workflow patterns

## 2. GitHub UI resources

| Resource | URL | Stack | License | Stars | Borrow | Do not borrow | Vue + CSS adaptation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TailAdmin React | https://github.com/TailAdmin/free-react-tailwind-admin-dashboard | React 19, TypeScript, Tailwind CSS v4 | MIT | 1198 | deep admin shell, dark mode, dashboard density, status cards, AI dashboard variation | React implementation, Tailwind class structure, template routing | keep shell rhythm, dense cards, and obvious active states in local Vue sections |
| Tailwind-Admin | https://github.com/Tailwind-Admin/free-tailwind-admin-dashboard-template | React, Next.js, Angular, Vue, TanStack Start, Tailwind CSS, shadcn UI | MIT | 223 | multi-framework layout language, sidebar/topbar structure, SaaS/CRM dashboard organization | project scaffolding, framework-specific code, install flow | translate layout tracks into Vue grid regions and CSS tokens only |
| satnaing/shadcn-admin | https://github.com/satnaing/shadcn-admin | React, Vite, TypeScript, shadcn/ui | MIT | 12457 | command search, minimal topbar, card hierarchy, modern dashboard shell | shadcn component code, React router setup, exact component tree | keep topbar light and hierarchy crisp with local Vue components |
| shadcnspace/shadcnspace | https://github.com/shadcnspace/shadcnspace | React, Tailwind CSS, Radix UI, Base UI | MIT | 622 | blocks, reusable card composition, dashboard kits, system-first layout language | block code, CLI flow, copied sections | think in reusable blocks and unified tokens, then rebuild with Vue/CSS |
| Ticketfy | https://github.com/Pymmdrza/ticketfy | React, TypeScript, Tailwind CSS | MIT | 8 | support-ticket semantics, queue, filters, notifications, admin actions | app state, React implementation, business logic | make ticket rows and right-side actions feel support-native in Vue |
| Admin One | https://github.com/justboil/admin-one-tailwind | HTML, CSS, Tailwind CSS | MIT | unknown | classic but clean dashboard rhythm, no-framework layout discipline | raw HTML snippets, exact markup | useful as a baseline for dense HTML/CSS shells in a simple Vue app |
| Arco Design Pro | https://github.com/arco-design/arco-design-pro-vue | Vue, Arco Design | MIT | 1775 | enterprise-level app layout language, form/table density, Vue-first admin patterns | Arco source code, build scripts, exact component usage | borrow enterprise layout discipline, not component code |
| Ant Design Pro | https://github.com/ant-design/ant-design-pro | React, Ant Design, Umi | MIT | 38458 | enterprise workflow semantics, table/detail patterns, permission-heavy admin structure | Umi stack, component implementation, full template wiring | use for enterprise workflow logic and dense control surfaces in Vue-style layout |
| Vue Vben Admin | https://github.com/vbenjs/vue-vben-admin | Vue 3, Vite, TypeScript, Monorepo, shadcn UI | MIT | 32760 | high-scale Vue shell, permissions, theming, command/search feel | monorepo complexity, framework-specific helpers, exact store patterns | benchmark a polished Vue enterprise shell and reproduce the density, not the stack |
| Soybean Admin | https://github.com/soybeanjs/soybean-admin | Vue 3, Vite, TypeScript, Naive UI, UnoCSS | MIT | 14528 | elegant Vue admin style, theme polish, modern enterprise density | full stack scaffolding, specific framework glue | use for clean Vue-native density, color discipline, and shell proportion |

## 3. Product UI references

| Product | Category | URL | Borrow | Do not borrow | Vue + CSS adaptation |
| --- | --- | --- | --- | --- | --- |
| Linear | Product tool / issue workflow | https://linear.app/ | fast navigation, low-noise hierarchy, AI-aware workflows, strong command feel | branding, exact interactions, hidden implementation detail | remove noise before adding color in dashboard and workbench shells |
| Vercel | Platform dashboard | https://vercel.com/design | restrained craft, brand-first shell, crisp navigation, polished dashboard motion | exact typography system, internal implementation | make the platform shell feel premium without being loud |
| OpenAI Platform | AI developer platform | https://platform.openai.com/ and https://developers.openai.com/api/docs | workspace framing, docs plus product hybrid, search-first help, explicit tool boundaries | product claims beyond implemented features | show visible evidence and clear boundaries in provider and prompt views |
| Datadog | Observability platform | https://www.datadoghq.com/product/ | interactive dashboards, dense metrics, slicing, strong operational semantics | decorative charts without operational value | use real operational density, not decorative charts |
| Grafana | Observability platform | https://grafana.com/ and https://grafana.com/grafana/dashboards/ | panel density, query-driven views, assistant surfaces, evidence-first information design | generic log dumps | make traces and logs read like evidence |
| Retool | Internal tools platform | https://retool.com/ and https://retool.com/ai | production-ready app shell, configurable controls, secure-by-default positioning | code and implementation specifics | controls must look operational and configurable |
| Supabase | Backend platform / studio | https://supabase.com/ and https://supabase.com/docs | split between database, auth, storage, docs, and dashboard tools | implying backend work that does not exist | show product boundaries and editable evidence in settings pages |
| Clerk | Auth and user management | https://clerk.com/ and https://clerk.com/docs/guides/users/managing | user management clarity, role and permission surfaces, simple admin language | hidden permission complexity | make permissions readable in one glance |
| Sentry | Error and performance monitoring | https://sentry.io/ and https://docs.sentry.io/product/issues/issue-details/performance-issues/ | issue detail hierarchy, context, performance evidence | loose event streams without context | layer evidence clearly in trace and alert views |
| Langfuse | LLM observability | https://langfuse.com/ and https://langfuse.com/docs/observability/overview | token, cost, latency, prompt evaluation, trace semantics | fake observability claims | give AI observability dedicated semantics |
| Intercom Inbox | Support inbox | https://www.intercom.com/helpdesk/inbox | omnichannel queue, shared workspace, AI assistance, customer context | multi-inbox clutter | keep one inbox and one action path |
| Zendesk | Service platform | https://www.zendesk.com/ | service platform framing, agent-centric flow, helpdesk maturity | empty forms without context | queue, SLA, escalation, and action area must be visible |
| Freshdesk | Customer service platform | https://www.freshworks.com/freshdesk/ | ticketing, KB, analytics, support automation | support surfaces detached from knowledge | connect tickets and knowledge in the same shell |
| Jira Service Management | Service desk | https://www.atlassian.com/software/jira/service-management | request intake, prioritization, automation, SLA visibility | workflow-heavy pages without clear priority | make pressure and process visible |
| Notion | Workspace product | https://www.notion.com/ and https://www.notion.com/product/notion-for-design | shared workspace model, connected docs, flexible but calm structure | over-decorated documentation pages | make the repo feel like a working system |
| Raycast | Command launcher | https://www.raycast.com/ | command palette speed, aliasing, terse interaction | slow or noisy command controls | make topbar search instant and compact |
| Stripe Dashboard | Payments dashboard | https://dashboard.stripe.com/ and https://docs.stripe.com/dashboard/basics | "simple easy, complex possible", configurable depth, broad enterprise user base | implying direct product access if login is required | use progressive disclosure for complex control surfaces |

## 4. Design system references

| Design system | URL | Borrow | Token or component insight | Vue + CSS adaptation |
| --- | --- | --- | --- | --- |
| shadcn/ui | https://ui.shadcn.com/ and https://github.com/shadcn-ui/ui | copy-and-customize model, component distribution, build-your-own philosophy | flat-file component ownership, small primitives, strong composability | use composition and local ownership, not monolithic abstractions |
| Radix UI | https://www.radix-ui.com/ | accessible primitives, behavior first, strong developer experience | dialog, dropdown, portal, focus management | rebuild behavior with accessible Vue primitives and local focus handling |
| Tailwind CSS theme variables | https://tailwindcss.com/docs/theme | design tokens as theme variables | color, spacing, radius, shadow, breakpoints | define CSS variables explicitly so the UI does not drift |
| Ant Design | https://ant.design/docs/spec/introduce/ | enterprise design values and practical guidance | natural, certain, meaningful, growing | use enterprise structure, not decorative flair |
| Carbon | https://carbondesignsystem.com/ | structured enterprise content, open-source design system discipline | dense content, clear hierarchy, measurable spacing | use measurable spacing and clear content hierarchy |
| Fluent 2 | https://fluent2.microsoft.design/ | collaboration-friendly enterprise surfaces | calm layouts, system behavior, Microsoft 365 feel | useful for broad collaboration tools and admin surfaces |
| Atlassian Design System | https://atlassian.design/ | context-rich enterprise design, AI-era system thinking | connected context, task-first UI, strong documentation culture | context matters as much as the widgets |
| Material Design 3 | https://m3.material.io/ | adaptable systems, color, shape, motion guidance | stateful surfaces, shape tokens, dynamic color | use consistent elevation and shape behavior |
| Vercel Design | https://vercel.com/design | craft, restraint, brand precision, Geist design language | tight typography, calm surfaces, clear web interface guidance | premium UI can still stay quiet and sharp |

## 5. AI coding agent workflow references

The workflow pattern that keeps AI frontend work from drifting is:

1. design audit
2. page spec
3. ShowcaseView or page reset
4. build
5. real browser screenshots
6. manual screenshot review
7. one-page iteration
8. commit only after pass

## 6. Common failure patterns

- ordinary backend look with dark colors only
- white-table dashboards dressed up with a new palette
- pill soup and tag clutter
- duplicate topbars
- too many pages changed at once
- weak or placeholder-like logo treatment
- card soup without clear hierarchy
- AI reference images treated as real screenshots
- capabilities exaggerated beyond what is implemented
- screenshot review skipped or informal

## 7. Extracted skill principles

1. Read source material before code.
2. Keep one page in focus.
3. Write the page spec first.
4. Prefer a ShowcaseView when the old shell is polluted.
5. Use local demo constants before real APIs.
6. Treat AI references as hierarchy guidance only.
7. Use screenshots as the acceptance artifact.
8. Keep the topbar single-layered.
9. Keep the sidebar readable and branded.
10. Make the first screen task-oriented.
11. Use density on purpose.
12. Do not let empty space waste the fold.
13. Do not reuse old admin aesthetics for new workbenches.
14. Make trace views evidence-first.
15. Make knowledge views citation-first.
16. Make review screens decision-first.
17. Make provider screens boundary-first.
18. Use tokens instead of ad hoc styling.
19. Keep feature claims tied to verified implementation.
20. Commit only after the screenshot passes.
