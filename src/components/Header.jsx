import { LogOut, Menu } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export function Header({ title, subtitle, onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 px-4 py-4 backdrop-blur-md sm:px-5 sm:py-5 lg:px-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-2 sm:gap-3">
          {onMenuClick ? (
            <button
              type="button"
              onClick={onMenuClick}
              className="-ml-1 shrink-0 rounded-lg p-2 text-slate-700 hover:bg-stone-100 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>
          ) : null}
          <div className="min-w-0 flex-1">
            <h1 className="break-words font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-[1.65rem]">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-end gap-2">
          {user ? (
            <span className="max-w-[10rem] truncate text-xs text-slate-500 sm:max-w-[12rem]">
              {user.username}
            </span>
          ) : null}
          <Link
            to="/"
            className="inline-flex shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-stone-50 hover:text-slate-900"
          >
            Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            aria-label="Sign out"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
