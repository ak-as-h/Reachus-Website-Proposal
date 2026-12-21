# Reach Us Solutions — Interactive Two-Page Digital Service Proposal

Guided two-page interactive digital proposal built with the official Reach Us brand palette and extracted transparent logos.

## Experience Flow

- **Minimal Two-Step Header** — Reach Us Business Hub logo, `REACH US SOLUTIONS · DIGITAL GROWTH DIVISION`, and two-step progress indicator (`01 Select Services` → `02 Your Proposal`).
- **Page 01 — Introduction & Service Selection** — Short company introduction followed by multi-select service cards for all 10 services, persisted live count, clear-all control, and sticky `Continue to Proposal →` bar.
- **Page 02 — Personalized Proposal** — Dynamically renders **only** the selected services with deliverables, exact supplied pricing, selectable Custom Software packages, live quotation summary, requirement collection form, and genuine **Personalised PDF Download** (`%PDF-1.4`).

## Project Files

- `index.html` — Two-page semantic HTML layout.
- `css/styles.css` — Refined obsidian, metallic gold, warm ivory, and charcoal design system.
- `js/proposal-data.js` — Centralized service copy, SVG icons, and pricing data (**single edit point for services 03–10 once pricing is supplied**).
- `js/pdf-generator.js` — Zero-dependency pure-JS A4 PDF generator (`%PDF-1.4`) containing only selected services and pricing notes.
- `js/download.js` — Downloader for the original 7-page brochure PDF (`assets/Reach_Us_Solutions_Website_Development_Proposal.pdf`).
- `js/form.js` — Validated requirement form synced with selected services; configure `FORM_CONFIG.endpoint` to connect a live backend.
- `js/main.js` — Two-page navigation, `localStorage` persistence, package selector, and quotation summary calculator.

## Pricing Data Note

- **01. Website Design & Development** — Published: `₹12,500 one-time (Five-page Website)` and separate Proposed range: `₹15,000–₹18,000` (never summed together).
- **02. Custom Software Development** — Selectable packages (`Starter`: `₹39,000` + `₹3,700/month`, `Growth`: `₹67,000` + `₹5,100/month`, `Complete Business OS`: `₹97,000` + `₹7,300/month`) with `Prices before GST.`
- **03–10** — Displayed as `Not published` / custom quotation because pricing for these items was not included in the truncated specification. Add their pricing cleanly inside `js/proposal-data.js`.

## Running Locally

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/`.
