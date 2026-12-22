import { Link } from 'react-router-dom'
import { BadgeCheck, Briefcase, Compass, Lightbulb, Map, TrendingUp, Trophy } from 'lucide-react'
import { useStore } from '../lib/store'
import { careers, hackathons } from '../data/platform'
import { Chip, Page, SectionHead } from '../components/ui'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

const QUESTIONS = [
  [
    Compass,
    'What do you enjoy doing on a Sunday?',
    'Cleaning data, designing a network, or building the interface? Preference predicts endurance better than salary does.',
  ],
  [
    BadgeCheck,
    'Which output do you want to defend?',
    'A model, an architecture, or a product. Each role is judged on a different artefact.',
  ],
  [
    TrendingUp,
    'What is the local market hiring for?',
    'Read twenty job posts in your city. The overlap between their requirements and the syllabus is your shortest path.',
  ],
]

export default function Careers() {
  const { targetRole, setTargetRole } = useStore()
  const role = careers.find((c) => c.title === targetRole)
  const matching = role ? hackathons.filter((h) => h.roles.includes(role.title)) : []

  return (
    <Page
      icon={Briefcase}
      eyebrow="Direction"
      title="Careers"
      intro="Four roles that this syllabus actually feeds into. Pick one as a target and the hackathon board, roadmap and project notes start pointing at the same place."
      aside={
        <p className="mt-4 text-[18px] leading-relaxed">
          Salary bands are Indian market ranges for 2026 and move with city, company and portfolio.
        </p>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        {careers.map((career) => {
          const selected = targetRole === career.title
          return (
            <article
              key={career.id}
              className={`panel panel-hover flex flex-col rounded-3xl p-6 md:p-7 ${
                selected ? 'border-accent ring-2 ring-accent/20' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="label">{career.demand} demand</span>
                  <h2 className="mt-2 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                    {career.title}
                  </h2>
                  <p className="mt-1.5 text-[18px] text-muted">{career.tagline}</p>
                </div>
                {selected && <Chip tone="accent">Target</Chip>}
              </div>

              <p className="mt-4 text-[19px] leading-relaxed text-muted">{career.what}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {career.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>

              <dl className="mt-5 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                <div>
                  <dt className="label">Typical range</dt>
                  <dd className="mt-1 text-[18px] leading-snug">{career.salary}</dd>
                </div>
                <div>
                  <dt className="label">Tooling</dt>
                  <dd className="mt-1 text-[18px] leading-snug">{career.tools.join(' · ')}</dd>
                </div>
              </dl>

              <div className="mt-4 rounded-xl border border-line bg-surface/40 p-4">
                <div className="label">Six-month focus</div>
                <p className="mt-1 text-[18px] leading-relaxed">{career.sixMonth}</p>
              </div>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => setTargetRole(career.title)}
                  className={`btn btn-sm ${selected ? 'btn-accent' : 'btn-outline'}`}
                >
                  {selected ? 'Selected — click to clear' : 'Set as target role'}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <section className="mt-16">
        <SectionHead
          icon={Map}
          title={role ? `Plan for ${role.title}` : 'Six-month plan'}
          note={role ? 'Milestones' : 'Pick a role above'}
        />
        {role ? (
          <>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {role.roadmap.map((phase) => (
                <div key={phase.phase} className="panel rounded-2xl p-6">
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <span className="label">{phase.phase}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  </div>
                  <ul className="mt-4 space-y-3">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[18px] leading-snug">
                        <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <div>
                <div className="label">Events that fit this role</div>
                <p className="mt-1 text-[18px] text-muted">
                  {matching.length} on the board right now
                </p>
              </div>
              <Link to="/hackathons" className="btn btn-outline btn-sm">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Open hackathon board
              </Link>
            </div>
            <ul className="mt-4">
              {matching.map((hack) => (
                <li
                  key={hack.id}
                  className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line py-3.5"
                >
                  <span className="text-[19px] font-medium">{hack.name}</span>
                  <span className="font-mono text-[16px] uppercase tracking-[0.08em] text-muted">
                    {fmtDate(hack.date)} · {hack.mode}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="panel mt-6 rounded-3xl px-6 py-12 text-center">
            <p className="mx-auto max-w-xl text-[19px] leading-relaxed text-muted">
              Choose a target role above to see a phase-by-phase plan, the matching hackathons, and
              personalised recommendations on the home page.
            </p>
          </div>
        )}
      </section>

      <section className="mt-16">
        <SectionHead icon={Lightbulb} title="How to choose" note="Three questions" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {QUESTIONS.map(([Icon, title, body]) => (
            <div key={title} className="panel rounded-3xl p-6">
              <span className="icon-tile-sm">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-[24px] font-bold leading-snug tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-2 text-[18px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

    </Page>
  )
}
