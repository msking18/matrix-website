# Matrix — official website & documentation (v1.0.0)

Static marketing site and documentation for **Matrix**, the local-first control plane for multi-model agentic coding. Built with zero runtime dependencies into a clean `public/` directory ready for Cloudflare Pages.

## Quick start

```bash
npm run build     # clean-build HTML pages, assets, data/releases.json & search index into public/
npm run verify    # verify links, anchors, assets, and public/data/releases.json
npm run serve     # preview public/ at http://127.0.0.1:4180
```

`npm run check` runs build and verify together. The preview server defaults to port **4180** so it does not collide with the Matrix control plane on `127.0.0.1:4173`.

## Cloudflare Pages Deployment

- **Build command:** `npm run check`
- **Build output directory:** `public`
- **Release feed:** `data/releases.json` is copied to `public/data/releases.json` and powers both `downloads.html` / `changelog.html` and the Matrix desktop app's zero-dependency update notifier.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Home: hero, interactive conversation DAG, feature bento, workbench preview, architecture teaser |
| `features.html` | Deep dive on orchestration, routing, sandbox, memory, provenance, governance and extensibility |
| `architecture.html` | Layered architecture diagram, request lifecycle, subsystems, trust boundaries |
| `compare.html` | Comparison table, positioning, honest boundaries |
| `downloads.html` | Data-driven installer downloads (Windows/macOS/Linux), SHA-256 verification, CLI & rollback |
| `changelog.html` | Data-driven release notes backed by `data/releases.json` |
| `docs/*.html` | 15-page documentation section with sidebar, TOC, search and copyable examples |
| `404.html` | Not-found page |

## License

Matrix and its documentation are released under **AGPL-3.0**. Issues and bug reports use [GitHub Issue Forms](https://github.com/msking18/matrix/issues/new/choose).
