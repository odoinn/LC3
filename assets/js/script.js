/* ============================================================
   IVY LEARNING LAB — SCRIPT.JS  v2.2 (GitHub Pages flat build)
   ============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initFilters();
    initContactForm();
    setActiveNavLink();
  });

  /* ── NAVIGATION ─────────────────────────────────────────── */
  function initNav() {
    var hamburger  = document.getElementById('nav-hamburger');
    var mobileMenu = document.getElementById('mobile-menu');
    var svcToggle  = document.getElementById('mobile-svc-toggle');
    var svcSub     = document.getElementById('mobile-svc-sub');

    if (!hamburger || !mobileMenu) return;

    function openMenu() {
      mobileMenu.classList.add('is-open');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
      mobileMenu.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) { closeMenu(); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu();
        hamburger.focus();
      }
    });

    if (svcToggle && svcSub) {
      svcToggle.addEventListener('click', function () {
        var isOpen = svcSub.classList.toggle('is-open');
        svcToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) {
        closeMenu();
        if (svcSub) {
          svcSub.classList.remove('is-open');
          if (svcToggle) svcToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /* ── ACTIVE NAV LINK ────────────────────────────────────── */
  function setActiveNavLink() {
    var path = window.location.pathname;
    var file = path.split('/').pop() || 'index.html';

    var links = document.querySelectorAll(
      '.nav-links a, .mobile-menu-link, .mobile-svc-sub a'
    );

    links.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var linkFile = href.split('/').pop() || 'index.html';
      if (linkFile === file) {
        link.classList.add('active');
      }
    });
  }

  /* ── CASE STUDY FILTERS ──────────────────────────────────── */
  function initFilters() {
    var bar = document.getElementById('cs-filter-bar');
    if (!bar) return;

    var FILTERS = [
      { val: 'all', label: 'All' },
      { val: 'id',  label: 'Instructional design' },
      { val: 'wf',  label: 'Workflow \u0026 production' }
    ];

    var BASE = [
      'padding:8px 20px',
      'border-radius:100px',
      "font-family:'DM Sans',system-ui,sans-serif",
      'font-size:13px',
      'font-weight:500',
      'cursor:pointer',
      'transition:background 0.15s,color 0.15s,border-color 0.15s',
      'border:1.5px solid #111111',
      'background:transparent',
      'color:#111111',
      'white-space:nowrap'
    ].join(';');

    function setActive(btn) {
      btn.style.background  = '#111111';
      btn.style.color       = '#ffffff';
      btn.style.borderColor = '#111111';
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
    }
    function setInactive(btn) {
      btn.style.background  = 'transparent';
      btn.style.color       = '#111111';
      btn.style.borderColor = '#111111';
      btn.classList.remove('is-active');
      btn.setAttribute('aria-pressed', 'false');
    }

    FILTERS.forEach(function (f, i) {
      var btn = document.createElement('button');
      btn.textContent = f.label;
      btn.dataset.cat = f.val;
      btn.style.cssText = BASE;
      btn.setAttribute('type', 'button');
      btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      if (i === 0) setActive(btn);

      btn.addEventListener('mouseenter', function () {
        if (!btn.classList.contains('is-active')) {
          btn.style.background  = '#020873';
          btn.style.borderColor = '#020873';
          btn.style.color       = '#ffffff';
        }
      });
      btn.addEventListener('mouseleave', function () {
        if (!btn.classList.contains('is-active')) setInactive(btn);
      });
      btn.addEventListener('click', function () {
        bar.querySelectorAll('button').forEach(setInactive);
        setActive(btn);
        filterCases(f.val);
      });

      bar.appendChild(btn);
    });

    fixCaseCorners();
  }

  function filterCases(cat) {
    var cards = Array.from(document.querySelectorAll('#case-grid .case-card'));
    cards.forEach(function (c) {
      c.classList.toggle('hidden', cat !== 'all' && c.dataset.cat !== cat);
    });
    fixCaseCorners();
  }

  function fixCaseCorners() {
    var cards   = Array.from(document.querySelectorAll('#case-grid .case-card'));
    var visible = cards.filter(function (c) { return !c.classList.contains('hidden'); });
    var twoCol  = window.innerWidth >= 768;

    visible.forEach(function (c) { c.style.borderRadius = '0'; });

    var n = visible.length;
    if (!twoCol) {
      if (n === 1) { visible[0].style.borderRadius = '8px'; }
      else {
        if (visible[0])   visible[0].style.borderRadius   = '8px 8px 0 0';
        if (visible[n-1]) visible[n-1].style.borderRadius = '0 0 8px 8px';
      }
    } else {
      if (visible[0]) visible[0].style.borderRadius = '12px 0 0 0';
      if (visible[1]) visible[1].style.borderRadius = '0 12px 0 0';
      if (n % 2 === 0) {
        if (visible[n-2]) visible[n-2].style.borderRadius = '0 0 0 12px';
        if (visible[n-1]) visible[n-1].style.borderRadius = '0 0 12px 0';
      } else {
        if (visible[n-1]) visible[n-1].style.borderRadius = '0 0 12px 12px';
      }
      if (n === 1) visible[0].style.borderRadius = '12px';
    }
  }

  var _rt;
  window.addEventListener('resize', function () {
    clearTimeout(_rt);
    _rt = setTimeout(function () {
      if (document.getElementById('case-grid')) fixCaseCorners();
    }, 100);
  });

  /* ── CONTACT FORM ────────────────────────────────────────── */
  function initContactForm() {
    var form    = document.getElementById('contact-form');
    var success = document.getElementById('form-success');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.style.display   = 'none';
      success.style.display = 'flex';
    });
  }

})();
