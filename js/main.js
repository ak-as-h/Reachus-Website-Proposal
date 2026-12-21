import {
  renderPillars,
  renderWhyWebsite,
  renderServices,
  renderApproach,
  renderStrengths,
  renderNextSteps,
  renderFormOptions,
  renderContactLinks,
} from './components.js';
import { initProposalDownload } from './download.js';
import { initEnquiryForm } from './form.js';

function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

function initHeaderAndProgress() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const floatingBtn = document.getElementById('floating-download');
  const hero = document.getElementById('overview');
  const enquire = document.getElementById('enquire');

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (floatingBtn && hero && enquire) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      const enquireTop = enquire.getBoundingClientRect().top;
      const shouldShow = heroBottom < 120 && enquireTop > window.innerHeight * 0.72;
      floatingBtn.classList.toggle('is-visible', shouldShow);
      floatingBtn.setAttribute('aria-hidden', String(!shouldShow));
      floatingBtn.tabIndex = shouldShow ? 0 : -1;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initTimelineSpines() {
  const spines = document.querySelectorAll('[data-scroll-spine]');
  if (!spines.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    spines.forEach((s) => s.style.setProperty('--spine-progress', '1'));
    return;
  }

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    spines.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const start = vh * 0.78;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, rect.height)));
      el.style.setProperty('--spine-progress', progress.toFixed(3));
    });
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const sectionIds = [...new Set(navLinks.map((l) => l.getAttribute('href')?.replace('#', '')).filter(Boolean))];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestId = '';
        let bestScore = 0;
        ratios.forEach((score, id) => {
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        });
        if (bestId) setActive(bestId);
      },
      { rootMargin: '-18% 0px -42% 0px', threshold: [0.05, 0.2, 0.4, 0.65] }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const closeBtn = document.getElementById('mobile-menu-close');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('nav-locked', open);
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });
  closeBtn?.addEventListener('click', () => setOpen(false));
  backdrop?.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('a, button[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

function initSmoothAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', href);
    });
  });
}

function bootstrap() {
  // Hydrate all modular proposal sections from proposal-data.js
  renderPillars();
  renderWhyWebsite();
  renderServices();
  renderApproach();
  renderStrengths();
  renderNextSteps();
  renderFormOptions();
  renderContactLinks();

  // Initialize interactive behaviors
  initProposalDownload();
  initEnquiryForm();
  initScrollReveal();
  initHeaderAndProgress();
  initTimelineSpines();
  initScrollSpy();
  initMobileNav();
  initSmoothAnchorScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
