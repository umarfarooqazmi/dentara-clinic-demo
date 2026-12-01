import { useMemo, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { treatmentCategories } from '../data/treatments'
import { ProcedureTimeline, TreatmentCard } from '../components/cards'
import { BookAppointmentCTA, WhatsAppButton } from '../components/cta'
import { FinalCTA } from '../components/FinalCTA'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/motion'
import { Disclaimer, FAQAccordion, Img } from '../components/ui'
import { useSeo } from '../lib/seo'
import { findTreatment, formatPrice, isOn, telHref, visibleTreatments } from '../lib/site'
import NotFound from './NotFound'

const L = siteConfig.labels

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="border-t hairline py-10 md:py-14">
      <div id={id} className="grid gap-6 md:grid-cols-[13rem_1fr] md:gap-10">
        <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-primary uppercase md:pt-2">{title}</h2>
        <div>{children}</div>
      </div>
    </Reveal>
  )
}

export default function TreatmentDetail() {
  const { slug } = useParams()
  const t = findTreatment(slug)

  const jsonLd = useMemo(
    () =>
      t
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'MedicalProcedure',
                name: t.name,
                description: t.shortDescription,
                url: `${siteConfig.brand.url}/treatments/${t.slug}`,
                howPerformed: t.steps.map((s) => s.title).join(', '),
                followup: t.aftercare.join(' '),
              },
              {
                '@type': 'FAQPage',
                mainEntity: t.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
              },
            ],
          }
        : undefined,
    [t],
  )

  useSeo({
    title: t?.name ?? L.notFoundTitle,
    description: t?.shortDescription,
    image: t?.image,
    path: t ? `/treatments/${t.slug}` : undefined,
    jsonLd,
  })

  if (!t) return <NotFound />

  const showPrice = isOn('showPrices') && !!t.startingPrice
  const category = treatmentCategories.find((c) => c.id === t.category)?.label
  const all = visibleTreatments()
  const related = (t.related ?? [])
    .map((s) => all.find((x) => x.slug === s))
    .filter(Boolean)
    .concat(all.filter((x) => x.category === t.category && x.slug !== t.slug))
    .filter((x, i, arr) => x && arr.findIndex((y) => y!.slug === x.slug) === i)
    .slice(0, 3) as typeof all

  return (
    <>
      <header className="border-b hairline">
        <div className="container-x pt-8 pb-14 md:pt-12 md:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/treatments" className="inline-flex min-h-10 items-center gap-1 hover:text-primary">
                  <Icon name="chevron-left" size={16} /> {L.backToTreatments}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/treatments?category=${t.category}`} className="hover:text-primary">
                  {category}
                </Link>
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <p className="t-eyebrow mb-5">{category}</p>
              <h1 className="t-h1">{t.name}</h1>
              <p className="t-lead mt-6 max-w-xl">{t.shortDescription}</p>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-md border hairline bg-line sm:grid-cols-3">
                <div className="bg-surface p-4">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{L.duration}</dt>
                  <dd className="mt-1 font-semibold">{t.duration}</dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{L.visits}</dt>
                  <dd className="mt-1 font-semibold">{t.visits}</dd>
                </div>
                {showPrice && (
                  <div className="col-span-2 bg-surface p-4 sm:col-span-1">
                    <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{L.from}</dt>
                    <dd className="mt-1 font-semibold">{formatPrice(t.startingPrice!)}*</dd>
                  </div>
                )}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookAppointmentCTA treatment={t.slug} label={L.bookThisTreatment} />
                <WhatsAppButton template="treatment" vars={{ treatment: t.name }} variant="outline" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <Img src={t.image} alt={t.imageAlt} ratio="4/3" eager />
            </Reveal>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-12 pb-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <Block id="overview" title={L.overview}>
            <div className="space-y-5 text-lg leading-relaxed">
              {t.fullDescription.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </Block>

          <Block id="who" title={L.whoItsFor}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.whoItsFor.map((w) => (
                <li key={w} className="flex gap-3 rounded-md bg-surface p-4">
                  <Icon name="check" size={18} className="mt-1 shrink-0 text-primary" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="procedure" title={L.procedure}>
            <ProcedureTimeline steps={t.steps} />
            <dl className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-md border hairline p-5">
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <Icon name="clock" size={16} /> {L.duration}
                </dt>
                <dd className="mt-2 font-display text-2xl md:text-3xl">{t.duration}</dd>
              </div>
              <div className="rounded-md border hairline p-5">
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <Icon name="calendar" size={16} /> {L.visits}
                </dt>
                <dd className="mt-2 font-display text-2xl md:text-3xl">{t.visits}</dd>
              </div>
            </dl>
          </Block>

          <Block id="comfort" title={L.isItPainful}>
            <div className="rounded-md bg-mint/55 p-6 md:p-8">
              <p className="text-lg leading-relaxed">{t.comfort}</p>
            </div>
          </Block>

          <Block id="aftercare" title={L.aftercare}>
            <ol className="space-y-4">
              {t.aftercare.map((a, i) => (
                <li key={a} className="flex gap-4">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border hairline text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </Block>

          {showPrice && (
            <Block id="pricing" title={L.pricing}>
              <div className="flex flex-wrap items-end justify-between gap-6 rounded-md border hairline bg-surface p-6 md:p-8">
                <div>
                  <p className="text-sm text-muted">{L.from}</p>
                  <p className="font-display text-5xl tracking-tight">{formatPrice(t.startingPrice!)}</p>
                  {t.priceNote && <p className="mt-1 text-muted">{t.priceNote}</p>}
                </div>
                <WhatsAppButton template="price" vars={{ treatment: t.name }} label={L.askPrice} variant="outline" size="sm" />
              </div>
              <p className="mt-4 text-sm text-muted">* {siteConfig.disclaimers.pricing}</p>
            </Block>
          )}

          {t.faqs.length > 0 && (
            <Block id="faqs" title={L.treatmentFaqs}>
              <FAQAccordion items={t.faqs} idPrefix={`t-${t.slug}`} />
            </Block>
          )}

          <Disclaimer className="mt-4" text={`${siteConfig.disclaimers.medical} ${siteConfig.disclaimers.results}`} />
        </div>

        <aside className="hidden lg:col-span-4 lg:block" aria-label={L.bookThisTreatment}>
          <div className="sticky top-[calc(var(--nav-h)+2rem)] mt-10 rounded-md border hairline bg-surface p-7">
            <p className="t-eyebrow">{L.bookThisTreatment}</p>
            <p className="mt-3 font-display text-3xl">{t.name}</p>
            <ul className="mt-5 space-y-2 border-t hairline pt-5 text-[0.95rem]">
              <li className="flex justify-between gap-3">
                <span className="text-muted">{L.duration}</span>
                <span className="text-right font-semibold">{t.duration}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="text-muted">{L.visits}</span>
                <span className="text-right font-semibold">{t.visits}</span>
              </li>
              {showPrice && (
                <li className="flex justify-between gap-3">
                  <span className="text-muted">{L.from}</span>
                  <span className="font-semibold">{formatPrice(t.startingPrice!)}*</span>
                </li>
              )}
            </ul>
            <div className="mt-6 grid gap-3">
              <BookAppointmentCTA treatment={t.slug} label={L.bookThisTreatment} className="w-full" />
              <WhatsAppButton template="treatment" vars={{ treatment: t.name }} variant="outline" className="w-full" />
            </div>
            {isOn('showEmergencyBanner') && (
              <a href={telHref(siteConfig.contact.emergencyPhoneHref)} className="mt-5 flex items-center gap-2 text-sm text-muted hover:text-ink">
                <Icon name="alert" size={16} className="text-accent-dark" />
                {siteConfig.emergency.banner}
              </a>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section border-t hairline bg-surface">
          <div className="container-x">
            <h2 className="t-h2">{L.relatedTreatments}</h2>
            <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <TreatmentCard t={r} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="pt-20 md:pt-28">
        <FinalCTA />
      </div>
    </>
  )
}
