import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { articles } from '../data/education'
import { ArticleCard } from '../components/cards'
import { BookAppointmentCTA, WhatsAppButton } from '../components/cta'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/motion'
import { Disclaimer, Img } from '../components/ui'
import { useSeo } from '../lib/seo'
import NotFound from './NotFound'

const L = siteConfig.labels

export default function Article() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)
  const jsonLd = useMemo(
    () =>
      a
        ? {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: a.title,
            description: a.excerpt,
            dateModified: a.updated,
            image: `${siteConfig.brand.url}${a.image}`,
            publisher: { '@type': 'Organization', name: siteConfig.brand.fullName },
          }
        : undefined,
    [a],
  )
  useSeo({ title: a?.title ?? L.notFoundTitle, description: a?.excerpt, path: a ? `/education/${a.slug}` : undefined, type: 'article', jsonLd })
  if (!a) return <NotFound />
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2)
  const date = new Date(a.updated).toLocaleDateString(siteConfig.contact.locale, { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <>
      <article>
        <header className="container-x pt-8 pb-10 md:pt-12">
          <Link to="/education" className="mb-8 inline-flex min-h-10 items-center gap-1 text-sm text-muted hover:text-primary">
            <Icon name="chevron-left" size={16} /> {L.backToArticles}
          </Link>
          <Reveal className="mx-auto max-w-3xl">
            <p className="t-eyebrow">
              {a.category} · {a.readingMinutes} {L.minRead}
            </p>
            <h1 className="t-h1 mt-5">{a.title}</h1>
            <p className="t-lead mt-6">{a.excerpt}</p>
            <p className="mt-5 text-sm text-muted">{L.updated} {date}</p>
          </Reveal>
        </header>
        <div className="container-x">
          <Reveal className="mx-auto max-w-5xl">
            <Img src={a.image} alt={a.imageAlt} ratio="16/8" eager />
          </Reveal>
        </div>
        <div className="container-x py-12 md:py-16">
          <div className="prose-calm mx-auto max-w-3xl text-[1.1rem] leading-relaxed">
            {a.body.map((b, i) => {
              switch (b.type) {
                case 'p':
                  return <p key={i}>{b.text}</p>
                case 'h2':
                  return <h2 key={i}>{b.text}</h2>
                case 'list':
                  return (
                    <ul key={i}>
                      {b.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  )
                case 'note':
                  return (
                    <div key={i} className="my-8 flex gap-3 rounded-md bg-mint/55 p-5 md:p-6">
                      <Icon name="info" size={20} className="mt-1 shrink-0 text-primary" />
                      <p className="m-0!">{b.text}</p>
                    </div>
                  )
                case 'compare':
                  return (
                    <div key={i} className="my-8 overflow-x-auto rounded-md border hairline">
                      <table className="w-full min-w-[520px] border-collapse text-left text-[0.98rem]">
                        <thead className="bg-surface">
                          <tr>
                            {b.headers.map((h, j) => (
                              <th key={j} scope="col" className="border-b hairline p-4 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {b.rows.map((r) => (
                            <tr key={r[0]} className="border-b hairline last:border-0">
                              <th scope="row" className="p-4 font-semibold">
                                {r[0]}
                              </th>
                              <td className="p-4 text-muted">{r[1]}</td>
                              <td className="p-4 text-muted">{r[2]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
              }
            })}
            <Disclaimer className="mt-12" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookAppointmentCTA />
              <WhatsAppButton template="general" variant="outline" />
            </div>
          </div>
        </div>
      </article>
      <section className="section border-t hairline bg-surface">
        <div className="container-x">
          <h2 className="t-h2">{siteConfig.pages.home.education.title}</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {more.map((m) => (
              <li key={m.slug}>
                <ArticleCard a={m} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
