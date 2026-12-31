/**
 * Pure, zero-dependency Markdown + frontmatter utilities for Notes.
 * Shared across the browser app, SSR, scripts/prerender.mjs, and unit tests.
 */

const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const sanitizeUrl = (escapedUrl = '') => {
  const trimmed = String(escapedUrl).trim();
  if (/^(https?:\/\/|mailto:|\/|#)/i.test(trimmed)) return trimmed;
  return '';
};

const renderInline = (raw = '') => {
  // Split around inline code spans so inner characters are never reformatted.
  const parts = String(raw).split(/(`[^`]+`)/g);
  return parts.map((part) => {
    if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
      return `<code class="font-mono text-[0.9em] px-1.5 py-0.5 rounded surface-inset">${escapeHtml(part.slice(1, -1))}</code>`;
    }

    let text = escapeHtml(part);

    // Links: [label](url) — allow only safe protocols (url is already HTML-escaped).
    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const safe = sanitizeUrl(url);
      if (!safe) return label;
      const isExternal = /^https?:\/\//i.test(safe);
      const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${safe}" class="accent-sky underline underline-offset-4 hover:accent-teal-text"${extra}>${label}</a>`;
    });

    // Bold then italic.
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold ink-primary">$1</strong>');
    text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return text;
  }).join('');
};

export const parseFrontmatter = (raw = '') => {
  const text = String(raw).replace(/^\uFEFF/, '');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: text.trim() };

  const meta = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let val = kv[2].trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else if (/^(true|false)$/i.test(val)) {
      meta[key] = val.toLowerCase() === 'true';
    } else {
      val = val.replace(/^['"]|['"]$/g, '');
      meta[key] = val;
    }
  }

  return { meta, body: match[2].trim() };
};

export const slugFromPath = (filePath = '') => {
  const base = String(filePath).split(/[\\/]/).pop() || '';
  return base.replace(/\.md$/i, '').replace(/[^a-zA-Z0-9-_]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
};

export const renderMarkdown = (markdown = '') => {
  const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inCode = false;
  let codeLines = [];
  let listType = null;
  let paragraph = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push(`<p class="ink-secondary leading-relaxed">${renderInline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };

  const closeList = () => {
    if (!listType) return;
    html.push(listType === 'ul' ? '</ul>' : '</ol>');
    listType = null;
  };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushParagraph();
      closeList();
      if (!inCode) {
        inCode = true;
        codeLines = [];
      } else {
        inCode = false;
        html.push(`<pre class="surface-inset border border-subtle-theme rounded-xl p-4 overflow-x-auto text-xs sm:text-sm font-mono ink-primary" dir="ltr"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      closeList();
      continue;
    }

    const heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      const cls = level === 1
        ? 'text-2xl sm:text-3xl font-heading font-bold ink-primary mt-6'
        : level === 2
          ? 'text-xl sm:text-2xl font-heading font-bold ink-primary mt-6'
          : 'text-lg font-bold ink-primary mt-4';
      html.push(`<h${level} class="${cls}">${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph();
      closeList();
      html.push(`<blockquote class="glass-panel p-4 border-s-4 border-s-blue-400 bg-teal-soft italic ink-primary">${renderInline(trimmed.slice(2))}</blockquote>`);
      continue;
    }

    const ul = trimmed.match(/^[-*]\s+(.*)$/);
    if (ul) {
      flushParagraph();
      if (listType !== 'ul') {
        closeList();
        html.push('<ul class="list-disc ps-6 space-y-1.5 ink-secondary">');
        listType = 'ul';
      }
      html.push(`<li>${renderInline(ul[1])}</li>`);
      continue;
    }

    const ol = trimmed.match(/^\d+\.\s+(.*)$/);
    if (ol) {
      flushParagraph();
      if (listType !== 'ol') {
        closeList();
        html.push('<ol class="list-decimal ps-6 space-y-1.5 ink-secondary">');
        listType = 'ol';
      }
      html.push(`<li>${renderInline(ol[1])}</li>`);
      continue;
    }

    closeList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  closeList();
  if (inCode) {
    html.push(`<pre class="surface-inset border border-subtle-theme rounded-xl p-4 overflow-x-auto text-xs sm:text-sm font-mono ink-primary" dir="ltr"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
  }

  return html.join('\n');
};

export const collectNotesFromModules = (modules = {}) => {
  const byLang = { en: [], ar: [] };

  for (const [filePath, raw] of Object.entries(modules)) {
    const match = filePath.match(/\/content\/notes\/(en|ar)\/([^/]+)\.md$/i);
    if (!match) continue;
    const lang = match[1].toLowerCase();
    const slug = slugFromPath(match[2]);
    if (!slug) continue;

    const { meta, body } = parseFrontmatter(raw);
    if (meta.draft === true) continue;
    if (!meta.title || typeof meta.title !== 'string') continue;

    byLang[lang].push({
      lang,
      slug,
      title: meta.title,
      date: typeof meta.date === 'string' ? meta.date : '',
      summary: typeof meta.summary === 'string' ? meta.summary : '',
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      body,
      html: renderMarkdown(body),
    });
  }

  for (const lang of ['en', 'ar']) {
    byLang[lang].sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.slug.localeCompare(b.slug));
  }

  return byLang;
};
