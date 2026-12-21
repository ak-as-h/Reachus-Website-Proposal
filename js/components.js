import {
  PROPOSAL_META,
  INTRO_CONTENT,
  WHY_WEBSITE_CONTENT,
  SERVICES_CONTENT,
  APPROACH_CONTENT,
  WHY_US_CONTENT,
  NEXT_STEPS_CONTENT,
  CONTACT_CONTENT,
} from './proposal-data.js';
import { preselectService } from './form.js';

/**
 * Reusable DOM builders for the interactive proposal sections.
 * Content is hydrated directly from proposal-data.js (PDF single source of truth).
 */

export function renderPillars() {
  const container = document.getElementById('pillars-grid');
  if (!container) return;

  container.innerHTML = INTRO_CONTENT.pillars
    .map(
      (pillar, idx) => `
      <article
        class="pillar-card ${idx === 0 ? 'is-active' : ''}"
        data-pillar-index="${idx}"
        tabindex="0"
        data-reveal
        style="--reveal-delay: ${idx * 70}ms"
      >
        <div class="pillar-card__head">
          <span class="pillar-card__num">${pillar.number}</span>
          <span class="pillar-card__dot" aria-hidden="true"></span>
        </div>
        <h3 class="pillar-card__title">${pillar.title}</h3>
        <p class="pillar-card__desc">${pillar.description}</p>
        <span class="pillar-card__rule" aria-hidden="true"></span>
      </article>
    `
    )
    .join('');

  const cards = container.querySelectorAll('.pillar-card');
  const setActive = (activeCard) => {
    cards.forEach((c) => c.classList.toggle('is-active', c === activeCard));
  };
  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => setActive(card));
    card.addEventListener('focus', () => setActive(card));
    card.addEventListener('click', () => setActive(card));
  });
}

export function renderWhyWebsite() {
  const container = document.getElementById('why-website-timeline');
  if (!container) return;

  container.innerHTML = WHY_WEBSITE_CONTENT.points
    .map(
      (point, idx) => `
      <li class="matter-item" data-reveal style="--reveal-delay: ${idx * 65}ms">
        <div class="matter-item__marker" aria-hidden="true">
          <span class="matter-item__num">${point.number}</span>
        </div>
        <div class="matter-item__body">
          <h3 class="matter-item__title">${point.title}</h3>
          <p class="matter-item__desc">${point.description}</p>
        </div>
      </li>
    `
    )
    .join('');
}

export function renderServices() {
  const filterBar = document.getElementById('services-filter');
  const container = document.getElementById('services-categories');
  if (!container) return;

  const totalCount = SERVICES_CONTENT.categories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  if (filterBar) {
    const filterButtons = [
      { id: 'all', label: `All Services`, count: totalCount },
      { id: 'build', label: 'Build', count: 3 },
      { id: 'growth', label: 'Get Found', count: 3 },
      { id: 'brand', label: 'Brand & Content', count: 3 },
      { id: 'essentials', label: 'Essentials', count: 1 },
    ];
    filterBar.innerHTML = filterButtons
      .map(
        (btn, idx) => `
        <button
          type="button"
          class="service-filter-btn ${idx === 0 ? 'is-active' : ''}"
          data-filter="${btn.id}"
          aria-pressed="${idx === 0 ? 'true' : 'false'}"
        >
          <span>${btn.label}</span>
          <span class="service-filter-count">${String(btn.count).padStart(2, '0')}</span>
        </button>
      `
      )
      .join('');
  }

  container.innerHTML = SERVICES_CONTENT.categories
    .map(
      (cat, catIdx) => `
      <section
        class="service-band service-band--${cat.theme}"
        data-category="${cat.id}"
        aria-labelledby="service-cat-${cat.id}"
        data-reveal
        style="--reveal-delay: ${catIdx * 60}ms"
      >
        <header class="service-band__header">
          <span class="service-band__pill" id="service-cat-${cat.id}">${cat.tag}</span>
          <span class="service-band__meta">${String(cat.items.length).padStart(2, '0')} ${cat.items.length === 1 ? 'Service' : 'Services'}</span>
        </header>
        <div class="service-band__list service-band__list--${cat.theme}">
          ${cat.items
            .map(
              (item) => `
              <button
                type="button"
                class="service-row ${item.featured ? 'service-row--featured' : ''}"
                data-select-service="${item.enquiryValue}"
                aria-label="Include ${item.name} in your enquiry"
              >
                <span class="service-row__num">${item.number}</span>
                <span class="service-row__name">${item.name}</span>
                <span class="service-row__action" aria-hidden="true">
                  <span class="service-row__action-text">Enquire</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M5 10h10M11 6l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
              </button>
            `
            )
            .join('')}
        </div>
      </section>
    `
    )
    .join('');

  // Wire category filtering (default shows ALL 10 services)
  if (filterBar) {
    const buttons = filterBar.querySelectorAll('.service-filter-btn');
    const bands = container.querySelectorAll('.service-band');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        bands.forEach((band) => {
          const show = filter === 'all' || band.dataset.category === filter;
          band.hidden = !show;
          if (show) {
            band.classList.add('is-revealed');
          }
        });
      });
    });
  }

  // Click any service row to pre-select it in the enquiry form and scroll smoothly
  container.querySelectorAll('[data-select-service]').forEach((row) => {
    row.addEventListener('click', () => {
      const val = row.getAttribute('data-select-service');
      preselectService(val);
      const target = document.getElementById('enquire-form-card') || document.getElementById('enquire');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      row.classList.add('is-selected-feedback');
      window.setTimeout(() => row.classList.remove('is-selected-feedback'), 1200);
    });
  });
}

