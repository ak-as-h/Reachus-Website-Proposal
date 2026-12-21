import { PROPOSAL_META } from './proposal-data.js';

/**
 * ENQUIRY FORM BACKEND INTEGRATION POINT
 * ---------------------------------------
 * No backend API exists in this repository yet.
 * To connect live submissions to Reach Us Solutions' enquiry-handling system
 * (e.g. a server endpoint, Formspree, CRM webhook, or serverless function),
 * set `endpoint` below to your HTTPS POST URL that accepts JSON and returns HTTP 2xx.
 *
 * Expected JSON payload shape:
 * {
 *   fullName: string,
 *   businessName: string,
 *   email: string,
 *   phone: string,
 *   location: string,
 *   services: string[],
 *   hasExistingWebsite: 'Yes' | 'No',
 *   existingWebsiteUrl: string,
 *   requirements: string,
 *   budget: string,
 *   timeline: string,
 *   submittedAt: string (ISO-8601),
 *   source: 'reachus-interactive-proposal'
 * }
 */
export const FORM_CONFIG = {
  endpoint: '',
  method: 'POST',
  timeoutMs: 15000,
};

function normalizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function isValidUrl(value) {
  try {
    const parsed = new URL(normalizeUrl(value));
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.hostname.includes('.') : false;
  } catch {
    return false;
  }
}

