/* =====================================================================
 *  SITE CONFIG — the single source of truth for branding & copy.
 *
 *  To rebrand for a new clinic, edit this file and the files in
 *  `src/data/`. Components never contain hard-coded clinic text.
 *
 *  ⚠ DEMO CONTENT: "DENTARA Dental Studio", its doctors, numbers,
 *  addresses, registration numbers, stats and testimonials are
 *  FICTIONAL sample content for a pitch demo. Replace everything
 *  before using this site for a real clinic.
 *
 *  Demo phone / WhatsApp numbers deliberately use an invalid Indian
 *  prefix (+91 555…) so that nobody's real phone is messaged during
 *  a demo. Replace them with the clinic's real numbers.
 * ===================================================================== */

import type { FeatureKey, FontPairing, IconName, NavLinkItem } from './types'

export const siteConfig = {
  /* ------------------------------------------------------------------ */
  /*  BRAND                                                              */
  /* ------------------------------------------------------------------ */
  brand: {
    name: 'DENTARA',
    fullName: 'DENTARA Dental Studio',
    descriptor: 'Dental Studio',
    tagline: 'Calm, careful dentistry in Mumbai',
    /** Text logo is rendered from `name` + `descriptor`. Set a path to use an image logo instead. */
    logo: '' as string,
    favicon: '/favicon.svg',
    foundedYear: 2011,
    url: 'https://dentara-clinic-demo.vercel.app',
    ogImage: '/images/hero/og-image.jpg',
  },

  /* ------------------------------------------------------------------ */
  /*  THEME — colours become CSS variables; fonts are self-hosted        */
  /* ------------------------------------------------------------------ */
  theme: {
    /* Clinical palette (default). The original warm "Porcelain / Sage /
     * Clay" palette is kept below in `altPalettes.warm` — copy it here to use it. */
    colors: {
      background: '#FFFFFF', // Clean white
      surface: '#F2F7F9', // Cool tinted panels & cards
      ink: '#0F2A3A', // Deep navy (text)
      muted: '#4A6170', // Secondary text (AA on white)
      line: '#DCE7EC', // Hairlines & borders
      field: '#B5C6CF', // Form field borders
      primary: '#0E7C86', // Dental teal
      primaryDark: '#0A5F67',
      mint: '#DDF1F2', // Soft aqua tint (sections, chips)
      accent: '#1668B3', // Fresh clinical blue (CTAs)
      accentDark: '#0F5596',
      onPrimary: '#FFFFFF',
      footer: '#0B2533', // Footer / dark panels
    },
    altPalettes: {
      warm: {
        background: '#F4F1EC', surface: '#FBFAF7', ink: '#1D2528', muted: '#55605F', line: '#DCD6CC',
        field: '#B9B2A6', primary: '#2F5D57', primaryDark: '#244943', mint: '#CFE3DC', accent: '#A9654A',
        accentDark: '#8F5139', onPrimary: '#F4F1EC', footer: '#1D2528',
      },
    },
    /**
     * 'jakarta-inter'      — Plus Jakarta Sans + Inter (default, clean clinical)
     * 'instrument-manrope' — Instrument Serif + Manrope (editorial)
     * 'fraunces-inter'     — Fraunces + Inter
     * 'dmserif-dmsans'     — DM Serif Display + DM Sans
     */
    fontPairing: 'jakarta-inter' as FontPairing,
  },

  /* ------------------------------------------------------------------ */
  /*  FEATURE TOGGLES — off = page, nav link and homepage section hidden */
  /* ------------------------------------------------------------------ */
  features: {
    showPrices: true,
    showBranches: true,
    showInsurance: true,
    showTestimonials: true,
    showPatientEducation: true,
    showKidsDentistry: true,
    showEmergencyBanner: true,
    /** Desktop floating WhatsApp button */
    showFloatingWhatsApp: true,
    /** Smooth scrolling via Lenis (always disabled for reduced-motion users) */
    smoothScroll: true,
  } as Record<FeatureKey, boolean>,

  /* ------------------------------------------------------------------ */
  /*  CONTACT                                                            */
  /* ------------------------------------------------------------------ */
  contact: {
    phone: '+91 55500 01234', // DEMO — replace
    phoneHref: '+915550001234', // DEMO — digits used in tel: links
    whatsapp: '915550001234', // DEMO — country code + number, digits only
    emergencyPhone: '+91 55500 09876', // DEMO — replace
    emergencyPhoneHref: '+915550009876',
    email: 'hello@dentara.example', // DEMO — replace
    currency: '₹',
    currencyCode: 'INR',
    locale: 'en-IN',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' as IconName },
      { label: 'Facebook', href: 'https://facebook.com/', icon: 'facebook' as IconName },
      { label: 'YouTube', href: 'https://youtube.com/', icon: 'youtube' as IconName },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  WHATSAPP TEMPLATES                                                 */
  /*  Placeholders: {clinic} {treatment} {doctor} {branch}               */
  /* ------------------------------------------------------------------ */
  whatsappTemplates: {
    general: 'Hello {clinic}, I have a question about your dental services.',
    appointment: 'Hello {clinic}, I would like to request an appointment. Please let me know the available slots.',
    treatment: 'Hello {clinic}, I would like to know more about {treatment} and request a consultation.',
    doctor: 'Hello {clinic}, I would like to request an appointment with {doctor}. Please share available slots.',
    price: 'Hello {clinic}, could you share an estimate for {treatment}? I understand the final cost depends on examination.',
    insurance: 'Hello {clinic}, I have a question about dental insurance / cashless treatment. My insurer/TPA is: ',
    emergency: 'Hello {clinic}, I have a dental emergency (pain / swelling / broken tooth). Please advise as soon as possible.',
    branch: 'Hello {clinic}, I would like to request an appointment at your {branch} clinic.',
  },

  /* ------------------------------------------------------------------ */
  /*  NAVIGATION                                                         */
  /*  `feature` links a nav item to a toggle (hidden when it is off).    */
  /* ------------------------------------------------------------------ */
  nav: {
    primary: [
      { label: 'Home', to: '/' },
      { label: 'Treatments', to: '/treatments' },
      { label: 'Doctors', to: '/doctors' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ] as NavLinkItem[],
    more: [
      { label: 'Technology', to: '/technology' },
      { label: 'Pricing', to: '/pricing', feature: 'showPrices' },
      { label: 'Insurance', to: '/insurance', feature: 'showInsurance' },
      { label: 'Testimonials', to: '/testimonials', feature: 'showTestimonials' },
      { label: 'Patient Education', to: '/education', feature: 'showPatientEducation' },
      { label: 'Branches', to: '/branches', feature: 'showBranches' },
    ] as NavLinkItem[],
  },

  /* ------------------------------------------------------------------ */
  /*  SEO                                                                */
  /* ------------------------------------------------------------------ */
  seo: {
    titleTemplate: '%s · DENTARA Dental Studio',
    defaultTitle: 'DENTARA Dental Studio — Calm, careful dentistry in Mumbai',
    description:
      'A modern dental studio in Khar West and Powai, Mumbai. General, cosmetic and specialist dental care from qualified dentists, with clear explanations and indicative pricing.',
    keywords: 'dentist in Khar, dental clinic Mumbai, root canal Mumbai, dental implants Mumbai, aligners Mumbai',
    /** Schema.org priceRange for the Dentist JSON-LD */
    priceRange: '₹₹',
  },

  /* ------------------------------------------------------------------ */
  /*  EMERGENCY                                                          */
  /* ------------------------------------------------------------------ */
  emergency: {
    banner: 'Tooth pain, swelling or a broken tooth?',
    bannerCta: 'Call our emergency line',
    title: 'Dental emergency?',
    text: 'For severe tooth pain, facial swelling, a knocked-out or broken tooth, call us directly. If you have difficulty breathing or swallowing, go to the nearest hospital emergency department.',
  },

  /* ------------------------------------------------------------------ */
  /*  HOME PAGE                                                          */
  /* ------------------------------------------------------------------ */
  hero: {
    eyebrow: 'Dental Studio · Khar West & Powai, Mumbai',
    titleLead: 'Unhurried dentistry,',
    titleEmphasis: 'explained clearly.',
    text: 'Qualified dentists, modern equipment and strict sterilisation — in a calm studio where every step is explained before it begins.',
    image: '/images/hero/hero-clinic.webp',
    imageAlt: 'A bright, uncluttered dental treatment room with a modern dental chair',
    secondaryImage: '/images/hero/hero-detail.webp',
    secondaryImageAlt: 'A dental mirror and explorer instrument on a white surface',
    note: 'Most appointments start with a consultation. No treatment begins without your consent.',
  },

  stats: [
    { value: 14, suffix: '+', label: 'Years of practice' },
    { value: 18000, suffix: '+', label: 'Patient visits', format: 'compact' },
    { value: 4, suffix: '', label: 'Qualified dentists' },
    { value: 12, suffix: '', label: 'Treatments offered' },
  ] as { value: number; suffix: string; label: string; format?: 'compact' }[],
  statsNote: 'Sample figures for demo purposes.',

  whyChooseUs: [
    {
      icon: 'award' as IconName,
      title: 'Experienced specialists',
      text: 'General dentists and MDS specialists in endodontics, orthodontics and implantology work as one team.',
    },
    {
      icon: 'scan' as IconName,
      title: 'Modern equipment',
      text: 'Digital RVG X-rays, intraoral scanning and rotary endodontics for more precise, comfortable care.',
    },
    {
      icon: 'shield' as IconName,
      title: 'Sterilisation protocols',
      text: 'Class B autoclave cycles, sealed instrument pouches and single-use disposables for every patient.',
    },
    {
      icon: 'file' as IconName,
      title: 'Transparent pricing',
      text: 'You receive a written treatment plan and estimate before any treatment starts. No surprises.',
    },
    {
      icon: 'heart' as IconName,
      title: 'Pain-managed care',
      text: 'Effective local anaesthesia, gentle technique and breaks whenever you need them.',
    },
  ],

  finalCta: {
    title: 'Ready when you are.',
    text: 'Send us a message on WhatsApp or call the front desk. We will suggest a convenient slot and confirm it with you.',
  },

  /* ------------------------------------------------------------------ */
  /*  PAGE HEADERS & SECTION COPY                                        */
  /* ------------------------------------------------------------------ */
  pages: {
    home: {
      treatments: { eyebrow: 'Treatments', title: 'Care for every stage of your smile', text: 'From routine check-ups to implants and aligners — each treatment page explains what to expect, step by step.' },
      why: { eyebrow: 'Why patients choose us', title: 'Careful, considered, clearly explained' },
      doctors: { eyebrow: 'Our dentists', title: 'Meet the team', text: 'Qualified, registered dentists who take the time to explain.' },
      technology: { eyebrow: 'Technology', title: 'Equipment that makes care gentler', text: 'Better diagnosis, fewer surprises, shorter chair time.' },
      visit: { eyebrow: 'Visit us', title: 'Hours & location' },
      testimonials: { eyebrow: 'Patient words', title: 'In their words' },
      faq: { eyebrow: 'Questions', title: 'Frequently asked' },
      education: { eyebrow: 'Patient education', title: 'Good to know' },
    },
    treatments: {
      eyebrow: 'Treatments',
      title: 'Treatments',
      text: 'Each treatment is explained in plain language: who it is for, how it is done, how long it takes and how to care for yourself afterwards.',
    },
    doctors: {
      eyebrow: 'Our dentists',
      title: 'The people behind your care',
      text: 'Every dentist at the studio is registered with the State Dental Council. Registration numbers are listed on each profile.',
    },
    about: {
      eyebrow: 'About the studio',
      title: 'A calmer kind of dental clinic',
      text: 'We built DENTARA around a simple idea: people look after their teeth better when they are not afraid of the dentist.',
    },
    technology: {
      eyebrow: 'Technology',
      title: 'Modern equipment, explained simply',
      text: 'Equipment is only as good as the dentist using it — but the right tools make diagnosis clearer and treatment more comfortable.',
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Indicative pricing',
      text: 'Starting prices help you plan. Your final estimate is given in writing after examination and X-rays, before any treatment begins.',
    },
    insurance: {
      eyebrow: 'Insurance',
      title: 'Insurance & cashless treatment',
      text: 'Dental cover varies a lot between policies. Our front desk will help you check eligibility and paperwork before treatment.',
    },
    testimonials: {
      eyebrow: 'Testimonials',
      title: 'What patients tell us',
      text: 'Shared with permission. Individual experiences vary and are not a guarantee of results.',
    },
    education: {
      eyebrow: 'Patient education',
      title: 'Understanding your teeth',
      text: 'Short, practical guides written by our dentists. General information only — not a substitute for an examination.',
    },
    branches: {
      eyebrow: 'Branches',
      title: 'Our clinics',
      text: 'Two studios in Mumbai, the same team and the same standards.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Book an appointment',
      text: 'Fill in the form and we will open WhatsApp with your request pre-written. Our front desk will reply to confirm a slot — your appointment is confirmed only after we reply.',
    },
    aboutSections: {
      valuesTitleLead: 'Four things we',
      valuesTitleEmphasis: 'will not compromise on',
      sterilisationTitle: 'What happens between every appointment',
      comfortTitle: 'Designed to feel calm',
      tourTitle: 'Inside the studio',
    },
    insuranceSections: {
      cta: 'Ask about your policy',
      partnersEyebrow: 'Accepted partners',
      partnersTitle: 'Insurers & TPAs',
      cashlessEyebrow: 'Cashless',
      cashlessTitle: 'How cashless treatment works',
      reimbursementEyebrow: 'Reimbursement',
      reimbursementTitle: 'How reimbursement works',
      documentsEyebrow: 'Checklist',
      documentsTitle: 'Documents to keep ready',
    },
    pricingSections: {
      paymentTitle: 'Payment methods',
      emiTitle: 'EMI options',
      cta: 'Ask for a personalised estimate',
      ctaTreatment: 'my treatment',
    },
    contactSections: {
      directTitle: 'Reach us directly',
      faqCta: 'Ask us anything',
      sentWhatsApp: 'WhatsApp has opened with your request pre-filled. Please press send in WhatsApp.',
      sentEmail: 'Your email app has opened with your request pre-filled. Please press send.',
    },
    notFound: {
      title: 'This page could not be found',
      text: 'The link may be outdated. Try one of these instead.',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  UI LABELS (buttons, small headings)                                */
  /* ------------------------------------------------------------------ */
  labels: {
    book: 'Book Appointment',
    bookShort: 'Book',
    callNow: 'Call Now',
    call: 'Call',
    whatsapp: 'WhatsApp',
    bookOnWhatsApp: 'Book on WhatsApp',
    learnMore: 'Learn more',
    viewAll: 'View all',
    viewAllTreatments: 'All treatments',
    meetAllDoctors: 'Meet all dentists',
    allTechnology: 'All technology',
    allTestimonials: 'Read more patient stories',
    allArticles: 'All articles',
    bookThisTreatment: 'Book this treatment',
    askPrice: 'Ask for an estimate',
    bookWith: 'Book with',
    readBio: 'Read full profile',
    hideBio: 'Hide profile',
    getDirections: 'Get directions',
    from: 'From',
    duration: 'Duration',
    visits: 'Visits',
    more: 'More',
    menu: 'Menu',
    closeMenu: 'Close menu',
    openMenu: 'Open menu',
    all: 'All',
    emergency: 'Emergency',
    hours: 'Clinic hours',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    languages: 'Languages',
    experience: 'Experience',
    years: 'years',
    registration: 'Reg. no.',
    sampleRegNote: 'sample',
    overview: 'Overview',
    whoItsFor: 'Who it is for',
    procedure: 'How it is done',
    isItPainful: 'Is it painful?',
    aftercare: 'Aftercare',
    pricing: 'Pricing',
    relatedTreatments: 'Related treatments',
    treatmentFaqs: 'Questions about this treatment',
    readArticle: 'Read article',
    minRead: 'min read',
    backToArticles: 'All articles',
    backToTreatments: 'All treatments',
    mainClinic: 'Main clinic',
    skipToContent: 'Skip to content',
    loadMap: 'Load map',
    mapTitle: 'Map showing clinic location',
    galleryPrev: 'Previous image',
    galleryNext: 'Next image',
    galleryClose: 'Close gallery',
    alsoIn: 'Also in',
    seeAllBranches: 'See all branches',
    footerClinic: 'Clinic',
    footerContact: 'Contact',
    updated: 'Updated',
    quickContact: 'Quick contact',
    atAGlance: 'Clinic at a glance',
    filterTreatments: 'Filter treatments by category',
    treatmentsShown: 'treatments shown',
    opensWhatsApp: '(opens WhatsApp)',
    notFoundTitle: 'Page not found',
  },

  /* ------------------------------------------------------------------ */
  /*  APPOINTMENT FORM                                                   */
  /* ------------------------------------------------------------------ */
  form: {
    title: 'Appointment request',
    name: 'Your name',
    phone: 'Mobile number',
    treatment: 'Treatment',
    treatmentPlaceholder: 'Not sure / general check-up',
    doctor: 'Preferred dentist',
    doctorPlaceholder: 'No preference',
    branch: 'Clinic',
    date: 'Preferred date',
    slot: 'Preferred time',
    slots: ['Morning (10am – 1pm)', 'Afternoon (1pm – 5pm)', 'Evening (5pm – 8:30pm)'],
    notes: 'Anything we should know? (optional)',
    notesPlaceholder: 'e.g. pain in lower left tooth since 3 days, prefer weekends',
    sendWhatsApp: 'Send request on WhatsApp',
    sendEmail: 'Send by email instead',
    privacy:
      'We do not store anything you type here. Submitting opens WhatsApp (or your email app) with your message pre-filled — you can review it before sending.',
    pending:
      'Your appointment is not confirmed until our front desk replies with a confirmed slot.',
    errors: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid 10-digit mobile number.',
    },
    messageHeading: 'Appointment request',
    messageLabels: {
      name: 'Name',
      phone: 'Phone',
      treatment: 'Treatment',
      doctor: 'Dentist',
      branch: 'Clinic',
      date: 'Preferred date',
      slot: 'Preferred time',
      notes: 'Notes',
    },
  },

  /* ------------------------------------------------------------------ */
  /*  DISCLAIMERS & FOOTER                                               */
  /* ------------------------------------------------------------------ */
  disclaimers: {
    medical:
      'The information on this website is general and educational. It is not a diagnosis or a substitute for a clinical examination. Please consult a dentist for advice about your own situation.',
    pricing:
      'Prices are indicative starting prices in Indian Rupees and may change. The final cost depends on clinical examination, X-rays, materials chosen and the complexity of your case. You will receive a written estimate before treatment begins.',
    results: 'Treatment outcomes vary from person to person. No specific result is guaranteed.',
    demo: 'Demo website. Clinic, dentists, registration numbers, figures and testimonials are fictional sample content.',
  },

  footer: {
    blurb: 'A calm, modern dental studio in Mumbai. General, cosmetic and specialist dentistry — explained clearly, delivered carefully.',
    copyright: '© {year} DENTARA Dental Studio. All rights reserved.',
  },
}

export type SiteConfig = typeof siteConfig
export type { FeatureKey }
