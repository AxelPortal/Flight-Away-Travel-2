import { createContext } from 'react'
import type { User } from '../types'

export interface AuthContextValue {
  user: User | null
  loading: boolean
  bookingIds: number[]
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  addBooking: (id: number) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
