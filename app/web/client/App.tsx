import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import { AuthProvider, useAuth } from '@/auth-context'
import { Shell } from '@/components/layout/Shell'
import Settings from '@/pages/Settings'
import Sessions from '@/pages/Sessions'
import Checkins from '@/pages/Checkins'
import Members from '@/pages/Members'
import Coaches from '@/pages/Coaches'
import Dashboard from '@/pages/Dashboard'
import Login from '@/pages/Login'
import ForgotPassword from '@/pages/ForgotPassword'
import Schedule from '@/pages/Schedule'
import ResetPassword from '@/pages/ResetPassword'
import Wods from '@/pages/Wods'

function RequireAdmin() {
  const { user } = useAuth()
  return user?.isAdmin ? <Outlet /> : <Navigate to="/" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route element={<Shell />}>
            <Route index element={<Dashboard />} />
            <Route path="wods" element={<Wods />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="sessions" element={<Sessions />} />
            <Route element={<RequireAdmin />}>
              <Route path="members" element={<Members />} />
              <Route path="coaches" element={<Coaches />} />
            </Route>
            <Route path="check-ins" element={<Checkins />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
