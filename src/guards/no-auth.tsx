import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/store/authStore'

const NoAuthGuard = () => {
  const { isAuthenticated } = useAuthStore()

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />
}

export default NoAuthGuard
