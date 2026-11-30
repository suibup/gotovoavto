import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Service } from '@/data/services'
import { Button } from './Button'
import { ServiceArtwork } from './Illustrations'

interface Props {
  service: Service | null
  onClose: () => void
  onBook: (service: Service) => void
}

export function ServiceModal({ service, onClose, onBook }: Props) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!service) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Закрыть"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={reduce ? false : { y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-white/10 bg-graphite sm:[clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,28px_100%,0_calc(100%-28px))]"
          >
            <div className="relative h-44 sm:h-56">
              <ServiceArtwork art={service.art} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink/70 text-white backdrop-blur transition-colors hover:border-amber hover:text-amber"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 sm:p-9">
              <h3 id="service-modal-title" className="h-display text-2xl sm:text-3xl">
                {service.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {service.details.map((d) => (
                  <li key={d} className="flex gap-3 text-mist">
                    <Check size={18} className="mt-1 shrink-0 text-amber" aria-hidden="true" />
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => onBook(service)}>
                  Записаться на эту услугу
                </Button>
                <Button variant="dark" size="lg" onClick={onClose}>
                  Закрыть
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
