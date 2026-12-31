# Notes (Markdown)

Drop your own Markdown notes into:

- `content/notes/en/<slug>.md` → published at `/notes/<slug>/`
- `content/notes/ar/<slug>.md` → published at `/ar/notes/<slug>/`

The **Notes** homepage section, navbar link, prerendered HTML pages, and `sitemap.xml` entries stay hidden until at least one published (non-draft) Markdown note exists.

## Frontmatter format

```md
---
title: Your note title
date: 2027-01-15
summary: A concise one-sentence summary for cards and SEO description.
tags: [Bioinformatics, RNA-seq]
draft: false
---

Write your note here using Markdown headings, lists, links, inline `code`, or fenced code blocks.
```