function formatSummaryText(payload) {
  const lines = [
    'Website Development Proposal — Project Enquiry',
    '------------------------------------------------',
    `Full Name: ${payload.fullName}`,
    `Business / Company: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
  ];
  if (payload.location) lines.push(`Location: ${payload.location}`);
  lines.push(
    `Services Required: ${payload.services.length ? payload.services.join(', ') : 'Not specified'}`
  );
  lines.push(`Existing Website: ${payload.hasExistingWebsite}`);
  if (payload.hasExistingWebsite === 'Yes' && payload.existingWebsiteUrl) {
    lines.push(`Website URL: ${payload.existingWebsiteUrl}`);
  }
  lines.push(`Expected Budget: ${payload.budget || 'Not yet decided'}`);
  lines.push(`Expected Timeline: ${payload.timeline || 'Not specified'}`);
  if (payload.requirements) {
    lines.push('', 'Requirements Description:', payload.requirements);
  }
  return lines.join('\n');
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

function collectPayload(form) {
  const formData = new FormData(form);
  const hasExistingWebsite = formData.get('hasExistingWebsite') === 'Yes' ? 'Yes' : 'No';
  const rawUrl = String(formData.get('existingWebsiteUrl') || '').trim();

  return {
    fullName: String(formData.get('fullName') || '').trim(),
    businessName: String(formData.get('businessName') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    location: String(formData.get('location') || '').trim(),
    services: formData.getAll('services').map((v) => String(v)),
    hasExistingWebsite,
    existingWebsiteUrl: hasExistingWebsite === 'Yes' ? normalizeUrl(rawUrl) : '',
    requirements: String(formData.get('requirements') || '').trim(),
    budget: String(formData.get('budget') || 'Not yet decided'),
    timeline: String(formData.get('timeline') || ''),
    submittedAt: new Date().toISOString(),
    source: 'reachus-interactive-proposal',
  };
}

function validateForm(form, payload) {
  clearAllErrors(form);
  let firstInvalid = null;

  const mark = (name, msg) => {
    setFieldError(form, name, msg);
    if (!firstInvalid) {
      firstInvalid = form.querySelector(`[name="${name}"]`);
    }
  };

  if (!payload.fullName) {
    mark('fullName', 'Please enter your full name.');
  }
  if (!payload.businessName) {
    mark('businessName', 'Please enter your business or company name.');
  }
  if (!payload.email) {
    mark('email', 'Please enter your email address.');
  } else if (!isValidEmail(payload.email)) {
    mark('email', 'Please enter a valid email address.');
  }
  if (!payload.phone) {
    mark('phone', 'Please enter your phone number.');
  } else if (!isValidPhone(payload.phone)) {
    mark('phone', 'Please enter a valid phone number (7–15 digits).');
  }
  if (payload.hasExistingWebsite === 'Yes') {
    const rawUrl = String(new FormData(form).get('existingWebsiteUrl') || '').trim();
    if (!rawUrl) {
      mark('existingWebsiteUrl', 'Please enter your existing website URL.');
    } else if (!isValidUrl(rawUrl)) {
      mark('existingWebsiteUrl', 'Please enter a valid website URL (e.g. www.example.com).');
    }
  }

  return firstInvalid;
}

export function preselectService(serviceName) {
  const form = document.getElementById('enquiry-form');
  if (!form || !serviceName) return;
  const inputs = Array.from(form.querySelectorAll('input[name="services"]'));
  const target = inputs.find((input) => input.value === serviceName);
  if (target) {
    target.checked = true;
    target.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

export function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const statusContainer = document.getElementById('form-status-panel');
  const websiteUrlGroup = document.getElementById('existing-website-url-group');
  const existingWebsiteUrlInput = document.getElementById('existingWebsiteUrl');
  const submitBtn = document.getElementById('submit-enquiry-btn');
  if (!form || !statusContainer || !submitBtn) return;

  let isSubmitting = false;

  // Toggle existing website URL field
  const websiteRadios = form.querySelectorAll('input[name="hasExistingWebsite"]');
  const syncWebsiteField = () => {
    const selected = form.querySelector('input[name="hasExistingWebsite"]:checked');
    const show = selected && selected.value === 'Yes';
    if (websiteUrlGroup) {
      websiteUrlGroup.hidden = !show;
      websiteUrlGroup.classList.toggle('is-visible', Boolean(show));
    }
    if (existingWebsiteUrlInput) {
      existingWebsiteUrlInput.required = Boolean(show);
      if (!show) {
        existingWebsiteUrlInput.value = '';
        setFieldError(form, 'existingWebsiteUrl', '');
      }
    }
  };
  websiteRadios.forEach((radio) => radio.addEventListener('change', syncWebsiteField));
  syncWebsiteField();

  // Clear inline error as soon as user edits a field
  form.querySelectorAll('input, textarea, select').forEach((el) => {
    el.addEventListener('input', () => {
      if (el.name) setFieldError(form, el.name, '');
    });
    el.addEventListener('change', () => {
      if (el.name) setFieldError(form, el.name, '');
    });
  });

  // Update visual selection state & selected count badge for service checkboxes
  const countBadge = document.getElementById('selected-services-count');
  const updateServiceCount = () => {
    const checked = form.querySelectorAll('input[name="services"]:checked').length;
    if (countBadge) {
      countBadge.textContent = checked ? `${checked} selected` : 'Select one or more';
      countBadge.classList.toggle('has-selection', checked > 0);
    }
  };
  form.querySelectorAll('input[name="services"]').forEach((cb) => {
    cb.addEventListener('change', updateServiceCount);
  });
  updateServiceCount();

  // Keep button label helper
  const defaultBtnText = submitBtn.querySelector('[data-submit-label]')?.textContent || 'Submit My Requirements';
  const setSubmitting = (busy) => {
    isSubmitting = busy;
    submitBtn.disabled = busy;
    submitBtn.setAttribute('aria-busy', String(busy));
    submitBtn.classList.toggle('is-loading', busy);
    const label = submitBtn.querySelector('[data-submit-label]');
    if (label) {
      label.textContent = busy ? 'Submitting…' : defaultBtnText;
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const payload = collectPayload(form);
    const firstInvalid = validateForm(form, payload);
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return;
    }

    setSubmitting(true);

    // If a live backend endpoint is configured, submit via POST JSON
    if (FORM_CONFIG.endpoint) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), FORM_CONFIG.timeoutMs);

      try {
        const response = await fetch(FORM_CONFIG.endpoint, {
          method: FORM_CONFIG.method,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`Submission returned HTTP ${response.status}`);
        }

        renderSuccessState(form, statusContainer, payload);
      } catch (err) {
        window.clearTimeout(timeoutId);
        renderErrorState(
          statusContainer,
          payload,
          'We could not submit your requirements right now due to a connection issue. Please try again or email us directly.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest no-backend state: never fake a server confirmation
    window.setTimeout(() => {
      renderIntegrationPendingState(statusContainer, payload);
      setSubmitting(false);
      statusContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 350);
  });
}

function renderSuccessState(form, container, payload) {
  form.hidden = true;
  container.hidden = false;
  container.innerHTML = '';

  const card = document.createElement('div');
  card.className = 'status-card status-card--success';
  card.setAttribute('role', 'status');
  card.innerHTML = `
    <div class="status-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <h3>Thank you for sharing your requirements.</h3>
    <p>
      We have received your enquiry for <strong>${escapeHtml(payload.businessName)}</strong>.
      The Reach Us Solutions team will review your details and get in touch with you shortly.
    </p>
    <div class="status-actions">
      <button type="button" class="btn btn--outline-light" id="submit-another-btn">Submit Another Enquiry</button>
    </div>
  `;
  container.appendChild(card);

  const resetBtn = card.querySelector('#submit-another-btn');
  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    container.hidden = true;
    container.innerHTML = '';
    const urlGroup = document.getElementById('existing-website-url-group');
    if (urlGroup) urlGroup.hidden = true;
    const countBadge = document.getElementById('selected-services-count');
    if (countBadge) {
      countBadge.textContent = 'Select one or more';
      countBadge.classList.remove('has-selection');
    }
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function renderErrorState(container, payload, message) {
  const summary = formatSummaryText(payload);
  const mailtoUrl = `mailto:${PROPOSAL_META.email}?subject=${encodeURIComponent(
    `Website Proposal Enquiry — ${payload.businessName}`
  )}&body=${encodeURIComponent(summary)}`;

  container.hidden = false;
  container.innerHTML = `
    <div class="status-card status-card--error" role="alert">
      <h3>Submission could not be completed</h3>
      <p>${escapeHtml(message)}</p>
      <div class="status-actions">
        <a class="btn btn--gold" href="${mailtoUrl}">Email Requirements Instead</a>
        <button type="button" class="btn btn--outline-light" data-copy-summary>Copy Summary</button>
      </div>
    </div>
  `;
  bindCopyButton(container, summary);
}

function renderIntegrationPendingState(container, payload) {
  const summary = formatSummaryText(payload);
  const mailtoUrl = `mailto:${PROPOSAL_META.email}?subject=${encodeURIComponent(
    `Website Proposal Enquiry — ${payload.businessName}`
  )}&body=${encodeURIComponent(summary)}`;

  container.hidden = false;
  container.innerHTML = `
    <div class="status-card status-card--notice" role="status">
      <div class="status-badge">Form Validated · Endpoint Not Yet Connected</div>
      <h3>Your requirements are ready to send.</h3>
      <p>
        This website does not yet have a live backend submission endpoint connected
        (configure <code>FORM_CONFIG.endpoint</code> in <code>js/form.js</code> to receive submissions automatically).
        No data has been sent to a server yet. In the meantime, you can send your validated summary directly to
        <strong>${escapeHtml(PROPOSAL_META.email)}</strong>.
      </p>
      <pre class="status-summary" aria-label="Validated enquiry summary">${escapeHtml(summary)}</pre>
      <div class="status-actions">
        <a class="btn btn--gold" href="${mailtoUrl}">Send via Email</a>
        <button type="button" class="btn btn--outline-light" data-copy-summary>Copy Requirements Summary</button>
      </div>
    </div>
  `;
  bindCopyButton(container, summary);
}

function bindCopyButton(container, text) {
  const btn = container.querySelector('[data-copy-summary]');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied to Clipboard';
    } catch {
      btn.textContent = 'Copy Failed — Select Text Above';
    }
    window.setTimeout(() => {
      btn.textContent = original;
    }, 2400);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
