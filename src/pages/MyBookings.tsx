import { useEffect, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { flightService } from '../services/flightService'
import { ApiError } from '../utils/apiError'
import type { Booking } from '../types'

const formatDate = (value: string) => new Date(value).toLocaleString('es-PE', { dateStyle: 'full', timeStyle: 'short' })

export function MyBookings() {
  const { bookingIds } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true)
  useEffect(() => { let active = true; Promise.all(bookingIds.map(async id => {
    const booking = await flightService.getBooking(id)
    const flight = await flightService.getFlight(booking.flightId)
    return { ...booking, airlineName: flight.airlineName }
  })).then(items => { if (active) setBookings(items) }).catch(err => { if (active) setError(err instanceof ApiError ? err.message : 'No pudimos cargar tus reservas.') }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [bookingIds])
  return <main className="page reservations"><p className="eyebrow">TU ITINERARIO</p><h1>Mis reservas</h1><p className="lead">Aquí tienes todos los vuelos que has reservado con Fly Away.</p>{error && <p className="message error">{error}</p>}
    {loading ? <p className="muted">Cargando tus reservas…</p> : bookings.length === 0 ? <div className="empty"><span>✈</span><h2>Aún no tienes reservas</h2><p>El mundo sigue ahí fuera. Encuentra un vuelo para comenzar.</p><a className="primary inline" href="#/search">Buscar vuelos</a></div> : <div className="booking-grid">{bookings.map(booking => <article className="booking-card" key={booking.id}><div className="booking-top"><span>RESERVA #{booking.id}</span><strong>{booking.flightNumber}</strong></div><h2>{booking.airlineName || 'Fly Away'}</h2><div className="route"><div><small>SALIDA</small><p>{formatDate(booking.estDepartureTime)}</p></div><div className="route-line">✈</div><div><small>LLEGADA</small><p>{formatDate(booking.estArrivalTime)}</p></div></div><p className="muted">Pasajero: {booking.customerFirstName} {booking.customerLastName}</p></article>)}</div>}
  </main>
}
