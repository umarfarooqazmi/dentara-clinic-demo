/* ------------------------------------------------------------------
 * Shared content types. Everything the site renders is described here.
 * Edit the data in `site.config.ts` and `src/data/*` — not in components.
 * ------------------------------------------------------------------ */

export type FeatureKey =
  | 'showPrices'
  | 'showBranches'
  | 'showInsurance'
  | 'showTestimonials'
  | 'showPatientEducation'
  | 'showKidsDentistry'
  | 'showEmergencyBanner'
  | 'showFloatingWhatsApp'
  | 'smoothScroll'

export interface NavLinkItem {
  label: string
  to: string
  /** Hidden when this feature toggle is off */
  feature?: FeatureKey
}

export type FontPairing = 'jakarta-inter' | 'instrument-manrope' | 'fraunces-inter' | 'dmserif-dmsans'

export type TreatmentCategory =
  | 'general'
  | 'cosmetic'
  | 'orthodontics'
  | 'implants'
  | 'root-canal'
  | 'kids'
  | 'gum-care'
  | 'oral-surgery'

export interface FAQ {
  q: string
  a: string
}

export interface ProcedureStep {
  title: string
  description: string
}

export interface Treatment {
  slug: string
  name: string
  category: TreatmentCategory
  shortDescription: string
  fullDescription: string[]
  whoItsFor: string[]
  steps: ProcedureStep[]
  duration: string
  visits: string
  /** Honest, reassuring answer to "Is it painful?" */
  comfort: string
  aftercare: string[]
  /** Starting price in the configured currency. Omit to hide. */
  startingPrice?: number
  priceNote?: string
  faqs: FAQ[]
  image: string
  imageAlt: string
  featured?: boolean
  related?: string[]
  /** Treatment is hidden when the `showKidsDentistry` toggle is off */
  kids?: boolean
}

export interface Doctor {
  id: string
  name: string
  qualifications: string
  specialisation: string
  experienceYears: number
  registrationNumber: string
  languages: string[]
  bio: string[]
  focusAreas: string[]
  /** Optional photo path. If omitted an initials card is shown. */
  photo?: string
  initials: string
  branches: string[]
}

export interface Branch {
  id: string
  name: string
  addressLines: string[]
  city: string
  pincode: string
  landmark?: string
  hours: { days: string; time: string }[]
  phone: string
  whatsapp: string
  email?: string
  mapEmbedUrl: string
  directionsUrl: string
  isMain?: boolean
  parking?: string
  geo?: { lat: number; lng: number }
}

export interface TechItem {
  id: string
  name: string
  shortName?: string
  benefit: string
  details: string
  image?: string
  imageAlt?: string
  icon: IconName
}

export interface Testimonial {
  name: string
  initials: string
  treatment: string
  quote: string
  location?: string
}

export interface InsurancePartner {
  name: string
  type: 'Insurer' | 'TPA'
}

export interface Article {
  slug: string
  title: string
  excerpt: string
  readingMinutes: number
  category: string
  image: string
  imageAlt: string
  updated: string
  body: ArticleBlock[]
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'compare'; headers: [string, string, string]; rows: [string, string, string][] }

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
}

export type IconName =
  | 'tooth'
  | 'shield'
  | 'sparkle'
  | 'clock'
  | 'pin'
  | 'phone'
  | 'whatsapp'
  | 'mail'
  | 'calendar'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'plus'
  | 'minus'
  | 'close'
  | 'menu'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'user'
  | 'award'
  | 'heart'
  | 'scan'
  | 'xray'
  | 'microscope'
  | 'flask'
  | 'zap'
  | 'rotate'
  | 'leaf'
  | 'accessibility'
  | 'car'
  | 'sofa'
  | 'card'
  | 'file'
  | 'alert'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'linkedin'
  | 'globe'
  | 'book'
  | 'droplet'
  | 'info'
