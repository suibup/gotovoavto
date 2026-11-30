import { company } from '@/data/company'

export interface BookingValues {
  name: string
  phone: string
  car: string
  service: string
  comment: string
}

export const emptyBooking: BookingValues = { name: '', phone: '', car: '', service: '', comment: '' }

/** Если задан VITE_FORM_ENDPOINT — заявка уходит на ваш backend (POST JSON). */
export const formEndpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT || undefined

export function buildMessage(v: BookingValues): string {
  const lines = [
    'Здравствуйте! Хочу записаться в ГОТОВО.',
    `Имя: ${v.name.trim()}`,
    `Телефон: ${v.phone}`,
    `Автомобиль: ${v.car.trim()}`,
    `Услуга: ${v.service}`,
  ]
  if (v.comment.trim()) lines.push(`Комментарий: ${v.comment.trim()}`)
  return lines.join('\n')
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${company.phone.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export async function postToEndpoint(endpoint: string, v: BookingValues, honeypot: string): Promise<void> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...v, website: honeypot, source: 'gotovo-site', sentAt: new Date().toISOString() }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
}
