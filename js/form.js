import { PROPOSAL_META, PAGE_02_COPY, formatRangeINR } from './proposal-data.js';

/**
 * ENQUIRY FORM BACKEND INTEGRATION POINT
 * ---------------------------------------
 * No backend endpoint exists in this project yet.
 * To connect live submissions to Reach Us Solutions' enquiry-handling system
 * (custom API, CRM webhook, Formspree, serverless function, etc.), set `endpoint`
 * below to an HTTPS POST URL accepting JSON and returning HTTP 2xx.
 */
export const FORM_CONFIG = {
  endpoint: '',
  method: 'POST',
  timeoutMs: 15000,
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function setFieldError(form, fieldName, message) {
  const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
  const inputEl = form.querySelector(`[name="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message || '';
    errorEl.hidden = !message;
  }
  if (inputEl) {
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.classList.add('is-invalid');
    } else {
      inputEl.removeAttribute('aria-invalid');
      inputEl.classList.remove('is-invalid');
    }
  }
}

function clearAllErrors(form) {
  form.querySelectorAll('[data-error-for]').forEach((el) => {
    el.textContent = '';
    el.hidden = true;
  });
  form.querySelectorAll('.is-invalid').forEach((el) => {
    el.removeAttribute('aria-invalid');
    el.classList.remove('is-invalid');
  });
}

export function getFormClientSnapshot() {
  const form = document.getElementById('enquiry-form');
  if (!form) return {};
  const fd = new FormData(form);
  return {
    fullName: String(fd.get('fullName') || '').trim(),
    businessName: String(fd.get('businessName') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    phone: String(fd.get('phone') || '').trim(),
    location: String(fd.get('location') || '').trim(),
    timeline: String(fd.get('timeline') || ''),
    requirements: String(fd.get('requirements') || '').trim(),
    consentAccepted: fd.get('consentAccepted') === 'on',
    whatsappConsentAccepted: fd.get('whatsappConsentAccepted') === 'on',
  };
}

function formatSummaryText(payload) {
  const lines = [
    'Reach Us Solutions — Personalised Digital Proposal Enquiry',
    '----------------------------------------------------------',
    `Full Name: ${payload.fullName}`,
    `Business / Company: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
  ];
  if (payload.location) lines.push(`Location: ${payload.location}`);
  lines.push('', 'Selected Services:');
  for (const s of payload.selectedServices) {
    lines.push(`- ${s}`);
  }
  if (payload.summary.oneTimeMax > 0) {
    const suffix = payload.summary.oneTimeIsOnwards ? ' onwards' : '';
    lines.push(`Estimated One-Time: ${formatRangeINR(payload.summary.oneTimeMin, payload.summary.oneTimeMax, suffix)}`);
  }
  if (payload.summary.monthlyMax > 0) {
    const mSuffix = payload.summary.monthlyIsOnwards ? '/month onwards' : '/month';
    lines.push(`Estimated Monthly: ${formatRangeINR(payload.summary.monthlyMin, payload.summary.monthlyMax, mSuffix)}`);
  }
  if (payload.summary.yearlyMax > 0) {
    const ySuffix = payload.summary.yearlyIsOnwards ? '/year onwards' : '/year';
    lines.push(`Estimated Yearly: ${formatRangeINR(payload.summary.yearlyMin, payload.summary.yearlyMax, ySuffix)}`);
  }
  if (payload.summary.hasGstNote) {
    lines.push('Note: Custom Software prices before GST.');
  }
  if (payload.summary.unpublishedCount > 0) {
    lines.push(`Custom Quotation Items: ${payload.summary.unpublishedCount}`);
  }
  if (payload.timeline) lines.push(`Expected Timeline: ${payload.timeline}`);
  if (payload.requirements) lines.push('', 'Requirements:', payload.requirements);
  lines.push('', `Privacy & Contact Consent: Accepted (${payload.consentTimestamp || payload.submittedAt})`);
  lines.push(`WhatsApp Messages Consent: ${payload.whatsappConsentAccepted ? 'Accepted' : 'Not accepted'} (${payload.consentTimestamp || payload.submittedAt})`);
  return lines.join('\n');
}

function bindCopyButton(container, text) {
  const btn = container.querySelector('[data-copy-summary]');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const orig = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied to Clipboard';
    } catch {
      btn.textContent = 'Select text above to copy';
    }
    window.setTimeout(() => {
      btn.textContent = orig;
    }, 2200);
  });
}

