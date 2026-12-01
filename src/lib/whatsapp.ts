import { siteConfig } from '../config/site.config'

export type WhatsAppTemplate = keyof typeof siteConfig.whatsappTemplates

export interface WhatsAppVars {
  treatment?: string
  doctor?: string
  branch?: string
}

/** Fill a template's {placeholders}. Unknown placeholders fall back to sensible text. */
export function fillTemplate(template: WhatsAppTemplate, vars: WhatsAppVars = {}) {
  const text = siteConfig.whatsappTemplates[template]
  const values: Record<string, string> = {
    clinic: siteConfig.brand.fullName,
    treatment: vars.treatment ?? 'a treatment',
    doctor: vars.doctor ?? 'a dentist',
    branch: vars.branch ?? '',
  }
  return text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')
}

/** Build a https://wa.me link. `message` overrides the template when given. */
export function whatsappLink(opts: {
  template?: WhatsAppTemplate
  vars?: WhatsAppVars
  message?: string
  number?: string
} = {}) {
  const number = (opts.number ?? siteConfig.contact.whatsapp).replace(/\D/g, '')
  const text = opts.message ?? fillTemplate(opts.template ?? 'general', opts.vars)
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
