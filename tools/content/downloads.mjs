import { icon, codeBlock, callout, badge, table } from '../lib/layout.mjs';

function labelForAsset(a) {
  if (a.platform === 'win32') return `Windows (${a.arch}) · NSIS`;
  if (a.platform === 'darwin' && a.arch === 'arm64') return 'macOS (Apple Silicon) · DMG';
  if (a.platform === 'darwin') return `macOS (${a.arch}) · DMG`;
  if (a.platform === 'linux') return `Linux (${a.arch}) · AppImage`;
  return `${a.platform} (${a.arch})`;
}

export function downloadsPage(releasesData) {
  const releases = Array.isArray(releasesData?.releases) ? releasesData.releases : [];
  const latest = releases[0] || { version: '1.0.0', tag: 'v1.0.0', publishedAt: '', headline: 'Matrix v1.0.0', releaseUrl: 'https://github.com/msking18/matrix/releases', checksumsUrl: '', assets: [] };
  const dateLabel = latest.publishedAt ? latest.publishedAt.slice(0, 10) : '';

  const assetCards = (latest.assets || []).map((a) => `<article class="card card--hover span-3">
        <div class="card__icon">${icon('box')}</div>
        <h3>${labelForAsset(a)}</h3>
        <p class="mono" style="font-size:13px">${a.filename}</p>
        <div class="card__meta" style="margin-top:16px">
          <a class="btn btn--primary btn--sm" href="${a.url}">Download ${icon('arrow')}</a>
        </div>
      </article>`).join('\n      ');

  const body = `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Downloads · ${latest.tag}</span>
    <h1>Install Matrix Desktop &amp; CLI</h1>
    <p class="page-hero__lede">Self-contained installers for Windows, macOS, and Linux. Every desktop build bundles a SHA-256 verified Node 24 runtime, with no native build tools required.</p>
    <div class="btn-row" style="margin-top:24px">
      ${badge('implemented', `Latest: ${latest.tag}`)}
      ${dateLabel ? badge('neutral', `Released ${dateLabel}`) : ''}
      ${badge('neutral', 'AGPL-3.0')}
    </div>
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Desktop Installers</span>
      <h2>Choose your platform</h2>
      <p>Matrix Desktop connects to its bundled persistent daemon on <code>127.0.0.1:4173</code> and keeps API keys encrypted inside your OS keychain.</p>
    </div>
    <div class="bento">
      ${assetCards || `<article class="card span-6"><h3>Releases on GitHub</h3><p>Download the latest installers directly from <a href="${latest.releaseUrl}">GitHub Releases</a>.</p></article>`}
    </div>
    ${callout('note', `<strong>Verify your download.</strong> Every release publishes signed checksums in <a href="${latest.checksumsUrl || latest.releaseUrl}">SHA256SUMS.txt</a>. Matrix never sends telemetry. The in-app update notifier only checks this site's static <code>data/releases.json</code> feed (12h cache).`)}
    ${callout('tip', `<strong>Unsigned installer notes (v1.0.0).</strong> Installers are not yet code-signed: on <strong>Windows</strong> click <em>More info → Run anyway</em> if SmartScreen prompts; on <strong>macOS</strong> run <code>xattr -cr /Applications/Matrix.app</code> or use <em>System Settings → Privacy &amp; Security → Open Anyway</em>; on <strong>Linux</strong> run <code>chmod +x Matrix-${latest.version}.AppImage &amp;&amp; ./Matrix-${latest.version}.AppImage</code> (static FUSE3-compatible runtime).`)}
    ${codeBlock({ title: 'Verify SHA-256 checksum', lang: 'bash', code: `<span class="tok-c"># macOS / Linux</span>
<span class="tok-f">sha256sum</span> -c SHA256SUMS.txt --ignore-missing

<span class="tok-c"># Windows (PowerShell)</span>
<span class="tok-f">Get-FileHash</span> .\\Matrix-${latest.version}-win-x64.exe -Algorithm SHA256` })}
  </div>
</section>

<section class="section section--flush-top">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">CLI &amp; Verification</span>
      <h2>Prefer the terminal?</h2>
      <p>Every desktop installer already bundles the <code>matrix</code> CLI and Node 24 shims inside <code>resources/app/cli/</code>. Add it to your <code>PATH</code> with no separate Node install, or build the standalone CLI from source (Node.js 24+ and Git).</p>
    </div>
    ${codeBlock({ title: 'terminal', lang: 'bash', code: `<span class="tok-c"># Windows (add bundled CLI folder to PATH)</span>
%LOCALAPPDATA%\\Programs\\Matrix\\resources\\app\\cli

<span class="tok-c"># macOS (symlink bundled CLI)</span>
<span class="tok-f">sudo</span> ln -sf /Applications/Matrix.app/Contents/Resources/app/cli/matrix /usr/local/bin/matrix

<span class="tok-c"># Standalone / Linux (from source)</span>
<span class="tok-f">git</span> clone https://github.com/msking18/matrix.git &amp;&amp; cd matrix
<span class="tok-f">npm</span> ci --ignore-scripts &amp;&amp; npm run build:dist &amp;&amp; npm link

<span class="tok-c"># Verify</span>
<span class="tok-f">matrix</span> --version
<span class="tok-f">matrix</span> daemon start` })}
    ${table(
      ['Topic', 'Where to go'],
      [
        ['Release notes &amp; previous versions', '<a href="changelog.html">Changelog</a> · <a href="https://github.com/msking18/matrix/releases">GitHub Releases</a>'],
        ['Database rollback', 'Matrix automatically backs up <code>global.db</code> before upgrades (retains last 5). Manage snapshots in <strong>Settings → Updates &amp; Diagnostics</strong>.'],
        ['Installation guide', '<a href="docs/installation.html">docs/installation.html</a>'],
        ['Report a bug', '<a href="https://github.com/msking18/matrix/issues/new/choose">GitHub Issue Forms</a> (use the DLP-scrubbed bundle from Settings).'],
      ],
    )}
  </div>
</section>
`;

  return {
    title: 'Downloads',
    description: 'Download Matrix v1.0.0 desktop installers for Windows, macOS, and Linux, or install the Matrix CLI.',
    active: 'downloads',
    body,
  };
}
