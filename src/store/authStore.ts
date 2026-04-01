import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { AuthUser } from '@/types/auth.type'

interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  login: (user: AuthUser, token: string) => void
  logout: () => void
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) =>
        set(() => ({
          user,
          token,
          isAuthenticated: true,
        })),
      logout: () =>
        set(() => ({
          user: null,
          token: null,
          isAuthenticated: false,
        })),
    }),
    {
      name: 'auth-storage',
    },
  ),
)

export default useAuthStore
