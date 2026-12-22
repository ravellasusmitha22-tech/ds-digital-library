import { useState } from 'react'

export default function CodeBlock({ code, lang = 'python', className = '', maxHeight }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface/40 ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="label">{lang}</span>
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer rounded-lg border border-line bg-card px-3 py-1.5 font-mono text-[15px] uppercase tracking-[0.08em] text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre
        className="overflow-x-auto p-4 font-mono text-[17px] leading-[1.7]"
        style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
