import { useState } from 'react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import type { Article, Doctor, ProcedureStep, TechItem, Testimonial, Treatment } from '../config/types'
import { treatmentCategories } from '../data/treatments'
import { formatPrice, isOn } from '../lib/site'
import { WhatsAppButton } from './cta'
import { whatsappLink } from '../lib/whatsapp'
import { Icon } from './Icon'
import { Img, InitialsAvatar } from './ui'

const L = siteConfig.labels
const categoryLabel = (id: string) => treatmentCategories.find((c) => c.id === id)?.label ?? id

/* --------------------------------------------------------------- */
export function TreatmentCard({ t, index, compact }: { t: Treatment; index?: number; compact?: boolean }) {
  const showPrice = isOn('showPrices') && t.startingPrice
  return (
    <article className="zoom-on-hover group flex h-full flex-col">
      <Link to={`/treatments/${t.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <Img src={t.image} alt="" ratio="4/3" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <div className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-muted uppercase">
          {index !== undefined && <span className="text-primary">{String(index + 1).padStart(2, '0')}</span>}
          <span>{categoryLabel(t.category)}</span>
        </div>
        <h3 className="t-h3">
          <Link to={`/treatments/${t.slug}`} className="link-underline">
            {t.name}
          </Link>
        </h3>
        {!compact && <p className="mt-3 text-muted">{t.shortDescription}</p>}
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t hairline pt-4 text-sm">
          <div className="flex items-center gap-2">
            <Icon name="clock" size={16} className="text-primary" />
            <dt className="sr-only">{L.duration}</dt>
            <dd>{t.duration}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="calendar" size={16} className="text-primary" />
            <dt className="sr-only">{L.visits}</dt>
            <dd>{t.visits}</dd>
          </div>
          {showPrice && (
            <div className="flex items-center gap-2">
              <dt className="text-muted">{L.from}</dt>
              <dd className="font-semibold">{formatPrice(t.startingPrice!)}</dd>
            </div>
          )}
        </dl>
        {!compact && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
            <Link to={`/treatments/${t.slug}`} className="arrow-link" aria-label={`${L.learnMore}: ${t.name}`}>
              {L.learnMore} <Icon name="arrow-right" size={16} />
            </Link>
            <a
              href={whatsappLink({ template: 'treatment', vars: { treatment: t.name } })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink hover:text-primary"
              aria-label={`${L.bookOnWhatsApp}: ${t.name} (opens WhatsApp)`}
            >
              <Icon name="whatsapp" size={17} /> {L.bookOnWhatsApp}
            </a>
          </div>
        )}
      </div>
    </article>
  )
}

/* --------------------------------------------------------------- */
export function DoctorPortrait({ d }: { d: Doctor }) {
  if (d.photo) return <Img src={d.photo} alt={`Portrait of ${d.name}`} ratio="4/5" />
  return (
    <div
      className="frame relative flex flex-col justify-between overflow-hidden bg-primary p-6 text-on-primary"
      style={{ aspectRatio: '4/5' }}
      role="img"
      aria-label={`${d.name} — initials card`}
    >
      <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80">{d.experienceYears}+ {L.years} · {d.qualifications.includes('MDS') ? 'MDS' : 'BDS'}</span>
      <span className="font-display text-[7.5rem] leading-none tracking-tight select-none md:text-[8.5rem]" aria-hidden="true">
        {d.initials}
      </span>
      <svg aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 size-64 opacity-[0.12]" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" />
        <circle cx="100" cy="100" r="42" fill="none" stroke="currentColor" />
      </svg>
    </div>
  )
}

export function DoctorCard({ d, expandable = true }: { d: Doctor; expandable?: boolean }) {
  const [open, setOpen] = useState(false)
  const bioId = `bio-${d.id}`
  return (
    <article className="flex h-full flex-col">
      <DoctorPortrait d={d} />
      <div className="flex flex-1 flex-col pt-6">
        <h3 className="t-h3">{d.name}</h3>
        <p className="mt-1 font-semibold text-primary">{d.specialisation}</p>
        <p className="mt-1 text-sm text-muted">{d.qualifications}</p>
        <dl className="mt-5 grid gap-2 border-t hairline pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{L.experience}</dt>
            <dd className="font-semibold">
              {d.experienceYears} {L.years}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{L.registration}</dt>
            <dd className="text-right font-semibold">{d.registrationNumber}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{L.languages}</dt>
            <dd className="text-right">{d.languages.join(', ')}</dd>
          </div>
        </dl>
        {expandable && (
          <>
            <button
              type="button"
              className="arrow-link mt-3 self-start"
              aria-expanded={open}
              aria-controls={bioId}
              onClick={() => setOpen(!open)}
            >
              {open ? L.hideBio : L.readBio}
              <Icon name="chevron-down" size={16} className={`transition-transform duration-500 ${open ? 'rotate-180' : ''}`} />
            </button>
            <div
              id={bioId}
              className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden" inert={!open}>
                <div className="space-y-3 pt-2 pb-4 text-[0.98rem] text-muted">
                  {d.bio.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {d.focusAreas.map((f) => (
                      <li key={f} className="rounded-full border hairline px-3 py-1 text-sm text-ink">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
        <div className="mt-auto pt-4">
          <WhatsAppButton
            template="doctor"
            vars={{ doctor: d.name }}
            label={`${L.bookWith} ${d.name}`}
            variant="outline"
            size="sm"
            className="w-full"
          />
        </div>
      </div>
    </article>
  )
}

/* --------------------------------------------------------------- */
export function ProcedureTimeline({ steps }: { steps: ProcedureStep[] }) {
  return (
    <ol className="relative">
      {steps.map((s, i) => (
        <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-9 last:pb-0 md:grid-cols-[4rem_1fr]">
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-12 bottom-1 left-6 w-px bg-line md:left-8" />
          )}
          <span className="grid size-12 place-items-center rounded-full border border-primary/40 bg-bg font-display text-xl text-primary md:size-16 md:text-2xl">
            {i + 1}
          </span>
          <div className="pt-2.5 md:pt-4">
            <h3 className="font-sans text-lg font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-muted">{s.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/* --------------------------------------------------------------- */
export function PriceCard({ t }: { t: Treatment }) {
  if (!t.startingPrice) return null
  return (
    <article className="card flex h-full flex-col p-6 transition-colors duration-500 hover:border-primary/50 md:p-7">
      <p className="t-eyebrow">{categoryLabel(t.category)}</p>
      <h3 className="mt-3 font-sans text-xl font-semibold">
        <Link to={`/treatments/${t.slug}`} className="link-underline">
          {t.name}
        </Link>
      </h3>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-sm text-muted">{L.from}</span>
        <span className="font-display text-4xl tracking-tight">{formatPrice(t.startingPrice)}</span>
      </p>
      {t.priceNote && <p className="mt-1 text-sm text-muted">{t.priceNote}</p>}
      <div className="mt-auto pt-6">
        <WhatsAppButton template="price" vars={{ treatment: t.name }} label={L.askPrice} variant="outline" size="sm" className="w-full" />
      </div>
    </article>
  )
}

/* --------------------------------------------------------------- */
export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="card flex h-full flex-col p-7 md:p-8">
      <svg aria-hidden="true" width="34" height="26" viewBox="0 0 34 26" className="text-accent">
        <path fill="currentColor" d="M0 26V15.6C0 6.9 4.4 1.7 13.2 0l1.4 3.6C9.8 5 7.5 7.9 7.3 12.3H14V26H0Zm19.4 0V15.6C19.4 6.9 23.8 1.7 32.6 0L34 3.6c-4.8 1.4-7.1 4.3-7.3 8.7h6.7V26H19.4Z" />
      </svg>
      <blockquote className="mt-5 flex-1 font-display text-[1.45rem] leading-snug md:text-[1.6rem]">{t.quote}</blockquote>
      <figcaption className="mt-7 flex items-center gap-4 border-t hairline pt-5">
        <InitialsAvatar initials={t.initials} />
        <div className="text-sm">
          <p className="font-semibold">
            {t.name}
            {t.location && <span className="font-normal text-muted"> · {t.location}</span>}
          </p>
          <p className="text-muted">{t.treatment}</p>
        </div>
      </figcaption>
    </figure>
  )
}

/* --------------------------------------------------------------- */
export function TechCard({ item, withImage = true }: { item: TechItem; withImage?: boolean }) {
  return (
    <article className="zoom-on-hover flex h-full flex-col">
      {withImage && item.image && <Img src={item.image} alt={item.imageAlt ?? ''} ratio="3/2" />}
      <div className={`flex flex-1 flex-col ${withImage && item.image ? 'pt-5' : ''}`}>
        <span className="mb-4 grid size-11 place-items-center rounded-full bg-mint text-primary">
          <Icon name={item.icon} size={20} />
        </span>
        <h3 className="font-sans text-xl font-semibold">{item.name}</h3>
        <p className="mt-2 font-semibold text-primary">{item.benefit}</p>
        <p className="mt-2 text-muted">{item.details}</p>
      </div>
    </article>
  )
}

/* --------------------------------------------------------------- */
export function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="zoom-on-hover group flex h-full flex-col">
      <Link to={`/education/${a.slug}`} tabIndex={-1} aria-hidden="true">
        <Img src={a.image} alt="" ratio="3/2" />
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
          {a.category} · {a.readingMinutes} {L.minRead}
        </p>
        <h3 className="t-h3 mt-3">
          <Link to={`/education/${a.slug}`} className="link-underline">
            {a.title}
          </Link>
        </h3>
        <p className="mt-3 text-muted">{a.excerpt}</p>
        <Link to={`/education/${a.slug}`} className="arrow-link mt-auto pt-4" aria-label={`${L.readArticle}: ${a.title}`}>
          {L.readArticle} <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </article>
  )
}

