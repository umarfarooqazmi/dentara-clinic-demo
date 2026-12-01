import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { whatsappLink, type WhatsAppTemplate, type WhatsAppVars } from '../lib/whatsapp'
import { telHref } from '../lib/site'
import { Icon } from './Icon'

type Variant = 'accent' | 'primary' | 'outline' | 'ghost-light'

const cls = (variant: Variant, size?: 'sm', extra?: string) =>
  ['btn', `btn-${variant}`, size === 'sm' ? 'btn-sm' : '', extra ?? ''].filter(Boolean).join(' ')

/* --------------------------------------------------------------- */
export function WhatsAppButton({
  template = 'appointment',
  vars,
  message,
  number,
  label = siteConfig.labels.whatsapp,
  variant = 'primary',
  size,
  className,
  ariaLabel,
}: {
  template?: WhatsAppTemplate
  vars?: WhatsAppVars
  message?: string
  number?: string
  label?: string
  variant?: Variant
  size?: 'sm'
  className?: string
  ariaLabel?: string
}) {
  return (
    <a
      href={whatsappLink({ template, vars, message, number })}
      target="_blank"
      rel="noopener noreferrer"
      className={cls(variant, size, className)}
      aria-label={ariaLabel ? `${ariaLabel} (opens WhatsApp)` : `${label} (opens WhatsApp)`}
    >
      <Icon name="whatsapp" size={18} />
      <span>{label}</span>
    </a>
  )
}

/* --------------------------------------------------------------- */
export function CallButton({
  number = siteConfig.contact.phoneHref,
  label = siteConfig.labels.callNow,
  variant = 'outline',
  size,
  className,
  showNumber,
  display,
}: {
  number?: string
  label?: string
  variant?: Variant
  size?: 'sm'
  className?: string
  showNumber?: boolean
  display?: string
}) {
  return (
    <a href={telHref(number)} className={cls(variant, size, className)}>
      <Icon name="phone" size={17} />
      <span>{showNumber ? display ?? number : label}</span>
    </a>
  )
}

/* --------------------------------------------------------------- */
/** Primary "Book Appointment" CTA. Goes to the contact form (pre-filled via query). */
export function BookAppointmentCTA({
  treatment,
  doctor,
  branch,
  label = siteConfig.labels.book,
  variant = 'accent',
  size,
  className,
  withIcon = true,
}: {
  treatment?: string
  doctor?: string
  branch?: string
  label?: string
  variant?: Variant
  size?: 'sm'
  className?: string
  withIcon?: boolean
}) {
  const params = new URLSearchParams()
  if (treatment) params.set('treatment', treatment)
  if (doctor) params.set('doctor', doctor)
  if (branch) params.set('branch', branch)
  const qs = params.toString()
  return (
    <Link to={`/contact${qs ? `?${qs}` : ''}#book`} className={cls(variant, size, className)}>
      {withIcon && <Icon name="calendar" size={17} />}
      <span>{label}</span>
    </Link>
  )
}
