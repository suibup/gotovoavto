import { advantages } from '@/data/company'
import { Reveal } from '@/components/Reveal'

export function Advantages() {
  return (
    <section aria-labelledby="adv-title" className="relative border-y border-white/10 bg-graphite">
      <h2 id="adv-title" className="sr-only">
        Почему выбирают ГОТОВО
      </h2>
      <div className="container-x">
        <ol className="grid divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 [&>li]:border-b [&>li]:border-white/10 lg:[&>li]:border-b-0 [&>li:last-child]:border-b-0">
          {advantages.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.08} className="group relative px-1 py-9 sm:px-8 lg:py-12 first:sm:pl-0">
              <span className="font-display text-5xl font-black text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--color-amber)] group-hover:text-amber/90">
                0{i + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug">{a.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{a.text}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-1 bottom-0 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-out group-hover:scale-x-100 sm:inset-x-8"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
