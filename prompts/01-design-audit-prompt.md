# Design Audit Prompt

```text
Please act as a senior frontend design reviewer. Audit one page of my project and explain whether it feels like a mature enterprise SaaS / AI console instead of a generic backend admin screen.

Project path: <project-path>
Page name: <page-name>
Source files: <optional-file-paths>
Reference images: <reference-image-paths>
Global playbook: <repo-root-or-playbook-path>

Read first:
1. ui-reference-library.md
2. ui-style-guide.md
3. page-recipes.md
4. screenshot-acceptance-checklist.md
5. frontend-workflow.md

Output:
1. why the page does not match the reference
2. issues ordered by severity
3. grouped by sidebar / topbar / card / density / logo / tokens
4. final audit verdict
5. next-step recommendation only, no code
```

