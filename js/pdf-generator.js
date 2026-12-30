import { PROPOSAL_META, formatPdfINR, formatPdfRangeINR } from './proposal-data.js';

/**
 * Minimal editorial A4 PDF generator (%PDF-1.4, zero dependencies).
 * Designed to mirror the website's warm off-white, deep charcoal, hairline-divided,
 * restrained metallic-gold design system, with the Reach Us Business Hub logo embedded.
 *
 * Uses ASCII-safe "Rs." currency formatting so Standard Helvetica renders cleanly in
 * every PDF viewer (Chrome, Preview, Adobe Acrobat, iOS Files, Android).
 */

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 52;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const RIGHT_X = MARGIN_X + CONTENT_W;
const INDENT_X = MARGIN_X + 24;
const INDENT_W = CONTENT_W - 24;
const BOTTOM_LIMIT_Y = 66;

const HEADER_H = 66;
const CONT_HEADER_H = 44;

// Website palette (css/styles.css) normalized 0..1
const C_BG = [250 / 255, 248 / 255, 245 / 255];        // #faf8f5 (--bg)
const C_HEADER = [245 / 255, 239 / 255, 228 / 255];    // #f5efe4 (header fill)
const C_SURFACE = [243 / 255, 237 / 255, 226 / 255];   // #f3ede2 (--surface)
const C_WHITE = [1, 1, 1];                             // #ffffff (--white)
const C_INK = [20 / 255, 19 / 255, 17 / 255];          // #141311 (--ink)
const C_INK_SOFT = [95 / 255, 89 / 255, 81 / 255];     // #5f5951 (--ink-soft)
const C_MUTED = [138 / 255, 130 / 255, 119 / 255];     // #8a8277 (--muted)
const C_LINE = [226 / 255, 218 / 255, 205 / 255];      // #e2dacd (--line)
const C_LINE_STRONG = [201 / 255, 190 / 255, 172 / 255]; // #c9beac (--line-strong)
const C_GOLD = [184 / 255, 145 / 255, 63 / 255];       // #b8913f (--gold)
const C_GOLD_DEEP = [150 / 255, 114 / 255, 41 / 255];  // #967229 (--gold-deep)

// Standard Helvetica AFM advance widths (1/1000 em) for accurate wrapping & right-alignment
const HELV_WIDTHS = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
  '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556,
  'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556,
  'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722,
  'x': 500, 'y': 500, 'z': 500, '{': 334, '|': 260, '}': 334, '~': 584, '\xB7': 333,
};

const HELV_BOLD_WIDTHS = {
  ' ': 278, '!': 333, '"': 474, '#': 556, '$': 556, '%': 889, '&': 722, "'": 238,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 333, ';': 333, '<': 584, '=': 584, '>': 584, '?': 611,
  '@': 975, 'A': 722, 'B': 722, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
  'H': 722, 'I': 278, 'J': 556, 'K': 722, 'L': 611, 'M': 833, 'N': 722, 'O': 778,
  'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
  'X': 667, 'Y': 667, 'Z': 611, '[': 333, '\\': 278, ']': 333, '^': 584, '_': 556,
  '`': 333, 'a': 556, 'b': 611, 'c': 556, 'd': 611, 'e': 556, 'f': 333, 'g': 611,
  'h': 611, 'i': 278, 'j': 278, 'k': 556, 'l': 278, 'm': 889, 'n': 611, 'o': 611,
  'p': 611, 'q': 611, 'r': 389, 's': 556, 't': 333, 'u': 611, 'v': 556, 'w': 778,
  'x': 556, 'y': 556, 'z': 500, '{': 389, '|': 280, '}': 389, '~': 584, '\xB7': 333,
};

const HEADER_HEX = '#f5efe4';
const LOGO_SRC = 'assets/logo-dark.png';
let cachedLogo = null;
let logoLoadPromise = null;

function sanitizePdfText(input) {
  return String(input || '')
    .replaceAll('₹', 'Rs. ')
    .replaceAll('–', '-')
    .replaceAll('—', ' - ')
    .replaceAll('·', '\xB7')
    .replaceAll('’', "'")
    .replaceAll('‘', "'")
    .replaceAll('“', '"')
    .replaceAll('”', '"')
    .replaceAll('→', '->')
    .replace(/[^\x20-\x7E\xB7\n]/g, ' ');
}

