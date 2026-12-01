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
import '@fontsource-variable/plus-jakarta-sans'
import { siteConfig } from '../config/site.config'
import type { FontPairing } from '../config/types'

interface FontStack {
  display: string
  body: string
  /** Multiplier for heading sizes (fonts differ in apparent size) */
  displayScale: string
  /** Weight of headings / of other display-font text (numbers, quotes) */
  headingWeight: string
  displayWeight: string
  /** Emphasised words in headings: italic suits serifs, upright suits sans */
  emStyle: 'italic' | 'normal'
  tracking: string
}

const fontStacks: Record<FontPairing, FontStack> = {
  'jakarta-inter': {
    display: "'Plus Jakarta Sans Variable', 'Segoe UI', system-ui, sans-serif",
    body: "'Inter Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '0.86',
    headingWeight: '700',
    displayWeight: '600',
    emStyle: 'normal',
    tracking: '-0.018em',
  },
  'instrument-manrope': {
    display: "'Instrument Serif', 'Iowan Old Style', Georgia, serif",
    body: "'Manrope Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '1.08',
    headingWeight: '400',
    displayWeight: '400',
    emStyle: 'italic',
    tracking: '-0.01em',
  },
  'fraunces-inter': {
    display: "'Fraunces Variable', Georgia, serif",
    body: "'Inter Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '0.92',
    headingWeight: '400',
    displayWeight: '400',
    emStyle: 'italic',
    tracking: '-0.01em',
  },
  'dmserif-dmsans': {
    display: "'DM Serif Display', Georgia, serif",
    body: "'DM Sans Variable', 'Segoe UI', system-ui, sans-serif",
    displayScale: '0.94',
    headingWeight: '400',
    displayWeight: '400',
    emStyle: 'italic',
    tracking: '-0.01em',
  },
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

export function applyTheme() {
  const root = document.documentElement
  for (const [key, value] of Object.entries(siteConfig.theme.colors)) {
    root.style.setProperty(`--c-${kebab(key)}`, value)
  }
  const fonts = fontStacks[siteConfig.theme.fontPairing] ?? fontStacks['jakarta-inter']
  root.style.setProperty('--f-display', fonts.display)
  root.style.setProperty('--f-body', fonts.body)
  root.style.setProperty('--display-scale', fonts.displayScale)
  root.style.setProperty('--heading-weight', fonts.headingWeight)
  root.style.setProperty('--display-weight', fonts.displayWeight)
  root.style.setProperty('--em-style', fonts.emStyle)
  root.style.setProperty('--heading-tracking', fonts.tracking)
}
