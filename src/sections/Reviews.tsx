import { ExternalLink, Quote } from 'lucide-react'
import { ButtonLink } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { company } from '@/data/company'
import { reviews } from '@/data/reviews'

export function Reviews() {
  const rating = company.yandexServicesRating

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative border-t border-white/10 bg-graphite py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-4">Отзывы</p>
            <h2 id="reviews-title" className="h-display text-[clamp(2rem,5vw,3.5rem)]">
              Что говорят <span className="text-amber">клиенты</span>
            </h2>
          </div>
          <ButtonLink href={company.yandexMapsUrl} target="_blank" rel="noopener noreferrer" variant="ghost" size="lg">
            Отзывы в Яндекс Картах
            <ExternalLink size={18} aria-hidden="true" />
          </ButtonLink>
        </Reveal>

        {reviews.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal as="li" key={`${r.author}-${i}`} delay={i * 0.08}>
                <figure className="flex h-full flex-col border border-white/10 bg-steel p-7 transition-colors duration-300 hover:border-amber/50">
                  <Quote className="text-amber" size={28} aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 leading-relaxed text-white/85">{r.text}</blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4 text-sm text-mist">
                    <span className="font-semibold text-white">{r.author}</span>
                    {r.date && <span> · {r.date}</span>}
                    {r.source &&
                      (r.url ? (
                        <>
                          {' · '}
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-amber underline underline-offset-2">
                            {r.source}
                          </a>
                        </>
                      ) : (
                        <span> · {r.source}</span>
                      ))}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-12 grid gap-8 border border-white/10 bg-steel p-7 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
              {rating && (
                <div className="border-white/10 lg:border-r lg:pr-14">
                  <p className="font-display text-6xl font-black text-amber sm:text-7xl">{rating.value}</p>
                  <p className="mt-2 text-sm text-white/80">{rating.reviews} отзывов</p>
                  <p className="mt-1 max-w-[16rem] text-xs leading-relaxed text-mist">
                    По данным карточки компании в Яндекс Услугах. Это не текущий рейтинг Яндекс Карт.
                  </p>
                </div>
              )}
              <div>
                <p className="max-w-xl text-lg leading-relaxed text-white/85">
                  Мы публикуем только настоящие отзывы наших клиентов. Прочитать их и оставить свой
                  можно в карточке ГОТОВО в Яндекс Картах.
                </p>
                <p className="mt-3 text-sm text-mist">
                  Отзывы, размещённые на этом сайте, добавляются владельцем с разрешения авторов.
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
