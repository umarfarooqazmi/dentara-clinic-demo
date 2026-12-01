import { useState, type ReactNode } from 'react'
import { siteConfig } from '../config/site.config'
import { Reveal } from './motion'
import { Icon } from './Icon'

/* --------------------------------------------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
  action,
  as: H = 'h2',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  text?: string
  align?: 'left' | 'center'
  action?: ReactNode
  as?: 'h1' | 'h2'
  className?: string
}) {
  const center = align === 'center'
  return (
    <Reveal
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${center ? 'items-center text-center md:flex-col md:items-center' : ''} ${className}`}
    >
      <div className={center ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="t-eyebrow mb-4">{eyebrow}</p>}
        <H className={H === 'h1' ? 't-h1' : 't-h2'}>{title}</H>
        {text && <p className="t-lead mt-5">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}

/* --------------------------------------------------------------- */
/** Image with fixed aspect-ratio frame (no layout shift), lazy loading and a
 *  labelled placeholder if the file is missing. */
export function Img({
  src,
  alt,
  ratio = '4/3',
  className = '',
  imgClassName = '',
  eager,
  sizes,
  zoom,
}: {
  src: string
  alt: string
  ratio?: string
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
  zoom?: boolean
}) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`frame ${zoom ? 'zoom' : ''} ${className}`} style={{ aspectRatio: ratio }}>
      {failed ? (
        <div className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-muted">
          <span>
            Image placeholder
            <br />
            <code className="text-xs">{src}</code>
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : undefined}
          sizes={sizes}
          onError={() => setFailed(true)}
          className={`absolute inset-0 ${imgClassName}`}
        />
      )}
    </div>
  )
}

/* --------------------------------------------------------------- */
export function PageHeader({
  eyebrow,
  title,
  text,
  children,
  aside,
}: {
  eyebrow?: string
  title: ReactNode
  text?: string
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <header className="border-b hairline">
      <div className="container-x grid gap-10 pt-12 pb-14 md:pt-20 md:pb-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          {eyebrow && <p className="t-eyebrow mb-5">{eyebrow}</p>}
          <h1 className="t-h1">{title}</h1>
          {text && <p className="t-lead mt-6 max-w-2xl">{text}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
        {aside && <Reveal delay={0.1} className="lg:col-span-4 lg:self-end">{aside}</Reveal>}
      </div>
    </header>
  )
}

/* --------------------------------------------------------------- */
export function FAQAccordion({ items, idPrefix = 'faq' }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t hairline">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${idPrefix}-btn-${i}`
        const panelId = `${idPrefix}-panel-${i}`
        return (
          <div key={item.q} className="border-b hairline">
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left font-sans text-[1.075rem] font-semibold leading-snug md:text-lg"
              >
                <span className="group-hover:text-primary transition-colors">{item.q}</span>
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border hairline transition-transform duration-500 ${isOpen ? 'rotate-45 bg-primary text-on-primary border-primary' : ''}`}
                  aria-hidden="true"
                >
                  <Icon name="plus" size={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-3xl pb-7 pr-10 text-muted">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* --------------------------------------------------------------- */
export function Disclaimer({ text = siteConfig.disclaimers.medical, className = '' }: { text?: string; className?: string }) {
  return (
    <aside className={`flex gap-3 rounded-md border hairline bg-surface p-5 text-sm leading-relaxed text-muted ${className}`}>
      <Icon name="info" size={18} className="mt-0.5 shrink-0 text-primary" />
      <p>{text}</p>
    </aside>
  )
}

/* --------------------------------------------------------------- */
export function InitialsAvatar({ initials, size = 'md' }: { initials: string; size?: 'md' | 'lg' }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-mint font-display text-primary ${size === 'lg' ? 'size-16 text-2xl' : 'size-11 text-lg'}`}
    >
      {initials}
    </span>
  )
}

/* --------------------------------------------------------------- */
export function HoursList({ hours }: { hours: { days: string; time: string }[] }) {
  return (
    <dl className="divide-y divide-line">
      {hours.map((h) => (
        <div key={h.days} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
          <dt className="font-semibold">{h.days}</dt>
          <dd className="text-muted">{h.time}</dd>
        </div>
      ))}
    </dl>
  )
}
