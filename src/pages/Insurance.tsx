import { siteConfig } from '../config/site.config'
import { cashlessSteps, documentsChecklist, insuranceNote, insurancePartners, reimbursementSteps } from '../data/insurance'
import { ProcedureTimeline } from '../components/cards'
import { WhatsAppButton } from '../components/cta'
import { FinalCTA } from '../components/FinalCTA'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/motion'
import { Disclaimer, PageHeader, SectionHeading } from '../components/ui'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.insurance
const S = siteConfig.pages.insuranceSections

export default function Insurance() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/insurance' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text}>
        <WhatsAppButton template="insurance" label={S.cta} />
      </PageHeader>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow={S.partnersEyebrow} title={S.partnersTitle} />
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border hairline bg-line sm:grid-cols-2 lg:grid-cols-4">
            {insurancePartners.map((p, i) => (
              <Reveal as="li" key={p.name} delay={(i % 4) * 0.04} className="flex min-h-32 flex-col justify-between bg-surface p-6">
                <span className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{p.type}</span>
                <span className="mt-4 font-display text-2xl leading-tight">{p.name}</span>
              </Reveal>
            ))}
          </ul>
          <Disclaimer className="mt-6" text={insuranceNote} />
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={S.cashlessEyebrow} title={S.cashlessTitle} />
            <Reveal className="mt-10">
              <ProcedureTimeline steps={cashlessSteps} />
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow={S.reimbursementEyebrow} title={S.reimbursementTitle} />
            <Reveal className="mt-10">
              <ProcedureTimeline steps={reimbursementSteps} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={S.documentsEyebrow} title={S.documentsTitle} />
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {documentsChecklist.map((d) => (
                <li key={d} className="flex gap-3 rounded-md border hairline p-4">
                  <Icon name="file" size={18} className="mt-1 shrink-0 text-primary" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
