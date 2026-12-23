import { PROPOSAL_META, formatPdfINR, formatPdfRangeINR } from './proposal-data.js';

/**
 * Pure-JS zero-dependency A4 PDF generator (%PDF-1.4).
 * Produces a genuine vector PDF document containing ONLY the user's selected services,
 * chosen package options, transparent pricing notes, requirements, and contact details.
 *
 * Uses ASCII-safe "Rs." currency formatting so Standard Helvetica renders cleanly in
 * every PDF viewer (Chrome, Preview, Adobe Acrobat, iOS Files, Android) without glyph issues.
 */

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 46;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_START_Y = PAGE_H - 122;
const BOTTOM_LIMIT_Y = 74;

// Brand RGB colors (0..1)
const C_OBSIDIAN = [11 / 255, 11 / 255, 11 / 255];
const C_ESPRESSO = [21 / 255, 18 / 255, 13 / 255];
const C_CHARCOAL = [35 / 255, 31 / 255, 32 / 255];
const C_TAUPE = [107 / 255, 101 / 255, 96 / 255];
const C_GOLD = [184 / 255, 145 / 255, 63 / 255];
const C_IVORY = [246 / 255, 240 / 255, 228 / 255];
const C_CREAM = [232 / 255, 217 / 255, 190 / 255];
const C_CHAMPAGNE = [217 / 255, 210 / 255, 196 / 255];
const C_WHITE = [1, 1, 1];

