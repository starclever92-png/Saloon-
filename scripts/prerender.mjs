import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const prerenderDir = path.join(rootDir, '.prerender');
const htmlPath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(prerenderDir, 'entry-server.js');

function escapeHtmlAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function run() {
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing built HTML file at ${htmlPath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(htmlPath, 'utf-8');
  const rootMarker = /<div id="root">\s*<\/div>/;
  if (!rootMarker.test(template)) {
    throw new Error('Could not find empty <div id="root"></div> mount point in dist/index.html');
  }

  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  if (!appHtml || !appHtml.trim()) {
    throw new Error('Pre-render returned empty HTML');
  }

  let outputHtml = template.replace(rootMarker, () => `<div id="root">${appHtml}</div>`);

  // Upgrade og:image / twitter:image to absolute URLs and add canonical + og:url
  // only when a real deployment URL is provided (Netlify sets URL; Cloudflare Pages sets CF_PAGES_URL).
  const candidateUrl = (
    process.env.SITE_URL ||
    process.env.VITE_SITE_URL ||
    process.env.URL ||
    process.env.CF_PAGES_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');

  if (/^https?:\/\/[^/\s]+/i.test(candidateUrl)) {
    const safeSiteUrl = escapeHtmlAttr(candidateUrl);
    const safeOgImageUrl = escapeHtmlAttr(`${candidateUrl}/og-image.jpg`);

    outputHtml = outputHtml.replace(
      /(<meta\s+(?:property="og:image"|name="twitter:image")\s+content=")\/og-image\.jpg(")/g,
      `$1${safeOgImageUrl}$2`
    );

    const urlTags = [
      `    <link rel="canonical" href="${safeSiteUrl}/" />`,
      `    <meta property="og:url" content="${safeSiteUrl}/" />`,
    ].join('\n');

    outputHtml = outputHtml.replace('</head>', () => `${urlTags}\n  </head>`);
  }

  fs.writeFileSync(htmlPath, outputHtml, 'utf-8');
  fs.rmSync(prerenderDir, { recursive: true, force: true });

  const sizeKb = (Buffer.byteLength(outputHtml, 'utf-8') / 1024).toFixed(1);
  console.log(`Pre-rendered dist/index.html (${sizeKb} KB)`);
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
