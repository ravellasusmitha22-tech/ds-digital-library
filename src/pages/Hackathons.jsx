import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, ExternalLink, MapPin, Trophy } from 'lucide-react'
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
      icon={Trophy}
      eyebrow="Build under pressure"
      title="Hackathons"
      intro="A curated calendar across national, campus and online events. Filter by role to see the ones that match the job you are aiming at."
      aside={
        targetRole ? (
          <p className="mt-4 border-l-2 border-accent pl-4 text-[18px] leading-relaxed">
            Highlighting events for your target role: <strong>{targetRole}</strong>
          </p>
        ) : (
          <p className="mt-4 text-[18px] leading-relaxed">
            <Link to="/careers" className="link-underline font-medium text-ink">
              Set a target role
            </Link>{' '}
            to personalise this board.
          </p>
        )
      }
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {['All', ...careers.map((c) => c.title)].map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setRoleFilter(role)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-[16.5px] font-medium transition-colors ${
              roleFilter === role
                ? 'border-transparent bg-ink text-paper'
                : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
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
              className={`panel panel-hover flex flex-col rounded-3xl p-6 md:p-7 ${
                recommended ? 'border-accent ring-2 ring-accent/20' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip tone={hack.status === 'closing' ? 'accent' : hack.status === 'open' ? 'solid' : 'default'}>
                    {statusLabel[hack.status]}
                  </Chip>
                  <Chip>{hack.mode}</Chip>
                  {recommended && <Chip tone="accent">For you</Chip>}
                </div>
                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[15.5px] text-muted">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  {fmtDate(hack.date)}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                {hack.name}
              </h2>
              <p className="mt-1.5 font-mono text-[16px] uppercase tracking-[0.1em] text-muted">
                {hack.org}
              </p>
              <p className="mt-3 flex-1 text-[19px] leading-relaxed text-muted">{hack.blurb}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {hack.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
                <div>
                  <dt className="label">Prize</dt>
                  <dd className="mt-1 text-[18px] leading-snug">{hack.prize}</dd>
                </div>
                <div>
                  <dt className="label">Deadline</dt>
                  <dd className="mt-1 text-[18px] leading-snug">{fmtDate(hack.deadline)}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="flex items-center gap-1.5 font-mono text-[15.5px] uppercase tracking-[0.08em] text-muted">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {hack.location}
                </span>
                <a
                  href={hack.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[16.5px] font-semibold text-accent transition-colors hover:text-ink"
                >
                  Event page
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          )
        })}
      </div>

      {list.length === 0 && (
        <p className="panel px-5 py-10 text-center text-[19px] text-muted">
          No events match that filter yet.
        </p>
      )}

      <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-muted">
        Dates are indicative and move each cycle — always confirm on the official page before
        forming a team.
      </p>
    </Page>
  )
}
