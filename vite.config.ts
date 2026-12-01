import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { siteConfig } from './src/config/site.config'
import { buildDentistSchema } from './src/lib/schema'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Injects title, meta, Open Graph and JSON-LD from site.config.ts into index.html at build time. */
function siteHtml(): Plugin {
  return {
    name: 'site-config-html',
    transformIndexHtml(html) {
      const { brand, seo, theme } = siteConfig
      const ogImage = `${brand.url}${brand.ogImage}`
      const head = `
    <title>${esc(seo.defaultTitle)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <meta name="keywords" content="${esc(seo.keywords)}" />
    <meta name="theme-color" content="${theme.colors.background}" />
    <link rel="icon" type="image/svg+xml" href="${brand.favicon}" />
    <link rel="canonical" href="${brand.url}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(brand.fullName)}" />
    <meta property="og:title" content="${esc(seo.defaultTitle)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${brand.url}/" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(seo.defaultTitle)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <script type="application/ld+json">${JSON.stringify(buildDentistSchema()).replace(/</g, '\\u003c')}</script>
    <style>html{background:${theme.colors.background};color:${theme.colors.ink}}</style>`
      return html.replace('<!--site-head-->', head)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtml()],
})
