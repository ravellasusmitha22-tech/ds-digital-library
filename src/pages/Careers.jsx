import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { careers, hackathons } from '../data/platform'
import { Chip, Page, SectionHead } from '../components/ui'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

export default function Careers() {
  const { targetRole, setTargetRole } = useStore()
  const role = careers.find((c) => c.title === targetRole)
  const matching = role ? hackathons.filter((h) => h.roles.includes(role.title)) : []

  return (
    <Page
      n="08"
      eyebrow="Direction"
      title="Careers"
      intro="Four roles that this syllabus actually feeds into. Pick one as a target and the hackathon board, roadmap and project notes start pointing at the same place."
      aside={
        <p className="mt-4 text-[14.5px] leading-relaxed">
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
              className={`flex flex-col border p-6 transition-colors ${
                selected ? 'border-accent' : 'border-line hover:border-line-strong'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="label">{career.demand} demand</span>
                  <h2 className="mt-2 font-heading text-xl font-bold uppercase leading-tight">
                    {career.title}
                  </h2>
                  <p className="mt-1 text-[15px] text-muted">{career.tagline}</p>
                </div>
                {selected && <Chip tone="accent">Target</Chip>}
              </div>

              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{career.what}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {career.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>

              <dl className="mt-5 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                <div>
                  <dt className="label">Typical range</dt>
                  <dd className="mt-1 text-[14.5px] leading-snug">{career.salary}</dd>
                </div>
                <div>
                  <dt className="label">Tooling</dt>
                  <dd className="mt-1 text-[14.5px] leading-snug">{career.tools.join(' · ')}</dd>
                </div>
              </dl>

              <div className="mt-4 border-l border-line pl-3">
                <div className="label">Six-month focus</div>
                <p className="mt-1 text-[14.5px] leading-relaxed">{career.sixMonth}</p>
              </div>

              <button
                type="button"
                onClick={() => setTargetRole(career.title)}
                className={`btn btn-sm mt-5 self-start ${selected ? 'btn-accent' : 'btn-outline'}`}
              >
                {selected ? 'Selected — click to clear' : 'Set as target role'}
              </button>
            </article>
          )
        })}
      </div>

      <section className="mt-14">
        <SectionHead
          title={role ? `Plan for ${role.title}` : 'Six-month plan'}
          note={role ? 'Milestones' : 'Pick a role above'}
        />
        {role ? (
          <>
            <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
              {role.roadmap.map((phase) => (
                <div key={phase.phase} className="bg-paper p-6">
                  <div className="flex items-baseline justify-between">
                    <span className="label">{phase.phase}</span>
                    <span className="font-mono text-[13px] text-muted">●</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug">
                        <span className="mt-[6px] h-1 w-1 shrink-0 bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <div className="label">Events that fit this role</div>
                <p className="mt-1 text-[15px] text-muted">
                  {matching.length} on the board right now
                </p>
              </div>
              <Link to="/hackathons" className="btn btn-outline btn-sm">
                Open hackathon board
              </Link>
            </div>
            <ul className="mt-4">
              {matching.map((hack) => (
                <li
                  key={hack.id}
                  className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line py-3"
                >
                  <span className="text-[15.5px]">{hack.name}</span>
                  <span className="font-mono text-[13px] uppercase tracking-[0.1em] text-muted">
                    {fmtDate(hack.date)} · {hack.mode}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mt-6 border border-line px-6 py-10 text-center">
            <p className="text-[15.5px] leading-relaxed text-muted">
              Choose a target role above to see a phase-by-phase plan, the matching hackathons, and
              personalised recommendations on the home page.
            </p>
          </div>
        )}
      </section>

      <section className="mt-14">
        <SectionHead title="How to choose" note="Three questions" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            [
              'What do you enjoy doing on a Sunday?',
              'Cleaning data, designing a network, or building the interface? Preference predicts endurance better than salary does.',
            ],
            [
              'Which output do you want to defend?',
              'A model, an architecture, or a product. Each role is judged on a different artefact.',
            ],
            [
              'What is the local market hiring for?',
              'Read twenty job posts in your city. The overlap between their requirements and the syllabus is your shortest path.',
            ],
          ].map(([title, body]) => (
            <div key={title} className="border-t border-ink pt-4">
              <h3 className="font-heading text-base font-bold uppercase leading-snug">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </Page>
  )
}
