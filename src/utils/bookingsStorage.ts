const keyFor = (userId: number) => `bookingIds:${userId}`

export function getBookingIds(userId: number): number[] {
  try {
    return JSON.parse(localStorage.getItem(keyFor(userId)) || '[]') as number[]
  } catch {
    return []
  }
}

export function saveBookingId(userId: number, bookingId: number): number[] {
  const ids = Array.from(new Set([...getBookingIds(userId), bookingId]))
  localStorage.setItem(keyFor(userId), JSON.stringify(ids))
  return ids
}
