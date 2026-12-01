import { siteConfig } from '../config/site.config'
import { articles } from '../data/education'
import { ArticleCard } from '../components/cards'
import { FinalCTA } from '../components/FinalCTA'
import { Reveal } from '../components/motion'
import { PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.education

export default function Education() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/education' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-12! md:pt-16!">
        <div className="container-x">
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {articles.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 2) * 0.07}>
                <ArticleCard a={a} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
