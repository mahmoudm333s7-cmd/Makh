import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../src/data/siteData.json', import.meta.url), 'utf8'));

test('tool verification counts agree across languages', () => {
  const counts = lang => data[lang].tools.items.map(({ title, tests = 0, checks = 0, skipped = 0 }) =>
    ({ title, tests, checks, skipped }));
  assert.deepEqual(counts('ar'), counts('en'));
  assert.equal(counts('en').reduce((sum, item) => sum + item.tests + item.checks, 0), 302);
  assert.equal(counts('en').find(item => item.title === 'pathway-enrichment-studio').skipped, 1);
});

test('Arabic content uses consistent Western digits', () => {
  assert.doesNotMatch(JSON.stringify(data.ar), /[٠-٩]/);
});
