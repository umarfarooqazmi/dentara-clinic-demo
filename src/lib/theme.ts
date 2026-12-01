/* Applies theme tokens from site.config.ts as CSS variables on <html>. */
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/inter'
import '@fontsource/dm-serif-display/400.css'
import '@fontsource/dm-serif-display/400-italic.css'
import '@fontsource-variable/dm-sans'
import { siteConfig } from '../config/site.config'
import type { FontPairing } from '../config/types'

const fontStacks: Record<FontPairing, { display: string; body: string; displayScale: string }> = {
  'instrument-manrope': {
    display: "'Instrument Serif', 'Iowan Old Style', Georgia, serif",
    body: "'Manrope Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '1.08',
  },
  'fraunces-inter': {
    display: "'Fraunces Variable', Georgia, serif",
    body: "'Inter Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '0.92',
  },
  'dmserif-dmsans': {
    display: "'DM Serif Display', Georgia, serif",
    body: "'DM Sans Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '0.94',
  },
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

export function applyTheme() {
  const root = document.documentElement
  for (const [key, value] of Object.entries(siteConfig.theme.colors)) {
    root.style.setProperty(`--c-${kebab(key)}`, value)
  }
  const fonts = fontStacks[siteConfig.theme.fontPairing] ?? fontStacks['instrument-manrope']
  root.style.setProperty('--f-display', fonts.display)
  root.style.setProperty('--f-body', fonts.body)
  root.style.setProperty('--display-scale', fonts.displayScale)
}
