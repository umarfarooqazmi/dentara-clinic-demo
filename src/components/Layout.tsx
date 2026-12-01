import { useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import { Suspense, useEffect, useRef, type RefObject } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { findTreatment, isOn, telHref } from '../lib/site'
import { whatsappLink } from '../lib/whatsapp'
import { Footer } from './Footer'
import { Icon } from './Icon'
import { PageTransition } from './motion'
import { Navbar } from './Navbar'

const L = siteConfig.labels

/* --------------------------------------------------------------- */
export function MobileActionBar() {
  // On a treatment page, the bar pre-fills that treatment.
  const { pathname } = useLocation()
  const t = findTreatment(pathname.match(/^\/treatments\/([^/]+)/)?.[1])
  const waHref = t ? whatsappLink({ template: 'treatment', vars: { treatment: t.name } }) : whatsappLink({ template: 'appointment' })
  const bookTo = t ? `/contact?treatment=${t.slug}#book` : '/contact#book'
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t hairline bg-bg/[0.98] pb-[env(safe-area-inset-bottom)] lg:hidden"
      role="region"
      aria-label={L.quickContact}
    >
      <div className="grid h-[var(--action-bar-h)] grid-cols-3 gap-2 px-3 py-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${L.whatsapp} (opens WhatsApp)`}
          className="flex flex-col items-center justify-center gap-0.5 rounded-md text-[0.8rem] font-semibold text-primary active:bg-mint/60"
        >
          <Icon name="whatsapp" size={21} />
          {L.whatsapp}
        </a>
        <a href={telHref()} className="flex flex-col items-center justify-center gap-0.5 rounded-md text-[0.8rem] font-semibold active:bg-mint/60">
          <Icon name="phone" size={20} />
          {L.call}
        </a>
        <Link to={bookTo} className="flex flex-col items-center justify-center gap-0.5 rounded-md bg-accent-dark text-[0.8rem] font-semibold text-white active:bg-accent">
          <Icon name="calendar" size={20} />
          {L.bookShort}
        </Link>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- */
export function FloatingWhatsApp() {
  if (!isOn('showFloatingWhatsApp')) return null
  return (
    <a
      href={whatsappLink({ template: 'general' })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brand.fullName} on WhatsApp (opens WhatsApp)`}
      className="group fixed right-6 bottom-6 z-40 hidden items-center gap-0 rounded-full bg-primary p-3.5 text-on-primary shadow-[0_14px_30px_-14px_rgba(29,37,40,0.6)] transition-[gap,padding] duration-500 hover:gap-2 hover:pr-5 lg:flex"
    >
      <Icon name="whatsapp" size={24} />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-500 group-hover:max-w-40 group-focus-visible:max-w-40">
        {L.whatsapp}
      </span>
    </a>
  )
}

/* --------------------------------------------------------------- */
export function EmergencyBanner({ variant = 'bar' }: { variant?: 'bar' | 'card' }) {
  if (!isOn('showEmergencyBanner')) return null
  const { emergency, contact } = siteConfig
  if (variant === 'card') {
    return (
      <aside className="rounded-md border border-accent/40 bg-surface p-6 md:p-7">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-dark">
            <Icon name="alert" size={20} />
          </span>
          <div>
            <h2 className="font-sans text-lg font-semibold">{emergency.title}</h2>
            <p className="mt-2 text-muted">{emergency.text}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={telHref(contact.emergencyPhoneHref)} className="btn btn-accent btn-sm">
                <Icon name="phone" size={17} /> {contact.emergencyPhone}
              </a>
              <a
                href={whatsappLink({ template: 'emergency' })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                aria-label="Message about a dental emergency (opens WhatsApp)"
              >
                <Icon name="whatsapp" size={17} /> {L.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </aside>
    )
  }
  return (
    <div className="bg-primary text-on-primary">
      <div className="container-x flex min-h-11 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-sm">
        <Icon name="alert" size={16} className="opacity-80" />
        <span>{emergency.banner}</span>
        <a href={telHref(contact.emergencyPhoneHref)} className="inline-flex min-h-8 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
          {emergency.bannerCta}: {contact.emergencyPhone}
        </a>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- */
function useScrollManager(lenis: RefObject<Lenis | null>) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait for lazy page to render
      const t = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1))
        if (el) {
          if (lenis.current) lenis.current.scrollTo(el, { offset: -90 })
          else el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 120)
      return () => window.clearTimeout(t)
    }
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])
}

export function Layout() {
  const reduce = useReducedMotion()
  const lenis = useRef<Lenis | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (reduce || !isOn('smoothScroll')) return
    const l = new Lenis({ duration: 1.05, smoothWheel: true })
    lenis.current = l
    let raf = 0
    const loop = (t: number) => {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      lenis.current = null
    }
  }, [reduce])

  useScrollManager(lenis)

  return (
    <div className="flex min-h-dvh flex-col pb-action-bar">
      {pathname === '/' && <EmergencyBanner />}
      <Navbar />
      <main id="main" className="flex-1" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <PageTransition id={pathname}>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingWhatsApp />
    </div>
  )
}
