import { PROPOSAL_META } from './proposal-data.js';

/**
 * Downloads the original 7-page brochure PDF (assets/Reach_Us_Solutions_Website_Development_Proposal.pdf).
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
      if (labelEl) labelEl.textContent = 'Preparing PDF…';

      try {
        const res = await fetch(PROPOSAL_META.brochurePdfPath, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const sig = String.fromCharCode(...new Uint8Array(await blob.slice(0, 5).arrayBuffer()));
        if (sig !== '%PDF-') throw new Error('Invalid PDF signature');

        const pdfBlob = blob.type === 'application/pdf' ? blob : new Blob([blob], { type: 'application/pdf' });
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = PROPOSAL_META.brochurePdfFilename;
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 10000);
        if (labelEl) labelEl.textContent = 'Brochure Downloaded';
      } catch {
        const fallback = document.createElement('a');
        fallback.href = PROPOSAL_META.brochurePdfPath;
        fallback.download = PROPOSAL_META.brochurePdfFilename;
        fallback.target = '_blank';
        fallback.rel = 'noopener';
        document.body.appendChild(fallback);
        fallback.click();
        fallback.remove();
        if (labelEl) labelEl.textContent = originalText;
      } finally {
        window.setTimeout(() => {
          btn.dataset.downloading = 'false';
          btn.removeAttribute('aria-busy');
          if (labelEl) labelEl.textContent = originalText;
        }, 1800);
      }
    });
  });
}
