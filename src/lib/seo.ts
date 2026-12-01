import { useEffect } from 'react'
import { siteConfig } from '../config/site.config'
import { pageTitle } from './site'

interface SeoProps {
  title?: string
  description?: string
  image?: string
  path?: string
  type?: 'website' | 'article'
  jsonLd?: Record<string, unknown>
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Per-page title, description, Open Graph, canonical and optional page-level JSON-LD. */
export function useSeo({ title, description, image, path, type = 'website', jsonLd }: SeoProps) {
  useEffect(() => {
    const fullTitle = pageTitle(title)
    const desc = description ?? siteConfig.seo.description
    const url = `${siteConfig.brand.url}${path ?? window.location.pathname}`
    const img = `${siteConfig.brand.url}${image ?? siteConfig.brand.ogImage}`

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:type', type)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', desc)
    setMeta('name', 'twitter:image', img)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    let script: HTMLScriptElement | null = null
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.page = 'true'
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => {
      script?.remove()
    }
  }, [title, description, image, path, type, jsonLd])
}
