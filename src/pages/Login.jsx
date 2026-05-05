import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Lock, Scissors, User } from 'lucide-react'
import { useAuth } from '../context/useAuth'

export function Login() {
  const { user, loading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(username, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-stone-50 text-sm text-slate-500">
        Loading…
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="flex min-h-svh min-w-0 flex-col bg-stone-50 text-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(30,58,138,0.08),transparent)]" />
      <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))] sm:py-12">
        <Link
          to="/"
          className="mb-10 flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-slate-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 ring-1 ring-blue-200/80">
            <Scissors className="h-5 w-5 text-blue-700" strokeWidth={1.75} />
          </span>
          Trim Time
        </Link>

        <div className="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-200/60 ring-1 ring-slate-100 sm:p-8">
          <h1 className="text-center font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Staff sign in
          </h1>
          <p className="mt-2 text-center text-sm text-slate-600">
            Admin dashboard — secure session.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            ) : null}

            <div>
              <label
                htmlFor="login-user"
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                <User className="h-3.5 w-3.5" />
                Username
              </label>
              <input
                id="login-user"
                name="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="admin"
              />
            </div>

            <div>
              <label
                htmlFor="login-pass"
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                <Lock className="h-3.5 w-3.5" />
                Password
              </label>
              <input
                id="login-pass"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-blue-900 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 flex flex-col gap-2 text-center text-xs text-slate-500 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-1 sm:gap-y-0">
            <Link to="/" className="text-blue-800 hover:text-blue-700">
              ← Back to website
            </Link>
            <span className="hidden text-slate-300 sm:inline" aria-hidden>
              ·
            </span>
            <Link to="/book" className="text-slate-600 hover:text-slate-800">
              Book as guest
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
