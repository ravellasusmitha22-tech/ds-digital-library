import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Crosshair, PenLine, Rocket } from 'lucide-react'
import { projects } from '../data/platform'
import { Page } from '../components/ui'
import { ProjectIcon } from '../lib/icons'

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced']

const TIPS = [
  [Crosshair, 'Scope it small', 'One dataset, one model, one page. Add features only after it runs.'],
  [
    PenLine,
    'Write it down',
    'A README with the question, the data and the result is half the interview.',
  ],
  [Rocket, 'Ship it', 'A deployed link beats a screenshot, even if the traffic is only you.'],
]

export default function Projects() {
  const [level, setLevel] = useState('All')

  const list = useMemo(
    () => (level === 'All' ? projects : projects.filter((p) => p.level === level)),
    [level],
  )

  return (
    <Page
      icon={Rocket}
      eyebrow="Portfolio"
      title="Projects"
      intro="Eight scoped builds that map onto the syllabus and onto a hiring conversation. Each one names the deliverable, not just the idea."
      aside={
        <p className="mt-4 text-[18px] leading-relaxed">
          Pick one per month and finish it. A finished small project beats five abandoned ambitious
          ones.
        </p>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-[16.5px] font-medium transition-colors ${
                level === item
                  ? 'border-transparent bg-ink text-paper'
                  : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="label">
          {list.length} of {projects.length} projects
        </span>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {list.map((project) => (
          <article key={project.id} className="panel panel-hover flex flex-col rounded-3xl p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="label">{project.domain}</span>
                <h2 className="mt-2 font-heading text-[26px] font-bold leading-snug tracking-[-0.02em]">
                  {project.title}
                </h2>
              </div>
              <span className="icon-tile-sm">
                <ProjectIcon id={project.id} className="h-6 w-6" />
              </span>
            </div>

            <p className="mt-3 text-[19px] leading-relaxed text-muted">{project.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-line bg-surface/40 p-4">
              <div className="label">Deliverable</div>
              <p className="mt-1 text-[18px] leading-relaxed">{project.deliverable}</p>
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 [margin-top:1.5rem]">
              <span className="font-mono text-[15.5px] uppercase tracking-[0.08em] text-muted">
                {project.level} · {project.status}
              </span>
              <Link
                to="/skills"
                className="text-[16.5px] font-semibold text-accent transition-colors hover:text-ink"
              >
                Skills needed ↗
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {TIPS.map(([Icon, title, body]) => (
          <div key={title} className="panel rounded-3xl p-6">
            <span className="icon-tile-sm">
              <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-[24px] font-bold leading-tight tracking-[-0.015em]">
              {title}
            </h3>
            <p className="mt-2 text-[18px] leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </Page>
  )
}
