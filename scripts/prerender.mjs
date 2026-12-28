import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');
const siteDataPath = path.join(rootDir, 'src', 'data', 'siteData.json');

const defaultSiteUrl = 'https://mahmoud-khalafallah.vercel.app';
const rawSiteUrl = process.env.VITE_SITE_URL || defaultSiteUrl;
const cleanUrl = rawSiteUrl.replace(/\/+$/, '');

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

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const siteData = JSON.parse(fs.readFileSync(siteDataPath, 'utf-8'));
  const { render } = await import(pathToFileURL(serverEntryPath).href);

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

  // 3. Rewrite site URL inside robots.txt and sitemap.xml if overridden
  if (cleanUrl !== defaultSiteUrl) {
    for (const fileName of ['robots.txt', 'sitemap.xml']) {
      const target = path.join(distDir, fileName);
      if (fs.existsSync(target)) {
        const content = fs.readFileSync(target, 'utf-8').replaceAll(defaultSiteUrl, cleanUrl);
        fs.writeFileSync(target, content, 'utf-8');
      }
    }
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
