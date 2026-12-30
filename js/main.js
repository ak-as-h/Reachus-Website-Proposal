import { SERVICES, formatRangeINR } from './proposal-data.js';
import { initProposalForm, getFormClientSnapshot } from './form.js';
import { triggerPersonalisedPdfDownload } from './pdf-generator.js';

const STORAGE_KEY = 'reachus_proposal_selection_v6';

const state = {
  currentPage: 'select',
  selectedIds: [],
  selectedPackageByService: {
    'custom-software': 'starter',
    ecommerce: 'starter-online-store',
    'personal-branding': 'pb-consultation',
  },
  selectedOptionsByService: {
    'performance-marketing': ['meta-ads', 'google-ads'],
    'branding-design': ['logo-design'],
    'content-video': ['reel-pack-12'],
    'hosting-domain-email': ['domain-hosting-bundle'],
  },
};

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const validIds = new Set(SERVICES.map((s) => s.id));
    if (Array.isArray(parsed.selectedIds)) {
      state.selectedIds = parsed.selectedIds.filter((id) => validIds.has(id));
    }
    if (parsed.selectedPackageByService && typeof parsed.selectedPackageByService === 'object') {
      for (const service of SERVICES) {
        if (service.pricing.type !== 'packages') continue;
        const savedPkg = parsed.selectedPackageByService[service.id];
        if (service.pricing.packages.some((p) => p.id === savedPkg)) {
          state.selectedPackageByService[service.id] = savedPkg;
        }
      }
    }
    if (parsed.selectedOptionsByService && typeof parsed.selectedOptionsByService === 'object') {
      for (const service of SERVICES) {
        if (service.pricing.type !== 'options') continue;
        const saved = parsed.selectedOptionsByService[service.id];
        const allowed = new Set(service.pricing.options.map((o) => o.id));
        if (Array.isArray(saved)) {
          const validSaved = saved.filter((id) => allowed.has(id));
          if (validSaved.length) state.selectedOptionsByService[service.id] = validSaved;
        }
      }
    }
  } catch {
    // ignore storage errors
  }
}

function persistState() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedIds: state.selectedIds,
        selectedPackageByService: state.selectedPackageByService,
        selectedOptionsByService: state.selectedOptionsByService,
      })
    );
  } catch {
    // ignore storage errors
  }
}

function getChosenPackage(service) {
  const pkgId = state.selectedPackageByService[service.id] || service.pricing.defaultPackageId;
  return service.pricing.packages.find((p) => p.id === pkgId) || service.pricing.packages[0];
}

function getSelectedServices() {
  const idSet = new Set(state.selectedIds);
  return SERVICES.filter((s) => idSet.has(s.id));
}

function getChosenOptions(service) {
  const ids =
    state.selectedOptionsByService[service.id] ||
    service.pricing.defaultSelectedOptionIds ||
    [];
  const chosen = service.pricing.options.filter((o) => ids.includes(o.id));
  return chosen.length ? chosen : [service.pricing.options[0]];
}

function computeSummary(selectedServices) {
  let oneTimeMin = 0;
  let oneTimeMax = 0;
  let monthlyMin = 0;
  let monthlyMax = 0;
  let yearlyMin = 0;
  let yearlyMax = 0;
  let unpublishedCount = 0;
  let hasGstNote = false;
  let oneTimeIsOnwards = false;
  let monthlyIsOnwards = false;
  let yearlyIsOnwards = false;

  for (const service of selectedServices) {
    if (service.pricing.type === 'range') {
      if (service.pricing.cadence === 'monthly') {
        monthlyMin += service.pricing.minAmount;
        monthlyMax += service.pricing.maxAmount;
      } else if (service.pricing.cadence === 'yearly') {
        yearlyMin += service.pricing.minAmount;
        yearlyMax += service.pricing.maxAmount;
      } else {
        oneTimeMin += service.pricing.minAmount;
        oneTimeMax += service.pricing.maxAmount;
      }
    } else if (service.pricing.type === 'packages') {
      const pkg = getChosenPackage(service);
      oneTimeMin += pkg.initialAmount;
      oneTimeMax += pkg.initialAmount;
      if (pkg.isOnwards) oneTimeIsOnwards = true;
      monthlyMin += pkg.monthlyAmount || 0;
      monthlyMax += pkg.monthlyAmount || 0;
      if (service.pricing.taxNote) hasGstNote = true;
    } else if (service.pricing.type === 'options') {
      const chosen = getChosenOptions(service);
      for (const opt of chosen) {
        if (opt.cadence === 'monthly') {
          monthlyMin += opt.minAmount;
          monthlyMax += opt.maxAmount;
          if (opt.isOnwards) monthlyIsOnwards = true;
        } else if (opt.cadence === 'yearly') {
          yearlyMin += opt.minAmount;
          yearlyMax += opt.maxAmount;
          if (opt.isOnwards) yearlyIsOnwards = true;
        } else {
          oneTimeMin += opt.minAmount;
          oneTimeMax += opt.maxAmount;
          if (opt.isOnwards) oneTimeIsOnwards = true;
        }
      }
    } else {
      unpublishedCount += 1;
    }
  }

  return {
    oneTimeMin,
    oneTimeMax,
    monthlyMin,
    monthlyMax,
    yearlyMin,
    yearlyMax,
    unpublishedCount,
    hasGstNote,
    oneTimeIsOnwards,
    monthlyIsOnwards,
    yearlyIsOnwards,
  };
}

