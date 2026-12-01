import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { siteConfig } from '../config/site.config'
import { doctors } from '../data/doctors'
import { faqs } from '../data/faqs'
import { Address, MapEmbed } from '../components/branch'
import { WhatsAppButton } from '../components/cta'
import { Icon } from '../components/Icon'
import { EmergencyBanner } from '../components/Layout'
import { Reveal } from '../components/motion'
import { FAQAccordion, HoursList, PageHeader, SectionHeading } from '../components/ui'
import { useSeo } from '../lib/seo'
import { findDoctor, findTreatment, mailHref, mainBranch, telHref, visibleBranches, visibleTreatments } from '../lib/site'
import { whatsappLink } from '../lib/whatsapp'

const P = siteConfig.pages.contact
const F = siteConfig.form
const L = siteConfig.labels
const S = siteConfig.pages.contactSections

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function AppointmentForm() {
  const [params] = useSearchParams()
  const branches = visibleBranches()
  const treatments = visibleTreatments()
  const [values, setValues] = useState({
    name: '',
    phone: '',
    treatment: findTreatment(params.get('treatment') ?? undefined)?.slug ?? '',
    doctor: findDoctor(params.get('doctor') ?? undefined)?.id ?? '',
    branch: branches.find((b) => b.id === params.get('branch'))?.id ?? mainBranch().id,
    date: '',
    slot: '',
    notes: '',
  })
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [sent, setSent] = useState<null | 'whatsapp' | 'email'>(null)

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const message = useMemo(() => {
    const t = treatments.find((x) => x.slug === values.treatment)
    const d = doctors.find((x) => x.id === values.doctor)
    const b = branches.find((x) => x.id === values.branch)
    const ml = F.messageLabels
    const date = values.date
      ? new Date(values.date + 'T00:00').toLocaleDateString(siteConfig.contact.locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
      : ''
    const lines = [
      `${F.messageHeading} — ${siteConfig.brand.fullName}`,
      '',
      `${ml.name}: ${values.name.trim()}`,
      `${ml.phone}: ${values.phone.trim()}`,
      `${ml.treatment}: ${t?.name ?? F.treatmentPlaceholder}`,
      `${ml.doctor}: ${d?.name ?? F.doctorPlaceholder}`,
      branches.length > 1 && b ? `${ml.branch}: ${b.name}` : '',
      date ? `${ml.date}: ${date}` : '',
      values.slot ? `${ml.slot}: ${values.slot}` : '',
      values.notes.trim() ? `${ml.notes}: ${values.notes.trim()}` : '',
    ]
    return lines.filter((l, i) => l !== '' || i === 1).join('\n')
  }, [values, treatments, branches])

  const validate = () => {
    const e: typeof errors = {}
    if (values.name.trim().length < 2) e.name = F.errors.name
    const digits = values.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
    if (!/^[6-9]\d{9}$/.test(digits)) e.phone = F.errors.phone
    setErrors(e)
    if (e.name) document.getElementById('f-name')?.focus()
    else if (e.phone) document.getElementById('f-phone')?.focus()
    return Object.keys(e).length === 0
  }

  const branchWhatsApp = branches.find((b) => b.id === values.branch)?.whatsapp ?? siteConfig.contact.whatsapp

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    window.open(whatsappLink({ message, number: branchWhatsApp }), '_blank', 'noopener,noreferrer')
    setSent('whatsapp')
  }
  const onEmail = () => {
    if (!validate()) return
    window.location.href = mailHref(`${F.messageHeading} — ${values.name.trim()}`, message)
    setSent('email')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 md:p-10" aria-describedby="form-privacy">
      <h2 className="t-h3">{F.title}</h2>
      <p id="form-privacy" className="mt-3 flex gap-2 text-sm text-muted">
        <Icon name="shield" size={17} className="mt-0.5 shrink-0 text-primary" />
        {F.privacy}
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="field-label">
            {F.name} <span aria-hidden="true" className="text-accent-dark">*</span>
          </label>
          <input
            id="f-name"
            className="field"
            autoComplete="name"
            required
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'f-name-err' : undefined}
          />
          {errors.name && (
            <p id="f-name-err" className="mt-1.5 text-sm text-[#a23b2a]">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-phone" className="field-label">
            {F.phone} <span aria-hidden="true" className="text-accent-dark">*</span>
          </label>
          <input
            id="f-phone"
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98xxx xxxxx"
            required
            value={values.phone}
            onChange={set('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'f-phone-err' : undefined}
          />
          {errors.phone && (
            <p id="f-phone-err" className="mt-1.5 text-sm text-[#a23b2a]">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-treatment" className="field-label">
            {F.treatment}
          </label>
          <select id="f-treatment" className="field" value={values.treatment} onChange={set('treatment')}>
            <option value="">{F.treatmentPlaceholder}</option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-doctor" className="field-label">
            {F.doctor}
          </label>
          <select id="f-doctor" className="field" value={values.doctor} onChange={set('doctor')}>
            <option value="">{F.doctorPlaceholder}</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.specialisation}
              </option>
            ))}
          </select>
        </div>
        {branches.length > 1 && (
          <fieldset className="sm:col-span-2">
            <legend className="field-label">{F.branch}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {branches.map((b) => (
                <label
                  key={b.id}
                  className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors ${values.branch === b.id ? 'border-primary bg-mint/40' : 'border-[#b9b2a6] bg-surface'}`}
                >
                  <input type="radio" name="branch" value={b.id} checked={values.branch === b.id} onChange={set('branch')} className="size-5 accent-[var(--c-primary)]" />
                  <span>
                    <span className="block font-semibold">{b.name}</span>
                    <span className="block text-sm text-muted">{b.hours[0].days}: {b.hours[0].time}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div>
          <label htmlFor="f-date" className="field-label">
            {F.date}
          </label>
          <input id="f-date" type="date" min={todayISO()} className="field" value={values.date} onChange={set('date')} />
        </div>
        <div>
          <label htmlFor="f-slot" className="field-label">
            {F.slot}
          </label>
          <select id="f-slot" className="field" value={values.slot} onChange={set('slot')}>
            <option value="">—</option>
            {F.slots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-notes" className="field-label">
            {F.notes}
          </label>
          <textarea id="f-notes" rows={4} className="field min-h-28" placeholder={F.notesPlaceholder} value={values.notes} onChange={set('notes')} />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-accent">
          <Icon name="whatsapp" size={18} /> {F.sendWhatsApp}
        </button>
        <button type="button" onClick={onEmail} className="btn btn-outline">
          <Icon name="mail" size={17} /> {F.sendEmail}
        </button>
      </div>

      <div aria-live="polite">
        {sent && (
          <p className="mt-6 flex gap-3 rounded-md bg-mint/55 p-4 text-[0.95rem]">
            <Icon name="info" size={18} className="mt-0.5 shrink-0 text-primary" />
            <span>
              {sent === 'whatsapp' ? S.sentWhatsApp : S.sentEmail}
            </span>
          </p>
        )}
      </div>
      <p className="mt-6 text-sm text-muted">{F.pending}</p>
    </form>
  )
}

export default function Contact() {
  useSeo({ title: P.title, description: P.text, path: '/contact' })
  const main = mainBranch()
  const branches = visibleBranches()
  const { contact } = siteConfig

  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} text={P.text} />
      <section className="section pt-12! md:pt-16!" id="book">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <AppointmentForm />
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="card p-6 md:p-8">
              <h2 className="t-h3">{S.directTitle}</h2>
              <ul className="mt-6 space-y-1">
                <li>
                  <a href={telHref()} className="flex min-h-12 items-center gap-3 font-semibold hover:text-primary">
                    <Icon name="phone" size={19} className="text-primary" /> {contact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink({ template: 'general' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-3 font-semibold hover:text-primary"
                    aria-label={`${L.whatsapp} (opens WhatsApp)`}
                  >
                    <Icon name="whatsapp" size={19} className="text-primary" /> {L.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="flex min-h-12 items-center gap-3 font-semibold break-all hover:text-primary">
                    <Icon name="mail" size={19} className="text-primary" /> {contact.email}
                  </a>
                </li>
              </ul>
              {branches.map((b) => (
                <div key={b.id} className="mt-6 border-t hairline pt-6">
                  <p className="t-eyebrow mb-3">{branches.length > 1 ? b.name : L.address}</p>
                  <Address branch={b} />
                  <div className="mt-3">
                    <HoursList hours={b.hours} />
                  </div>
                  <a href={b.directionsUrl} target="_blank" rel="noopener noreferrer" className="arrow-link">
                    {L.getDirections} <Icon name="arrow-up-right" size={16} />
                  </a>
                </div>
              ))}
            </div>
            <EmergencyBanner variant="card" />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <MapEmbed branch={main} />
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={siteConfig.pages.home.faq.eyebrow} title={siteConfig.pages.home.faq.title} />
            <div className="mt-8">
              <WhatsAppButton template="general" variant="outline" label={S.faqCta} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={faqs} idPrefix="contact-faq" />
          </div>
        </div>
      </section>
    </>
  )
}
