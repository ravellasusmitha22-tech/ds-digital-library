import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { subjects } from '../data/curriculum'
import { Page, Progress, SectionHead } from '../components/ui'
import { ModuleIcon } from '../lib/icons'

export default function Subjects() {
  const { profile, isDone, subjectProgress } = useStore()

  return (
    <Page
      n="01"
      eyebrow="Enrolled courses"
      title="Subjects"
      intro="Two courses this semester. Each pairs ten weeks of lecture material with a lab directory you can run in the browser."
      aside={
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[14.5px] uppercase tracking-[0.1em] text-muted">
          <span>Semester {profile.semester}</span>
          <span>Section {profile.section}</span>
          <span>7 credits</span>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {subjects.map((subject) => {
          const p = subjectProgress(subject)
          return (
            <article key={subject.id} className="flex flex-col border border-line">
              <div className="flex items-start justify-between border-b border-line px-5 py-4">
                <div>
                  <span className="label">{subject.code}</span>
                  <h2 className="mt-2 font-heading text-2xl font-bold uppercase leading-none">
                    {subject.name}
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-heading text-3xl font-bold leading-none tabular-nums">
                    {p.pct}%
                  </div>
                  <div className="label mt-1">complete</div>
                </div>
              </div>

              <div className="flex-1 px-5 py-5">
                <p className="text-[17px] leading-relaxed text-muted">{subject.summary}</p>

                <div className="mt-5 space-y-3">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="label">Modules</span>
                      <span className="font-mono text-[14.5px] tabular-nums text-muted">
                        {p.moduleDone}/{subject.modules.length}
                      </span>
                    </div>
                    <Progress value={p.modulePct} className="mt-1.5" />
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="label">Lab experiments</span>
                      <span className="font-mono text-[14.5px] tabular-nums text-muted">
                        {p.labDone}/{subject.labs.length}
                      </span>
                    </div>
                    <Progress value={p.labPct} className="mt-1.5" tone="accent" />
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <div className="label mb-2">Course outline</div>
                  <ol>
                    {subject.modules.map((module) => (
                      <li
                        key={module.id}
                        className="flex items-start gap-3 border-b border-line py-2 last:border-0"
                      >
                        <ModuleIcon
                          id={module.id}
                          className={`mt-0.5 h-[19px] w-[19px] shrink-0 ${
                            isDone(module.id) ? 'text-accent' : 'text-muted'
                          }`}
                        />
                        <span className="flex-1 text-[16.5px] leading-snug">{module.title}</span>
                        <span className="label shrink-0">{module.lectures}L</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px border-t border-line bg-line">
                <Link
                  to="/modules"
                  className="bg-paper px-5 py-3 text-center font-mono text-[14.5px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                >
                  Read modules
                </Link>
                <Link
                  to="/labs"
                  className="bg-paper px-5 py-3 text-center font-mono text-[14.5px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                >
                  Open labs
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <section className="mt-14">
        <SectionHead title="Programme record" note="Registry" />
        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Student', profile.name],
            ['Roll number', profile.roll],
            ['Department', profile.dept],
            ['Faculty', profile.faculty],
          ].map(([label, value]) => (
            <div key={label} className="bg-paper px-5 py-5">
              <div className="label">{label}</div>
              <div className="mt-2 text-[17px] leading-snug">{value}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[16px] text-muted">
          Edit these details on the{' '}
          <Link to="/id" className="link-underline">
            ID card
          </Link>{' '}
          page. Everything is stored in this browser.
        </p>
      </section>
    </Page>
  )
}
