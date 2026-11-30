import { ChevronDown } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface WrapProps {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
}

function Wrap({ id, label, error, hint, required, children }: WrapProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/85">
        {label}
        {required && <span className="ml-1 text-amber" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-[#ff6b5e]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-mist">{hint}</p>
      ) : null}
    </div>
  )
}

const control =
  'w-full min-h-[3.25rem] border bg-ink/70 px-4 text-base text-white placeholder:text-white/30 ' +
  'transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none focus:border-amber ' +
  'focus:bg-ink focus:shadow-[0_0_0_3px_rgb(255_138_31/0.18)]'

const state = (error?: string) => (error ? 'border-[#ff6b5e]' : 'border-line hover:border-white/30')

type BaseProps = { label: string; error?: string; hint?: string }

export function TextField({
  label,
  error,
  hint,
  id,
  required,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required}>
      <input
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${control} ${state(error)}`}
        {...rest}
      />
    </Wrap>
  )
}

export function SelectField({
  label,
  error,
  hint,
  id,
  required,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement> & { id: string }) {
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required}>
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`${control} ${state(error)} appearance-none pr-11`}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-amber"
        />
      </div>
    </Wrap>
  )
}

export function TextArea({
  label,
  error,
  hint,
  id,
  required,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string }) {
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={required}>
      <textarea
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${control} ${state(error)} min-h-28 resize-y py-3.5`}
        {...rest}
      />
    </Wrap>
  )
}