function escapePdfString(str) {
  return sanitizePdfText(str)
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

function measureText(text, size, font = 'F1', charSpacing = 0) {
  const clean = sanitizePdfText(text).replace(/\n+/g, ' ');
  const table = font === 'F2' ? HELV_BOLD_WIDTHS : HELV_WIDTHS;
  let total = 0;
  for (let i = 0; i < clean.length; i += 1) {
    total += (table[clean[i]] ?? 556);
  }
  const spacingWidth = clean.length > 1 ? charSpacing * (clean.length - 1) : 0;
  return (total / 1000) * size + spacingWidth;
}

function wrapTextToWidth(text, maxWidth, size, font = 'F1', charSpacing = 0) {
  const clean = sanitizePdfText(text).trim();
  if (!clean) return [];
  const paragraphs = clean.split(/\n+/);
  const lines = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (!current || measureText(candidate, size, font, charSpacing) <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function formatCategoryDisplay(category) {
  return sanitizePdfText(String(category || '').toUpperCase()).replace(/\s*\xB7\s*/g, '  \xB7  ');
}

function decodeBase64ToBytes(base64) {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function asciiToBytes(str) {
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    bytes[i] = str.charCodeAt(i) & 0xff;
  }
  return bytes;
}

/**
 * Loads assets/logo-dark.png and composites it over the header cream (#f5efe4)
 * into a crisp baseline JPEG so it can be embedded via /DCTDecode with zero deps.
 */
function ensureLogoLoaded() {
  if (cachedLogo) return Promise.resolve(cachedLogo);
  if (logoLoadPromise) return logoLoadPromise;
  if (typeof Image === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(null);
  }

  logoLoadPromise = new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(null), 1500);
    try {
      const img = new Image();
      img.onload = () => {
        window.clearTimeout(timer);
        try {
          const targetW = Math.min(653, img.naturalWidth || 653);
          const targetH = Math.round(targetW * ((img.naturalHeight || 224) / (img.naturalWidth || 653)));
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = HEADER_HEX;
          ctx.fillRect(0, 0, targetW, targetH);
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
          const base64 = dataUrl.split(',')[1];
          cachedLogo = {
            bytes: decodeBase64ToBytes(base64),
            width: targetW,
            height: targetH,
          };
          resolve(cachedLogo);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => {
        window.clearTimeout(timer);
        resolve(null);
      };
      img.src = LOGO_SRC;
    } catch {
      window.clearTimeout(timer);
      resolve(null);
    }
  });

  return logoLoadPromise;
}

// Kick off quiet logo preload in browser environments so click-to-download is instant.
if (typeof window !== 'undefined' && typeof Image !== 'undefined') {
  ensureLogoLoaded();
}

function concatByteChunks(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

class PdfDocBuilder {
  constructor(logoImage = null) {
    this.logoImage = logoImage;
    this.pages = [];
    this.currentOps = [];
    this.y = PAGE_H - HEADER_H - 36;
    this.addPage(true);
  }

  addPage(isFirst = false) {
    if (this.currentOps.length) {
      this.pages.push(this.currentOps);
    }
    this.currentOps = [];

    // Warm off-white page canvas matching website --bg (#faf8f5)
    this.rect(0, 0, PAGE_W, PAGE_H, C_BG);

    if (isFirst) {
      this.drawCoverHeader();
      this.y = PAGE_H - HEADER_H - 38;
    } else {
      this.drawContinuationHeader();
      this.y = PAGE_H - CONT_HEADER_H - 30;
    }
  }

  ensureSpace(heightNeeded) {
    if (this.y - heightNeeded < BOTTOM_LIMIT_Y) {
      this.addPage(false);
      return true;
    }
    return false;
  }

  fillColor(rgb) {
    this.currentOps.push(`${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg`);
  }

  strokeColor(rgb) {
    this.currentOps.push(`${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG`);
  }

  rect(x, y, w, h, fillRgb, strokeRgb = null, lineWidth = 0.65) {
    if (fillRgb) this.fillColor(fillRgb);
    if (strokeRgb) {
      this.strokeColor(strokeRgb);
      this.currentOps.push(`${lineWidth.toFixed(2)} w`);
    }
    const op = fillRgb && strokeRgb ? 'B' : fillRgb ? 'f' : 'S';
    this.currentOps.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
  }

  roundedRect(x, y, w, h, r, fillRgb, strokeRgb = null, lineWidth = 0.65) {
    const rad = Math.min(r, w / 2, h / 2);
    const k = rad * 0.55228475;
    if (fillRgb) this.fillColor(fillRgb);
    if (strokeRgb) {
      this.strokeColor(strokeRgb);
      this.currentOps.push(`${lineWidth.toFixed(2)} w`);
    }
    const op = fillRgb && strokeRgb ? 'B' : fillRgb ? 'f' : 'S';
    const x1 = x + w;
    const y1 = y + h;
    const fmt = (n) => n.toFixed(2);
    this.currentOps.push(
      [
        `${fmt(x + rad)} ${fmt(y)} m`,
        `${fmt(x1 - rad)} ${fmt(y)} l`,
        `${fmt(x1 - rad + k)} ${fmt(y)} ${fmt(x1)} ${fmt(y + rad - k)} ${fmt(x1)} ${fmt(y + rad)} c`,
        `${fmt(x1)} ${fmt(y1 - rad)} l`,
        `${fmt(x1)} ${fmt(y1 - rad + k)} ${fmt(x1 - rad + k)} ${fmt(y1)} ${fmt(x1 - rad)} ${fmt(y1)} c`,
        `${fmt(x + rad)} ${fmt(y1)} l`,
        `${fmt(x + rad - k)} ${fmt(y1)} ${fmt(x)} ${fmt(y1 - rad + k)} ${fmt(x)} ${fmt(y1 - rad)} c`,
        `${fmt(x)} ${fmt(y + rad)} l`,
        `${fmt(x)} ${fmt(y + rad - k)} ${fmt(x + rad - k)} ${fmt(y)} ${fmt(x + rad)} ${fmt(y)} c`,
        op,
      ].join(' ')
    );
  }

  circle(cx, cy, r, fillRgb) {
    const k = r * 0.55228475;
    const fmt = (n) => n.toFixed(2);
    this.fillColor(fillRgb);
    this.currentOps.push(
      [
        `${fmt(cx + r)} ${fmt(cy)} m`,
        `${fmt(cx + r)} ${fmt(cy + k)} ${fmt(cx + k)} ${fmt(cy + r)} ${fmt(cx)} ${fmt(cy + r)} c`,
        `${fmt(cx - k)} ${fmt(cy + r)} ${fmt(cx - r)} ${fmt(cy + k)} ${fmt(cx - r)} ${fmt(cy)} c`,
        `${fmt(cx - r)} ${fmt(cy - k)} ${fmt(cx - k)} ${fmt(cy - r)} ${fmt(cx)} ${fmt(cy - r)} c`,
        `${fmt(cx + k)} ${fmt(cy - r)} ${fmt(cx + r)} ${fmt(cy - k)} ${fmt(cx + r)} ${fmt(cy)} c`,
        'f',
      ].join(' ')
    );
  }

  line(x1, y1, x2, y2, rgb, width = 0.65) {
    this.strokeColor(rgb);
    this.currentOps.push(
      `${width.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`
    );
  }

  text(str, x, y, size = 9, font = 'F1', rgb = C_INK, charSpacing = 0) {
    this.fillColor(rgb);
    const tc = charSpacing !== 0 ? `${charSpacing.toFixed(2)} Tc ` : '0 Tc ';
    this.currentOps.push(
      `BT /${font} ${size.toFixed(2)} Tf ${tc}${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdfString(str)}) Tj ET`
    );
  }

  textRight(str, rightX, y, size = 9, font = 'F1', rgb = C_INK, charSpacing = 0) {
    const w = measureText(str, size, font, charSpacing);
    this.text(str, rightX - w, y, size, font, rgb, charSpacing);
  }

  drawLogo(x, centerY, heightPt) {
    if (this.logoImage) {
      const aspect = this.logoImage.width / this.logoImage.height;
      const w = heightPt * aspect;
      const y = centerY - heightPt / 2;
      this.currentOps.push(`q ${w.toFixed(2)} 0 0 ${heightPt.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im1 Do Q`);
      return w;
    }
    // Typographic fallback if PNG cannot be loaded
    this.text('Reach us', x, centerY - 2, 13.5, 'F2', C_INK, 0.2);
    this.text('BUSINESS HUB', x + 1, centerY - 10, 5.4, 'F2', C_GOLD_DEEP, 1.4);
    return 66;
  }

  drawCoverHeader() {
    const barY = PAGE_H - HEADER_H;
    this.rect(0, barY, PAGE_W, HEADER_H, C_HEADER);
    this.line(0, barY, PAGE_W, barY, C_GOLD, 0.85);

    const centerY = barY + HEADER_H / 2;
    const logoW = this.drawLogo(MARGIN_X, centerY, 30);

    // Subtle division label next to the logo, echoing the website sticky header
    const labelX = MARGIN_X + logoW + 14;
    this.text(
      'REACH US SOLUTIONS  \xB7  DIGITAL GROWTH DIVISION',
      labelX,
      centerY - 2.2,
      6.1,
      'F2',
      C_MUTED,
      0.8
    );

    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    this.textRight(today, RIGHT_X, centerY - 2.2, 7.4, 'F1', C_MUTED);
  }

  drawContinuationHeader() {
    const barY = PAGE_H - CONT_HEADER_H;
    this.rect(0, barY, PAGE_W, CONT_HEADER_H, C_HEADER);
    this.line(0, barY, PAGE_W, barY, C_GOLD, 0.75);

    const centerY = barY + CONT_HEADER_H / 2;
    this.text(
      'REACH US SOLUTIONS  \xB7  PERSONALISED PROPOSAL',
      MARGIN_X,
      centerY - 2.2,
      6.3,
      'F2',
      C_MUTED,
      0.85
    );
    this.textRight(PROPOSAL_META.websiteDisplay, RIGHT_X, centerY - 2.2, 7.2, 'F1', C_MUTED);
  }

  drawFooters() {
    if (this.currentOps.length) {
      this.pages.push(this.currentOps);
      this.currentOps = [];
    }
    const total = this.pages.length;
    this.pages.forEach((ops, idx) => {
      const saved = this.currentOps;
      this.currentOps = ops;
      this.line(MARGIN_X, 44, RIGHT_X, 44, C_LINE, 0.6);
      this.text(
        `${PROPOSAL_META.addressLine1}  \xB7  ${PROPOSAL_META.phoneDisplay}  \xB7  ${PROPOSAL_META.email}`,
        MARGIN_X,
        29,
        6.9,
        'F1',
        C_MUTED
      );
      this.textRight(`Page ${idx + 1} of ${total}`, RIGHT_X, 29, 6.9, 'F1', C_MUTED);
      this.currentOps = saved;
    });
  }

  buildBytes() {
    this.drawFooters();

    const objects = [];
    const addObj = (bodyBytesOrStr) => {
      objects.push(typeof bodyBytesOrStr === 'string' ? asciiToBytes(bodyBytesOrStr) : bodyBytesOrStr);
      return objects.length; // 1-indexed
    };

    const fontRegularId = addObj(
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
    );
    const fontBoldId = addObj(
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
    );

    let logoObjId = null;
    if (this.logoImage) {
      const header = asciiToBytes(
        `<< /Type /XObject /Subtype /Image /Width ${this.logoImage.width} /Height ${this.logoImage.height} ` +
          `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${this.logoImage.bytes.length} >>\nstream\n`
      );
      const footer = asciiToBytes('\nendstream');
      logoObjId = addObj(concatByteChunks([header, this.logoImage.bytes, footer]));
    }

    const resourcesStr = logoObjId
      ? `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> /XObject << /Im1 ${logoObjId} 0 R >> >>`
      : `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >>`;

    const pageIds = [];
    const placeholderPagesId = addObj('');

    for (const ops of this.pages) {
      const streamBytes = asciiToBytes(ops.join('\n'));
      const contentObj = concatByteChunks([
        asciiToBytes(`<< /Length ${streamBytes.length} >>\nstream\n`),
        streamBytes,
        asciiToBytes('\nendstream'),
      ]);
      const contentId = addObj(contentObj);
      const pageId = addObj(
        `<< /Type /Page /Parent ${placeholderPagesId} 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
          `${resourcesStr} /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    }

    objects[placeholderPagesId - 1] = asciiToBytes(
      `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`
    );
    const catalogId = addObj(`<< /Type /Catalog /Pages ${placeholderPagesId} 0 R >>`);

    // Binary-safe serialization with exact byte offsets for xref
    const chunks = [asciiToBytes('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')];
    let byteCursor = chunks[0].length;
    const offsets = [0];

    objects.forEach((bodyBytes, idx) => {
      offsets.push(byteCursor);
      const prefix = asciiToBytes(`${idx + 1} 0 obj\n`);
      const suffix = asciiToBytes('\nendobj\n');
      chunks.push(prefix, bodyBytes, suffix);
      byteCursor += prefix.length + bodyBytes.length + suffix.length;
    });

    const xrefOffset = byteCursor;
    let xref = `xref\n0 ${objects.length + 1}\n`;
    xref += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i += 1) {
      xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    xref += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    chunks.push(asciiToBytes(xref));

    return concatByteChunks(chunks);
  }
}

function buildPricingModel(service, selectedPackageByService, selectedOptionsByService) {
  const pricing = service.pricing;
  const innerW = INDENT_W - 28;

  if (pricing.type === 'range') {
    const scopeLines = pricing.scopeNote
      ? wrapTextToWidth(pricing.scopeNote, innerW * 0.56, 7.5, 'F1')
      : [];
    const height = Math.max(40, 22 + scopeLines.length * 10.2 + 9);
    return {
      type: 'range',
      height,
      billingLabel: String(pricing.billingLabel || 'Price').toUpperCase(),
      fullPriceText:
        pricing.cadence === 'monthly'
          ? `${formatPdfRangeINR(pricing.minAmount, pricing.maxAmount)}/mo`
          : formatPdfRangeINR(pricing.minAmount, pricing.maxAmount),
      unitText: pricing.unitText || '',
      scopeLines,
    };
  }

  if (pricing.type === 'packages') {
    const pkgId = selectedPackageByService[service.id] || pricing.defaultPackageId;
    const chosen = pricing.packages.find((p) => p.id === pkgId) || pricing.packages[0];
    const isHybrid = chosen.initialAmount > 0 && chosen.monthlyAmount > 0;
    const primaryPrice =
      chosen.initialAmount > 0
        ? formatPdfINR(chosen.initialAmount)
        : formatPdfINR(chosen.monthlyAmount);
    const subPrice = isHybrid
      ? `initial + ${formatPdfINR(chosen.monthlyAmount)}/month`
      : chosen.monthlyAmount > 0
      ? 'per month'
      : chosen.isOnwards
      ? 'onwards'
      : 'one-time';

    const scopeLines = chosen.scopeNote
      ? wrapTextToWidth(chosen.scopeNote, innerW * 0.62, 7.6, 'F1')
      : [];

    const othersText = pricing.packages
      .filter((p) => p.id !== chosen.id)
      .map((p) => {
        if (p.initialAmount > 0 && p.monthlyAmount > 0) {
          return `${p.name} (${formatPdfINR(p.initialAmount)} + ${formatPdfINR(p.monthlyAmount)}/mo)`;
        }
        if (p.initialAmount === 0 && p.monthlyAmount > 0) {
          return `${p.name} (${formatPdfINR(p.monthlyAmount)}/mo)`;
        }
        return `${p.name} (${formatPdfINR(p.initialAmount)}${p.isOnwards ? ' onwards' : ''})`;
      })
      .join('  \xB7  ');

    const othersLines = othersText
      ? wrapTextToWidth(
          `Other tiers: ${othersText}${pricing.taxNote ? `  (${pricing.taxNote})` : ''}`,
          innerW,
          6.9,
          'F1'
        )
      : [];

    const topContentH = 26 + (scopeLines.length ? 3 + scopeLines.length * 10.2 : 0);
    const bottomBlockH = othersLines.length ? 8 + 9 + (othersLines.length - 1) * 9.6 : 0;
    return {
      type: 'packages',
      height: 11 + topContentH + (othersLines.length ? 7 + bottomBlockH : 0) + 10,
      chosenName: chosen.name,
      primaryPrice,
      subPrice,
      isHybrid,
      scopeLines,
      othersLines,
      topContentH,
    };
  }

  if (pricing.type === 'options') {
    const chosenIds =
      selectedOptionsByService[service.id] || pricing.defaultSelectedOptionIds || [];
    const chosenOpts = pricing.options.filter((o) => chosenIds.includes(o.id));
    const activeOpts = chosenOpts.length ? chosenOpts : [pricing.options[0]];

    const rows = activeOpts.map((opt) => {
      const scopeLines = opt.scopeNote
        ? wrapTextToWidth(opt.scopeNote, innerW * 0.62, 7.3, 'F1')
        : [];
      const rowH = scopeLines.length ? 14 + scopeLines.length * 10 + 4 : 14;
      return {
        name: opt.name,
        priceText: opt.pdfText,
        scopeLines,
        rowH,
      };
    });

    const noteLines = pricing.note ? wrapTextToWidth(pricing.note, innerW, 6.9, 'F1') : [];
    const gapBetweenRows = 10;
    const rowsTotalH =
      rows.reduce((sum, r) => sum + r.rowH, 0) + Math.max(0, rows.length - 1) * gapBetweenRows;
    const noteH = noteLines.length ? 8 + 9 + (noteLines.length - 1) * 9.6 : 0;

    return {
      type: 'options',
      height: 10 + rowsTotalH + (noteLines.length ? 8 + noteH : 0) + 9,
      rows,
      gapBetweenRows,
      noteLines,
    };
  }

  const noteLines = wrapTextToWidth(pricing.displayText, innerW, 7.7, 'F1');
  return {
    type: 'unpublished',
    height: 22 + noteLines.length * 10.5 + 8,
    noteLines,
  };
}

function drawPricingBlock(doc, model, x, topY, w) {
  const innerX = x + 14;
  const innerRightX = x + w - 14;
  const bottomY = topY - model.height;

  doc.roundedRect(x, bottomY, w, model.height, 4, C_SURFACE, C_LINE, 0.6);

  if (model.type === 'range') {
    doc.text(model.billingLabel, innerX, topY - 15, 6.1, 'F2', C_GOLD_DEEP, 0.85);
    let sy = topY - 27;
    for (const ln of model.scopeLines) {
      doc.text(ln, innerX, sy, 7.5, 'F1', C_INK_SOFT);
      sy -= 10.2;
    }
    doc.textRight(model.fullPriceText, innerRightX, topY - 18, 10.2, 'F2', C_INK);
    if (model.unitText) {
      doc.textRight(model.unitText, innerRightX, topY - 29.5, 6.8, 'F1', C_MUTED);
    }
    return;
  }

  if (model.type === 'packages') {
    doc.text('SELECTED PACKAGE', innerX, topY - 15, 6.0, 'F2', C_GOLD_DEEP, 0.85);
    doc.text(model.chosenName, innerX, topY - 28, 9.4, 'F2', C_INK);
    let sy = topY - 39.5;
    for (const ln of model.scopeLines) {
      doc.text(ln, innerX, sy, 7.6, 'F1', C_INK_SOFT);
      sy -= 10.2;
    }

    doc.textRight(model.primaryPrice, innerRightX, topY - 20, 10.2, 'F2', C_INK);
    doc.textRight(
      model.subPrice,
      innerRightX,
      topY - 31,
      7.0,
      model.isHybrid ? 'F2' : 'F1',
      model.isHybrid ? C_GOLD_DEEP : C_MUTED
    );

    if (model.othersLines.length) {
      const divY = topY - 11 - model.topContentH - 2;
      doc.line(innerX, divY, innerRightX, divY, C_LINE, 0.5);
      let oy = divY - 11;
      for (const ln of model.othersLines) {
        doc.text(ln, innerX, oy, 6.9, 'F1', C_MUTED);
        oy -= 9.6;
      }
    }
    return;
  }

  if (model.type === 'options') {
    let ry = topY - 10;
    model.rows.forEach((row, idx) => {
      if (idx > 0) {
        const divY = ry + model.gapBetweenRows / 2;
        doc.line(innerX, divY, innerRightX, divY, C_LINE, 0.45);
      }
      doc.text(row.name, innerX, ry - 9, 8.6, 'F2', C_INK);
      doc.textRight(row.priceText, innerRightX, ry - 9, 8.6, 'F2', C_INK);
      let sy = ry - 20;
      for (const ln of row.scopeLines) {
        doc.text(ln, innerX, sy, 7.3, 'F1', C_INK_SOFT);
        sy -= 10;
      }
      ry -= row.rowH + (idx < model.rows.length - 1 ? model.gapBetweenRows : 0);
    });

    if (model.noteLines.length) {
      const divY = ry - 4;
      doc.line(innerX, divY, innerRightX, divY, C_LINE, 0.45);
      let ny = divY - 11;
      for (const ln of model.noteLines) {
        doc.text(ln, innerX, ny, 6.9, 'F1', C_MUTED);
        ny -= 9.6;
      }
    }
    return;
  }

  doc.text('CUSTOM QUOTATION', innerX, topY - 14, 6.0, 'F2', C_GOLD_DEEP, 0.85);
  let uy = topY - 26;
  for (const ln of model.noteLines) {
    doc.text(ln, innerX, uy, 7.7, 'F1', C_INK_SOFT);
    uy -= 10.5;
  }
}

export function generatePersonalisedProposalPdf({
  selectedServices,
  selectedPackageByService = {},
  selectedOptionsByService = {},
  summary,
  clientInfo = {},
  logoImage = cachedLogo,
}) {
  const doc = new PdfDocBuilder(logoImage);

  // Page 1 editorial intro (mirrors .intro-block on the website)
  doc.text('PERSONALISED PROPOSAL', MARGIN_X, doc.y, 6.8, 'F2', C_GOLD_DEEP, 1.0);
  doc.y -= 26;
  doc.text('Your Selected Solutions.', MARGIN_X, doc.y, 23, 'F2', C_INK);
  doc.y -= 17;
  doc.text(
    'Prepared from your selected services, indicative pricing and included scope.',
    MARGIN_X,
    doc.y,
    9.2,
    'F1',
    C_INK_SOFT
  );
  doc.y -= 15;
  doc.line(MARGIN_X, doc.y, RIGHT_X, doc.y, C_LINE, 0.7);
  doc.y -= 18;

  // Client metadata bar when user entered details (open editorial two-column card)
  const hasClientDetails = Boolean(
    clientInfo.fullName || clientInfo.businessName || clientInfo.email || clientInfo.phone || clientInfo.location
  );
  if (hasClientDetails) {
    const entries = [];
    if (clientInfo.fullName) entries.push({ label: 'NAME', value: clientInfo.fullName });
    if (clientInfo.businessName) entries.push({ label: 'BUSINESS', value: clientInfo.businessName });
    if (clientInfo.email) entries.push({ label: 'EMAIL', value: clientInfo.email });
    if (clientInfo.phone) entries.push({ label: 'PHONE', value: clientInfo.phone });
    if (clientInfo.location) entries.push({ label: 'LOCATION', value: clientInfo.location });

    const rowCount = Math.ceil(entries.length / 2);
    const boxH = 26 + rowCount * 20;
    const colW = (CONTENT_W - 28 - 20) / 2;

    doc.roundedRect(MARGIN_X, doc.y - boxH, CONTENT_W, boxH, 4, C_SURFACE, C_LINE, 0.6);
    doc.text('PREPARED FOR', MARGIN_X + 14, doc.y - 14, 6.1, 'F2', C_GOLD_DEEP, 0.9);

    entries.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const ex = MARGIN_X + 14 + col * (colW + 20);
      const ey = doc.y - 28 - row * 20;
      doc.text(item.label, ex, ey, 5.7, 'F2', C_MUTED, 0.6);
      const clipped = wrapTextToWidth(item.value, colW, 8.5, 'F1')[0] || '';
      doc.text(clipped, ex, ey - 10, 8.5, 'F1', C_INK);
    });

    doc.y -= boxH + 19;
  }

  // Section header
  doc.text('SELECTED SERVICES', MARGIN_X, doc.y, 6.6, 'F2', C_GOLD_DEEP, 0.95);
  doc.textRight(
    `${selectedServices.length} ${selectedServices.length === 1 ? 'Service' : 'Services'}`,
    RIGHT_X,
    doc.y,
    7.4,
    'F1',
    C_MUTED
  );
  doc.y -= 20;

  // Render each selected service as an open editorial block separated by thin hairlines
  selectedServices.forEach((service, idx) => {
    const descLines = wrapTextToWidth(service.description, INDENT_W, 8.5, 'F1');

    const deliverableEntries = (service.deliverables || []).map((item) =>
      wrapTextToWidth(item, INDENT_W - 10, 8.1, 'F1')
    );
    const totalDeliverableLines = deliverableEntries.reduce((sum, lines) => sum + lines.length, 0);

    const pricingModel = buildPricingModel(
      service,
      selectedPackageByService,
      selectedOptionsByService
    );

    const isLast = idx === selectedServices.length - 1;
    const blockH =
      15 + // title row
      descLines.length * 11.8 +
      7 + // gap before deliverables label
      11.5 + // WHAT THIS INCLUDES label
      totalDeliverableLines * 11.3 +
      6 + // gap before pricing strip
      pricingModel.height +
      (isLast ? 8 : 14);

    doc.ensureSpace(blockH);

    // Header row: gold number in left gutter, bold title, right-aligned muted category
    doc.text(service.number, MARGIN_X, doc.y, 9.2, 'F2', C_GOLD);
    doc.text(service.name, INDENT_X, doc.y, 11.8, 'F2', C_INK);
    doc.textRight(
      formatCategoryDisplay(service.category),
      RIGHT_X,
      doc.y + 1.2,
      6.1,
      'F2',
      C_MUTED,
      0.65
    );

    let cy = doc.y - 15;

    // Description
    for (const ln of descLines) {
      doc.text(ln, INDENT_X, cy, 8.5, 'F1', C_INK_SOFT);
      cy -= 11.8;
    }

    // Deliverables
    cy -= 6;
    doc.text('WHAT THIS INCLUDES', INDENT_X, cy, 6.1, 'F2', C_MUTED, 0.85);
    cy -= 11.5;

    for (const lines of deliverableEntries) {
      doc.circle(INDENT_X + 2.2, cy + 2.5, 1.2, C_GOLD);
      lines.forEach((ln) => {
        doc.text(ln, INDENT_X + 10, cy, 8.1, 'F1', C_INK);
        cy -= 11.3;
      });
    }

    // Pricing strip
    cy -= 4;
    drawPricingBlock(doc, pricingModel, INDENT_X, cy, INDENT_W);
    cy -= pricingModel.height;

    if (!isLast) {
      cy -= 13;
      doc.line(MARGIN_X, cy, RIGHT_X, cy, C_LINE, 0.6);
      doc.y = cy - 17;
    } else {
      doc.y = cy - 20;
    }
  });

  // Minimal white Summary card (mirrors .quote-summary on the website)
  const sumRows = [];
  if (summary.oneTimeMax > 0) {
    const suffix = summary.oneTimeIsOnwards ? ' onwards' : '';
    sumRows.push({
      label: 'Estimated One-Time',
      value: formatPdfRangeINR(summary.oneTimeMin, summary.oneTimeMax, suffix),
      bold: true,
    });
  }
  if (summary.monthlyMax > 0) {
    const mSuffix = summary.monthlyIsOnwards ? '/month onwards' : '/month';
    sumRows.push({
      label: 'Estimated Monthly',
      value: formatPdfRangeINR(summary.monthlyMin, summary.monthlyMax, mSuffix),
      bold: true,
    });
  }
  if (summary.yearlyMax > 0) {
    const ySuffix = summary.yearlyIsOnwards ? '/year onwards' : '/year';
    sumRows.push({
      label: 'Estimated Yearly',
      value: formatPdfRangeINR(summary.yearlyMin, summary.yearlyMax, ySuffix),
      bold: true,
    });
  }
  if (summary.unpublishedCount > 0) {
    sumRows.push({
      label: 'Custom Quotation Required',
      value: `${summary.unpublishedCount} ${summary.unpublishedCount === 1 ? 'service' : 'services'}`,
      bold: false,
    });
  }

  const footNote = summary.hasGstNote
    ? 'Custom Software prices before GST. Final scope and quotation are confirmed in writing after reviewing your requirements.'
    : 'Final scope and quotation are confirmed in writing after reviewing your requirements.';
  const footNoteLines = wrapTextToWidth(footNote, CONTENT_W - 36, 7.4, 'F1');

  const totalsBoxH = 16 + sumRows.length * 19;
  const sumH = 54 + totalsBoxH + 14 + footNoteLines.length * 10.5 + 14;
  doc.ensureSpace(sumH + 16);

  const sTop = doc.y;
  const sBottom = sTop - sumH;
  doc.roundedRect(MARGIN_X, sBottom, CONTENT_W, sumH, 4, C_WHITE, C_LINE, 0.7);
  // Restrained gold accent hairline inset inside rounded top corners
  doc.line(MARGIN_X + 4, sTop, RIGHT_X - 4, sTop, C_GOLD, 1.8);

  doc.text('SUMMARY', MARGIN_X + 18, sTop - 21, 6.4, 'F2', C_GOLD_DEEP, 0.95);
  doc.text(
    `${selectedServices.length} ${selectedServices.length === 1 ? 'Service' : 'Services'} Selected`,
    MARGIN_X + 18,
    sTop - 37,
    12.5,
    'F2',
    C_INK
  );

  const tTop = sTop - 50;
  const tBottom = tTop - totalsBoxH;
  doc.roundedRect(MARGIN_X + 18, tBottom, CONTENT_W - 36, totalsBoxH, 4, C_SURFACE, null);

  let sy = tTop - 16;
  sumRows.forEach((row) => {
    doc.text(row.label, MARGIN_X + 30, sy, 8.8, row.bold ? 'F2' : 'F1', C_INK_SOFT);
    doc.textRight(row.value, RIGHT_X - 30, sy, 9.6, 'F2', C_INK);
    sy -= 19;
  });

  let fy = tBottom - 14;
  for (const ln of footNoteLines) {
    doc.text(ln, MARGIN_X + 18, fy, 7.4, 'F1', C_MUTED);
    fy -= 10.5;
  }

  doc.y = sBottom - 22;

  // Submitted requirements (if provided)
  if (clientInfo.requirements || clientInfo.timeline) {
    const timelineText = clientInfo.timeline ? `Expected timeline: ${clientInfo.timeline}` : '';
    const noteLines = clientInfo.requirements
      ? wrapTextToWidth(clientInfo.requirements, CONTENT_W, 8.4, 'F1')
      : [];
    const reqH = 22 + (timelineText ? 14 : 0) + noteLines.length * 12.4 + 14;
    doc.ensureSpace(reqH + 10);

    doc.text('SUBMITTED REQUIREMENTS', MARGIN_X, doc.y, 6.4, 'F2', C_GOLD_DEEP, 0.95);
    let ry = doc.y - 16;
    if (timelineText) {
      doc.text(timelineText, MARGIN_X, ry, 8.4, 'F2', C_INK);
      ry -= 14;
    }
    for (const ln of noteLines) {
      doc.text(ln, MARGIN_X, ry, 8.4, 'F1', C_INK_SOFT);
      ry -= 12.4;
    }
    doc.y = ry - 14;
  }

  // Minimal Next Step closing section (non-overlapping two-column grid)
  doc.ensureSpace(64);
  const cTop = doc.y;
  doc.line(MARGIN_X, cTop, RIGHT_X, cTop, C_LINE, 0.65);
  doc.text('Next Step', MARGIN_X, cTop - 19, 10.2, 'F2', C_INK);
  doc.text(
    'Discuss your requirements and confirm your final scope',
    MARGIN_X,
    cTop - 32,
    8.0,
    'F1',
    C_INK_SOFT
  );
  doc.text('with our team.', MARGIN_X, cTop - 43, 8.0, 'F1', C_INK_SOFT);

  doc.textRight(
    `${PROPOSAL_META.phoneDisplay}  \xB7  ${PROPOSAL_META.email}`,
    RIGHT_X,
    cTop - 19,
    7.8,
    'F2',
    C_INK
  );
  doc.textRight(PROPOSAL_META.websiteDisplay, RIGHT_X, cTop - 32, 7.4, 'F1', C_INK_SOFT);
  doc.textRight(PROPOSAL_META.addressLine2, RIGHT_X, cTop - 43, 7.1, 'F1', C_MUTED);

  return doc.buildBytes();
}

export async function triggerPersonalisedPdfDownload(options) {
  const logoImage = await ensureLogoLoaded();
  const bytes = generatePersonalisedProposalPdf({ ...options, logoImage });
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
