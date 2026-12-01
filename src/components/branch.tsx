import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/site.config'
import type { Branch } from '../config/types'
import { telHref } from '../lib/site'
import { WhatsAppButton } from './cta'
import { Icon } from './Icon'
import { HoursList } from './ui'

const L = siteConfig.labels

/** Google Maps iframe (no API key) that only loads when scrolled near. */
export function MapEmbed({ branch, className = '', fill }: { branch: Branch; className?: string; fill?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`frame w-full ${fill ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[440px]' : 'aspect-[4/3] md:aspect-[16/10]'} ${className}`}>
      {load ? (
        <iframe
          title={`${L.mapTitle}: ${siteConfig.brand.fullName}, ${branch.name}`}
          src={branch.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setLoad(true)} className="absolute inset-0 grid place-items-center text-sm font-semibold text-primary">
          <span className="flex items-center gap-2">
            <Icon name="pin" size={18} /> {L.loadMap}
          </span>
        </button>
      )}
    </div>
  )
}

export function Address({ branch }: { branch: Branch }) {
  return (
    <address className="not-italic">
      {branch.addressLines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
      <span className="block">
        {branch.city} {branch.pincode}
      </span>
      {branch.landmark && <span className="mt-1 block text-sm text-muted">{branch.landmark}</span>}
    </address>
  )
}

export function BranchCard({ branch, withMap = true }: { branch: Branch; withMap?: boolean }) {
  return (
    <article className="card overflow-hidden">
      {withMap && <MapEmbed branch={branch} className="rounded-none" />}
      <div className="grid gap-8 p-6 md:grid-cols-2 md:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="t-h3">{branch.name}</h2>
            {branch.isMain && (
              <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-primary">{L.mainClinic}</span>
            )}
          </div>
          <div className="mt-4">
            <Address branch={branch} />
          </div>
          {branch.parking && (
            <p className="mt-4 flex gap-2 text-sm text-muted">
              <Icon name="car" size={17} className="mt-0.5 shrink-0" /> {branch.parking}
            </p>
          )}
          <p className="mt-4">
            <a href={telHref(branch.phone)} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-primary">
              <Icon name="phone" size={17} /> {branch.phone}
            </a>
          </p>
        </div>
        <div>
          <p className="t-eyebrow mb-2">{L.hours}</p>
          <HoursList hours={branch.hours} />
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-2">
          <a href={branch.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            <Icon name="arrow-up-right" size={17} /> {L.getDirections}
          </a>
          <WhatsAppButton template="branch" vars={{ branch: branch.name }} number={branch.whatsapp} variant="outline" size="sm" />
        </div>
      </div>
    </article>
  )
}
