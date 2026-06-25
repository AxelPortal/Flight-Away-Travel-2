import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { FlightTable } from '../components/FlightTable'
import { SearchForm } from '../components/SearchForm'
import { useAuth } from '../context/useAuth'
import { flightService, type FlightFilters } from '../services/flightService'
import { ApiError } from '../utils/apiError'
import type { Flight } from '../types'

const initialFilters: FlightFilters = { flightNumber: '', airlineName: '', from: '', to: '' }

export function Flights() {
  const { user, addBooking } = useAuth()
  const authenticated = Boolean(user)
  const [filters, setFilters] = useState<FlightFilters>(initialFilters)
  const [flights, setFlights] = useState<Flight[] | null>(null)
  const [error, setError] = useState(''); const [notice, setNotice] = useState(''); const [loading, setLoading] = useState(false)
  useEffect(() => {
    let active = true
    async function loadInitialFlights() {
      setLoading(true)
      try {
        const results = await flightService.search(initialFilters)
        if (active) setFlights(results)
      } catch (err) {
        if (active) setError(err instanceof ApiError ? err.message : 'No pudimos cargar los vuelos.')
      } finally {
        if (active) setLoading(false)
      }
    }
    void loadInitialFlights()
    return () => { active = false }
  }, [])
  async function search(event?: FormEvent) {
    event?.preventDefault(); setLoading(true); setError(''); setNotice('')
    try { setFlights(await flightService.search(filters)) } catch (err) { setError(err instanceof ApiError ? err.message : 'No pudimos buscar vuelos.'); setFlights(null) } finally { setLoading(false) }
  }
  async function book(flightId: number) {
    if (!authenticated) { window.location.hash = '/login'; return }
    setError(''); setNotice('')
    try { const booking = await flightService.book(flightId); addBooking(booking.id); setNotice(`¡Reserva confirmada! Tu código es #${booking.id}.`) }
    catch (err) { setError(err instanceof ApiError ? err.message : 'No se pudo completar la reserva.') }
  }
  return <main className="page"><section className="search-hero"><div><p className="eyebrow">EXPLORA EL MUNDO</p><h1>¿A dónde quieres volar?</h1><p>Busca el vuelo perfecto y deja que el resto suceda.</p></div>
    <SearchForm filters={filters} loading={loading} onChange={setFilters} onSubmit={search} />
  </section>
  <section className="results"><div className="section-heading"><div><p className="eyebrow">VUELOS DISPONIBLES</p><h2>{flights ? `${flights.length} resultado${flights.length === 1 ? '' : 's'}` : 'Encuentra tu vuelo'}</h2></div></div>
    {error && <p className="message error" role="alert">{error}</p>}{notice && <p className="message success">{notice} <a href="#/reservations">Ver mis reservas</a></p>}
    {flights === null && <div className="empty"><span>✈</span><p>Usa los filtros para descubrir vuelos disponibles.</p></div>}
    {flights?.length === 0 && <div className="empty"><span>⌁</span><p>No encontramos vuelos con esos filtros. Prueba otra búsqueda.</p></div>}
    {flights && flights.length > 0 && <FlightTable flights={flights} authenticated={authenticated} onBook={book} />}
  </section></main>
}
