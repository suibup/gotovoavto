import { ArrowUpRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import { ServiceArtwork } from '@/components/Illustrations'
import { Reveal } from '@/components/Reveal'
import { ServiceModal } from '@/components/ServiceModal'
import { useBooking } from '@/context/BookingContext'
import { services, type Service } from '@/data/services'

export function Services() {
  const [active, setActive] = useState<Service | null>(null)
  const { setServiceId } = useBooking()
  const close = useCallback(() => setActive(null), [])

  const book = (s: Service) => {
    setServiceId(s.id)
    setActive(null)
    // даём модалке закрыться и возвращаем прокрутку страницы
    setTimeout(() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-4">Услуги</p>
            <h2 id="services-title" className="h-display text-[clamp(2rem,5vw,3.5rem)]">
              Чем мы
              <br className="hidden sm:block" /> <span className="text-amber">можем помочь</span>
            </h2>
          </div>
          <p className="max-w-md text-mist">
            Перечень услуг будет расширяться. Стоимость и состав работ уточняйте по телефону или
            через форму записи.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((s, i) => (
            <Reveal as="article" key={s.id} delay={i * 0.1} className={i % 2 === 1 ? 'lg:mt-14' : ''}>
              <div className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-graphite transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-amber/60 hover:shadow-[0_30px_60px_-30px_rgb(255_138_31/0.35)]">
                <div className="relative aspect-[10/7] overflow-hidden">
                  <ServiceArtwork
                    art={s.art}
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-mist backdrop-blur">
                    Иллюстрация
                  </span>
                  <span className="absolute bottom-0 right-0 grid h-12 w-12 place-items-center bg-amber text-ink transition-transform duration-500 [clip-path:polygon(100%_0,100%_100%,0_100%)] group-hover:scale-125">
                    <span className="sr-only">Номер услуги {i + 1}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="font-display text-xs tracking-[0.2em] text-amber">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-mist">{s.short}</p>
                  <button
                    type="button"
                    onClick={() => setActive(s)}
                    className="mt-7 inline-flex min-h-12 w-full items-center justify-between border-t border-white/10 pt-4 font-semibold text-white transition-colors hover:text-amber"
                  >
                    Подробнее
                    <ArrowUpRight
                      size={20}
                      className="text-amber transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <ServiceModal service={active} onClose={close} onBook={book} />
    </section>
  )
}
