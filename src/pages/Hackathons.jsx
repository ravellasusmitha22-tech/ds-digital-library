import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { careers, hackathons } from '../data/platform'
import { Chip, Page } from '../components/ui'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

const statusLabel = { open: 'Open', closing: 'Closing soon', upcoming: 'Upcoming' }

export default function Hackathons() {
  const { targetRole } = useStore()
  const [roleFilter, setRoleFilter] = useState('All')

  const list = useMemo(() => {
    const filtered =
      roleFilter === 'All' ? hackathons : hackathons.filter((h) => h.roles.includes(roleFilter))
    return [...filtered].sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [roleFilter])

  return (
    <Page
      n="05"
      eyebrow="Build under pressure"
      title="Hackathons"
      intro="A curated calendar across national, campus and online events. Filter by role to see the ones that match the job you are aiming at."
      aside={
        targetRole ? (
          <p className="mt-4 border-l-2 border-accent pl-3 text-[14.5px] leading-relaxed">
            Highlighting events for your target role: <strong>{targetRole}</strong>
          </p>
        ) : (
          <p className="mt-4 text-[14.5px] leading-relaxed">
            <Link to="/careers" className="link-underline">
              Set a target role
            </Link>{' '}
            to personalise this board.
          </p>
        )
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        {['All', ...careers.map((c) => c.title)].map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setRoleFilter(role)}
            className={`cursor-pointer border px-3 py-2 font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
              roleFilter === role
                ? 'border-ink bg-ink text-paper'
                : 'border-line text-muted hover:border-line-strong hover:text-ink'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {list.map((hack) => {
          const recommended = targetRole && hack.roles.includes(targetRole)
          return (
            <article
              key={hack.id}
              className={`flex flex-col border p-6 transition-colors ${
                recommended ? 'border-accent' : 'border-line hover:border-line-strong'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Chip tone={hack.status === 'closing' ? 'accent' : hack.status === 'open' ? 'solid' : 'default'}>
                    {statusLabel[hack.status]}
                  </Chip>
                  <Chip>{hack.mode}</Chip>
                  {recommended && <Chip tone="accent">For you</Chip>}
                </div>
                <span className="font-mono text-[13px] text-muted">{fmtDate(hack.date)}</span>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold uppercase leading-tight">{hack.name}</h2>
              <p className="mt-1 font-mono text-[13.5px] uppercase tracking-[0.12em] text-muted">
                {hack.org}
              </p>
              <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-muted">{hack.blurb}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {hack.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
                <div>
                  <dt className="label">Prize</dt>
                  <dd className="mt-1 text-[14.5px] leading-snug">{hack.prize}</dd>
                </div>
                <div>
                  <dt className="label">Deadline</dt>
                  <dd className="mt-1 text-[14.5px] leading-snug">{fmtDate(hack.deadline)}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-mono text-[13.5px] uppercase tracking-[0.1em] text-muted">
                  {hack.location}
                </span>
                <a
                  href={hack.link}
                  target="_blank"
                  rel="noreferrer"
                  className="label link-underline hover:text-ink"
                >
                  Event page ↗
                </a>
              </div>
            </article>
          )
        })}
      </div>

      {list.length === 0 && (
        <p className="border border-line px-5 py-8 text-center text-[15.5px] text-muted">
          No events match that filter yet.
        </p>
      )}

      <p className="mt-8 max-w-2xl text-[14.5px] leading-relaxed text-muted">
        Dates are indicative and move each cycle — always confirm on the official page before
        forming a team.
      </p>
    </Page>
  )
}
