export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="ГОТОВО">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
        <path d="M3 3h20l8 8v20H11l-8-8V3Z" fill="var(--color-amber)" />
        <path
          d="M10 17.5l4.6 4.6L24 12.5"
          fill="none"
          stroke="#0a0a0b"
          strokeWidth="3.4"
          strokeLinecap="square"
        />
      </svg>
      <span className="font-display text-[1.15rem] font-extrabold tracking-[0.06em] text-white">
        ГОТОВО
      </span>
    </span>
  )
}
