import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { BookAppointmentCTA } from '../components/cta'
import { useSeo } from '../lib/seo'

const P = siteConfig.pages.notFound

export default function NotFound() {
  useSeo({ title: P.title })
  return (
    <section className="container-x flex min-h-[60vh] flex-col justify-center py-20">
      <p className="t-eyebrow">404</p>
      <h1 className="t-h1 mt-4 max-w-2xl">{P.title}</h1>
      <p className="t-lead mt-5">{P.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-outline">
          {siteConfig.nav.primary[0].label}
        </Link>
        <Link to="/treatments" className="btn btn-outline">
          {siteConfig.labels.viewAllTreatments}
        </Link>
        <BookAppointmentCTA />
      </div>
    </section>
  )
}
