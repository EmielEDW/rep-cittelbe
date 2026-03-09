/* ============================================================
   CITTEL — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ---- Mobile nav toggle ---------------------------------- */
  const toggle = document.getElementById('menu-toggle');
  const nav    = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    });

    // Close nav when a link is clicked (mobile)
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Menu openen');
      });
    });

    // Close nav on outside click
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Active nav link ------------------------------------ */
  (function setActiveNav() {
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = (link.getAttribute('href') || '').split('/').pop();
      if (href === current) {
        link.classList.add('active');
      } else if (current === '' && href === 'index.html') {
        link.classList.add('active');
      }
    });
  })();

  /* ---- Footer year ---------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Scroll reveal -------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---- Highlight today's opening hours ------------------- */
  (function highlightToday() {
    const table = document.querySelector('.hours-table');
    if (!table) return;
    const dayIndex = new Date().getDay(); // 0 = Sun, 1 = Mon, ...
    const rows = table.querySelectorAll('tbody tr');
    // rows: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
    const map = { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };
    const rowIdx = map[dayIndex];
    if (rows[rowIdx]) rows[rowIdx].classList.add('today');
  })();

  /* ---- Smooth scroll for anchor links --------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // header height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Header shadow on scroll ---------------------------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(0,0,0,.12)'
        : '0 1px 3px rgba(0,0,0,.08)';
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

})();
