import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'dark'
type Size = 'md' | 'lg'

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-semibold tracking-tight ' +
  'transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-out ' +
  'active:scale-[0.97] select-none whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-amber text-ink hover:bg-amber-hot hover:shadow-[0_10px_40px_-8px_rgb(255_138_31/0.65)]',
  ghost:
    'border border-white/20 text-white hover:border-amber hover:text-amber bg-white/[0.02] backdrop-blur-sm',
  dark: 'bg-steel text-white border border-line hover:border-amber hover:text-amber',
}

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-[0.95rem]',
  lg: 'min-h-14 px-8 text-base',
}

// Срезанный угол — фирменная форма кнопок/карточек
const clip = { clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }

interface CommonProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      style={variant === 'ghost' ? undefined : clip}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      style={variant === 'ghost' ? undefined : clip}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
