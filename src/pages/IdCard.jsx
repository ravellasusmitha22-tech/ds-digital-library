import { useState } from 'react'
import { IdCard as IdCardIcon, Pencil, Printer, UserRound } from 'lucide-react'
import { useStore } from '../lib/store'
import ProfileModal from '../components/ProfileModal'

export default function IdCard() {
  const { profile } = useStore()
  const [editing, setEditing] = useState(false)

  return (
    <div className="wrap page-enter print-plain">
      <header className="no-print flex flex-wrap items-end justify-between gap-6 border-b border-line pb-10 pt-10 md:pb-12 md:pt-14">
        <div>
          <div className="flex items-center gap-4">
            <span className="icon-tile">
              <IdCardIcon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="label">Identity</span>
            <span className="theme-badge">
              <IdCardIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Student Identity
            </span>
          </div>
          <h1 className="display mt-5 text-[clamp(3rem,5vw,3.75rem)]">ID Card</h1>
          <p className="mt-3 max-w-lg text-[19px] leading-relaxed text-muted">
            A clean, printable student card. Edit the details once and they update everywhere on the
            site.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setEditing(true)} className="btn btn-outline btn-sm">
            <Pencil className="h-4 w-4" aria-hidden="true" />
            Edit details
          </button>
          <button type="button" onClick={() => window.print()} className="btn btn-solid btn-sm">
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print card
          </button>
        </div>
      </header>

      <div className="flex justify-center py-10 md:py-14">
        <div className="panel w-full max-w-[460px] overflow-hidden rounded-3xl">
          <div className="h-2 bg-accent" />
          <div className="h-px bg-gold/40" />
          <div className="flex items-start justify-between gap-4 px-6 pt-5">
            <div>
              <div className="font-mono text-[15px] uppercase leading-relaxed tracking-[0.14em]">
                {profile.university}
              </div>
              <div className="mt-1 font-mono text-[13.5px] uppercase tracking-[0.12em] text-muted">
                Student identity card · 2026–27
              </div>
            </div>
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/70 font-heading text-[15px] font-bold tracking-[0.02em]">
              DS
              <span className="pointer-events-none absolute inset-[3px] rounded-full border border-gold/30" aria-hidden="true" />
            </div>
          </div>

          <div className="px-6 pt-7">
            <div className="flex items-center gap-4">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-surface">
                {profile.photo ? (
                  <img src={profile.photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <UserRound className="h-10 w-10 text-accent" strokeWidth={1.7} aria-hidden="true" />
                )}
                <span className="pointer-events-none absolute inset-[4px] rounded-xl border border-gold/40" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-[26px] font-bold leading-[1.1] tracking-[-0.02em]">
                  {profile.name}
                </div>
                <div className="mt-1.5 font-mono text-[17px] tracking-[0.06em] text-muted">
                  {profile.roll}
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-line px-6 py-5">
            <div className="col-span-2">
              <dt className="label">Department</dt>
              <dd className="mt-1 text-[18px] leading-snug">{profile.dept}</dd>
            </div>
            <div>
              <dt className="label">Programme</dt>
              <dd className="mt-1 text-[18px] leading-snug">{profile.program}</dd>
            </div>
            <div>
              <dt className="label">Year</dt>
              <dd className="mt-1 text-[18px] leading-snug">{profile.year}</dd>
            </div>
            <div>
              <dt className="label">Section / Semester</dt>
              <dd className="mt-1 text-[18px] leading-snug">
                {profile.section} / {profile.semester}
              </dd>
            </div>
            <div>
              <dt className="label">Phone</dt>
              <dd className="mt-1 text-[18px] leading-snug">{profile.phone || 'Not set'}</dd>
            </div>
            <div className="col-span-2">
              <dt className="label">Subject</dt>
              <dd className="mt-1 text-[18px] leading-snug">Data Science · 22DS102006</dd>
            </div>
          </dl>

          <div className="flex items-end justify-between gap-4 border-t border-line px-6 py-4">
            <div className="min-w-0">
              <dt className="label">Faculty</dt>
              <dd className="mt-1 text-[18px] leading-snug">{profile.faculty}</dd>
            </div>
            <div className="shrink-0 text-right">
              <dt className="label">Valid through</dt>
              <dd className="mt-1 font-mono text-[17px]">06 / 2028</dd>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-line px-6 pb-5 pt-4">
            <div
              className="h-8 w-36 text-ink"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 3px, currentColor 3px 5px, transparent 5px 8px)',
              }}
            />
            <span className="font-mono text-[13.5px] uppercase tracking-[0.1em] text-muted">
              MBU · CSE (DS)
            </span>
          </div>
        </div>
      </div>

      <p className="no-print mx-auto max-w-lg pb-14 text-center text-[18px] leading-relaxed text-muted">
        Printing uses the browser dialog — choose A4 or A5, 100% scale, and turn off headers and
        footers for a clean card. This page is a personal record, not an official university document.
      </p>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </div>
  )
}
