import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Scissors,
  Sparkles,
  User,
  UserRound,
} from 'lucide-react'
import { useShop } from '../context/useShop'
import { BookingCalendar } from '../components/booking/BookingCalendar'
import { apiUrl } from '../lib/api'
import {
  barbershopHeroMain,
  barbershopHeroMainSrcSet,
} from '../lib/brandImages'

function formatEuro(n) {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n)
}

function formatDisplayDate(iso) {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString('en-IE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const TIME_SLOTS = (() => {
  const out = []
  for (let h = 9; h <= 17; h += 1) {
    for (const m of [0, 30]) {
      out.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
    }
  }
  return out
})()

const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())

const categoryRing = {
  Hair: 'ring-sky-200 border-sky-200',
  Beard: 'ring-slate-300 border-slate-200',
  VIP: 'ring-violet-200 border-violet-200',
}

export function Book() {
  const { services, barbers, addAppointment } = useShop()
  const [step, setStep] = useState(1)
  const [selectedServiceId, setSelectedServiceId] = useState(null)
  const [selectedBarberId, setSelectedBarberId] = useState(null)
  const [dateISO, setDateISO] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [time24h, setTime24h] = useState(null)
  const [bookedSlots, setBookedSlots] = useState([])
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [formError, setFormError] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? null,
    [services, selectedServiceId],
  )

  const selectedBarber = useMemo(
    () => barbers.find((b) => b.id === selectedBarberId) ?? null,
    [barbers, selectedBarberId],
  )

  useEffect(() => {
    if (!dateISO || !selectedBarberId) return
    let cancelled = false
    const q = new URLSearchParams({ dateISO, barberId: selectedBarberId })
    fetch(apiUrl(`/api/availability?${q}`))
      .then((r) => (r.ok ? r.json() : { bookedSlots: [] }))
      .then((data) => {
        if (cancelled || !Array.isArray(data.bookedSlots)) return
        setBookedSlots(data.bookedSlots)
        setTime24h((t) => (t && data.bookedSlots.includes(t) ? null : t))
      })
      .catch(() => {
        if (!cancelled) {
          setBookedSlots([])
          setTime24h((t) => (t ? null : t))
        }
      })
    return () => {
      cancelled = true
    }
  }, [dateISO, selectedBarberId])

  function scrollToFlow() {
    document.getElementById('book-flow')?.scrollIntoView({ behavior: 'smooth' })
  }

  function resetWizard() {
    setStep(1)
    setSelectedServiceId(null)
    setSelectedBarberId(null)
    setDateISO(null)
    setSelectedDate(null)
    setTime24h(null)
    setBookedSlots([])
    setContact({ name: '', email: '', phone: '' })
    setFormError('')
    setConfirmation(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function pickBarber(id) {
    setSelectedBarberId(id)
    setDateISO(null)
    setSelectedDate(null)
    setTime24h(null)
    setBookedSlots([])
  }

  function goDate(iso, date) {
    setDateISO(iso)
    setSelectedDate(date)
    setTime24h(null)
    setBookedSlots([])
  }

  const bookedSlotsForUi =
    dateISO && selectedBarberId ? bookedSlots : []

  function canContinueFromDateStep() {
    return Boolean(
      dateISO &&
        time24h &&
        !bookedSlotsForUi.includes(time24h),
    )
  }

  async function submitDetails(e) {
    e.preventDefault()
    setFormError('')
    const name = contact.name.trim()
    const email = contact.email.trim()
    const phone = contact.phone.trim()
    if (!name) {
      setFormError('Please enter your name.')
      return
    }
    if (!emailOk(email)) {
      setFormError('Please enter a valid email address.')
      return
    }
    if (phone.length < 8) {
      setFormError('Please enter a valid phone number.')
      return
    }
    if (!selectedService || !selectedBarberId || !dateISO || !time24h) {
      setFormError('Something went wrong. Please start again.')
      return
    }

    const result = await addAppointment({
      customerName: name,
      serviceName: selectedService.name,
      time24h,
      dateISO,
      email,
      phone,
      barberId: selectedBarberId,
    })

    if (!result.ok) {
      setFormError(
        result.error ||
          'Booking could not be saved. Please try another time or barber.',
      )
      return
    }

    setConfirmation({
      customerName: name,
      email,
      phone,
      serviceName: selectedService.name,
      priceEuros: selectedService.priceEuros,
      durationMins: selectedService.durationMins,
      dateISO,
      time24h,
      barberName: selectedBarber?.name ?? '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const stepLabels = ['Service', 'Barber', 'Date & time', 'Your details']

  return (
    <div className="min-h-svh min-w-0 bg-stone-50 text-slate-800">
      <header className="border-b border-slate-200/90 bg-white/95 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex min-w-0 max-w-6xl items-center px-4 py-3 sm:px-6 sm:py-4">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 font-serif text-lg font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 ring-1 ring-blue-200/80">
              <Scissors className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
            </span>
            <span className="truncate">Trim Time</span>
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(30,58,138,0.08),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(148,163,184,0.06),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 xl:gap-14">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-blue-800">
                Dublin · Ireland
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl">
                Trim Time
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg lg:mx-0">
                Premium cuts and beard work. Choose your barber, then a time that
                fits — prices in euro, times in 24-hour format.
              </p>
              <p className="mx-auto mt-3 max-w-xl text-xs uppercase tracking-[0.22em] text-slate-500 sm:text-sm lg:mx-0">
                Warm stone · Navy accents · European calm
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={scrollToFlow}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/25 transition hover:bg-blue-800"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={2} />
                  Book now
                </button>
              </div>
            </div>
            <div className="order-1 w-full lg:order-2">
              <div className="relative mx-auto aspect-[16/10] max-h-[280px] min-h-[180px] w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-300/35 ring-1 ring-blue-100/80 sm:max-h-[340px] sm:min-h-[220px] lg:mx-0 lg:ml-auto lg:max-h-none lg:min-h-[260px] lg:max-w-none xl:min-h-[300px]">
                <img
                  src={barbershopHeroMain}
                  srcSet={barbershopHeroMainSrcSet}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={1920}
                  height={1280}
                  alt="Refined barbershop interior"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-950/30 via-transparent to-stone-900/25"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="book-flow"
        className="mx-auto w-full min-w-0 max-w-3xl px-3 py-10 sm:px-6 sm:py-16"
      >
        {!confirmation ? (
          <>
            <div className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              {stepLabels.map((label, i) => {
                const n = i + 1
                const active = step === n
                const done = step > n
                return (
                  <div key={label} className="flex items-center gap-2 sm:gap-4">
                    {i > 0 ? (
                      <div
                        className={`hidden h-px w-4 sm:block sm:w-8 ${done ? 'bg-blue-600' : 'bg-slate-200'}`}
                        aria-hidden
                      />
                    ) : null}
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className={[
                          'flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold sm:h-10 sm:w-10',
                          done
                            ? 'border-blue-300 bg-blue-50 text-blue-900'
                            : active
                              ? 'border-blue-900 bg-blue-900 text-white'
                              : 'border-slate-200 bg-white text-slate-400',
                        ].join(' ')}
                      >
                        {done ? (
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        ) : (
                          n
                        )}
                      </span>
                      <span
                        className={`max-w-[4.5rem] text-center text-[10px] font-medium uppercase leading-tight tracking-wider sm:max-w-none sm:block ${active || done ? 'text-slate-700' : 'text-slate-400'}`}
                      >
                        {label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 sm:p-8">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-blue-800"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                  Back
                </button>
              ) : null}

              {step === 1 ? (
                <div>
                  <h2 className="font-serif text-xl font-medium text-slate-900 sm:text-2xl">
                    Choose your service
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Select one treatment — duration and price update your total
                    time with us.
                  </p>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {services.map((s) => {
                      const picked = selectedServiceId === s.id
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedServiceId(s.id)}
                            className={[
                              'flex w-full flex-col rounded-2xl border bg-stone-50/80 p-5 text-left ring-1 transition',
                              picked
                                ? 'border-blue-600 ring-blue-300 shadow-md shadow-blue-100/70'
                                : `border-slate-200 hover:border-slate-300 ${categoryRing[s.category] ?? ''}`,
                            ].join(' ')}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="min-w-0 flex-1 font-medium text-slate-900">
                                {s.name}
                              </span>
                              <span className="shrink-0 font-serif text-lg text-blue-800">
                                {formatEuro(s.priceEuros)}
                              </span>
                            </div>
                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                              <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                                {s.category}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                {s.durationMins} min
                              </span>
                            </div>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="mt-8 flex justify-stretch sm:justify-end">
                    <button
                      type="button"
                      disabled={!selectedServiceId}
                      onClick={() => setStep(2)}
                      className="w-full rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition enabled:hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div>
                  <h2 className="font-serif text-xl font-medium text-slate-900 sm:text-2xl">
                    Choose your barber
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Each barber has their own calendar — times already taken for
                    them will be hidden on the next step.
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-1">
                    {barbers.map((b) => {
                      const picked = selectedBarberId === b.id
                      return (
                        <li key={b.id}>
                          <button
                            type="button"
                            onClick={() => pickBarber(b.id)}
                            className={[
                              'flex w-full items-center gap-4 rounded-2xl border p-4 text-left ring-1 transition',
                              picked
                                ? 'border-blue-600 bg-blue-50 ring-blue-300'
                                : 'border-slate-200 bg-white ring-slate-100 hover:border-slate-300',
                            ].join(' ')}
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-800">
                              <UserRound className="h-5 w-5" strokeWidth={1.75} />
                            </span>
                            <span className="font-medium text-slate-900">
                              {b.name}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="mt-8 flex justify-stretch sm:justify-end">
                    <button
                      type="button"
                      disabled={!selectedBarberId}
                      onClick={() => setStep(3)}
                      className="w-full rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition enabled:hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <h2 className="font-serif text-xl font-medium text-slate-900 sm:text-2xl">
                    Pick a date & time
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Open Tuesday–Saturday. Slots every 30 minutes. With{' '}
                    <span className="font-medium text-slate-800">
                      {selectedBarber?.name}
                    </span>
                    , greyed-out times are already booked.
                  </p>
                  <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-5 lg:gap-8">
                    <div className="min-w-0 lg:col-span-3">
                      <BookingCalendar
                        value={selectedDate}
                        onChange={(iso, d) => goDate(iso, d)}
                      />
                    </div>
                    <div className="min-w-0 lg:col-span-2">
                      <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-600">
                        Time
                      </p>
                      <div className="grid max-h-[280px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:max-h-[320px]">
                        {TIME_SLOTS.map((slot) => {
                          const on = time24h === slot
                          const taken = bookedSlotsForUi.includes(slot)
                          const disabled = !dateISO || taken
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={disabled}
                              onClick={() => setTime24h(slot)}
                              title={
                                taken
                                  ? 'Already booked for this barber'
                                  : undefined
                              }
                              className={[
                                'rounded-xl border px-2 py-2.5 text-center font-mono text-sm transition',
                                !dateISO
                                  ? 'cursor-not-allowed border-slate-100 text-slate-400 opacity-50'
                                  : taken
                                    ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400 line-through opacity-70'
                                    : on
                                      ? 'border-blue-600 bg-blue-50 text-blue-950'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-200',
                              ].join(' ')}
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-stretch sm:justify-end">
                    <button
                      type="button"
                      disabled={!canContinueFromDateStep()}
                      onClick={() => setStep(4)}
                      className="w-full rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition enabled:hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div>
                  <h2 className="font-serif text-xl font-medium text-slate-900 sm:text-2xl">
                    Your details
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    We&apos;ll use this to confirm your visit. No spam — boutique
                    standards.
                  </p>
                  <div className="mt-6 rounded-xl border border-slate-200 bg-stone-50 p-4 text-sm text-slate-600">
                    <p className="font-medium text-slate-900">
                      {selectedService?.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Barber:{' '}
                      <span className="font-medium text-slate-800">
                        {selectedBarber?.name}
                      </span>
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-blue-700" />
                        {dateISO ? formatDisplayDate(dateISO) : ''}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-blue-900">
                        <Clock className="h-3.5 w-3.5" />
                        {time24h}
                      </span>
                    </p>
                  </div>
                  <form onSubmit={submitDetails} className="mt-8 space-y-5">
                    {formError ? (
                      <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                        {formError}
                      </p>
                    ) : null}
                    <div>
                      <label
                        htmlFor="bk-name"
                        className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-600"
                      >
                        <User className="h-3.5 w-3.5" />
                        Full name
                      </label>
                      <input
                        id="bk-name"
                        value={contact.name}
                        onChange={(e) =>
                          setContact((c) => ({ ...c, name: e.target.value }))
                        }
                        autoComplete="name"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bk-email"
                        className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-600"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Email
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        value={contact.email}
                        onChange={(e) =>
                          setContact((c) => ({ ...c, email: e.target.value }))
                        }
                        autoComplete="email"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bk-phone"
                        className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-600"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Phone
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={contact.phone}
                        onChange={(e) =>
                          setContact((c) => ({ ...c, phone: e.target.value }))
                        }
                        autoComplete="tel"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="+353 …"
                      />
                    </div>
                    <div className="flex justify-stretch pt-2 sm:justify-end">
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
                      >
                        Confirm booking
                      </button>
                    </div>
                  </form>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 text-center shadow-lg ring-1 ring-blue-100 sm:p-8 md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-9 w-9" strokeWidth={1.75} />
            </div>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
              Thank you
            </h2>
            <p className="mt-2 text-slate-600">
              Your appointment is booked. We&apos;ll see you at Trim Time.
            </p>
            {confirmation ? (
              <dl className="mx-auto mt-10 max-w-md min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-stone-50 p-4 text-left text-sm sm:p-6">
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Service</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-slate-900">
                    {confirmation.serviceName}
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Barber</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-slate-900">
                    {confirmation.barberName}
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">When</dt>
                  <dd className="min-w-0 text-right text-slate-800">
                    <span className="block">
                      {formatDisplayDate(confirmation.dateISO)}
                    </span>
                    <span className="font-mono text-blue-900">
                      {confirmation.time24h}
                    </span>
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Price</dt>
                  <dd className="min-w-0 shrink-0 font-serif text-blue-800">
                    {formatEuro(confirmation.priceEuros)}
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Duration</dt>
                  <dd className="min-w-0 text-right text-slate-800">
                    {confirmation.durationMins} minutes
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Name</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-slate-900">
                    {confirmation.customerName}
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3 border-b border-slate-200 pb-3">
                  <dt className="shrink-0 text-slate-500">Email</dt>
                  <dd className="min-w-0 break-all text-right text-slate-700">
                    {confirmation.email}
                  </dd>
                </div>
                <div className="flex min-w-0 justify-between gap-3">
                  <dt className="shrink-0 text-slate-500">Phone</dt>
                  <dd className="min-w-0 break-words text-right text-slate-700">
                    {confirmation.phone}
                  </dd>
                </div>
              </dl>
            ) : null}
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetWizard}
                className="w-full rounded-xl border border-slate-200 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-stone-50 sm:w-auto"
              >
                Book another
              </button>
              <Link
                to="/dashboard"
                className="w-full rounded-xl bg-blue-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
              >
                Admin home
              </Link>
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-xs text-slate-500">
        <p>Trim Time · Dublin</p>
        <p className="mt-1">
          <Link to="/login" className="text-blue-800 hover:text-blue-700">
            Staff login
          </Link>
        </p>
      </footer>
    </div>
  )
}
