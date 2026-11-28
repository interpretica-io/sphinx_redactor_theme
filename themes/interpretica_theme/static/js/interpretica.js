/*
 * Interpretica docs theme — behaviour.
 * No dependencies; safe to load at the end of <body>.
 */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;

  /* ─── Responsive tables ───────────────────────────────────── */
  Array.prototype.forEach.call(doc.querySelectorAll('table.docutils'), function (t) {
    if (t.classList.contains('footnote') || t.classList.contains('field-list')) return;
    if (t.parentNode.classList.contains('table-wrap')) return;
    var w = doc.createElement('div');
    w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  /* ─── Mobile navigation drawer ────────────────────────────── */
  var toggle = doc.getElementById('js-navigation-toggle');
  var backdrop = doc.getElementById('js-backdrop');
  var sidebar = doc.getElementById('js-sidebar');

  function setMenu(open) {
    body.classList.toggle('mobile-menu-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (toggle) toggle.addEventListener('click', function () {
    setMenu(!body.classList.contains('mobile-menu-open'));
  });
  if (backdrop) backdrop.addEventListener('click', function () { setMenu(false); });
  if (sidebar) sidebar.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  /* Keep the current page visible in a long sidebar. */
  if (sidebar) {
    var current = sidebar.querySelectorAll('a.current, li.current > a');
    var last = current[current.length - 1];
    if (last && last.scrollIntoView) {
      var r = last.getBoundingClientRect();
      var s = sidebar.getBoundingClientRect();
      if (r.bottom > s.bottom || r.top < s.top) {
        sidebar.scrollTop += r.top - s.top - s.height / 3;
      }
    }
  }

  /* ─── Keyboard: "/" focuses search, Esc closes the drawer ─── */
  var search = doc.getElementById('js-search-input');
  doc.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
    if (e.key === '/' && !typing && search && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      search.focus();
      search.select();
    } else if (e.key === 'Escape') {
      setMenu(false);
      if (doc.activeElement === search) search.blur();
    }
  });

  /* ─── Copy button on code blocks ──────────────────────────── */
  var COPY = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 3.2V3a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  var DONE = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function codeText(pre) {
    var clone = pre.cloneNode(true);
    /* Drop prompts and output markers that pygments tags (gp/go). */
    Array.prototype.forEach.call(clone.querySelectorAll('.gp, .go, .linenos'), function (n) {
      n.parentNode.removeChild(n);
    });
    return clone.textContent.replace(/\n$/, '');
  }

  if (navigator.clipboard) {
    Array.prototype.forEach.call(doc.querySelectorAll('div.highlight'), function (hl) {
      var pre = hl.querySelector('pre');
      if (!pre) return;
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.setAttribute('aria-label', 'Copy code');
      btn.innerHTML = COPY;
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(codeText(pre)).then(function () {
          btn.innerHTML = DONE;
          btn.classList.add('is-done');
          setTimeout(function () { btn.innerHTML = COPY; btn.classList.remove('is-done'); }, 1400);
        });
      });
      hl.appendChild(btn);
    });
  }

  /* ─── "On this page" scroll-spy ───────────────────────────── */
  var tocNav = doc.getElementById('js-page-toc');
  if (tocNav) {
    var items = [];
    Array.prototype.forEach.call(tocNav.querySelectorAll('a[href^="#"]'), function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var sec = id && doc.getElementById(id);
      if (!sec) return;
      var head = sec.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6') || sec;
      items.push({ a: a, el: head });
    });

    var active = null;
    var ticking = false;
    function spy() {
      ticking = false;
      var line = 96;
      var cur = null;
      for (var i = 0; i < items.length; i++) {
        if (items[i].el.getBoundingClientRect().top <= line) cur = items[i];
        else break;
      }
      /* At the very bottom, the last section wins even if short. */
      if (items.length && window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 4) {
        cur = items[items.length - 1];
      }
      if (cur === active) return;
      if (active) active.a.classList.remove('is-active');
      active = cur;
      if (active) active.a.classList.add('is-active');
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(spy); }
    }, { passive: true });
    spy();
  }
})();
