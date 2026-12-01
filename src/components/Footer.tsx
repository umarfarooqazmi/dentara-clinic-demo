import { Link } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { isOn, mainBranch, telHref, visibleBranches, year } from '../lib/site'
import { Address } from './branch'
import { Icon } from './Icon'
import { Logo, moreLinks } from './Navbar'
import { HoursList } from './ui'

const L = siteConfig.labels

export function Footer() {
  const main = mainBranch()
  const { contact } = siteConfig
  return (
    <footer className="bg-ink text-[#E9E5DE]">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label={`${siteConfig.brand.fullName} — home`}>
            <Logo light />
          </Link>
          <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-[#C9C4BB]">{siteConfig.footer.blurb}</p>
          <ul className="mt-6 flex gap-3">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-white/60"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-4">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-[#A9B8B3] uppercase">{L.footerClinic}</p>
            <ul className="space-y-1">
              {siteConfig.nav.primary.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-[#A9B8B3] uppercase">{L.more}</p>
            <ul className="space-y-1">
              {moreLinks().map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A9B8B3] uppercase">
              {visibleBranches().length > 1 ? `${L.mainClinic} · ${main.name}` : L.address}
            </p>
            <div className="text-[0.98rem] text-[#D8D3CB] [&_.text-muted]:text-[#B5B0A7]">
              <Address branch={main} />
            </div>
            <div className="mt-4 text-[0.95rem] [&_dd]:text-[#C9C4BB] [&_div]:border-white/10">
              <HoursList hours={main.hours} />
            </div>
          </div>
          <div className="space-y-2 text-[0.98rem]">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#A9B8B3] uppercase">{L.footerContact}</p>
            <a href={telHref()} className="flex min-h-10 items-center gap-3 hover:text-white">
              <Icon name="phone" size={17} /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex min-h-10 items-center gap-3 hover:text-white">
              <Icon name="mail" size={17} /> {contact.email}
            </a>
            {isOn('showEmergencyBanner') && (
              <a href={telHref(contact.emergencyPhoneHref)} className="flex min-h-10 items-center gap-3 font-semibold text-[#F0B79C] hover:text-white">
                <Icon name="alert" size={17} /> {L.emergency}: {contact.emergencyPhone}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x space-y-3 py-8 text-sm leading-relaxed text-[#B5B0A7]">
          <p>{siteConfig.disclaimers.medical}</p>
          {isOn('showPrices') && <p>{siteConfig.disclaimers.pricing}</p>}
          <p className="text-[#D9A58C]">{siteConfig.disclaimers.demo}</p>
          <p className="pt-2">{siteConfig.footer.copyright.replace('{year}', String(year()))}</p>
        </div>
      </div>
    </footer>
  )
}
