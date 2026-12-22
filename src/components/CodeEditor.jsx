import { useMemo, useRef } from 'react'

export default function CodeEditor({ value, onChange, onRun, rows = 16, ariaLabel = 'Code editor' }) {
  const gutterRef = useRef(null)
  const lineCount = useMemo(() => value.split('\n').length, [value])

  const handleScroll = (event) => {
    if (gutterRef.current) {
      gutterRef.current.style.transform = `translateY(${-event.currentTarget.scrollTop}px)`
    }
  }

  const handleKeyDown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      onRun?.()
      return
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      const el = event.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = `${value.slice(0, start)}  ${value.slice(end)}`
      onChange(next)
      requestAnimationFrame(() => {
        el.selectionStart = start + 2
        el.selectionEnd = start + 2
      })
    }
  }

  return (
    <div className="flex overflow-hidden rounded-2xl border border-line bg-card">
      <div className="w-12 shrink-0 overflow-hidden border-r border-line bg-surface/60">
        <div ref={gutterRef} className="py-3 pr-2 text-right font-mono text-[16px] leading-[1.65] text-muted">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        onScroll={handleScroll}
        rows={rows}
        spellCheck={false}
        aria-label={ariaLabel}
        wrap="off"
        className="min-h-[280px] w-full resize-y bg-transparent px-4 py-3 font-mono text-[17px] leading-[1.65] outline-none"
      />
    </div>
  )
}
