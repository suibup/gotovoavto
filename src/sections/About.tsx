import { Reveal } from '@/components/Reveal'
import { services } from '@/data/services'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow mb-4">О компании</p>
          <h2 id="about-title" className="h-display text-[clamp(2rem,5vw,3.5rem)]">
            Заботимся о вашем <span className="text-amber">автомобиле</span>
          </h2>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-mist">
            <p>
              ГОТОВО — независимый автосервис в селе Булгаково, рядом с Уфой. Мы занимаемся
              сервисным обслуживанием автомобилей, устанавливаем дополнительное оборудование и
              заказываем запчасти и комплектующие.
            </p>
            <p>
              Наш подход прост: выслушать задачу, объяснить, что нужно сделать с автомобилем, и
              выполнить работу так, чтобы вы могли спокойно ездить. Подробности о составе работ и
              сроках обсуждаем при записи — по телефону, в WhatsApp или через форму на сайте.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative border border-white/10 bg-graphite p-7 sm:p-9">
            <span className="hazard absolute left-0 top-0 h-1.5 w-24" aria-hidden="true" />
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-amber">Направления</h3>
            <ul className="mt-6 divide-y divide-white/10">
              {services.map((s, i) => (
                <li key={s.id} className="group flex items-baseline gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="font-display text-sm text-amber/80">0{i + 1}</span>
                  <span className="text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-amber">
                    {s.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
