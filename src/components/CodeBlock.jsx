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
    <div className={`border border-line bg-surface/40 ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="label">{lang}</span>
        <button
          type="button"
          onClick={copy}
          className="cursor-pointer font-mono text-[13px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre
        className="overflow-x-auto p-4 font-mono text-[14.5px] leading-[1.7]"
        style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
