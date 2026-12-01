import { siteConfig } from '../config/site.config'
import { BookAppointmentCTA, CallButton, WhatsAppButton } from './cta'
import { Reveal } from './motion'

const L = siteConfig.labels

export function FinalCTA() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-md bg-ink px-6 py-14 text-[#F4F1EC] md:px-14 md:py-20">
          <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -top-24 -right-24 size-[26rem] text-white/[0.07]">
            {[190, 150, 110, 70].map((r) => (
              <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" />
            ))}
          </svg>
          <div className="relative flex flex-col gap-10 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-2xl">
              <h2 className="t-h1">{siteConfig.finalCta.title}</h2>
              <p className="mt-5 max-w-xl text-lg text-[#D6D1C8]">{siteConfig.finalCta.text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:shrink-0">
              <BookAppointmentCTA />
              <WhatsAppButton template="appointment" variant="ghost-light" />
              <CallButton variant="ghost-light" label={L.call} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
