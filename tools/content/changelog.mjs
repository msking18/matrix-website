import { icon, callout, badge } from '../lib/layout.mjs';

export function changelogPage(releasesData) {
  const releases = Array.isArray(releasesData?.releases) ? releasesData.releases : [];

  const cards = releases.map((r, idx) => {
    const dateLabel = r.publishedAt ? r.publishedAt.slice(0, 10) : '';
    const highlights = Array.isArray(r.highlights) && r.highlights.length > 0
      ? `<ul>${r.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
      : '<p class="muted">See GitHub release notes for full details.</p>';
    const breaking = Array.isArray(r.breakingChanges) && r.breakingChanges.length > 0
      ? callout('warn', `<strong>Breaking changes:</strong><ul>${r.breakingChanges.map((b) => `<li>${b}</li>`).join('')}</ul>`)
      : '';
    return `<article class="card span-6" id="${r.tag}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${badge(idx === 0 ? 'implemented' : 'neutral', r.tag)}
          ${dateLabel ? `<span class="muted" style="font-size:13px">${dateLabel}</span>` : ''}
        </div>
        <div class="btn-row">
          <a class="btn btn--secondary btn--sm" href="${r.releaseUrl}">GitHub Release ${icon('arrow')}</a>
          ${idx === 0 ? '<a class="btn btn--primary btn--sm" href="downloads.html">Download</a>' : ''}
        </div>
      </div>
      <h2 style="margin-top:16px">${r.headline || `Matrix ${r.tag}`}</h2>
      ${breaking}
      <div class="prose" style="margin-top:12px">${highlights}</div>
    </article>`;
  }).join('\n    ');

  const body = `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Changelog</span>
    <h1>Release History</h1>
    <p class="page-hero__lede">Every Matrix release, generated from the same <code>data/releases.json</code> feed polled by the desktop app's update notifier.</p>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="bento">
      ${cards || `<article class="card span-6"><h2>No releases published yet</h2><p class="muted">Releases will appear here once published on GitHub.</p></article>`}
    </div>
  </div>
</section>
`;

  return {
    title: 'Changelog',
    description: 'Matrix release notes, highlights, and download links backed by data/releases.json.',
    active: 'changelog',
    body,
  };
}
