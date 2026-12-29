/* Matrix website: shared interactions (theme, nav, copy, tabs, graph, workbench, soft router) */
(function () {
  'use strict';

  var THEMES = [
    { id: 'graphite', name: 'Graphite', mode: 'Dark', swatch: 'var(--mx-swatch-graphite)' },
    { id: 'mochi', name: 'Mochi', mode: 'Light', swatch: 'var(--mx-swatch-mochi)' }
  ];
  var STORAGE_KEY = 'matrix-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeTheme(id) {
    try { localStorage.setItem(STORAGE_KEY, id); } catch (e) { /* ignore */ }
  }
  function applyTheme(id) {
    if (!THEMES.some(function (t) { return t.id === id; })) id = 'graphite';
    document.documentElement.setAttribute('data-theme', id);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(document.documentElement).getPropertyValue('--bg-base').trim();
      if (bg) meta.setAttribute('content', bg);
    }
    document.querySelectorAll('.theme-option').forEach(function (btn) {
      btn.setAttribute('aria-checked', btn.getAttribute('data-theme-id') === id ? 'true' : 'false');
    });
    document.querySelectorAll('[data-theme-name]').forEach(function (el) {
      var t = THEMES.filter(function (x) { return x.id === id; })[0];
      el.textContent = t ? t.name : id;
    });
    document.querySelectorAll('[data-theme-swatch]').forEach(function (el) {
      var t = THEMES.filter(function (x) { return x.id === id; })[0];
      if (t) el.style.background = t.swatch;
    });
  }

  var globalsBound = false;
  var revealObserver = null;
  var ringTimer = null;

  function initTheme() {
    var stored = getStoredTheme();
    applyTheme(stored || document.documentElement.getAttribute('data-theme') || 'graphite');

    document.querySelectorAll('.theme-switcher').forEach(function (root) {
      var trigger = root.querySelector('.theme-switcher__trigger');
      var menu = root.querySelector('.theme-switcher__menu');
      if (!trigger || !menu) return;
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = root.getAttribute('data-open') === 'true';
        root.setAttribute('data-open', open ? 'false' : 'true');
        trigger.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
      root.querySelectorAll('.theme-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-theme-id');
          applyTheme(id);
          storeTheme(id);
          root.setAttribute('data-open', 'false');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        });
      });
    });
  }

  /* ---------- Mobile nav ---------- */
  function setMobileNavOpen(open) {
    var toggle = document.querySelector('[data-nav-toggle]');
    var drawer = document.querySelector('[data-mobile-nav]');
    if (!toggle || !drawer) return;
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var drawer = document.querySelector('[data-mobile-nav]');
    if (!toggle || !drawer) return;
    toggle.addEventListener('click', function () {
      setMobileNavOpen(drawer.getAttribute('data-open') !== 'true');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMobileNavOpen(false); });
    });
  }

  function bindGlobalListeners() {
    if (globalsBound) return;
    globalsBound = true;
    document.addEventListener('click', function (e) {
      document.querySelectorAll('.theme-switcher[data-open="true"]').forEach(function (root) {
        if (!root.contains(e.target)) {
          root.setAttribute('data-open', 'false');
          var t = root.querySelector('.theme-switcher__trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.theme-switcher[data-open="true"]').forEach(function (root) {
          root.setAttribute('data-open', 'false');
          var t = root.querySelector('.theme-switcher__trigger');
          if (t) { t.setAttribute('aria-expanded', 'false'); t.focus(); }
        });
        var drawer = document.querySelector('[data-mobile-nav]');
        var toggle = document.querySelector('[data-nav-toggle]');
        if (drawer && drawer.getAttribute('data-open') === 'true') {
          setMobileNavOpen(false);
          if (toggle) toggle.focus();
        }
      }
    });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(message) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 1800);
  }

  /* ---------- Copy buttons ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); resolve(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }

  function initCopy() {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = btn.getAttribute('data-copy');
        var source = sel ? document.querySelector(sel) : btn.closest('.code-block, .cmd-bar');
        var text = '';
        if (source) {
          var code = source.querySelector('pre code, code, .cmd-bar__text');
          text = code ? code.textContent : source.textContent;
        }
        if (!text) return;
        copyText(text.trim()).then(function () {
          var label = btn.querySelector('[data-copy-label]');
          var original = label ? label.textContent : '';
          btn.classList.add('is-copied');
          if (label) label.textContent = 'Copied';
          toast('Copied to clipboard');
          setTimeout(function () {
            btn.classList.remove('is-copied');
            if (label) label.textContent = original;
          }, 1600);
        }).catch(function () { toast('Copy failed. Select the text manually.'); });
      });
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
      function select(index) {
        tabs.forEach(function (tab, i) {
          var on = i === index;
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.setAttribute('tabindex', on ? '0' : '-1');
        });
        panels.forEach(function (panel, i) {
          panel.classList.toggle('is-active', i === index);
          panel.hidden = i !== index;
        });
      }
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(i); });
        tab.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
          if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          if (e.key === 'Home') next = 0;
          if (e.key === 'End') next = tabs.length - 1;
          if (next !== null) { e.preventDefault(); select(next); tabs[next].focus(); }
        });
      });
      select(0);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal(instant) {
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (instant || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Unifying Ring Hero ("One Ring to Rule Them All") ---------- */
  var RING_ROUTES = [
    { id: 'anthropic', name: 'Anthropic', model: 'claude-sonnet-5-6', color: 'var(--provider-anthropic)', sandbox: 'Tier 1 / Tier 2', vault: 'OS Keychain v2', prov: 'refs/notes/matrix', x: 86, y: 122 },
    { id: 'openrouter', name: 'OpenRouter', model: '300+ models', color: 'var(--provider-openrouter)', sandbox: 'Tier 1 / Tier 2', vault: 'OS Keychain v2', prov: 'refs/notes/matrix', x: 260, y: 48 },
    { id: 'gemini', name: 'Gemini', model: 'gemini-2.5-pro', color: 'var(--provider-gemini)', sandbox: 'Tier 1 / Tier 2', vault: 'OS Keychain v2', prov: 'refs/notes/matrix', x: 434, y: 122 },
    { id: 'openai', name: 'OpenAI', model: 'gpt-4.1', color: 'var(--provider-openai)', sandbox: 'Tier 1 / Tier 2', vault: 'OS Keychain v2', prov: 'refs/notes/matrix', x: 410, y: 318 },
    { id: 'local', name: 'Local', model: 'Ollama · LM Studio', color: 'var(--provider-local)', sandbox: 'Offline · $0.00', vault: 'No key needed', prov: 'refs/notes/matrix', x: 110, y: 318 }
  ];

  function initRingHero() {
    if (ringTimer) { clearInterval(ringTimer); ringTimer = null; }
    var svg = document.querySelector('[data-ring-svg]');
    var tel = document.querySelector('[data-ring-telemetry]');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var CX = 260, CY = 200;
    function el(tag, attrs, text) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      if (text !== undefined) n.textContent = text;
      return n;
    }
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Calibration outer ring
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 158, fill: 'none', stroke: 'var(--border-subtle)', 'stroke-width': 1, 'stroke-dasharray': '3 7' }));

    // Route lines behind nodes
    var routeLayer = el('g', { 'aria-hidden': 'true' });
    var routesById = {};
    RING_ROUTES.forEach(function (r) {
      var d = 'M ' + r.x + ' ' + r.y + ' L ' + CX + ' ' + CY;
      var base = el('path', { d: d, class: 'ring-route' });
      var dash = el('path', { d: d, class: 'ring-route-dash', stroke: r.color });
      routeLayer.appendChild(base);
      routeLayer.appendChild(dash);
      routesById[r.id] = { base: base, dash: dash };
    });
    svg.appendChild(routeLayer);

    // Central Warm-Gold Unifying Ring
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 76, fill: 'var(--ring-gold-soft)', opacity: 0.45 }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 64, fill: 'none', stroke: 'var(--ring-gold)', 'stroke-width': 5.5 }));
    svg.appendChild(el('circle', {
      cx: CX, cy: CY, r: 74, fill: 'none', stroke: 'var(--ring-gold)',
      'stroke-width': 1.4, 'stroke-dasharray': '42 180', opacity: 0.8, class: 'ring-orbit-spin'
    }));
    // Central Matrix core emblem
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 48, fill: 'var(--bg-surface)', stroke: 'var(--border-default)', 'stroke-width': 1.5 }));
    svg.appendChild(el('path', {
      d: 'M ' + (CX - 22) + ' ' + (CY + 19) + ' L ' + (CX - 22) + ' ' + (CY - 19) + ' L ' + CX + ' ' + (CY + 4) + ' L ' + (CX + 22) + ' ' + (CY - 19) + ' L ' + (CX + 22) + ' ' + (CY + 19),
      fill: 'none', stroke: 'var(--text-primary)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }));
    svg.appendChild(el('circle', { cx: CX, cy: CY + 4, r: 6.5, fill: 'var(--ring-gold)' }));

    // Interactive provider satellites
    var nodeLayer = el('g', {});
    var nodesById = {};
    var activeIdx = 0;
    var paused = false;

    function updateTelemetry(r) {
      if (!tel) return;
      tel.innerHTML =
        '<div class="ring-tel-item"><span class="ring-tel-k">Active Route</span><span class="ring-tel-v" style="color:' + r.color + '">' + r.name + ' · ' + r.model + '</span></div>' +
        '<div class="ring-tel-item"><span class="ring-tel-k">Sandbox</span><span class="ring-tel-v">' + r.sandbox + '</span></div>' +
        '<div class="ring-tel-item"><span class="ring-tel-k">Vault</span><span class="ring-tel-v">' + r.vault + '</span></div>' +
        '<div class="ring-tel-item"><span class="ring-tel-k">Provenance</span><span class="ring-tel-v">' + r.prov + '</span></div>';
    }

    function setActive(idx) {
      activeIdx = idx;
      var active = RING_ROUTES[idx];
      RING_ROUTES.forEach(function (r) {
        var isAct = r.id === active.id;
        nodesById[r.id].classList.toggle('is-active', isAct);
        routesById[r.id].base.classList.toggle('is-active', isAct);
        routesById[r.id].base.setAttribute('stroke', isAct ? r.color : 'var(--border-default)');
        routesById[r.id].dash.classList.toggle('is-active', isAct);
      });
      updateTelemetry(active);
    }

    RING_ROUTES.forEach(function (r, idx) {
      var w = 132, h = 44;
      var gx = r.x - w / 2, gy = r.y - h / 2;
      var g = el('g', {
        class: 'ring-node', tabindex: '0', role: 'button',
        'aria-label': 'Inspect ' + r.name + ' (' + r.model + ') route'
      });
      g.appendChild(el('rect', { class: 'ring-node__bg', x: gx, y: gy, width: w, height: h, rx: 10 }));
      g.appendChild(el('circle', { cx: gx + 14, cy: r.y, r: 4.5, fill: r.color }));
      g.appendChild(el('text', { x: gx + 26, y: r.y - 3, class: 'ring-node__label' }, r.name));
      g.appendChild(el('text', { x: gx + 26, y: r.y + 11, class: 'ring-node__sub' }, r.model));
      g.addEventListener('click', function () { paused = true; setActive(idx); });
      g.addEventListener('mouseenter', function () { paused = true; setActive(idx); });
      g.addEventListener('focus', function () { paused = true; setActive(idx); });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); paused = true; setActive(idx); }
      });
      nodesById[r.id] = g;
      nodeLayer.appendChild(g);
    });
    svg.appendChild(nodeLayer);
    svg.addEventListener('mouseleave', function () { paused = false; });

    setActive(0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ringTimer = setInterval(function () {
        if (!paused && !document.hidden) setActive((activeIdx + 1) % RING_ROUTES.length);
      }, 3600);
    }
  }

  /* ---------- Conversation DAG (authentic Matrix v1.0.0 nodes) ---------- */
  var DAG_W = 200, DAG_H = 84;
  var DAG_NODES = [
    { id: 'node-design-1', type: 'DESIGN', title: 'Release v1.0.0 Architecture', role: 'planner', provider: 'anthropic', model: 'claude-sonnet-5-6', status: 'COMPLETED', cost: 0.044, memory: ['mem-vault-v2'], x: 134, y: 16 },
    { id: 'node-impl-2', type: 'IMPLEMENTATION', title: 'OS Keychain Vault v2', role: 'coder', provider: 'gemini', model: 'gemini-2.5-pro', status: 'COMPLETED', cost: 0.031, memory: ['mem-vault-v2'], x: 16, y: 148 },
    { id: 'node-impl-3', type: 'IMPLEMENTATION', title: 'Swarm Worktree Pool', role: 'coder', provider: 'openai', model: 'gpt-4.1', status: 'RUNNING', cost: 0.028, x: 16, y: 280 },
    { id: 'node-local-5', type: 'IMPLEMENTATION', title: 'Offline Docs Indexer', role: 'coder', provider: 'ollama', model: 'qwen3-coder', status: 'COMPLETED', cost: 0, worktree: '.matrix/worktrees/docs-idx', x: 252, y: 280 },
    { id: 'node-rev-4', type: 'REVIEW', title: 'Cross-Impact & DLP Audit', role: 'reviewer', provider: 'openrouter', model: 'deepseek-v4.1', status: 'COMPLETED', cost: 0.014, x: 252, y: 148 },
    { id: 'mem-vault-v2', type: 'MemoryNode', title: 'Vault v2 Keychain Invariant', role: 'memory', provider: 'memory', model: 'invariant', status: 'COMPLETED', cost: 0, aux: true, x: 464, y: 16 },
    { id: 'commit-7f3f2bb', type: 'CommitProvenanceNode', title: '7f3f2bb · 142 lines', role: 'provenance', provider: 'commit', model: 'refs/notes', status: 'COMPLETED', cost: 0, aux: true, x: 464, y: 124 }
  ];
  var DAG_EDGES = [
    { source: 'node-design-1', target: 'node-impl-2', kind: 'SEQUENTIAL' },
    { source: 'node-impl-2', target: 'node-impl-3', kind: 'SEQUENTIAL' },
    { source: 'node-impl-2', target: 'node-local-5', kind: 'WORKTREE_FORK' },
    { source: 'node-design-1', target: 'node-rev-4', kind: 'SEQUENTIAL' },
    { source: 'node-design-1', target: 'mem-vault-v2', kind: 'MEMORY_ANCHOR' },
    { source: 'node-design-1', target: 'commit-7f3f2bb', kind: 'PROVENANCE' }
  ];
  var DAG_PROVIDER = {
    anthropic: 'var(--provider-anthropic)',
    gemini: 'var(--provider-gemini)',
    openai: 'var(--provider-openai)',
    openrouter: 'var(--provider-openrouter)',
    ollama: 'var(--provider-local)',
    memory: 'var(--mx-warn)',
    commit: 'var(--mx-ink-3)'
  };
  var DAG_STATUS = {
    COMPLETED: { label: 'Done', color: 'var(--text-secondary)' },
    RUNNING: { label: 'Running', color: 'var(--highlight)' },
    IDLE: { label: 'Queued', color: 'var(--text-tertiary)' },
    DEAD_END: { label: 'Dead end', color: 'var(--text-tertiary)' }
  };

  function dagDetailHtml(n) {
    var rows = [];
    rows.push('<dt>Node</dt><dd><strong>' + n.title + '</strong></dd>');
    rows.push('<dt>Type</dt><dd><code>' + n.type + '</code></dd>');
    rows.push('<dt>Status</dt><dd>' + n.status + '</dd>');
    rows.push('<dt>Agent</dt><dd>' + n.role + ' · ' + n.provider + ' / ' + n.model + '</dd>');
    if (n.cost) rows.push('<dt>Cost</dt><dd>$' + n.cost.toFixed(3) + '</dd>');
    if (n.memory) rows.push('<dt>Memory</dt><dd><code>' + n.memory.join(', ') + '</code></dd>');
    if (n.handoff) rows.push('<dt>Handoff</dt><dd>' + n.handoff + '</dd>');
    if (n.worktree) rows.push('<dt>Worktree</dt><dd><code>' + n.worktree + '</code></dd>');
    return rows.join('');
  }

  function renderDag(svg, detail, activeId) {
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var byId = {};
    DAG_NODES.forEach(function (n) { byId[n.id] = n; });
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    function el(name, attrs, text) {
      var node = document.createElementNS(NS, name);
      Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
      if (text !== undefined) node.textContent = text;
      return node;
    }

    var edgeLayer = el('g', { 'aria-hidden': 'true' });
    var nodeLayer = el('g', {});
    svg.appendChild(edgeLayer);
    svg.appendChild(nodeLayer);

    DAG_EDGES.forEach(function (e) {
      var a = byId[e.source], b = byId[e.target];
      if (!a || !b) return;
      var sx = a.x + DAG_W / 2, sy = a.y + DAG_H;
      var tx = b.x + DAG_W / 2, ty = b.y;
      var dy = Math.max(44, Math.abs(ty - sy) * 0.5);
      var d = 'M ' + sx + ' ' + sy + ' C ' + sx + ' ' + (sy + dy) + ', ' + tx + ' ' + (ty - dy) + ', ' + tx + ' ' + ty;
      var isProv = e.kind === 'PROVENANCE';
      var isMem = e.kind === 'MEMORY_ANCHOR';
      var isFork = e.kind === 'WORKTREE_FORK';
      var stroke = isMem ? 'var(--provider-openrouter)' : isFork ? 'var(--provider-gemini)' : isProv ? 'var(--ring-gold)' : 'var(--mx-line-strong)';
      if (isProv) {
        edgeLayer.appendChild(el('path', { d: d, fill: 'none', stroke: 'var(--ring-gold)', 'stroke-width': 5, opacity: 0.14 }));
      }
      edgeLayer.appendChild(el('path', {
        d: d, fill: 'none', stroke: stroke,
        'stroke-width': isProv ? 2 : 1.6,
        'stroke-dasharray': isProv ? '6 4' : isMem ? '2 4' : 'none'
      }));
      var mx = (sx + tx) / 2, my = (sy + ty) / 2;
      if (isProv) {
        edgeLayer.appendChild(el('text', { x: mx, y: my - 8, class: 'dag-edge-label', 'text-anchor': 'middle' }, 'refs/notes'));
      } else if (isMem) {
        edgeLayer.appendChild(el('circle', { cx: mx - 4, cy: my, r: 3.5, fill: 'var(--provider-openrouter)' }));
        edgeLayer.appendChild(el('circle', { cx: mx + 4, cy: my, r: 3.5, fill: 'var(--mx-ink-1)' }));
      }
    });

    function select(id) {
      activeId = id;
      var n = byId[id];
      if (!n) return;
      nodeLayer.querySelectorAll('.dag-node').forEach(function (g) {
        g.classList.toggle('is-active', g.getAttribute('data-node-id') === id);
      });
      if (detail) detail.innerHTML = dagDetailHtml(n);
    }

    DAG_NODES.forEach(function (n) {
      var g = el('g', {
        class: 'dag-node' + (n.aux ? ' dag-node--aux' : ''),
        'data-node-id': n.id,
        tabindex: '0',
        role: 'button',
        'aria-label': n.title + ', ' + n.type + ', ' + n.status
      });
      var spine = DAG_PROVIDER[n.provider] || 'var(--mx-line-strong)';
      g.appendChild(el('rect', { class: 'dag-node__bg', x: n.x, y: n.y, width: DAG_W, height: DAG_H, rx: 10 }));
      g.appendChild(el('rect', { class: 'dag-node__spine', x: n.x, y: n.y, width: 3, height: DAG_H, rx: 1.5, fill: spine }));
      var st = DAG_STATUS[n.status] || DAG_STATUS.IDLE;
      g.appendChild(el('circle', { cx: n.x + 15, cy: n.y + 17, r: 3, fill: st.color }));
      g.appendChild(el('text', { x: n.x + 23, y: n.y + 20, class: 'dag-node__status', fill: st.color }, st.label));
      var typeLabel = n.type === 'MemoryNode' ? 'MEMORY' : n.type === 'CommitProvenanceNode' ? 'COMMIT' : n.type;
      g.appendChild(el('text', { x: n.x + DAG_W - 12, y: n.y + 20, class: 'dag-node__type', 'text-anchor': 'end' }, typeLabel));
      g.appendChild(el('text', { x: n.x + 14, y: n.y + 42, class: 'dag-node__title' }, n.title));
      g.appendChild(el('text', { x: n.x + 14, y: n.y + 58, class: 'dag-node__sub' }, n.role + ' · ' + n.model));
      var cost = n.cost ? '$' + n.cost.toFixed(3) : 'local · $0.00';
      g.appendChild(el('text', { x: n.x + 14, y: n.y + 74, class: 'dag-node__cost' }, cost));
      g.addEventListener('click', function () { select(n.id); });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select(n.id); }
      });
      nodeLayer.appendChild(g);
    });

    select(activeId || 'node-impl-3');
  }

  function initGraph() {
    renderDag(document.querySelector('[data-graph]'), document.querySelector('[data-graph-detail]'), 'node-impl-3');
    document.querySelectorAll('[data-dag]').forEach(function (root) {
      renderDag(root.querySelector('[data-dag-svg]'), root.querySelector('[data-dag-detail]'), 'node-impl-3');
    });
  }

  /* ---------- Workbench preview ---------- */
  function initWorkbench() {
    var root = document.querySelector('[data-workbench]');
    if (!root) return;
    var navs = Array.prototype.slice.call(root.querySelectorAll('[data-wb-target]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[data-wb-panel]'));
    navs.forEach(function (nav) {
      nav.addEventListener('click', function () {
        var target = nav.getAttribute('data-wb-target');
        navs.forEach(function (n) { n.setAttribute('aria-selected', n === nav ? 'true' : 'false'); });
        panels.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-wb-panel') === target); });
      });
    });
  }

  /* ---------- Workbench sidebar tablist keyboard support ---------- */
  function initWbTablist() {
    document.querySelectorAll('.wb-side').forEach(function (side) {
      var list = side.matches('[role="tablist"]') ? side : side.querySelector('[role="tablist"]');
      if (!list) return;
      function tabsOf() {
        return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')).filter(function (t) {
          return !t.closest('[data-tabs]');
        });
      }
      function activate(tab) {
        var tabs = tabsOf();
        tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
        var targetId = tab.getAttribute('aria-controls');
        var panels = document.querySelectorAll('[role="tabpanel"]');
        Array.prototype.forEach.call(panels, function (p) {
          if (p.closest('[data-tabs]')) return;
          if (!targetId) return;
          p.hidden = p.id !== targetId;
        });
      }
      list.addEventListener('keydown', function (e) {
        var tab = e.target && e.target.closest ? e.target.closest('[role="tab"]') : null;
        if (!tab || !list.contains(tab) || tab.closest('[data-tabs]')) return;
        var tabs = tabsOf();
        var i = tabs.indexOf(tab);
        if (i < 0) return;
        var next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        tabs[next].focus();
        tabs[next].click();
        activate(tabs[next]);
      });
    });
  }

  /* ---------- Client-side soft navigation (no full page reload) ---------- */
  var pageCache = {};
  var inFlight = {};
  var loadedScripts = {};
  var navSeq = 0;
  var routerBound = false;

  function recordExistingScripts() {
    document.querySelectorAll('script[src]').forEach(function (s) {
      if (s.src) loadedScripts[s.src] = true;
    });
  }

  function isSoftNavigable(url) {
    if (window.location.protocol === 'file:') return false;
    if (url.origin !== window.location.origin) return false;
    if (!/^https?:$/i.test(url.protocol)) return false;
    var p = url.pathname;
    if (p.indexOf('.') !== -1 && !/\.html?$/i.test(p)) return false;
    return true;
  }

  function fetchPageHtml(urlStr) {
    if (pageCache[urlStr]) return Promise.resolve(pageCache[urlStr]);
    if (inFlight[urlStr]) return inFlight[urlStr];
    var p = fetch(urlStr, { headers: { 'X-Requested-With': 'MatrixSoftNav' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        if (ct && ct.indexOf('text/html') === -1) throw new Error('Not HTML');
        var finalKey = res.url ? res.url.split('#')[0] : '';
        return res.text().then(function (html) {
          pageCache[urlStr] = html;
          if (finalKey && finalKey !== urlStr) pageCache[finalKey] = html;
          delete inFlight[urlStr];
          return html;
        });
      })
      .catch(function (err) {
        delete inFlight[urlStr];
        throw err;
      });
    inFlight[urlStr] = p;
    return p;
  }

  function loadScriptsOrdered(urls) {
    var pending = urls.filter(function (src) { return !loadedScripts[src]; });
    if (!pending.length) return Promise.resolve();
    return Promise.all(pending.map(function (src) {
      return new Promise(function (resolve) {
        var el = document.createElement('script');
        el.src = src;
        el.async = false;
        el.onload = function () { loadedScripts[src] = true; resolve(); };
        el.onerror = function () { resolve(); };
        document.body.appendChild(el);
      });
    }));
  }

  function scrollToTarget(hash) {
    if (hash) {
      var id = decodeURIComponent(hash.slice(1));
      var target = document.getElementById(id);
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }

  function scheduleIdlePrefetch() {
    var run = function () {
      var curKey = window.location.origin + window.location.pathname + window.location.search;
      var links = document.querySelectorAll('header.site-header .site-nav a[href], .docs-pager a[href]');
      links.forEach(function (a) {
        try {
          var u = new URL(a.href, window.location.href);
          if (!isSoftNavigable(u)) return;
          var key = u.origin + u.pathname + u.search;
          if (key === curKey || pageCache[key] || inFlight[key]) return;
          fetchPageHtml(key).catch(function () {});
        } catch (err) { /* ignore */ }
      });
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1200 });
    else setTimeout(run, 250);
  }

  function swapDocument(html, targetUrl, mode) {
    var parser = new DOMParser();
    var nextDoc = parser.parseFromString(html, 'text/html');
    var nextMain = nextDoc.querySelector('main');
    var curMain = document.querySelector('main');
    if (!nextMain || !curMain) {
      window.location.href = targetUrl.href;
      return Promise.resolve();
    }

    document.title = nextDoc.title || document.title;
    var nextDesc = nextDoc.querySelector('meta[name="description"]');
    var curDesc = document.querySelector('meta[name="description"]');
    if (nextDesc && curDesc) curDesc.setAttribute('content', nextDesc.getAttribute('content') || '');

    document.body.className = nextDoc.body.className || '';
    document.body.style.overflow = '';

    ['header.site-header', '[data-mobile-nav]', 'main', 'footer.site-footer'].forEach(function (sel) {
      var cur = document.querySelector(sel);
      var nxt = nextDoc.querySelector(sel);
      if (cur && nxt) cur.replaceWith(document.importNode(nxt, true));
    });

    if (mode === 'push') {
      window.history.pushState({ softNav: true }, '', targetUrl.href);
    }

    var newScripts = [];
    nextDoc.querySelectorAll('script[src]').forEach(function (s) {
      var rawSrc = s.getAttribute('src');
      if (!rawSrc) return;
      var abs = new URL(rawSrc, targetUrl.href).href;
      if (!loadedScripts[abs]) newScripts.push(abs);
    });

    initPage(true);
    if (mode === 'push') scrollToTarget(targetUrl.hash);
    scheduleIdlePrefetch();

    var docsWasLoaded = !!(window.MatrixDocs && typeof window.MatrixDocs.init === 'function');
    return loadScriptsOrdered(newScripts).then(function () {
      if (docsWasLoaded) {
        window.MatrixDocs.init();
      }
    });
  }

  function navigate(rawUrl, mode) {
    mode = mode || 'push';
    var targetUrl;
    try { targetUrl = new URL(rawUrl, window.location.href); } catch (e) { return false; }
    if (!isSoftNavigable(targetUrl)) {
      window.location.href = targetUrl.href;
      return false;
    }
    var cur = window.location;
    if (targetUrl.pathname === cur.pathname && targetUrl.search === cur.search) {
      if (targetUrl.hash && targetUrl.hash !== cur.hash) {
        if (mode === 'push') window.history.pushState({ softNav: true }, '', targetUrl.href);
        scrollToTarget(targetUrl.hash);
      } else if (!targetUrl.hash && mode === 'push') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return true;
    }

    var seq = ++navSeq;
    var fetchKey = targetUrl.origin + targetUrl.pathname + targetUrl.search;
    fetchPageHtml(fetchKey)
      .then(function (html) {
        if (seq !== navSeq) return;
        return swapDocument(html, targetUrl, mode);
      })
      .catch(function () {
        if (seq !== navSeq) return;
        window.location.href = targetUrl.href;
      });
    return true;
  }

  function initRouter() {
    if (routerBound || window.location.protocol === 'file:' || !window.history || !window.history.pushState) return;
    routerBound = true;
    recordExistingScripts();

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      if (a.hasAttribute('download') || a.hasAttribute('data-no-spa')) return;
      if (a.target && a.target !== '_self') return;
      var rawHref = a.getAttribute('href');
      if (!rawHref || rawHref.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;
      var targetUrl;
      try { targetUrl = new URL(a.href, window.location.href); } catch (err) { return; }
      if (!isSoftNavigable(targetUrl)) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search && targetUrl.hash) return;
      e.preventDefault();
      navigate(targetUrl.href, 'push');
    });

    function prefetchLink(target) {
      var a = target && target.closest ? target.closest('a[href]') : null;
      if (!a || a.hasAttribute('download') || a.hasAttribute('data-no-spa')) return;
      if (a.target && a.target !== '_self') return;
      var rawHref = a.getAttribute('href');
      if (!rawHref || rawHref.charAt(0) === '#') return;
      try {
        var u = new URL(a.href, window.location.href);
        if (!isSoftNavigable(u)) return;
        if (u.pathname === window.location.pathname && u.search === window.location.search) return;
        var key = u.origin + u.pathname + u.search;
        if (pageCache[key] || inFlight[key]) return;
        fetchPageHtml(key).catch(function () {});
      } catch (err) { /* ignore */ }
    }
    document.addEventListener('pointerover', function (e) { prefetchLink(e.target); }, true);
    document.addEventListener('pointerdown', function (e) { prefetchLink(e.target); }, true);
    document.addEventListener('focusin', function (e) { prefetchLink(e.target); }, true);

    window.addEventListener('popstate', function () {
      navigate(window.location.href, 'pop');
    });

    scheduleIdlePrefetch();
  }

  function initPage(isSoftNav) {
    initTheme();
    initMobileNav();
    initCopy();
    initTabs();
    initReveal(!!isSoftNav);
    initRingHero();
    initGraph();
    initWorkbench();
    initWbTablist();
  }

  function init() {
    bindGlobalListeners();
    initPage();
    initRouter();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MatrixSite = { toast: toast, applyTheme: applyTheme, navigate: navigate, init: initPage };
})();
