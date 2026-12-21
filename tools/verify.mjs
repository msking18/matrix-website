// Static verification: internal links, anchors, assets, and basic HTML sanity.
import { readdir, readFile } from 'node:fs/promises';
import { join, resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'tools') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = await walk(ROOT);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const htmlCache = new Map();
async function getHtml(file) {
  if (!htmlCache.has(file)) htmlCache.set(file, await readFile(file, 'utf8'));
  return htmlCache.get(file);
}

const errors = [];
const warnings = [];
let linkCount = 0;

for (const file of htmlFiles) {
  const html = await getHtml(file);
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const attrRe = /\b(href|src)="([^"]+)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    const raw = m[2];
    if (/^(https?:|mailto:|data:|javascript:)/i.test(raw)) continue;
    if (raw.startsWith('#')) {
      const id = raw.slice(1);
      if (id && !html.includes(`id="${id}"`)) errors.push(`${rel}: missing in-page anchor #${id}`);
      continue;
    }
    linkCount++;
    const [pathPart, anchor] = raw.split('#');
    const cleanPath = pathPart.split('?')[0];
    const target = resolve(dirname(file), cleanPath);
    let targetHtml;
    try { targetHtml = await getHtml(target); }
    catch { errors.push(`${rel}: broken link -> ${raw}`); continue; }
    if (anchor && !targetHtml.includes(`id="${anchor}"`)) {
      errors.push(`${rel}: missing anchor -> ${raw}`);
    }
  }
  // Basic sanity checks
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${rel}: missing meta description`);
  if (!/lang="en"/.test(html)) errors.push(`${rel}: missing lang attribute`);
  const openMain = (html.match(/<main\b/g) || []).length;
  if (openMain !== 1) warnings.push(`${rel}: expected one <main>, found ${openMain}`);
}

// Check that every docs page appears in the sidebar of every other docs page.
const docsFiles = htmlFiles.filter((f) => f.includes(`${join('docs', '')}`) || f.includes('/docs/'));
for (const file of docsFiles) {
  const html = await getHtml(file);
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  for (const other of docsFiles) {
    const name = relative(dirname(file), other).replace(/\\/g, '/');
    if (!html.includes(`href="${name}"`)) errors.push(`${rel}: docs sidebar missing link to ${name}`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML files, ${linkCount} internal links.`);
if (warnings.length) { console.log(`\nWarnings (${warnings.length}):`); warnings.forEach((w) => console.log('  ! ' + w)); }
if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  errors.forEach((e) => console.log('  x ' + e));
  process.exit(1);
}
console.log('All internal links, anchors and assets resolve.');
