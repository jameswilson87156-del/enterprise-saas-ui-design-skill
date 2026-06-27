# UI Style Guide

Enterprise SaaS UI Design favors dark, clear, dense, task-oriented interfaces for dashboards,
AI copilots, workbenches, and evidence-heavy review pages.

## 1. Overall style

- Deep enterprise SaaS
- AI Copilot / Agent / RAG / DevTool vibe
- Clear hierarchy, high density, low noise
- No generic backend look

## 2. Color tokens

### Background / surface

| Token | Value | Use |
| --- | --- | --- |
| `--canvas` | `#07101d` | page background |
| `--canvas-deep` | `#040912` | deepest background |
| `--sidebar` | `#08111f` | sidebar surface |
| `--panel` | `#0c1726` | standard panel |
| `--panel-strong` | `#101f33` | emphasized panel |
| `--border` | `rgba(151, 180, 214, 0.16)` | default border |
| `--border-strong` | `rgba(91, 141, 239, 0.22)` | active border |

### Text

| Token | Value |
| --- | --- |
| `--text-primary` | `#eef5ff` |
| `--text-secondary` | `#c7d5ea` |
| `--text-muted` | `#7e91ab` |

### State

| Token | Value | Use |
| --- | --- | --- |
| `--blue` | `#3d7cff` | primary action, active state |
| `--cyan` | `#21c7d9` | links, trace, info |
| `--green` | `#2bd88f` | success, connected, approved |
| `--orange` | `#ffb45c` | warning, waiting, caution |
| `--red` | `#ff5c7a` | danger, reject, failure |
| `--purple` | `#8b7cf6` | knowledge, RAG, relevance |

### Shape / shadow

- Default radius: `8px`
- Secondary radius: `10px`
- Chips: `6px` to `8px`
- Standard shadow: `0 18px 42px rgba(0, 0, 0, 0.26)`
- Strong shadow: `0 22px 54px rgba(0, 0, 0, 0.36)`
- Glow only for selected / connected / risky / active states

### Typography

- Body: `Aptos, Segoe UI, PingFang SC, Microsoft YaHei, sans-serif`
- Mono: `Cascadia Code, SFMono-Regular, Consolas, monospace`
- Use monospace for IDs, timestamps, confidence values, and logs
- Keep letter spacing at `0`
- Do not scale font size with viewport width

## 3. Layout rules

### Sidebar

- Width: 210px to 238px
- Order: logo -> nav -> boundary state
- Active item must be obvious
- Keep sidebar footer minimal

### Topbar

- One topbar only
- Limit it to search, environment, provider, role, and a few icons
- Height: 56px to 64px
- Do not duplicate status strips inside the page body

### Dashboard

- KPI cards are summaries, not billboards
- Keep activity, workflow, and provider status visible in one screen
- Avoid white tables

### Workbench

- Left queue / center detail / right Copilot
- First screen must show the work item, its context, and the action area
- The right panel owns classification, priority, similar tickets, RAG, drafts, risk, and review

### Trace

- Summarize first, expand later
- Layer step, provider, tool call, and JSON separately

### Knowledge / RAG

- Document list, chunk, keyword hits, reference preview, related tickets
- Do not make it look like a vector-database admin panel

### Human Review

- Evidence first, decision second
- Approve / Request Changes / Reject must be visible without hunting

## 4. Component rules

- Logo: brand-like, not placeholder-like
- Nav item: short, clickable, clear
- Search bar: single row, easy to scan
- Status chip: short semantics only
- KPI card: big number, short description
- Ticket card: title, status, priority, source, time
- Detail panel: clear section hierarchy
- AI assistant panel: suggestions, risk, references, and actions in order
- Timeline: readable event order
- JSON block: collapsible by default
- Review buttons: semantic and direct
- Screenshot layout: one main workflow per screen

## 5. Forbidden

- Generic backend styling
- White-table dashboards
- Large empty regions
- Stacked pill-label clutter
- Duplicate topbars
- Marketing-style landing pages
- Color changes without layout changes
- Refactoring multiple pages at once
- Copying old admin aesthetics into new pages

