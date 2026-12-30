/**
 * Reach Us Solutions — Two-Page Interactive Digital Proposal Data
 * --------------------------------------------------------------
 * LATEST UPDATED ACTIVE PRICING:
 * The proposed rates from Reach Us Business Hub's updated price sheet are
 * now the active prices displayed throughout the proposal, summary, and PDF.
 * Services 03, 07, 09, 10 do not have published pricing yet (custom quotation).
 */

export const PROPOSAL_META = {
  brandName: 'Reach Us Solutions',
  parentBrand: 'Reach Us Business Hub',
  division: 'REACH US SOLUTIONS · DIGITAL GROWTH DIVISION',
  documentTitle: 'Interactive Digital Service Proposal',
  tagline: 'Technology. Creativity. Strategy.',
  brochurePdfPath: 'assets/Reach_Us_Solutions_Website_Development_Proposal.pdf',
  brochurePdfFilename: 'Reach_Us_Solutions_Website_Development_Proposal.pdf',
  websiteDisplay: 'www.reachusbusinesshub.com',
  websiteUrl: 'https://www.reachusbusinesshub.com',
  email: 'info@reachusbusinesshub.com',
  phoneDisplay: '+91 85901 79756',
  phoneHref: 'tel:+918590179756',
  addressLine1: 'Reach Us Business Hub',
  addressLine2: 'KJ Square, Near Karamana Bridge, Thiruvananthapuram 695 040',
};

export const PAGE_01_COPY = {
  introHeading: 'Digital Solutions That Move Your Business Forward.',
  introParagraph1:
    'Reach Us Solutions is the Digital Growth Division of Reach Us Business Hub. We help businesses establish, strengthen and grow their digital presence through technology, creativity and strategy.',
  introParagraph2:
    'From website development to digital marketing and custom software solutions, our team brings everything together under one roof.',
  tagline: 'Technology. Creativity. Strategy.',
  selectHeading: 'What Does Your Business Need?',
  selectSubtext:
    'Select the services you are interested in. You can choose multiple services, and we will prepare a proposal based on your requirements.',
};

export const PAGE_02_COPY = {
  heading: 'Your Selected Solutions.',
  subtext:
    'Explore the services you have selected, understand what they include and review the applicable pricing.',
  formHeading: 'Share Your Requirements.',
  formSubtext:
    'Tell us a little about your business so our team can confirm the scope and prepare your formal quotation.',
  timelineOptions: [
    'Immediately',
    'Within 1 month',
    'Within 2–3 months',
    'Within 6 months',
    'Just exploring options',
  ],
};

export const SERVICE_ICONS = {
  website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 20h10M12 18v2"/></svg>`,
  software: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 9 4 12 8 15"/><polyline points="16 9 20 12 16 15"/><line x1="13" y1="7" x2="11" y2="17"/></svg>`,
  ecommerce: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 10.6a2 2 0 0 0 2 1.4h7.8a2 2 0 0 0 2-1.6L21 8H6"/></svg>`,
  seo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20M7.5 12l2-2 2 1.5 2.5-3"/></svg>`,
  social: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 13.2l7.4 3.6M15.7 7.2L8.3 10.8"/></svg>`,
  ads: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/><path d="M4 6l6-2 6 4 4-3"/></svg>`,
  branding: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8-4.3-4.1 5.9-.9L12 3z"/></svg>`,
  content: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>`,
  personal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>`,
  hosting: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
};

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function formatPdfINR(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-IN')}`;
}

export function formatRangeINR(min, max, suffix = '') {
  if (min === max) return `${formatINR(min)}${suffix}`;
  return `${formatINR(min)}–${formatINR(max)}${suffix}`;
}

export function formatPdfRangeINR(min, max, suffix = '') {
  if (min === max) return `${formatPdfINR(min)}${suffix}`;
  return `${formatPdfINR(min)} - ${formatPdfINR(max)}${suffix}`;
}

/**
 * Pricing types:
 * - 'range': active updated price range (minAmount..maxAmount), one_time or monthly.
 * - 'packages': selectable tiers with fixed initial + monthly fee (Custom Software).
 * - 'options': multi-select sub-service options, each with active minAmount..maxAmount.
 * - 'unpublished': custom quotation wording without inventing any figure.
 */