export function initProposalForm(getProposalContext) {
  const form = document.getElementById('enquiry-form');
  const statusContainer = document.getElementById('form-status-panel');
  const timelineSelect = document.getElementById('timeline');
  const submitBtn = document.getElementById('submit-enquiry-btn');

  if (!form || !statusContainer || !submitBtn) return;

  if (timelineSelect) {
    timelineSelect.innerHTML =
      '<option value="">Select expected timeline</option>' +
      PAGE_02_COPY.timelineOptions.map((o) => `<option value="${o}">${o}</option>`).join('');
  }

  form.querySelectorAll('input, textarea, select').forEach((el) => {
    el.addEventListener('input', () => el.name && setFieldError(form, el.name, ''));
    el.addEventListener('change', () => el.name && setFieldError(form, el.name, ''));
  });

  let isSubmitting = false;
  const labelEl = submitBtn.querySelector('[data-submit-label]');
  const defaultLabel = labelEl?.textContent || 'Submit My Requirements';

  const setBusy = (busy) => {
    isSubmitting = busy;
    submitBtn.disabled = busy;
    submitBtn.setAttribute('aria-busy', String(busy));
    submitBtn.classList.toggle('is-loading', busy);
    if (labelEl) labelEl.textContent = busy ? 'Submitting…' : defaultLabel;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    clearAllErrors(form);
    const snapshot = getFormClientSnapshot();
    let firstInvalid = null;
    const mark = (name, msg) => {
      setFieldError(form, name, msg);
      if (!firstInvalid) firstInvalid = form.querySelector(`[name="${name}"]`);
    };

    if (!snapshot.fullName) mark('fullName', 'Please enter your full name.');
    if (!snapshot.businessName) mark('businessName', 'Please enter your business or company name.');
    if (!snapshot.email) mark('email', 'Please enter your email address.');
    else if (!isValidEmail(snapshot.email)) mark('email', 'Please enter a valid email address.');
    if (!snapshot.phone) mark('phone', 'Please enter your phone number.');
    else if (!isValidPhone(snapshot.phone)) mark('phone', 'Please enter a valid phone number (7–15 digits).');
    if (!snapshot.consentAccepted) {
      mark('consentAccepted', 'Please accept the Privacy Policy and contact consent to continue.');
    }
    if (!snapshot.whatsappConsentAccepted) {
      mark('whatsappConsentAccepted', 'Please agree to receive WhatsApp messages regarding your enquiry to continue.');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const ctx = getProposalContext();
    const payload = {
      ...snapshot,
      selectedServices: ctx.selectedServices.map((s) => {
        if (s.pricing.type === 'packages') {
          const pkgId = ctx.selectedPackageByService?.[s.id] || s.pricing.defaultPackageId;
          const pkg = s.pricing.packages.find((p) => p.id === pkgId) || s.pricing.packages[0];
          const detail =
            pkg.initialAmount > 0 && pkg.monthlyAmount > 0
              ? `${pkg.initialText} initial + ${pkg.monthlyText}${s.pricing.taxNote ? ', before GST' : ''}`
              : pkg.isOnwards
              ? `${pkg.initialText} onwards`
              : pkg.initialText;
          return `${s.name} — ${pkg.name} (${detail})`;
        }
        if (s.pricing.type === 'range') {
          return `${s.name} (${s.pricing.displayText})`;
        }
        if (s.pricing.type === 'options') {
          const ids = ctx.selectedOptionsByService?.[s.id] || s.pricing.defaultSelectedOptionIds || [];
          const chosen = s.pricing.options.filter((o) => ids.includes(o.id));
          return `${s.name}: ${chosen.map((o) => `${o.name} (${o.displayText})`).join('; ')}`;
        }
        return `${s.name} (Custom quotation)`;
      }),
      summary: ctx.summary,
      consentAccepted: true,
      whatsappConsentAccepted: true,
      consentTimestamp: new Date().toISOString(),
      submittedAt: new Date().toISOString(),
      source: 'reachus-two-page-proposal',
    };

    setBusy(true);

    if (FORM_CONFIG.endpoint) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), FORM_CONFIG.timeoutMs);
      try {
        const res = await fetch(FORM_CONFIG.endpoint, {
          method: FORM_CONFIG.method,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        form.hidden = true;
        statusContainer.hidden = false;
        statusContainer.innerHTML = `
          <div class="status-card status-card--success" role="status">
            <div class="status-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Thank you for sharing your requirements.</h3>
            <p>
              We have received your enquiry for <strong>${escapeHtml(payload.businessName)}</strong>.
              The Reach Us Solutions team will review your selected solutions and get in touch shortly.
            </p>
            <div class="status-actions">
              <button type="button" class="btn btn--gold" data-download-personalised>Download Personalised PDF</button>
              <button type="button" class="btn btn--outline-light" id="submit-another-btn">Send Another Enquiry</button>
            </div>
          </div>
        `;
        statusContainer.querySelector('#submit-another-btn')?.addEventListener('click', () => {
          form.reset();
          form.hidden = false;
          statusContainer.hidden = true;
          statusContainer.innerHTML = '';
        });
        statusContainer.querySelector('[data-download-personalised]')?.addEventListener('click', () => {
          ctx.onDownloadPdf();
        });
      } catch {
        window.clearTimeout(timeoutId);
        const text = formatSummaryText(payload);
        const mailto = `mailto:${PROPOSAL_META.email}?subject=${encodeURIComponent(
          `Digital Proposal Enquiry — ${payload.businessName}`
        )}&body=${encodeURIComponent(text)}`;
        statusContainer.hidden = false;
        statusContainer.innerHTML = `
          <div class="status-card status-card--error" role="alert">
            <h3>Submission could not be completed</h3>
            <p>There was a connection issue sending your enquiry. Please retry or email us directly.</p>
            <div class="status-actions">
              <a class="btn btn--gold" href="${mailto}">Email Requirements</a>
              <button type="button" class="btn btn--outline-light" data-copy-summary>Copy Summary</button>
            </div>
          </div>
        `;
        bindCopyButton(statusContainer, text);
      } finally {
        setBusy(false);
      }
      return;
    }

    // Honest no-backend state
    window.setTimeout(() => {
      const text = formatSummaryText(payload);
      const mailto = `mailto:${PROPOSAL_META.email}?subject=${encodeURIComponent(
        `Digital Proposal Enquiry — ${payload.businessName}`
      )}&body=${encodeURIComponent(text)}`;
      statusContainer.hidden = false;
      statusContainer.innerHTML = `
        <div class="status-card status-card--notice" role="status">
          <div class="status-badge">Validated · Endpoint Not Yet Connected</div>
          <h3>Your proposal enquiry is ready to send.</h3>
          <p>
            No live backend submission endpoint is connected yet (set <code>FORM_CONFIG.endpoint</code> in <code>js/form.js</code> to receive submissions automatically).
            No data was sent to a server. You can email this summary directly to <strong>${escapeHtml(PROPOSAL_META.email)}</strong>.
          </p>
          <pre class="status-summary">${escapeHtml(text)}</pre>
          <div class="status-actions">
            <a class="btn btn--gold" href="${mailto}">Send via Email</a>
            <button type="button" class="btn btn--outline-light" data-copy-summary>Copy Summary</button>
          </div>
        </div>
      `;
      bindCopyButton(statusContainer, text);
      setBusy(false);
      statusContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
  });
}
