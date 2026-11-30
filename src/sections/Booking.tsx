import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button, ButtonLink } from '@/components/Button'
import { SelectField, TextArea, TextField } from '@/components/Field'
import { Reveal } from '@/components/Reveal'
import { useBooking } from '@/context/BookingContext'
import { company } from '@/data/company'
import { services } from '@/data/services'
import {
  buildMessage,
  emptyBooking,
  formEndpoint,
  postToEndpoint,
  whatsappUrl,
  type BookingValues,
} from '@/lib/booking'
import { formatPhone, isValidPhone } from '@/lib/phone'

type Errors = Partial<Record<keyof BookingValues, string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'whatsapp'; url: string }
  | { kind: 'sent' }
  | { kind: 'error'; url: string }

const OTHER = 'Другое / нужна консультация'

function validate(v: BookingValues): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Введите имя (минимум 2 символа)'
  if (!isValidPhone(v.phone)) e.phone = 'Введите номер полностью: +7 (XXX) XXX-XX-XX'
  if (v.car.trim().length < 2) e.car = 'Укажите марку и модель автомобиля'
  if (!v.service) e.service = 'Выберите услугу'
  if (v.comment.length > 500) e.comment = 'Не более 500 символов'
  return e
}

export function Booking() {
  const { serviceId } = useBooking()
  const [values, setValues] = useState<BookingValues>(emptyBooking)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof BookingValues, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [honeypot, setHoneypot] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  // Предзаполнение услуги из карточки «Подробнее → Записаться»
  useEffect(() => {
    if (!serviceId) return
    const s = services.find((x) => x.id === serviceId)
    if (s) setValues((v) => ({ ...v, service: s.title }))
  }, [serviceId])

  const set = <K extends keyof BookingValues>(key: K, value: BookingValues[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      if (touched[key]) setErrors(validate(next))
      return next
    })
  }
  const blur = (key: keyof BookingValues) => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(values))
  }
  const shown = (key: keyof BookingValues) => (touched[key] ? errors[key] : undefined)

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, phone: true, car: true, service: true, comment: true })
    const firstBad = Object.keys(errs)[0]
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    if (honeypot) return // бот

    const text = buildMessage(values)
    const url = whatsappUrl(text)

    if (formEndpoint) {
      setStatus({ kind: 'sending' })
      try {
        await postToEndpoint(formEndpoint, values, honeypot)
        setStatus({ kind: 'sent' })
        setValues(emptyBooking)
        setTouched({})
      } catch {
        setStatus({ kind: 'error', url })
      }
      return
    }

    // Backend не подключён: честно передаём заявку через WhatsApp
    // (при флаге 'noopener' window.open всегда возвращает null, поэтому обнуляем opener вручную)
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    setStatus(win ? { kind: 'whatsapp', url } : { kind: 'error', url })
  }

  const sending = status.kind === 'sending'

  return (
    <section id="booking" aria-labelledby="booking-title" className="relative overflow-hidden bg-graphite py-20 sm:py-28">
      <div className="grid-blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_20%_30%,black,transparent_65%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-amber/10 blur-[120px]" />

      <div className="container-x relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">Запись</p>
          <h2 id="booking-title" className="h-display text-[clamp(2rem,5vw,3.5rem)]">
            Пора заняться <span className="text-amber">автомобилем?</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-mist">
            Оставьте данные — мы подготовим для вас готовую заявку. Если удобнее, позвоните или
            напишите в WhatsApp напрямую.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href={`tel:${company.phone.tel}`} size="lg">
              <Phone size={18} aria-hidden="true" />
              {company.phone.display}
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            aria-label="Форма записи на обслуживание"
            className="relative border border-white/10 bg-steel/80 p-5 backdrop-blur sm:p-9 [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,32px_100%,0_calc(100%-32px))]"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="f-name"
                name="name"
                label="Имя"
                required
                autoComplete="name"
                placeholder="Как к вам обращаться"
                value={values.name}
                error={shown('name')}
                onChange={(e) => set('name', e.target.value)}
                onBlur={() => blur('name')}
              />
              <TextField
                id="f-phone"
                name="phone"
                label="Номер телефона"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (___) ___-__-__"
                value={values.phone}
                error={shown('phone')}
                onChange={(e) => set('phone', formatPhone(e.target.value))}
                onBlur={() => blur('phone')}
              />
            </div>
            <div className="mt-5 grid gap-5">
              <TextField
                id="f-car"
                name="car"
                label="Марка и модель автомобиля"
                required
                autoComplete="off"
                placeholder="Например, марка и модель"
                value={values.car}
                error={shown('car')}
                onChange={(e) => set('car', e.target.value)}
                onBlur={() => blur('car')}
              />
              <SelectField
                id="f-service"
                name="service"
                label="Интересующая услуга"
                required
                value={values.service}
                error={shown('service')}
                onChange={(e) => set('service', e.target.value)}
                onBlur={() => blur('service')}
              >
                <option value="">Выберите услугу</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value={OTHER}>{OTHER}</option>
              </SelectField>
              <TextArea
                id="f-comment"
                name="comment"
                label="Комментарий"
                placeholder="Что нужно сделать, удобное время и т. п. (необязательно)"
                maxLength={520}
                value={values.comment}
                error={shown('comment')}
                onChange={(e) => set('comment', e.target.value)}
                onBlur={() => blur('comment')}
              />
              {/* honeypot против ботов */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Сайт
                  <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </label>
              </div>
            </div>

            <Button type="submit" size="lg" disabled={sending} className="mt-7 w-full">
              <Send size={18} aria-hidden="true" />
              {sending ? 'Отправляем…' : 'Отправить заявку'}
            </Button>

            <p className="mt-4 text-xs leading-relaxed text-mist">
              {formEndpoint
                ? 'Заявка будет отправлена в автосервис, и мы свяжемся с вами по указанному номеру.'
                : 'Сайт пока не отправляет заявки автоматически: по кнопке откроется WhatsApp с уже заполненным сообщением — останется нажать «Отправить». Либо просто позвоните нам.'}{' '}
              Отправляя заявку, вы соглашаетесь на обработку указанных данных для связи с вами.
            </p>

            <div aria-live="polite" className="mt-5 empty:hidden">
              <AnimatePresence mode="wait">
                {status.kind === 'whatsapp' && (
                  <motion.div
                    key="wa"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3 border border-amber/40 bg-amber/10 p-4 text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 shrink-0 text-amber" size={20} aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Заявка подготовлена в WhatsApp</p>
                      <p className="mt-1 text-white/70">
                        Она будет отправлена только после того, как вы нажмёте «Отправить» в WhatsApp.
                        Не открылось?{' '}
                        <a className="text-amber underline underline-offset-2" href={status.url} target="_blank" rel="noopener noreferrer">
                          Открыть WhatsApp
                        </a>{' '}
                        или позвоните:{' '}
                        <a className="text-amber underline underline-offset-2" href={`tel:${company.phone.tel}`}>
                          {company.phone.display}
                        </a>
                        .
                      </p>
                    </div>
                  </motion.div>
                )}
                {status.kind === 'sent' && (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3 border border-emerald-400/40 bg-emerald-400/10 p-4 text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-400" size={20} aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Заявка отправлена</p>
                      <p className="mt-1 text-white/70">Мы свяжемся с вами по указанному номеру телефона.</p>
                    </div>
                  </motion.div>
                )}
                {status.kind === 'error' && (
                  <motion.div
                    key="err"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="flex gap-3 border border-[#ff6b5e]/50 bg-[#ff6b5e]/10 p-4 text-sm"
                  >
                    <AlertTriangle className="mt-0.5 shrink-0 text-[#ff6b5e]" size={20} aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Не удалось отправить заявку</p>
                      <p className="mt-1 text-white/70">
                        Позвоните нам:{' '}
                        <a className="text-amber underline underline-offset-2" href={`tel:${company.phone.tel}`}>
                          {company.phone.display}
                        </a>{' '}
                        или{' '}
                        <a className="text-amber underline underline-offset-2" href={status.url} target="_blank" rel="noopener noreferrer">
                          напишите в WhatsApp
                        </a>
                        .
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
