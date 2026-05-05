import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

function addMonths(d, n) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1)
}

// grid starts Monday; JS Sunday is 6 here
function weekdayIndexMondayFirst(date) {
  const js = date.getDay()
  return js === 0 ? 6 : js - 1
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function toISODate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function isBookableDate(date) {
  const d = date.getDay() // 0 Sun, 1 Mon — closed
  if (d === 0 || d === 1) return false
  return true
}

export function BookingCalendar({ value, onChange, isDisabled }) {
  const [cursor, setCursor] = useState(() => startOfMonth(value ?? new Date()))

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const first = startOfMonth(cursor)
  const lead = weekdayIndexMondayFirst(first)
  const daysInMonth = new Date(
    cursor.getFullYear(),
    cursor.getMonth() + 1,
    0,
  ).getDate()

  const cells = []
  for (let i = 0; i < lead; i++) cells.push({ type: 'pad', key: `p-${i}` })
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth(), day)
    cells.push({ type: 'day', date, key: `d-${day}` })
  }

  const monthLabel = cursor.toLocaleDateString('en-IE', {
    month: 'long',
    year: 'numeric',
  })

  function defaultDisabled(d) {
    const t = new Date(d)
    t.setHours(0, 0, 0, 0)
    if (t < today) return true
    if (!isBookableDate(d)) return true
    return false
  }

  const disabledFn = isDisabled ?? defaultDisabled

  return (
    <div className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
      <div className="mb-4 flex min-w-0 items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setCursor((c) => addMonths(c, -1))}
          className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <p className="min-w-0 flex-1 truncate text-center font-serif text-sm font-medium text-slate-900 sm:text-lg">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => setCursor((c) => addMonths(c, 1))}
          className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase tracking-wider text-slate-500 sm:text-xs">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-2">
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          if (cell.type === 'pad') {
            return <div key={cell.key} className="aspect-square" />
          }
          const { date } = cell
          const dis = disabledFn(date)
          const selected = value && isSameDay(date, value)
          return (
            <button
              key={cell.key}
              type="button"
              disabled={dis}
              onClick={() => onChange(toISODate(date), date)}
              className={[
                'aspect-square max-h-11 rounded-xl text-sm font-medium transition sm:max-h-12',
                dis
                  ? 'cursor-not-allowed text-slate-400 opacity-40'
                  : 'text-slate-800 hover:bg-blue-50 hover:text-blue-900',
                selected
                  ? 'bg-blue-900 text-white shadow-md shadow-blue-200/60 hover:bg-blue-800 hover:text-white'
                  : '',
              ].join(' ')}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
