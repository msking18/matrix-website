// Shared chrome for the Matrix website generator.

export const SITE = {
  name: 'Matrix',
  tagline: 'The local-first control plane for multi-model agentic coding.',
  year: new Date().getFullYear(),
};

export const THEMES = [
  { id: 'graphite', name: 'Graphite', mode: 'Dark', swatch: 'var(--mx-swatch-graphite)' },
  { id: 'mochi', name: 'Mochi', mode: 'Light', swatch: 'var(--mx-swatch-mochi)' },
];

export const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  branch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 4-6 3-12 5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a2 2 0 0 1 2-2h12v4"/><rect x="4" y="7" width="16" height="12" rx="2"/><circle cx="16" cy="13" r="1.2" fill="currentColor" stroke="none"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.4c2 .8 3.5 2.9 3.5 5.6"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M15 9h3a2 2 0 0 1 2 2v10M2 21h20M8 7h3M8 11h3M8 15h3"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7ZM19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7Z"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/></svg>',
  fingerprint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11a2 2 0 0 1 2 2c0 3-.5 5.5-1.5 7.5M8.5 20c1-2 1.5-4.5 1.5-7a2 2 0 0 1 4 0M5 17c.8-1.5 1-3 1-4a6 6 0 0 1 12 0c0 1.5-.2 3-.5 4.5M3 12a9 9 0 0 1 18 0"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  workflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><path d="M6.5 9v4a2 2 0 0 0 2 2h5.5M17.5 9v6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/><circle cx="12" cy="14" r="1.5"/></svg>',
  network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M10.5 13 6.5 16M13.5 13l4 3"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4.5v15l12-7.5-12-7.5Z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4M12 17h.01"/></svg>',
  lightbulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
};

export function icon(name, cls = '') {
  const svg = ICONS[name] || '';
  return cls ? svg.replace('<svg ', `<svg class="${cls}" `) : svg;
}

export function logoMark(size = 28) {
  return `<svg class="brand__mark" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="124" height="124" rx="28" fill="#1B1E23" stroke="#3D434E" stroke-width="2"/>
    <circle cx="64" cy="64" r="42.5206" fill="none" stroke="#DFBA76" stroke-width="6.5"/>
    <path d="M 32 92 L 32 36 L 64 68 L 96 36 L 96 92" fill="none" stroke="#ECEAE5" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="36" r="9" fill="#D08A62"/>
    <circle cx="96" cy="36" r="9" fill="#6C9BFF"/>
    <circle cx="96" cy="92" r="9" fill="#45B7B0"/>
    <circle cx="32" cy="92" r="9" fill="#C8C2A8"/>
    <circle cx="64" cy="21.48" r="8.25" fill="#A68BEF"/>
    <circle cx="64" cy="68" r="11" fill="#ECEAE5"/>
  </svg>`;
}

export function head({ title, description, base = '', extraCss = [], extraHead = '' }) {
  const fullTitle = title === 'Matrix' ? 'Matrix — The local-first agent harness' : `${title} · Matrix`;
  return `<!doctype html>
<html lang="en" data-theme="graphite">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0b0d10">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <link rel="icon" type="image/svg+xml" href="${base}assets/img/matrix-mark.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;450;500;550;600;650;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${base}assets/css/tokens.css">
  <link rel="stylesheet" href="${base}assets/css/theme-map.css">
  <link rel="stylesheet" href="${base}assets/css/base.css">
  <link rel="stylesheet" href="${base}assets/css/components.css">
  <link rel="stylesheet" href="${base}assets/css/marketing.css">
  <link rel="stylesheet" href="${base}assets/css/docs.css">
  ${extraCss.map((c) => `<link rel="stylesheet" href="${base}${c}">`).join('\n  ')}
  <script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('matrix-theme');if(t==='graphite'||t==='mochi')document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
  ${extraHead}
</head>`;
}

const NAV = [
  { id: 'features', label: 'Features', href: 'features.html' },
  { id: 'architecture', label: 'Architecture', href: 'architecture.html' },
  { id: 'compare', label: 'Compare', href: 'compare.html' },
  { id: 'downloads', label: 'Downloads', href: 'downloads.html' },
  { id: 'changelog', label: 'Changelog', href: 'changelog.html' },
  { id: 'docs', label: 'Docs', href: 'docs/index.html' },
];

export function themeSwitcher() {
  return `<div class="theme-switcher" data-open="false">
    <button class="theme-switcher__trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Change color theme">
      <span class="theme-switcher__swatch" data-theme-swatch></span>
      <span class="theme-switcher__name" data-theme-name>Graphite</span>
      ${icon('chevron', 'theme-switcher__chev')}
    </button>
    <div class="theme-switcher__menu" role="menu" aria-label="Color themes">
      <div class="theme-switcher__label">Appearance</div>
      ${THEMES.map((t) => `<button class="theme-option" type="button" role="menuitemradio" aria-checked="${t.id === 'graphite'}" data-theme-id="${t.id}">
        <span class="theme-option__dot" style="background:${t.swatch}"></span>${t.name}<span class="theme-option__mode">${t.mode}</span>
        ${icon('check', 'theme-option__check')}
      </button>`).join('\n      ')}
    </div>
  </div>`;
}

