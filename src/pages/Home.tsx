import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { doctors } from '../data/doctors'
import { faqs } from '../data/faqs'
import { technology } from '../data/technology'
import { testimonials } from '../data/testimonials'
import { Address, MapEmbed } from '../components/branch'
import { DoctorCard, TestimonialCard, TreatmentCard } from '../components/cards'
import { BookAppointmentCTA, CallButton } from '../components/cta'
import { Icon } from '../components/Icon'
import { CountUp, Reveal } from '../components/motion'
import { FAQAccordion, HoursList, Img, SectionHeading } from '../components/ui'
import { FinalCTA } from '../components/FinalCTA'
import { useSeo } from '../lib/seo'
import { isOn, mainBranch, telHref, visibleBranches, visibleTreatments } from '../lib/site'

const { hero, labels: L, pages } = siteConfig
const P = pages.home

function Hero() {
  const main = mainBranch()
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint/40 via-bg to-bg">
      <div className="container-x grid gap-12 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        <Reveal className="flex flex-col justify-center lg:col-span-7 lg:pr-6">
          <p className="t-eyebrow mb-6">{hero.eyebrow}</p>
          <h1 className="t-display">
            {hero.titleLead} <span className="em">{hero.titleEmphasis}</span>
          </h1>
          <p className="t-lead mt-7 max-w-xl">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BookAppointmentCTA />
            <CallButton />
          </div>
          <p className="mt-7 flex max-w-md items-start gap-3 text-sm text-muted">
            <Icon name="check" size={18} className="mt-0.5 shrink-0 text-primary" />
            {hero.note}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="relative lg:col-span-5">
          <div aria-hidden="true" className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[1.25rem] bg-primary/15 md:-inset-4 md:translate-x-6 md:translate-y-6" />
          <Img src={hero.image} alt={hero.imageAlt} ratio="4/5" eager sizes="(min-width:1024px) 40vw, 100vw" className="max-lg:aspect-[4/3]!" />
          <div className="absolute -bottom-6 -left-4 hidden w-[42%] border-[6px] border-bg sm:block lg:-left-16">
            <Img src={hero.secondaryImage} alt={hero.secondaryImageAlt} ratio="1/1" eager />
          </div>
          <div className="absolute top-4 right-4 max-w-[15rem] rounded-md bg-bg/95 p-4 text-sm shadow-[0_10px_30px_-18px_rgba(29,37,40,0.5)]">
            <p className="flex items-center gap-2 font-semibold">
              <Icon name="clock" size={16} className="text-primary" /> {main.hours[0].days}
            </p>
            <p className="mt-0.5 text-muted">{main.hours[0].time}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function TrustStrip() {
  return (
    <section aria-label={L.atAGlance} className="border-y hairline">
      <div className="container-x">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className={`flex flex-col gap-1 py-8 md:py-10 ${i % 2 === 1 ? 'border-l hairline pl-6' : ''} ${i >= 2 ? 'border-t hairline lg:border-t-0' : ''} lg:pl-8 ${i > 0 ? 'lg:border-l' : ''} ${i === 0 ? 'lg:pl-0' : ''}`}
            >
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
              <dd className="order-1 font-display text-5xl tracking-tight md:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="pb-4 text-right text-xs text-muted">{siteConfig.statsNote}</p>
      </div>
    </section>
  )
}

function FeaturedTreatments() {
  const all = visibleTreatments()
  const list = [...all.filter((t) => t.featured), ...all.filter((t) => !t.featured)].slice(0, 6)
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={P.treatments.eyebrow}
          title={P.treatments.title}
          text={P.treatments.text}
          action={
            <Link to="/treatments" className="arrow-link">
              {L.viewAllTreatments} <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={(i % 3) * 0.08}>
              <TreatmentCard t={t} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="section bg-surface">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <SectionHeading eyebrow={P.why.eyebrow} title={P.why.title} />
            <Reveal delay={0.1} className="mt-10 hidden lg:block">
              <Img src="/images/clinic/tour-3.webp" alt="Prepared, sterilised dental instruments on a tray" ratio="5/4" />
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-7 lg:pl-8">
          {siteConfig.whyChooseUs.map((w, i) => (
            <Reveal as="li" key={w.title} className="grid grid-cols-[auto_1fr] gap-x-6 border-t hairline py-8 last:border-b md:gap-x-10 md:py-10">
              <span className="font-display text-2xl text-primary md:text-3xl">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="flex items-center gap-3 font-sans text-xl font-semibold">
                  <Icon name={w.icon} size={20} className="text-primary" />
                  {w.title}
                </h3>
                <p className="mt-2 max-w-lg text-muted">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function DoctorsPreview() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={P.doctors.eyebrow}
          title={P.doctors.title}
          text={P.doctors.text}
          action={
            <Link to="/doctors" className="arrow-link">
              {L.meetAllDoctors} <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <Reveal as="li" key={d.id} delay={i * 0.07}>
              <DoctorCard d={d} expandable={false} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function TechnologyPreview() {
  return (
    <section className="section bg-primary text-on-primary">
      <div className="container-x">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="t-eyebrow mb-4 text-mint!">{P.technology.eyebrow}</p>
            <h2 className="t-h2">{P.technology.title}</h2>
            <p className="mt-5 text-lg text-on-primary/80">{P.technology.text}</p>
          </div>
          <Link to="/technology" className="arrow-link text-on-primary!">
            {L.allTechnology} <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
        <ul className="mt-14 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {technology.map((t, i) => (
            <Reveal
              as="li"
              key={t.id}
              delay={(i % 3) * 0.06}
              className="border-b border-white/15 py-8 sm:pr-8 lg:[&:nth-child(3n+2)]:border-x lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8"
            >
              <Icon name={t.icon} size={26} className="text-mint" />
              <h3 className="mt-5 font-sans text-lg font-semibold">{t.shortName ?? t.name}</h3>
              <p className="mt-2 text-on-primary/80">{t.benefit}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Visit() {
  const main = mainBranch()
  const branches = visibleBranches()
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={P.visit.eyebrow} title={P.visit.title} />
          <Reveal delay={0.05} className="mt-10 space-y-8">
            <div>
              <p className="t-eyebrow mb-3">
                {branches.length > 1 ? `${L.mainClinic} · ${main.name}` : L.address}
              </p>
              <div className="text-lg">
                <Address branch={main} />
              </div>
            </div>
            <div>
              <p className="t-eyebrow mb-1">{L.hours}</p>
              <HoursList hours={main.hours} />
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={main.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <Icon name="arrow-up-right" size={17} /> {L.getDirections}
              </a>
              <a href={telHref(main.phone)} className="btn btn-outline btn-sm">
                <Icon name="phone" size={17} /> {main.phone}
              </a>
            </div>
            {branches.length > 1 && (
              <p className="text-muted">
                {L.alsoIn}{' '}
                {branches
                  .filter((b) => !b.isMain)
                  .map((b) => b.name)
                  .join(', ')}
                .{' '}
                <Link to="/branches" className="font-semibold text-primary underline underline-offset-4">
                  {L.seeAllBranches}
                </Link>
              </p>
            )}
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <MapEmbed branch={main} fill />
        </Reveal>
      </div>
    </section>
  )
}

function TestimonialsPreview() {
  if (!isOn('showTestimonials')) return null
  return (
    <section className="section bg-mint/45">
      <div className="container-x">
        <SectionHeading
          eyebrow={P.testimonials.eyebrow}
          title={P.testimonials.title}
          action={
            <Link to="/testimonials" className="arrow-link">
              {L.allTestimonials} <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        <ul className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.08} className="w-[85%] shrink-0 snap-start md:w-auto">
              <TestimonialCard t={t} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{siteConfig.disclaimers.results}</p>
      </div>
    </section>
  )
}

function HomeFaq() {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={P.faq.eyebrow} title={P.faq.title} />
        </div>
        <Reveal delay={0.05} className="lg:col-span-8">
          <FAQAccordion items={faqs} idPrefix="home-faq" />
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  useSeo({ path: '/' })
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedTreatments />
      <WhyChooseUs />
      <DoctorsPreview />
      <TechnologyPreview />
      <Visit />
      <TestimonialsPreview />
      <HomeFaq />
      <FinalCTA />
    </>
  )
}
