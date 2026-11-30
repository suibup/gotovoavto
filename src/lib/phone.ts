/** Маска и валидация российского номера: +7 (XXX) XXX-XX-XX */

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

/** Приводит ввод к 10 национальным цифрам (без кода страны). */
function nationalDigits(value: string): string {
  let d = digitsOnly(value)
  if (d.startsWith('7') || d.startsWith('8')) d = d.slice(1)
  return d.slice(0, 10)
}

export function formatPhone(value: string): string {
  const d = nationalDigits(value)
  if (!d) return ''
  let out = '+7'
  out += ` (${d.slice(0, 3)}`
  if (d.length >= 3) out += ')'
  if (d.length > 3) out += ` ${d.slice(3, 6)}`
  if (d.length > 6) out += `-${d.slice(6, 8)}`
  if (d.length > 8) out += `-${d.slice(8, 10)}`
  return out
}

export function isValidPhone(value: string): boolean {
  const d = nationalDigits(value)
  // мобильные РФ начинаются с 9; допускаем и городские 3/4/8 коды
  return d.length === 10 && /^[3489]/.test(d)
}
