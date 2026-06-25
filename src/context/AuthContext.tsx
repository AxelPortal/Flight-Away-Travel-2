import { useEffect, useState } from 'react'
import { authService } from '../services/authService'
import { userService } from '../services/userService'
import { getBookingIds, saveBookingId } from '../utils/bookingsStorage'
import type { User } from '../types'
import { AuthContext } from './authContext'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [bookingIds, setBookingIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { if (!localStorage.getItem('token')) { setLoading(false); return } userService.currentUser().then(profile => { setUser(profile); setBookingIds(getBookingIds(profile.id)) }).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false)) }, [])
  async function login(email: string, password: string) { const { token } = await authService.login(email, password); localStorage.setItem('token', token); const profile = await userService.currentUser(); setUser(profile); setBookingIds(getBookingIds(profile.id)) }
  function logout() { localStorage.removeItem('token'); setUser(null); setBookingIds([]) }
  function addBooking(id: number) { if (user) setBookingIds(saveBookingId(user.id, id)) }
  return <AuthContext.Provider value={{ user, loading, bookingIds, login, logout, addBooking }}>{children}</AuthContext.Provider>
}
