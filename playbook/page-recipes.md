# Page Recipes

Use these recipes to decide what each page should contain before implementation.

## 1. Dashboard

### Structure

- Sidebar
- Topbar
- KPI cards
- Workflow overview
- Provider status
- Recent tickets
- Activity timeline

### Must include

- daily ticket volume or queue pressure
- human review pressure
- provider / fallback state
- recent activity
- recent status changes or audit events

### Avoid

- large hero sections
- empty space without purpose
- explanation text that pushes the dashboard below the fold

## 2. Ticket Workbench

### Structure

- left nav
- single topbar
- left queue
- center detail
- right Copilot / RAG / Human Review

### Must include

- ticket queue
- current ticket title and summary
- priority / status / source / requester / assignee
- status timeline
- classification suggestion
- priority judgment
- similar tickets
- RAG references
- reply draft
- risk notes
- human review actions

### Avoid

- duplicate topbars
- too many tabs
- panels without ticket semantics

## 3. Trace

### Structure

- workflow step list
- step detail
- provider call
- tool call
- JSON input/output
- logs
- status history

### Must include

- ticketId / traceId / runId
- current step
- generation record summary
- provider / model / fallback
- collapsible JSON

### Avoid

- developer-tool dump screens
- walls of ungrouped logs

## 4. Knowledge / RAG

### Structure

- document list
- chunk list
- search / keyword hits
- reference preview
- related tickets
- citation evidence

### Must include

- title
- sourcePath
- hit keywords
- relevance
- snippet
- related tickets

### Avoid

- vector-database admin visuals
- white tables
- search-engine-result-only pages

## 5. Human Review

### Structure

- review queue
- AI draft
- risk reason
- knowledge references
- reviewer comment
- Approve / Request Changes / Reject

### Must include

- evidence chain
- next action
- reviewer / decision / reviewedAt
- review buttons visible at the decision point

### Avoid

- empty approval forms
- decision screens without context

## 6. Provider / Settings

### Structure

- provider status
- local fallback
- API key boundary
- model config
- feature flags
- safety notes

### Must include

- local-rule fallback
- OpenAI-compatible boundary
- validation state or validation docs

### Avoid

- implying production verification without evidence
- showing API keys

## 7. Showcase View

Use a ShowcaseView when a page needs a visual reset:

- one page only
- local demo constants first
- focus on visual fidelity
- connect to real APIs later

