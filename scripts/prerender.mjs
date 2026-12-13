import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

const rawSiteUrl =
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '');

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const { html: appHtml } = render('/');

  let output = template.replace('<!--app-html-->', appHtml);

  if (rawSiteUrl) {
    const cleanUrl = rawSiteUrl.replace(/\/+$/, '');
    output = output.replaceAll('https://makh.vercel.app', cleanUrl);
    for (const fileName of ['robots.txt', 'sitemap.xml']) {
      const target = path.join(distDir, fileName);
      if (fs.existsSync(target)) {
        const content = fs.readFileSync(target, 'utf-8').replaceAll('https://makh.vercel.app', cleanUrl);
        fs.writeFileSync(target, content, 'utf-8');
      }
    }
  }

  fs.writeFileSync(templatePath, output, 'utf-8');
  fs.rmSync(ssrDir, { recursive: true, force: true });

  const sizeKb = (Buffer.byteLength(output, 'utf-8') / 1024).toFixed(1);
  console.log(`Prerendered dist/index.html (${sizeKb} KB)`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
