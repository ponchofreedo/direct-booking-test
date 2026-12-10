import { createContext, useContext, useState, type ReactNode } from 'react'
import { trip as defaultTrip, type Trip } from '@/data/listing'

/**
 * The guest's current trip (dates, guests), shared by every screen so the total, refund dates
 * and payment split stay identical everywhere after a change at checkout. In-memory only (mock).
 */
const TripContext = createContext<[Trip, (t: Trip) => void]>([defaultTrip, () => {}])

export function TripProvider({ children }: { children: ReactNode }) {
  const state = useState<Trip>(defaultTrip)
  return <TripContext.Provider value={state}>{children}</TripContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTrip = () => useContext(TripContext)
