import { Euro, Scissors, CalendarDays, Users } from 'lucide-react'
import { useShop } from '../context/useShop'

function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-md shadow-slate-200/50 ring-1 ring-slate-100 transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/40 sm:p-6">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-100/45 blur-2xl transition group-hover:bg-blue-200/55" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            {label}
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {value}
          </p>
          {hint ? (
            <p className="mt-2 text-xs text-slate-600">{hint}</p>
          ) : null}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  )
}

export function Dashboard() {
  const { services, appointments, barbers } = useShop()

  const avgPrice =
    services.length === 0
      ? 0
      : services.reduce((a, s) => a + s.priceEuros, 0) / services.length

  const booked = appointments.filter((a) => a.status === 'Booked').length
  const checkedIn = appointments.filter(
    (a) => a.status === 'Checked In',
  ).length
  const barbersOnDuty = barbers.filter((b) => b.active !== false).length

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-6 sm:space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Scissors}
          label="Active services"
          value={String(services.length)}
          hint="Hair, beard & VIP menu"
        />
        <StatCard
          icon={CalendarDays}
          label="Appointments"
          value={String(appointments.length)}
          hint={`${booked} booked · ${checkedIn} checked in`}
        />
        <StatCard
          icon={Euro}
          label="Avg. list price"
          hint="Across current menu"
          value={`€${avgPrice.toFixed(0)}`}
        />
        <StatCard
          icon={Users}
          label="Barbers on duty"
          value={String(barbersOnDuty)}
          hint="Staff on leave are hidden from the book page"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-6 lg:col-span-3">
          <h2 className="font-serif text-lg font-medium text-slate-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Trim Time admin is tuned for the Irish market: euro pricing, 24-hour
            times on appointments, and a light boutique palette with warm
            stone surfaces and navy accents.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex gap-2">
              <span className="text-blue-700">·</span>
              Manage your service menu under Services — add edits in modals.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-700">·</span>
              Review Appointments — Complete &amp; clear or Cancel &amp; remove drops
              the row from the database and frees the barber&apos;s slot.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-700">·</span>
              Add barbers or mark someone on leave under Barbers.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-700">·</span>
              Align hours under Schedule for staff and clients.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-blue-200/80 bg-gradient-to-b from-blue-50 to-white p-4 shadow-sm ring-1 ring-blue-100 sm:p-6 lg:col-span-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-800">
            Trim Time
          </p>
          <p className="mt-3 font-serif text-xl text-slate-900">
            Modern European boutique
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Soft stone, crisp white cards, and refined navy highlights — crafted
            for a premium Dublin barbershop experience.
          </p>
        </div>
      </div>
    </div>
  )
}