let toastTimer;
function showToast(message) {
  let toast = document.getElementById('proposal-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'proposal-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* =========================================================================
   PAGE 01 — Service Selection UI
   ========================================================================= */

function renderServiceSelector() {
  const grid = document.getElementById('service-selector-grid');
  if (!grid) return;

  grid.innerHTML = SERVICES.map((service) => {
    const selected = state.selectedIds.includes(service.id);
    return `
      <button
        type="button"
        class="service-select-card ${selected ? 'is-selected' : ''}"
        data-service-id="${service.id}"
        aria-pressed="${selected}"
      >
        <div class="service-select-card__top">
          <div class="service-select-card__identity">
            <span class="service-select-card__num">${service.number}</span>
            <span class="service-select-card__icon" aria-hidden="true">${service.icon}</span>
          </div>
          <span class="service-select-card__check" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M3.2 8.4l3.1 3.1 6.5-6.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
        <span class="service-select-card__cat">${service.category}</span>
        <h3 class="service-select-card__name">${service.name}</h3>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-service-id]').forEach((card) => {
    card.addEventListener('click', () => {
      toggleServiceSelection(card.getAttribute('data-service-id'));
    });
  });

  updateSelectionCounters();
}

function toggleServiceSelection(id) {
  const idx = state.selectedIds.indexOf(id);
  if (idx >= 0) {
    state.selectedIds.splice(idx, 1);
  } else {
    state.selectedIds.push(id);
  }
  persistState();

  const card = document.querySelector(`[data-service-id="${id}"]`);
  if (card) {
    const isSelected = state.selectedIds.includes(id);
    card.classList.toggle('is-selected', isSelected);
    card.setAttribute('aria-pressed', String(isSelected));
  }

  const errEl = document.getElementById('selection-error-msg');
  if (errEl && state.selectedIds.length > 0) errEl.hidden = true;

  updateSelectionCounters();
}

function updateSelectionCounters() {
  const count = state.selectedIds.length;
  const label = `${count} ${count === 1 ? 'Service' : 'Services'} Selected`;

  const topCount = document.getElementById('top-selected-count');
  const bottomCount = document.getElementById('bottom-selected-count');
  const bottomHint = document.getElementById('bottom-selected-hint');
  const continueBtn = document.getElementById('continue-to-proposal-btn');
  const clearBtn = document.getElementById('clear-selections-btn');

  if (topCount) topCount.textContent = `${count} of ${SERVICES.length} Selected`;
  if (bottomCount) bottomCount.textContent = label;
  if (bottomHint) {
    bottomHint.textContent = count === 0 ? 'Select at least one service' : '';
  }
  if (continueBtn) {
    continueBtn.setAttribute('aria-disabled', String(count === 0));
    continueBtn.classList.toggle('is-disabled-look', count === 0);
  }
  if (clearBtn) {
    clearBtn.hidden = count === 0;
  }
}

/* =========================================================================
   PAGE 02 — Personalized Proposal Rendering
   ========================================================================= */

function renderProposalPage() {
  const selected = getSelectedServices();
  const listEl = document.getElementById('selected-services-list');
  if (!listEl) return;

  listEl.innerHTML = selected
    .map(
      (service) => `
      <article class="detail-card" data-detail-id="${service.id}">
        <header class="detail-card__header">
          <div class="detail-card__title-group">
            <span class="detail-card__num">${service.number}</span>
            <span class="detail-card__icon" aria-hidden="true">${service.icon}</span>
            <div>
              <span class="detail-card__category">${service.category}</span>
              <h2 class="detail-card__title">${service.name}</h2>
            </div>
          </div>
          <button
            type="button"
            class="detail-card__remove"
            data-remove-service="${service.id}"
            aria-label="Remove ${service.name} from proposal"
          >
            Remove
          </button>
        </header>

        <p class="detail-card__desc">${service.description}</p>

        <div class="detail-card__deliverables">
          <h3 class="detail-card__subhead">WHAT THIS INCLUDES</h3>
          <ul>
            ${service.deliverables.map((d) => `<li>${d}</li>`).join('')}
          </ul>
        </div>

        <div class="detail-card__pricing">
          ${renderServicePricingBlock(service)}
        </div>
      </article>
    `
    )
    .join('');

  // Bind Remove buttons
  listEl.querySelectorAll('[data-remove-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-service');
      state.selectedIds = state.selectedIds.filter((s) => s !== id);
      persistState();
      renderServiceSelector();
      if (state.selectedIds.length === 0) {
        goToPage('select');
        showToast('All services removed. Select at least one service to continue.');
      } else {
        renderProposalPage();
        showToast('Service removed from your proposal.');
      }
    });
  });

  // Bind per-service package selector buttons
  listEl.querySelectorAll('[data-package-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceId = btn.getAttribute('data-package-service');
      const pkgId = btn.getAttribute('data-package-id');
      state.selectedPackageByService[serviceId] = pkgId;
      persistState();
      listEl.querySelectorAll(`[data-package-service="${serviceId}"]`).forEach((b) => {
        const active = b.getAttribute('data-package-id') === pkgId;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderQuoteSummary();
      renderFormSelectedPills();
    });
  });

  // Bind multi-option line-item toggles
  listEl.querySelectorAll('[data-option-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceId = btn.getAttribute('data-option-service');
      const optionId = btn.getAttribute('data-option-id');
      const current = [...(state.selectedOptionsByService[serviceId] || [])];
      const idx = current.indexOf(optionId);
      if (idx >= 0) {
        if (current.length === 1) {
          showToast('Keep at least one option selected for this service.');
          return;
        }
        current.splice(idx, 1);
      } else {
        current.push(optionId);
      }
      state.selectedOptionsByService[serviceId] = current;
      persistState();

      listEl.querySelectorAll(`[data-option-service="${serviceId}"]`).forEach((b) => {
        const active = current.includes(b.getAttribute('data-option-id'));
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderQuoteSummary();
      renderFormSelectedPills();
    });
  });

  renderQuoteSummary();
  renderFormSelectedPills();
}

function renderServicePricingBlock(service) {
  const { pricing } = service;

  if (pricing.type === 'range') {
    return `
      <div class="price-box price-box--published">
        <span class="price-box__tag">${pricing.billingLabel}</span>
        <strong class="price-box__amount">${pricing.displayText}</strong>
        <span class="price-box__detail">${pricing.unitText}</span>
        ${pricing.scopeNote ? `<p class="price-box__scope">${pricing.scopeNote}</p>` : ''}
      </div>
    `;
  }

  if (pricing.type === 'packages') {
    const selectedPkg = getChosenPackage(service);
    const gridClass = pricing.packages.length === 4 ? 'packages-grid packages-grid--2' : 'packages-grid';
    return `
      <div class="packages-head">
        <span class="detail-card__subhead">SELECT A PACKAGE</span>
        ${pricing.taxNote ? `<span class="tax-pill">${pricing.taxNote}</span>` : ''}
      </div>
      <div class="${gridClass}" role="group" aria-label="${service.name} packages">
        ${pricing.packages
        .map((pkg) => {
          const active = pkg.id === selectedPkg.id;
          const isHybrid = pkg.initialAmount > 0 && pkg.monthlyAmount > 0;
          return `
              <button
                type="button"
                class="package-card ${active ? 'is-selected' : ''}"
                data-package-service="${service.id}"
                data-package-id="${pkg.id}"
                aria-pressed="${active}"
              >
                <div class="package-card__top">
                  <span class="package-card__name">${pkg.name}</span>
                  <span class="package-card__radio" aria-hidden="true"></span>
                </div>
                <div class="package-card__price">
                  <strong>${pkg.initialText}</strong>
                  <span>${isHybrid ? 'initial price' : pkg.monthlyText}</span>
                </div>
                ${isHybrid ? `<div class="package-card__monthly">${pkg.monthlyText}</div>` : ''}
                ${pkg.scopeNote ? `<p class="package-card__scope">${pkg.scopeNote}</p>` : ''}
              </button>
            `;
        })
        .join('')}
      </div>
      ${pricing.taxNote ? `<p class="pricing-clarifier">${pricing.taxNote}</p>` : ''}
    `;
  }

  if (pricing.type === 'options') {
    const selectedIds = getChosenOptions(service).map((o) => o.id);
    return `
      <div class="packages-head">
        <span class="detail-card__subhead">SELECT OPTION(S)</span>
        <span class="option-hint">${pricing.selectHint}</span>
      </div>
      <div class="options-grid" role="group" aria-label="${service.name} options">
        ${pricing.options
        .map((opt) => {
          const active = selectedIds.includes(opt.id);
          return `
              <button
                type="button"
                class="option-card ${active ? 'is-selected' : ''}"
                data-option-service="${service.id}"
                data-option-id="${opt.id}"
                aria-pressed="${active}"
              >
                <div class="option-card__top">
                  <span class="option-card__name">${opt.name}</span>
                  <span class="option-card__check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                      <path d="M3.2 8.4l3.1 3.1 6.5-6.8" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div class="option-card__current">
                  <span class="option-card__label">${opt.label || (opt.cadence === 'monthly' ? 'Monthly' : 'One-time')}</span>
                  <strong>${opt.displayText}</strong>
                </div>
                ${opt.scopeNote ? `<p class="option-card__scope">${opt.scopeNote}</p>` : ''}
              </button>
            `;
        })
        .join('')}
      </div>
      ${pricing.note ? `<p class="pricing-clarifier">${pricing.note}</p>` : ''}
    `;
  }

  return `
    <div class="price-box price-box--unpublished">
      <div class="price-box__row">
        <span class="price-box__tag">${pricing.statusLabel} · ${pricing.billingLabel}</span>
      </div>
      <p class="price-box__unpublished-text">${pricing.displayText}</p>
    </div>
  `;
}

function renderQuoteSummary() {
  const selected = getSelectedServices();
  const summary = computeSummary(selected);

  const countEl = document.getElementById('summary-service-count');
  const itemsEl = document.getElementById('summary-items-list');
  const totalsEl = document.getElementById('summary-totals');
  const taxNoteEl = document.getElementById('summary-tax-note');

  if (countEl) {
    countEl.textContent = `${selected.length} ${selected.length === 1 ? 'Service' : 'Services'} Selected`;
  }

  if (itemsEl) {
    const rows = [];
    for (const s of selected) {
      if (s.pricing.type === 'packages') {
        const pkg = getChosenPackage(s);
        rows.push(`
          <li>
            <span class="quote-summary__name">${s.number}. ${s.name} (${pkg.name})</span>
          </li>
        `);
      } else if (s.pricing.type === 'options') {
        const chosen = getChosenOptions(s);
        for (const opt of chosen) {
          rows.push(`
            <li>
              <span class="quote-summary__name">${s.number}. ${opt.name}</span>
            </li>
          `);
        }
      } else {
        rows.push(`
          <li>
            <span class="quote-summary__name">${s.number}. ${s.name}</span>
          </li>
        `);
      }
    }
    itemsEl.innerHTML = rows.join('');
  }

  if (totalsEl) {
    const rows = [];
    if (summary.oneTimeMax > 0) {
      const suffix = summary.oneTimeIsOnwards ? ' onwards' : '';
      rows.push(`
        <div class="total-row">
          <span>Estimated One-Time</span>
          <strong>${formatRangeINR(summary.oneTimeMin, summary.oneTimeMax, suffix)}</strong>
        </div>
      `);
    }
    if (summary.monthlyMax > 0) {
      const mSuffix = summary.monthlyIsOnwards ? '/mo onwards' : '/mo';
      rows.push(`
        <div class="total-row">
          <span>Estimated Monthly</span>
          <strong>${formatRangeINR(summary.monthlyMin, summary.monthlyMax, mSuffix)}</strong>
        </div>
      `);
    }
    if (summary.yearlyMax > 0) {
      const ySuffix = summary.yearlyIsOnwards ? '/yr onwards' : '/yr';
      rows.push(`
        <div class="total-row">
          <span>Estimated Yearly</span>
          <strong>${formatRangeINR(summary.yearlyMin, summary.yearlyMax, ySuffix)}</strong>
        </div>
      `);
    }
    if (summary.unpublishedCount > 0) {
      rows.push(`
        <div class="total-row total-row--sub">
          <span>Custom quotation items</span>
          <span>${summary.unpublishedCount} ${summary.unpublishedCount === 1 ? 'service' : 'services'}</span>
        </div>
      `);
    }
    totalsEl.innerHTML = rows.join('');
  }

  if (taxNoteEl) {
    const parts = [];
    if (summary.hasGstNote) {
      parts.push('Custom Software prices before GST.');
    }
    parts.push('Final scope and quotation are confirmed in writing after reviewing your requirements.');
    taxNoteEl.textContent = parts.join(' ');
  }
}

function renderFormSelectedPills() {
  const container = document.getElementById('form-selected-pills');
  if (!container) return;
  const selected = getSelectedServices();
  container.innerHTML = selected
    .map((s) => {
      let extra = '';
      if (s.pricing.type === 'packages') {
        const pkg = getChosenPackage(s);
        extra = ` · ${pkg.name}`;
      } else if (s.pricing.type === 'options') {
        extra = ` · ${getChosenOptions(s).map((o) => o.name).join(', ')}`;
      }
      return `<span class="selected-pill">${s.number}. ${s.name}${extra}</span>`;
    })
    .join('');
}

/* =========================================================================
   Page Navigation (Two-Page Experience)
   ========================================================================= */

function goToPage(page, { pushHash = true } = {}) {
  if (page === 'proposal' && state.selectedIds.length === 0) {
    const errEl = document.getElementById('selection-error-msg');
    if (errEl) {
      errEl.hidden = false;
      errEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    showToast('Please select at least one service first.');
    return;
  }

  state.currentPage = page;
  const pageSelect = document.getElementById('page-select');
  const pageProposal = document.getElementById('page-proposal');
  const stepBtns = document.querySelectorAll('[data-step-target]');
  const connectorFill = document.getElementById('step-connector-fill');

  if (page === 'proposal') {
    renderProposalPage();
    if (pageSelect) {
      pageSelect.classList.remove('is-active');
      pageSelect.hidden = true;
    }
    if (pageProposal) {
      pageProposal.hidden = false;
      window.requestAnimationFrame(() => pageProposal.classList.add('is-active'));
    }
    if (connectorFill) connectorFill.style.transform = 'scaleX(1)';
  } else {
    renderServiceSelector();
    if (pageProposal) {
      pageProposal.classList.remove('is-active');
      pageProposal.hidden = true;
    }
    if (pageSelect) {
      pageSelect.hidden = false;
      window.requestAnimationFrame(() => pageSelect.classList.add('is-active'));
    }
    if (connectorFill) connectorFill.style.transform = 'scaleX(0)';
  }

  stepBtns.forEach((btn) => {
    const isTarget = btn.getAttribute('data-step-target') === page;
    btn.classList.toggle('is-active', isTarget);
    btn.classList.toggle('is-completed', page === 'proposal' && btn.getAttribute('data-step-target') === 'select');
    if (isTarget) btn.setAttribute('aria-current', 'step');
    else btn.removeAttribute('aria-current');
  });

  if (pushHash) {
    window.history.replaceState(null, '', page === 'proposal' ? '#proposal' : '#select');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function handlePersonalisedPdfDownload() {
  const selectedServices = getSelectedServices();
  if (!selectedServices.length) {
    showToast('Select at least one service to generate your PDF.');
    return;
  }
  try {
    const summary = computeSummary(selectedServices);
    const clientInfo = getFormClientSnapshot();
    const filename = await triggerPersonalisedPdfDownload({
      selectedServices,
      selectedPackageByService: state.selectedPackageByService,
      selectedOptionsByService: state.selectedOptionsByService,
      summary,
      clientInfo,
    });
    showToast(`Downloaded ${filename}`);
  } catch {
    showToast('Could not generate PDF. Please try again.');
  }
}

function bootstrap() {
  loadPersistedState();
  renderServiceSelector();

  initProposalForm(() => {
    const selectedServices = getSelectedServices();
    return {
      selectedServices,
      selectedPackageByService: state.selectedPackageByService,
      selectedOptionsByService: state.selectedOptionsByService,
      summary: computeSummary(selectedServices),
      onDownloadPdf: handlePersonalisedPdfDownload,
    };
  });

  document.getElementById('continue-to-proposal-btn')?.addEventListener('click', () => {
    goToPage('proposal');
  });
  document.getElementById('back-to-select-btn')?.addEventListener('click', () => {
    goToPage('select');
  });
  document.getElementById('brand-home-btn')?.addEventListener('click', () => {
    goToPage('select');
  });
  document.getElementById('clear-selections-btn')?.addEventListener('click', () => {
    state.selectedIds = [];
    persistState();
    renderServiceSelector();
  });

  document.querySelectorAll('[data-step-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToPage(btn.getAttribute('data-step-target'));
    });
  });

  document.querySelectorAll('[data-download-personalised]').forEach((btn) => {
    btn.addEventListener('click', handlePersonalisedPdfDownload);
  });

  if (window.location.hash === '#proposal' && state.selectedIds.length > 0) {
    goToPage('proposal', { pushHash: false });
  } else {
    goToPage('select', { pushHash: false });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
