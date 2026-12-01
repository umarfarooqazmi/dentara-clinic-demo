import { siteConfig } from '../config/site.config'
import { technology } from '../data/technology'
import { TechCard } from '../components/cards'
import { FinalCTA } from '../components/FinalCTA'
import { Reveal } from '../components/motion'
import { PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.technology

export default function Technology() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/technology' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-12! md:pt-16!">
        <div className="container-x">
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {technology.map((t, i) => (
              <Reveal as="li" key={t.id} delay={(i % 3) * 0.07}>
                <TechCard item={t} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
