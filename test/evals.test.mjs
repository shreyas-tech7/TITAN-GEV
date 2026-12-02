import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Each eval case names the test that proves it. This keeps evals/cases.jsonl tied to real tests.
test('every eval case names a test that exists', () => {
  const lines = readFileSync(new URL('../evals/cases.jsonl', import.meta.url), 'utf8').split('\n').filter(Boolean);
  assert.ok(lines.length >= 5 && lines.length <= 10, `expected 5 to 10 cases, got ${lines.length}`);
  const ids = new Set();
  for (const line of lines) {
    const c = JSON.parse(line);
    assert.ok(c.id && !ids.has(c.id), `duplicate or missing id ${c.id}`);
    ids.add(c.id);
    assert.ok(c.case && c.input && c.expected, `case ${c.id} needs case, input and expected`);
    const source = readFileSync(new URL(`../${c.test.file}`, import.meta.url), 'utf8');
    assert.ok(source.includes(`test('${c.test.name}'`), `case ${c.id} names a missing test: ${c.test.name}`);
  }
});
