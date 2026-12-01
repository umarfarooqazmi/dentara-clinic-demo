import { siteConfig } from '../config/site.config'
import { about, gallery } from '../data/about'
import { FinalCTA } from '../components/FinalCTA'
import { Icon } from '../components/Icon'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/motion'
import { Img, PageHeader, SectionHeading } from '../components/ui'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.about
const S = siteConfig.pages.aboutSections

export default function About() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/about' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Img src="/images/clinic/tour-2.webp" alt="A dental chair with blue upholstery beside window blinds" ratio="4/5" />
          </Reveal>
          <div className="lg:col-span-7 lg:pt-10">
            <Reveal>
              <p className="t-eyebrow mb-4">{about.storyTitle}</p>
              <div className="space-y-5 text-lg leading-relaxed">
                {about.story.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08} className="mt-12 border-l-2 border-primary pl-6 md:pl-8">
              <p className="t-eyebrow mb-3">{about.missionTitle}</p>
              <p className="font-display text-3xl leading-tight md:text-4xl">{about.mission}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow={about.valuesTitle} title={<>{S.valuesTitleLead} <span className="em">{S.valuesTitleEmphasis}</span></>} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-md border hairline bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-surface p-7 md:p-8">
                <span className="font-display text-xl text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 t-h3">{v.title}</h3>
                <p className="mt-3 text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="sterilisation">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={about.sterilisationTitle} title={S.sterilisationTitle} text={about.sterilisationIntro} />
            <Reveal delay={0.1} className="mt-10">
              <Img src="/images/technology/autoclave.webp" alt="Clean dental instruments laid out on a white surface" ratio="4/3" />
            </Reveal>
          </div>
          <ol className="lg:col-span-7 lg:pl-10">
            {about.sterilisation.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.04} className="flex gap-5 border-t hairline py-6 last:border-b">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint text-sm font-semibold text-primary">{i + 1}</span>
                <p className="pt-1 text-lg">{s}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-mint/45">
        <div className="container-x">
          <SectionHeading eyebrow={about.comfortTitle} title={S.comfortTitle} />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.comfort.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.06}>
                <span className="grid size-12 place-items-center rounded-full bg-bg text-primary">
                  <Icon name={c.icon} size={22} />
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="tour">
        <div className="container-x">
          <SectionHeading eyebrow={about.tourTitle} title={S.tourTitle} text={about.tourText} />
          <Reveal className="mt-12">
            <Lightbox images={gallery} />
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
