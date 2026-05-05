import { Link, NavLink } from 'react-router-dom'
import {
  CalendarClock,
  LayoutDashboard,
  Scissors,
  CalendarDays,
  Users,
  X,
} from 'lucide-react'

const linkBase =
  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium tracking-wide text-slate-600 transition-colors duration-200'
const linkActive =
  'bg-blue-50 text-blue-800 shadow-sm ring-1 ring-blue-200/80'
const linkInactive = 'hover:bg-stone-100 hover:text-slate-900'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/services', label: 'Services', icon: Scissors },
  { to: '/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/barbers', label: 'Barbers', icon: Users },
  { to: '/schedule', label: 'Schedule', icon: CalendarClock },
]

export function Sidebar({ mobileOpen = false, onClose }) {
  function handleNavigate() {
    onClose?.()
  }

  return (
    <aside
      className={[
        'flex h-svh w-[min(18rem,calc(100vw-3rem))] max-w-xs shrink-0 flex-col border-r border-slate-200/90 bg-white shadow-xl lg:h-auto lg:min-h-svh lg:w-64 lg:max-w-none lg:shadow-sm lg:shadow-slate-200/40',
        'fixed inset-y-0 left-0 z-40 transition-transform duration-200 ease-out lg:static lg:z-0 lg:translate-x-0',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/90 px-4 py-5 sm:px-5 sm:py-6">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 ring-1 ring-blue-200/80">
            <Scissors className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 text-left">
            <p className="truncate font-serif text-base font-semibold tracking-tight text-slate-900">
              Trim Time
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Admin
            </p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-slate-500 hover:bg-stone-100 hover:text-slate-800 lg:hidden"
          aria-label="Close menu"
          onClick={() => onClose?.()}
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={handleNavigate}
            className={({ isActive }) =>
              `${linkBase} ${isActive ? linkActive : linkInactive}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`}
                  strokeWidth={1.75}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200/90 p-4">
        <Link
          to="/"
          onClick={handleNavigate}
          className="block text-[11px] font-medium text-slate-500 underline-offset-2 hover:text-blue-700 hover:underline"
        >
          Customer website
        </Link>
        <Link
          to="/book"
          onClick={handleNavigate}
          className="mt-1 block text-[11px] font-medium text-slate-500 underline-offset-2 hover:text-blue-700 hover:underline"
        >
          Book an appointment
        </Link>
      </div>
    </aside>
  )
}
