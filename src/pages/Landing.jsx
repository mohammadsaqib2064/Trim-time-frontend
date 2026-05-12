import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  MapPin,
  Menu,
  Scissors,
  Star,
  X,
} from 'lucide-react'
import { useShop } from '../context/useShop'
import {
  barbershopAbout,
  barbershopAboutSrcSet,
  barbershopHeroMain,
  barbershopHeroMainSrcSet,
} from '../lib/brandImages'

function formatEuro(n) {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n)
}

const nav = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#why', label: 'Why us' },
  { href: '#visit', label: 'Visit' },
]

export function Landing() {
  const { services } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-svh min-w-0 bg-stone-50 text-slate-800">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/90 bg-white/90 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md">
        <div className="mx-auto flex min-w-0 max-w-6xl items-center justify-between gap-3 px-4 pb-3 sm:gap-4 sm:px-6">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 font-serif text-base font-semibold tracking-tight text-slate-900 sm:text-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 ring-1 ring-blue-200/80">
              <Scissors className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
            </span>
            Trim Time
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-800"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/book"
              className="hidden rounded-full bg-blue-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition hover:bg-blue-800 sm:inline-flex"
            >
              Book now
            </Link>
            <button
              type="button"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {nav.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-stone-50"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <Link
                to="/book"
                className="mt-2 rounded-full bg-blue-900 py-3 text-center text-sm font-semibold text-white"
                onClick={() => setMenuOpen(false)}
              >
                Book now
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      <section className="relative overflow-hidden pb-16 pt-[calc(5.5rem+env(safe-area-inset-top))] sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_-10%,rgba(30,58,138,0.10),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(148,163,184,0.08),transparent_45%)]" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[min(90%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
            <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-none lg:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-blue-800">
                Dublin · Ireland
              </p>
              <h1 className="mt-5 break-words font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl">
                Precision cuts.
                <span className="block text-blue-700">Relaxed luxury.</span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                Trim Time is a modern European-style barbershop — sharp fades,
                sculpted beards, and VIP packages. Euro pricing, 24-hour booking
                clarity, and a chair experience that feels considered.
              </p>
              <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/25 transition hover:bg-blue-800"
                >
                  <Calendar className="h-4 w-4" strokeWidth={2} />
                  Book an appointment
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-3.5 text-sm font-medium text-slate-800 shadow-sm transition hover:border-blue-300 hover:text-blue-900"
                >
                  View services
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/3] min-h-[200px] overflow-hidden rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-300/40 ring-1 ring-blue-100/80 sm:aspect-[16/11] sm:min-h-[260px] lg:aspect-[4/3] lg:min-h-[300px] xl:min-h-[340px]">
                <img
                  src={barbershopHeroMain}
                  srcSet={barbershopHeroMainSrcSet}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={1920}
                  height={1280}
                  alt="Warm, refined barbershop interior with classic chairs"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/55 via-slate-900/15 to-stone-100/10"
                  aria-hidden
                />
                <p className="pointer-events-none absolute bottom-4 left-4 right-4 text-left text-xs font-medium uppercase tracking-[0.28em] text-stone-100 drop-shadow sm:bottom-5 sm:left-5 sm:right-5 sm:text-sm">
                  Warm stone · Navy accents · European calm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 border-y border-slate-200/90 bg-white py-14 sm:scroll-mt-28 sm:py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-800">
              The shop
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Boutique barbering, built for Dublin.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              We treat barbering as craft — consultation first, then a cut or
              beard service tailored to your hair, face shape, and routine. No
              rush, no noise: just focused work, premium products, and a space
              that feels calm and intentional.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-700">
              <li className="flex gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                Skin fades, classic crops, hot towel shaves &amp; VIP combos.
              </li>
              <li className="flex gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                Transparent pricing in <span className="font-medium text-blue-800">€</span>
                , always.
              </li>
              <li className="flex gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                Book online in minutes — same system our team uses in admin.
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] min-h-[200px] overflow-hidden rounded-2xl border border-slate-200/90 shadow-lg shadow-slate-200/50 ring-1 ring-blue-100/75 sm:min-h-[240px]">
            <img
              src={barbershopAbout}
              srcSet={barbershopAboutSrcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              width={1600}
              height={1200}
              alt="Barbershop workspace with tools and warm lighting"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-950/40 via-transparent to-stone-900/20"
              aria-hidden
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950/75 to-transparent p-5 sm:p-6">
              <p className="font-serif text-lg text-white sm:text-xl">
                Trim Time
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-200/95 sm:text-sm">
                Warm stone · Navy accents · European calm
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 py-14 sm:scroll-mt-28 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-800">
              Menu
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Services &amp; prices
            </h2>
            <p className="mt-4 text-sm text-slate-600 sm:text-base">
              Live from our menu — what you see here is what you book. Full list
              on the booking flow.
            </p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li
                key={s.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:border-blue-200 hover:shadow-md hover:shadow-blue-100/45"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 break-words font-medium text-slate-900">
                    {s.name}
                  </h3>
                  <span className="font-serif text-lg text-blue-800">
                    {formatEuro(s.priceEuros)}
                  </span>
                </div>
                <p className="mt-3 text-xs uppercase tracking-wider text-slate-500">
                  {s.category}
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1 normal-case tracking-normal text-slate-600">
                    <Clock className="h-3 w-3" />
                    {s.durationMins} min
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex justify-center">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full border border-blue-300 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-100"
            >
              Book any of these services
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="why"
        className="scroll-mt-24 border-t border-slate-200/90 bg-stone-100/60 py-14 sm:scroll-mt-28 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-800">
              Why Trim Time
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              The details matter
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Scissors,
                title: 'Craft-first',
                body: 'Every service is executed with care — fades, line-ups, and beard sculpting to a high standard.',
              },
              {
                icon: Award,
                title: 'Premium experience',
                body: 'A calm, boutique environment: considered lighting, sound, and hospitality from arrival to finish.',
              },
              {
                icon: Clock,
                title: 'Respect for your time',
                body: 'Book slots in 24-hour time, see durations up front, and walk in knowing what to expect.',
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-100"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-800">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-serif text-lg text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="visit"
        className="scroll-mt-24 py-14 sm:scroll-mt-28 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md ring-1 ring-blue-100/60 lg:grid lg:grid-cols-2">
            <div className="p-5 sm:p-8 lg:p-12">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-800">
                Visit us
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                Dublin city — by appointment &amp; select walk-ins.
              </h2>
              <div className="mt-8 space-y-4 text-sm text-slate-600">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>
                    Trim Time Barbershop
                    <br />
                    <span className="text-slate-500">
                      Sample address — update for your real location.
                    </span>
                  </span>
                </p>
                <p className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>
                    Tue–Sat · morning through evening
                    <br />
                    <span className="text-slate-500">
                      Closed Sun &amp; Mon — see booking for live slots.
                    </span>
                  </span>
                </p>
              </div>
              <Link
                to="/book"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Reserve your chair
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
            <div className="flex min-h-[200px] items-center justify-center border-t border-slate-200 bg-stone-50 p-8 lg:border-l lg:border-t-0">
              <p className="max-w-xs text-center text-sm text-slate-500">
                Map embed or street photo can slot in here — layout is ready for
                your real-world assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/90 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
            Ready when you are.
          </h2>
          <p className="mt-3 text-slate-600">
            Pick a service, date, and time — we&apos;ll hold the details for the
            team.
          </p>
          <Link
            to="/book"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800"
          >
            Start booking
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-stone-100 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-2 font-serif text-base font-semibold text-slate-900">
            <Scissors className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
            Trim Time
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600">
            <Link to="/book" className="transition hover:text-blue-800">
              Book
            </Link>
            <a href="#services" className="transition hover:text-blue-800">
              Services
            </a>
            <Link to="/login" className="transition hover:text-slate-900">
              Staff
            </Link>
          </div>
          <p className="text-center text-[11px] text-slate-500 sm:text-right">
            © {new Date().getFullYear()} Trim Time. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
