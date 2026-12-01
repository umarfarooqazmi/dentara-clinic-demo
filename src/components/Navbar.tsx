import { AnimatePresence, m as motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { isOn, telHref } from '../lib/site'
import { BookAppointmentCTA, CallButton, WhatsAppButton } from './cta'
import { Icon } from './Icon'

const L = siteConfig.labels

export const moreLinks = () => siteConfig.nav.more.filter((l) => !l.feature || isOn(l.feature))

export function Logo({ light }: { light?: boolean }) {
  const { brand } = siteConfig
  if (brand.logo) return <img src={brand.logo} alt={brand.fullName} className="h-9 w-auto" />
  return (
    <span className={`flex items-baseline gap-2 ${light ? 'text-on-primary' : 'text-ink'}`}>
      <span className="font-display text-[1.75rem] leading-none tracking-[0.04em]">{brand.name}</span>
      <span className={`hidden text-[0.68rem] font-semibold tracking-[0.2em] uppercase sm:inline lg:hidden xl:inline ${light ? 'opacity-75' : 'text-primary'}`}>
        {brand.descriptor}
      </span>
    </span>
  )
}

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 text-[0.95rem] font-medium transition-colors hover:text-primary ${isActive ? 'text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-primary' : 'text-ink'}`

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const moreRef = useRef<HTMLLIElement>(null)
  const location = useLocation()
  const more = moreLinks()
  const moreActive = more.some((l) => location.pathname.startsWith(l.to))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMoreOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!moreOpen) return
    const onDoc = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMoreOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    if (mobileOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-bg transition-[border-color,box-shadow] duration-500 ${scrolled ? 'border-line shadow-[0_1px_0_rgba(29,37,40,0.02),0_8px_24px_-18px_rgba(29,37,40,0.25)]' : 'border-transparent'}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {L.skipToContent}
      </a>
      <nav aria-label="Main" className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link to="/" aria-label={`${siteConfig.brand.fullName} — home`} className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {siteConfig.nav.primary.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkCls}>
                {l.label}
              </NavLink>
            </li>
          ))}
          {more.length > 0 && (
            <li className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-controls="more-menu"
                onClick={() => setMoreOpen((v) => !v)}
                className={`flex items-center gap-1 py-2 text-[0.95rem] font-medium hover:text-primary ${moreActive ? 'text-primary' : ''}`}
              >
                {L.more}
                <Icon name="chevron-down" size={16} className={`transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.ul
                    id="more-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-full right-0 mt-3 w-60 rounded-md border hairline bg-surface p-2 shadow-[0_20px_40px_-24px_rgba(29,37,40,0.35)]"
                  >
                    {more.map((l) => (
                      <li key={l.to}>
                        <NavLink
                          to={l.to}
                          className={({ isActive }) =>
                            `flex min-h-11 items-center justify-between rounded px-3 py-2 text-[0.95rem] hover:bg-bg ${isActive ? 'text-primary' : ''}`
                          }
                        >
                          {l.label}
                          <Icon name="arrow-right" size={15} className="opacity-40" />
                        </NavLink>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          )}
        </ul>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <a href={telHref()} className="flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold hover:text-primary" aria-label={`${L.call} ${siteConfig.contact.phone}`}>
            <Icon name="phone" size={16} />
            <span className="hidden xl:inline">{siteConfig.contact.phone}</span>
          </a>
          <BookAppointmentCTA size="sm" />
        </div>

        <button
          type="button"
          className="grid size-12 place-items-center rounded-full border hairline lg:hidden"
          aria-label={mobileOpen ? L.closeMenu : L.openMenu}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[var(--nav-h)] bottom-0 z-40 overflow-y-auto bg-bg lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col pt-4 pb-[calc(2rem+env(safe-area-inset-bottom))]">
              <ul className="border-t hairline">
                {[...siteConfig.nav.primary, ...more].map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.35 }}
                    className="border-b hairline"
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) =>
                        `flex min-h-14 items-center justify-between py-3 font-display text-[1.9rem] leading-none ${isActive ? 'text-primary' : ''}`
                      }
                    >
                      {l.label}
                      <Icon name="arrow-right" size={18} className="opacity-40" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <BookAppointmentCTA className="w-full" />
                <div className="grid grid-cols-2 gap-3">
                  <WhatsAppButton template="general" variant="outline" className="w-full" />
                  <CallButton label={L.call} className="w-full" />
                </div>
              </div>
              {isOn('showEmergencyBanner') && (
                <a href={telHref(siteConfig.contact.emergencyPhoneHref)} className="mt-6 flex items-center gap-3 rounded-md bg-surface p-4 text-sm">
                  <Icon name="alert" size={18} className="text-accent-dark" />
                  <span>
                    <strong>{L.emergency}:</strong> {siteConfig.contact.emergencyPhone}
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
