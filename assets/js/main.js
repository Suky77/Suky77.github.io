(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('.progress-bar');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Current year in the footer (content itself stays fully static).
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Back-to-top works on every page without changing the URL hash.
  document.querySelectorAll('[data-top]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  });

  // Header elevation + reading progress.
  let ticking = false;
  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', scrollY > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progress.style.width = `${ratio * 100}%`;
    }
    ticking = false;
  };
  const requestScrollUI = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  };
  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI);
  updateScrollUI();

  // Accessible mobile navigation.
  const closeNav = () => {
    if (!navToggle || !nav) return;
    root.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开导航菜单');
  };
  const openNav = () => {
    root.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', '关闭导航菜单');
  };
  if (navToggle && nav) {
    navToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeNav() : openNav();
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });
    document.addEventListener('click', (event) => {
      if (root.classList.contains('nav-open') && !nav.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeNav();
        navToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeNav();
    });
  }

  // Reveal on scroll. Content stays visible when JS or observers are unavailable.
  const revealItems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, io) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  // Case-study table of contents: highlight the section currently in view.
  const tocLinks = Array.from(document.querySelectorAll('.case-toc a'));
  if (tocLinks.length) {
    const sections = tocLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    const updateToc = () => {
      const marker = window.scrollY + Math.min(220, window.innerHeight * 0.32);
      let current = sections[0];
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section;
      });
      tocLinks.forEach((link) => {
        const active = current && link.getAttribute('href') === `#${current.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', updateToc, { passive: true });
    window.addEventListener('resize', updateToc);
    updateToc();
  }

  // Accessible image lightbox for the TapTap artwork.
  const lightbox = document.querySelector('[data-lightbox]');
  const zoomTrigger = document.querySelector('[data-zoom]');
  if (lightbox && zoomTrigger) {
    const closeButton = lightbox.querySelector('[data-lightbox-close]');
    let lastFocus = null;
    let hideTimer = null;
    const openLightbox = () => {
      window.clearTimeout(hideTimer);
      lastFocus = document.activeElement;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      window.requestAnimationFrame(() => {
        lightbox.classList.add('is-open');
        window.setTimeout(() => {
          if (closeButton) closeButton.focus();
        }, reduceMotion.matches ? 0 : 40);
      });
    };
    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      hideTimer = window.setTimeout(() => {
        lightbox.hidden = true;
      }, reduceMotion.matches ? 0 : 240);
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };
    zoomTrigger.addEventListener('click', openLightbox);
    if (closeButton) closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }
})();
