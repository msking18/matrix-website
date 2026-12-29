import { icon, callout, badge } from '../lib/layout.mjs';

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMarkdown(text) {
  const codeSpans = [];
  let html = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => {
    const token = `\x00CODE${codeSpans.length}\x00`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });

  // Markdown links [label](https://...)
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });

  // Bare URLs not already inside an href attribute
  html = html.replace(/(^|[^"'>=])(https?:\/\/[^\s<]+)/g, (match, prefix, rawUrl) => {
    const trimmed = rawUrl.replace(/[.,;:!?)]+$/, '');
    const trailing = rawUrl.slice(trimmed.length);
    return `${prefix}<a href="${trimmed}" target="_blank" rel="noopener noreferrer">${trimmed}</a>${trailing}`;
  });

  // Bold and italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

  // Restore inline code spans
  html = html.replace(/\x00CODE(\d+)\x00/g, (_, idx) => codeSpans[Number(idx)] || '');
  return html;
}

export function changelogPage(releasesData) {
  const releases = Array.isArray(releasesData?.releases) ? releasesData.releases : [];

  const cards = releases.map((r, idx) => {
    const dateLabel = r.publishedAt ? r.publishedAt.slice(0, 10) : '';
    const highlights = Array.isArray(r.highlights) && r.highlights.length > 0
      ? `<ul>${r.highlights.map((h) => `<li>${renderInlineMarkdown(h)}</li>`).join('')}</ul>`
      : '<p class="muted">See GitHub release notes for full details.</p>';
    const breaking = Array.isArray(r.breakingChanges) && r.breakingChanges.length > 0
      ? callout('warn', `<strong>Breaking changes:</strong><ul>${r.breakingChanges.map((b) => `<li>${renderInlineMarkdown(b)}</li>`).join('')}</ul>`)
      : '';
    return `<article class="card span-6" id="${escapeHtml(r.tag)}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${badge(idx === 0 ? 'implemented' : 'neutral', escapeHtml(r.tag))}
          ${dateLabel ? `<span class="muted" style="font-size:13px">${escapeHtml(dateLabel)}</span>` : ''}
        </div>
        <div class="btn-row">
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(r.releaseUrl)}">GitHub Release ${icon('arrow')}</a>
          ${idx === 0 ? '<a class="btn btn--primary btn--sm" href="downloads.html">Download</a>' : ''}
        </div>
      </div>
      <h2 style="margin-top:16px">${escapeHtml(r.headline || `Matrix ${r.tag}`)}</h2>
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