export function header({ base = '', active = '' }) {
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="${base}index.html" aria-label="Matrix home">
      ${logoMark(28)}
      <span>Matrix</span>
      <span class="brand__tag">v1.0.0</span>
    </a>
    <nav class="site-nav" aria-label="Primary">
      ${NAV.map((n) => `<a href="${base}${n.href}"${active === n.id ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n      ')}
    </nav>
    <div class="header-actions">
      ${themeSwitcher()}
      <a class="btn btn--primary btn--sm" href="${base}downloads.html">Download v1.0.0 ${icon('arrow')}</a>
      <button class="nav-toggle" type="button" data-nav-toggle aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" data-mobile-nav data-open="false" aria-label="Mobile navigation">
  <div class="mobile-nav__group">Explore</div>
  ${NAV.map((n) => `<a href="${base}${n.href}"${active === n.id ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n  ')}
  <div class="mobile-nav__group">Documentation</div>
  <a href="${base}docs/installation.html">Installation</a>
  <a href="${base}docs/workflows.html">Workflows</a>
  <a href="${base}docs/api-reference.html">API reference</a>
  <a href="${base}docs/cli-reference.html">CLI reference</a>
  <a class="btn btn--primary" href="${base}docs/index.html">Read the docs ${icon('arrow')}</a>
</div>`;
}

export function footer({ base = '' }) {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${base}index.html">${logoMark(26)}<span>Matrix</span></a>
        <p>A local-first control plane for multi-model agentic coding. One harness, 14 provider adapters, and a verifiable trail for every change.</p>
      </div>
      <div class="footer-col">
        <h4>Product</h4>
        <a href="${base}features.html">Features</a>
        <a href="${base}architecture.html">Architecture</a>
        <a href="${base}compare.html">Compare</a>
        <a href="${base}downloads.html">Downloads</a>
        <a href="${base}changelog.html">Changelog</a>
        <a href="${base}docs/index.html">Documentation</a>
      </div>
      <div class="footer-col">
        <h4>Documentation</h4>
        <a href="${base}docs/installation.html">Installation</a>
        <a href="${base}docs/workflows.html">Workflows</a>
        <a href="${base}docs/providers.html">Providers &amp; models</a>
        <a href="${base}docs/api-reference.html">API reference</a>
        <a href="${base}docs/cli-reference.html">CLI reference</a>
      </div>
      <div class="footer-col">
        <h4>Community</h4>
        <a href="https://github.com/msking18/matrix">GitHub</a>
        <a href="https://github.com/msking18/matrix/releases">Releases</a>
        <a href="https://github.com/msking18/matrix/issues/new/choose">Report a Bug</a>
        <a href="https://github.com/msking18/matrix/blob/master/LICENSE">AGPL-3.0 License</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${SITE.year} Matrix · Released under AGPL-3.0.</span>
      <span class="footer-bottom__status"><span class="status-dot"></span>Local-first · no telemetry</span>
    </div>
  </div>
</footer>`;
}

export function page({ title, description, base = '', active = '', body, bodyClass = '', scripts = [] }) {
  return `${head({ title, description, base })}
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${header({ base, active })}
<main id="main">
${body}
</main>
${footer({ base })}
<script src="${base}assets/js/site.js"></script>
${scripts.map((s) => `<script src="${base}${s}"></script>`).join('\n')}
</body>
</html>
`;
}

/* ---------- Small HTML helpers ---------- */

export function codeBlock({ title = '', code, lang = '', copy = true, flush = false }) {
  // Deterministic id: FNV-1a hash of the code content (keeps builds reproducible).
  let h = 0x811c9dc5;
  for (let i = 0; i < code.length; i++) {
    h ^= code.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  const id = 'code-' + h.toString(36);
  return `<div class="code-block${flush ? ' code-block--flush' : ''}">
  <div class="code-block__head">
    <span class="code-block__title"><span class="code-block__dots"><i></i><i></i><i></i></span>${title || lang || 'code'}</span>
    ${copy ? `<button class="copy-btn" type="button" data-copy="#${id}" aria-label="Copy code">${icon('copy')}<span data-copy-label>Copy</span></button>` : ''}
  </div>
  <pre><code id="${id}"${lang ? ` class="language-${lang}"` : ''}>${code}</code></pre>
</div>`;
}

export function callout(kind, html) {
  const icons = { note: 'info', tip: 'lightbulb', warn: 'alert', danger: 'alert' };
  return `<div class="callout callout--${kind}">${icon(icons[kind] || 'info', 'callout__icon')}<div class="callout__body">${html}</div></div>`;
}

export function badge(kind, label) {
  return `<span class="badge badge--${kind}">${label}</span>`;
}

export function table(headers, rows, cls = '') {
  return `<div class="table-wrap"><table class="table ${cls}">
  <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n  ')}</tbody>
</table></div>`;
}

export function tabs(id, items) {
  return `<div class="tabs" data-tabs>
  <div class="tabs__list" role="tablist" aria-label="${id}">
    ${items.map((it, i) => `<button class="tabs__tab" type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}">${it.label}</button>`).join('\n    ')}
  </div>
  ${items.map((it, i) => `<div class="tabs__panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"${i === 0 ? '' : ' hidden'}>${it.html}</div>`).join('\n  ')}
</div>`;
}

export function cmdBar(cmd) {
  return `<div class="cmd-bar"><span class="cmd-bar__prompt">$</span><span class="cmd-bar__text">${cmd}</span><button class="copy-btn" type="button" data-copy aria-label="Copy command">${icon('copy')}<span data-copy-label>Copy</span></button></div>`;
}
