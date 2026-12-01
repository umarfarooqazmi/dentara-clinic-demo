import { siteConfig, type FeatureKey } from '../config/site.config'
import { treatments } from '../data/treatments'
import { branches } from '../data/branches'
import { doctors } from '../data/doctors'

export const isOn = (key: FeatureKey) => Boolean(siteConfig.features[key])

/** Treatments respecting the `showKidsDentistry` toggle */
export const visibleTreatments = () =>
  treatments.filter((t) => isOn('showKidsDentistry') || (!t.kids && t.category !== 'kids'))

export const findTreatment = (slug?: string) => visibleTreatments().find((t) => t.slug === slug)

export const mainBranch = () => branches.find((b) => b.isMain) ?? branches[0]

/** Branches respecting `showBranches` (off = single main clinic) */
export const visibleBranches = () => (isOn('showBranches') ? branches : [mainBranch()])

export const findDoctor = (id?: string) => doctors.find((d) => d.id === id)

export const formatPrice = (value: number) =>
  `${siteConfig.contact.currency}${value.toLocaleString(siteConfig.contact.locale)}`

export const pageTitle = (title?: string) =>
  title ? siteConfig.seo.titleTemplate.replace('%s', title) : siteConfig.seo.defaultTitle

export const telHref = (num: string = siteConfig.contact.phoneHref) => `tel:${num.replace(/[^\d+]/g, '')}`

export const mailHref = (subject?: string, body?: string) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const qs = params.toString().replace(/\+/g, '%20')
  return `mailto:${siteConfig.contact.email}${qs ? `?${qs}` : ''}`
}

export const year = () => new Date().getFullYear()