function sanitizePdfText(input) {
  return String(input || '')
    .replaceAll('₹', 'Rs. ')
    .replaceAll('–', '-')
    .replaceAll('—', ' - ')
    .replaceAll('·', '|')
    .replaceAll('’', "'")
    .replaceAll('‘', "'")
    .replaceAll('“', '"')
    .replaceAll('”', '"')
    .replaceAll('→', '->')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfString(str) {
  return sanitizePdfText(str)
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

function wrapText(text, maxCharsPerLine) {
  const clean = sanitizePdfText(text).trim();
  if (!clean) return [];
  const paragraphs = clean.split(/\n+/);
  const lines = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if ((current + ' ' + word).length <= maxCharsPerLine) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

class PdfDocBuilder {
  constructor() {
    this.pages = [];
    this.currentOps = [];
    this.y = TOP_START_Y;
    this.addPage(true);
  }

  addPage(isFirst = false) {
    if (this.currentOps.length) {
      this.pages.push(this.currentOps);
    }
    this.currentOps = [];
    if (isFirst) {
      this.drawCoverHeader();
      this.y = PAGE_H - 166;
    } else {
      this.drawContinuationHeader();
      this.y = PAGE_H - 96;
    }
  }

  ensureSpace(heightNeeded) {
    if (this.y - heightNeeded < BOTTOM_LIMIT_Y) {
      this.addPage(false);
    }
  }

  fillColor(rgb) {
    this.currentOps.push(`${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg`);
  }

  strokeColor(rgb) {
    this.currentOps.push(`${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG`);
  }

  rect(x, y, w, h, fillRgb, strokeRgb = null, lineWidth = 0.75) {
    if (fillRgb) this.fillColor(fillRgb);
    if (strokeRgb) {
      this.strokeColor(strokeRgb);
      this.currentOps.push(`${lineWidth.toFixed(2)} w`);
    }
    const op = fillRgb && strokeRgb ? 'B' : fillRgb ? 'f' : 'S';
    this.currentOps.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
  }

  line(x1, y1, x2, y2, rgb, width = 0.75) {
    this.strokeColor(rgb);
    this.currentOps.push(`${width.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
  }

  text(str, x, y, size = 10, font = 'F1', rgb = C_CHARCOAL) {
    this.fillColor(rgb);
    this.currentOps.push(
      `BT /${font} ${size.toFixed(1)} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdfString(str)}) Tj ET`
    );
  }

  drawCoverHeader() {
    // Obsidian header band
    this.rect(0, PAGE_H - 138, PAGE_W, 138, C_OBSIDIAN);
    // Gold accent divider
    this.rect(0, PAGE_H - 142, PAGE_W, 4, C_GOLD);

    // Subtle right diagonal gold line echoing brand PDF
    this.line(PAGE_W - 64, PAGE_H - 138, PAGE_W - 22, PAGE_H, C_GOLD, 1.4);

    this.text('REACH US SOLUTIONS  |  DIGITAL GROWTH DIVISION', MARGIN_X, PAGE_H - 42, 8.2, 'F2', C_GOLD);
    this.text('Personalised Digital Proposal', MARGIN_X, PAGE_H - 78, 25, 'F2', C_WHITE);
    this.text('Prepared from your selected services  |  Technology. Creativity. Strategy.', MARGIN_X, PAGE_H - 102, 10, 'F1', C_IVORY);

    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    this.text(`Date: ${today}`, MARGIN_X, PAGE_H - 122, 8.5, 'F1', C_CREAM);
  }

  drawContinuationHeader() {
    this.rect(0, PAGE_H - 54, PAGE_W, 54, C_OBSIDIAN);
    this.rect(0, PAGE_H - 56, PAGE_W, 2, C_GOLD);
    this.text('REACH US SOLUTIONS  |  PERSONALISED DIGITAL PROPOSAL', MARGIN_X, PAGE_H - 34, 8.5, 'F2', C_GOLD);
    this.text(PROPOSAL_META.websiteDisplay, PAGE_W - MARGIN_X - 124, PAGE_H - 34, 8.5, 'F1', C_IVORY);
  }

  drawFooters() {
    // Push last active page
    if (this.currentOps.length) {
      this.pages.push(this.currentOps);
      this.currentOps = [];
    }
    const total = this.pages.length;
    this.pages.forEach((ops, idx) => {
      const saved = this.currentOps;
      this.currentOps = ops;
      this.rect(0, 0, PAGE_W, 44, C_GOLD);
      this.text(
        `${PROPOSAL_META.addressLine1}  |  ${PROPOSAL_META.phoneDisplay}  |  ${PROPOSAL_META.email}`,
        MARGIN_X,
        19,
        8,
        'F2',
        C_OBSIDIAN
      );
      this.text(`Page ${idx + 1} of ${total}`, PAGE_W - MARGIN_X - 52, 19, 8, 'F2', C_OBSIDIAN);
      this.currentOps = saved;
    });
  }

  buildBytes() {
    this.drawFooters();

    // Build PDF object table
    const objects = [];
    const addObj = (body) => {
      objects.push(body);
      return objects.length; // 1-indexed object number
    };

    const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

    const pageIds = [];
    const placeholderPagesId = addObj(''); // filled below

    for (const ops of this.pages) {
      const stream = ops.join('\n');
      const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${placeholderPagesId} 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
          `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    }

    objects[placeholderPagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
    const catalogId = addObj(`<< /Type /Catalog /Pages ${placeholderPagesId} 0 R >>`);

    // Serialize PDF with byte offsets for xref
    let pdf = '%PDF-1.4\n';
    const offsets = [0];

    objects.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i += 1) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }
}

export function generatePersonalisedProposalPdf({
  selectedServices,
  selectedPackageByService = {},
  selectedOptionsByService = {},
  summary,
  clientInfo = {},
}) {
  const doc = new PdfDocBuilder();

  // Client metadata bar if user entered details
  const hasClientDetails = Boolean(
    clientInfo.fullName || clientInfo.businessName || clientInfo.email || clientInfo.phone
  );
  if (hasClientDetails) {
    const infoLines = [];
    if (clientInfo.fullName) infoLines.push(`Prepared for: ${clientInfo.fullName}`);
    if (clientInfo.businessName) infoLines.push(`Business: ${clientInfo.businessName}`);
    if (clientInfo.email || clientInfo.phone) {
      infoLines.push(
        [clientInfo.email, clientInfo.phone].filter(Boolean).join('  |  ')
      );
    }
    if (clientInfo.location) infoLines.push(`Location: ${clientInfo.location}`);
    const boxH = 26 + infoLines.length * 14;
    doc.rect(MARGIN_X, doc.y - boxH, CONTENT_W, boxH, C_IVORY, C_CHAMPAGNE, 0.8);
    doc.rect(MARGIN_X, doc.y - boxH, 3.5, boxH, C_GOLD);
    let ty = doc.y - 18;
    doc.text('CLIENT DETAILS', MARGIN_X + 14, ty, 7.5, 'F2', C_GOLD);
    ty -= 14;
    for (const ln of infoLines) {
      doc.text(ln, MARGIN_X + 14, ty, 9.2, 'F1', C_CHARCOAL);
      ty -= 14;
    }
    doc.y -= boxH + 18;
  }

  // Section Heading
  doc.text('YOUR SELECTED SOLUTIONS', MARGIN_X, doc.y, 8, 'F2', C_GOLD);
  doc.y -= 18;
  doc.text(
    `${selectedServices.length} ${selectedServices.length === 1 ? 'Service' : 'Services'} Included in This Proposal`,
    MARGIN_X,
    doc.y,
    14.5,
    'F2',
    C_CHARCOAL
  );
  doc.y -= 20;

  // Render each selected service block
  for (const service of selectedServices) {
    const descLines = wrapText(service.description, 88);
    const deliverableLines = [];
    for (const item of service.deliverables || []) {
      const wrapped = wrapText(`- ${item}`, 84);
      deliverableLines.push(...wrapped);
    }

    const pricingLines = [];
    if (service.pricing.type === 'range') {
      pricingLines.push({
        label: 'Price',
        value: service.pricing.pdfText,
        bold: true,
      });
      if (service.pricing.scopeNote) {
        pricingLines.push({ label: '', value: service.pricing.scopeNote, note: true });
      }
    } else if (service.pricing.type === 'packages') {
      const pkgId = selectedPackageByService[service.id] || service.pricing.defaultPackageId;
      const chosen =
        service.pricing.packages.find((p) => p.id === pkgId) ||
        service.pricing.packages[0];
      pricingLines.push({
        label: 'Selected package',
        value: chosen.pdfText,
        bold: true,
      });
      if (chosen.scopeNote) {
        for (const wl of wrapText(chosen.scopeNote, 82)) {
          pricingLines.push({ label: '', value: wl, note: true });
        }
      }
      pricingLines.push({
        label: 'Other available tiers',
        value: service.pricing.packages
          .filter((p) => p.id !== chosen.id)
          .map((p) =>
            p.initialAmount > 0 && p.monthlyAmount > 0
              ? `${p.name} (${formatPdfINR(p.initialAmount)} + ${formatPdfINR(p.monthlyAmount)}/mo)`
              : p.initialAmount === 0 && p.monthlyAmount > 0
              ? `${p.name} (${formatPdfINR(p.monthlyAmount)}/month)`
              : `${p.name} (${formatPdfINR(p.initialAmount)}${p.isOnwards ? ' onwards' : ''})`
          )
          .join('  |  '),
        note: true,
      });
    } else if (service.pricing.type === 'options') {
      const chosenIds =
        selectedOptionsByService[service.id] || service.pricing.defaultSelectedOptionIds || [];
      const chosenOpts = service.pricing.options.filter((o) => chosenIds.includes(o.id));
      const activeOpts = chosenOpts.length ? chosenOpts : [service.pricing.options[0]];
      for (const opt of activeOpts) {
        pricingLines.push({
          label: opt.name,
          value: opt.pdfText,
          bold: true,
        });
        if (opt.scopeNote) {
          pricingLines.push({ label: '', value: opt.scopeNote, note: true });
        }
      }
      if (service.pricing.note) {
        for (const wl of wrapText(service.pricing.note, 82)) {
          pricingLines.push({ label: '', value: wl, note: true });
        }
      }
    } else {
      pricingLines.push({
        label: 'Pricing',
        value: 'Not published - Custom quotation based on requirements',
        bold: true,
      });
      for (const wl of wrapText(service.pricing.displayText, 82)) {
        pricingLines.push({ label: '', value: wl, note: true });
      }
    }

    const cardH =
      52 +
      descLines.length * 13 +
      12 +
      deliverableLines.length * 12.2 +
      18 +
      pricingLines.length * 13.5 +
      18;

    doc.ensureSpace(cardH + 14);

    const topY = doc.y;
    const bottomY = topY - cardH;

    // Card background & gold left accent bar
    doc.rect(MARGIN_X, bottomY, CONTENT_W, cardH, C_WHITE, C_CHAMPAGNE, 0.8);
    doc.rect(MARGIN_X, bottomY, 4, cardH, C_GOLD);

    // Header band inside card
    doc.rect(MARGIN_X + 4, topY - 34, CONTENT_W - 4, 34, C_IVORY);
    doc.text(service.number, MARGIN_X + 16, topY - 21, 10.5, 'F2', C_GOLD);
    doc.text(service.name, MARGIN_X + 40, topY - 21, 12, 'F2', C_CHARCOAL);
    doc.text(service.category.toUpperCase(), PAGE_W - MARGIN_X - 150, topY - 20, 6.8, 'F2', C_TAUPE);

    let cy = topY - 50;

    // Description
    for (const ln of descLines) {
      doc.text(ln, MARGIN_X + 16, cy, 9.2, 'F1', C_TAUPE);
      cy -= 13;
    }

    cy -= 4;
    doc.text('INCLUDED SCOPE / DELIVERABLES', MARGIN_X + 16, cy, 7.2, 'F2', C_GOLD);
    cy -= 12;
    for (const ln of deliverableLines) {
      doc.text(ln, MARGIN_X + 18, cy, 8.6, 'F1', C_CHARCOAL);
      cy -= 12.2;
    }

    cy -= 6;
    const priceBoxH = pricingLines.length * 13.5 + 14;
    doc.rect(MARGIN_X + 14, cy - priceBoxH + 8, CONTENT_W - 28, priceBoxH, C_IVORY, C_CREAM, 0.6);
    let py = cy - 6;
    for (const pl of pricingLines) {
      if (pl.note) {
        doc.text(pl.value, MARGIN_X + 24, py, 7.8, 'F1', C_TAUPE);
      } else {
        const prefix = pl.label ? `${pl.label}: ` : '';
        doc.text(`${prefix}${pl.value}`, MARGIN_X + 24, py, 8.9, pl.bold ? 'F2' : 'F1', C_ESPRESSO);
      }
      py -= 13.5;
    }

    doc.y = bottomY - 14;
  }

  // Investment Summary Box
  const sumLines = [];
  if (summary.oneTimeMax > 0) {
    const suffix = summary.oneTimeIsOnwards ? ' onwards' : '';
    sumLines.push({
      label: 'Estimated One-Time',
      value: formatPdfRangeINR(summary.oneTimeMin, summary.oneTimeMax, suffix),
      bold: true,
    });
  }
  if (summary.monthlyMax > 0) {
    const mSuffix = summary.monthlyIsOnwards ? '/month onwards' : '/month';
    sumLines.push({
      label: 'Estimated Monthly',
      value: formatPdfRangeINR(summary.monthlyMin, summary.monthlyMax, mSuffix),
      bold: true,
    });
  }
  if (summary.yearlyMax > 0) {
    const ySuffix = summary.yearlyIsOnwards ? '/year onwards' : '/year';
    sumLines.push({
      label: 'Estimated Yearly',
      value: formatPdfRangeINR(summary.yearlyMin, summary.yearlyMax, ySuffix),
      bold: true,
    });
  }
  if (summary.unpublishedCount > 0) {
    sumLines.push({
      label: 'Services Requiring Custom Quotation',
      value: `${summary.unpublishedCount} ${summary.unpublishedCount === 1 ? 'service' : 'services'}`,
      bold: false,
    });
  }

  const footNote = summary.hasGstNote
    ? 'Custom Software prices before GST. Final scope and quotation are confirmed in writing.'
    : 'Final scope and quotation are confirmed in writing after requirements review.';
  const sumH = 54 + sumLines.length * 18 + 24;
  doc.ensureSpace(sumH + 14);
  const sTop = doc.y;
  doc.rect(MARGIN_X, sTop - sumH, CONTENT_W, sumH, C_OBSIDIAN);
  doc.rect(MARGIN_X, sTop - 3, CONTENT_W, 3, C_GOLD);

  doc.text('ESTIMATED INVESTMENT SUMMARY', MARGIN_X + 18, sTop - 22, 8, 'F2', C_GOLD);
  let sy = sTop - 42;
  for (const row of sumLines) {
    doc.text(row.label, MARGIN_X + 18, sy, 9.5, row.bold ? 'F2' : 'F1', C_IVORY);
    doc.text(row.value, PAGE_W - MARGIN_X - 180, sy, 9.4, 'F2', C_GOLD);
    sy -= 18;
  }
  doc.text(footNote, MARGIN_X + 18, sTop - sumH + 14, 7.6, 'F1', C_CREAM);
  doc.y = sTop - sumH - 18;

  // Requirements notes if entered
  if (clientInfo.requirements || clientInfo.timeline) {
    const reqLines = [];
    if (clientInfo.timeline) {
      reqLines.push(`Expected timeline: ${clientInfo.timeline}`);
    }
    if (clientInfo.requirements) {
      reqLines.push(...wrapText(`Notes: ${clientInfo.requirements}`, 86));
    }
    const reqH = 34 + reqLines.length * 13.5;
    doc.ensureSpace(reqH + 12);
    const rTop = doc.y;
    doc.rect(MARGIN_X, rTop - reqH, CONTENT_W, reqH, C_IVORY, C_CHAMPAGNE, 0.7);
    doc.text('SUBMITTED REQUIREMENT NOTES', MARGIN_X + 14, rTop - 16, 7.6, 'F2', C_GOLD);
    let ry = rTop - 32;
    for (const ln of reqLines) {
      doc.text(ln, MARGIN_X + 14, ry, 8.9, 'F1', C_CHARCOAL);
      ry -= 13.5;
    }
    doc.y = rTop - reqH - 14;
  }

  // Contact Closing Block
  doc.ensureSpace(58);
  const cTop = doc.y;
  doc.line(MARGIN_X, cTop, PAGE_W - MARGIN_X, cTop, C_GOLD, 1);
  doc.text('Next Step: Discuss & Confirm Your Scope', MARGIN_X, cTop - 18, 10.5, 'F2', C_CHARCOAL);
  doc.text(
    `Call ${PROPOSAL_META.phoneDisplay}  |  Email ${PROPOSAL_META.email}  |  ${PROPOSAL_META.websiteDisplay}`,
    MARGIN_X,
    cTop - 33,
    8.6,
    'F1',
    C_TAUPE
  );
  doc.text(
    `${PROPOSAL_META.addressLine1}, ${PROPOSAL_META.addressLine2}`,
    MARGIN_X,
    cTop - 46,
    8.2,
    'F1',
    C_TAUPE
  );

  return doc.buildBytes();
}

export function triggerPersonalisedPdfDownload(options) {
  const bytes = generatePersonalisedProposalPdf(options);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const businessSlug = (options.clientInfo?.businessName || '')
    .trim()
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_+|_+$/g, '');
  const filename = businessSlug
    ? `Reach_Us_Solutions_Proposal_${businessSlug}.pdf`
    : 'Reach_Us_Solutions_Personalised_Proposal.pdf';

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  return filename;
}
