import { PROPOSAL_META } from './proposal-data.js';

/**
 * Robust cross-device PDF downloader for the genuine 7-page original proposal PDF.
 * Never generates fake HTML-as-PDF; always serves the verified PDF file.
 */
export function initProposalDownload() {
  const buttons = document.querySelectorAll('[data-download-proposal]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async (event) => {
      event.preventDefault();
      if (btn.dataset.downloading === 'true') return;

      const labelEl = btn.querySelector('[data-download-label]');
      const originalText = labelEl ? labelEl.textContent : btn.textContent;
      btn.dataset.downloading = 'true';
      btn.setAttribute('aria-busy', 'true');
      btn.classList.add('is-downloading');
      if (labelEl) labelEl.textContent = 'Preparing PDF…';

      try {
        const response = await fetch(PROPOSAL_META.pdfPath, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const blob = await response.blob();
        const headerBytes = new Uint8Array(await blob.slice(0, 5).arrayBuffer());
        const signature = String.fromCharCode(...headerBytes);
        if (signature !== '%PDF-') {
          throw new Error('Downloaded file is not a valid PDF document.');
        }

        const pdfBlob =
          blob.type === 'application/pdf'
            ? blob
            : new Blob([blob], { type: 'application/pdf' });
        const objectUrl = URL.createObjectURL(pdfBlob);

        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = PROPOSAL_META.pdfFilename;
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        link.remove();

        // Allow mobile browsers time to initiate the download before revoking
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);

        if (labelEl) labelEl.textContent = 'PDF Downloaded';
        showDownloadToast('Proposal PDF downloaded successfully.');
      } catch (_err) {
        // Direct navigation fallback (works smoothly over file:// or strict browsers)
        const fallback = document.createElement('a');
        fallback.href = PROPOSAL_META.pdfPath;
        fallback.download = PROPOSAL_META.pdfFilename;
        fallback.target = '_blank';
        fallback.rel = 'noopener';
        document.body.appendChild(fallback);
        fallback.click();
        fallback.remove();

        if (labelEl) labelEl.textContent = originalText;
        showDownloadToast('Opening proposal PDF for download.');
      } finally {
        window.setTimeout(() => {
          btn.dataset.downloading = 'false';
          btn.removeAttribute('aria-busy');
          btn.classList.remove('is-downloading');
          if (labelEl) labelEl.textContent = originalText;
        }, 2000);
      }
    });
  });
}

let toastTimer;
function showDownloadToast(message) {
  let toast = document.getElementById('download-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'download-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3400);
}
