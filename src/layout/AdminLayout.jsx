import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { Header } from '../components/Header'

const titles = {
  '/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of bookings, revenue, and shop pulse.',
  },
  '/services': {
    title: 'Services',
    subtitle: 'Manage cuts, beard work, and VIP packages — priced in euro.',
  },
  '/appointments': {
    title: 'Appointments',
    subtitle:
      'Per barber, per slot — check in, then complete & clear or cancel & remove.',
  },
  '/barbers': {
    title: 'Barbers',
    subtitle: 'Add staff and toggle availability when someone is on leave.',
  },
  '/schedule': {
    title: 'Schedule',
    subtitle: 'Open / closed per day and opening hours — saved to the database.',
  },
}

export function AdminLayout() {
  const { pathname } = useLocation()
  const meta = titles[pathname] ?? titles['/dashboard']
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="flex min-h-svh min-w-0 bg-stone-50">
      {mobileNavOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-[1px] lg:hidden"
          aria-label="Close navigation menu"
          onClick={() => setMobileNavOpen(false)}
        />
      ) : null}
      <Sidebar
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setMobileNavOpen(true)}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gradient-to-b from-stone-50 via-white to-blue-50/20 px-4 pb-[max(1.5rem,calc(0.75rem+env(safe-area-inset-bottom)))] pt-6 sm:px-5 sm:pb-[max(2rem,calc(1rem+env(safe-area-inset-bottom)))] sm:pt-8 lg:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
