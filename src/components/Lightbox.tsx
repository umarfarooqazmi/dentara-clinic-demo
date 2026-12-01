import { AnimatePresence, m as motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/site.config'
import type { GalleryImage } from '../config/types'
import { Icon } from './Icon'
import { Img } from './ui'

const L = siteConfig.labels

/** Accessible image gallery with keyboard-navigable lightbox. */
export function Lightbox({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setIndex(null)
    lastTrigger.current?.focus()
  }, [])
  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (index === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        const nodes = document.querySelectorAll<HTMLElement>('[data-lightbox] button')
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, close, go])

  const current = index !== null ? images[index] : null

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget
                setIndex(i)
              }}
              className="zoom-on-hover group relative block w-full text-left"
              aria-label={`Open image: ${img.caption ?? img.alt}`}
            >
              <Img src={img.src} alt={img.alt} ratio={i === 0 ? '4/3' : '1/1'} className="h-full" />
              {img.caption && (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-bg/90 px-3 py-1 text-xs font-semibold">
                  {img.caption}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            data-lightbox
            role="dialog"
            aria-modal="true"
            aria-label={current.caption ?? current.alt}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/95 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close()
            }}
          >
            <div className="flex items-center justify-between p-4 md:p-6">
              <p className="text-sm opacity-80">
                {index! + 1} / {images.length}
                {current.caption && <span className="ml-3">{current.caption}</span>}
              </p>
              <button ref={closeRef} type="button" onClick={close} className="grid size-12 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label={L.galleryClose}>
                <Icon name="close" size={22} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="max-h-[78vh] w-auto max-w-full rounded-md object-contain"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              />
              <button type="button" onClick={() => go(-1)} className="absolute bottom-6 left-4 grid size-12 place-items-center rounded-full border border-white/30 bg-ink/60 hover:bg-white/10 md:top-1/2 md:bottom-auto md:left-6 md:-translate-y-1/2" aria-label={L.galleryPrev}>
                <Icon name="chevron-left" size={22} />
              </button>
              <button type="button" onClick={() => go(1)} className="absolute right-4 bottom-6 grid size-12 place-items-center rounded-full border border-white/30 bg-ink/60 hover:bg-white/10 md:top-1/2 md:right-6 md:bottom-auto md:-translate-y-1/2" aria-label={L.galleryNext}>
                <Icon name="chevron-right" size={22} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
