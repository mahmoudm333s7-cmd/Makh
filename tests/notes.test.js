import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  collectNotesFromModules,
  parseFrontmatter,
  renderMarkdown,
  slugFromPath,
} from '../src/utils/notes.js';

test('parseFrontmatter reads title, date, summary, tags, and draft flag', () => {
  const raw = `---
title: RNA-seq Note
date: 2027-01-10
summary: Checking paired designs.
tags: [RNA-seq, DESeq2]
draft: false
---

# Heading

Body text.`;
  const { meta, body } = parseFrontmatter(raw);
  assert.equal(meta.title, 'RNA-seq Note');
  assert.equal(meta.date, '2027-01-10');
  assert.equal(meta.summary, 'Checking paired designs.');
  assert.deepEqual(meta.tags, ['RNA-seq', 'DESeq2']);
  assert.equal(meta.draft, false);
  assert.match(body, /^# Heading/);
});

test('renderMarkdown converts blocks safely and escapes raw HTML and javascript URLs', () => {
  const md = [
    '## Section',
    '',
    'Hello **world** with `ATG` and <script>alert(1)</script>.',
    '',
    '- [Safe](https://example.com)',
    '- [Bad](javascript:alert(1))',
    '',
    '```python',
    'print("<tag>")',
    '```',
  ].join('\n');
  const html = renderMarkdown(md);
  assert.match(html, /<h2[^>]*>Section<\/h2>/);
  assert.match(html, /<strong[^>]*>world<\/strong>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>/i);
  assert.match(html, /href="https:\/\/example\.com"/);
  assert.doesNotMatch(html, /javascript:/i);
  assert.match(html, /print\(&quot;&lt;tag&gt;&quot;\)/);
});

test('collectNotesFromModules filters drafts, sorts newest first, and extracts slugs', () => {
  const modules = {
    '/content/notes/en/older-note.md': '---\ntitle: Older\ndate: 2026-01-01\n---\nOld',
    '/content/notes/en/newer-note.md': '---\ntitle: Newer\ndate: 2027-02-01\n---\nNew',
    '/content/notes/en/draft-note.md': '---\ntitle: Hidden\ndate: 2027-03-01\ndraft: true\n---\nDraft',
    '/content/notes/ar/arabic-note.md': '---\ntitle: ملاحظة\ndate: 2027-01-15\n---\nنص',
  };
  const collected = collectNotesFromModules(modules);
  assert.deepEqual(collected.en.map((n) => n.slug), ['newer-note', 'older-note']);
  assert.deepEqual(collected.ar.map((n) => n.slug), ['arabic-note']);
  assert.equal(slugFromPath('/content/notes/en/My First Note.md'), 'my-first-note');
});

test('repository ships with zero published notes so the section stays hidden', () => {
  for (const lang of ['en', 'ar']) {
    const dir = path.resolve(process.cwd(), 'content', 'notes', lang);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
    assert.deepEqual(files, [], `Expected no pre-written .md articles in content/notes/${lang}`);
  }
});
