# Page-By-Page Refactor Prompt

```text
Role: frontend refactor agent.

Task:
Refactor one page only. Keep the scope narrow and visual-first.

Project path: <project-path>
Page name: <page-name>
Current files: <current-file-paths>
Reference images: <reference-image-paths>
Skill repo: <repo-root-or-playbook-path>

Read first:
1. research/source-map.md
2. ui-reference-library.md
3. ui-style-guide.md
4. page-recipes.md
5. screenshot-acceptance-checklist.md
6. frontend-workflow.md

Required actions:
1. inspect the current page
2. write the page spec
3. decide whether to use ShowcaseView
4. implement only this page
5. keep backend untouched
6. do not add dependencies
7. run build
8. run screenshots
9. review screenshots manually

Output:
1. what changed
2. what stayed the same
3. screenshot verdict
4. next fix if it failed
```
