import { useCallback, useEffect, useState } from 'react'
import { Pencil, Plus, UserCheck, UserX } from 'lucide-react'
import { Modal } from '../components/Modal'
import { useShop } from '../context/useShop'
import { apiUrl } from '../lib/api'

export function Barbers() {
  const { refreshBarbers } = useShop()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [name, setName] = useState('')
  const [formError, setFormError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const pullBarbers = useCallback(async () => {
    const res = await fetch(apiUrl('/api/admin/barbers'), { credentials: 'include' })
    if (!res.ok) throw new Error('load')
    const data = await res.json()
    const list = Array.isArray(data.barbers) ? data.barbers : []
    return list.map((b) => ({
      id: b.id,
      name: b.name,
      active: b.active !== false,
      sortOrder: b.sortOrder,
    }))
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const mapped = await pullBarbers()
        if (!cancelled) setRows(mapped)
      } catch {
        if (!cancelled) setRows([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [pullBarbers])

  const reloadRows = useCallback(async () => {
    try {
      const mapped = await pullBarbers()
      setRows(mapped)
    } catch {
      setRows([])
    }
  }, [pullBarbers])

  async function toggleActive(b) {
    setBusyId(b.id)
    try {
      const res = await fetch(apiUrl(`/api/admin/barbers/${encodeURIComponent(b.id)}`), {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !b.active }),
      })
      if (res.ok) {
        await refreshBarbers()
        await reloadRows()
      }
    } finally {
      setBusyId(null)
    }
  }

  function openAdd() {
    setEditRow(null)
    setName('')
    setFormError('')
    setFormOpen(true)
  }

  function openEdit(b) {
    setEditRow(b)
    setName(b.name)
    setFormError('')
    setFormOpen(true)
  }

  async function submitForm(e) {
    e.preventDefault()
    const n = name.trim()
    if (!n) {
      setFormError('Name is required.')
      return
    }

    if (editRow) {
      const res = await fetch(
        apiUrl(`/api/admin/barbers/${encodeURIComponent(editRow.id)}`),
        {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: n }),
        },
      )
      if (!res.ok) {
        setFormError('Could not save.')
        return
      }
    } else {
      const res = await fetch(apiUrl('/api/admin/barbers'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: n }),
      })
      if (!res.ok) {
        setFormError('Could not add barber.')
        return
      }
    }
    await refreshBarbers()
    await reloadRows()
    setFormOpen(false)
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-4xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          Inactive barbers are hidden from the public booking page (e.g. on leave).
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800 sm:w-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2.25} />
          Add barber
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40 ring-1 ring-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-stone-50 text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
                <th className="px-4 py-3 font-medium sm:px-5 sm:py-4">Name</th>
                <th className="px-4 py-3 font-medium sm:px-5 sm:py-4">Booking</th>
                <th className="px-4 py-3 text-right font-medium sm:px-5 sm:py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-8 text-center text-slate-500 sm:px-5"
                  >
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-8 text-center text-slate-500 sm:px-5"
                  >
                    No barbers yet. Add one to appear on the book page.
                  </td>
                </tr>
              ) : (
                rows.map((b) => (
                  <tr key={b.id} className="transition hover:bg-blue-50/40">
                    <td className="px-4 py-3 font-medium text-slate-900 sm:px-5 sm:py-4">
                      {b.name}
                    </td>
                    <td className="px-4 py-3 sm:px-5 sm:py-4">
                      {b.active ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-900">
                          <UserCheck className="h-3.5 w-3.5" strokeWidth={2} />
                          Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900">
                          <UserX className="h-3.5 w-3.5" strokeWidth={2} />
                          On leave
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right sm:px-5 sm:py-4">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(b)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-800"
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busyId === b.id}
                          onClick={() => toggleActive(b)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:border-slate-300 disabled:opacity-50"
                        >
                          {b.active ? 'Mark on leave' : 'Mark available'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editRow ? 'Edit barber' : 'Add barber'}
        size="sm"
      >
        <form onSubmit={submitForm} className="space-y-4">
          <div>
            <label
              htmlFor="barber-name"
              className="block text-xs font-medium uppercase tracking-wide text-slate-500"
            >
              Name
            </label>
            <input
              id="barber-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="e.g. Jamie Kelly"
              autoComplete="name"
            />
          </div>
          {formError ? (
            <p className="text-sm text-red-600" role="alert">
              {formError}
            </p>
          ) : null}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-stone-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-800"
            >
              {editRow ? 'Save' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
