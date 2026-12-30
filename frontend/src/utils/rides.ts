import type { Ride } from '../types'

function createdAtMs(ride: Ride): number {
  const time = Date.parse(ride.created_at ?? '')
  return Number.isNaN(time) ? Number.NEGATIVE_INFINITY : time
}

/** Returns a new array, newest first. Missing or invalid dates go last. */
export function sortRidesNewestFirst(rides: Ride[]): Ride[] {
  return [...rides].sort((a, b) => {
    const aTime = createdAtMs(a)
    const bTime = createdAtMs(b)
    if (aTime !== bTime) return bTime > aTime ? 1 : -1
    return b.id - a.id
  })
}