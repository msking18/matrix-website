import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { page, head, header, footer, badge, icon } from './lib/layout.mjs';
import { homePage } from './content/home.mjs';
import { featuresPage } from './content/features.mjs';
import { architecturePage } from './content/architecture.mjs';
import { comparePage } from './content/compare.mjs';
import { downloadsPage } from './content/downloads.mjs';
import { changelogPage } from './content/changelog.mjs';
import { docsStart } from './content/docs-start.mjs';
import { docsPlatformA } from './content/docs-platform-a.mjs';
import { docsArchitecture } from './content/docs-architecture.mjs';
import { docsPlatformB } from './content/docs-platform-b.mjs';
import { docsReferenceA } from './content/docs-reference-a.mjs';
import { docsReferenceB } from './content/docs-reference-b.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public');
const DOCS = [...docsStart, ...docsPlatformA, ...docsArchitecture, ...docsPlatformB, ...docsReferenceA, ...docsReferenceB];

async function write(rel, content) {
  const full = join(OUT, rel);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, content, 'utf8');
  return rel;
}

/* ---------- Text helpers for the search index ---------- */
function decodeEntities(s) {
  return s
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
}
function stripHtml(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function buildSearchIndex() {
  const entries = [];
  for (const doc of DOCS) {
    const url = `${doc.slug}.html`;
    const pageText = stripHtml(doc.body);
    entries.push({
      title: doc.title,
      pageTitle: doc.title,
      url,
      text: (doc.lede + ' ' + pageText).slice(0, 600),
    });
    const parts = doc.body.split(/(?=<h[23]\s+id=")/);
    for (const part of parts) {
      const m = part.match(/^<h([23])\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/);
      if (!m) continue;
      const id = m[2];
      const title = stripHtml(m[3]);
      const text = stripHtml(part.slice(m[0].length));
      if (!text) continue;
      entries.push({
        title,
        pageTitle: doc.title,
        url: `${doc.slug}.html#${id}`,
        text: text.slice(0, 900),
      });
    }
  }
  return entries;
}

/* ---------- Docs shell ---------- */
function docsShell(doc, index) {
  const groups = [];
  for (const d of DOCS) {
    let g = groups.find((x) => x.name === d.group);
    if (!g) { g = { name: d.group, items: [] }; groups.push(g); }
    g.items.push(d);
  }
  const prev = DOCS[index - 1];
  const next = DOCS[index + 1];

  const sidebar = `<aside class="docs-sidebar" id="docs-sidebar" data-docs-sidebar data-open="false" aria-label="Documentation navigation">
  <button class="docs-search-trigger" type="button" data-search-open>
    ${icon('search')}<span>Search docs</span><kbd>Ctrl K</kbd>
  </button>
  <nav aria-label="Documentation">
    ${groups.map((g) => `<div class="docs-nav__group">
      <div class="docs-nav__label">${g.name}</div>
      ${g.items.map((d) => `<a class="docs-nav__link" href="${d.slug}.html"${d.slug === doc.slug ? ' aria-current="page"' : ''}><span class="docs-nav__num">${d.num}</span>${d.navTitle}</a>`).join('\n      ')}
    </div>`).join('\n    ')}
  </nav>
  <div class="docs-sidebar__foot"><strong>Matrix Docs · v1.0.0</strong>Reflects the current Matrix release. Roadmap items are marked.</div>
</aside>`;

  const pager = `<nav class="docs-pager" aria-label="Previous and next pages">
    ${prev ? `<a class="prev" href="${prev.slug}.html"><span>← Previous</span><strong>${prev.navTitle}</strong></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${next.slug}.html"><span>Next →</span><strong>${next.navTitle}</strong></a>` : ''}
  </nav>`;

  const body = `<div class="docs-shell">
  ${sidebar}
  <div class="docs-backdrop" data-docs-backdrop data-open="false"></div>
  <div class="docs-main">
    <div class="docs-topbar">
      <button class="docs-topbar__menu" type="button" data-docs-menu aria-expanded="false" aria-controls="docs-sidebar">${icon('menu')} Menu</button>
      <button class="docs-topbar__menu" type="button" data-search-open>${icon('search')} Search</button>
    </div>
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="../index.html">Home</a><span class="sep">/</span>
      <a href="index.html">Docs</a><span class="sep">/</span>
      <span>${doc.group}</span><span class="sep">/</span>
      <span class="current">${doc.navTitle}</span>
    </nav>
    <h1 class="docs-title">${doc.title}</h1>
    <p class="docs-lede">${doc.lede}</p>
    <div class="docs-meta">
      ${(doc.badges || []).map((b) => badge(b, b === 'implemented' ? 'Implemented' : b === 'preview' ? 'Preview' : 'Roadmap')).join('\n      ')}
      <span class="badge badge--neutral">Matrix v1.0.0</span>
    </div>
    <article class="prose">
${doc.body}
    </article>
    ${pager}
  </div>
  <aside class="docs-toc" data-toc aria-label="On this page"></aside>
</div>`;

  return `${head({ title: `${doc.title} — Docs`, description: doc.description, base: '../' })}
<body class="docs-page">
${header({ base: '../', active: 'docs' })}
<main id="main">
${body}
</main>
${footer({ base: '../' })}
<script src="../assets/js/site.js"></script>
<script src="../assets/js/search-index.js"></script>
<script src="../assets/js/docs.js"></script>
</body>
</html>
`;
}

/* ---------- Build ---------- */
async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  await cp(join(ROOT, 'assets'), join(OUT, 'assets'), { recursive: true });

  const releasesRaw = await readFile(join(ROOT, 'data', 'releases.json'), 'utf8');
  const releasesData = JSON.parse(releasesRaw);
  await write('data/releases.json', releasesRaw);

  const written = [];
  const marketing = [
    ['index.html', homePage()],
    ['features.html', featuresPage()],
    ['architecture.html', architecturePage()],
    ['compare.html', comparePage()],
    ['downloads.html', downloadsPage(releasesData)],
    ['changelog.html', changelogPage(releasesData)],
  ];
  for (const [file, p] of marketing) {
    written.push(await write(file, page({ ...p, base: '' })));
  }

  for (let i = 0; i < DOCS.length; i++) {
    written.push(await write(`docs/${DOCS[i].slug}.html`, docsShell(DOCS[i], i)));
  }

  const index = buildSearchIndex();
  await write('assets/js/search-index.js', `/* Generated by tools/build.mjs — do not edit by hand. */\nwindow.MATRIX_SEARCH_INDEX = ${JSON.stringify(index)};\n`);

  const notFound = page({
    title: 'Page not found',
    description: 'The page you were looking for does not exist.',
    base: '/',
    active: '',
    body: `<section class="section"><div class="container" style="text-align:center;max-width:640px">
      <span class="eyebrow" style="justify-content:center">404</span>
      <h1 style="font-size:clamp(32px,5vw,52px);margin-top:16px;letter-spacing:-0.04em">This node isn’t in the graph.</h1>
      <p class="muted" style="margin-top:16px;font-size:17px">The page may have moved, or the link may be wrong. Try the documentation index or head back home.</p>
      <div class="btn-row" style="justify-content:center;margin-top:28px">
        <a class="btn btn--primary" href="/index.html">Back to home</a>
        <a class="btn btn--secondary" href="/docs/index.html">Documentation</a>
      </div>
    </div></section>`,
  });
  written.push(await write('404.html', notFound));

  console.log(`Built ${written.length} pages into public/ and ${index.length} search entries.`);
  for (const f of written) console.log('  ' + f);
}

main().catch((err) => { console.error(err); process.exit(1); });
