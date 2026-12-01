import { m as motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { siteConfig } from '../config/site.config'

const ease = [0.22, 1, 0.36, 1] as const

/** Subtle fade-and-rise as content scrolls into view. Disabled for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 18,
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
  y?: number
}) {
  const reduce = useReducedMotion()
  const Cmp = motion[as]
  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Cmp>
  )
}

/** Animated number count-up for stats. */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const start = performance.now()
    const dur = 1600
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value])

  return (
    <span ref={ref} aria-label={`${value.toLocaleString(siteConfig.contact.locale)}${suffix}`}>
      <span aria-hidden="true">
        {(reduce ? value : n).toLocaleString(siteConfig.contact.locale)}
        {suffix}
      </span>
    </span>
  )
}

/** Fade wrapper for route changes. */
export function PageTransition({ children, id }: { children: ReactNode; id: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease }}>
      {children}
    </motion.div>
  )
}
