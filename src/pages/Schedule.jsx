import { useEffect, useState } from 'react'
import { Clock, Save } from 'lucide-react'
import { useShop } from '../context/useShop'

const DAY_LABELS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export function Schedule() {
  const { weeklySchedule, saveWeeklySchedule } = useShop()
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const rows = draft ?? weeklySchedule

  useEffect(() => {
    if (!feedback) return
    const t = setTimeout(() => setFeedback(null), 4000)
    return () => clearTimeout(t)
  }, [feedback])

  function setField(index, key, value) {
    setDraft((prev) => {
      const source = prev ?? weeklySchedule
      return source.map((row, i) => {
        if (i !== index) return row
        if (key === 'closed') {
          const closed = Boolean(value)
          if (closed) {
            return { ...row, closed: true, open: '', close: '' }
          }
          return {
            ...row,
            closed: false,
            open: row.open || '09:00',
            close: row.close || '18:00',
          }
        }
        return { ...row, [key]: value }
      })
    })
  }

  async function handleSave() {
    setFeedback(null)
    setSaving(true)
    const result = await saveWeeklySchedule(rows)
    setSaving(false)
    if (result.ok) {
      setDraft(null)
      setFeedback('Saved.')
    } else {
      setFeedback(result.error || 'Something went wrong.')
    }
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-4xl space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm ring-1 ring-blue-100 sm:flex-row sm:items-start sm:gap-4 sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
          <Clock className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-lg font-medium text-slate-900">
            Weekly hours
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Monday–Sunday are fixed. Set each day to open or closed, pick times
            when open, then save.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Save className="h-4 w-4" strokeWidth={2.25} />
              {saving ? 'Saving…' : 'Save'}
            </button>
            {feedback ? (
              <p
                className={`text-sm ${feedback === 'Saved.' ? 'text-emerald-700' : 'text-red-600'}`}
                role="status"
              >
                {feedback}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <ul className="space-y-3">
        {rows.map((row, index) => (
          <li
            key={`schedule-row-${index}`}
            className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:flex sm:flex-wrap sm:items-end sm:gap-4 sm:p-5"
          >
            <div className="mb-3 min-w-[7.5rem] font-medium text-slate-900 sm:mb-0">
              {DAY_LABELS[index]}
            </div>

            <div className="mb-3 flex flex-1 flex-col gap-2 sm:mb-0 sm:min-w-[10rem]">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Status
              </span>
              <select
                value={row.closed ? 'closed' : 'open'}
                onChange={(e) =>
                  setField(index, 'closed', e.target.value === 'closed')
                }
                className="w-full max-w-xs rounded-lg border border-slate-200 bg-stone-50 px-2.5 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div
              className={`flex flex-1 flex-wrap items-center gap-2 sm:gap-3 ${row.closed ? 'opacity-50' : ''}`}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1 sm:max-w-[9rem]">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Opens
                </span>
                <input
                  type="time"
                  value={row.closed ? '' : row.open || '09:00'}
                  disabled={row.closed}
                  onChange={(e) => setField(index, 'open', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-stone-50 px-2 py-2 font-mono text-sm text-blue-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed"
                />
              </div>
              <span
                className="hidden pb-1 text-slate-400 sm:inline sm:pb-0"
                aria-hidden
              >
                –
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 sm:max-w-[9rem]">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Closes
                </span>
                <input
                  type="time"
                  value={row.closed ? '' : row.close || '18:00'}
                  disabled={row.closed}
                  onChange={(e) => setField(index, 'close', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-stone-50 px-2 py-2 font-mono text-sm text-blue-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <div className="w-full min-w-0 flex-1 sm:w-auto sm:min-w-[12rem]">
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Note (optional)
                </span>
                <input
                  type="text"
                  value={row.note}
                  onChange={(e) => setField(index, 'note', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-stone-50 px-2.5 py-2 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  maxLength={200}
                  placeholder="—"
                  autoComplete="off"
                />
              </label>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
