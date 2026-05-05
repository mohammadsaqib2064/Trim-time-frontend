import { useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useShop } from '../context/useShop'
import { Modal } from '../components/Modal'

const categories = ['Hair', 'Beard', 'VIP']

const emptyForm = {
  name: '',
  priceEuros: '',
  durationMins: '',
  category: 'Hair',
}

function formatEuro(n) {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n)
}

export function Services() {
  const { services, addService, updateService, deleteService } = useShop()
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')

  const deletingService = useMemo(
    () => services.find((s) => s.id === deletingId),
    [services, deletingId],
  )

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setFormOpen(true)
  }

  function openEdit(s) {
    setEditingId(s.id)
    setForm({
      name: s.name,
      priceEuros: String(s.priceEuros),
      durationMins: String(s.durationMins),
      category: s.category,
    })
    setFormError('')
    setFormOpen(true)
  }

  function openDelete(id) {
    setDeletingId(id)
    setDeleteOpen(true)
  }

  function submitForm(e) {
    e.preventDefault()
    const name = form.name.trim()
    const price = Number(form.priceEuros)
    const mins = Number(form.durationMins)
    if (!name) {
      setFormError('Please enter a service name.')
      return
    }
    if (!Number.isFinite(price) || price < 0) {
      setFormError('Please enter a valid price in €.')
      return
    }
    if (!Number.isFinite(mins) || mins <= 0 || !Number.isInteger(mins)) {
      setFormError('Duration must be a positive whole number of minutes.')
      return
    }
    if (editingId) {
      updateService(editingId, {
        name,
        priceEuros: price,
        durationMins: mins,
        category: form.category,
      })
    } else {
      addService({
        name,
        priceEuros: price,
        durationMins: mins,
        category: form.category,
      })
    }
    setFormOpen(false)
  }

  function confirmDelete() {
    if (deletingId) deleteService(deletingId)
    setDeleteOpen(false)
    setDeletingId(null)
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          {services.length} service{services.length === 1 ? '' : 's'} on the menu.
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800 sm:w-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2.25} />
          Add service
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40 ring-1 ring-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-stone-50 text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Service</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Category</th>
                <th className="px-3 py-3 font-medium sm:px-5 sm:py-4">Duration</th>
                <th className="px-3 py-3 font-medium text-right sm:px-5 sm:py-4">
                  Price
                </th>
                <th className="px-3 py-3 font-medium text-right sm:px-5 sm:py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((s) => (
                <tr
                  key={s.id}
                  className="transition hover:bg-blue-50/50"
                >
                  <td className="max-w-[140px] px-3 py-3 font-medium text-slate-900 sm:max-w-none sm:px-5 sm:py-4">
                    {s.name}
                  </td>
                  <td className="px-3 py-3 sm:px-5 sm:py-4">
                    <span className="inline-flex rounded-lg border border-slate-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {s.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-slate-600 sm:px-5 sm:py-4">
                    {s.durationMins} mins
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right font-serif text-base text-blue-800 sm:px-5 sm:py-4">
                    {formatEuro(s.priceEuros)}
                  </td>
                  <td className="px-3 py-3 sm:px-5 sm:py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-800"
                        aria-label={`Edit ${s.name}`}
                      >
                        <Pencil className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openDelete(s.id)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${s.name}`}
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit service' : 'Add service'}
      >
        <form onSubmit={submitForm} className="space-y-4">
          {formError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
              {formError}
            </p>
          ) : null}
          <div>
            <label
              htmlFor="svc-name"
              className="block text-xs font-medium uppercase tracking-wider text-slate-600"
            >
              Service name
            </label>
            <input
              id="svc-name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="e.g. Skin Fade"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="svc-price"
                className="block text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                Price (€)
              </label>
              <input
                id="svc-price"
                type="number"
                min={0}
                step={0.5}
                value={form.priceEuros}
                onChange={(e) =>
                  setForm((f) => ({ ...f, priceEuros: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="25"
              />
            </div>
            <div>
              <label
                htmlFor="svc-duration"
                className="block text-xs font-medium uppercase tracking-wider text-slate-600"
              >
                Duration (mins)
              </label>
              <input
                id="svc-duration"
                type="number"
                min={1}
                step={1}
                value={form.durationMins}
                onChange={(e) =>
                  setForm((f) => ({ ...f, durationMins: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="45"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="svc-cat"
              className="block text-xs font-medium uppercase tracking-wider text-slate-600"
            >
              Category
            </label>
            <select
              id="svc-cat"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-stone-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-stone-50 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
            >
              {editingId ? 'Save changes' : 'Create service'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Remove service"
        size="sm"
      >
        <p className="text-sm text-slate-600">
          Remove{' '}
          <span className="font-medium text-slate-900">
            {deletingService?.name ?? 'this service'}
          </span>{' '}
          from the menu? This cannot be undone.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setDeleteOpen(false)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-stone-50 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="w-full rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 sm:w-auto"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
