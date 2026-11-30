import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { ButtonLink } from '@/components/Button'
import { HeroCar } from '@/components/Illustrations'
import { company } from '@/data/company'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
}
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const carY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160])
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden bg-ink pt-28 pb-16 sm:pt-32 lg:min-h-[100dvh] lg:pb-20"
    >
      {/* глубина: сетка, свечение, гигантское слово */}
      <motion.div style={{ y: gridY }} className="grid-blueprint pointer-events-none absolute inset-x-0 -top-20 -z-10 h-[130%] [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-amber/20 blur-[140px]" />
      <motion.div
        style={{ y: wordY }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-display text-[26vw] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)] lg:text-[17vw]"
      >
        ГОТОВО
      </motion.div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-10">
        <motion.div variants={container} initial={reduce ? false : 'hidden'} animate="show">
          <motion.p variants={item} className="eyebrow mb-5 flex items-center gap-3">
            <span className="hazard h-2 w-10" aria-hidden="true" />
            Автосервис в Булгаково
          </motion.p>

          <h1 className="h-display text-[clamp(2.5rem,8.2vw,4.9rem)]">
            <motion.span variants={item} className="block">
              Ваш автомобиль.
            </motion.span>
            <motion.span variants={item} className="block text-amber">
              Наша забота.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-mist sm:text-lg"
          >
            Профессиональное обслуживание автомобилей в Булгаково. Помогаем поддерживать ваш
            автомобиль в отличном техническом состоянии.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#booking" size="lg">
              Записаться на обслуживание
            </ButtonLink>
            <ButtonLink href="#services" variant="ghost" size="lg">
              Наши услуги
              <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
          </motion.div>

          <motion.p variants={item} className="mt-8 flex items-start gap-2.5 text-sm text-mist">
            <MapPin size={16} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
            <span>
              {company.locality}, {company.street}
            </span>
          </motion.p>
        </motion.div>

        <motion.div
          style={{ y: carY }}
          initial={reduce ? false : { opacity: 0, x: 80, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 border border-amber/30 [clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,40px_100%,0_calc(100%-40px))]" aria-hidden="true" />
          <div className="relative border border-white/10 bg-gradient-to-br from-steel to-graphite p-4 [clip-path:polygon(0_0,calc(100%-40px)_0,100%_40px,100%_100%,40px_100%,0_calc(100%-40px))] sm:p-8">
            <HeroCar className="h-auto w-full" />
            <p className="mt-2 text-center text-[0.7rem] uppercase tracking-[0.2em] text-mist/70">
              Иллюстративное изображение
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
