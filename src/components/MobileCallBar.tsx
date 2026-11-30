import { Phone } from 'lucide-react'
import { company } from '@/data/company'

/** Липкая панель с быстрым звонком и записью — только на мобильных. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[1fr_auto] gap-2.5">
        <a
          href={`tel:${company.phone.tel}`}
          className="flex min-h-12 items-center justify-center gap-2 bg-amber font-semibold text-ink transition-transform active:scale-[0.97]"
        >
          <Phone size={18} aria-hidden="true" />
          Позвонить
        </a>
        <a
          href="#booking"
          className="flex min-h-12 items-center justify-center border border-white/20 px-5 font-semibold text-white transition-colors active:bg-white/10"
        >
          Записаться
        </a>
      </div>
    </div>
  )
}
