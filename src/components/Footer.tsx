import { company, navLinks } from '@/data/company'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite pb-28 pt-14 lg:pb-14">
      <div className="container-x grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
            Независимый автосервис в селе Булгаково, рядом с Уфой.
          </p>
        </div>
        <nav aria-label="Навигация в подвале">
          <ul className="grid gap-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/75 transition-colors hover:text-amber">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#booking" className="text-white/75 transition-colors hover:text-amber">
                Записаться
              </a>
            </li>
          </ul>
        </nav>
        <address className="space-y-3 text-sm not-italic text-white/75">
          <p>{company.fullAddress}</p>
          <p>
            <a href={`tel:${company.phone.tel}`} className="font-semibold text-white transition-colors hover:text-amber">
              {company.phone.display}
            </a>
          </p>
          <p>
            <a href={company.yandexMapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-amber">
              ГОТОВО на Яндекс Картах
            </a>
          </p>
        </address>
      </div>
      <div className="container-x mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-mist sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {company.name}</p>
        <p>Изображения на сайте — иллюстрации, не фотографии компании.</p>
      </div>
    </footer>
  )
}
