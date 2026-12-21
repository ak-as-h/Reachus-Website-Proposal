# Reach Us Solutions — Interactive Website Development Proposal

Responsive, interactive proposal website built from the original 7-page `Reach_Us_Solutions_Website_Development_Proposal.pdf` with the official Reach Us brand palette and extracted transparent logos.

## Structure

- `index.html` — Semantic HTML5 layout covering all 7 PDF sections, interactive enquiry form, and SEO/Open Graph metadata.
- `css/styles.css` — Design tokens extracted directly from the PDF (`#0b0b0b`, `#15120d`, `#231f20`, `#6b6560`, `#b8913f`, `#e8d9be`, `#f6f0e4`, `#ffffff`), responsive breakpoints, animations, and `prefers-reduced-motion` support.
- `js/proposal-data.js` — Single source of truth containing the proposal content verbatim from the PDF.
- `js/components.js` — Modular renderers and interactions for pillars, timelines, filterable services, strengths, next steps, and form options.
- `js/download.js` — Cross-device download handler serving the genuine 7-page PDF (`assets/Reach_Us_Solutions_Website_Development_Proposal.pdf`).
- `js/form.js` — Client-side validation, conditional existing-website URL input, duplicate-submission guard, and backend integration point.
- `js/main.js` — Scroll spy, sticky navigation, reading progress rail, mobile drawer, timeline progress, and reveal animations.
- `assets/Reach_Us_Solutions_Website_Development_Proposal.pdf` — Original 7-page proposal PDF used for downloads.
- `assets/logo-light.png` & `assets/logo-dark.png` — Official logos extracted directly from the PDF.

## Running Locally

Because ES modules are used, serve the folder over HTTP:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Connecting the Enquiry Form Backend

No backend endpoint exists in this project yet. To connect live submissions to your enquiry-handling system (custom API, CRM webhook, Formspree, serverless function, etc.), set `FORM_CONFIG.endpoint` in `js/form.js` to an HTTPS URL that accepts `POST` JSON requests and returns HTTP `2xx`.

When `FORM_CONFIG.endpoint` is empty, the form validates all fields and honestly displays a ready-to-send summary with one-click **Send via Email** (`info@reachusbusinesshub.com`) and **Copy Requirements Summary** actions rather than simulating a server submission.
