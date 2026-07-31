/* 静的ビルド: _build/pages/* → ルートの .html を生成 ＋ sitemap.xml
   実行: node _build/build.mjs                                     */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { renderPage, SITE } from './chrome.mjs';
import index from './pages/index.mjs';
import subpages from './pages/subpages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [index, ...subpages];

for (const p of pages) {
  writeFileSync(join(root, p.file), renderPage(p), 'utf8');
  console.log('build:', p.file);
}

const today = process.env.BUILD_DATE || '2026-07-31';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.file !== '404.html')
  .map(
    (p) => `  <url>
    <loc>${SITE.origin}/${p.file === 'index.html' ? '' : p.file}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${p.file === 'index.html' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(root, 'sitemap.xml'), sitemap, 'utf8');
console.log('build: sitemap.xml');

writeFileSync(
  join(root, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}/sitemap.xml\n`,
  'utf8'
);
console.log('build: robots.txt');
