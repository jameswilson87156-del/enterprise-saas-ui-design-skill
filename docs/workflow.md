# Workflow

This repository is designed for screenshot-driven frontend work.

## Standard loop

1. Read the current page only.
2. Read `research/source-map.md`.
3. Read the playbook files.
4. Write the page spec before implementation.
5. Decide whether to patch the existing page or create a ShowcaseView.
6. Change one page only.
7. Run the build.
8. Capture real browser screenshots.
9. Review the screenshot manually.
10. Commit only after the page passes.

## Key rules

- Do not change multiple pages at once.
- Do not optimize for feature completeness before visual quality.
- Do not reuse polluted backend-style components when a reset is needed.
- Do not confuse AI-generated references with real screenshots.

## Recommended order

1. design audit
2. page spec
3. implementation
4. build
5. screenshot capture
6. screenshot review
7. commit
