import { useEffect, useRef, useState } from 'react'
import { Arrow, Check } from './Icons'

function todayISO() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function formatDate(iso, lang) {
  if (!iso) return ''
  const parsed = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(parsed.getTime())) return iso
  try {
    return parsed.toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch (e) {
    return iso
  }
}

function nightsBetween(from, to) {
  if (!from || !to) return 0
  const a = Date.parse(`${from}T12:00:00`)
  const b = Date.parse(`${to}T12:00:00`)
  if (Number.isNaN(a) || Number.isNaN(b)) return 0
  return Math.max(0, Math.round((b - a) / 86400000))
}

export default function BookingForm({ kind, target, t, lang, onBack, onClose }) {
  const b = t.booking
  const copy = target[lang]
  const isGuide = kind === 'guide'
  const today = todayISO()
  const formRef = useRef(null)

  const [values, setValues] = useState(() => ({
    name: '',
    phone: '',
    email: '',
    date: '',
    people: '2',
    service: (target[lang].prices && target[lang].prices[0] && target[lang].prices[0][0]) || '',
    checkin: '',
    checkout: '',
    guests: '2',
    rooms: '1',
    message: '',
  }))
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const panel = document.querySelector('[role="dialog"] .modal-panel')
    if (panel) panel.scrollTop = 0
  }, [sent])

  const set = (key) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => (current[key] ? { ...current, [key]: '' } : current))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = b.required
    const phone = values.phone.replace(/[^\d+]/g, '')
    if (!phone) next.phone = b.required
    else if (phone.replace(/\D/g, '').length < 8) next.phone = b.phoneBad
    const email = values.email.trim()
    if (!email) next.email = b.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = b.emailBad

    if (isGuide) {
      if (!values.date) next.date = b.required
      else if (values.date < today) next.date = b.datePast
      if (!values.people || Number(values.people) < 1) next.people = b.required
    } else {
      if (!values.checkin) next.checkin = b.required
      else if (values.checkin < today) next.checkin = b.datePast
      if (!values.checkout) next.checkout = b.required
      else if (values.checkout < today) next.checkout = b.datePast
      else if (values.checkin && values.checkout <= values.checkin) next.checkout = b.checkoutBefore
      if (!values.guests || Number(values.guests) < 1) next.guests = b.required
      if (!values.rooms || Number(values.rooms) < 1) next.rooms = b.required
    }
    return next
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      const field = formRef.current && formRef.current.querySelector(`[name="${first}"]`)
      if (field) field.focus()
      return
    }
    setSent(true)
  }

  const nights = nightsBetween(values.checkin, values.checkout)
  const price = target.price ? target.price[lang] : ''

  const field = (key, label, node) => (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">{label}</span>
      {node}
      {errors[key] ? <span className="mt-1 block text-[11px] text-clay">{errors[key]}</span> : null}
    </label>
  )

  const inputClass = (key) =>
    `mt-1.5 w-full rounded-xl border bg-panel/70 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:ring-2 focus:ring-clay/20 ${
      errors[key] ? 'border-clay' : 'border-ink/15 focus:border-clay'
    }`

  const recap = [
    [b.name, values.name],
    [b.phone, values.phone],
    [b.email, values.email],
    isGuide ? [b.date, formatDate(values.date, lang)] : [b.checkin, formatDate(values.checkin, lang)],
    isGuide ? [b.people, values.people] : [b.checkout, formatDate(values.checkout, lang)],
    isGuide ? [b.service, values.service] : [b.guests, values.guests],
    isGuide ? null : [b.rooms, values.rooms],
    isGuide ? null : [b.nights, nights ? String(nights) : ''],
    [b.message, values.message],
  ].filter((row) => row && row[1])

  return (
    <div className="p-5 md:p-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-medium text-ink/60 transition hover:text-clay"
      >
        <Arrow className="h-3.5 w-3.5 rotate-180" />
        {b.back}
      </button>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-clay">{isGuide ? b.titleGuide : b.titleHotel}</p>
          <h3 className="mt-2 display text-2xl text-ink md:text-3xl">{copy.name}</h3>
          <p className="mt-1 text-sm text-ink/60">{isGuide ? copy.area : copy.place}</p>
        </div>
        {price ? (
          <span className="rounded-full border border-ink/10 bg-panel/70 px-3 py-1.5 text-xs font-medium text-clay">
            {price}
            {isGuide ? ` · ${t.guides[target.unit === 'person' ? 'perPerson' : 'perGroup']}` : ` / ${t.hotels.night}`}
          </span>
        ) : null}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-xl border border-saffron/30 bg-saffron/[0.08] px-3.5 py-2.5 text-[12px] leading-relaxed text-ink/70">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron" aria-hidden="true" />
        {b.demoBadge}
      </p>

      {sent ? (
        <div className="mt-6">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-olive/15 text-olive">
              <Check className="h-6 w-6" />
            </span>
            <div>
              <h4 className="display text-xl text-ink">{b.doneTitle}</h4>
              <p className="text-xs text-ink/55">{copy.name}</p>
            </div>
          </div>

          <dl className="mt-5 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/60 px-4">
            {recap.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-ink/45">{label}</dt>
                <dd className="max-w-[60%] break-words text-end text-sm text-ink"><bdi>{value}</bdi></dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 rounded-2xl border border-clay/25 bg-clay/[0.06] p-4 text-sm leading-relaxed text-ink/75">
            {b.doneBody}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSent(false)}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-panel/70 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-clay hover:text-clay"
            >
              {b.again}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-accent-hover"
            >
              {b.close}
            </button>
          </div>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
          {field(
            'name',
            b.name,
            <input name="name" type="text" autoComplete="name" value={values.name} onChange={set('name')} placeholder={b.namePh} className={inputClass('name')} />,
          )}
          {field(
            'phone',
            b.phone,
            <input name="phone" type="tel" dir="ltr" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder={b.phonePh} className={inputClass('phone')} />,
          )}
          {field(
            'email',
            b.email,
            <input name="email" type="email" dir="ltr" autoComplete="email" value={values.email} onChange={set('email')} placeholder={b.emailPh} className={inputClass('email')} />,
          )}

          {isGuide ? (
            <>
              {field(
                'date',
                b.date,
                <input name="date" type="date" min={today} value={values.date} onChange={set('date')} className={inputClass('date')} />,
              )}
              {field(
                'people',
                b.people,
                <input name="people" type="number" dir="ltr" min="1" max="30" inputMode="numeric" value={values.people} onChange={set('people')} className={inputClass('people')} />,
              )}
              {field(
                'service',
                b.service,
                <span className="relative block">
                  <select name="service" value={values.service} onChange={set('service')} className={`${inputClass('service')} appearance-none pe-9`}>
                    {copy.prices.map(([label, value]) => (
                      <option key={label} value={label}>{`${label} — ${value}`}</option>
                    ))}
                  </select>
                  <svg viewBox="0 0 24 24" className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>,
              )}
            </>
          ) : (
            <>
              {field(
                'checkin',
                b.checkin,
                <input name="checkin" type="date" min={today} value={values.checkin} onChange={set('checkin')} className={inputClass('checkin')} />,
              )}
              {field(
                'checkout',
                b.checkout,
                <input name="checkout" type="date" min={values.checkin || today} value={values.checkout} onChange={set('checkout')} className={inputClass('checkout')} />,
              )}
              {field(
                'guests',
                b.guests,
                <input name="guests" type="number" dir="ltr" min="1" max="20" inputMode="numeric" value={values.guests} onChange={set('guests')} className={inputClass('guests')} />,
              )}
              {field(
                'rooms',
                b.rooms,
                <input name="rooms" type="number" dir="ltr" min="1" max="10" inputMode="numeric" value={values.rooms} onChange={set('rooms')} className={inputClass('rooms')} />,
              )}
            </>
          )}

          <label className="block sm:col-span-2">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">{b.message}</span>
            <textarea
              name="message"
              rows={3}
              value={values.message}
              onChange={set('message')}
              placeholder={b.messagePh}
              className={`${inputClass('message')} resize-y`}
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-cream shadow-lg shadow-accent/20 transition hover:bg-accent-hover"
            >
              {b.submit}
              <Arrow className="h-4 w-4" />
            </button>
            <span className="text-[11px] text-ink/45">{b.requiredHint}</span>
          </div>
        </form>
      )}
    </div>
  )
}
