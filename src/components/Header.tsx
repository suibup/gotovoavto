import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company, navLinks } from '@/data/company'
import { ButtonLink } from './Button'
import { Logo } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Блокируем прокрутку страницы под открытым меню
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <motion.header
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled || open
          ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-[height] duration-500 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <a href="#top" aria-label="ГОТОВО — на главную" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[0.92rem] font-medium text-white/75 transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-amber after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${company.phone.tel}`}
            className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-amber"
          >
            <Phone size={16} className="text-amber" aria-hidden="true" />
            {company.phone.display}
          </a>
          <ButtonLink href="#booking">Записаться</ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${company.phone.tel}`}
            aria-label={`Позвонить ${company.phone.display}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-amber transition-colors active:bg-white/10"
          >
            <Phone size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors active:bg-white/10"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'calc(100dvh - 4rem)', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label="Мобильная навигация" className="container-x flex h-full flex-col pb-8 pt-4">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={reduce ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-16 items-center justify-between border-b border-white/10 font-display text-2xl font-bold"
                    >
                      {l.label}
                      <span className="text-sm text-amber">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <a
                  href={`tel:${company.phone.tel}`}
                  className="text-center font-display text-xl font-bold text-white"
                >
                  {company.phone.display}
                </a>
                <ButtonLink href="#booking" size="lg" onClick={() => setOpen(false)}>
                  Записаться
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
