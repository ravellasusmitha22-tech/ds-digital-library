import { useEffect } from 'react'

export function Page({ n, eyebrow, title, intro, children, aside }) {
  return (
    <div className="wrap print-plain">
      <header className="border-b border-line pb-8 pt-10 md:pb-10 md:pt-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.18em] text-gold">{n}</span>
          <span className="h-px w-8 bg-gold" />
          <span className="label">{eyebrow}</span>
        </div>
        <div className="mt-6 grid items-end gap-6 md:grid-cols-12">
          <h1 className="display text-[clamp(2rem,4.6vw,3.6rem)] md:col-span-7">{title}</h1>
          <div className="md:col-span-5">
            <p className="max-w-prose text-[14.5px] leading-relaxed text-muted">{intro}</p>
            {aside}
          </div>
        </div>
      </header>
      <div className="py-10 md:py-14">{children}</div>
    </div>
  )
}

export function SectionHead({ title, note, action, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3 ${className}`}
    >
      <div className="flex items-baseline gap-3">
        <span className="mb-[4px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
        <h2 className="h2">{title}</h2>
        {note && <span className="label hidden sm:inline">{note}</span>}
      </div>
      {action}
    </div>
  )
}

export function Stat({ label, value, note, className = '' }) {
  return (
    <div className={`px-5 py-6 md:py-7 ${className}`}>
      <div className="label">{label}</div>
      <div className="mt-2 font-heading text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-none tabular-nums">
        {value}
      </div>
      {note && <div className="mt-2 text-[11.5px] leading-snug text-muted">{note}</div>}
    </div>
  )
}

export function Progress({ value = 0, tone = 'ink', className = '', label }) {
  const width = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div
      className={`h-[3px] w-full bg-line ${className}`}
      role="progressbar"
      aria-label={label || 'Progress'}
      aria-valuenow={width}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full transition-[width] duration-500 ${tone === 'accent' ? 'bg-accent' : 'bg-ink'}`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

export function Chip({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line text-muted',
    accent: 'border-accent text-accent',
    solid: 'border-ink bg-ink text-paper',
    done: 'border-accent bg-accent text-accent-ink',
  }
  return (
    <span
      className={`inline-flex items-center border px-2 py-[3px] font-mono text-[9.5px] uppercase tracking-[0.1em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function DoneButton({ done, onClick, label = 'Mark complete' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      className="group inline-flex cursor-pointer items-center gap-2 text-left"
    >
      <span
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border text-[10px] transition-colors ${
          done ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong group-hover:border-ink'
        }`}
      >
        {done ? '✓' : ''}
      </span>
      <span className={`label transition-colors ${done ? 'text-accent' : 'group-hover:text-ink'}`}>
        {done ? 'Completed' : label}
      </span>
    </button>
  )
}

export function Tabs({ tabs, value, onChange, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-6 border-b border-line ${className}`}>
      {tabs.map((tab) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative -mb-px cursor-pointer pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
              active ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={`ml-1.5 text-[9px] ${active ? 'text-accent' : 'text-line-strong'}`}>
                {tab.count}
              </span>
            )}
            {active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gold" />}
          </button>
        )
      })}
    </div>
  )
}

export function Modal({ open, onClose, title, subtitle, children, wide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative max-h-[90vh] w-full overflow-y-auto border border-line bg-paper ${
          wide ? 'sm:max-w-3xl' : 'sm:max-w-lg'
        }`}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-4">
          <div>
            <div className="label">{subtitle || 'Edit'}</div>
            <h3 className="mt-1 font-heading text-lg font-bold uppercase">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 cursor-pointer p-1 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  )
}
