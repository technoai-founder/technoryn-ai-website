/* TECHNORYN AI — lightweight shared behaviour. No dependencies. */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var opening = document.getElementById('opening');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Year in footer */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Mobile navigation */
  function closeMenu() {
    if (!header || !toggle || !mobileNav) return;
    header.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    mobileNav.hidden = true;
  }
  function openMenu() {
    if (!header || !toggle || !mobileNav) return;
    header.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    mobileNav.hidden = false;
  }
  if (toggle && mobileNav && header) {
    toggle.addEventListener('click', function () {
      if (header.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* Header state on scroll */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Opening animation: plays once per load and never blocks interaction.
     Remove the layer after it finishes so it leaves no trace. */
  if (opening) {
    if (reduced) {
      opening.remove();
    } else {
      var removeOpening = function () {
        if (opening && opening.parentNode) opening.remove();
      };
      opening.addEventListener('animationend', function (e) {
        if (e.animationName === 'openingDone') removeOpening();
      });
      window.setTimeout(removeOpening, 1500);
    }
  }

  /* Soft reveal on scroll. Elements stay visible when JS is off or motion is reduced. */
  if (!reduced && 'IntersectionObserver' in window) {
    var items = document.querySelectorAll('[data-reveal]');
    if (items.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach(function (el) {
        el.classList.add('reveal-ready');
        io.observe(el);
      });
    }
  }
})();
