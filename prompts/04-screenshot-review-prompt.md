# Screenshot Review Prompt

```text
Role: screenshot reviewer.

Task:
Judge the page only from real browser screenshots.

Project path: <project-path>
Page name: <page-name>
Screenshots: <screenshot-paths>
Reference images: <reference-image-paths>
Skill repo: <repo-root-or-playbook-path>

Read first:
1. screenshot-acceptance-checklist.md
2. ui-style-guide.md
3. page-recipes.md

Output:
1. pass / fail
2. the 3-5 strongest reasons
3. ordered by sidebar / topbar / card / density / logo / layout
4. if fail, say exactly what to fix next
5. no code
6. do not exaggerate missing capabilities
```
