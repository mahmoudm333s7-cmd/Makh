import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const siteDataPath = path.join(rootDir, 'src', 'data', 'siteData.json');
const siteData = JSON.parse(fs.readFileSync(siteDataPath, 'utf-8'));

const broken = [];
const warnings = [];
const contentErrors = [];
const expectedSiteUrl = new URL(process.env.VITE_SITE_URL || 'https://mahmoud-khalafallah.vercel.app').origin;

function checkLocalAsset(ref, label, optional = false) {
  if (!ref || !ref.startsWith('/')) return;
  const cleanRef = ref.split('?')[0].split('#')[0];
  const fullPath = path.join(publicDir, cleanRef.replace(/^\/+/, ''));
  if (!fs.existsSync(fullPath)) {
    if (optional) {
      warnings.push(`${label}: ${ref} (optional, handled gracefully at build time)`);
    } else {
      broken.push(`${label}: ${ref}`);
    }
  }
}

for (const lang of ['en', 'ar']) {
  const data = siteData[lang];
  checkLocalAsset(data.hero?.cvUrl, `${lang}.hero.cvUrl`, true);

  for (const proj of data.projects?.items || []) {
    checkLocalAsset(proj.fileUrl, `${lang}.projects[${proj.title}].fileUrl`);
    checkLocalAsset(proj.previewImage, `${lang}.projects[${proj.title}].previewImage`);
  }
  for (const rep of data.reports?.items || []) {
    checkLocalAsset(rep.fileUrl, `${lang}.reports[${rep.title}].fileUrl`);
  }
  for (const pub of data.publications?.items || []) {
    checkLocalAsset(pub.link, `${lang}.publications[${pub.title}].link`);
  }
  for (const grp of ['items', 'otherItems']) {
    for (const cert of data.certificates?.[grp] || []) {
      checkLocalAsset(cert.fileUrl, `${lang}.certificates.${grp}[${cert.title}].fileUrl`);
    }
  }
}

// Validate that the public tools section stays complete and bilingual.
const englishTools = siteData.en?.tools?.items || [];
const arabicTools = siteData.ar?.tools?.items || [];
if (englishTools.length !== 9 || arabicTools.length !== englishTools.length) {
  contentErrors.push('Expected nine matching English and Arabic bioinformatics tool entries.');
}
for (const [index, tool] of englishTools.entries()) {
  const translated = arabicTools[index];
  if (!tool.repoUrl || !/^https:\/\/github\.com\//i.test(tool.repoUrl)) {
    contentErrors.push(`English tool ${tool.title || index + 1} must link to a GitHub repository.`);
  }
  if (!translated || translated.title !== tool.title) {
    contentErrors.push(`Arabic tool entry ${index + 1} does not match its English repository.`);
  }
  for (const [lang, entry] of [['en', tool], ['ar', translated]]) {
    if (!entry?.caseStudy?.workflow?.length || !entry?.caseStudy?.outputs?.length || !entry?.caseStudy?.verification) {
      contentErrors.push(`${lang} case study for ${tool.title || index + 1} is incomplete.`);
    }
  }
}
for (const lang of ['en', 'ar']) {
  for (const category of siteData[lang]?.skills?.categories || []) {
    for (const skill of category.items || []) {
      if (Object.prototype.hasOwnProperty.call(skill, 'proficiency')) {
        contentErrors.push(`${lang} skill ${skill.name} still contains an unsupported percentage score.`);
      }
    }
  }
  for (const item of siteData[lang]?.skills?.legend || []) {
    if (Object.prototype.hasOwnProperty.call(item, 'pct')) {
      contentErrors.push(`${lang} skill legend still contains a percentage score.`);
    }
  }
}

// Verify prerendered outputs exist when dist/ is present
const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  for (const rel of ['index.html', 'ar/index.html', 'notes/index.html', 'ar/notes/index.html', '404.html', 'sitemap.xml', 'robots.txt']) {
    const p = path.join(distDir, rel);
    if (!fs.existsSync(p)) {
      broken.push(`dist/${rel} missing`);
    }
  }


  const seoRoutes = [
    ['index.html', expectedSiteUrl + '/'],
    ['ar/index.html', expectedSiteUrl + '/ar/'],
  ];

  for (const [fileName, canonical] of seoRoutes) {
    const htmlPath = path.join(distDir, fileName);
    if (!fs.existsSync(htmlPath)) continue;
    const html = fs.readFileSync(htmlPath, 'utf-8');
    if (!html.includes('<link rel="canonical" href="' + canonical + '" />')) {
      broken.push('dist/' + fileName + ' has an unexpected canonical URL');
    }
    if (!html.includes('<meta property="og:image" content="' + expectedSiteUrl + '/og-image.png?v=2" />')) {
      broken.push('dist/' + fileName + ' has an unexpected Open Graph image URL');
    }
  }

  const sitemapPath = path.join(distDir, 'sitemap.xml');
  const robotsPath = path.join(distDir, 'robots.txt');
  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
    if (!sitemap.includes('<loc>' + expectedSiteUrl + '/</loc>') || !sitemap.includes('<loc>' + expectedSiteUrl + '/ar/</loc>')) {
      broken.push('dist/sitemap.xml does not list both canonical language routes');
    }
  }
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf-8');
    if (!robots.includes('Sitemap: ' + expectedSiteUrl + '/sitemap.xml')) {
      broken.push('dist/robots.txt does not reference the canonical sitemap');
    }
  }
}

if (warnings.length > 0) {
  console.log('Warnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (contentErrors.length > 0) {
  console.error('Portfolio content validation failed:');
  for (const error of contentErrors) console.error(`  - ${error}`);
  process.exit(1);
}

if (broken.length > 0) {
  console.error('Broken local asset links detected:');
  for (const b of broken) console.error(`  - ${b}`);
  process.exit(1);
}

console.log('All required local asset links and prerendered outputs verified.');
