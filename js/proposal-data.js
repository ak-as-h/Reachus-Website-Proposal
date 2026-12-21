/**
 * Reach Us Solutions — Website Development Proposal
 * Single source of truth derived verbatim from Reach_Us_Solutions_Website_Development_Proposal.pdf (7 pages).
 * Do not modify meaning, invent services, or add unapproved pricing/guarantees.
 */

export const PROPOSAL_META = {
  brandName: 'Reach Us Solutions',
  parentBrand: 'Reach Us Business Hub',
  division: 'REACH US SOLUTIONS · DIGITAL GROWTH DIVISION',
  documentTitle: 'Website Development Proposal',
  pdfPath: 'assets/Reach_Us_Solutions_Website_Development_Proposal.pdf',
  pdfFilename: 'Reach_Us_Solutions_Website_Development_Proposal.pdf',
  tagline: 'Technology. Creativity. Strategy.',
  coverFooter: 'Complete Digital Solutions for Modern Businesses',
  websiteDisplay: 'www.reachusbusinesshub.com',
  websiteUrl: 'https://www.reachusbusinesshub.com',
  email: 'info@reachusbusinesshub.com',
  phoneDisplay: '+91 85901 79756',
  phoneHref: 'tel:+918590179756',
  addressLine1: 'Reach Us Business Hub',
  addressLine2: 'KJ Square, Near Karamana Bridge, Thiruvananthapuram 695 040',
};

export const HERO_CONTENT = {
  eyebrow: PROPOSAL_META.division,
  titleParts: {
    line1: 'Website',
    line2: 'Development',
    line3: 'Proposal',
  },
  description:
    "Establish, strengthen and grow your business's online presence, with a team that handles strategy, technology and creative under one roof.",
  footerTagline: PROPOSAL_META.coverFooter,
  website: PROPOSAL_META.websiteDisplay,
};

export const INTRO_CONTENT = {
  label: '01 · INTRODUCTION',
  headingLead: 'Your business,',
  headingAccent: 'ready to be found online.',
  paragraph1:
    'Reach Us Solutions is the Digital Growth Division of Reach Us Business Hub. We help businesses establish, strengthen and grow their digital presence through strategy, technology and creative execution.',
  highlight:
    'From startups to established enterprises, our team delivers solutions built around measurable business goals.',
  paragraph2:
    'Whether you are starting without a website or want to improve the one you have, we begin by understanding your business and what you want your online presence to do for it.',
  pillars: [
    {
      number: '01',
      title: 'Technology',
      description: 'Websites, software and hosting built to support the way you work.',
    },
    {
      number: '02',
      title: 'Creativity',
      description: 'Branding, design and content that present your business with care.',
    },
    {
      number: '03',
      title: 'Strategy',
      description: 'Search and digital marketing to help the right people find you.',
    },
    {
      number: '04',
      title: 'One team',
      description: 'End-to-end digital solutions under one roof, from one in-house team.',
    },
  ],
};

export const WHY_WEBSITE_CONTENT = {
  label: '02 · WHY A WEBSITE MATTERS',
  headingLead: 'Your website is your',
  headingAccent: 'always-open front door.',
  points: [
    {
      number: '01',
      title: 'Be easy to find',
      description:
        'Customers, partners and suppliers often search online before they get in touch. A website gives them a place to find you.',
    },
    {
      number: '02',
      title: 'Build credibility',
      description:
        'A clear, professional website helps a new business look established and gives people confidence to enquire.',
    },
    {
      number: '03',
      title: 'Share what you offer',
      description:
        'Present your products, services and contact details in one place that is available whenever people look.',
    },
    {
      number: '04',
      title: 'Own your presence',
      description:
        'Your own domain and business email put your brand in your hands, and give your marketing a home to point to.',
    },
    {
      number: '05',
      title: 'Grow at your pace',
      description:
        'Start with the essentials and add online selling, software or marketing as your business develops.',
    },
  ],
  disclaimer:
    'Results depend on the business, market and goals. We discuss what is realistic for you once we understand your requirements.',
};

/**
 * Note: Individual service descriptions are intentionally NOT included,
 * matching the exact source PDF and proposal requirements.
 */
