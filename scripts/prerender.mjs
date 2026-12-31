import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { collectNotesFromModules } from '../src/utils/notes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');
const siteDataPath = path.join(rootDir, 'src', 'data', 'siteData.json');

const defaultSiteUrl = 'https://mahmoud-khalafallah.vercel.app';
const rawSiteUrl = process.env.VITE_SITE_URL || defaultSiteUrl;
const parsedSiteUrl = new URL(rawSiteUrl);
if (parsedSiteUrl.protocol !== 'https:') {
  throw new Error('VITE_SITE_URL must use HTTPS.');
}
const cleanUrl = parsedSiteUrl.origin;

function applySeo(html, lang, siteData) {
  const seo = siteData[lang].seo;
  const isAr = lang === 'ar';
  const canonical = isAr ? `${cleanUrl}/ar/` : `${cleanUrl}/`;
  const locale = isAr ? 'ar_EG' : 'en_US';

  let out = html
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${isAr ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${seo.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${seo.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${locale}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${seo.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${seo.description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${seo.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${seo.description}" />`);

  if (cleanUrl !== defaultSiteUrl) {
    out = out.replaceAll(defaultSiteUrl, cleanUrl);
  }
  return out;
}

function escapeXml(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function loadMarkdownNotes() {
  const modules = {};
  for (const lang of ['en', 'ar']) {
    const dir = path.join(rootDir, 'content', 'notes', lang);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      modules[`/content/notes/${lang}/${file}`] = fs.readFileSync(path.join(dir, file), 'utf-8');
    }
  }
  return collectNotesFromModules(modules);
}

function writeNotePage(template, render, routePath, outPath, meta = {}) {
  const { html } = render(routePath);
  const isAr = meta.lang === 'ar';
  const canonical = `${cleanUrl}${routePath}`;
  let out = template
    .replace('<!--app-html-->', html)
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${meta.lang}" dir="${isAr ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeXml(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeXml(meta.description || '')}" />`)
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\s*/g, '')
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeXml(meta.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeXml(meta.description || '')}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);

  if (meta.noindex) {
    out = out.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out, 'utf-8');
  console.log(`Prerendered ${path.relative(rootDir, outPath)} (${(Buffer.byteLength(out, 'utf-8') / 1024).toFixed(1)} KB)`);
}

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const siteData = JSON.parse(fs.readFileSync(siteDataPath, 'utf-8'));
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const notesByLang = loadMarkdownNotes();

  // 1. English root route (/)
  const { html: enAppHtml } = render('/');
  const enOutput = applySeo(template.replace('<!--app-html-->', enAppHtml), 'en', siteData);
  fs.writeFileSync(templatePath, enOutput, 'utf-8');
  console.log(`Prerendered dist/index.html (${(Buffer.byteLength(enOutput, 'utf-8') / 1024).toFixed(1)} KB)`);

  // 2. Arabic route (/ar/)
  const arDir = path.join(distDir, 'ar');
  fs.mkdirSync(arDir, { recursive: true });
  const { html: arAppHtml } = render('/ar/');
  const arOutput = applySeo(template.replace('<!--app-html-->', arAppHtml), 'ar', siteData);
  const arPath = path.join(arDir, 'index.html');
  fs.writeFileSync(arPath, arOutput, 'utf-8');
  console.log(`Prerendered dist/ar/index.html (${(Buffer.byteLength(arOutput, 'utf-8') / 1024).toFixed(1)} KB)`);

  // 2b. Notes index and article routes (generated from content/notes/{en,ar}/*.md)
  writeNotePage(template, render, '/notes/', path.join(distDir, 'notes', 'index.html'), {
    lang: 'en',
    title: 'Notes | Mahmoud KhalafAllah',
    description: 'Short technical notes on bioinformatics, biotechnology, and software.',
    noindex: notesByLang.en.length === 0,
  });
  writeNotePage(template, render, '/ar/notes/', path.join(distDir, 'ar', 'notes', 'index.html'), {
    lang: 'ar',
    title: 'الملاحظات | محمود خلف الله',
    description: 'ملاحظات تقنية قصيرة عن المعلوماتية الحيوية والتقنية الحيوية والبرمجة.',
    noindex: notesByLang.ar.length === 0,
  });

  const extraSitemapUrls = [];
  for (const lang of ['en', 'ar']) {
    const baseRoute = lang === 'ar' ? '/ar/notes/' : '/notes/';
    const baseDir = lang === 'ar' ? path.join(distDir, 'ar', 'notes') : path.join(distDir, 'notes');
    if (notesByLang[lang].length > 0) {
      extraSitemapUrls.push({ loc: `${cleanUrl}${baseRoute}`, priority: '0.7' });
    }
    for (const note of notesByLang[lang]) {
      const route = `${baseRoute}${note.slug}/`;
      writeNotePage(template, render, route, path.join(baseDir, note.slug, 'index.html'), {
        lang,
        title: `${note.title} | ${lang === 'ar' ? 'ملاحظات' : 'Notes'}`,
        description: note.summary || note.title,
        noindex: false,
      });
      extraSitemapUrls.push({ loc: `${cleanUrl}${route}`, lastmod: note.date, priority: '0.6' });
    }
  }

  // 2c. Static 404 page (dist/404.html) served with HTTP 404 by Vercel and static hosts
  const { html: notFoundHtml } = render('/404');
  const notFoundOutput = template
    .replace('<!--app-html-->', notFoundHtml)
    .replace(/<title>[^<]*<\/title>/, '<title>Page Not Found (404) | Mahmoud KhalafAllah</title>')
    .replace(/<link rel="canonical" href="[^"]*" \/>\s*/g, '')
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\s*/g, '')
    .replace(/<meta property="og:url" content="[^"]*" \/>\s*/g, '')
    .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  const notFoundPath = path.join(distDir, '404.html');
  fs.writeFileSync(notFoundPath, notFoundOutput, 'utf-8');
  console.log(`Prerendered dist/404.html (${(Buffer.byteLength(notFoundOutput, 'utf-8') / 1024).toFixed(1)} KB)`);

  // 3. Keep the sitemap and robots file synchronized with every deployment.
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const date = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]));
  const buildDate = `${date.year}-${date.month}-${date.day}`;

  const sitemapPath = path.join(distDir, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    let sitemap = fs.readFileSync(sitemapPath, 'utf-8')
      .replaceAll(defaultSiteUrl, cleanUrl)
      .replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${buildDate}</lastmod>`);
    if (extraSitemapUrls.length > 0) {
      const additions = extraSitemapUrls
        .map((entry) => [
          '  <url>',
          `    <loc>${escapeXml(entry.loc)}</loc>`,
          `    <lastmod>${escapeXml(entry.lastmod || buildDate)}</lastmod>`,
          '    <changefreq>monthly</changefreq>',
          `    <priority>${entry.priority}</priority>`,
          '  </url>',
        ].join('\n'))
        .join('\n');
      sitemap = sitemap.replace('</urlset>', `${additions}\n</urlset>`);
    }
    fs.writeFileSync(sitemapPath, sitemap, 'utf-8');
  }

  const robotsPath = path.join(distDir, 'robots.txt');
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf-8')
      .replaceAll(defaultSiteUrl, cleanUrl)
      .replace(/Sitemap:\s*\S+/i, `Sitemap: ${cleanUrl}/sitemap.xml`);
    fs.writeFileSync(robotsPath, robots, 'utf-8');
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