export const SERVICES = [
  {
    id: 'website-design',
    number: '01',
    name: 'Website Design & Development',
    category: 'Build · Your Foundation',
    icon: SERVICE_ICONS.website,
    description:
      'A clear, responsive business website shaped around your brand and built to make it easy for customers, partners and suppliers to find you, understand what you offer, and enquire.',
    deliverables: [
      'Custom look and page structure aligned to your brand',
      'Responsive design across desktop, tablet and mobile devices',
      'Five-page core structure with basic SEO, speed and mobile checks',
      'In-house development with review and refinement before launch',
      'Go-live support with domain, hosting and business email if needed',
    ],
    pricing: {
      type: 'range',
      cadence: 'one_time',
      billingLabel: 'One-time',
      minAmount: 15000,
      maxAmount: 18000,
      unitText: 'one-time (Five-page Website)',
      displayText: '₹15,000–₹18,000',
      pdfText: 'Rs. 15,000 - Rs. 18,000 one-time (Five-page Website)',
      scopeNote: 'Includes basic SEO, speed and mobile checks.',
    },
  },
  {
    id: 'custom-software',
    number: '02',
    name: 'Custom Software Development',
    category: 'Build · Your Foundation',
    icon: SERVICE_ICONS.software,
    description:
      'Software tailored to the way your business works — helping streamline workflows, operations and connected features as your organisation grows.',
    deliverables: [
      'Discovery and workflow planning around your business process',
      'In-house architecture, development and testing',
      'Connected features selected for your chosen package tier',
      'Review and refinement cycles prior to rollout',
      'Ongoing monthly support aligned to your selected package',
    ],
    pricing: {
      type: 'packages',
      billingLabel: 'Initial fee + Monthly',
      taxNote: 'Prices before GST.',
      defaultPackageId: 'starter',
      packages: [
        {
          id: 'starter',
          name: 'Starter',
          initialAmount: 39000,
          monthlyAmount: 3700,
          initialText: '₹39,000',
          monthlyText: '₹3,700/month',
          scopeNote: '1 tailored system built around your main workflow.',
          pdfText: 'Starter - Rs. 39,000 initial price + Rs. 3,700/month (before GST)',
        },
        {
          id: 'growth',
          name: 'Growth',
          initialAmount: 67000,
          monthlyAmount: 5100,
          initialText: '₹67,000',
          monthlyText: '₹5,100/month',
          scopeNote: '2–3 connected systems that work together seamlessly.',
          pdfText: 'Growth - Rs. 67,000 initial price + Rs. 5,100/month (before GST)',
        },
        {
          id: 'complete-business-os',
          name: 'Complete Business OS',
          initialAmount: 97000,
          monthlyAmount: 7300,
          initialText: '₹97,000',
          monthlyText: '₹7,300/month',
          scopeNote: 'A full connected set of systems built for your business.',
          pdfText: 'Complete Business OS - Rs. 97,000 initial price + Rs. 7,300/month (before GST)',
        },
      ],
    },
  },
  {
    id: 'ecommerce',
    number: '03',
    name: 'E-Commerce Solutions',
    category: 'Build · Your Foundation',
    icon: SERVICE_ICONS.ecommerce,
    description:
      'Online selling solutions built to present your products clearly and support customers from browsing through checkout as your business develops.',
    deliverables: [
      'Product catalogue and store structure tailored to your range',
      'Responsive storefront experience across mobile and desktop',
      'Storefront, cart and checkout workflow planning',
      'Connected features scoped around your operational needs',
      'Review, refinement and launch preparation',
    ],
    pricing: {
      type: 'packages',
      billingLabel: 'One-time',
      defaultPackageId: 'starter-online-store',
      packages: [
        {
          id: 'starter-online-store',
          name: 'Starter Online Store',
          initialAmount: 19999,
          monthlyAmount: 0,
          initialText: '₹19,999',
          monthlyText: 'One-time',
          pdfText: 'Starter Online Store - Rs. 19,999',
        },
        {
          id: 'business-ecommerce',
          name: 'Business E-Commerce',
          initialAmount: 29999,
          monthlyAmount: 0,
          initialText: '₹29,999',
          monthlyText: 'One-time',
          pdfText: 'Business E-Commerce - Rs. 29,999',
        },
        {
          id: 'premium-ecommerce',
          name: 'Premium E-Commerce',
          initialAmount: 44999,
          monthlyAmount: 0,
          isOnwards: true,
          initialText: '₹44,999',
          monthlyText: 'onwards',
          pdfText: 'Premium E-Commerce - Rs. 44,999 onwards',
        },
      ],
    },
  },
  {
    id: 'seo',
    number: '04',
    name: 'Search Engine Optimization (SEO)',
    category: 'Get Found · And Grow',
    icon: SERVICE_ICONS.seo,
    description:
      'Search optimization designed to help customers, partners and suppliers discover your business online when searching for what you offer.',
    deliverables: [
      'Understanding your target market and local search objectives',
      'Defined local SEO scope tailored to your website and industry',
      'Structured recommendations from our in-house strategy team',
    ],
    pricing: {
      type: 'range',
      cadence: 'monthly',
      billingLabel: 'Monthly',
      minAmount: 8000,
      maxAmount: 10000,
      unitText: 'per month',
      displayText: '₹8,000–₹10,000/month',
      pdfText: 'Rs. 8,000 - Rs. 10,000/month',
      scopeNote: 'Priced for a defined local SEO scope.',
    },
  },
  {
    id: 'social-media',
    number: '05',
    name: 'Social Media Marketing',
    category: 'Get Found · And Grow',
    icon: SERVICE_ICONS.social,
    description:
      'Digital marketing focused on strengthening your brand visibility and engaging the right audience across relevant social channels.',
    deliverables: [
      'Channel and audience alignment around your business goals',
      'Content calendar, research and monthly insights',
      'Creative direction and coordination from our in-house team',
    ],
    pricing: {
      type: 'range',
      cadence: 'monthly',
      billingLabel: 'Monthly',
      minAmount: 19500,
      maxAmount: 22000,
      unitText: 'per month',
      displayText: '₹19,500–₹22,000/month',
      pdfText: 'Rs. 19,500 - Rs. 22,000/month',
      scopeNote: 'Includes content calendar, research and monthly insights.',
    },
  },
  {
    id: 'performance-marketing',
    number: '06',
    name: 'Performance Marketing (Google & Meta Ads)',
    category: 'Get Found · And Grow',
    icon: SERVICE_ICONS.ads,
    description:
      'Paid digital campaigns across Google and Meta structured to help the right people find your business and point them to your owned online presence.',
    deliverables: [
      'Campaign objective and audience planning',
      'Meta Ads: creative and audience testing, lead reporting',
      'Google Ads: search-term optimization and conversion tracking work',
    ],
    pricing: {
      type: 'options',
      selectHint: 'Choose Meta Ads, Google Ads, or both',
      defaultSelectedOptionIds: ['meta-ads', 'google-ads'],
      options: [
        {
          id: 'meta-ads',
          name: 'Meta Ads Management',
          cadence: 'monthly',
          minAmount: 10000,
          maxAmount: 12000,
          displayText: '₹10,000–₹12,000/month',
          pdfText: 'Rs. 10,000 - Rs. 12,000/month',
          scopeNote: 'Covers creative and audience testing, lead reporting.',
        },
        {
          id: 'google-ads',
          name: 'Google Ads Management',
          cadence: 'monthly',
          minAmount: 10000,
          maxAmount: 12000,
          displayText: '₹10,000–₹12,000/month',
          pdfText: 'Rs. 10,000 - Rs. 12,000/month',
          scopeNote: 'Includes search-term and conversion tracking work.',
        },
      ],
      note: 'Management fee only — advertising spend is billed separately based on your campaign budget.',
    },
  },
  {
    id: 'branding-design',
    number: '07',
    name: 'Branding & Creative Design',
    category: 'Brand · And Content',
    icon: SERVICE_ICONS.branding,
    description:
      'Branding and creative execution that present your business with care, consistency and professionalism across digital and customer touchpoints.',
    deliverables: [
      'Visual presentation aligned to your business identity',
      'Consistent design language shaped by our in-house creative team',
      'Asset scope confirmed before work begins',
    ],
    pricing: {
      type: 'options',
      selectHint: 'Choose one or more branding deliverables',
      defaultSelectedOptionIds: ['logo-design'],
      options: [
        {
          id: 'logo-design',
          name: 'Logo Design',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 2499,
          maxAmount: 2499,
          displayText: '₹2,499',
          pdfText: 'Rs. 2,499',
        },
        {
          id: 'basic-brand-identity',
          name: 'Basic Brand Identity',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 4999,
          maxAmount: 4999,
          displayText: '₹4,999',
          pdfText: 'Rs. 4,999',
        },
        {
          id: 'complete-branding-package',
          name: 'Complete Branding Package',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 9999,
          maxAmount: 9999,
          displayText: '₹9,999',
          pdfText: 'Rs. 9,999',
        },
        {
          id: 'premium-brand-identity',
          name: 'Premium Brand Identity',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 14999,
          maxAmount: 14999,
          displayText: '₹14,999',
          pdfText: 'Rs. 14,999',
        },
        {
          id: 'social-media-poster',
          name: 'Social Media Poster',
          cadence: 'one_time',
          label: 'Per design',
          minAmount: 399,
          maxAmount: 399,
          displayText: '₹399 per design',
          pdfText: 'Rs. 399 per design',
        },
        {
          id: 'brochure-design',
          name: 'Brochure Design',
          cadence: 'one_time',
          label: 'One-time',
          isOnwards: true,
          minAmount: 1999,
          maxAmount: 1999,
          displayText: '₹1,999 onwards',
          pdfText: 'Rs. 1,999 onwards',
        },
        {
          id: 'business-card-design',
          name: 'Business Card Design',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 499,
          maxAmount: 499,
          displayText: '₹499',
          pdfText: 'Rs. 499',
        },
      ],
    },
  },
  {
    id: 'content-video',
    number: '08',
    name: 'Content Creation & Video Marketing',
    category: 'Brand · And Content',
    icon: SERVICE_ICONS.content,
    description:
      'Purposeful content and video editing that communicate what your business offers clearly and support your digital marketing presence.',
    deliverables: [
      'Creative content planning around your audience and message',
      'Monthly 12 Reel Editing Pack or per-reel editing option',
      'Editing hours and revision workload scoped transparently',
    ],
    pricing: {
      type: 'options',
      selectHint: 'Choose the reel editing option you need',
      defaultSelectedOptionIds: ['reel-pack-12'],
      options: [
        {
          id: 'reel-pack-12',
          name: '12 Reel Editing Pack',
          cadence: 'monthly',
          minAmount: 24000,
          maxAmount: 26000,
          displayText: '₹24,000–₹26,000/month',
          pdfText: 'Rs. 24,000 - Rs. 26,000/month',
          scopeNote: 'Reflects editing hours and revision workload.',
        },
        {
          id: 'single-reel',
          name: 'Single Reel Editing',
          cadence: 'one_time',
          label: 'Per reel',
          minAmount: 1800,
          maxAmount: 2000,
          displayText: '₹1,800–₹2,000',
          pdfText: 'Rs. 1,800 - Rs. 2,000',
          scopeNote: 'Per-reel rate aligned with the pack price.',
        },
      ],
      note: 'Final rate within the range depends on footage complexity, turnaround and revision scope.',
    },
  },
  {
    id: 'personal-branding',
    number: '09',
    name: 'Personal Branding Strategy',
    category: 'Brand · And Content',
    icon: SERVICE_ICONS.personal,
    description:
      'Strategic positioning to help founders, professionals and business leaders build a credible and recognisable presence online.',
    deliverables: [
      'Discovery around your positioning, audience and goals',
      'Structured strategy developed by our in-house team',
      'Ongoing execution options discussed after scoping',
    ],
    pricing: {
      type: 'packages',
      billingLabel: 'One-time / Monthly',
      defaultPackageId: 'pb-consultation',
      packages: [
        {
          id: 'pb-consultation',
          name: 'Personal Branding Consultation',
          initialAmount: 1999,
          monthlyAmount: 0,
          initialText: '₹1,999',
          monthlyText: 'One-time',
          pdfText: 'Personal Branding Consultation - Rs. 1,999',
        },
        {
          id: 'pb-starter',
          name: 'Personal Branding Starter',
          initialAmount: 5999,
          monthlyAmount: 0,
          initialText: '₹5,999',
          monthlyText: 'One-time',
          pdfText: 'Personal Branding Starter - Rs. 5,999',
        },
        {
          id: 'pb-growth',
          name: 'Personal Branding Growth',
          initialAmount: 0,
          monthlyAmount: 9999,
          initialText: '₹9,999/month',
          monthlyText: 'Monthly',
          pdfText: 'Personal Branding Growth - Rs. 9,999/month',
        },
        {
          id: 'pb-premium',
          name: 'Premium Personal Branding',
          initialAmount: 0,
          monthlyAmount: 14999,
          initialText: '₹14,999/month',
          monthlyText: 'Monthly',
          pdfText: 'Premium Personal Branding - Rs. 14,999/month',
        },
      ],
    },
  },
  {
    id: 'hosting-domain-email',
    number: '10',
    name: 'Web Hosting, Domain & Business Email Solutions',
    category: 'Online · Essentials',
    icon: SERVICE_ICONS.hosting,
    description:
      'The foundation to own your online presence — putting your domain, reliable hosting and professional business email directly in your hands.',
    deliverables: [
      'Domain guidance and setup under your brand',
      'Hosting support matched to your website or software needs',
      'Professional business email configuration and launch support',
    ],
    pricing: {
      type: 'options',
      selectHint: 'Choose one or more hosting, domain & email solutions',
      defaultSelectedOptionIds: ['domain-hosting-bundle'],
      options: [
        {
          id: 'domain-registration',
          name: 'Domain Registration',
          cadence: 'yearly',
          label: 'Yearly',
          isOnwards: true,
          minAmount: 999,
          maxAmount: 999,
          displayText: '₹999/year onwards',
          pdfText: 'Rs. 999/year onwards',
        },
        {
          id: 'web-hosting',
          name: 'Web Hosting',
          cadence: 'yearly',
          label: 'Yearly',
          isOnwards: true,
          minAmount: 2499,
          maxAmount: 2499,
          displayText: '₹2,499/year onwards',
          pdfText: 'Rs. 2,499/year onwards',
        },
        {
          id: 'business-email-setup',
          name: 'Business Email Setup',
          cadence: 'one_time',
          label: 'One-time',
          minAmount: 799,
          maxAmount: 799,
          displayText: '₹799',
          pdfText: 'Rs. 799',
        },
        {
          id: 'domain-hosting-bundle',
          name: 'Domain + Hosting Bundle',
          cadence: 'yearly',
          label: 'Yearly',
          isOnwards: true,
          minAmount: 3499,
          maxAmount: 3499,
          displayText: '₹3,499/year onwards',
          pdfText: 'Rs. 3,499/year onwards',
        },
        {
          id: 'complete-digital-setup',
          name: 'Complete Digital Setup',
          cadence: 'yearly',
          label: 'Yearly',
          isOnwards: true,
          minAmount: 4999,
          maxAmount: 4999,
          displayText: '₹4,999/year onwards',
          pdfText: 'Rs. 4,999/year onwards',
        },
        {
          id: 'website-maintenance',
          name: 'Website Maintenance',
          cadence: 'monthly',
          label: 'Monthly',
          isOnwards: true,
          minAmount: 999,
          maxAmount: 999,
          displayText: '₹999/month onwards',
          pdfText: 'Rs. 999/month onwards',
        },
      ],
      note: 'Email subscription charges depend on the selected provider and number of mailboxes.',
    },
  },
  {
    id: 'whatsapp-automation',
    number: '11',
    name: 'WhatsApp Automation',
    category: 'Online · Essentials',
    icon: SERVICE_ICONS.whatsapp,
    description:
      'Automated WhatsApp messaging flows to respond to customer enquiries promptly, share updates, and streamline everyday communication.',
    deliverables: [
      'Workflow planning around your customer enquiry and follow-up flow',
      'Automated replies, greeting messages and lead capture setup',
      'Integration and testing aligned to your business requirements',
    ],
    pricing: {
      type: 'range',
      cadence: 'one_time',
      billingLabel: 'One-time',
      minAmount: 5000,
      maxAmount: 12000,
      unitText: 'depending on complexity',
      displayText: '₹5,000–₹12,000',
      pdfText: 'Rs. 5,000 - Rs. 12,000 (depending on complexity)',
      scopeNote: 'Final scope and integrations confirmed before setup.',
    },
  },
];
