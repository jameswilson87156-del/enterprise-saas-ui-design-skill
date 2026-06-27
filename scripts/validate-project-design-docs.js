#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const target = process.argv[2];

if (!target) {
  console.error('Usage: node scripts/validate-project-design-docs.js <project-path>');
  process.exit(1);
}

const absTarget = path.resolve(target);
const checks = [
  'docs/design/references',
  'docs/images',
  'README.md',
];

let failed = false;

if (!fs.existsSync(absTarget)) {
  console.error(`TARGET_MISSING ${absTarget}`);
  process.exit(1);
}

for (const rel of checks) {
  const abs = path.join(absTarget, rel);
  if (fs.existsSync(abs)) {
    console.log(`FOUND ${rel}`);
  } else {
    console.warn(`WARN missing ${rel}`);
  }
}

console.log('Design docs validation completed.');
