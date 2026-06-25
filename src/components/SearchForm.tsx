import type { FormEvent } from 'react'
import type { FlightFilters } from '../services/flightService'

interface Props { filters: FlightFilters; loading: boolean; onChange: (filters: FlightFilters) => void; onSubmit: (event: FormEvent) => void }

export function SearchForm({ filters, loading, onChange, onSubmit }: Props) {
  return <form className="search-form" onSubmit={onSubmit}><label>Número de vuelo<input value={filters.flightNumber} onChange={e => onChange({ ...filters, flightNumber: e.target.value })} placeholder="Ej. LA123" /></label><label>Aerolínea<input value={filters.airlineName} onChange={e => onChange({ ...filters, airlineName: e.target.value })} placeholder="Ej. LATAM" /></label><label>Salida desde<input type="datetime-local" value={filters.from} onChange={e => onChange({ ...filters, from: e.target.value })} /></label><label>Salida hasta<input type="datetime-local" value={filters.to} onChange={e => onChange({ ...filters, to: e.target.value })} /></label><button className="primary" disabled={loading}>{loading ? 'Buscando…' : 'Buscar vuelos'}</button></form>
}
