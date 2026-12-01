import { siteConfig } from '../config/site.config'
import { testimonials } from '../data/testimonials'
import { TestimonialCard } from '../components/cards'
import { FinalCTA } from '../components/FinalCTA'
import { Reveal } from '../components/motion'
import { Disclaimer, PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.testimonials

export default function Testimonials() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/testimonials' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-12! md:pt-16!">
        <div className="container-x">
          <ul className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>li]:mb-5 [&>li]:break-inside-avoid">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={t.name} delay={(i % 3) * 0.06}>
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </ul>
          <Disclaimer className="mt-8" text={`${siteConfig.disclaimers.results} ${siteConfig.disclaimers.demo}`} />
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
