import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider'
import { ShopProvider } from './context/ShopProvider'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AdminLayout } from './layout/AdminLayout'
import { Dashboard } from './pages/Dashboard'
import { Services } from './pages/Services'
import { Appointments } from './pages/Appointments'
import { Schedule } from './pages/Schedule'
import { Barbers } from './pages/Barbers'
import { Book } from './pages/Book'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ShopProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/book" element={<Book />} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="services" element={<Services />} />
                <Route path="appointments" element={<Appointments />} />
                <Route path="barbers" element={<Barbers />} />
                <Route path="schedule" element={<Schedule />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ShopProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
