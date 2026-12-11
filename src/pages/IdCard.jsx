import { useState } from 'react'
import { useStore } from '../lib/store'
import ProfileModal from '../components/ProfileModal'

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export default function IdCard() {
  const { profile } = useStore()
  const [editing, setEditing] = useState(false)

  return (
    <div className="wrap">
      <header className="no-print flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8 pt-10 md:pb-10 md:pt-14">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[14.5px] tracking-[0.18em] text-accent">09</span>
            <span className="h-px w-8 bg-accent" />
            <span className="label">Identity</span>
          </div>
          <h1 className="display mt-5 text-[clamp(2rem,4.6vw,3.6rem)]">ID Card</h1>
          <p className="mt-3 max-w-md text-[17.5px] leading-relaxed text-muted">
            A clean, printable student card. Edit the details once and they update everywhere on the
            site.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setEditing(true)} className="btn btn-outline btn-sm">
            Edit details
          </button>
          <button type="button" onClick={() => window.print()} className="btn btn-solid btn-sm">
            Print card
          </button>
        </div>
      </header>

      <div className="flex justify-center py-10 md:py-14">
        <div className="w-full max-w-[440px] border border-ink bg-paper">
          <div className="h-1.5 bg-accent" />
          <div className="h-px bg-gold/40" />
          <div className="flex items-start justify-between px-6 pt-5">
            <div>
              <div className="font-mono text-[13.5px] uppercase leading-relaxed tracking-[0.16em]">
                {profile.university}
              </div>
              <div className="mt-0.5 font-mono text-[12.5px] uppercase tracking-[0.14em] text-muted">
                Student identity card · 2026–27
              </div>
            </div>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 font-heading text-[14.5px] font-bold tracking-[0.02em]">
              DS
              <span className="pointer-events-none absolute inset-[3px] rounded-full border border-gold/30" aria-hidden="true" />
            </div>
          </div>

          <div className="px-6 pt-7">
            <div className="flex items-center gap-4">
              <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden border border-line-strong font-heading text-[px] font-bold leading-none">
                {profile.photo ? (
                  <img src={profile.photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  initials(profile.name)
                )}
                <span className="pointer-events-none absolute inset-[4px] border border-gold/40" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-[px] font-bold uppercase leading-[1.1]">
                  {profile.name}
                </div>
                <div className="mt-1.5 font-mono text-[14.5px] tracking-[0.08em] text-muted">
                  {profile.roll}
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line px-6 py-4">
            <div className="col-span-2">
              <dt className="label">Department</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">{profile.dept}</dd>
            </div>
            <div>
              <dt className="label">Programme</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">{profile.program}</dd>
            </div>
            <div>
              <dt className="label">Year</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">{profile.year}</dd>
            </div>
            <div>
              <dt className="label">Section / Semester</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">
                {profile.section} / {profile.semester}
              </dd>
            </div>
            <div>
              <dt className="label">Phone</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">{profile.phone || 'Not set'}</dd>
            </div>
            <div className="col-span-2">
              <dt className="label">Subject</dt>
              <dd className="mt-1 text-[16.5px] leading-snug">Data Science · 22DS102006</dd>
            </div>
          </dl>

          <div className="flex items-end justify-between gap-4 border-t border-line px-6 py-4">
            <div className="min-w-0">
              <dt className="label">Faculty</dt>
              <dd className="mt-1 text-[16px] leading-snug">{profile.faculty}</dd>
            </div>
            <div className="shrink-0 text-right">
              <dt className="label">Valid through</dt>
              <dd className="mt-1 font-mono text-[16px]">06 / 2028</dd>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-line px-6 pb-5 pt-4">
            <div
              className="h-7 w-32 text-ink"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 3px, currentColor 3px 5px, transparent 5px 8px)',
              }}
            />
            <span className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-muted">
              MBU · CSE (DS)
            </span>
          </div>
        </div>
      </div>

      <p className="no-print mx-auto max-w-md pb-14 text-center text-[16px] leading-relaxed text-muted">
        Printing uses the browser dialog — choose A4 or A5, 100% scale, and turn off headers and
        footers for a clean card. This page is a personal record, not an official university document.
      </p>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </div>
  )
}
