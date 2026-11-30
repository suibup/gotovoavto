import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { ButtonLink } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { company } from '@/data/company'

function routeUrl(): string {
  const c = company.coords
  const dest = c ? `${c.lat},${c.lon}` : company.fullAddress
  return `https://yandex.ru/maps/?rtext=~${encodeURIComponent(dest)}&rtt=auto`
}

function mapSrc(): string {
  const ll = company.coords ? `&ll=${company.coords.lon}%2C${company.coords.lat}` : ''
  return `https://yandex.ru/map-widget/v1/?mode=search&oid=${company.yandexOrgId}&ol=biz&z=16${ll}`
}

export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative bg-ink py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Контакты</p>
          <h2 id="contacts-title" className="h-display text-[clamp(2rem,5vw,3.5rem)]">
            Как нас <span className="text-amber">найти</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <address className="flex h-full flex-col gap-7 border border-white/10 bg-graphite p-7 not-italic sm:p-9">
              <div>
                <p className="font-display text-2xl font-black tracking-wide">{company.name}</p>
                <p className="mt-1 text-sm text-mist">{company.legalDescriptor}</p>
              </div>

              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-amber" size={20} aria-hidden="true" />
                <p className="leading-relaxed text-white/90">{company.fullAddress}</p>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-amber" size={20} aria-hidden="true" />
                <a
                  href={`tel:${company.phone.tel}`}
                  className="text-xl font-bold transition-colors hover:text-amber"
                >
                  {company.phone.display}
                </a>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-amber" size={20} aria-hidden="true" />
                {company.schedule ? (
                  <ul className="space-y-1 text-white/90">
                    {company.schedule.map((s) => (
                      <li key={s.days}>
                        <span className="text-mist">{s.days}:</span> {s.hours}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-mist">График работы уточняйте по телефону.</p>
                )}
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={routeUrl()} target="_blank" rel="noopener noreferrer" size="lg">
                  <Navigation size={18} aria-hidden="true" />
                  Построить маршрут
                </ButtonLink>
                <ButtonLink href={`tel:${company.phone.tel}`} variant="ghost" size="lg">
                  Позвонить
                </ButtonLink>
              </div>
            </address>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-80 overflow-hidden border border-white/10 bg-graphite sm:h-[28rem] lg:h-full lg:min-h-[28rem]">
              {/* Подложка: видна, пока карта грузится или если встраивание недоступно */}
              <div className="grid-blueprint absolute inset-0 grid place-items-center text-center" aria-hidden="true">
                <div className="px-6">
                  <MapPin className="mx-auto text-amber" size={36} />
                  <p className="mt-3 text-sm text-mist">{company.locality}, {company.street}</p>
                </div>
              </div>
              <iframe
                title="Карта: автосервис ГОТОВО на Яндекс Картах"
                src={mapSrc()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.35)_contrast(1.05)]"
                allowFullScreen
              />
              <a
                href={company.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 bg-ink/90 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:text-amber"
              >
                Открыть в Яндекс Картах
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
