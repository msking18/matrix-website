/* Matrix docs: search modal, TOC scrollspy, mobile sidebar */
(function () {
  'use strict';

  function getIndex() {
    return Array.isArray(window.MATRIX_SEARCH_INDEX) ? window.MATRIX_SEARCH_INDEX : [];
  }
  var docsGlobalsBound = false;
  var tocObserver = null;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function highlight(text, terms) {
    var safe = escapeHtml(text);
    if (!terms.length) return safe;
    var re = new RegExp('(' + terms.map(escapeRegExp).join('|') + ')', 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  /* ---------- Search modal ---------- */
  var modal, input, resultsEl, selected = 0, currentResults = [];

  function buildModal() {
    modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.setAttribute('data-open', 'false');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Search documentation');
    modal.innerHTML =
      '<div class="search-dialog">' +
        '<div class="search-dialog__input-row">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
          '<input type="search" placeholder="Search docs: commands, settings, endpoints..." aria-label="Search documentation" autocomplete="off" spellcheck="false">' +
          '<span class="search-dialog__esc">ESC</span>' +
        '</div>' +
        '<div class="search-results" role="listbox"></div>' +
        '<div class="search-dialog__foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div>' +
      '</div>';
    document.body.appendChild(modal);
    input = modal.querySelector('input');
    resultsEl = modal.querySelector('.search-results');

    modal.addEventListener('click', function (e) { if (e.target === modal) closeSearch(); });
    input.addEventListener('input', function () { runSearch(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSelection(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSelection(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openSelected(); }
      else if (e.key === 'Escape') { closeSearch(); }
    });
  }

  var lastOpener = null;
  function modalFocusables() {
    return Array.prototype.slice.call(modal.querySelectorAll('input, button, a[href], textarea, select, [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
  }
  function trapTab(e) {
    if (e.key !== 'Tab' || modal.getAttribute('data-open') !== 'true') return;
    var items = modalFocusables();
    if (!items.length) { e.preventDefault(); return; }
    var first = items[0], last = items[items.length - 1];
    var active = document.activeElement;
    if (e.shiftKey && (active === first || !modal.contains(active))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !modal.contains(active))) { e.preventDefault(); first.focus(); }
  }

  function openSearch() {
    if (!modal) buildModal();
    lastOpener = document.activeElement;
    if (!modal.__trap) { modal.__trap = true; document.addEventListener('keydown', trapTab, true); }
    modal.setAttribute('data-open', 'true');
    document.body.style.overflow = 'hidden';
    input.value = '';
    runSearch('');
    setTimeout(function () { input.focus(); }, 20);
  }
  function closeSearch() {
    if (!modal) return;
    modal.setAttribute('data-open', 'false');
    document.body.style.overflow = '';
    if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
    lastOpener = null;
  }

  function scoreEntry(entry, terms) {
    var title = (entry.title || '').toLowerCase();
    var page = (entry.pageTitle || '').toLowerCase();
    var text = (entry.text || '').toLowerCase();
    var score = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      if (title.indexOf(t) !== -1) score += 12;
      if (page.indexOf(t) !== -1) score += 4;
      if (text.indexOf(t) !== -1) score += 2;
      if (title.indexOf(t) === 0) score += 6;
    }
    return score;
  }

  function runSearch(query) {
    var index = getIndex();
    var q = query.trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    if (!terms.length) {
      currentResults = index.slice(0, 10);
    } else {
      currentResults = index
        .map(function (entry) { return { entry: entry, score: scoreEntry(entry, terms) }; })
        .filter(function (x) { return x.score > 0; })
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 14)
        .map(function (x) { return x.entry; });
    }
    selected = 0;
    renderResults(terms);
  }

  function renderResults(terms) {
    if (!currentResults.length) {
      resultsEl.innerHTML = '<div class="search-empty">No matches for “' + escapeHtml(input.value) + '”. Try “sandbox”, “provenance”, “budget” or “/v1/turns”.</div>';
      return;
    }
    resultsEl.innerHTML = currentResults.map(function (entry, i) {
      var snippet = entry.text || '';
      if (terms.length) {
        var lower = snippet.toLowerCase();
        var pos = lower.indexOf(terms[0]);
        if (pos > 60) snippet = '…' + snippet.slice(pos - 40);
      }
      if (snippet.length > 150) snippet = snippet.slice(0, 150) + '…';
      return '<a class="search-result' + (i === selected ? ' is-selected' : '') + '" role="option" aria-selected="' + (i === selected) + '" href="' + entry.url + '" data-index="' + i + '">' +
        '<div class="search-result__top"><span class="search-result__title">' + highlight(entry.title, terms) + '</span><span class="search-result__page">' + escapeHtml(entry.pageTitle) + '</span></div>' +
        '<span class="search-result__snippet">' + highlight(snippet, terms) + '</span>' +
      '</a>';
    }).join('');
    resultsEl.querySelectorAll('.search-result').forEach(function (a) {
      a.addEventListener('click', function () { closeSearch(); });
      a.addEventListener('mousemove', function () {
        var idx = parseInt(a.getAttribute('data-index'), 10);
        if (idx !== selected) { selected = idx; updateSelection(); }
      });
    });
  }

  function updateSelection() {
    resultsEl.querySelectorAll('.search-result').forEach(function (a, i) {
      a.classList.toggle('is-selected', i === selected);
      a.setAttribute('aria-selected', i === selected ? 'true' : 'false');
      if (i === selected && a.scrollIntoView) a.scrollIntoView({ block: 'nearest' });
    });
  }
  function moveSelection(delta) {
    if (!currentResults.length) return;
    selected = (selected + delta + currentResults.length) % currentResults.length;
    updateSelection();
  }
  function openSelected() {
    var entry = currentResults[selected];
    if (!entry) return;
    closeSearch();
    if (window.MatrixSite && typeof window.MatrixSite.navigate === 'function') {
      window.MatrixSite.navigate(entry.url, 'push');
    } else {
      window.location.href = entry.url;
    }
  }

  function initSearch() {
    document.querySelectorAll('[data-search-open]').forEach(function (btn) {
      btn.addEventListener('click', openSearch);
    });
  }

  /* ---------- TOC + scrollspy ---------- */
  function initToc() {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    var toc = document.querySelector('[data-toc]');
    var prose = document.querySelector('.prose');
    if (!toc || !prose) return;
    var headings = Array.prototype.slice.call(prose.querySelectorAll('h2[id], h3[id]'));
    if (!headings.length) { toc.innerHTML = '<p class="docs-toc__label">On this page</p><p class="muted" style="font-size:12px">No sections.</p>'; return; }
    toc.innerHTML = '<p class="docs-toc__label">On this page</p><nav class="docs-toc__list" aria-label="On this page">' +
      headings.map(function (h) {
        return '<a class="docs-toc__link' + (h.tagName === 'H3' ? ' docs-toc__link--h3' : '') + '" href="#' + h.id + '">' + escapeHtml(h.textContent) + '</a>';
      }).join('') + '</nav>';

    var links = Array.prototype.slice.call(toc.querySelectorAll('.docs-toc__link'));

    function setActive(id) {
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + id); });
    }

    if ('IntersectionObserver' in window) {
      var visible = {};
      tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
        for (var i = 0; i < headings.length; i++) {
          if (visible[headings[i].id]) { setActive(headings[i].id); return; }
        }
      }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
      headings.forEach(function (h) { tocObserver.observe(h); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function () { setActive(a.getAttribute('href').slice(1)); });
    });
    setActive(headings[0].id);
  }

  /* ---------- Mobile docs sidebar ---------- */
  function setSidebarOpen(open) {
    var sidebar = document.querySelector('[data-docs-sidebar]');
    var backdrop = document.querySelector('[data-docs-backdrop]');
    var buttons = document.querySelectorAll('[data-docs-menu]');
    if (!sidebar) return;
    sidebar.setAttribute('data-open', open ? 'true' : 'false');
    if (backdrop) backdrop.setAttribute('data-open', open ? 'true' : 'false');
    buttons.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  }

  function initSidebar() {
    var sidebar = document.querySelector('[data-docs-sidebar]');
    var backdrop = document.querySelector('[data-docs-backdrop]');
    var buttons = document.querySelectorAll('[data-docs-menu]');
    if (!sidebar) return;
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { setSidebarOpen(sidebar.getAttribute('data-open') !== 'true'); });
    });
    if (backdrop) backdrop.addEventListener('click', function () { setSidebarOpen(false); });
    sidebar.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setSidebarOpen(false); }); });
  }

  function bindDocsGlobals() {
    if (docsGlobalsBound) return;
    docsGlobalsBound = true;
    document.addEventListener('keydown', function (e) {
      var hasDocs = !!document.querySelector('[data-search-open]');
      var target = e.target;
      var typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        if (!hasDocs && !(modal && modal.getAttribute('data-open') === 'true')) return;
        e.preventDefault();
        if (modal && modal.getAttribute('data-open') === 'true') closeSearch(); else openSearch();
      } else if (e.key === '/' && hasDocs && !typing && !(modal && modal.getAttribute('data-open') === 'true')) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        if (modal && modal.getAttribute('data-open') === 'true') closeSearch();
        var sidebar = document.querySelector('[data-docs-sidebar]');
        if (sidebar && sidebar.getAttribute('data-open') === 'true') setSidebarOpen(false);
      }
    });
  }

  function initPage() {
    closeSearch();
    initSearch();
    initToc();
    initSidebar();
  }

  function init() {
    bindDocsGlobals();
    initPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MatrixDocs = { init: initPage, openSearch: openSearch, closeSearch: closeSearch };
})();
