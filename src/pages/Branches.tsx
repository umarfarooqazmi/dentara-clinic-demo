import { siteConfig } from '../config/site.config'
import { BranchCard } from '../components/branch'
import { FinalCTA } from '../components/FinalCTA'
import { Reveal } from '../components/motion'
import { PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'
import { visibleBranches } from '../lib/site'

const P = siteConfig.pages.branches

export default function Branches() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/branches' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-12! md:pt-16!">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {visibleBranches().map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <BranchCard branch={b} />
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
