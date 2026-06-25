import { client } from '../api/client'
import type { Booking, Flight } from '../types'

export interface FlightFilters { flightNumber: string; airlineName: string; from: string; to: string }

export const flightService = {
  async search(filters: FlightFilters): Promise<Flight[]> {
    const params = new URLSearchParams()
    if (filters.flightNumber.trim()) params.set('flightNumber', filters.flightNumber.trim())
    if (filters.airlineName.trim()) params.set('airlineName', filters.airlineName.trim())
    if (filters.from) params.set('estDepartureTimeFrom', new Date(filters.from).toISOString())
    if (filters.to) params.set('estDepartureTimeTo', new Date(filters.to).toISOString())
    const result = await client<Flight[] | { items: Flight[] }>(`/flights/search?${params}`)
    return Array.isArray(result) ? result : result.items ?? []
  },
  book: (flightId: number) => client<{ id: number }>('/flights/book', { method: 'POST', body: { flightId } }),
  getFlight: (id: number) => client<Flight>(`/flights/${id}`),
  getBooking: (id: number) => client<Booking>(`/flights/book/${id}`),
}
