import { Link } from 'react-router-dom'
import { BookOpen, Cloud, FlaskConical, IdCard, Layers } from 'lucide-react'
import { useStore } from '../lib/store'
import { subjects } from '../data/curriculum'
import { Page, Progress, SectionHead } from '../components/ui'
import { ModuleIcon } from '../lib/icons'

const SUBJECT_ICONS = { ds: BookOpen, cloud: Cloud }

export default function Subjects() {
  const { profile, isDone, subjectProgress } = useStore()

  return (
    <Page
      icon={BookOpen}
      eyebrow="Enrolled courses"
      title="Subjects"
      intro="Two courses this semester. Each pairs ten weeks of lecture material with a lab directory you can run in the browser."
      aside={
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[16px] uppercase tracking-[0.1em] text-muted">
          <span>Semester {profile.semester}</span>
          <span>Section {profile.section}</span>
          <span>7 credits</span>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {subjects.map((subject) => {
          const p = subjectProgress(subject)
          const SubjectIcon = SUBJECT_ICONS[subject.id] || BookOpen
          return (
            <article key={subject.id} className="panel panel-hover flex flex-col overflow-hidden rounded-3xl">
              <div className="flex items-start justify-between gap-4 p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <span className="icon-tile">
                    <SubjectIcon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="label">{subject.code}</span>
                    <h2 className="mt-1.5 font-heading text-[30px] font-bold leading-tight tracking-[-0.02em]">
                      {subject.name}
                    </h2>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-heading text-[36px] font-bold leading-none tabular-nums">
                    {p.pct}%
                  </div>
                  <div className="label mt-1.5">complete</div>
                </div>
              </div>

              <div className="flex-1 px-6 pb-6 md:px-7 md:pb-7">
                <p className="text-[19px] leading-relaxed text-muted">{subject.summary}</p>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="label">Modules</span>
                      <span className="font-mono text-[16px] tabular-nums text-muted">
                        {p.moduleDone}/{subject.modules.length}
                      </span>
                    </div>
                    <Progress value={p.modulePct} className="mt-2" />
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="label">Lab experiments</span>
                      <span className="font-mono text-[16px] tabular-nums text-muted">
                        {p.labDone}/{subject.labs.length}
                      </span>
                    </div>
                    <Progress value={p.labPct} className="mt-2" tone="accent" />
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <div className="label mb-1">Course outline</div>
                  <ol>
                    {subject.modules.map((module) => (
                      <li
                        key={module.id}
                        className="flex items-start gap-3.5 border-b border-line py-3 last:border-0"
                      >
                        <ModuleIcon
                          id={module.id}
                          className={`mt-0.5 h-[20px] w-[20px] shrink-0 ${
                            isDone(module.id) ? 'text-accent' : 'text-muted'
                          }`}
                        />
                        <span className="flex-1 text-[18px] leading-snug">{module.title}</span>
                        <span className="label shrink-0">{module.lectures}L</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px border-t border-line bg-line">
                <Link
                  to="/modules"
                  className="flex items-center justify-center gap-2.5 bg-card px-5 py-4 text-[17px] font-semibold transition-colors hover:bg-ink hover:text-paper"
                >
                  <Layers className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  Read modules
                </Link>
                <Link
                  to="/labs"
                  className="flex items-center justify-center gap-2.5 bg-card px-5 py-4 text-[17px] font-semibold transition-colors hover:bg-ink hover:text-paper"
                >
                  <FlaskConical className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  Open labs
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <section className="mt-16">
        <SectionHead icon={IdCard} title="Programme record" note="Registry" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Student', profile.name],
            ['Roll number', profile.roll],
            ['Department', profile.dept],
            ['Faculty', profile.faculty],
          ].map(([label, value]) => (
            <div key={label} className="panel px-5 py-5">
              <div className="label">{label}</div>
              <div className="mt-2 text-[18px] leading-snug">{value}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[18px] text-muted">
          Edit these details on the{' '}
          <Link to="/id" className="link-underline font-medium text-ink">
            ID card
          </Link>{' '}
          page. Everything is stored in this browser.
        </p>
      </section>
    </Page>
  )
}