export function renderApproach() {
  const container = document.getElementById('approach-steps');
  if (!container) return;

  container.innerHTML = APPROACH_CONTENT.steps
    .map(
      (step, idx) => `
      <li
        class="approach-step ${idx === 0 ? 'is-active' : ''}"
        data-step-index="${idx}"
        data-reveal
        style="--reveal-delay: ${idx * 65}ms"
      >
        <div class="approach-step__rail" aria-hidden="true">
          <span class="approach-step__node">${step.number}</span>
        </div>
        <div class="approach-step__content">
          <h3 class="approach-step__title">${step.title}</h3>
          <p class="approach-step__desc">${step.description}</p>
        </div>
      </li>
    `
    )
    .join('');

  const items = container.querySelectorAll('.approach-step');
  items.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      items.forEach((i) => i.classList.toggle('is-active', i === item));
    });
  });

  // Scroll-lit active step progression inside the timeline
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-passed');
          }
        });
      },
      { rootMargin: '-12% 0px -28% 0px', threshold: 0.25 }
    );
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add('is-passed'));
  }
}

export function renderStrengths() {
  const container = document.getElementById('strengths-grid');
  if (!container) return;

  container.innerHTML = WHY_US_CONTENT.strengths
    .map(
      (item, idx) => `
      <div class="strength-item" data-reveal style="--reveal-delay: ${idx * 75}ms">
        <div class="strength-item__meta">
          <span class="strength-item__diamond" aria-hidden="true"></span>
          <span class="strength-item__num">${item.number}</span>
        </div>
        <p class="strength-item__label">${item.label}</p>
      </div>
    `
    )
    .join('');
}

export function renderNextSteps() {
  const container = document.getElementById('next-steps-list');
  if (!container) return;

  container.innerHTML = NEXT_STEPS_CONTENT.steps
    .map(
      (step, idx) => `
      <li class="next-step" data-reveal style="--reveal-delay: ${idx * 85}ms">
        <span class="next-step__num" aria-hidden="true">${step.number}</span>
        <div class="next-step__content">
          <h3 class="next-step__title">${step.title}</h3>
          <p class="next-step__desc">${step.description}</p>
        </div>
      </li>
    `
    )
    .join('');
}

export function renderFormOptions() {
  const serviceGrid = document.getElementById('form-services-grid');
  if (serviceGrid) {
    serviceGrid.innerHTML = CONTACT_CONTENT.serviceOptions
      .map(
        (opt, idx) => `
        <label class="service-check" for="service-opt-${idx}">
          <input
            type="checkbox"
            id="service-opt-${idx}"
            name="services"
            value="${opt}"
          />
          <span class="service-check__box" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3.5 8.5l3 3 6-6.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="service-check__text">${opt}</span>
        </label>
      `
      )
      .join('');
  }

  const budgetSelect = document.getElementById('budget');
  if (budgetSelect) {
    budgetSelect.innerHTML = CONTACT_CONTENT.budgetOptions
      .map((opt) => `<option value="${opt}">${opt}</option>`)
      .join('');
  }

  const timelineSelect = document.getElementById('timeline');
  if (timelineSelect) {
    timelineSelect.innerHTML =
      '<option value="">Select expected timeline</option>' +
      CONTACT_CONTENT.timelineOptions
        .map((opt) => `<option value="${opt}">${opt}</option>`)
        .join('');
  }
}

export function renderContactLinks() {
  const panel = document.getElementById('contact-cards');
  if (!panel) return;

  panel.innerHTML = `
    <a class="contact-card" href="${PROPOSAL_META.phoneHref}">
      <span class="contact-card__label">CALL</span>
      <span class="contact-card__value">${PROPOSAL_META.phoneDisplay}</span>
    </a>
    <a class="contact-card" href="mailto:${PROPOSAL_META.email}">
      <span class="contact-card__label">EMAIL</span>
      <span class="contact-card__value">${PROPOSAL_META.email}</span>
    </a>
    <a class="contact-card" href="${PROPOSAL_META.websiteUrl}" target="_blank" rel="noopener noreferrer">
      <span class="contact-card__label">WEBSITE</span>
      <span class="contact-card__value">${PROPOSAL_META.websiteDisplay}</span>
    </a>
  `;
}
