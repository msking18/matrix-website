/* Matrix website — shared interactions (theme, nav, copy, tabs, graph, workbench) */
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
      }
    });
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var drawer = document.querySelector('[data-mobile-nav]');
    if (!toggle || !drawer) return;
    function setOpen(open) {
      drawer.setAttribute('data-open', open ? 'true' : 'false');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    toggle.addEventListener('click', function () {
      setOpen(drawer.getAttribute('data-open') !== 'true');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') { setOpen(false); toggle.focus(); }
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
        }).catch(function () { toast('Copy failed — select the text manually'); });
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
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Conversation DAG (mirrors Matrix's ConversationNodeRecord / ConversationEdgeRecord) ---------- */
  var DAG_W = 200, DAG_H = 84;
  var DAG_NODES = [
    { id: 'node-plan-1', type: 'ROOT', title: 'Architecture & ADR Spec', role: 'planner', provider: 'anthropic', model: 'claude-sonnet-4-5', status: 'COMPLETED', cost: 0.048, memory: ['adr-d10-vault'], x: 134, y: 16 },
    { id: 'node-route-2', type: 'AGENT_BRANCH', title: 'Gateway Router Core', role: 'coder', provider: 'gemini', model: 'gemini-2.5-pro', status: 'COMPLETED', cost: 0.036, memory: ['adr-d10-vault'], x: 16, y: 148 },
    { id: 'node-vault-3', type: 'AGENT_BRANCH', title: 'Enclave Hot-Swap', role: 'coder', provider: 'openrouter', model: 'anthropic/claude-sonnet-4', status: 'RUNNING', cost: 0.041, handoff: 'Switched to OpenRouter after Anthropic 80% daily quota alert. Preserve the enclave API contract.', x: 16, y: 280 },
    { id: 'node-arena-4', type: 'ARENA_FORK', title: 'Arena #1: Local Qwen Coder', role: 'coder', provider: 'ollama', model: 'qwen2.5-coder:14b', status: 'IDLE', cost: 0, worktree: '.matrix/worktrees/arena-qwen', x: 252, y: 280 },
    { id: 'node-dead-5', type: 'DEAD_END', title: 'Sync Keyring Dead-End', role: 'reviewer', provider: 'openai', model: 'gpt-4.1', status: 'DEAD_END', cost: 0.022, x: 252, y: 148 },
    { id: 'adr-d10-vault', type: 'MemoryADRNode', title: 'ADR D10: Zero-Trust Vault', role: 'memory', provider: 'memory', model: 'ADR', status: 'COMPLETED', cost: 0, aux: true, x: 464, y: 16 },
    { id: 'commit-rev-demo-01', type: 'CommitProvenanceNode', title: 'rev-demo-01', role: 'provenance', provider: 'commit', model: 'span-3', status: 'COMPLETED', cost: 0, aux: true, x: 464, y: 124 }
  ];
  var DAG_EDGES = [
    { source: 'node-plan-1', target: 'node-route-2', kind: 'SEQUENTIAL' },
    { source: 'node-route-2', target: 'node-vault-3', kind: 'HOT_SWAP_HANDOFF', reason: '80% daily quota alert' },
    { source: 'node-route-2', target: 'node-arena-4', kind: 'ARENA_FORK' },
    { source: 'node-plan-1', target: 'node-dead-5', kind: 'SEQUENTIAL' },
    { source: 'node-plan-1', target: 'adr-d10-vault', kind: 'MEMORY_ANCHOR' },
    { source: 'node-plan-1', target: 'commit-rev-demo-01', kind: 'SEQUENTIAL' }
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
      var isHot = e.kind === 'HOT_SWAP_HANDOFF';
      var isMem = e.kind === 'MEMORY_ANCHOR';
      var isArena = e.kind === 'ARENA_FORK';
      var stroke = isMem ? 'var(--provider-openrouter)' : isArena ? 'var(--provider-gemini)' : 'var(--mx-line-strong)';
      if (isHot) {
        edgeLayer.appendChild(el('path', { d: d, fill: 'none', stroke: 'var(--mx-line-strong)', 'stroke-width': 7, opacity: 0.22 }));
      }
      edgeLayer.appendChild(el('path', {
        d: d, fill: 'none', stroke: stroke,
        'stroke-width': isHot ? 2 : 1.6,
        'stroke-dasharray': isHot ? '6 4' : isMem ? '2 4' : 'none'
      }));
      var mx = (sx + tx) / 2, my = (sy + ty) / 2;
      if (isHot) {
        edgeLayer.appendChild(el('circle', { cx: mx, cy: my, r: 9, fill: 'var(--mx-panel)', stroke: 'var(--mx-ink-1)', 'stroke-width': 1.2 }));
        edgeLayer.appendChild(el('text', { x: mx + 14, y: my + 3, class: 'dag-edge-label' }, 'Hot-Swap ⚡'));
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
        'aria-label': n.title + ' — ' + n.type + ', ' + n.status
      });
      var spine = DAG_PROVIDER[n.provider] || 'var(--mx-line-strong)';
      g.appendChild(el('rect', { class: 'dag-node__bg', x: n.x, y: n.y, width: DAG_W, height: DAG_H, rx: 10 }));
      g.appendChild(el('rect', { class: 'dag-node__spine', x: n.x, y: n.y, width: 3, height: DAG_H, rx: 1.5, fill: spine }));
      var st = DAG_STATUS[n.status] || DAG_STATUS.IDLE;
      g.appendChild(el('circle', { cx: n.x + 15, cy: n.y + 17, r: 3, fill: st.color }));
      g.appendChild(el('text', { x: n.x + 23, y: n.y + 20, class: 'dag-node__status', fill: st.color }, st.label));
      var typeLabel = n.type === 'MemoryADRNode' ? 'MEMORY' : n.type === 'CommitProvenanceNode' ? 'COMMIT' : n.type;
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

    select(activeId || 'node-vault-3');
  }

  function initGraph() {
    renderDag(document.querySelector('[data-graph]'), document.querySelector('[data-graph-detail]'), 'node-vault-3');
    document.querySelectorAll('[data-dag]').forEach(function (root) {
      renderDag(root.querySelector('[data-dag-svg]'), root.querySelector('[data-dag-detail]'), 'node-vault-3');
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

  function init() {
    initTheme();
    initMobileNav();
    initCopy();
    initTabs();
    initReveal();
    initGraph();
    initWorkbench();
    initWbTablist();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MatrixSite = { toast: toast, applyTheme: applyTheme };
})();
