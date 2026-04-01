import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/store/authStore'

const AuthGuard = () => {
  const { isAuthenticated } = useAuthStore()

  return isAuthenticated ? <Outlet /> : <Navigate to="/auth" replace />
}

export default AuthGuard
