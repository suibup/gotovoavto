import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

interface BookingCtx {
  /** id выбранной услуги (предзаполняет форму записи) */
  serviceId: string
  setServiceId: (id: string) => void
}

const Ctx = createContext<BookingCtx | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [serviceId, setServiceId] = useState('')
  const value = useMemo(() => ({ serviceId, setServiceId }), [serviceId])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBooking(): BookingCtx {
  const v = useContext(Ctx)
  if (!v) throw new Error('useBooking должен использоваться внутри BookingProvider')
  return v
}
