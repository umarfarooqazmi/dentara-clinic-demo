import { siteConfig } from '../config/site.config'
import { doctors } from '../data/doctors'
import { DoctorCard } from '../components/cards'
import { FinalCTA } from '../components/FinalCTA'
import { Reveal } from '../components/motion'
import { PageHeader } from '../components/ui'
import { BookAppointmentCTA } from '../components/cta'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.doctors

export default function Doctors() {
  useSeo({ title: P.eyebrow, description: P.text, path: '/doctors' })
  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text}>
        <BookAppointmentCTA />
      </PageHeader>
      <section className="section pt-12! md:pt-16!">
        <div className="container-x">
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d, i) => (
              <Reveal as="li" key={d.id} delay={(i % 4) * 0.07}>
                <DoctorCard d={d} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-14 text-sm text-muted">{siteConfig.disclaimers.demo}</p>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}
