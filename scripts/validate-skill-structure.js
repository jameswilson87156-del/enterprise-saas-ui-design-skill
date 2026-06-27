#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = process.cwd();

const requiredFiles = [
  'README.md',
  'SKILL.md',
  '.gitignore',
  'LICENSE',
  'research/README.md',
  'research/source-map.md',
  'playbook/ui-reference-library.md',
  'playbook/ui-style-guide.md',
  'playbook/page-recipes.md',
  'playbook/screenshot-acceptance-checklist.md',
  'playbook/frontend-workflow.md',
  'prompts/01-design-audit-prompt.md',
  'prompts/02-page-spec-prompt.md',
  'prompts/03-showcase-view-prompt.md',
  'prompts/04-screenshot-review-prompt.md',
  'prompts/05-page-by-page-refactor-prompt.md',
  'prompts/06-visual-regression-prompt.md',
  'examples/README.md',
  'examples/enterprise-ticket-rag-copilot/README.md',
  'examples/enterprise-ticket-rag-copilot/before-notes.md',
  'examples/enterprise-ticket-rag-copilot/reference-notes.md',
  'examples/enterprise-ticket-rag-copilot/after-notes.md',
  'examples/enterprise-ticket-rag-copilot/screenshot-review.md',
  'docs/usage.md',
  'docs/install.md',
  'docs/workflow.md',
  'docs/faq.md',
  'docs/resume-positioning.md',
];

const forbidden = [
  'node_modules',
  'dist',
  'target',
  '.env',
];

let failed = false;

for (const rel of requiredFiles) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) {
    console.error(`MISSING ${rel}`);
    failed = true;
  }
}

for (const rel of forbidden) {
  const abs = path.join(root, rel);
  if (fs.existsSync(abs)) {
    console.error(`FORBIDDEN_PRESENT ${rel}`);
    failed = true;
  }
}

if (failed) {
  process.exitCode = 1;
  console.error('Structure validation failed.');
} else {
  console.log('Structure validation passed.');
}
