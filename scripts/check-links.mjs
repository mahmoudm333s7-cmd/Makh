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

// Verify prerendered outputs exist when dist/ is present
const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  for (const rel of ['index.html', 'ar/index.html', 'sitemap.xml', 'robots.txt']) {
    const p = path.join(distDir, rel);
    if (!fs.existsSync(p)) {
      broken.push(`dist/${rel} missing`);
    }
  }
}

if (warnings.length > 0) {
  console.log('Warnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (broken.length > 0) {
  console.error('Broken local asset links detected:');
  for (const b of broken) console.error(`  - ${b}`);
  process.exit(1);
}

console.log('All required local asset links and prerendered outputs verified.');
