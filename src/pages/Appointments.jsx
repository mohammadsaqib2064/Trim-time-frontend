import { useShop } from '../context/useShop'

function formatAppointmentDate(iso) {
  if (!iso) return '—'
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString('en-IE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const STATUS_OPTIONS = [
  { value: 'Booked', label: 'Booked' },
  { value: 'Checked In', label: 'Checked In' },
  { value: 'Completed', label: 'Complete & clear' },
  { value: 'Cancelled', label: 'Cancel & remove' },
]

function statusSelectClass(status) {
  if (status === 'Checked In') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-900'
  }
  return 'border-slate-200 bg-slate-50 text-slate-800'
}

export function Appointments() {
  const { appointments, updateAppointmentStatus } = useShop()

  async function onStatusChange(id, next) {
    await updateAppointmentStatus(id, next)
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600 shadow-sm ring-1 ring-slate-100 sm:p-4">
        <p className="font-medium text-slate-800">How status works</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-xs sm:text-sm">
          <li>
            <strong className="font-medium text-slate-700">Booked</strong> — client
            has a confirmed slot; time is blocked for that barber.
          </li>
          <li>
            <strong className="font-medium text-slate-700">Checked In</strong> — client
            is in the chair (still blocks the slot for edits).
          </li>
          <li>
            <strong className="font-medium text-slate-700">Complete &amp; clear</strong>{' '}
            — service finished; the booking is removed from the list and database so
            that barber&apos;s slot is free for new bookings.
          </li>
          <li>
            <strong className="font-medium text-slate-700">Cancel &amp; remove</strong>{' '}
            — no-show or cancellation; the booking is removed from the list and
            database and that barber&apos;s slot is free again.
          </li>
        </ul>
      </div>

      <p className="text-sm text-slate-600">
        Times shown in <span className="font-medium text-blue-700">24-hour</span>{' '}
        format (Ireland).
      </p>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40 ring-1 ring-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-stone-50 text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Customer</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Service</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Barber</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Date</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Time</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appointments.map((a) => (
                <tr
                  key={a.id}
                  className="transition hover:bg-blue-50/50"
                >
                  <td className="max-w-[120px] px-3 py-3 font-medium text-slate-900 sm:max-w-[160px] sm:px-5 sm:py-4">
                    <span className="break-words">{a.customerName}</span>
                  </td>
                  <td className="max-w-[100px] px-3 py-3 text-slate-600 sm:max-w-none sm:px-5 sm:py-4">
                    <span className="break-words">{a.serviceName}</span>
                  </td>
                  <td className="max-w-[96px] px-3 py-3 text-slate-700 sm:max-w-none sm:px-5 sm:py-4">
                    {a.barberName || (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-slate-600 sm:px-5 sm:py-4">
                    {formatAppointmentDate(a.dateISO)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 font-mono text-sm font-medium text-blue-800 sm:px-5 sm:py-4">
                    {a.time24h}
                  </td>
                  <td className="px-3 py-3 sm:px-5 sm:py-4">
                    <label className="sr-only" htmlFor={`status-${a.id}`}>
                      Update status for {a.customerName}
                    </label>
                    <select
                      id={`status-${a.id}`}
                      value={a.status}
                      onChange={(e) => onStatusChange(a.id, e.target.value)}
                      className={`w-full min-w-0 max-w-full rounded-lg border px-2 py-2 text-xs font-medium shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:max-w-[12rem] sm:px-2.5 ${statusSelectClass(a.status)}`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
