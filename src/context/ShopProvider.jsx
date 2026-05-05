import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from './useAuth'
import { ShopContext } from './shopContext'
import {
  initialAppointments,
  initialBarbers,
  initialServices,
  initialWeeklySchedule,
} from '../data/initialData'
import { apiUrl } from '../lib/api'

function newId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function ShopProvider({ children }) {
  const { user } = useAuth()
  const [services, setServices] = useState(() => [...initialServices])
  const [barbers, setBarbers] = useState(() => [...initialBarbers])
  const [appointments, setAppointments] = useState(() => [
    ...initialAppointments,
  ])
  const [weeklySchedule, setWeeklySchedule] = useState(() => [
    ...initialWeeklySchedule,
  ])

  const loadWeeklySchedule = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/schedule'))
      if (!res.ok) return
      const data = await res.json()
      if (Array.isArray(data.rows) && data.rows.length === 7) {
        setWeeklySchedule(data.rows)
      }
    } catch {
      // ignore
    }
  }, [])

  const loadServices = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/services'))
      if (!res.ok) return
      const data = await res.json()
      if (Array.isArray(data.services) && data.services.length > 0) {
        setServices(data.services)
      }
    } catch {
      // leave seed data
    }
  }, [])

  const loadBarbers = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/barbers'))
      if (!res.ok) return
      const data = await res.json()
      if (Array.isArray(data.barbers) && data.barbers.length > 0) {
        setBarbers(data.barbers)
      }
    } catch {
      // leave seed data
    }
  }, [])

  const loadAppointments = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/appointments'), { credentials: 'include' })
      if (!res.ok) return
      const data = await res.json()
      if (Array.isArray(data.appointments)) {
        setAppointments(data.appointments)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [svc, brb, sch] = await Promise.all([
          fetch(apiUrl('/api/services')),
          fetch(apiUrl('/api/barbers')),
          fetch(apiUrl('/api/schedule')),
        ])
        if (cancelled) return
        if (svc.ok) {
          const data = await svc.json()
          if (Array.isArray(data.services) && data.services.length > 0) {
            setServices(data.services)
          }
        }
        if (brb.ok) {
          const data = await brb.json()
          if (Array.isArray(data.barbers) && data.barbers.length > 0) {
            setBarbers(data.barbers)
          }
        }
        if (sch.ok) {
          const data = await sch.json()
          if (Array.isArray(data.rows) && data.rows.length === 7) {
            setWeeklySchedule(data.rows)
          }
        }
      } catch {
        // ignore
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!user) return
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(apiUrl('/api/appointments'), { credentials: 'include' })
        if (!res.ok || cancelled) return
        const data = await res.json()
        if (!cancelled && Array.isArray(data.appointments)) {
          setAppointments(data.appointments)
        }
      } catch {
        // ignore
      }
    })()
    return () => {
      cancelled = true
    }
  }, [user])

  const addService = useCallback(async (payload) => {
    const optimistic = {
      id: newId('svc'),
      name: payload.name.trim(),
      priceEuros: Number(payload.priceEuros),
      durationMins: Number(payload.durationMins),
      category: payload.category,
    }
    setServices((prev) => [...prev, optimistic])
    try {
      const res = await fetch(apiUrl('/api/services'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: optimistic.name,
          priceEuros: optimistic.priceEuros,
          durationMins: optimistic.durationMins,
          category: optimistic.category,
        }),
      })
      if (!res.ok) throw new Error('save')
      const data = await res.json()
      if (data.service) {
        setServices((prev) =>
          prev.map((s) => (s.id === optimistic.id ? data.service : s)),
        )
      }
      return true
    } catch {
      setServices((prev) => prev.filter((s) => s.id !== optimistic.id))
      return false
    }
  }, [])

  const updateService = useCallback(
    async (id, patch) => {
      const prevSnap = services.find((s) => s.id === id)
      setServices((slist) =>
        slist.map((s) =>
          s.id === id
            ? {
                ...s,
                ...(patch.name !== undefined
                  ? { name: String(patch.name).trim() }
                  : {}),
                ...(patch.priceEuros !== undefined
                  ? { priceEuros: Number(patch.priceEuros) }
                  : {}),
                ...(patch.durationMins !== undefined
                  ? { durationMins: Number(patch.durationMins) }
                  : {}),
                ...(patch.category !== undefined
                  ? { category: patch.category }
                  : {}),
              }
            : s,
        ),
      )
      try {
        const res = await fetch(apiUrl(`/api/services/${encodeURIComponent(id)}`), {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        })
        if (!res.ok) throw new Error('save')
        const data = await res.json()
        if (data.service) {
          setServices((prev) =>
            prev.map((s) => (s.id === id ? data.service : s)),
          )
        }
      } catch {
        if (prevSnap) {
          setServices((prev) => prev.map((s) => (s.id === id ? prevSnap : s)))
        }
      }
    },
    [services],
  )

  const deleteService = useCallback(
    async (id) => {
      const prevSnap = services.filter((s) => s.id !== id)
      setServices(prevSnap)
      try {
        const res = await fetch(apiUrl(`/api/services/${encodeURIComponent(id)}`), {
          method: 'DELETE',
          credentials: 'include',
        })
        if (!res.ok) throw new Error('save')
      } catch {
        await loadServices()
      }
    },
    [services, loadServices],
  )

  const updateAppointmentStatus = useCallback(
    async (id, status) => {
      if (
        !['Booked', 'Checked In', 'Cancelled', 'Completed'].includes(status)
      ) {
        return { ok: false, error: 'Invalid status.' }
      }
      const prevSnap = appointments.find((a) => a.id === id)
      if (!prevSnap) {
        return { ok: false, error: 'Appointment not found.' }
      }
      const removesRow = status === 'Completed' || status === 'Cancelled'

      if (removesRow) {
        setAppointments((prev) => prev.filter((a) => a.id !== id))
      } else {
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status } : a)),
        )
      }
      try {
        const res = await fetch(apiUrl(`/api/appointments/${encodeURIComponent(id)}`), {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status }),
        })
        if (!res.ok) throw new Error('save')
        const data = await res.json()
        if (data.deleted) {
          return { ok: true }
        }
        if (data.appointment) {
          setAppointments((prev) =>
            prev.map((a) => (a.id === id ? data.appointment : a)),
          )
        }
        return { ok: true }
      } catch {
        if (prevSnap) {
          if (removesRow) {
            setAppointments((prev) =>
              prev.some((a) => a.id === prevSnap.id)
                ? prev
                : [...prev, prevSnap],
            )
          } else {
            setAppointments((prev) =>
              prev.map((a) => (a.id === id ? prevSnap : a)),
            )
          }
        }
        return { ok: false, error: 'Could not update status.' }
      }
    },
    [appointments],
  )

  const addAppointment = useCallback(
    async (payload) => {
      const barberId = String(payload.barberId ?? '').trim()
      const barberMeta = barbers.find((b) => b.id === barberId)
      const barberName =
        barberMeta?.name?.trim() ||
        String(payload.barberName ?? '').trim() ||
        undefined

      const optimistic = {
        id: newId('apt'),
        customerName: payload.customerName.trim(),
        serviceName: payload.serviceName,
        time24h: payload.time24h,
        status: 'Booked',
        dateISO: payload.dateISO,
        email: payload.email?.trim() || undefined,
        phone: payload.phone?.trim() || undefined,
        barberId,
        barberName,
      }
      setAppointments((prev) => [...prev, optimistic])
      try {
        const res = await fetch(apiUrl('/api/appointments'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: optimistic.customerName,
            serviceName: optimistic.serviceName,
            time24h: optimistic.time24h,
            dateISO: optimistic.dateISO,
            email: optimistic.email,
            phone: optimistic.phone,
            barberId: optimistic.barberId,
          }),
        })
        let errMsg = 'Could not save booking. Check your connection and try again.'
        if (res.status === 409) {
          try {
            const errData = await res.json()
            if (errData.error) errMsg = errData.error
          } catch {
            // ignore
          }
          setAppointments((prev) => prev.filter((a) => a.id !== optimistic.id))
          return { ok: false, error: errMsg }
        }
        if (!res.ok) {
          try {
            const errData = await res.json()
            if (errData.error) errMsg = errData.error
          } catch {
            // ignore
          }
          setAppointments((prev) => prev.filter((a) => a.id !== optimistic.id))
          return { ok: false, error: errMsg }
        }
        const data = await res.json()
        if (data.appointment) {
          setAppointments((prev) =>
            prev.map((a) => (a.id === optimistic.id ? data.appointment : a)),
          )
        }
        if (user) await loadAppointments()
        return { ok: true }
      } catch {
        setAppointments((prev) => prev.filter((a) => a.id !== optimistic.id))
        return {
          ok: false,
          error: 'Could not save booking. Check your connection and try again.',
        }
      }
    },
    [user, loadAppointments, barbers],
  )

  const saveWeeklySchedule = useCallback(async (rows) => {
    try {
      const res = await fetch(apiUrl('/api/admin/schedule'), {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows }),
      })
      if (!res.ok) {
        let errMsg = 'Could not save schedule.'
        try {
          const errData = await res.json()
          if (errData.error) errMsg = errData.error
        } catch {
          // ignore
        }
        return { ok: false, error: errMsg }
      }
      const data = await res.json()
      if (Array.isArray(data.rows) && data.rows.length === 7) {
        setWeeklySchedule(data.rows)
      }
      return { ok: true }
    } catch {
      return { ok: false, error: 'Could not save schedule.' }
    }
  }, [])

  const value = useMemo(
    () => ({
      services,
      barbers,
      appointments,
      weeklySchedule,
      addService,
      updateService,
      deleteService,
      addAppointment,
      updateAppointmentStatus,
      saveWeeklySchedule,
      refreshAppointments: loadAppointments,
      refreshServices: loadServices,
      refreshBarbers: loadBarbers,
      refreshWeeklySchedule: loadWeeklySchedule,
    }),
    [
      services,
      barbers,
      appointments,
      weeklySchedule,
      addService,
      updateService,
      deleteService,
      addAppointment,
      updateAppointmentStatus,
      saveWeeklySchedule,
      loadAppointments,
      loadServices,
      loadBarbers,
      loadWeeklySchedule,
    ],
  )

  return (
    <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
  )
}
