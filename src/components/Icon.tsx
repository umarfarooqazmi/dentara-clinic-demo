import {
  Accessibility, ArrowRight, ArrowUpRight, Award, BookOpen, Calendar, Car, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleAlert, Clock, CreditCard, Droplet, FileText, FlaskConical, Globe, Heart, Info, Leaf, Mail,
  MapPin, Menu, Microscope, Minus, Phone, Plus, RotateCw, Scan, ScanLine, ShieldCheck, Sofa, Sparkles, User, X, Zap,
  type LucideIcon,
} from 'lucide-react'
import type { IconName } from '../config/types'

type BrandProps = { size?: number; className?: string }

function WhatsAppGlyph({ size = 20, className }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.17-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  )
}

function InstagramGlyph({ size = 20, className }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  )
}

function FacebookGlyph({ size = 20, className }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className={className}>
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.28.22-.5.5-.5Z" strokeLinejoin="round" />
    </svg>
  )
}

function YouTubeGlyph({ size = 20, className }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" />
    </svg>
  )
}

function LinkedInGlyph({ size = 20, className }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" strokeLinecap="round" />
    </svg>
  )
}

const lucideMap: Partial<Record<IconName, LucideIcon>> = {
  tooth: Sparkles,
  shield: ShieldCheck,
  sparkle: Sparkles,
  clock: Clock,
  pin: MapPin,
  phone: Phone,
  mail: Mail,
  calendar: Calendar,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  check: Check,
  plus: Plus,
  minus: Minus,
  close: X,
  menu: Menu,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  user: User,
  award: Award,
  heart: Heart,
  scan: Scan,
  xray: ScanLine,
  microscope: Microscope,
  flask: FlaskConical,
  zap: Zap,
  rotate: RotateCw,
  leaf: Leaf,
  accessibility: Accessibility,
  car: Car,
  sofa: Sofa,
  card: CreditCard,
  file: FileText,
  alert: CircleAlert,
  globe: Globe,
  book: BookOpen,
  droplet: Droplet,
  info: Info,
}

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  switch (name) {
    case 'whatsapp':
      return <WhatsAppGlyph size={size} className={className} />
    case 'instagram':
      return <InstagramGlyph size={size} className={className} />
    case 'facebook':
      return <FacebookGlyph size={size} className={className} />
    case 'youtube':
      return <YouTubeGlyph size={size} className={className} />
    case 'linkedin':
      return <LinkedInGlyph size={size} className={className} />
  }
  const Cmp = lucideMap[name] ?? Info
  return <Cmp size={size} strokeWidth={1.5} className={className} aria-hidden="true" />
}
