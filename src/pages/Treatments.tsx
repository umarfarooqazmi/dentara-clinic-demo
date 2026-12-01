import { AnimatePresence, m as motion, useReducedMotion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { treatmentCategories } from '../data/treatments'
import { TreatmentCard } from '../components/cards'
import { PageHeader } from '../components/ui'
import { useSeo } from '../lib/seo'
import { visibleTreatments } from '../lib/site'
import { FinalCTA } from '../components/FinalCTA'

const P = siteConfig.pages.treatments
const L = siteConfig.labels

export default function Treatments() {
  useSeo({ title: P.title, description: P.text, path: '/treatments' })
  const reduce = useReducedMotion()
  const [params, setParams] = useSearchParams()
  const all = visibleTreatments()
  const cats = treatmentCategories.filter((c) => all.some((t) => t.category === c.id))
  const active = cats.some((c) => c.id === params.get('category')) ? params.get('category') : 'all'
  const list = active === 'all' ? all : all.filter((t) => t.category === active)

  const select = (id: string) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-10! md:pt-14!">
        <div className="container-x">
          <div className="sticky top-[var(--nav-h)] z-20 -mx-4 mb-10 border-b hairline bg-bg/[0.97] px-4 py-3 md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0">
            <div role="group" aria-label={L.filterTreatments} className="no-scrollbar flex gap-2 overflow-x-auto md:flex-wrap">
              {[{ id: 'all', label: L.all }, ...cats].map((c) => {
                const on = active === c.id
                const count = c.id === 'all' ? all.length : all.filter((t) => t.category === c.id).length
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={(e) => {
                      select(c.id)
                      e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
                    }}
                    className={`min-h-11 shrink-0 rounded-full border px-4 text-[0.95rem] font-medium transition-colors duration-300 ${on ? 'border-primary bg-primary text-on-primary' : 'border-line bg-surface hover:border-primary/60'}`}
                  >
                    {c.label} <span className={`ml-1 text-xs ${on ? 'opacity-80' : 'text-muted'}`}>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {list.length} {L.treatmentsShown}
          </p>
          <motion.ul layout={!reduce} className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((t, i) => (
                <motion.li
                  key={t.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TreatmentCard t={t} index={i} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
