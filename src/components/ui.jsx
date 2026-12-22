import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { BookOpen, BrainCircuit, Check, Code2, IdCard, X } from 'lucide-react'
import { themeForPath } from '../lib/theme'

const THEME_BADGE = {
  library: { label: 'Digital Library', icon: BookOpen },
  code: { label: 'Futuristic Coding', icon: Code2 },
  skills: { label: 'Skill Tracker', icon: BrainCircuit },
  id: { label: 'Student Identity', icon: IdCard },
}

export function Page({ icon: Icon, eyebrow, title, intro, children, aside }) {
  const { pathname } = useLocation()
  const badge = THEME_BADGE[themeForPath(pathname)]
  const BadgeIcon = badge?.icon

  return (
    <div className="wrap page-enter print-plain">
      <header className="border-b border-line pb-10 pt-10 md:pb-12 md:pt-14">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              {Icon && (
                <span className="icon-tile">
                  <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                </span>
              )}
              <span className="label">{eyebrow}</span>
              {badge && (
                <span className="theme-badge">
                  <BadgeIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  {badge.label}
                </span>
              )}
            </div>
            <h1 className="display mt-5 text-[clamp(3rem,5vw,3.75rem)]">{title}</h1>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-prose text-[20px] leading-relaxed text-muted">{intro}</p>
            {aside}
          </div>
        </div>
      </header>
      <div className="py-10 md:py-14">{children}</div>
    </div>
  )
}

export function SectionHead({ icon: Icon, title, note, action, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4 ${className}`}
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <span className="icon-tile-sm">
            <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </span>
        )}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="h2">{title}</h2>
          {note && <span className="label hidden sm:inline">{note}</span>}
        </div>
      </div>
      {action}
    </div>
  )
}

export function Stat({ label, value, note, className = '' }) {
  return (
    <div className={`panel px-5 py-6 md:py-7 ${className}`}>
      <div className="label">{label}</div>
      <div className="mt-2 font-heading text-[34px] font-bold leading-none tabular-nums">
        {value}
      </div>
      {note && <div className="mt-2 text-[18px] leading-snug text-muted">{note}</div>}
    </div>
  )
}

export function Progress({ value = 0, tone = 'ink', className = '', label }) {
  const width = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div
      className={`h-2 w-full overflow-hidden rounded-full bg-surface ${className}`}
      role="progressbar"
      aria-label={label || 'Progress'}
      aria-valuenow={width}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${
          tone === 'accent' ? 'bg-accent' : 'bg-ink'
        }`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

export function Chip({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line text-muted',
    accent: 'border-accent/40 bg-accent/10 text-accent',
    solid: 'border-ink bg-ink text-paper',
    done: 'border-accent bg-accent text-accent-ink',
  }
  return <span className={`chip ${tones[tone]} ${className}`}>{children}</span>
}

export function DoneButton({ done, onClick, label = 'Mark complete' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      className="group inline-flex cursor-pointer items-center gap-2.5 text-left"
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-150 ${
          done
            ? 'border-accent bg-accent text-accent-ink'
            : 'border-line-strong bg-card group-hover:border-accent'
        }`}
      >
        {done && <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />}
      </span>
      <span
        className={`text-[17px] font-medium transition-colors ${
          done ? 'text-accent' : 'text-muted group-hover:text-ink'
        }`}
      >
        {done ? 'Completed' : label}
      </span>
    </button>
  )
}

export function Tabs({ tabs, value, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      className={`flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/60 p-2 ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-5 py-3 text-[18px] font-semibold leading-tight transition-all duration-200 ${
              active
                ? 'bg-card text-ink ring-1 ring-line shadow-[0_1px_2px_rgba(4,10,25,.06),0_10px_22px_-14px_rgba(4,10,25,.4)]'
                : 'text-muted hover:bg-card/60 hover:text-ink'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[15px] font-medium ${
                  active ? 'bg-accent/15 text-accent' : 'bg-card text-muted'
                }`}
              >
                {tab.count}
              </span>
            )}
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
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`panel relative max-h-[90vh] w-full overflow-y-auto rounded-b-none rounded-t-3xl sm:rounded-3xl ${
          wide ? 'sm:max-w-3xl' : 'sm:max-w-2xl'
        }`}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5">
          <div>
            <div className="label">{subtitle || 'Edit'}</div>
            <h3 className="mt-1.5 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  )
}
