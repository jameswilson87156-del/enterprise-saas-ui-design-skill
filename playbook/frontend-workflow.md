# Frontend Workflow

This is the reusable frontend workflow for enterprise SaaS and AI tool screens.

## Step 1: Read the current page only

- Inspect only the page you are about to change.
- Understand its layout, states, and screenshot target.
- Do not start with a full-site refactor.

## Step 2: Read the playbook

Read in this order:

1. `playbook/ui-reference-library.md`
2. `playbook/ui-style-guide.md`
3. `playbook/page-recipes.md`
4. `playbook/screenshot-acceptance-checklist.md`
5. `playbook/frontend-workflow.md`

## Step 3: Write the page spec first

- Define layout, states, and component roles.
- Define screenshot targets.
- Do not write implementation code yet.

## Step 4: Change one page only

- One page per iteration.
- Create a ShowcaseView when a page needs a visual reset.
- Use local demo constants before real APIs.
- Avoid reusing old backend-style components when they pollute the visual language.

## Step 5: Run build

- Verify the page compiles.
- Fix build problems before moving on.

## Step 6: Run screenshots

- Generate real browser screenshots.
- Never use static mock images as final proof.

## Step 7: Review screenshots manually

- Compare against the acceptance checklist.
- Check layout, density, hierarchy, and brand feel.

## Step 8: Commit only when the page passes

- One commit should map to one clean visual loop.
- Do not commit a half-accepted page.

## Step 9: If it fails, keep iterating

- Stay on the same page.
- Do not move to the next page.

## Hard rules

- Do not change multiple pages at once.
- Do not let feature completeness outrank visual fidelity.
- Do not import old admin aesthetics into the new page.
- Do not confuse AI reference images with real screenshots.
- Keep project-local references and screenshots inside the project.

