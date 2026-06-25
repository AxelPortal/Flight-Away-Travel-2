import type { Flight } from '../types'

interface Props { flights: Flight[]; authenticated: boolean; onBook: (id: number) => void }
const formatDate = (value: string) => new Date(value).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short' })

export function FlightTable({ flights, authenticated, onBook }: Props) {
  return <div className="table-wrap"><table><thead><tr><th>Vuelo</th><th>Aerolínea</th><th>Salida</th><th>Llegada</th><th>Asientos</th><th></th></tr></thead><tbody>{flights.map(flight => <tr key={flight.id}><td><strong>{flight.flightNumber}</strong></td><td>{flight.airlineName}</td><td>{formatDate(flight.estDepartureTime)}</td><td>{formatDate(flight.estArrivalTime)}</td><td><span className={flight.availableSeats > 0 ? 'seats' : 'seats sold'}>{flight.availableSeats}</span></td><td><button className="reserve" disabled={flight.availableSeats < 1} onClick={() => onBook(flight.id)}>{authenticated ? 'Reservar' : 'Inicia sesión para reservar'}</button></td></tr>)}</tbody></table></div>
}
