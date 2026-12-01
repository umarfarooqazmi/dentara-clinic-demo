import { siteConfig } from '../config/site.config'
import { consultation } from '../data/treatments'
import { emiNote, paymentMethods } from '../data/insurance'
import { PriceCard } from '../components/cards'
import { WhatsAppButton } from '../components/cta'
import { FinalCTA } from '../components/FinalCTA'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/motion'
import { Disclaimer, PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'
import { formatPrice, visibleTreatments } from '../lib/site'

const P = siteConfig.pages.pricing
const S = siteConfig.pages.pricingSections

export default function Pricing() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/pricing' })
  const list = visibleTreatments().filter((t) => t.startingPrice)
  return (
    <>
      <PageHeader
        eyebrow={P.eyebrow}
        title={P.title}
        text={P.text}
        aside={
          <div className="rounded-md bg-primary p-7 text-on-primary">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">{consultation.label}</p>
            <p className="mt-3 font-display text-5xl">{formatPrice(consultation.price)}</p>
            <p className="mt-3 text-on-primary/85">{consultation.description}</p>
            <p className="mt-3 text-sm text-on-primary/70">{consultation.note}</p>
          </div>
        }
      />
      <section className="section pt-12! md:pt-16!">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t, i) => (
              <Reveal as="li" key={t.slug} delay={(i % 3) * 0.05}>
                <PriceCard t={t} />
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <Reveal className="card p-7 md:p-8">
              <h2 className="flex items-center gap-3 font-sans text-xl font-semibold">
                <Icon name="card" size={22} className="text-primary" /> {S.paymentTitle}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {paymentMethods.map((m) => (
                  <li key={m} className="rounded-full border hairline px-4 py-2 text-[0.95rem]">
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.06} className="card p-7 md:p-8">
              <h2 className="flex items-center gap-3 font-sans text-xl font-semibold">
                <Icon name="calendar" size={22} className="text-primary" /> {S.emiTitle}
              </h2>
              <p className="mt-4 text-muted">{emiNote}</p>
            </Reveal>
          </div>

          <Disclaimer className="mt-10" text={siteConfig.disclaimers.pricing} />
          <div className="mt-8">
            <WhatsAppButton template="price" vars={{ treatment: S.ctaTreatment }} label={S.cta} />
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