export const SERVICES_CONTENT = {
  label: '03 · OUR SERVICES',
  headingLead: 'Everything your business needs',
  headingAccent: 'to grow online.',
  categories: [
    {
      id: 'build',
      tag: 'BUILD · YOUR FOUNDATION',
      theme: 'dark',
      items: [
        { number: '01', name: 'Website Design & Development', featured: true, enquiryValue: 'New Website Development' },
        { number: '02', name: 'Custom Software Development', featured: false, enquiryValue: 'Custom Software Development' },
        { number: '03', name: 'E-Commerce Solutions', featured: false, enquiryValue: 'E-Commerce Website' },
      ],
    },
    {
      id: 'growth',
      tag: 'GET FOUND · AND GROW',
      theme: 'ledger',
      items: [
        { number: '04', name: 'Search Engine Optimization (SEO)', featured: false, enquiryValue: 'SEO' },
        { number: '05', name: 'Social Media Marketing', featured: false, enquiryValue: 'Social Media Marketing' },
        { number: '06', name: 'Performance Marketing (Google & Meta Ads)', featured: true, enquiryValue: 'Google & Meta Ads' },
      ],
    },
    {
      id: 'brand',
      tag: 'BRAND · AND CONTENT',
      theme: 'cream',
      items: [
        { number: '07', name: 'Branding & Creative Design', featured: false, enquiryValue: 'Branding & Creative Design' },
        { number: '08', name: 'Content Creation & Video Marketing', featured: false, enquiryValue: 'Content Creation & Video Marketing' },
        { number: '09', name: 'Personal Branding Strategy', featured: true, enquiryValue: 'Personal Branding' },
      ],
    },
    {
      id: 'essentials',
      tag: 'ONLINE · ESSENTIALS',
      theme: 'outlined',
      items: [
        { number: '10', name: 'Web Hosting, Domain & Business Email Solutions', featured: true, enquiryValue: 'Domain, Hosting & Business Email' },
      ],
    },
  ],
};

export const APPROACH_CONTENT = {
  label: '04 · OUR APPROACH',
  headingLead: 'A clear path from',
  headingAccent: 'idea to launch.',
  steps: [
    {
      number: '01',
      title: 'Discover',
      description:
        'We learn about your business, audience and what you want your website to achieve.',
    },
    {
      number: '02',
      title: 'Plan the scope',
      description:
        'We agree the pages, features and content needed, and share a suitable scope and quotation.',
    },
    {
      number: '03',
      title: 'Design',
      description:
        'We shape the look and structure of the website so it reflects your brand.',
    },
    {
      number: '04',
      title: 'Develop',
      description:
        'Our in-house team builds the website, and any connected features you have chosen.',
    },
    {
      number: '05',
      title: 'Review',
      description:
        'You review the work with us and we refine it together before going live.',
    },
    {
      number: '06',
      title: 'Launch',
      description:
        'We help take the website live, with domain, hosting and business email if you need them.',
    },
  ],
  noteLead: 'Timelines and pricing are tailored.',
  noteBody:
    'We confirm them in writing after we understand your requirements. Nothing is fixed until you have seen the scope.',
};

export const WHY_US_CONTENT = {
  label: '05 · WHY REACH US SOLUTIONS',
  headingLead: 'Why businesses',
  headingAccent: 'choose us.',
  panelLabel: 'OUR STRENGTHS',
  strengths: [
    { number: '01', label: '10+ years of industry experience' },
    { number: '02', label: 'End-to-end digital solutions under one roof' },
    { number: '03', label: 'Experienced in-house team' },
    { number: '04', label: 'Scalable solutions for growing businesses' },
  ],
};

export const NEXT_STEPS_CONTENT = {
  label: '06 · NEXT STEPS',
  steps: [
    {
      number: '01',
      title: 'Tell us about your business.',
      description:
        'Share your requirements: a new website, a redesign, online selling or anything else.',
    },
    {
      number: '02',
      title: 'Receive a suitable scope & quotation.',
      description: 'We prepare it around what you actually need.',
    },
    {
      number: '03',
      title: 'Decide at your own pace.',
      description: 'Review it, ask questions and let us know how you would like to proceed.',
    },
  ],
  note:
    'Pricing is not included in this document. The scope and quotation are discussed after we understand your requirements.',
};

export const CONTACT_CONTENT = {
  label: '07 · CONTACT',
  headingLead: "Let's build something",
  headingAccent: 'great together.',
  formSubtitle:
    'Tell us a little about your business and what you are looking for. Our team will understand your requirements and discuss a suitable solution.',
  pdfContactLine:
    'Talk to our team about your website. We are happy to answer questions and discuss what would suit your business.',
  serviceOptions: [
    'New Website Development',
    'Existing Website Redesign',
    'E-Commerce Website',
    'Custom Software Development',
    'SEO',
    'Social Media Marketing',
    'Google & Meta Ads',
    'Branding & Creative Design',
    'Content Creation & Video Marketing',
    'Personal Branding',
    'Domain, Hosting & Business Email',
    'Multiple Services',
    'Other',
  ],
  budgetOptions: [
    'Not yet decided',
    'Under ₹25,000',
    '₹25,000 – ₹50,000',
    '₹50,000 – ₹1,00,000',
    '₹1,00,000 – ₹3,00,000',
    'Above ₹3,00,000',
  ],
  timelineOptions: [
    'Immediately',
    'Within 1 month',
    'Within 2–3 months',
    'Within 6 months',
    'Just exploring options',
  ],
};
